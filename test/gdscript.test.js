const { test } = require("node:test");
const assert = require("node:assert");
const hljs = require("highlight.js/lib/core");
const gdscript = require("../src/index.js");

hljs.registerLanguage("gdscript", gdscript);

const highlight = (code) => hljs.highlight(code, { language: "gdscript" }).value;

test("marks keywords, built-ins and literals", () => {
  const html = highlight("extends Node\nvar ready = true\nfunc _ready():\n\treturn abs(-1)");
  assert.match(html, /<span class="hljs-keyword">extends<\/span>/);
  assert.match(html, /<span class="hljs-keyword">var<\/span>/);
  assert.match(html, /<span class="hljs-literal">true<\/span>/);
  assert.match(html, /<span class="hljs-built_in">abs<\/span>/);
});

test("marks function names", () => {
  const html = highlight("func two_fer(name = \"you\"):\n\tpass");
  assert.match(html, /<span class="hljs-title">two_fer<\/span>/);
});

test("marks comments and docstrings", () => {
  const html = highlight("# a comment\n\"\"\"a docstring\"\"\"");
  assert.match(html, /<span class="hljs-comment"># a comment<\/span>/);
  assert.match(html, /<span class="hljs-comment">&quot;&quot;&quot;a docstring&quot;&quot;&quot;<\/span>/);
});

test("can be found by its aliases", () => {
  assert.ok(hljs.getLanguage("godot"));
});
