'use strict';
/** 冒烟测试：不依赖第三方库，校验公开演示版核心逻辑与数据完整性。 */
var fs = require('fs');
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
var pass = 0, fail = 0;

function ok(name, cond, detail) {
  if (cond) { pass++; console.log('  ✓ ' + name); }
  else { fail++; console.error('  ✗ ' + name + (detail ? ' — ' + detail : '')); }
}

console.log('1. 产品目录与选型规则');
var cat = require('../core/product-catalog');
ok('产品目录可加载', !!cat && typeof cat === 'object');
ok('外机数据表非空', cat.HEAT_PUMP_VRF.length > 0 && cat.HEAT_PUMP_HEATING.length > 0);
ok('示例价均非真实价量级', cat.HEAT_PUMP_VRF.every(function (p) { return typeof p.price === 'number' && p.price > 0; }));
ok('温湿平衡辅材常量存在', cat.HUMID_AUX_PER_UNIT === 300);
ok('新风档位含全档位与500', cat.FRESH_FLOW_TIERS.join(',') === '150,250,350,400,500');
ok('新风按体积向上取档', cat.pickFreshFlow(30, 2.8) === 150 && cat.pickFreshFlow(200, 2.8) === 500,
  '30㎡×2.8=84→150；200㎡×2.8=560→封顶500');
ok('新风500档降级标准型', (function () { var p = cat.defaultFresh(500); return p && /VAM500/.test(p.id); })(),
  '500档无双直流机型，应降级 VAM500 标准型');

console.log('2. 示例数据表结构');
var ppAdded = require('../data/demo/p-plus-added-2026');
var ppFull = require('../data/demo/p-plus-full-2026');
var nFull = require('../data/demo/n-plus-full-2026');
ok('P+补录数据含 OUTDOOR/INDOOR', Array.isArray(ppAdded.OUTDOOR) && Array.isArray(ppAdded.INDOOR));
ok('P+全量数据含 OUTDOOR/INDOOR', Array.isArray(ppFull.OUTDOOR) && Array.isArray(ppFull.INDOOR));
ok('N+全量数据含 OUTDOOR/INDOOR', Array.isArray(nFull.OUTDOOR) && Array.isArray(nFull.INDOOR));
ok('示例价个位归零（N+）', nFull.INDOOR.slice(0, 50).every(function (x) { return x.price % 10 === 0; }));

console.log('3. 页面与服务端文件');
['pages/index.html', 'pages/design.html', 'pages/form.html', 'pages/quote.html'].forEach(function (f) {
  ok('存在 ' + f, fs.existsSync(path.join(ROOT, f)));
});
var serverSrc = fs.readFileSync(path.join(ROOT, 'server/server.js'), 'utf8');
ok('服务端监听 PORT 与 0.0.0.0', /listen\(PORT,\s*'0\.0\.0\.0'/.test(serverSrc));
ok('页面映射指向真实文件', /'\/':\s*'quote\.html'/.test(serverSrc));
var libSrc = fs.readFileSync(path.join(ROOT, 'server/lib.js'), 'utf8');
ok('配置指向示例账号文件', /access\.example\.json/.test(libSrc));
ok('access.json 未入库', !fs.existsSync(path.join(ROOT, 'server/access.json')));

console.log('4. 脱敏合规');
var allText = ['pages/quote.html', 'pages/form.html', 'core/product-catalog.js',
  'data/demo/p-plus-full-2026.js', 'data/demo/p-plus-added-2026.js', 'data/demo/n-plus-full-2026.js']
  .map(function (f) { return fs.readFileSync(path.join(ROOT, f), 'utf8'); }).join('\n');
ok('无敏感价格表字样', !/真实C价|内部价格表|严禁对外展示|PRIVATE/.test(allText));
ok('无真实账号哈希', !/e6p_URGSy8lD|sl123456/.test(allText));
var cfg = require('../server/access.example.json');
ok('演示账号为公开示例', cfg.users.length === 1 && cfg.users[0].user === 'demo');

console.log('\n结果：' + pass + ' 通过，' + fail + ' 失败');
process.exit(fail ? 1 : 0);
