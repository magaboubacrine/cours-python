const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const processEnvPython = process.env.PYTHON || "python3";

function element(value = "") {
  const handlers = {};
  return {
    value, textContent: "", className: "", disabled: false,
    addEventListener(type, handler) { (handlers[type] ||= []).push(handler); },
    dispatchEvent(event) { for (const handler of handlers[event.type] || []) handler(event); },
    async click() { for (const handler of handlers.click || []) await handler(); },
    closest() { return null; }
  };
}

const code = element("print('initial')");
const output = element();
const run = element();
const reset = element();
const status = element();
const select = element("moyenne");
const check = element();
const result = element();
const elements = {
  "#python-code": code, "#python-output": output, ".playground-run": run,
  ".playground-reset": reset, ".playground-status": status,
  "#challenge-select": select, ".challenge-check": check, ".challenge-result": result
};
const playground = { querySelector(selector) { return elements[selector]; } };
const values = new Map();
let attempts = 0;
const runner = `
import ast, contextlib, io, json, sys
tree = ast.parse(sys.argv[1])
last = tree.body.pop()
namespace = {}
with contextlib.redirect_stdout(io.StringIO()):
    exec(compile(tree, "<test>", "exec"), namespace)
    result = eval(compile(ast.Expression(last.value), "<test>", "eval"), namespace)
print(json.dumps(result))
`;
const context = {
  document: { querySelector(selector) { return selector === ".python-playground" ? playground : null; } },
  localStorage: {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, value); }
  },
  window: {
    async loadPyodide() {
      attempts++;
      if (attempts === 1) throw new Error("offline");
      return {
        async runPythonAsync(source) {
          const process = spawnSync(processEnvPython, ["-c", runner, source], { encoding: "utf8" });
          if (process.status !== 0) throw new Error(process.stderr);
          return JSON.parse(process.stdout);
        }
      };
    }
  },
  Event: class { constructor(type) { this.type = type; } },
  currentLanguage: "fr",
  console
};
const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
vm.runInNewContext(app.slice(app.indexOf("const playground ="), app.indexOf("const menuToggle =")), context);

(async () => {
  code.value = "def moyenne(xs):\n    if not xs: raise ValueError()\n    return sum(xs)/len(xs)";
  await check.click();
  assert.match(result.textContent, /chargé/);
  await check.click();
  assert.equal(attempts, 2);
  assert.equal(result.className, "challenge-result success");

  code.value = "def moyenne(xs): return 15";
  await check.click();
  assert.equal(result.className, "challenge-result error");

  select.value = "suite";
  code.value = "def termes_suite(n):\n    a, b = 0, 1\n    r = []\n    for _ in range(n):\n        r.append(a)\n        a, b = b, (a+b)/2\n    return r";
  await check.click();
  assert.equal(result.className, "challenge-result success");

  select.value = "passage";
  code.value = "def premier_passage(path, target):\n    return next((i for i, x in enumerate(path) if i > 0 and x == target), None)";
  await check.click();
  assert.equal(result.className, "challenge-result success");
  code.value = "def premier_passage(path, target): return 1";
  await check.click();
  assert.equal(result.className, "challenge-result error");
})().catch((error) => { console.error(error); process.exitCode = 1; });
