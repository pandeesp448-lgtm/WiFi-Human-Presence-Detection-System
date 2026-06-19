/**
 * Phase 2: Extract DYNAMIC inline styles (ternaries) into CSS classes.
 * 
 * Strategy: For each style={{}} that contains ONLY ConditionalExpression properties,
 * generate two CSS classes (one for true, one for false) and replace the style={}
 * with a conditional className expression.
 * 
 * For mixed (some static, some dynamic) or complex expressions, we keep them as-is
 * since they truly need JS runtime.
 */

const fs = require('fs');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

const code = fs.readFileSync('src/App.tsx', 'utf8');

const ast = parser.parse(code, {
  sourceType: 'module',
  plugins: ['jsx', 'typescript'],
});

const camelToKebab = (str) => {
  if (str.startsWith('Webkit')) return '-webkit-' + str.slice(6).replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase();
  return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase();
};

let cssOutput = '\n/* Phase 2: Dynamic styles extracted as conditional classes */\n';
let classCounter = 300; // Start at 300 to avoid collision with phase 1

// Helper: check if a value node is a simple string/number literal
function isSimpleLiteral(node) {
  return node.type === 'StringLiteral' || node.type === 'NumericLiteral';
}

// Helper: check if all properties are simple ternary with string literal outcomes
function isFullyExtractable(objExpr) {
  return objExpr.properties.every(prop => {
    if (prop.type !== 'ObjectProperty') return false;
    const val = prop.value;
    // Simple literal is fine
    if (isSimpleLiteral(val)) return true;
    // Ternary with both branches as string/number literals
    if (val.type === 'ConditionalExpression' && isSimpleLiteral(val.consequent) && isSimpleLiteral(val.alternate)) return true;
    return false;
  });
}

// Helper: get CSS value from a literal node
function getCSSValue(node, propName) {
  let val = node.value;
  if (typeof val === 'number') {
    const noPxProps = new Set(['opacity', 'zIndex', 'fontWeight', 'flex', 'flexGrow', 'flexShrink', 'lineHeight']);
    if (!noPxProps.has(propName)) {
      val = val + 'px';
    }
  }
  return val;
}

// Collect all the ternary test expressions we've seen, group by test source code
function getTestCode(node) {
  return generate(node, { compact: true }).code;
}

traverse(ast, {
  JSXOpeningElement(path) {
    const attributes = path.node.attributes;
    const styleAttrIndex = attributes.findIndex(
      attr => attr.type === 'JSXAttribute' && attr.name && attr.name.name === 'style'
    );
    if (styleAttrIndex === -1) return;

    const styleAttr = attributes[styleAttrIndex];
    if (!styleAttr.value || styleAttr.value.type !== 'JSXExpressionContainer') return;
    
    const expr = styleAttr.value.expression;
    
    // Skip if it's not an ObjectExpression (e.g. style={authInputStyle} or style={styleProps})
    if (expr.type !== 'ObjectExpression') return;
    
    // Check if this is fully extractable
    if (!isFullyExtractable(expr)) return;
    
    const props = expr.properties;
    
    // Separate static props from conditional ones
    const staticProps = props.filter(p => isSimpleLiteral(p.value));
    const conditionalProps = props.filter(p => p.value.type === 'ConditionalExpression');
    
    if (conditionalProps.length === 0 && staticProps.length === 0) return;
    
    // Group conditional props by their test expression
    const testGroups = {};
    for (const prop of conditionalProps) {
      const testCode = getTestCode(prop.value.test);
      if (!testGroups[testCode]) {
        testGroups[testCode] = { test: prop.value.test, props: [] };
      }
      testGroups[testCode].props.push(prop);
    }
    
    const testKeys = Object.keys(testGroups);
    
    // For now, only handle the case where ALL conditionals share the SAME test expression
    // (most common: presence ? X : Y for all props)
    // OR there are only static props left
    if (testKeys.length > 1) return; // Multiple different conditions - skip for safety
    
    if (conditionalProps.length > 0) {
      const group = testGroups[testKeys[0]];
      
      // Generate two classes: true-state and false-state
      const trueClass = `dyn-style-${classCounter}-true`;
      const falseClass = `dyn-style-${classCounter}-false`;
      classCounter++;
      
      // Build CSS for true state
      let trueCss = `.${trueClass} {\n`;
      let falseCss = `.${falseClass} {\n`;
      
      for (const prop of group.props) {
        const key = prop.key.name || prop.key.value;
        const cssProp = camelToKebab(key);
        trueCss += `  ${cssProp}: ${getCSSValue(prop.value.consequent, key)};\n`;
        falseCss += `  ${cssProp}: ${getCSSValue(prop.value.alternate, key)};\n`;
      }
      
      // Also include any static props in BOTH classes
      for (const prop of staticProps) {
        const key = prop.key.name || prop.key.value;
        const cssProp = camelToKebab(key);
        const val = getCSSValue(prop.value, key);
        trueCss += `  ${cssProp}: ${val};\n`;
        falseCss += `  ${cssProp}: ${val};\n`;
      }
      
      trueCss += '}\n';
      falseCss += '}\n';
      cssOutput += trueCss + falseCss;
      
      // Build the className expression: test ? "existing trueClass" : "existing falseClass"
      const classAttrIndex = attributes.findIndex(
        attr => attr.type === 'JSXAttribute' && attr.name && attr.name.name === 'className'
      );
      
      // Create the conditional className expression
      const conditionalExpr = t.conditionalExpression(
        group.test,
        t.stringLiteral(trueClass),
        t.stringLiteral(falseClass)
      );
      
      if (classAttrIndex === -1) {
        // No existing className, just add the conditional one
        attributes.push(
          t.jsxAttribute(
            t.jsxIdentifier('className'),
            t.jsxExpressionContainer(conditionalExpr)
          )
        );
      } else {
        const classAttr = attributes[classAttrIndex];
        let existingExpr;
        
        if (classAttr.value.type === 'StringLiteral') {
          existingExpr = t.stringLiteral(classAttr.value.value);
        } else if (classAttr.value.type === 'JSXExpressionContainer') {
          existingExpr = classAttr.value.expression;
        }
        
        // Combine: `${existing} ${test ? trueClass : falseClass}`
        const combined = t.templateLiteral(
          [
            t.templateElement({ raw: '', cooked: '' }),
            t.templateElement({ raw: ' ', cooked: ' ' }),
            t.templateElement({ raw: '', cooked: '' })
          ],
          [existingExpr, conditionalExpr]
        );
        
        classAttr.value = t.jsxExpressionContainer(combined);
      }
      
      // Remove the style attribute
      attributes.splice(styleAttrIndex, 1);
    }
  }
});

const outputCode = generate(ast, { retainLines: false }, code).code;
fs.writeFileSync('src/App.tsx', outputCode);
fs.appendFileSync('src/index.css', cssOutput);
console.log('Dynamic styles extracted:', classCounter - 300);
