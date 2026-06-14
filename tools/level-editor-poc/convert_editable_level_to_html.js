const fs = require('fs');
const path = require('path');

const baseDir = __dirname;
const outputDir = path.join(baseDir, 'output');
const defaultInputPath = path.join(baseDir, 'editable_level_sample.json');
const defaultOutputBaseName = 'sample_level';

function resolveInputPath(inputArg) {
  if (!inputArg) {
    return defaultInputPath;
  }

  return path.isAbsolute(inputArg) ? inputArg : path.resolve(process.cwd(), inputArg);
}

function resolveOutputPaths(outputBaseName) {
  const safeBaseName = outputBaseName || defaultOutputBaseName;
  return {
    htmlPath: path.join(outputDir, `${safeBaseName}.html`),
    levelsHtmlPath: path.join(outputDir, `${safeBaseName}_levels.html`),
    cssPath: path.join(outputDir, `${safeBaseName}.css`)
  };
}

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

  parts.push('/* Preview visibility helpers for the isolated POC only. */');
  parts.push(`.levels #goal,\n.levels .goal {\n${formatCssDeclarations({
    position: 'absolute',
    width: '40px',
    height: '40px',
    display: 'block',
    background: "linear-gradient(rgba(0, 247, 255, 0.7), rgba(235, 255, 0, 0.7)), url('../../../images/door.gif') no-repeat center center / contain",
    zIndex: '1'
  }, 2)}\n}`);
  parts.push(`.levels #levelplatform-left {\n${formatCssDeclarations({
    position: 'absolute',
    display: 'block',
    width: '200px',
    height: '20px',
    background: 'linear-gradient(rgba(13, 255, 0, 0.7), rgba(13, 255, 0, 0.7)), url(\'../../../images/pixeltexture.png\') repeat',
    boxShadow: '6px 6px 0px rgba(0, 0, 0, 0.7)',
    zIndex: '3'
  }, 2)}\n}`);
  parts.push(`.levels #wall-left {\n${formatCssDeclarations({
    position: 'absolute',
    display: 'block',
    width: '200px',
    height: '80px',
    background: 'linear-gradient(rgba(215, 102, 54, 0.7), rgba(215, 102, 54, 0.7)), url(\'../../../images/pixeltexture.png\') repeat',
    boxShadow: '6px 6px 0px rgba(0, 0, 0, 0.7)',
    zIndex: '2'
  }, 2)}\n}`);
  parts.push(`.levels #floating-platform {\n${formatCssDeclarations({
    position: 'absolute',
    display: 'block',
    width: '160px',
    height: '20px',
    background: 'linear-gradient(rgba(20, 51, 255, 0.7), rgba(20, 51, 255, 0.7)), url(\'../../../images/pixeltexture.png\') repeat',
    boxShadow: '6px 6px 0px rgba(0, 0, 0, 0.7)',
    zIndex: '4'
  }, 2)}\n}`);
  parts.push(`.levels #mid-platform {\n${formatCssDeclarations({
    position: 'absolute',
    display: 'block',
    width: '200px',
    height: '20px',
    background: 'linear-gradient(rgba(98, 113, 120, 0.7), rgba(98, 113, 120, 0.7)), url(\'../../../images/pixeltexture.png\') repeat',
    boxShadow: '6px 6px 0px rgba(0, 0, 0, 0.7)',
    zIndex: '3'
  }, 2)}\n}`);
  parts.push(`.levels #friend,\n.levels .friend {\n${formatCssDeclarations({
    position: 'absolute',
    width: '32px',
    height: '32px',
    display: 'block',
    background: "url('../../../images/friend.gif') no-repeat center center / contain",
    zIndex: '1'
  }, 2)}\n}`);
  parts.push(`.levels #guy {\n${formatCssDeclarations({
    position: 'absolute',
    width: '2em',
    height: '2em',
    display: 'block',
    background: "url('../../../images/player3.gif') no-repeat center center / 100%",
    zIndex: '4'
  }, 2)}\n}`);
  parts.push(`.levels .wall,\n.levels .levelplatform,\n.levels .platform,\n.levels .platform-no-bottom {\n${formatCssDeclarations({
    position: 'absolute',
    display: 'block',
    margin: '0',
    minHeight: '20px',
    minWidth: '20px',
    zIndex: '3'
  }, 2)}\n}`);
  parts.push(`.levels .obstacle {\n${formatCssDeclarations({
    position: 'absolute',
    display: 'block'
  }, 2)}\n}`);
  parts.push(`.levels .wall {\n${formatCssDeclarations({
    background: 'linear-gradient(rgba(215, 102, 54, 0.5), rgba(215, 102, 54, 0.5)), url(\'../../../images/pixeltexture.png\') repeat',
    boxShadow: '6px 6px 0px rgba(0, 0, 0, 0.7)'
  }, 2)}\n}`);
  parts.push(`.levels .wallleft,\n.levels .wallright {\n${formatCssDeclarations({
    position: 'absolute',
    display: 'block',
    width: '5em',
    height: '100%',
    zIndex: '2',
    background: 'linear-gradient(rgba(215, 102, 54, 0.45), rgba(215, 102, 54, 0.45)), url(\'../../../images/pixeltexture.png\') repeat'
  }, 2)}\n}`);
  parts.push(`.levels .water,\n.levels .deathfield {\n${formatCssDeclarations({
    position: 'absolute',
    display: 'block',
    width: '240px',
    height: '32px',
    background: "url('../../../images/water.gif') repeat-x",
    opacity: '0.95',
    zIndex: '1'
  }, 2)}\n}`);
  parts.push(`.levels .lava-pillar-left,\n.levels .lava-pillar-right {\n${formatCssDeclarations({
    position: 'absolute',
    display: 'block',
    width: '30px',
    height: '32px',
    background: 'linear-gradient(rgba(98, 113, 120, 0.5), rgba(98, 113, 120, 0.5)), url(\'../../../images/pixeltexture.png\') repeat',
    boxShadow: '6px 6px 0px rgba(0, 0, 0, 0.7)',
    zIndex: '-1'
  }, 2)}\n}`);
  parts.push(`.levels .lava-pillar-right {\n${formatCssDeclarations({
    left: '200px'
  }, 2)}\n}`);
  parts.push(`.levels .levelplatform {\n${formatCssDeclarations({
    boxShadow: '6px 6px 0px rgba(0, 0, 0, 0.7)',
    background: 'linear-gradient(rgba(13, 255, 0, 0.5), rgba(13, 255, 0, 0.5)), url(\'../../../images/pixeltexture.png\') repeat'
  }, 2)}\n}`);
  parts.push(`.levels .platform {\n${formatCssDeclarations({
    width: '200px',
    height: '20px',
    position: 'absolute',
    boxShadow: '6px 6px 0px rgba(0, 0, 0, 0.7)',
    background: 'linear-gradient(rgba(98, 113, 120, 0.5), rgba(98, 113, 120, 0.5)), url(\'../../../images/pixeltexture.png\') repeat',
    zIndex: '3',
    margin: '0'
  }, 2)}\n}`);
  parts.push(`.levels .platform-no-bottom {\n${formatCssDeclarations({
    width: '200px',
    height: '20px',
    position: 'absolute',
    boxShadow: '6px 6px 0px rgba(0, 0, 0, 0.7)',
    background: 'linear-gradient(rgba(20, 51, 255, 0.5), rgba(20, 51, 255, 0.5)), url(\'../../../images/pixeltexture.png\') repeat',
    zIndex: '3',
    margin: '0'
  }, 2)}\n}`);
  parts.push(`.levels #water-hazard,\n.levels .water,\n.levels .deathfield {\n${formatCssDeclarations({
    position: 'absolute',
    width: '240px',
    height: '20px',
    display: 'block',
    backgroundColor: 'rgba(255, 115, 0, 0.35)',
    border: '2px solid rgba(0, 0, 0, 0.25)',
    opacity: '0.95',
    zIndex: '1 !important'
  }, 2)}\n}`);
  parts.push(`.levels #lava-pillar-left,\n.levels #lava-pillar-right {\n${formatCssDeclarations({
    position: 'absolute',
    display: 'block',
    width: '28px',
    height: '48px',
    bottom: '0px',
    background: 'linear-gradient(rgba(255, 115, 0, 0.9), rgba(255, 210, 0, 0.75))',
    border: '2px solid rgba(0, 0, 0, 0.35)',
    opacity: '0.95',
    zIndex: '2'
  }, 2)}\n}`);
  parts.push(`.levels #lava-pillar-left {\n${formatCssDeclarations({
    left: '24px'
  }, 2)}\n}`);
  parts.push(`.levels #lava-pillar-right {\n${formatCssDeclarations({
    left: '188px'
  }, 2)}\n}`);
  parts.push(`.levels .hint {\n${formatCssDeclarations({
    display: 'block'
  }, 2)}\n}`);

  parts.push('/* Preview-local copies of the real motion keyframes from css/animations.css. */');
  parts.push(`@keyframes upAndDown {\n  0% { transform: translateY(0); }\n  50% { transform: translateY(-100px); }\n  100% { transform: translateY(0); }\n}`);
  parts.push(`@keyframes upAndDownAlt {\n  0% { transform: translateY(0); }\n  50% { transform: translateY(100px); }\n  100% { transform: translateY(0); }\n}`);
  parts.push(`@keyframes leftAndRight {\n  0% { transform: translateX(0); }\n  50% { transform: translateX(-100px); }\n  100% { transform: translateX(0); }\n}`);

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

function getRuntimeLevelId(level) {
  return (level.metadata && level.metadata.runtimeLevelId) || 'level9';
}

function findLevelRoot(level) {
  return (level.components || []).find((component) => {
    return Array.isArray(component.classes) && component.classes.includes('levels');
  }) || null;
}

function buildInlineStyleForRuntime(component) {
  const css = component.css || {};
  const entries = Object.entries(css).filter(([property]) => property !== 'position');
  if (entries.length === 0) {
    return '';
  }

  return entries
    .map(([property, value]) => `${toKebabCase(property)}:${value}`)
    .join(';');
}

function renderRuntimeAttributes(component, options = {}) {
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

  const style = buildInlineStyleForRuntime(component);
  if (style) {
    attributes.push(`style="${escapeHtml(style)}"`);
  }

  if (options.includeAttributes !== false) {
    const rawAttributes = component.attributes || {};
    for (const [name, value] of Object.entries(rawAttributes)) {
      if (name.indexOf('data-') === 0) {
        continue;
      }
      attributes.push(`${name}="${escapeHtml(value)}"`);
    }
  }

  return attributes.length > 0 ? ` ${attributes.join(' ')}` : '';
}

function renderRuntimeComponent(component, depth) {
  const pad = indent(depth);
  const tag = component.tag || 'div';
  const hasChildren = Array.isArray(component.children) && component.children.length > 0;
  const hasText = component.textContent !== undefined && component.textContent !== null && String(component.textContent).length > 0;
  const attrString = renderRuntimeAttributes(component, { includeAttributes: false });

  if (!hasChildren && !hasText) {
    return `${pad}<${tag}${attrString}></${tag}>`;
  }

  const parts = [`${pad}<${tag}${attrString}>`];
  if (hasText) {
    parts.push(escapeHtml(component.textContent));
  }
  if (hasChildren) {
    parts.push('\n');
    for (const child of component.children) {
      parts.push(renderRuntimeComponent(child, depth + 2));
      parts.push('\n');
    }
    parts.push(pad);
  }
  parts.push(`</${tag}>`);
  return parts.join('');
}

function buildLevelsHtml(level) {
  const meta = level.metadata || {};
  const runtimeLevelId = getRuntimeLevelId(level);
  const root = findLevelRoot(level);
  const children = root && Array.isArray(root.children) ? root.children : [];
  const content = children
    .map((component) => renderRuntimeComponent(component, 2))
    .join('\n\n');

  return `<!doctype html>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<div class='levels' id='${escapeHtml(runtimeLevelId)}'>
${content ? `${content}\n` : ''}
</div>
`;
}

function main() {
  const inputPath = resolveInputPath(process.argv[2]);
  const outputPaths = resolveOutputPaths(process.argv[3]);
  const raw = fs.readFileSync(inputPath, 'utf8');
  const level = JSON.parse(raw);

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const css = buildCss(level);
  const html = buildHtml(level);
  const levelsHtml = buildLevelsHtml(level);

  fs.writeFileSync(outputPaths.cssPath, css, 'utf8');
  fs.writeFileSync(outputPaths.htmlPath, html, 'utf8');
  fs.writeFileSync(outputPaths.levelsHtmlPath, levelsHtml, 'utf8');

  console.log(`Generated: ${path.relative(baseDir, outputPaths.htmlPath)}`);
  console.log(`Generated: ${path.relative(baseDir, outputPaths.cssPath)}`);
  console.log(`Generated: ${path.relative(baseDir, outputPaths.levelsHtmlPath)}`);
}

main();
