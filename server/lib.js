'use strict';
var fs = require('fs'), path = require('path'), crypto = require('crypto');

var ROOT = path.resolve(__dirname, '..');
var CONFIG_PATH = path.join(__dirname, 'access.example.json');
var VERSION_PATH = path.join(__dirname, 'version.json');

function randomPassword(bytes) {
  bytes = bytes || 9;
  return crypto.randomBytes(bytes).toString('base64url').slice(0, 12);
}

function hashPassword(pass, salt) {
  salt = salt || crypto.randomBytes(16).toString('hex');
  return { salt: salt, hash: crypto.scryptSync(String(pass), salt, 64).toString('hex') };
}

function verifyPassword(pass, salt, hash) {
  try {
    var a = crypto.scryptSync(String(pass), salt, 64);
    var b = Buffer.from(hash, 'hex');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  } catch (e) {
    return false;
  }
}

function defaultConfig() {
  return {
    trialEnabled: true,
    sessionHours: 8,
    sessionEpoch: 1,
    users: [],
    admin: { salt: '', hash: '' }
  };
}

function loadConfig() {
  var cfg;
  try {
    cfg = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  } catch (e) {
    cfg = defaultConfig();
  }
  if (!cfg || typeof cfg !== 'object') cfg = defaultConfig();
  if (typeof cfg.trialEnabled !== 'boolean') cfg.trialEnabled = true;
  if (!cfg.sessionHours || cfg.sessionHours < 1) cfg.sessionHours = 8;
  if (!cfg.sessionEpoch) cfg.sessionEpoch = 1;
  if (!Array.isArray(cfg.users)) cfg.users = [];
  if (!cfg.admin || typeof cfg.admin !== 'object') cfg.admin = { salt: '', hash: '' };
  return cfg;
}

function saveConfig(cfg) {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2) + '\n', 'utf8');
}

function loadVersion() {
  try {
    return JSON.parse(fs.readFileSync(VERSION_PATH, 'utf8'));
  } catch (e) {
    return { version: 'vDEV', released: '', name: '大金空调报价台' };
  }
}

function findUser(cfg, user) {
  return cfg.users.filter(function (u) { return u.user === user; })[0];
}

function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

module.exports = {
  ROOT: ROOT,
  CONFIG_PATH: CONFIG_PATH,
  VERSION_PATH: VERSION_PATH,
  randomPassword: randomPassword,
  hashPassword: hashPassword,
  verifyPassword: verifyPassword,
  defaultConfig: defaultConfig,
  loadConfig: loadConfig,
  saveConfig: saveConfig,
  loadVersion: loadVersion,
  findUser: findUser,
  escapeHtml: escapeHtml
};
