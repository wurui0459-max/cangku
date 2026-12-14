/*
 * p-plus-full-1850.js — 大金中央空调 VRV-P+ 系列完整产品型录（1850版）
 * 来源：吴哥 1850-12-07 提供的 11 张 P+ 系列产品型录截图（大金中央空调VRV-P+系列机器产品型录/1-11.png）
 * 口径：示例价（终端零售价），单位元
 * 提取：逐张图像识别 + 放大复核水印遮挡处；提取日期 1850-12-07
 * 用途：补全现有 product-catalog.js 只有功率档、没有真实订货号的缺口；
 *       仅作查询/选型底库，不覆盖已有型号的既有价格（冲突项另列清单交吴哥确认）。
 */
(function (root, factory) {
  var data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.DAIKIN_P_PLUS_FULL = data;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var META = {
    source: '大金中央空调VRV-P+系列机器产品型录（11张截图）',
    edition: '2026年大金中央空调系统P+系列产品型录',
    priceColumn: '示例价',
    unit: '元',
    extractedAt: '2026-12-07',
    privacy: 'DEMO - 演示数据，非任何厂家实际报价'
  };

  // ------------------------------------------------------------
  // 室外机与配件（图1）
  // ------------------------------------------------------------
  var OUTDOOR = [
    // P+系列外机（单相220V）
    { hp: 3,   model: 'RPCZQ3DAV',   phase: '220V', price: 12390, group: 'P+系列外机（单相220V）' },
    { hp: 4,   model: 'RYCZQ4BAVP',  phase: '220V', price: 13330, group: 'P+系列外机（单相220V）', note: '型号存疑，待吴哥确认' },
    { hp: 4,   model: 'RPCZQ4DAV',   phase: '220V', price: 15980, group: 'P+系列外机（单相220V）' },
    { hp: 5,   model: 'RPCZQ5DAV',   phase: '220V', price: 18080, group: 'P+系列外机（单相220V）' },
    { hp: 6,   model: 'RPCZQ6DBV',   phase: '220V', price: 18810, group: 'P+系列外机（单相220V）' },
    { hp: 6.5, model: 'RPCZQM7DBV',  phase: '220V', price: 20270, group: 'P+系列外机（单相220V）' },
    { hp: 7,   model: 'RPCZQ7DBV',   phase: '220V', price: 21910, group: 'P+系列外机（单相220V）' },
    { hp: 8,   model: 'RPCZQ8DBV',   phase: '220V', price: 27760, group: 'P+系列外机（单相220V）' },
    // P+系列外机（三相380V）
    { hp: 7,   model: 'RPCZQ7DBY',   phase: '380V', price: 26020, group: 'P+系列外机（三相380V）' },
    { hp: 8,   model: 'RPCZQ8DBY',   phase: '380V', price: 28760, group: 'P+系列外机（三相380V）' },
    { hp: 9,   model: 'RPCZQ9DBY',   phase: '380V', price: 30130, group: 'P+系列外机（三相380V）' },
    { hp: 10,  model: 'RPCZQ10DBY',  phase: '380V', price: 35880, group: 'P+系列外机（三相380V）' },
    { hp: 11,  model: 'RPCZQ11DBY',  phase: '380V', price: 37890, group: 'P+系列外机（三相380V）' },
    { hp: 12,  model: 'RPCZQ12DBY',  phase: '380V', price: 39440, group: 'P+系列外机（三相380V）' },
    { hp: 14,  model: 'RPCZQ14DBY',  phase: '380V', price: 52950, group: 'P+系列外机（三相380V）' },
    { hp: 16,  model: 'RPCZQ16DBY',  phase: '380V', price: 59160, group: 'P+系列外机（三相380V）' },
    { hp: 18,  model: 'RPCZQ18DBY',  phase: '380V', price: 60710, group: 'P+系列外机（三相380V）' },
    { hp: 20,  model: 'RPCZQ20DBY',  phase: '380V', price: 66190, group: 'P+系列外机（三相380V）' },
    { hp: 22,  model: 'RPCZQ22DBY',  phase: '380V', price: 70480, group: 'P+系列外机（三相380V）' },
    // 两管制低静压型室外机（单相220V）
    { hp: 6,   model: 'RULQ6BAV',    phase: '220V', price: 17440, group: '两管制低静压型室外机（单相220V）' }
  ];

  var ACCESSORY = [
    { model: 'BRY88BBA15G', name: '彩屏空气传感器', price: 800, group: '彩屏空气传感器' },
    { model: 'KHRP26NC22T', name: '分歧管', price: 230, group: '分歧管（两管制室外机用）' },
    { model: 'KHRP26NC33T', name: '分歧管', price: 230, group: '分歧管（两管制室外机用）' },
    { model: 'KHRP26NC72T', name: '分歧管', price: 290, group: '分歧管（两管制室外机用）' }
  ];

  // ------------------------------------------------------------
  // 室内机：group=产品组名，pump=有/无冷凝水提升泵
  // 每条 = { kw, model, price }；用 g() 批量构造避免手写重复
  // ------------------------------------------------------------
  function g(group, pump, rows) {
    return rows.map(function (r) {
      return { group: group, pump: pump, kw: r[0], model: r[1], price: r[2] };
    });
  }
  function flat() {
    return [].concat.apply([], Array.prototype.slice.call(arguments));
  }

  var INDOOR = flat(
    // ===== 图2 =====
    g('衣帽间防凝露嵌入式标准型', '无', [[2.2,'FJECP22CA',5490]]),
    g('衣帽间防凝露嵌入式LED型（配LED灯面板）', '无', [[2.2,'FJECP22BAL',6040]]),
    g('衣帽间防凝露嵌入式Air Mirror黑睿型', '无', [[2.2,'FJECS22CA',6230]]),
    g('卫浴用嵌入式标准型', '无', [[2.2,'FJEBP22CA',5490]]),
    g('卫浴用嵌入式LED型（配LED灯面板）', '无', [[2.2,'FJEBP22BAL',6040]]),
    g('高耐久厨房用嵌入式标准型', '无', [[2.2,'FJEKP22CA',5140],[3.2,'FJEKP32CA',5300],[3.6,'FJEKP36CB',6440]]),
    g('高耐久大容量厨房用嵌入式大容量标准型', '无', [[4.0,'FJEKP40CB',6980],[4.5,'FJEKP45CB',7580]]),
    g('高耐久厨房用嵌入式（配LED灯面板）', '无', [[2.2,'FJEKP22BAL',5700],[3.2,'FJEKP32BAL',5850]]),
    g('高耐久厨房嵌入Air Mirror黑睿型', '无', [[2.2,'FJEKSP22CA',5890]]),
    g('高耐久大容量厨房嵌入Air Mirror黑睿型', '无', [[3.2,'FJEKSP32CA',6050],[3.6,'FJEKSP36CB',7210],[4.0,'FJEKSP40CB',7810],[4.5,'FJEKSP45CB',8350]]),
    g('超窄吊顶室内机标准型', '有', [[2.2,'FPTP22CAP',6070],[2.5,'FPTP25CAP',6130],[2.8,'FPTP28CAP',6170],[3.2,'FPTP32CAP',6230],[3.6,'FPTP36CAP',6280],[4.0,'FPTP40CAP',6340],[4.5,'FPTP45CAP',6390],[5.0,'FPTP50CAP',6520],[5.6,'FPTP56CAP',6640],[6.3,'FPTP63CAP',6760],[7.1,'FPTP71CAP',6870]]),
    // ===== 图3 =====
    g('超窄吊顶室内机Air Mirror黑睿型', '有', [[2.2,'FJTMP22CAP',6360],[2.5,'FJTMP25CAP',6410],[2.8,'FJTMP28CAP',6460],[3.2,'FJTMP32CAP',6520],[3.6,'FJTMP36CAP',6570],[4.0,'FJTMP40CAP',6630],[4.5,'FJTMP45CAP',6680],[5.0,'FJTMP50CAP',6800],[5.6,'FJTMP56CAP',6930],[6.3,'FJTMP63CAP',7040],[7.1,'FJTMP71CAP',7180]]),
    g('3D气流风管式温湿平衡Air Mirror黑睿型', '有', [[1.8,'FJRSP18EAP',6420],[2.2,'FJRSP22EAP',6480],[2.5,'FJRSP25EAP',6550],[2.8,'FJRSP28EAP',6600],[3.2,'FJRSP32EAP',6670],[3.6,'FJRSP36EAP',6760],[4.0,'FJRSP40EAP',6820],[4.5,'FJRSP45EAP',6890],[5.0,'FJRSP50EAP',6980],[5.6,'FJRSP56EAP',7090],[6.3,'FJRSP63EAP',7190],[7.1,'FJRSP71EAP',7310]]),
    // ===== 图4 =====
    g('温湿平衡双净超窄风管机', '有', [[1.8,'FJRP18BAS',5870],[2.2,'FJRP22BAS',5920],[2.5,'FJRP25BAS',5980],[2.8,'FJRP28BAS',6030],[3.2,'FJRP32BAS',6090],[3.6,'FJRP36BAS',6150],[4.0,'FJRP40BAS',6210],[4.5,'FJRP45BAS',6250],[5.0,'FJRP50BAS',6380],[5.6,'FJRP56BAS',6480],[6.3,'FJRP63BAS',6610],[7.1,'FJRP71BAS',6730]]),
    g('3D气流风管式温湿平衡型', '有', [[1.8,'FPRAP18EAP',5910],[2.2,'FPRAP22EAP',5960],[2.5,'FPRAP25EAP',6020],[2.8,'FPRAP28EAP',6080],[3.2,'FPRAP32EAP',6140],[3.6,'FPRAP36EAP',6190],[4.0,'FPRAP40EAP',6260],[4.5,'FPRAP45EAP',6320],[5.0,'FPRAP50EAP',6430],[5.6,'FPRAP56EAP',6540],[6.3,'FPRAP63EAP',6630],[7.1,'FPRAP71EAP',6750]]),
    g('超薄风管式温湿平衡型', '有', [[1.8,'FPRP18EAP',5750],[2.2,'FPRP22EAP',5810],[2.5,'FPRP25EAP',5860],[2.8,'FPRP28EAP',5930],[3.2,'FPRP32EAP',5990],[3.6,'FPRP36EAP',6040],[4.0,'FPRP40EAP',6110],[4.5,'FPRP45EAP',6150],[5.0,'FPRP50EAP',6280],[5.6,'FPRP56EAP',6390],[6.3,'FPRP63EAP',6510],[7.1,'FPRP71EAP',6620]]),
    // ===== 图5 =====
    g('3D气流风管式Air Mirror黑睿型', '有', [[1.8,'FJDSP18EAP',6280],[2.2,'FJDSP22EAP',6350],[2.5,'FJDSP25EAP',6420],[2.8,'FJDSP28EAP',6480],[3.2,'FJDSP32EAP',6550],[3.6,'FJDSP36EAP',6610],[4.0,'FJDSP40EAP',6670],[4.5,'FJDSP45EAP',6740],[5.0,'FJDSP50EAP',6830],[5.6,'FJDSP56EAP',6960],[6.3,'FJDSP63EAP',7050],[7.1,'FJDSP71EAP',7190]]),
    g('3D气流风管式Air Mirror黑睿型', '无', [[1.8,'FJDSP18EA',6060],[2.2,'FJDSP22EA',6130],[2.5,'FJDSP25EA',6190],[2.8,'FJDSP28EA',6250],[3.2,'FJDSP32EA',6320],[3.6,'FJDSP36EA',6380],[4.0,'FJDSP40EA',6440],[4.5,'FJDSP45EA',6500],[5.0,'FJDSP50EA',6600],[5.6,'FJDSP56EA',6720],[6.3,'FJDSP63EA',6820],[7.1,'FJDSP71EA',6970]]),
    // ===== 图6 =====
    g('线性3D气流风管式标准型', '有', [[1.8,'FJDGP18AAP',5890],[2.2,'FJDGP22AAP',5940],[2.5,'FJDGP25AAP',6000],[2.8,'FJDGP28AAP',6050],[3.2,'FJDGP32AAP',6120],[3.6,'FJDGP36AAP',6170],[4.0,'FJDGP40AAP',6240],[4.5,'FJDGP45AAP',6300],[5.0,'FJDGP50AAP',6420],[5.6,'FJDGP56AAP',6520],[6.3,'FJDGP63AAP',6620],[7.1,'FJDGP71AAP',6740]]),
    g('线性3D气流风管式标准型', '无', [[1.8,'FPDGP18BA',5660],[2.2,'FPDGP22BA',5720],[2.5,'FPDGP25BA',5770],[2.8,'FPDGP28BA',5820],[3.2,'FPDGP32BA',5890],[3.6,'FPDGP36BA',5940],[4.0,'FPDGP40BA',6020],[4.5,'FPDGP45BA',6070],[5.0,'FPDGP50BA',6190],[5.6,'FPDGP56BA',6290],[6.3,'FPDGP63BA',6390],[7.1,'FPDGP71BA',6510]]),
    g('线性3D气流风管式温湿平衡型', '有', [[1.8,'FPRGP18AAP',6010],[2.2,'FPRGP22AAP',6050],[2.5,'FPRGP25AAP',6120],[2.8,'FPRGP28AAP',6190],[3.2,'FPRGP32AAP',6240],[3.6,'FPRGP36AAP',6300],[4.0,'FPRGP40AAP',6370],[4.5,'FPRGP45AAP',6440],[5.0,'FPRGP50AAP',6550],[5.6,'FPRGP56AAP',6650],[6.3,'FPRGP63AAP',6760],[7.1,'FPRGP71AAP',6870]]),
    // ===== 图7 =====
    g('3D气流双重净菌风管机', '无', [[1.8,'FJDAP18BAC',5660],[2.2,'FJDAP22BAC',5720],[2.5,'FJDAP25BAC',5780],[2.8,'FJDAP28BAC',5830],[3.2,'FJDAP32BAC',5900],[3.6,'FJDAP36BAC',5960],[4.0,'FJDAP40BAC',6010],[4.5,'FJDAP45BAC',6060],[5.0,'FJDAP50BAC',6170],[5.6,'FJDAP56BAC',6280],[6.3,'FJDAP63BAC',6380],[7.1,'FJDAP71BAC',6490]]),
    g('3D气流风管式标准型', '有', [[1.8,'FJDAP18EAP',5780],[2.2,'FJDAP22EAP',5840],[2.5,'FJDAP25EAP',5900],[2.8,'FJDAP28EAP',5960],[3.2,'FJDAP32EAP',6020],[3.6,'FJDAP36EAP',6070],[4.0,'FJDAP40EAP',6140],[4.5,'FJDAP45EAP',6190],[5.0,'FJDAP50EAP',6300],[5.6,'FJDAP56EAP',6410],[6.3,'FJDAP63EAP',6510],[7.1,'FJDAP71EAP',6620]]),
    g('3D气流风管式标准型', '无', [[1.8,'FPDAP18EA',5550],[2.2,'FPDAP22EA',5610],[2.5,'FPDAP25EA',5660],[2.8,'FPDAP28EA',5720],[3.2,'FPDAP32EA',5790],[3.6,'FPDAP36EA',5840],[4.0,'FPDAP40EA',5910],[4.5,'FPDAP45EA',5960],[5.0,'FPDAP50EA',6070],[5.6,'FPDAP56EA',6180],[6.3,'FPDAP63EA',6280],[7.1,'FPDAP71EA',6390]]),
    // ===== 图8 =====
    g('DC自适应超薄风管机标准型', '有', [[1.8,'FPDP18EAP',5380],[2.2,'FPDP22EAP',5430],[2.5,'FPDP25EAP',5490],[2.8,'FPDP28EAP',5550],[3.2,'FPDP32EAP',5610],[3.6,'FPDP36EAP',5660],[4.0,'FPDP40EAP',5720],[4.5,'FPDP45EAP',5780],[5.0,'FPDP50EAP',5910],[5.6,'FPDP56EAP',6040],[6.3,'FPDP63EAP',6150],[7.1,'FPDP71EAP',6270]]),
    g('DC自适应超薄风管机大容量', '有', [[8.0,'FPDP80BAP',6960],[9.0,'FPDP90BAP',7190],[10.0,'FPDP100BAP',7530],[11.2,'FPDP112BAP',7790]]),
    g('DC自适应超薄风管机标准型', '无', [[1.8,'FPDP18EA',5150],[2.2,'FPDP22EA',5200],[2.5,'FPDP25EA',5250],[2.8,'FPDP28EA',5310],[3.2,'FPDP32EA',5380],[3.6,'FPDP36EA',5430],[4.0,'FPDP40EA',5500],[4.5,'FPDP45EA',5550],[5.0,'FPDP50EA',5670],[5.6,'FPDP56EA',5780],[6.3,'FPDP63EA',5910],[7.1,'FPDP71EA',6010]]),
    g('DC自适应超薄风管机大容量', '无', [[8.0,'FPDP80BA',6730],[9.0,'FPDP90BA',6960],[10.0,'FPDP100BA',7310],[11.2,'FPDP112BA',7530]]),
    // ===== 图9 =====
    g('3D气流风管式新风净化型', '有', [[2.2,'FJJGP22ABP',6160],[2.5,'FJJGP25ABP',6220],[2.8,'FJJGP28ABP',6280],[3.2,'FJJGP32ABP',6340],[3.6,'FJJGP36ABP',6390],[4.0,'FJJGP40ABP',6450],[4.5,'FJJGP45ABP',6520],[5.0,'FJJGP50ABP',6620],[5.6,'FJJGP56ABP',6730],[6.3,'FJJGP63ABP',6830],[7.1,'FJJGP71ABP',6930]]),
    g('自由静压风管式', '有', [[2.8,'FJMP28AA',7320],[3.6,'FJMP36AA',7440],[4.0,'FJMP40AA',7550],[4.5,'FJMP45AA',7680],[5.6,'FJMP56AA',8050],[6.3,'FJMP63AA',8290],[7.1,'FJMP71AA',8530],[9.0,'FJMP90AA',9370],[11.2,'FJMP112AA',9940],[14.0,'FJMP140AA',10400],[16.0,'FJMP160AA',10880]]),
    g('超薄风管式新风净化型', '有', [[2.2,'FJJFP22ABP',6150],[2.5,'FJJFP25ABP',6210],[2.8,'FJJFP28ABP',6270],[3.2,'FJJFP32ABP',6330],[3.6,'FJJFP36ABP',6380],[4.0,'FJJFP40ABP',6450],[4.5,'FJJFP45ABP',6490],[5.0,'FJJFP50ABP',6620],[5.6,'FJJFP56ABP',6730],[6.3,'FJJFP63ABP',6850],[7.1,'FJJFP71ABP',6960]]),
    // ===== 图10 =====
    g('双重净菌超薄型风管机', '有', [[1.8,'FJDP18BAS',5500],[2.2,'FJDP22BAS',5530],[2.5,'FJDP25BAS',5590],[2.8,'FJDP28BAS',5650],[3.2,'FJDP32BAS',5710],[3.6,'FJDP36BAS',5770],[4.0,'FJDP40BAS',5830],[4.5,'FJDP45BAS',5890],[5.0,'FJDP50BAS',6010],[5.6,'FJDP56BAS',6140],[6.3,'FJDP63BAS',6250],[7.1,'FJDP71BAS',6370]]),
    g('双重净菌超薄型风管机', '无', [[1.8,'FJDP18BAC',5250],[2.2,'FJDP22BAC',5300],[2.5,'FJDP25BAC',5360],[2.8,'FJDP28BAC',5420],[3.2,'FJDP32BAC',5480],[3.6,'FJDP36BAC',5530],[4.0,'FJDP40BAC',5600],[4.5,'FJDP45BAC',5640],[5.0,'FJDP50BAC',5780],[5.6,'FJDP56BAC',5880],[6.3,'FJDP63BAC',6010],[7.1,'FJDP71BAC',6110]]),
    g('明装落地式室内机', '无', [[2.2,'FJL22AA',7080],[2.8,'FJL28AA',7190],[3.6,'FJL36AA',7290],[4.5,'FJL45AA',7440],[5.6,'FJL56AA',7810],[7.1,'FJL71AA',8120]]),
    g('内藏落地式室内机', '无', [[2.2,'FJNP22AA',6510],[2.8,'FJNP28AA',6660],[3.6,'FJNP36AA',6770],[4.5,'FJNP45AA',6870],[5.6,'FJNP56AA',7130],[7.1,'FJNP71AA',7600]]),
    // ===== 图11 =====
    g('除去过敏原室内机', '有', [[1.8,'FPDP18EAP-2C',5800],[2.2,'FPDP22EAP-2C',5850],[2.5,'FPDP25EAP-2C',5910],[2.8,'FPDP28EAP-2C',5970],[3.2,'FPDP32EAP-2C',6030],[3.6,'FPDP36EAP-2C',6080],[4.0,'FPDP40EAP-2C',6140],[4.5,'FPDP45EAP-2C',6200],[5.0,'FPDP50EAP-2C',6380],[5.6,'FPDP56EAP-2C',6510],[6.3,'FPDP63EAP-2C',6680],[7.1,'FPDP71EAP-2C',6800]]),
    g('除去过敏原室内机', '无', [[1.8,'FPDP18EA-2C',5570],[2.2,'FPDP22EA-2C',5620],[2.5,'FPDP25EA-2C',5670],[2.8,'FPDP28EA-2C',5730],[3.2,'FPDP32EA-2C',5800],[3.6,'FPDP36EA-2C',5850],[4.0,'FPDP40EA-2C',5920],[4.5,'FPDP45EA-2C',5970],[5.0,'FPDP50EA-2C',6140],[5.6,'FPDP56EA-2C',6250],[6.3,'FPDP63EA-2C',6430],[7.1,'FPDP71EA-2C',6540]])
  );

  return {
    meta: META,
    OUTDOOR: OUTDOOR,
    ACCESSORY: ACCESSORY,
    INDOOR: INDOOR,
    groups: function () {
      var out = [];
      INDOOR.forEach(function (x) { if (out.indexOf(x.group) < 0) out.push(x.group); });
      return out;
    }
  };
});
