/*
 * core/product-catalog.js — 真实产品目录（大金华东 2026年5月 示例价）
 * 用途：自用产品，页面直接引用真实型号与示例价（不做脱敏）
 * 说明：
 *  - 主机/新风/地暖模块型号来自产品型录提取，带真实订货号
 *  - 室内机原表型号极多，扫描仅保住功率档+示例价，故以"系列+功率规格"标识，订货号待补
 *  - B+ 系列室外机容量为标称制冷容量（×100W），hp 为等效匹数（用于配水地暖模块）
 *  - 室内机默认机型：DC自适应超薄室内机（带冷凝水提升泵）——价格暂沿用现有功率档示例价，
 *    待吴哥另给 DC 超薄产品型录后替换
 *  - 示例价口径已由吴哥确认为终端零售价
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ProductCatalog = api;
})(typeof self !== 'undefined' ? self : this, function () {

  // 主机：两联供/U+系列室外机（RBCZQ）
  var HEAT_PUMP_HEATING = [
    { id: 'RBCZQ4BAV', series: 'U+', hp: 4, phase: '220V', price: 15980 },
    { id: 'RBCZQ5BBV', series: 'U+', hp: 5, phase: '220V', price: 18080 },
    { id: 'RBCZQ6DBV', series: 'U+', hp: 6, phase: '220V', price: 18810 },
    { id: 'RBCZQ7DBV', series: 'U+', hp: 7, phase: '220V', price: 21910 },
    { id: 'RBCZQ8DBV', series: 'U+', hp: 8, phase: '220V', price: 27760 },
    { id: 'RBCZQ7DBY', series: 'U+', hp: 7, phase: '380V', price: 26020 },
    { id: 'RBCZQ8DBY', series: 'U+', hp: 8, phase: '380V', price: 28760 },
    { id: 'RBCZQ9DBY', series: 'U+', hp: 9, phase: '380V', price: 30130 },
    { id: 'RBCZQ10DBY', series: 'U+', hp: 10, phase: '380V', price: 35880 },
    { id: 'RBCZQ11DBY', series: 'U+', hp: 11, phase: '380V', price: 37890 },
    { id: 'RBCZQ12DBY', series: 'U+', hp: 12, phase: '380V', price: 39440 },
    { id: 'RBCZQ14DBY', series: 'U+', hp: 14, phase: '380V', price: 52950 },
    { id: 'RBCZQ16DBY', series: 'U+', hp: 16, phase: '380V', price: 59160 },
    { id: 'RBCZQ18DBY', series: 'U+', hp: 18, phase: '380V', price: 60710 },
    { id: 'RBCZQ20DBY', series: 'U+', hp: 20, phase: '380V', price: 66190 },
    { id: 'RBCZQ22DBY', series: 'U+', hp: 22, phase: '380V', price: 70480 }
  ];

  // 主机：多联机/P+系列室外机（RPCZQ）
  // 超配选型（吴哥定义）：外机标称制冷量 = 室内机总制冷量 ÷ 系数（≤3台1.1/4-5台1.25/≥6台1.3），向上取大档
  // P+ 数据无 kw 字段，选型时按 1HP≈2.8kW 折算（大金多联机标称口径）；B+ 有真实 kw 直接用
  var HEAT_PUMP_VRF = [
    { id: 'RPCZQ3DAV', series: 'P+', hp: 3, phase: '220V', price: 12390 },
    { id: 'RPCZQ4DAV', series: 'P+', hp: 4, phase: '220V', price: 15980 },
    { id: 'RPCZQ5DAV', series: 'P+', hp: 5, phase: '220V', price: 18080 },
    { id: 'RPCZQ6DV', series: 'P+', hp: 6, phase: '220V', price: 18810 },
    { id: 'RPCZQM7DBV', series: 'P+', hp: 6.5, phase: '220V', price: 20270 },
    { id: 'RPCZQ7DBV', series: 'P+', hp: 7, phase: '220V', price: 21910 },
    { id: 'RPCZQ7DBY', series: 'P+', hp: 7, phase: '380V', price: 26020 },
    { id: 'RPCZQ8DBY', series: 'P+', hp: 8, phase: '380V', price: 28760 },
    { id: 'RPCZQ9DBY', series: 'P+', hp: 9, phase: '380V', price: 30130 },
    { id: 'RPCZQ10DBY', series: 'P+', hp: 10, phase: '380V', price: 35880 },
    { id: 'RPCZQ11DBY', series: 'P+', hp: 11, phase: '380V', price: 37890 },
    { id: 'RPCZQ12DBY', series: 'P+', hp: 12, phase: '380V', price: 39440 },
    { id: 'RPCZQ14DBY', series: 'P+', hp: 14, phase: '380V', price: 52950 },
    { id: 'RPCZQ16DBY', series: 'P+', hp: 16, phase: '380V', price: 59160 },
    { id: 'RPCZQ18DBY', series: 'P+', hp: 18, phase: '380V', price: 60710 },
    { id: 'RPCZQ20DBY', series: 'P+', hp: 20, phase: '380V', price: 66190 },
    { id: 'RPCZQ22DBY', series: 'P+', hp: 22, phase: '380V', price: 70480 }
  ];

  // 主机：性价比线 B+ 系列室外机（RJSYQ，VRV-B+，新产品样册p107核对·家中产品型录2026.5.27第16页示例价）
  // cap 为标称制冷容量 ×100W（120 = 12.0kW）；kw 为制冷量；hp 为等效匹数（约 2.5kW/HP），用于配水地暖模块；全新单相220V
  var HEAT_PUMP_B = [
    { id: 'RJSYQ100AAV', series: 'B+', cap: 100, kw: 10.0, hp: 4.0, price: 10080 },
    { id: 'RJSYQ120AAV', series: 'B+', cap: 120, kw: 12.0, hp: 4.8, price: 11030 },
    { id: 'RJSYQ140AAV', series: 'B+', cap: 140, kw: 14.0, hp: 5.6, price: 11870 },
    { id: 'RJSYQ160BAV', series: 'B+', cap: 155, kw: 15.5, hp: 6.2, price: 13020 },
    { id: 'RJSYQ180BAV', series: 'B+', cap: 180, kw: 18.0, hp: 7.2, price: 20630 }
  ];

  // 室内机：DC自适应超薄风管机（有冷凝水提升泵）——默认机型，价格按系列+功率档（PDF第5/13/16页核对）
  // U+系列 FPDP-EAP：6,230~8,210；P+系列 FPDP-EAP：5,890~7,880；B+系列 FFDP-EAP：5,430~7,530
  // 8.0/9.0 档为产品型录大容量型（型号后缀 BAP），2026-12-01 补齐，避免负荷超7.1kW时被兜底选小
  var INDOOR = {
    U: [
      { kw: 1.8, price: 5690 }, { kw: 2.2, price: 5730 }, { kw: 2.5, price: 5510 }, { kw: 2.8, price: 5860 },
      { kw: 3.2, price: 5730 }, { kw: 3.6, price: 5970 }, { kw: 4.0, price: 6030 }, { kw: 4.5, price: 6080 },
      { kw: 5.0, price: 6210 }, { kw: 5.6, price: 6350 }, { kw: 6.3, price: 6460 }, { kw: 7.1, price: 6570 },
      { kw: 8.0, price: 7270 }, { kw: 9.0, price: 7500 }
    ],
    P: [
      { kw: 1.8, price: 5380 }, { kw: 2.2, price: 5430 }, { kw: 2.5, price: 5490 }, { kw: 2.8, price: 5550 },
      { kw: 3.2, price: 5610 }, { kw: 3.6, price: 5660 }, { kw: 4.0, price: 5720 }, { kw: 4.5, price: 5830 },
      { kw: 5.0, price: 5910 }, { kw: 5.6, price: 6040 }, { kw: 6.3, price: 6150 }, { kw: 7.1, price: 6270 },
      { kw: 8.0, price: 6730 }, { kw: 9.0, price: 7190 }
    ],
    B: [
      { kw: 1.8, price: 4960 }, { kw: 2.2, price: 5010 }, { kw: 2.5, price: 5070 }, { kw: 2.8, price: 5130 },
      { kw: 3.6, price: 5240 }, { kw: 4.0, price: 5300 }, { kw: 4.5, price: 5360 },
      { kw: 5.0, price: 5540 }, { kw: 5.6, price: 5590 }, { kw: 6.3, price: 5710 }, { kw: 7.1, price: 5830 },
      { kw: 8.0, price: 6650 }, { kw: 9.0, price: 6870 }
    ]
  };

  // B+ 室内机五个家族（带冷凝水提升泵；家中产品型录2026.5.27第16页 示例价逐档提取）
  // 订货号=家族码+kW×10+后缀；FJMP 无 5.0 档、FYTP 无 1.8 档；缺档 price 为 null 不出选项
  var INDOOR_B_FAMILIES = [
    { code: 'FFDP', suffix: 'EAP', label: 'DC自适应超薄风管机（带泵·标准型）', minKw: 1.8, price: { 1.8: 4960, 2.2: 5010, 2.5: 5070, 2.8: 5130, 3.6: 5240, 4.0: 5300, 4.5: 5360, 5.0: 5540, 5.6: 5590, 6.3: 5710, 7.1: 5830, 8.0: 6650, 9.0: 6870 } },
    { code: 'FYDAP', suffix: 'BAP', label: '3D气流风管式（带泵）', minKw: 1.8, price: { 1.8: 5210, 2.2: 5270, 2.5: 5310, 2.8: 5390, 3.2: 5440, 3.6: 5500, 4.0: 5570, 4.5: 5620, 5.0: 5720, 5.6: 5840, 6.3: 5930, 7.1: 6050 } },
    { code: 'FYDGP', suffix: 'AAAP', label: '炫性3D气流风管式标准型（带泵）', minKw: 1.8, price: { 1.8: 5370, 2.2: 5510, 2.8: 5620, 3.6: 5830, 4.0: 5810, 4.5: 5880, 5.0: 5980, 5.6: 6090, 6.3: 6190, 7.1: 6330 } },
    { code: 'FYTP', suffix: 'AAAP', label: '超薄吊顶室内机（带泵）', minKw: 2.2, price: { 1.8: null, 2.2: 6070, 2.8: 6170, 3.6: 6280, 4.0: 6340, 4.5: 6390, 5.0: 6520, 5.6: 6640, 6.3: 6760, 7.1: 6870 } },
    { code: 'FJMP', suffix: 'AA', label: '自由静压风管式（带泵）', minKw: 2.8, price: { 1.8: null, 2.2: null, 2.8: 7320, 3.6: 7440, 4.0: 7550, 4.5: 7680, 5.0: null, 5.6: 8050, 6.3: 8290, 7.1: 8530 } }
  ];

  // 专用室内机（厨房 FJEKP/FJEKS、温湿平衡 FPRP/FPRAP/FJRSP/FJRAP）
  // 华东产品型录 P+第11-12页 / U+第2-3页；示例价与御湖境、鹊华赋示例方案核对一致；B+项目厨房机同价(FJEKP22CA 5630)
  var SPECIAL_INDOOR = [
    { model: 'FJEKP22CA', kw: 2.2, price: 5140, cat: '厨房专用机' },
    { model: 'FJEKP32CA', kw: 3.2, price: 5520, cat: '厨房专用机' },
    { model: 'FJEKP40CB', kw: 4.0, price: 6980, cat: '厨房专用机' },
    { model: 'FJEKP45CB', kw: 4.5, price: 7580, cat: '厨房专用机' },
    { model: 'FJEKS22CA', kw: 2.2, price: 5700, cat: '厨房专用机' },
    { model: 'FJEKS32CA', kw: 3.2, price: 5850, cat: '厨房专用机' },
    { model: 'FJEKS36CB', kw: 3.6, price: 6300, cat: '厨房专用机' },
    { model: 'FJEKS40CB', kw: 4.0, price: 7210, cat: '厨房专用机' },
    { model: 'FJEKS45CB', kw: 4.5, price: 8350, cat: '厨房专用机' },
    // 温湿平衡·超薄风管式 FPRP-EAP（2026产品型录全12档，重合型号以新表为准）
    { model: 'FPRP18EAP', kw: 1.8, price: 5750, cat: '温湿平衡机' },
    { model: 'FPRP22EAP', kw: 2.2, price: 5810, cat: '温湿平衡机' },
    { model: 'FPRP25EAP', kw: 2.5, price: 5860, cat: '温湿平衡机' },
    { model: 'FPRP28EAP', kw: 2.8, price: 5930, cat: '温湿平衡机' },
    { model: 'FPRP32EAP', kw: 3.2, price: 5990, cat: '温湿平衡机' },
    { model: 'FPRP36EAP', kw: 3.6, price: 6040, cat: '温湿平衡机' },
    { model: 'FPRP40EAP', kw: 4.0, price: 6110, cat: '温湿平衡机' },
    { model: 'FPRP45EAP', kw: 4.5, price: 6150, cat: '温湿平衡机' },
    { model: 'FPRP50EAP', kw: 5.0, price: 6280, cat: '温湿平衡机' },
    { model: 'FPRP56EAP', kw: 5.6, price: 6390, cat: '温湿平衡机' },
    { model: 'FPRP63EAP', kw: 6.3, price: 6510, cat: '温湿平衡机' },
    { model: 'FPRP71EAP', kw: 7.1, price: 6620, cat: '温湿平衡机' },
    // 温湿平衡·3D气流风管式 FPRAP-EAP（2026产品型录全12档，重合型号以新表为准）
    { model: 'FPRAP18EAP', kw: 1.8, price: 5910, cat: '温湿平衡机' },
    { model: 'FPRAP22EAP', kw: 2.2, price: 5960, cat: '温湿平衡机' },
    { model: 'FPRAP25EAP', kw: 2.5, price: 6020, cat: '温湿平衡机' },
    { model: 'FPRAP28EAP', kw: 2.8, price: 6080, cat: '温湿平衡机' },
    { model: 'FPRAP32EAP', kw: 3.2, price: 6140, cat: '温湿平衡机' },
    { model: 'FPRAP36EAP', kw: 3.6, price: 6190, cat: '温湿平衡机' },
    { model: 'FPRAP40EAP', kw: 4.0, price: 6260, cat: '温湿平衡机' },
    { model: 'FPRAP45EAP', kw: 4.5, price: 6320, cat: '温湿平衡机' },
    { model: 'FPRAP50EAP', kw: 5.0, price: 6430, cat: '温湿平衡机' },
    { model: 'FPRAP56EAP', kw: 5.6, price: 6540, cat: '温湿平衡机' },
    { model: 'FPRAP63EAP', kw: 6.3, price: 6630, cat: '温湿平衡机' },
    { model: 'FPRAP71EAP', kw: 7.1, price: 6750, cat: '温湿平衡机' },
    { model: 'FJRSP22EAP', kw: 2.2, price: 6420, cat: '温湿平衡机' },
    { model: 'FJRSP36EAP', kw: 3.6, price: 6670, cat: '温湿平衡机' },
    { model: 'FJRSP71EAP', kw: 7.1, price: 7310, cat: '温湿平衡机' },
    { model: 'FJRAP22EAP', kw: 2.2, price: 5870, cat: '温湿平衡机' },
    { model: 'FJRAP56EAP', kw: 5.6, price: 6630, cat: '温湿平衡机' },
    { model: 'FJRAP71EAP', kw: 7.1, price: 6730, cat: '温湿平衡机' }
  ];

  // 新风：VAM 系列（家中产品型录2026.5.27第17页 示例价；标准系列新型号 KAV1/GMVE，VAM350 价 7000→7700）
  var FRESH_AIR = [
    { id: 'VAM150KAV1', flow: 150, type: '标准型', price: 5200 },
    { id: 'VAM250KAV1', flow: 250, type: '标准型', price: 6210 },
    { id: 'VAM350KAV1', flow: 350, type: '标准型', price: 7030 },
    { id: 'VAM500KAV1', flow: 500, type: '标准型', price: 7400 },
    { id: 'VAM800GMVE', flow: 800, type: '标准型', price: 11500 },
    { id: 'VAM1000GMVE', flow: 1000, type: '标准型', price: 12600 },
    { id: 'VAMH150GV1', flow: 150, type: 'PM2.5型', price: 6850 },
    { id: 'VAMH250GV1', flow: 250, type: 'PM2.5型', price: 7580 },
    { id: 'VAMH350GV1', flow: 350, type: 'PM2.5型', price: 8310 },
    { id: 'VAMH500GV1', flow: 500, type: 'PM2.5型', price: 8670 },
    { id: 'VAMS150BV1', flow: 150, type: '双直流马达小型化', price: 8220 },
    { id: 'VAMS250BV1', flow: 250, type: '双直流马达小型化', price: 8860 },
    { id: 'VAMS350BV1', flow: 350, type: '双直流马达小型化', price: 9220 },
    { id: 'VAMS400BV1', flow: 400, type: '双直流马达小型化', price: 9680 }
  ];

  // 新风风量档（吴哥 2026-12-11 口径）：全档位含500；目标风量=有效制冷面积×层高(1次/h)，向上取档，超500封顶
  var FRESH_FLOW_TIERS = [150, 250, 350, 400, 500];
  function pickFreshFlow(area, height) {
    var h = height > 0 ? height : 2.8, vol = area * h;
    for (var i = 0; i < FRESH_FLOW_TIERS.length; i++) { if (FRESH_FLOW_TIERS[i] >= vol - 0.5) return FRESH_FLOW_TIERS[i]; }
    return FRESH_FLOW_TIERS[FRESH_FLOW_TIERS.length - 1];
  }
  // 地暖模块：NHNR 系列（真实型号+示例价；B+页核对 6HP 型号为 NHNR160BA）
  var HYDRO = [
    { id: 'NHNR120AA', hp: 4, price: 9130 },
    { id: 'NHNR140AA', hp: 5, price: 10040 },
    { id: 'NHNR160BA', hp: 6, price: 10680 },
    { id: 'NHNR224AA', hp: 8, price: 14610 },
    { id: 'NHNR280AA', hp: 10, price: 16980 },
    { id: 'NHNR335AA', hp: 12, price: 18170 }
  ];

  // 地暖盘管辅材（按㎡，演示单价 — 产品型录无此分项）
  var FLOOR_HEAT_UNIT_PRICE = 180;

  // 温湿平衡机三管连接辅材加价（吴哥 2026-12-11）：每台 +¥300，归辅材项。
  // 识别：SPECIAL_INDOOR 中 cat='温湿平衡机' + P_PLUS_ADDED 中 group 含'温湿平衡'。
  var HUMID_AUX_PER_UNIT = 300;

  // P+ 完整型号底库（2026版 11 张产品型录；2026-12-07 补录）
  // Node 环境从私有数据文件加载；浏览器环境若先加载 data/private/p-plus-full-2026.js
  // 则读全局 DAIKIN_P_PLUS_FULL。该底库仅用于查询/后续选型扩展，不参与现有报价计算，
  // 与现有功率档价格不一致的 8 项见 tests/baseline.md「P+价格冲突待确认」。
  var P_PLUS_FULL = null;
  if (typeof module === 'object' && module.exports && typeof require === 'function') {
    try { P_PLUS_FULL = require('../data/demo/p-plus-full-2026.js'); } catch (e) { P_PLUS_FULL = null; }
  }
  if (!P_PLUS_FULL && typeof root !== 'undefined' && root.DAIKIN_P_PLUS_FULL) P_PLUS_FULL = root.DAIKIN_P_PLUS_FULL;

  // P+ 真正缺失型号（2026-12-07 补入，286 条 = 外机3 + 内机283，29 个产品组）
  // 规则（吴哥拍板）：系统里已有型号一律不动（含价格冲突以系统为准）；前缀相同仅尾缀不同且价同视为已有、不补；只补真正没有的。
  // FPDP\d+EAP 12 条系统已有功率档价，此处沿用系统价（4.5kW 6390，非新表 6330），仅补真实订货号。
  var P_PLUS_ADDED = null;
  if (typeof module === 'object' && module.exports && typeof require === 'function') {
    try { P_PLUS_ADDED = require('../data/demo/p-plus-added-2026.js'); } catch (e) { P_PLUS_ADDED = null; }
  }
  if (!P_PLUS_ADDED && typeof root !== 'undefined' && root.DAIKIN_P_PLUS_ADDED) P_PLUS_ADDED = root.DAIKIN_P_PLUS_ADDED;

  // N+ 完整型号底库（2026-12-11 吴哥提供 xlsx，410 条 = 外机18 + 内机392，42 个产品组）
  // 口径：参考 示例价（= 零售价 × 0.81），示例价取整到个位后个位一律改 0（向下取整到十位）。
  // 与 P+ 关系（吴哥口径）：型号不同、价格各自独立（实测 160 条同名不同价），分城市销售、同城不共存。
  // 本库独立成系列，不覆盖任何 P+ 型号的既有价格；表内无新风/两联供地暖模块/配件。
  var N_PLUS_FULL = null;
  if (typeof module === 'object' && module.exports && typeof require === 'function') {
    try { N_PLUS_FULL = require('../data/demo/n-plus-full-2026.js'); } catch (e) { N_PLUS_FULL = null; }
  }
  if (!N_PLUS_FULL && typeof root !== 'undefined' && root.DAIKIN_N_PLUS_FULL) N_PLUS_FULL = root.DAIKIN_N_PLUS_FULL;

  function indoorName(series, kw, famCode) {
    var s = series.indexOf('+') >= 0 ? series : series + '+';
    if (s === 'B+' && famCode !== false) {
      var fam = (INDOOR_B_FAMILIES.filter(function (x) { return x.code === (famCode || 'FFDP'); })[0]) || INDOOR_B_FAMILIES[0];
      return s + ' 室内机 ' + fam.code + Math.round(kw * 10) + fam.suffix + '（' + fam.label + '）' + kw + 'kW';
    }
    return s + ' 室内机 ' + kw + 'kW（DC自适应超薄·带冷凝水提升泵）';
  }
  function hpName(p) { return p.series + ' 室外机 ' + p.id + (p.cap ? ' ' + (p.cap / 10).toFixed(1) + 'kW（约' + p.hp + 'HP）' : ' ' + p.hp + 'HP ' + p.phase); }
  function freshName(p) { return (p.type === '双直流马达小型化' ? '双直流马达小型化新风系统 ' : '全热交换新风机 ') + p.id + ' ' + p.flow + 'm³/h' + (p.type === '双直流马达小型化' ? '' : '（' + p.type + '）'); }
  function hydroName(p) { return '水地暖模块 ' + p.id + ' ' + p.hp + 'HP'; }

  // N+ 系列派生数据（2026-12-11）：
  //   N_OUTDOOR        —— N+ 室外机 18 型（型号/HP/电压/示例价/管型）
  //   N_INDOOR_PRICE   —— N+ 自动选型默认家族：DC自适应超薄风管机（有泵型）FQDP..EAPN 的功率档 示例价
  //   N_INDOOR_BY_GROUP—— N+ 内机按 42 个产品组归类，供下拉 optgroup 与查询
  // 注意：N+ 表无新风、无两联供地暖模块、无配件；这些仍由 P+ 既有库提供。
  var N_OUTDOOR = [], N_INDOOR_PRICE = {}, N_INDOOR_BY_GROUP = {};
  (function () {
    if (!N_PLUS_FULL) return;
    (N_PLUS_FULL.OUTDOOR || []).forEach(function (o) {
      N_OUTDOOR.push({ id: o.model, series: 'N+', hp: o.hp, phase: o.phase, price: o.price, pipe: o.pipe });
    });
    (N_PLUS_FULL.INDOOR || []).forEach(function (x) {
      (N_INDOOR_BY_GROUP[x.group] = N_INDOOR_BY_GROUP[x.group] || []).push(x);
      // 仅取 FQDP 段的「有泵」机型作为自动选型默认家族，与 P+ 的 FPDP..EAP 口径对齐；
      // 错标挂在有泵组下的 FQRP18/22 不参与功率档定价。
      if (/^FQDP/.test(x.modelBase) && x.kw != null && x.group.indexOf('有泵') >= 0 && N_INDOOR_PRICE[x.kw] == null) {
        N_INDOOR_PRICE[x.kw] = x.price;
      }
    });
  })();

  return {
    meta: { source: '大金中央空气系统华东产品产品型录 2026年5月', priceMeaning: '示例价（终端零售价）', use: '自用，不脱敏', extractedAt: '2026-11-30' },
    HEAT_PUMP_HEATING: HEAT_PUMP_HEATING,
    HEAT_PUMP_VRF: HEAT_PUMP_VRF,
    HEAT_PUMP_B: HEAT_PUMP_B,
    INDOOR: INDOOR,
    INDOOR_B_FAMILIES: INDOOR_B_FAMILIES,
    SPECIAL_INDOOR: SPECIAL_INDOOR,
    FRESH_AIR: FRESH_AIR,
    HYDRO: HYDRO,
    P_PLUS_FULL: P_PLUS_FULL,
    P_PLUS_ADDED: P_PLUS_ADDED,
    N_PLUS_FULL: N_PLUS_FULL,
    N_OUTDOOR: N_OUTDOOR,
    N_INDOOR_PRICE: N_INDOOR_PRICE,
    N_INDOOR_BY_GROUP: N_INDOOR_BY_GROUP,
    FLOOR_HEAT_UNIT_PRICE: FLOOR_HEAT_UNIT_PRICE,
    HUMID_AUX_PER_UNIT: HUMID_AUX_PER_UNIT,
    indoorName: indoorName, hpName: hpName, freshName: freshName, hydroName: hydroName,
    // 默认取价：两联供 5HP→220V、7HP→380V；多联机按HP
    defaultHeatPump: function (hp, line) {
      var list = line === 'vrf' ? HEAT_PUMP_VRF : HEAT_PUMP_HEATING;
      var match = list.filter(function (p) { return p.hp === hp; });
      return match.filter(function (p) { return p.phase === '380V'; })[0] || match[0] || list[list.length - 1];
    },
    defaultIndoor: function (kw, series) { return (INDOOR[series || 'U'] || INDOOR.U).filter(function (p) { return p.kw === kw; })[0] || null; },
    defaultFresh: function (flow) { var vams = FRESH_AIR.filter(function (p) { return p.type === '双直流马达小型化' && p.flow === flow; }); if (vams[0]) return vams[0]; var std = FRESH_AIR.filter(function (p) { return p.type === '标准型' && p.flow === flow; }); return std[0] || FRESH_AIR.filter(function (p) { return p.type === '双直流马达小型化'; })[0]; }, // 同档优先双直流马达型；500档双直流无机型→降级标准型VAM500KAV1
    FRESH_FLOW_TIERS: FRESH_FLOW_TIERS,
    pickFreshFlow: pickFreshFlow,
    // B+ 主机按套内制冷负荷向上取容量档（含 1.1 安全系数）
    pickBHeatPump: function (coolW) {
      var need = coolW / 1000 * 1.1;
      var list = HEAT_PUMP_B.filter(function (p) { return p.kw >= need; });
      return list[0] || HEAT_PUMP_B[HEAT_PUMP_B.length - 1];
    },
    // 水地暖模块：与外机功率相同优先，无同功率取临近小数值（吴哥定义）
    pickHydroModule: function (hp) {
      var list = HYDRO.slice().sort(function (a, b) { return a.hp - b.hp; });
      var exact = list.filter(function (p) { return p.hp === hp; })[0];
      if (exact) return exact;
      var lower = list.filter(function (p) { return p.hp < hp; });
      return lower.length ? lower[lower.length - 1] : list[0];
    }
  };
});
