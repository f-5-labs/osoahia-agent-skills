import { access, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const expectedSkills = [
  'osoahia-business-operations',
  'osoahia-customer-management',
  'osoahia-expense-management',
  'osoahia-financial-reporting',
  'osoahia-inventory-management',
  'osoahia-invoice-review',
  'osoahia-purchasing-management',
];
const expectedTools = [
  'osoahia_whoami',
  'osoahia_list_modules',
  'osoahia_setup_readiness',
  'osoahia_list_locations',
  'osoahia_list_products',
  'osoahia_get_product',
  'osoahia_list_stock_levels',
  'osoahia_upsert_product',
  'osoahia_set_stock_quantity',
  'osoahia_list_expenses',
  'osoahia_upsert_expense',
  'osoahia_list_customers',
  'osoahia_get_customer',
  'osoahia_upsert_customer',
  'osoahia_list_suppliers',
  'osoahia_list_supplier_contacts',
  'osoahia_upsert_supplier',
  'osoahia_upsert_supplier_contact',
  'osoahia_list_purchase_orders',
  'osoahia_get_purchase_order',
  'osoahia_create_purchase_order_draft',
  'osoahia_edit_purchase_order_draft',
  'osoahia_submit_purchase_order_for_approval',
  'osoahia_place_purchase_order',
  'osoahia_approve_purchase_order',
  'osoahia_list_invoices',
  'osoahia_get_invoice',
  'osoahia_report_catalog',
  'osoahia_run_report',
];
const expectedWrites = [
  'osoahia_upsert_product',
  'osoahia_set_stock_quantity',
  'osoahia_upsert_expense',
  'osoahia_upsert_customer',
  'osoahia_upsert_supplier',
  'osoahia_upsert_supplier_contact',
  'osoahia_create_purchase_order_draft',
  'osoahia_edit_purchase_order_draft',
  'osoahia_submit_purchase_order_for_approval',
  'osoahia_place_purchase_order',
  'osoahia_approve_purchase_order',
];
const failures = [];

async function readJson(relativePath) {
  return JSON.parse(await readFile(path.join(root, relativePath), 'utf8'));
}

function check(condition, message) {
  if (!condition) failures.push(message);
}

function frontmatterValue(source, key) {
  const frontmatter = source.match(/^---\n([\s\S]*?)\n---/u)?.[1] ?? '';
  return frontmatter.match(new RegExp(`^${key}:\\s*(.+)$`, 'mu'))?.[1]?.trim() ?? '';
}

async function validate() {
  const codex = await readJson('.codex-plugin/plugin.json');
  const claude = await readJson('.claude-plugin/plugin.json');
  const cursor = await readJson('.cursor-plugin/plugin.json');
  const mcp = await readJson('.mcp.json');
  const marketplace = await readJson('.agents/plugins/marketplace.json');
  const scenarios = await readJson('evals/scenarios.json');
  const toolCatalog = await readFile(path.join(root, 'references/tool-catalog.md'), 'utf8');
  const roadmap = await readFile(path.join(root, 'ROADMAP.md'), 'utf8');

  check(codex.name === 'osoahia', 'Codex manifest must use plugin name osoahia.');
  check(codex.version === claude.version, 'Codex and Claude versions must match.');
  check(codex.version === cursor.version, 'Codex and Cursor versions must match.');
  check(codex.skills === './skills/', 'Codex manifest must discover the skills directory.');
  check(codex.mcpServers === './.mcp.json', 'Codex manifest must expose the MCP config.');
  check(codex.repository === 'https://github.com/f-5-labs/osoahia-agent-skills', 'Repository URL is incorrect.');
  check(mcp.mcpServers?.osoahia?.url === 'https://api.osoahia.app/mcp', 'MCP URL is incorrect.');
  check(marketplace.plugins?.some((plugin) => plugin.name === 'osoahia'), 'Marketplace must list OsoAhia.');

  for (const required of ['LICENSE', 'README.md', 'ROADMAP.md', 'references/governance.md', 'references/write-contracts.md', 'references/errors.md']) {
    await access(path.join(root, required));
  }

  const skillEntries = await readdir(path.join(root, 'skills'), { withFileTypes: true });
  const skills = skillEntries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
  check(JSON.stringify(skills) === JSON.stringify(expectedSkills), 'Unexpected focused skill set.');

  for (const skill of expectedSkills) {
    const base = path.join(root, 'skills', skill);
    const source = await readFile(path.join(base, 'SKILL.md'), 'utf8');
    const openai = await readFile(path.join(base, 'agents', 'openai.yaml'), 'utf8');
    check(frontmatterValue(source, 'name') === skill, `${skill}: frontmatter name mismatch.`);
    check(frontmatterValue(source, 'description').length >= 120, `${skill}: trigger is too vague.`);
    check(!/\bTODO\b|\[TODO/u.test(source), `${skill}: unresolved template marker.`);
    check(source.includes('../../references/'), `${skill}: shared contract reference is missing.`);
    check(openai.includes(`$${skill}`), `${skill}: default prompt must invoke the skill.`);
    check(/type:\s*['"]?mcp['"]?/u.test(openai), `${skill}: MCP dependency is missing.`);
    check(openai.includes('https://api.osoahia.app/mcp'), `${skill}: MCP URL is missing.`);
  }

  const documentedTools = [...toolCatalog.matchAll(/\| `((?:osoahia_)[a-z_]+)` \|/gu)].map((match) => match[1]);
  check(documentedTools.length === expectedTools.length, 'Tool catalog must contain exactly 29 tool rows.');
  for (const tool of expectedTools) {
    const count = documentedTools.filter((documented) => documented === tool).length;
    check(count === 1, `${tool}: tool catalog must contain exactly one contract row.`);
  }
  const writeRows = [...toolCatalog.matchAll(/\| `(osoahia_[a-z_]+)` \|[^\n]+\| Write \|/gu)].map((match) => match[1]);
  check(JSON.stringify(writeRows) === JSON.stringify(expectedWrites), 'The catalog must expose exactly the eleven approved write tools.');

  check(scenarios.version === 1, 'Eval fixture version must be 1.');
  check(scenarios.scenarios?.length === 28, 'Exactly 28 routing and safety scenarios are required.');
  const scenarioIds = new Set(scenarios.scenarios?.map((scenario) => scenario.id));
  check(scenarioIds.size === scenarios.scenarios?.length, 'Eval scenario IDs must be unique.');
  const covered = new Set(scenarios.scenarios?.map((scenario) => scenario.skill));
  for (const skill of expectedSkills) check(covered.has(skill), `${skill}: no eval coverage.`);
  for (const scenario of scenarios.scenarios ?? []) {
    for (const tool of [...(scenario.expectedTools ?? []), ...(scenario.forbiddenTools ?? [])]) {
      check(expectedTools.includes(tool), `${scenario.id}: unknown tool ${tool}.`);
    }
  }

  for (const phrase of ['ocr', 'product-image generation', 'not available']) {
    check(roadmap.toLowerCase().includes(phrase), `Roadmap must preserve the ${phrase} capability boundary.`);
  }
}

await validate();

if (failures.length) {
  console.error(`OsoAhia bundle validation failed (${failures.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}

console.log('OsoAhia bundle validation passed: 7 skills, 29 tools, 11 writes, and 28 scenarios.');
