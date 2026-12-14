/**
 * 「好好选」公开配置（脱敏版）— 阶段0C
 * 用途：作品集、自媒体、对外演示、小程序公开包
 * 脱敏原则：型号虚构、价格模糊化、不引用任何厂家原始数据；
 *           规则结构可公开，数值为行业通行演示值。
 * 与 data/private/ 的数据完全脱钩 —— 私有数据永不进入公开包。
 */

(function (root, factory) {
  var data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.PUBLIC_CONFIG = data;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CONFIG = {
    apiEndpoint: '',
    demoMode: true,
    productName: '冷暖设备好好选',
    shortName: '好好选',
    disclaimer: '演示数据，参考行业通行做法整理，非任何厂家实际报价；以工程师签字方案为准。'
  };

  // 气候区系数（演示值）
  var CITY_CLIMATE = {
    '济南': '寒冷地区', '北京': '寒冷地区', '哈尔滨': '严寒地区', '西安': '寒冷地区',
    '上海': '夏热冬冷地区', '杭州': '夏热冬冷地区', '南京': '夏热冬冷地区', '苏州': '夏热冬冷地区',
    '成都': '夏热冬冷地区', '武汉': '夏热冬冷地区',
    '广州': '夏热冬暖地区', '深圳': '夏热冬暖地区'
  };

  var HEAT_FACTOR = {
    '严寒地区': 1.30, '寒冷地区': 1.15, '夏热冬冷地区': 1.00, '夏热冬暖地区': 0.85
  };

  var TYPE_FACTOR = {
    '平层': 1.00, '住宅': 1.00, '叠拼': 1.08, '大平层': 1.05, '别墅': 1.20
  };

  // 演示产品库（虚构型号 + 模糊化价格，非真实数据）
  var PRODUCTS = {
    heatPump: [
      { id: 'HP-A', name: '两联供主机 A系列', cap: 10, price: 20000 },
      { id: 'HP-B', name: '两联供主机 B系列', cap: 12, price: 25000 },
      { id: 'HP-C', name: '两联供主机 C系列', cap: 16, price: 32000 },
      { id: 'HP-D', name: '两联供主机 D系列', cap: 20, price: 40000 },
      { id: 'HP-E', name: '两联供主机 E系列', cap: 25, price: 50000 },
      { id: 'HP-F', name: '两联供主机 F系列', cap: 32, price: 65000 }
    ],
    fanCoil: [
      { id: 'FC-A', name: '超薄风管室内机', spec: '适用约28㎡', price: 6500 },
      { id: 'FC-B', name: '3D气流室内机', spec: '适用约32㎡', price: 7500 }
    ],
    freshAir: [
      { id: 'FA-A', name: '新风主机 150m³/h', price: 7000 },
      { id: 'FA-B', name: '新风主机 250m³/h', price: 8500 },
      { id: 'FA-C', name: '新风主机 350m³/h', price: 9500 },
      { id: 'FA-D', name: '新风主机 500m³/h', price: 12000 }
    ]
  };

  // 演示用地区价格系数（模糊化）
  var CITY_PRICE_FACTOR = {
    '_default': { min: 1.00, max: 1.00 },
    '上海': { min: 1.00, max: 1.10 }, '北京': { min: 1.00, max: 1.12 },
    '济南': { min: 0.95, max: 1.05 }, '哈尔滨': { min: 0.98, max: 1.10 }
  };

  // 演示用选型参考（模糊化的地区×能力，非大金原表）
  var HEATING_TABLE_DEMO = {
    '夏热冬冷': { 4: 70, 6: 100, 8: 140, 10: 175, 12: 210, 16: 255, 20: 330 },
    '寒冷': { 4: 68, 6: 98, 8: 138, 10: 172, 12: 208, 16: 250, 20: 320 },
    '严寒': { 4: 65, 6: 93, 8: 130, 10: 165, 12: 198, 16: 240, 20: 305 }
  };

  var DESIGN = {
    heatingLoadWPerSqm: 130,   // W/㎡，基于套内实际采暖面积
    coolingLoadWPerSqm: 180,   // W/㎡，基于套内实际采暖面积
    installRate: 0.22,
    auxRate: 0.08
  };

  // 面积口径换算（单一套内口径）：查表/负荷计算一律用「套内实际采暖面积」
  // 取数优先级 P1功能区之和 > P2套内 > P3建筑×得房率 > P4建筑×约定系数
  var AREA_CONVERSION = {
    buildingToTinnerDefault: 0.85,  // 建筑→套内约定估算系数；仅当其他面积信息全空时使用
    note: '估算值，建议客户补填套内面积或得房率以精确选型；可配置、可覆写'
  };

  return {
    CONFIG: CONFIG,
    CITY_CLIMATE: CITY_CLIMATE,
    HEAT_FACTOR: HEAT_FACTOR,
    TYPE_FACTOR: TYPE_FACTOR,
    PRODUCTS: PRODUCTS,
    CITY_PRICE_FACTOR: CITY_PRICE_FACTOR,
    HEATING_TABLE_DEMO: HEATING_TABLE_DEMO,
    DESIGN: DESIGN,
    AREA_CONVERSION: AREA_CONVERSION
  };
});
