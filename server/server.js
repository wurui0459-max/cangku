'use strict';
var http = require('http');
var fs = require('fs');
var path = require('path');
var crypto = require('crypto');
var lib = require('./lib');

var ROOT = path.resolve(__dirname, '..');
var BASE_DIR = path.join(ROOT, 'pages');
var PORT = process.env.PORT || 8787;

var PAGES = {
  '/': 'quote.html',
  '/quote': 'quote.html',
  '/form': 'form.html',
  '/guide': 'index.html',
  '/design': 'design.html',
  '/03_中央空调选型报价台（演示版）.html': 'quote.html',
  '/02_需求输入表单页.html': 'form.html',
  '/00_从这里开始-作品集说明.html': 'index.html',
  '/01_作品方案设计.html': 'design.html'
};

var sessions = new Map();
var adminSessions = new Map();
var fails = new Map();
var cfgCache = null;
var cfgMtime = 0;

function currentConfig() {
  var st;
  try { st = fs.statSync(lib.CONFIG_PATH); } catch (e) { return lib.loadConfig(); }
  if (!cfgCache || st.mtimeMs !== cfgMtime) {
    cfgCache = lib.loadConfig();
    cfgMtime = st.mtimeMs;
  }
  return cfgCache;
}

function saveAndReload(cfg) {
  lib.saveConfig(cfg);
  cfgCache = null;
  cfgMtime = 0;
}

function esc(s) { return lib.escapeHtml(s); }

// 本地开发预览放行：WorkBuddy 预览面板以 iframe 内嵌页面，SAMEORIGIN 会导致白屏。
// 仅当请求 Host 是本机回环地址（localhost / 127.0.0.1 / ::1）时不下发 X-Frame-Options；
// 线上域名仍保持 SAMEORIGIN，生产行为不变。
function isLocalPreview(req) {
  var host = (req && req.headers && req.headers.host) || '';
  host = String(host).replace(/:\d+$/, '').replace(/^\[/, '').replace(/\]$/, '').toLowerCase();
  return host === 'localhost' || host === '127.0.0.1' || host === '::1';
}

function baseHeaders(extra, req) {
  var h = {
    'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
    'Pragma': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'no-referrer'
  };
  if (isLocalPreview(req)) delete h['X-Frame-Options'];
  if (extra) Object.keys(extra).forEach(function (k) { h[k] = extra[k]; });
  return h;
}

function send(res, status, text, headers) {
  var buf = Buffer.from(text, 'utf8');
  var h = baseHeaders(headers || {}, res.req);
  h['Content-Type'] = (h['Content-Type'] || 'text/html; charset=utf-8');
  h['Content-Length'] = buf.length;
  res.writeHead(status, h);
  res.end(buf);
}

function redirect(res, location, headers) {
  var h = baseHeaders(headers || {}, res.req);
  h['Location'] = location;
  res.writeHead(302, h);
  res.end();
}

function readBody(req) {
  return new Promise(function (resolve, reject) {
    var size = 0;
    var chunks = [];
    req.on('data', function (c) {
      size += c.length;
      if (size > 65536) { reject(new Error('body too large')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', function () { resolve(Buffer.concat(chunks).toString('utf8')); });
    req.on('error', reject);
  });
}

function cookieGet(req, name) {
  var raw = req.headers.cookie || '';
  var parts = raw.split(';');
  for (var i = 0; i < parts.length; i++) {
    var p = parts[i].trim();
    var eq = p.indexOf('=');
    if (eq > 0 && p.slice(0, eq) === name) return decodeURIComponent(p.slice(eq + 1));
  }
  return '';
}

function cookieSet(name, value, maxAge) {
  return name + '=' + encodeURIComponent(value) + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + maxAge;
}

function cookieClear(name) {
  return name + '=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0';
}

function ipOf(req) {
  return (req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').toString().split(',')[0].trim();
}

function rateBlocked(key) {
  var r = fails.get(key);
  if (!r) return false;
  if (r.until && r.until < Date.now()) { fails.delete(key); return false; }
  return r.count >= 5;
}

function rateMark(key) {
  var r = fails.get(key) || { count: 0, until: 0 };
  r.count += 1;
  if (r.count >= 5) r.until = Date.now() + 60000;
  fails.set(key, r);
}

function rateClear(key) { fails.delete(key); }

function safeNext(n) {
  if (!n || n.charAt(0) !== '/' || n.indexOf('//') === 0) return '/';
  if (n.indexOf('/login') === 0 || n.indexOf('/admin') === 0) return '/';
  return n;
}

function sessionOf(req, cfg) {
  var token = cookieGet(req, 'fde_session');
  if (!token) return null;
  var s = sessions.get(token);
  if (!s) return null;
  if (s.epoch !== cfg.sessionEpoch || s.expires < Date.now()) {
    sessions.delete(token);
    return null;
  }
  var u = lib.findUser(cfg, s.user);
  if (!u || !u.enabled) return null;
  return { token: token, user: s.user, label: u.label || u.user };
}

function adminOf(req, cfg) {
  var token = cookieGet(req, 'fde_admin');
  if (!token) return null;
  var s = adminSessions.get(token);
  if (!s) return null;
  if (s.expires < Date.now()) {
    adminSessions.delete(token);
    return null;
  }
  return { token: token };
}

function style() {
  return '<style>'
    + 'body{margin:0;font-family:-apple-system,"Segoe UI","Microsoft YaHei",sans-serif;background:#f4f6f8;color:#1f2937}'
    + '.wrap{max-width:520px;margin:8vh auto;padding:0 18px}.box{background:#fff;border:1px solid #e3e8eb;border-radius:12px;padding:28px;box-shadow:0 8px 24px rgba(15,23,42,.06)}'
    + 'h1{font-size:21px;margin:0 0 6px}.sub{color:#6b7280;font-size:13px;margin:0 0 20px}'
    + 'label{display:block;font-size:13px;font-weight:600;margin:14px 0 6px}input[type=text],input[type=password]{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #d1d5db;border-radius:7px;font-size:14px}'
    + 'button{margin-top:18px;padding:10px 18px;border:0;border-radius:7px;background:#0f6e56;color:#fff;font-size:14px;font-weight:600;cursor:pointer}button:hover{background:#085041}'
    + '.btn-danger{background:#b91c1c}.btn-danger:hover{background:#991b1b}.btn-gray{background:#6b7280}.btn-gray:hover{background:#4b5563}'
    + '.warn{background:#fef2f2;border:1px solid #fecaca;color:#b91c1c;padding:10px 12px;border-radius:7px;font-size:13px;margin:10px 0}'
    + '.ok{background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;padding:10px 12px;border-radius:7px;font-size:13px;margin:10px 0}'
    + '.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.row form{margin:0}'
    + 'table{width:100%;border-collapse:collapse;margin-top:12px;font-size:13px}td,th{padding:8px;border-bottom:1px solid #e5e7eb;text-align:left}'
    + '.mini{padding:5px 9px;margin:0;font-size:12px}.admin{max-width:760px}'
    + '</style>';
}

function layout(title, body) {
  return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">'
    + '<meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>' + esc(title) + '</title>' + style() + '</head><body>' + body + '</body></html>';
}

function loginPage(cfg, next, msg) {
  var paused = !cfg.trialEnabled;
  var body = '<div class="wrap"><div class="box">'
    + '<h1>中央空调选型报价台（演示版）</h1>'
    + '<p class="sub">公开演示 · 账号受限访问</p>'
    + (paused ? '<div class="warn">试用已被管理员暂停，请联系负责人。</div>' : '')
    + (msg ? '<div class="warn">' + esc(msg) + '</div>' : '')
    + '<form method="post" action="/login">'
    + '<input type="hidden" name="next" value="' + esc(next || '/') + '">'
    + '<label>账号</label><input type="text" name="user" required autofocus autocomplete="username">'
    + '<label>密码</label><input type="password" name="pass" required autocomplete="current-password">'
    + '<button type="submit">登录</button></form></div></div>';
  return layout('公开演示登录', body);
}

function pausedPage() {
  return layout('试用已暂停', '<div class="wrap"><div class="box"><h1>试用已暂停</h1>'
    + '<p class="sub">管理员已暂停本次公开演示，页面暂时不可用。</p>'
    + '<a href="/admin">管理员入口</a></div></div>');
}

function adminLoginPage(msg) {
  return layout('管理员入口', '<div class="wrap"><div class="box">'
    + '<h1>管理员入口</h1><p class="sub">远程暂停 / 恢复试用、注销会话、管理账号</p>'
    + (msg ? '<div class="warn">' + esc(msg) + '</div>' : '')
    + '<form method="post" action="/admin/login">'
    + '<label>管理员密码</label><input type="password" name="pass" required autocomplete="current-password">'
    + '<button type="submit">进入管理台</button></form></div></div>');
}

function adminPage(cfg, msg) {
  var v = lib.loadVersion();
  var rows = cfg.users.map(function (u) {
    var act = u.enabled ? 'disable' : 'enable';
    var label = u.enabled ? '停用' : '启用';
    var cls = u.enabled ? 'btn-danger' : '';
    return '<tr><td>' + esc(u.user) + '</td><td>' + esc(u.label || '') + '</td>'
      + '<td>' + (u.enabled ? '<span style="color:#065f46">正常</span>' : '<span style="color:#b91c1c">已停用</span>') + '</td>'
      + '<td><form method="post" action="/admin/action"><input type="hidden" name="action" value="' + act + '">'
      + '<input type="hidden" name="user" value="' + esc(u.user) + '"><button class="mini ' + cls + '" type="submit">' + label + '</button></form></td>'
      + '<td><form method="post" action="/admin/action"><input type="hidden" name="action" value="pass">'
      + '<input type="hidden" name="user" value="' + esc(u.user) + '"><input type="password" name="pass" placeholder="新密码" style="width:120px;padding:5px">'
      + '<button class="mini btn-gray" type="submit">改密</button></form></td></tr>';
  }).join('');

  var body = '<div class="wrap admin"><div class="box">'
    + '<h1>试用管理台</h1><p class="sub">' + esc(v.name) + ' · ' + esc(v.version) + ' · 全局状态：'
    + (cfg.trialEnabled ? '<span style="color:#065f46">试用中</span>' : '<span style="color:#b91c1c">已暂停</span>')
    + ' · 会话版本 epoch=' + esc(cfg.sessionEpoch) + '</p>'
    + (msg ? '<div class="ok">' + esc(msg) + '</div>' : '')
    + '<div class="row">'
    + '<form method="post" action="/admin/action"><input type="hidden" name="action" value="pause"><button class="btn-danger" type="submit">暂停试用</button></form>'
    + '<form method="post" action="/admin/action"><input type="hidden" name="action" value="resume"><button type="submit">恢复试用</button></form>'
    + '<form method="post" action="/admin/action"><input type="hidden" name="action" value="logoutall"><button class="btn-gray" type="submit">注销全部会话</button></form>'
    + '<a href="/admin/logout">退出管理</a>'
    + '</div>'
    + '<h3>账号</h3><table><thead><tr><th>账号</th><th>说明</th><th>状态</th><th>操作</th><th>改密</th></tr></thead><tbody>' + rows + '</tbody></table>'
    + '<h3>新增账号</h3><form method="post" action="/admin/action">'
    + '<input type="hidden" name="action" value="add">'
    + '<input type="text" name="user" placeholder="账号" required style="width:32%">'
    + '<input type="text" name="label" placeholder="说明（如：张三-销售）" style="width:38%">'
    + '<input type="password" name="pass" placeholder="初始密码" required style="width:26%">'
    + '<button type="submit">新增</button></form>'
    + '<h3>修改管理员密码</h3><form method="post" action="/admin/action">'
    + '<input type="hidden" name="action" value="adminpass">'
    + '<input type="password" name="oldpass" placeholder="当前管理员密码" required style="width:44%">'
    + '<input type="password" name="newpass" placeholder="新管理员密码（至少6位）" required style="width:52%">'
    + '<button type="submit">修改</button></form>'
    + '</div></div>';
  return layout('试用管理台', body);
}

function injectBadge(html, sess, cfg) {
  var v = lib.loadVersion();
  var bar = '<div id="fde-gate-bar" style="position:fixed;left:12px;bottom:10px;z-index:99999;'
    + 'background:rgba(17,24,39,.86);color:#fff;padding:5px 9px;border-radius:6px;'
    + 'font:11px/1.5 -apple-system,\'Segoe UI\',\'Microsoft YaHei\',sans-serif;max-width:calc(100vw - 24px);box-sizing:border-box;'
    + 'box-shadow:0 4px 14px rgba(0,0,0,.18)">'
    + '公开演示 · ' + esc(v.version) + ' · ' + esc(sess.label) + ' · <a href="/logout" style="color:#8ee6c8;text-decoration:none">退出</a>'
    + '</div>';
  if (/<\/body\s*>/i.test(html)) return html.replace(/<\/body\s*>/i, bar + '</body>');
  return html + bar;
}

function handleAdmin(req, res, u, cfg) {
  var p = u.pathname;

  if (p === '/admin/login' && req.method === 'POST') {
    readBody(req).then(function (body) {
      var form = new URLSearchParams(body);
      var pass = form.get('pass') || '';
      var key = 'admin:' + ipOf(req);
      if (rateBlocked(key)) {
        send(res, 429, adminLoginPage('尝试次数过多，请 1 分钟后再试。'));
        return;
      }
      if (!cfg.admin || !cfg.admin.hash || !lib.verifyPassword(pass, cfg.admin.salt, cfg.admin.hash)) {
        rateMark(key);
        send(res, 200, adminLoginPage('管理员密码错误。'));
        return;
      }
      rateClear(key);
      var token = crypto.randomBytes(24).toString('hex');
      adminSessions.set(token, { epoch: cfg.sessionEpoch, expires: Date.now() + cfg.sessionHours * 3600000 });
      redirect(res, '/admin', { 'Set-Cookie': cookieSet('fde_admin', token, cfg.sessionHours * 3600) });
    }).catch(function () { send(res, 400, adminLoginPage('请求内容无效。')); });
    return;
  }

  if (p === '/admin/logout') {
    var at = cookieGet(req, 'fde_admin');
    if (at) adminSessions.delete(at);
    redirect(res, '/admin', { 'Set-Cookie': cookieClear('fde_admin') });
    return;
  }

  if (p === '/admin/action' && req.method === 'POST') {
    if (!adminOf(req, cfg)) { redirect(res, '/admin'); return; }
    readBody(req).then(function (body) {
      var form = new URLSearchParams(body);
      var action = form.get('action') || '';
      var user = form.get('user') || '';
      var msg = '';
      if (action === 'pause') {
        cfg.trialEnabled = false;
        cfg.sessionEpoch += 1;
        sessions.clear();
        msg = '已暂停试用并注销全部用户会话。';
      } else if (action === 'resume') {
        cfg.trialEnabled = true;
        msg = '已恢复试用。';
      } else if (action === 'logoutall') {
        cfg.sessionEpoch += 1;
        sessions.clear();
        msg = '已注销全部用户会话，所有人需重新登录。';
      } else if (action === 'disable' || action === 'enable') {
        var target = lib.findUser(cfg, user);
        if (!target) msg = '账号不存在：' + user;
        else { target.enabled = (action === 'enable'); msg = '账号 ' + user + (target.enabled ? ' 已启用。' : ' 已停用。'); }
      } else if (action === 'pass') {
        var t2 = lib.findUser(cfg, user);
        var np = form.get('pass') || '';
        if (!t2) msg = '账号不存在：' + user;
        else if (np.length < 6) msg = '新密码至少 6 位。';
        else {
          var hp = lib.hashPassword(np);
          t2.salt = hp.salt; t2.hash = hp.hash;
          cfg.sessionEpoch += 1;
          sessions.clear();
          msg = '账号 ' + user + ' 密码已更新，该账号需重新登录。';
        }
      } else if (action === 'add') {
        var nu = form.get('user') || '';
        var np2 = form.get('pass') || '';
        if (!nu || lib.findUser(cfg, nu)) msg = '账号为空或已存在。';
        else if (np2.length < 6) msg = '初始密码至少 6 位。';
        else {
          var hp2 = lib.hashPassword(np2);
          cfg.users.push({ user: nu, label: form.get('label') || '', salt: hp2.salt, hash: hp2.hash, enabled: true });
          msg = '已新增账号：' + nu;
        }
      } else if (action === 'adminpass') {
        var oldp = form.get('oldpass') || '';
        var newp = form.get('newpass') || '';
        if (!lib.verifyPassword(oldp, cfg.admin.salt, cfg.admin.hash)) msg = '当前管理员密码错误。';
        else if (newp.length < 6) msg = '新管理员密码至少 6 位。';
        else {
          var ah = lib.hashPassword(newp);
          cfg.admin = { salt: ah.salt, hash: ah.hash };
          adminSessions.clear();
          msg = '管理员密码已修改，请用新密码重新登录。';
        }
      } else {
        msg = '未知操作。';
      }
      saveAndReload(cfg);
      redirect(res, '/admin?msg=' + encodeURIComponent(msg));
    }).catch(function () { send(res, 400, adminPage(cfg, '请求内容无效。')); });
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') { send(res, 405, 'Method Not Allowed'); return; }
  if (!adminOf(req, cfg)) {
    send(res, 200, adminLoginPage(u.searchParams.get('msg') || ''));
    return;
  }
  send(res, 200, adminPage(cfg, u.searchParams.get('msg') || ''));
}

function handleLogin(req, res, u, cfg) {
  var next = safeNext(u.searchParams.get('next') || '/');
  if (req.method === 'GET') { send(res, 200, loginPage(cfg, next, '')); return; }
  if (req.method !== 'POST') { send(res, 405, 'Method Not Allowed'); return; }

  readBody(req).then(function (body) {
    var form = new URLSearchParams(body);
    next = safeNext(form.get('next') || '/');
    var user = form.get('user') || '';
    var pass = form.get('pass') || '';
    var key = 'login:' + ipOf(req);
    if (!cfg.trialEnabled) {
      send(res, 200, loginPage(cfg, next, '试用已被暂停，无法登录。'));
      return;
    }
    if (rateBlocked(key)) {
      send(res, 429, loginPage(cfg, next, '尝试次数过多，请 1 分钟后再试。'));
      return;
    }
    var target = lib.findUser(cfg, user);
    if (!target || !target.enabled || !lib.verifyPassword(pass, target.salt, target.hash)) {
      rateMark(key);
      send(res, 200, loginPage(cfg, next, '账号或密码错误，或账号已停用。'));
      return;
    }
    rateClear(key);
    var token = crypto.randomBytes(24).toString('hex');
    sessions.set(token, {
      user: user,
      epoch: cfg.sessionEpoch,
      expires: Date.now() + cfg.sessionHours * 3600000
    });
    redirect(res, next, { 'Set-Cookie': cookieSet('fde_session', token, cfg.sessionHours * 3600) });
  }).catch(function () { send(res, 400, loginPage(cfg, next, '请求内容无效。')); });
}

var server = http.createServer(function (req, res) {
  var u;
  try { u = new URL(req.url, 'http://localhost'); } catch (e) { send(res, 400, 'Bad Request'); return; }
  var pathname;
  try { pathname = decodeURIComponent(u.pathname); } catch (e) { send(res, 400, 'Bad Request'); return; }
  var cfg = currentConfig();

  if (pathname === '/admin' || pathname.indexOf('/admin/') === 0) {
    handleAdmin(req, res, u, cfg);
    return;
  }
  if (pathname === '/login') { handleLogin(req, res, u, cfg); return; }
  if (pathname === '/logout') {
    var t = cookieGet(req, 'fde_session');
    if (t) sessions.delete(t);
    redirect(res, '/login', { 'Set-Cookie': cookieClear('fde_session') });
    return;
  }
  if (pathname === '/favicon.ico') { res.writeHead(204, baseHeaders(null, req)); res.end(); return; }

  if (req.method !== 'GET' && req.method !== 'HEAD') { send(res, 405, 'Method Not Allowed'); return; }
  if (!cfg.trialEnabled) { send(res, 503, pausedPage()); return; }

  var sess = sessionOf(req, cfg);
  if (!sess) {
    redirect(res, '/login?next=' + encodeURIComponent(pathname + (u.search || '')));
    return;
  }

  var file = PAGES[pathname];
  if (!file) {
    send(res, 404, layout('404', '<div class="wrap"><div class="box"><h1>404</h1><p class="sub">页面不存在</p></div></div>'));
    return;
  }
  var full = path.join(BASE_DIR, file);
  if (full.indexOf(BASE_DIR) !== 0) { send(res, 403, 'Forbidden'); return; }

  fs.readFile(full, function (err, data) {
    if (err) { send(res, 500, layout('500', '<div class="wrap"><div class="box"><h1>500</h1><p class="sub">页面读取失败</p></div></div>')); return; }
    var html = injectBadge(data.toString('utf8'), sess, cfg);
    var buf = Buffer.from(html, 'utf8');
    var h = baseHeaders({ 'Content-Type': 'text/html; charset=utf-8', 'Content-Length': buf.length }, req);
    res.writeHead(200, h);
    res.end(req.method === 'HEAD' ? undefined : buf);
  });
});

// 显式绑定 0.0.0.0：容器/反向代理环境若默认只监听 IPv6 通配，端口探活会失败
server.on('error', function (e) {
  console.error('服务启动失败: ' + (e && e.stack ? e.stack : e));
  process.exit(1);
});

server.listen(PORT, '0.0.0.0', function () {
  console.log('中央空调选型报价台（演示版）集中部署已启动');
  console.log('监听: 0.0.0.0:' + PORT);
  console.log('访问地址: http://localhost:' + PORT + '/');
  console.log('管理入口: http://localhost:' + PORT + '/admin');
});
