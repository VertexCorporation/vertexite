const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const vm = require('node:vm');
const read = file => readFileSync(require('node:path').join(__dirname,'..',file),'utf8');

test('chat activity symbols are available in both styles and every locale', () => {
  const ctx = vm.createContext({window:{},document:{documentElement:{hasAttribute:()=>true}}});
  vm.runInContext(read('js/vertex-icons.js'),ctx);
  vm.runInContext(read('design/icons.js'),ctx);
  const design = read('design/design.js');
  vm.runInContext('const icons=window.vertexIcons;'+design.slice(design.indexOf('function symbol('),design.indexOf('const names=')),ctx);
  const {keys,labels} = vm.runInContext(read('design/locales.js')+';({keys:iconKeys,labels:translations})',ctx);
  const icons = ctx.window.vertexIcons;
  assert.equal(new Set(icons.map(i=>i.key)).size, icons.length);
  assert.deepEqual([...keys].sort(),Array.from(icons,i=>i.key).sort());
  for(const key of ['terminal','reasoning','calculation','memory-update','world']) {
    const entry = icons.find(i=>i.key===key);
    for(const style of ['on','off']) assert.match(entry[style],/^<svg[\s\S]*<\/svg>$/);
    for(const ui of Object.values(labels)) if(ui.icons) assert.ok(ui.icons[keys.indexOf(key)]);
  }
});
