const fs = require('fs');
const path = require('path');

const baseDir = __dirname;
const inputPath = path.join(baseDir, 'editable_level_sample.json');
const outputDir = path.join(baseDir, 'output');
const outputHtmlPath = path.join(outputDir, 'sample_level.html');
const outputCssPath = path.join(outputDir, 'sample_level.css');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toKebabCase(value) {
  return String(value)
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
}

function indent(level) {
  return ' '.repeat(level);
}

function formatCssDeclarations(declarations, indentSize) {
  const pad = indent(indentSize);
  return Object.entries(declarations || {})
    .map(([property, value]) => `${pad}${toKebabCase(property)}: ${value};`)
    .join('\n');
}

function flattenComponents(components, acc = []) {
  for (const component of components || []) {
    acc.push(component);
    if (Array.isArray(component.children) && component.children.length > 0) {
      flattenComponents(component.children, acc);
    }
  }
  return acc;
}

function buildStyleAttribute(css) {
  const entries = Object.entries(css || {});
  if (entries.length === 0) {
    return '';
  }

  return entries
    .map(([property, value]) => `${toKebabCase(property)}:${value}`)
    .join(';');
}

function renderAttributes(component) {
  const attributes = [];

  if (component.id) {
    attributes.push(`id="${escapeHtml(component.id)}"`);
  }

  const classes = []
    .concat(component.classes || [])
    .filter(Boolean);
  if (classes.length > 0) {
    attributes.push(`class="${escapeHtml(classes.join(' '))}"`);
  }

  const rawAttributes = component.attributes || {};
  for (const [name, value] of Object.entries(rawAttributes)) {
    attributes.push(`${name}="${escapeHtml(value)}"`);
  }

  const style = buildStyleAttribute(component.css);
  if (style) {
    attributes.push(`style="${escapeHtml(style)}"`);
  }

  return attributes.length > 0 ? ` ${attributes.join(' ')}` : '';
}

function renderComponent(component, depth) {
  const pad = indent(depth);
  const tag = component.tag || 'div';
  const titleBits = [];

  if (component.type) {
    titleBits.push(`type=${component.type}`);
  }
  if (component.runtimeRole) {
    titleBits.push(`runtime=${component.runtimeRole}`);
  }
  if (component.pedagogicalHints && component.pedagogicalHints.length > 0) {
    titleBits.push(component.pedagogicalHints[0]);
  }

  const attrString = renderAttributes(component);
  const titleAttr = titleBits.length > 0 ? ` title="${escapeHtml(titleBits.join(' | '))}"` : '';
  const opening = `${pad}<!-- ${component.id || component.type || 'component'} -->\n${pad}<${tag}${attrString}${titleAttr}>`;
  const hasChildren = Array.isArray(component.children) && component.children.length > 0;
  const hasText = component.textContent !== undefined && component.textContent !== null && String(component.textContent).length > 0;

  if (!hasChildren && !hasText) {
    return `${opening}</${tag}>`;
  }

  const parts = [opening];

  if (hasText) {
    parts.push(escapeHtml(component.textContent));
  }

  if (hasChildren) {
    parts.push('\n');
    for (const child of component.children) {
      parts.push(renderComponent(child, depth + 2));
      parts.push('\n');
    }
    parts.push(pad);
  }

  parts.push(`</${tag}>`);
  return parts.join('');
}

function buildCss(level) {
  const parts = [];
  parts.push('/* Generated from editable_level_sample.json */');
  parts.push('/* Real game selectors observed in SuperMarkupWorld / IlMondoDelMarkup. */');

  for (const rule of level.cssRules || []) {
    parts.push(`${rule.selector} {\n${formatCssDeclarations(rule.declarations, 2)}\n}`);
  }

  const components = flattenComponents(level.components || []);
  for (const component of components) {
    if (!component.id || !component.css || Object.keys(component.css).length === 0) {
      continue;
    }

    parts.push(`#${component.id} {\n${formatCssDeclarations(component.css, 2)}\n}`);
  }

  return parts.join('\n\n') + '\n';
}

function buildDialogueComments(level) {
  const lines = [];
  for (const dialogue of level.dialogues || []) {
    lines.push(`  <!-- Dialogue ${dialogue.id}: ${dialogue.text} -->`);
  }
  for (const objective of level.objectives || []) {
    lines.push(`  <!-- Objective ${objective.id}: ${objective.instruction} -->`);
  }
  for (const rule of ((level.validation || {}).rules || [])) {
    lines.push(`  <!-- Validation ${rule.id}: ${rule.expectedSelector} -> ${rule.expectedProperty}=${rule.expectedValue} -->`);
  }
  return lines;
}

function buildHtml(level) {
  const meta = level.metadata || {};
  const topLevelComponents = level.components || [];
  const commentary = buildDialogueComments(level);
  const componentHtml = topLevelComponents
    .map((component) => renderComponent(component, 2))
    .join('\n\n');

  return `<!doctype html>
<html lang="${escapeHtml(meta.language || 'fr')}">
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(meta.title || 'Editable Level')}</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="sample_level.css">
</head>
<body>
${commentary.join('\n')}
${componentHtml ? `\n${componentHtml}\n` : '\n'}
</body>
</html>
`;
}

function main() {
  const raw = fs.readFileSync(inputPath, 'utf8');
  const level = JSON.parse(raw);

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const css = buildCss(level);
  const html = buildHtml(level);

  fs.writeFileSync(outputCssPath, css, 'utf8');
  fs.writeFileSync(outputHtmlPath, html, 'utf8');

  console.log(`Generated: ${path.relative(baseDir, outputHtmlPath)}`);
  console.log(`Generated: ${path.relative(baseDir, outputCssPath)}`);
}

main();
