'use strict';
var fs = require('fs');
var lib = require('./lib');

function usage() {
  console.log('用法：');
  console.log('  node deploy/manage.js init                     初始化 access.json（仅首次）');
  console.log('  node deploy/manage.js add <账号> <说明> [密码]  新增试用账号');
  console.log('  node deploy/manage.js pass <账号> <新密码>      修改账号密码');
  console.log('  node deploy/manage.js adminpass <新密码>        修改管理员密码');
  console.log('  node deploy/manage.js disable <账号>           停用账号');
  console.log('  node deploy/manage.js enable <账号>            启用账号');
  console.log('  node deploy/manage.js pause                    暂停全站试用');
  console.log('  node deploy/manage.js resume                   恢复全站试用');
  console.log('  node deploy/manage.js logoutall                注销全部会话');
  console.log('  node deploy/manage.js list                     查看账号与状态');
}

var cmd = process.argv[2] || '';
var exists = fs.existsSync(lib.CONFIG_PATH);

if (cmd === 'init') {
  if (exists) { console.error('access.json 已存在，init 拒绝覆盖。如需重置请先手动删除该文件。'); process.exit(1); }
  var trialPass = lib.randomPassword();
  var adminPass = lib.randomPassword();
  var hp = lib.hashPassword(trialPass);
  var ha = lib.hashPassword(adminPass);
  var cfg = lib.defaultConfig();
  cfg.users.push({ user: 'trial', label: '公开演示', salt: hp.salt, hash: hp.hash, enabled: true });
  cfg.admin = { salt: ha.salt, hash: ha.hash };
  lib.saveConfig(cfg);
  console.log('已生成 deploy/access.json');
  console.log('试用账号: trial');
  console.log('试用密码: ' + trialPass);
  console.log('管理员密码: ' + adminPass);
  console.log('请妥善保存，密码不在文件中明文存储。');
  process.exit(0);
}

if (!exists) { console.error('access.json 不存在，请先运行 init。'); process.exit(1); }
var cfg = lib.loadConfig();

function save(msg) { lib.saveConfig(cfg); console.log(msg); }

if (cmd === 'list') {
  console.log('全局试用状态: ' + (cfg.trialEnabled ? '试用中' : '已暂停'));
  console.log('会话 epoch: ' + cfg.sessionEpoch);
  console.log('账号列表:');
  cfg.users.forEach(function (u) {
    console.log('  ' + u.user + '\t' + (u.label || '') + '\t' + (u.enabled ? '正常' : '已停用'));
  });
  process.exit(0);
}

if (cmd === 'add') {
  var user = process.argv[3] || '';
  var label = process.argv[4] || '';
  var pass = process.argv[5] || lib.randomPassword();
  if (!user) { console.error('缺少账号。'); usage(); process.exit(1); }
  if (lib.findUser(cfg, user)) { console.error('账号已存在: ' + user); process.exit(1); }
  var h = lib.hashPassword(pass);
  cfg.users.push({ user: user, label: label, salt: h.salt, hash: h.hash, enabled: true });
  save('已新增账号: ' + user + ' / 密码: ' + pass);
  process.exit(0);
}

if (cmd === 'pass') {
  var u1 = process.argv[3] || '';
  var p1 = process.argv[4] || '';
  var t1 = lib.findUser(cfg, u1);
  if (!t1) { console.error('账号不存在: ' + u1); process.exit(1); }
  if (p1.length < 6) { console.error('密码至少 6 位。'); process.exit(1); }
  var h1 = lib.hashPassword(p1);
  t1.salt = h1.salt; t1.hash = h1.hash;
  cfg.sessionEpoch += 1;
  save('已修改 ' + u1 + ' 密码，并注销全部会话。');
  process.exit(0);
}

if (cmd === 'adminpass') {
  var ap = process.argv[3] || '';
  if (ap.length < 6) { console.error('管理员密码至少 6 位。'); process.exit(1); }
  var ah = lib.hashPassword(ap);
  cfg.admin = { salt: ah.salt, hash: ah.hash };
  save('管理员密码已修改。下次登录请使用新密码。');
  process.exit(0);
}

if (cmd === 'disable' || cmd === 'enable') {
  var u2 = process.argv[3] || '';
  var t2 = lib.findUser(cfg, u2);
  if (!t2) { console.error('账号不存在: ' + u2); process.exit(1); }
  t2.enabled = (cmd === 'enable');
  save('账号 ' + u2 + (t2.enabled ? ' 已启用。' : ' 已停用。'));
  process.exit(0);
}

if (cmd === 'pause') {
  cfg.trialEnabled = false;
  cfg.sessionEpoch += 1;
  save('已暂停全站试用，并注销全部会话。');
  process.exit(0);
}

if (cmd === 'resume') {
  cfg.trialEnabled = true;
  save('已恢复全站试用。');
  process.exit(0);
}

if (cmd === 'logoutall') {
  cfg.sessionEpoch += 1;
  save('已注销全部会话（epoch=' + cfg.sessionEpoch + '）。');
  process.exit(0);
}

console.error('未知命令: ' + cmd);
usage();
process.exit(1);
