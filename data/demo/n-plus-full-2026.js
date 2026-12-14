/*
 * n-plus-full-1850.js — 大金中央空调 VRV-N+ 系列完整产品型录（1850版）
 * 来源：吴哥 1850-12-11 提供的「VRV-N+系列产品产品型录.xlsx」（单 sheet，A1:E411，410 型号）
 * 口径：参考 示例价（= 零售价 × 0.81）；示例价取整到个位后，个位数一律改为 0（向下取整到十位）
 * 说明：
 *   - 型号 model 保留原文（含括号内的控制器备注），modelBase 为剥离括号后的主体型号
 *   - 表内无 kW/HP/电压列：kw 由型号数字段 ÷10 推出；phase 依命名惯例推断（phaseInferred=true）
 *   - 表内无新风、无两联供地暖模块、无配件（传感器/分歧管）
 *   - 仅作查询/选型底库，不覆盖任何现有型号的既有价格
 */
(function (root, factory) {
  var data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.DAIKIN_N_PLUS_FULL = data;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    "meta": {
      "source": "大金 VRV-N+ 系列产品产品型录（吴哥 2026-12-11 提供 xlsx）",
      "sheet": "VRV-N+系列",
      "priceColumn": "示例价（= 零售价 × 0.81）",
      "rounding": "示例价取整到个位后个位改0（向下取整到十位）",
      "unit": "元",
      "extractedAt": "2026-12-11",
      "privacy": "DEMO - 演示数据，非任何厂家实际报价"
    },
    "OUTDOOR": [
      {
        "hp": 3,
        "model": "RQCZQ3EAVN",
        "modelBase": "RQCZQ3EAVN",
        "phase": "220V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 16530,
        "price": 13380,
        "cpriceRaw": 13390,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 4,
        "model": "RQCZQ4EAVN",
        "modelBase": "RQCZQ4EAVN",
        "phase": "220V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 21780,
        "price": 17640,
        "cpriceRaw": 17640.6,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 5,
        "model": "RQCZQ5EAVN",
        "modelBase": "RQCZQ5EAVN",
        "phase": "220V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 23390,
        "price": 18940,
        "cpriceRaw": 18950.2,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 6,
        "model": "RQCZQ6DBVN",
        "modelBase": "RQCZQ6DBVN",
        "phase": "220V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 24110,
        "price": 19530,
        "cpriceRaw": 19530.1,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 7,
        "model": "RQCZQM7DBVN",
        "modelBase": "RQCZQM7DBVN",
        "phase": "220V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 25660,
        "price": 20780,
        "cpriceRaw": 20780,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 7,
        "model": "RQCZQ7DBVN",
        "modelBase": "RQCZQ7DBVN",
        "phase": "220V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 28950,
        "price": 23450,
        "cpriceRaw": 23450.1,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 8,
        "model": "RQCZQ8DBVN",
        "modelBase": "RQCZQ8DBVN",
        "phase": "220V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 33320,
        "price": 26990,
        "cpriceRaw": 26990,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 7,
        "model": "RQCZQ7DBYN",
        "modelBase": "RQCZQ7DBYN",
        "phase": "380V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 33320,
        "price": 26990,
        "cpriceRaw": 26990,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 8,
        "model": "RQCZQ8DBYN",
        "modelBase": "RQCZQ8DBYN",
        "phase": "380V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 34790,
        "price": 28180,
        "cpriceRaw": 28180,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 9,
        "model": "RQCZQ9DBYN",
        "modelBase": "RQCZQ9DBYN",
        "phase": "380V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 36260,
        "price": 29360,
        "cpriceRaw": 29370.1,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 10,
        "model": "RQCZQ10DBYN",
        "modelBase": "RQCZQ10DBYN",
        "phase": "380V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 42830,
        "price": 34680,
        "cpriceRaw": 34690.1,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 11,
        "model": "RQCZQ11DBYN",
        "modelBase": "RQCZQ11DBYN",
        "phase": "380V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 45010,
        "price": 36460,
        "cpriceRaw": 36460,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 12,
        "model": "RQCZQ12DBYN",
        "modelBase": "RQCZQ12DBYN",
        "phase": "380V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 47210,
        "price": 38240,
        "cpriceRaw": 38240.1,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 14,
        "model": "RQCZQ14DBYN",
        "modelBase": "RQCZQ14DBYN",
        "phase": "380V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 65920,
        "price": 53390,
        "cpriceRaw": 53390,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 16,
        "model": "RQCZQ16DBYN",
        "modelBase": "RQCZQ16DBYN",
        "phase": "380V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 72950,
        "price": 59080,
        "cpriceRaw": 59090,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 18,
        "model": "RQCZQ18DBYN",
        "modelBase": "RQCZQ18DBYN",
        "phase": "380V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 74540,
        "price": 60370,
        "cpriceRaw": 60370.4,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 20,
        "model": "RQCZQ20DBYN",
        "modelBase": "RQCZQ20DBYN",
        "phase": "380V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 81650,
        "price": 66130,
        "cpriceRaw": 66140.3,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      },
      {
        "hp": 22,
        "model": "RQCZQ22DBYN",
        "modelBase": "RQCZQ22DBYN",
        "phase": "380V",
        "phaseInferred": true,
        "pipe": "3管",
        "retail": 88090,
        "price": 71340,
        "cpriceRaw": 71350.8,
        "group": "第七代金制全效型 VRV-N+系列室外机"
      }
    ],
    "INDOOR": [
      {
        "kw": 1.8,
        "model": "FQRGP18BAPN(VRV-N液晶彩屏)",
        "modelBase": "FQRGP18BAPN",
        "pipe": "3管",
        "retail": 7440,
        "price": 6030,
        "cpriceRaw": 6030.5,
        "group": "线性3D气流风管式温湿平衡型"
      },
      {
        "kw": 2.2,
        "model": "FQRGP22BAPN(VRV-N液晶彩屏)",
        "modelBase": "FQRGP22BAPN",
        "pipe": "3管",
        "retail": 7520,
        "price": 6090,
        "cpriceRaw": 6090.4,
        "group": "线性3D气流风管式温湿平衡型"
      },
      {
        "kw": 2.5,
        "model": "FQRGP25BAPN(VRV-N液晶彩屏)",
        "modelBase": "FQRGP25BAPN",
        "pipe": "3管",
        "retail": 7590,
        "price": 6140,
        "cpriceRaw": 6150.1,
        "group": "线性3D气流风管式温湿平衡型"
      },
      {
        "kw": 2.8,
        "model": "FQRGP28BAPN(VRV-N液晶彩屏)",
        "modelBase": "FQRGP28BAPN",
        "pipe": "3管",
        "retail": 7670,
        "price": 6210,
        "cpriceRaw": 6210,
        "group": "线性3D气流风管式温湿平衡型"
      },
      {
        "kw": 3.2,
        "model": "FQRGP32BAPN(VRV-N液晶彩屏)",
        "modelBase": "FQRGP32BAPN",
        "pipe": "3管",
        "retail": 7740,
        "price": 6260,
        "cpriceRaw": 6270.8,
        "group": "线性3D气流风管式温湿平衡型"
      },
      {
        "kw": 3.6,
        "model": "FQRGP36BAPN(VRV-N液晶彩屏)",
        "modelBase": "FQRGP36BAPN",
        "pipe": "3管",
        "retail": 7810,
        "price": 6320,
        "cpriceRaw": 6320.5,
        "group": "线性3D气流风管式温湿平衡型"
      },
      {
        "kw": 4,
        "model": "FQRGP40BAPN(VRV-N液晶彩屏)",
        "modelBase": "FQRGP40BAPN",
        "pipe": "3管",
        "retail": 7870,
        "price": 6370,
        "cpriceRaw": 6370.2,
        "group": "线性3D气流风管式温湿平衡型"
      },
      {
        "kw": 4.5,
        "model": "FQRGP45BAPN(VRV-N液晶彩屏)",
        "modelBase": "FQRGP45BAPN",
        "pipe": "3管",
        "retail": 7960,
        "price": 6450,
        "cpriceRaw": 6450.2,
        "group": "线性3D气流风管式温湿平衡型"
      },
      {
        "kw": 5,
        "model": "FQRGP50BAPN(VRV-N液晶彩屏)",
        "modelBase": "FQRGP50BAPN",
        "pipe": "3管",
        "retail": 8090,
        "price": 6550,
        "cpriceRaw": 6550.6,
        "group": "线性3D气流风管式温湿平衡型"
      },
      {
        "kw": 5.6,
        "model": "FQRGP56BAPN(VRV-N液晶彩屏)",
        "modelBase": "FQRGP56BAPN",
        "pipe": "3管",
        "retail": 8240,
        "price": 6660,
        "cpriceRaw": 6670.2,
        "group": "线性3D气流风管式温湿平衡型"
      },
      {
        "kw": 6.3,
        "model": "FQRGP63BAPN(VRV-N液晶彩屏)",
        "modelBase": "FQRGP63BAPN",
        "pipe": "3管",
        "retail": 8350,
        "price": 6770,
        "cpriceRaw": 6770.5,
        "group": "线性3D气流风管式温湿平衡型"
      },
      {
        "kw": 7.1,
        "model": "FQRGP71BAPN(VRV-N液晶彩屏)",
        "modelBase": "FQRGP71BAPN",
        "pipe": "3管",
        "retail": 8500,
        "price": 6880,
        "cpriceRaw": 6880.1,
        "group": "线性3D气流风管式温湿平衡型"
      },
      {
        "kw": 1.8,
        "model": "FQDGP18CAN(VRV-N液晶彩屏)",
        "modelBase": "FQDGP18CAN",
        "pipe": "2管",
        "retail": 6810,
        "price": 5510,
        "cpriceRaw": 5520.6,
        "group": "线性3D气流风管式标准型无泵"
      },
      {
        "kw": 2.2,
        "model": "FQDGP22CAN(VRV-N液晶彩屏)",
        "modelBase": "FQDGP22CAN",
        "pipe": "2管",
        "retail": 6870,
        "price": 5560,
        "cpriceRaw": 5570.3,
        "group": "线性3D气流风管式标准型无泵"
      },
      {
        "kw": 2.5,
        "model": "FQDGP25CAN(VRV-N液晶彩屏)",
        "modelBase": "FQDGP25CAN",
        "pipe": "2管",
        "retail": 6940,
        "price": 5610,
        "cpriceRaw": 5620,
        "group": "线性3D气流风管式标准型无泵"
      },
      {
        "kw": 2.8,
        "model": "FQDGP28CAN(VRV-N液晶彩屏)",
        "modelBase": "FQDGP28CAN",
        "pipe": "2管",
        "retail": 7000,
        "price": 5670,
        "cpriceRaw": 5670.7,
        "group": "线性3D气流风管式标准型无泵"
      },
      {
        "kw": 3.2,
        "model": "FQDGP32CAN(VRV-N液晶彩屏)",
        "modelBase": "FQDGP32CAN",
        "pipe": "2管",
        "retail": 7070,
        "price": 5720,
        "cpriceRaw": 5720.4,
        "group": "线性3D气流风管式标准型无泵"
      },
      {
        "kw": 3.6,
        "model": "FQDGP36CAN(VRV-N液晶彩屏)",
        "modelBase": "FQDGP36CAN",
        "pipe": "2管",
        "retail": 7170,
        "price": 5800,
        "cpriceRaw": 5800.5,
        "group": "线性3D气流风管式标准型无泵"
      },
      {
        "kw": 4,
        "model": "FQDGP40CAN(VRV-N液晶彩屏)",
        "modelBase": "FQDGP40CAN",
        "pipe": "2管",
        "retail": 7230,
        "price": 5850,
        "cpriceRaw": 5860.2,
        "group": "线性3D气流风管式标准型无泵"
      },
      {
        "kw": 4.5,
        "model": "FQDGP45CAN(VRV-N液晶彩屏)",
        "modelBase": "FQDGP45CAN",
        "pipe": "2管",
        "retail": 7290,
        "price": 5910,
        "cpriceRaw": 5910.9,
        "group": "线性3D气流风管式标准型无泵"
      },
      {
        "kw": 5,
        "model": "FQDGP50CAN(VRV-N液晶彩屏)",
        "modelBase": "FQDGP50CAN",
        "pipe": "2管",
        "retail": 7440,
        "price": 6030,
        "cpriceRaw": 6030.5,
        "group": "线性3D气流风管式标准型无泵"
      },
      {
        "kw": 5.6,
        "model": "FQDGP56CAN(VRV-N液晶彩屏)",
        "modelBase": "FQDGP56CAN",
        "pipe": "2管",
        "retail": 7580,
        "price": 6140,
        "cpriceRaw": 6140,
        "group": "线性3D气流风管式标准型无泵"
      },
      {
        "kw": 6.3,
        "model": "FQDGP63CAN(VRV-N液晶彩屏)",
        "modelBase": "FQDGP63CAN",
        "pipe": "2管",
        "retail": 7700,
        "price": 6230,
        "cpriceRaw": 6230.3,
        "group": "线性3D气流风管式标准型无泵"
      },
      {
        "kw": 7.1,
        "model": "FQDGP71CAN(VRV-N液晶彩屏)",
        "modelBase": "FQDGP71CAN",
        "pipe": "2管",
        "retail": 7830,
        "price": 6350,
        "cpriceRaw": 6340.8,
        "group": "线性3D气流风管式标准型无泵"
      },
      {
        "kw": 1.8,
        "model": "FJDGP18CAP(VRV-N液晶彩屏)",
        "modelBase": "FJDGP18CAP",
        "pipe": "2管",
        "retail": 7140,
        "price": 5780,
        "cpriceRaw": 5780.2,
        "group": "线性3D气流风管式标准型有泵"
      },
      {
        "kw": 2.2,
        "model": "FJDGP22CAP(VRV-N液晶彩屏)",
        "modelBase": "FJDGP22CAP",
        "pipe": "2管",
        "retail": 7200,
        "price": 5830,
        "cpriceRaw": 5830.9,
        "group": "线性3D气流风管式标准型有泵"
      },
      {
        "kw": 2.5,
        "model": "FJDGP25CAP(VRV-N液晶彩屏)",
        "modelBase": "FJDGP25CAP",
        "pipe": "2管",
        "retail": 7270,
        "price": 5880,
        "cpriceRaw": 5890.6,
        "group": "线性3D气流风管式标准型有泵"
      },
      {
        "kw": 2.8,
        "model": "FJDGP28CAP(VRV-N液晶彩屏)",
        "modelBase": "FJDGP28CAP",
        "pipe": "2管",
        "retail": 7330,
        "price": 5930,
        "cpriceRaw": 5940.3,
        "group": "线性3D气流风管式标准型有泵"
      },
      {
        "kw": 3.2,
        "model": "FJDGP32CAP(VRV-N液晶彩屏)",
        "modelBase": "FJDGP32CAP",
        "pipe": "2管",
        "retail": 7410,
        "price": 6000,
        "cpriceRaw": 6000.2,
        "group": "线性3D气流风管式标准型有泵"
      },
      {
        "kw": 3.6,
        "model": "FJDGP36CAP(VRV-N液晶彩屏)",
        "modelBase": "FJDGP36CAP",
        "pipe": "2管",
        "retail": 7490,
        "price": 6060,
        "cpriceRaw": 6060,
        "group": "线性3D气流风管式标准型有泵"
      },
      {
        "kw": 4,
        "model": "FJDGP40CAP(VRV-N液晶彩屏)",
        "modelBase": "FJDGP40CAP",
        "pipe": "2管",
        "retail": 7570,
        "price": 6130,
        "cpriceRaw": 6130.9,
        "group": "线性3D气流风管式标准型有泵"
      },
      {
        "kw": 4.5,
        "model": "FJDGP45CAP(VRV-N液晶彩屏)",
        "modelBase": "FJDGP45CAP",
        "pipe": "2管",
        "retail": 7630,
        "price": 6180,
        "cpriceRaw": 6180.6,
        "group": "线性3D气流风管式标准型有泵"
      },
      {
        "kw": 5,
        "model": "FJDGP50CAP(VRV-N液晶彩屏)",
        "modelBase": "FJDGP50CAP",
        "pipe": "2管",
        "retail": 7770,
        "price": 6290,
        "cpriceRaw": 6290.1,
        "group": "线性3D气流风管式标准型有泵"
      },
      {
        "kw": 5.6,
        "model": "FJDGP56CAP(VRV-N液晶彩屏)",
        "modelBase": "FJDGP56CAP",
        "pipe": "2管",
        "retail": 7900,
        "price": 6390,
        "cpriceRaw": 6400.5,
        "group": "线性3D气流风管式标准型有泵"
      },
      {
        "kw": 6.3,
        "model": "FJDGP63CAP(VRV-N液晶彩屏)",
        "modelBase": "FJDGP63CAP",
        "pipe": "2管",
        "retail": 8040,
        "price": 6510,
        "cpriceRaw": 6520.1,
        "group": "线性3D气流风管式标准型有泵"
      },
      {
        "kw": 7.1,
        "model": "FJDGP71CAP(VRV-N液晶彩屏)",
        "modelBase": "FJDGP71CAP",
        "pipe": "2管",
        "retail": 8170,
        "price": 6620,
        "cpriceRaw": 6620.5,
        "group": "线性3D气流风管式标准型有泵"
      },
      {
        "kw": 2.2,
        "model": "FJLP22AA(VRV-N液晶彩屏)",
        "modelBase": "FJLP22AA",
        "pipe": "2管",
        "retail": 8330,
        "price": 6740,
        "cpriceRaw": 6740.2,
        "group": "明装落地式室内机"
      },
      {
        "kw": 2.8,
        "model": "FJLP28AA(VRV-N液晶彩屏)",
        "modelBase": "FJLP28AA",
        "pipe": "2管",
        "retail": 8480,
        "price": 6870,
        "cpriceRaw": 6870.9,
        "group": "明装落地式室内机"
      },
      {
        "kw": 3.6,
        "model": "FJLP36AA(VRV-N液晶彩屏)",
        "modelBase": "FJLP36AA",
        "pipe": "2管",
        "retail": 8610,
        "price": 6970,
        "cpriceRaw": 6970.3,
        "group": "明装落地式室内机"
      },
      {
        "kw": 4.5,
        "model": "FJLP45AA(VRV-N液晶彩屏)",
        "modelBase": "FJLP45AA",
        "pipe": "2管",
        "retail": 8830,
        "price": 7150,
        "cpriceRaw": 7150.7,
        "group": "明装落地式室内机"
      },
      {
        "kw": 5.6,
        "model": "FJLP56AA(VRV-N液晶彩屏)",
        "modelBase": "FJLP56AA",
        "pipe": "2管",
        "retail": 9180,
        "price": 7430,
        "cpriceRaw": 7440.6,
        "group": "明装落地式室内机"
      },
      {
        "kw": 7.1,
        "model": "FJLP71AA(VRV-N液晶彩屏)",
        "modelBase": "FJLP71AA",
        "pipe": "2管",
        "retail": 9620,
        "price": 7790,
        "cpriceRaw": 7790.4,
        "group": "明装落地式室内机"
      },
      {
        "kw": 2.2,
        "model": "FJNP22AA(VRV-N液晶彩屏)",
        "modelBase": "FJNP22AA",
        "pipe": "2管",
        "retail": 7680,
        "price": 6220,
        "cpriceRaw": 6220.1,
        "group": "内藏落地式室内机"
      },
      {
        "kw": 2.8,
        "model": "FJNP28AA(VRV-N液晶彩屏)",
        "modelBase": "FJNP28AA",
        "pipe": "2管",
        "retail": 7820,
        "price": 6340,
        "cpriceRaw": 6340.7,
        "group": "内藏落地式室内机"
      },
      {
        "kw": 3.6,
        "model": "FJNP36AA(VRV-N液晶彩屏)",
        "modelBase": "FJNP36AA",
        "pipe": "2管",
        "retail": 7980,
        "price": 6450,
        "cpriceRaw": 6460.4,
        "group": "内藏落地式室内机"
      },
      {
        "kw": 4.5,
        "model": "FJNP45AA(VRV-N液晶彩屏)",
        "modelBase": "FJNP45AA",
        "pipe": "2管",
        "retail": 8110,
        "price": 6560,
        "cpriceRaw": 6570.8,
        "group": "内藏落地式室内机"
      },
      {
        "kw": 5.6,
        "model": "FJNP56AA(VRV-N液晶彩屏)",
        "modelBase": "FJNP56AA",
        "pipe": "2管",
        "retail": 8390,
        "price": 6790,
        "cpriceRaw": 6800.9,
        "group": "内藏落地式室内机"
      },
      {
        "kw": 7.1,
        "model": "FJNP71AA(VRV-N液晶彩屏)",
        "modelBase": "FJNP71AA",
        "pipe": "2管",
        "retail": 8980,
        "price": 7280,
        "cpriceRaw": 7280.4,
        "group": "内藏落地式室内机"
      },
      {
        "kw": 2.2,
        "model": "FJTMP22CAP",
        "modelBase": "FJTMP22CAP",
        "pipe": "2管",
        "retail": 7670,
        "price": 6210,
        "cpriceRaw": 6210,
        "group": "Air Mirror灯槽室内机(有泵)"
      },
      {
        "kw": 2.5,
        "model": "FJTMP25CAP",
        "modelBase": "FJTMP25CAP",
        "pipe": "2管",
        "retail": 7740,
        "price": 6260,
        "cpriceRaw": 6270.8,
        "group": "Air Mirror灯槽室内机(有泵)"
      },
      {
        "kw": 2.8,
        "model": "FJTMP28CAP",
        "modelBase": "FJTMP28CAP",
        "pipe": "2管",
        "retail": 7820,
        "price": 6340,
        "cpriceRaw": 6340.7,
        "group": "Air Mirror灯槽室内机(有泵)"
      },
      {
        "kw": 3.2,
        "model": "FJTMP32CAP",
        "modelBase": "FJTMP32CAP",
        "pipe": "2管",
        "retail": 7890,
        "price": 6380,
        "cpriceRaw": 6390.4,
        "group": "Air Mirror灯槽室内机(有泵)"
      },
      {
        "kw": 3.6,
        "model": "FJTMP36CAP",
        "modelBase": "FJTMP36CAP",
        "pipe": "2管",
        "retail": 7950,
        "price": 6440,
        "cpriceRaw": 6440.1,
        "group": "Air Mirror灯槽室内机(有泵)"
      },
      {
        "kw": 4,
        "model": "FJTMP40CAP",
        "modelBase": "FJTMP40CAP",
        "pipe": "2管",
        "retail": 8030,
        "price": 6500,
        "cpriceRaw": 6500.9,
        "group": "Air Mirror灯槽室内机(有泵)"
      },
      {
        "kw": 4.5,
        "model": "FJTMP45CAP",
        "modelBase": "FJTMP45CAP",
        "pipe": "2管",
        "retail": 8110,
        "price": 6560,
        "cpriceRaw": 6570.8,
        "group": "Air Mirror灯槽室内机(有泵)"
      },
      {
        "kw": 5,
        "model": "FJTMP50CAP",
        "modelBase": "FJTMP50CAP",
        "pipe": "2管",
        "retail": 8240,
        "price": 6670,
        "cpriceRaw": 6680.3,
        "group": "Air Mirror灯槽室内机(有泵)"
      },
      {
        "kw": 5.6,
        "model": "FJTMP56CAP",
        "modelBase": "FJTMP56CAP",
        "pipe": "2管",
        "retail": 8400,
        "price": 6800,
        "cpriceRaw": 6800,
        "group": "Air Mirror灯槽室内机(有泵)"
      },
      {
        "kw": 6.3,
        "model": "FJTMP63CAP",
        "modelBase": "FJTMP63CAP",
        "pipe": "2管",
        "retail": 8550,
        "price": 6920,
        "cpriceRaw": 6920.6,
        "group": "Air Mirror灯槽室内机(有泵)"
      },
      {
        "kw": 7.1,
        "model": "FJTMP71CAP",
        "modelBase": "FJTMP71CAP",
        "pipe": "2管",
        "retail": 8680,
        "price": 7030,
        "cpriceRaw": 7030.1,
        "group": "Air Mirror灯槽室内机(有泵)"
      },
      {
        "kw": 1.8,
        "model": "FQDP18EAN",
        "modelBase": "FQDP18EAN",
        "pipe": "2管",
        "retail": 6100,
        "price": 4940,
        "cpriceRaw": 4940.8,
        "group": "DC自适应超薄风管机(标准型)"
      },
      {
        "kw": 2.2,
        "model": "FQDP22EAN",
        "modelBase": "FQDP22EAN",
        "pipe": "2管",
        "retail": 6160,
        "price": 4980,
        "cpriceRaw": 4990.5,
        "group": "DC自适应超薄风管机(标准型)"
      },
      {
        "kw": 2.5,
        "model": "FQDP25EAN",
        "modelBase": "FQDP25EAN",
        "pipe": "2管",
        "retail": 6240,
        "price": 5060,
        "cpriceRaw": 5060.4,
        "group": "DC自适应超薄风管机(标准型)"
      },
      {
        "kw": 2.8,
        "model": "FQDP28EAN",
        "modelBase": "FQDP28EAN",
        "pipe": "2管",
        "retail": 6350,
        "price": 5140,
        "cpriceRaw": 5140.5,
        "group": "DC自适应超薄风管机(标准型)"
      },
      {
        "kw": 3.2,
        "model": "FQDP32EAN",
        "modelBase": "FQDP32EAN",
        "pipe": "2管",
        "retail": 6410,
        "price": 5190,
        "cpriceRaw": 5190.2,
        "group": "DC自适应超薄风管机(标准型)"
      },
      {
        "kw": 3.6,
        "model": "FQDP36EAN",
        "modelBase": "FQDP36EAN",
        "pipe": "2管",
        "retail": 6470,
        "price": 5240,
        "cpriceRaw": 5240.9,
        "group": "DC自适应超薄风管机(标准型)"
      },
      {
        "kw": 4,
        "model": "FQDP40EAN",
        "modelBase": "FQDP40EAN",
        "pipe": "2管",
        "retail": 6480,
        "price": 5250,
        "cpriceRaw": 5250,
        "group": "DC自适应超薄风管机(标准型)"
      },
      {
        "kw": 4.5,
        "model": "FQDP45EAN",
        "modelBase": "FQDP45EAN",
        "pipe": "2管",
        "retail": 6560,
        "price": 5310,
        "cpriceRaw": 5320.9,
        "group": "DC自适应超薄风管机(标准型)"
      },
      {
        "kw": 5,
        "model": "FQDP50EAN",
        "modelBase": "FQDP50EAN",
        "pipe": "2管",
        "retail": 6750,
        "price": 5460,
        "cpriceRaw": 5460.9,
        "group": "DC自适应超薄风管机(标准型)"
      },
      {
        "kw": 5.6,
        "model": "FQDP56EAN",
        "modelBase": "FQDP56EAN",
        "pipe": "2管",
        "retail": 6890,
        "price": 5580,
        "cpriceRaw": 5580.5,
        "group": "DC自适应超薄风管机(标准型)"
      },
      {
        "kw": 6.3,
        "model": "FQDP63EAN",
        "modelBase": "FQDP63EAN",
        "pipe": "2管",
        "retail": 7140,
        "price": 5780,
        "cpriceRaw": 5780.2,
        "group": "DC自适应超薄风管机(标准型)"
      },
      {
        "kw": 7.1,
        "model": "FQDP71EAN",
        "modelBase": "FQDP71EAN",
        "pipe": "2管",
        "retail": 7220,
        "price": 5840,
        "cpriceRaw": 5850.1,
        "group": "DC自适应超薄风管机(标准型)"
      },
      {
        "kw": 8,
        "model": "FQDP80BAN(线控)",
        "modelBase": "FQDP80BAN",
        "pipe": "2管",
        "retail": 8090,
        "price": 6550,
        "cpriceRaw": 6550.6,
        "group": "DC自适应超薄风管机大容量型(标准型)"
      },
      {
        "kw": 9,
        "model": "FQDP90BAN(线控)",
        "modelBase": "FQDP90BAN",
        "pipe": "2管",
        "retail": 8370,
        "price": 6770,
        "cpriceRaw": 6780.7,
        "group": "DC自适应超薄风管机大容量型(标准型)"
      },
      {
        "kw": 10,
        "model": "FQDP100BAN(线控)",
        "modelBase": "FQDP100BAN",
        "pipe": "2管",
        "retail": 8830,
        "price": 7150,
        "cpriceRaw": 7150.7,
        "group": "DC自适应超薄风管机大容量型(标准型)"
      },
      {
        "kw": 11.2,
        "model": "FQDP112BAN(线控)",
        "modelBase": "FQDP112BAN",
        "pipe": "2管",
        "retail": 9120,
        "price": 7390,
        "cpriceRaw": 7390.9,
        "group": "DC自适应超薄风管机大容量型(标准型)"
      },
      {
        "kw": 1.8,
        "model": "FQDP18EAPN",
        "modelBase": "FQDP18EAPN",
        "pipe": "2管",
        "retail": 6450,
        "price": 5210,
        "cpriceRaw": 5220.6,
        "group": "DC自适应超薄风管机(有泵型)"
      },
      {
        "kw": 2.2,
        "model": "FQDP22EAPN",
        "modelBase": "FQDP22EAPN",
        "pipe": "2管",
        "retail": 6500,
        "price": 5260,
        "cpriceRaw": 5270.2,
        "group": "DC自适应超薄风管机(有泵型)"
      },
      {
        "kw": 2.5,
        "model": "FQDP25EAPN",
        "modelBase": "FQDP25EAPN",
        "pipe": "2管",
        "retail": 6590,
        "price": 5330,
        "cpriceRaw": 5340.2,
        "group": "DC自适应超薄风管机(有泵型)"
      },
      {
        "kw": 2.8,
        "model": "FQDP28EAPN",
        "modelBase": "FQDP28EAPN",
        "pipe": "2管",
        "retail": 6670,
        "price": 5400,
        "cpriceRaw": 5410.1,
        "group": "DC自适应超薄风管机(有泵型)"
      },
      {
        "kw": 3.2,
        "model": "FQDP32EAPN",
        "modelBase": "FQDP32EAPN",
        "pipe": "2管",
        "retail": 6750,
        "price": 5460,
        "cpriceRaw": 5460.9,
        "group": "DC自适应超薄风管机(有泵型)"
      },
      {
        "kw": 3.6,
        "model": "FQDP36EAPN",
        "modelBase": "FQDP36EAPN",
        "pipe": "2管",
        "retail": 6810,
        "price": 5510,
        "cpriceRaw": 5520.6,
        "group": "DC自适应超薄风管机(有泵型)"
      },
      {
        "kw": 4,
        "model": "FQDP40EAPN",
        "modelBase": "FQDP40EAPN",
        "pipe": "2管",
        "retail": 6830,
        "price": 5520,
        "cpriceRaw": 5530.8,
        "group": "DC自适应超薄风管机(有泵型)"
      },
      {
        "kw": 4.5,
        "model": "FQDP45EAPN",
        "modelBase": "FQDP45EAPN",
        "pipe": "2管",
        "retail": 6910,
        "price": 5600,
        "cpriceRaw": 5600.7,
        "group": "DC自适应超薄风管机(有泵型)"
      },
      {
        "kw": 5,
        "model": "FQDP50EAPN",
        "modelBase": "FQDP50EAPN",
        "pipe": "2管",
        "retail": 7070,
        "price": 5720,
        "cpriceRaw": 5720.4,
        "group": "DC自适应超薄风管机(有泵型)"
      },
      {
        "kw": 5.6,
        "model": "FQDP56EAPN",
        "modelBase": "FQDP56EAPN",
        "pipe": "2管",
        "retail": 7230,
        "price": 5850,
        "cpriceRaw": 5860.2,
        "group": "DC自适应超薄风管机(有泵型)"
      },
      {
        "kw": 6.3,
        "model": "FQDP63EAPN",
        "modelBase": "FQDP63EAPN",
        "pipe": "2管",
        "retail": 7480,
        "price": 6050,
        "cpriceRaw": 6060.9,
        "group": "DC自适应超薄风管机(有泵型)"
      },
      {
        "kw": 7.1,
        "model": "FQDP71EAPN",
        "modelBase": "FQDP71EAPN",
        "pipe": "2管",
        "retail": 7550,
        "price": 6110,
        "cpriceRaw": 6120.7,
        "group": "DC自适应超薄风管机(有泵型)"
      },
      {
        "kw": 8,
        "model": "FQDP80BAPN",
        "modelBase": "FQDP80BAPN",
        "pipe": "2管",
        "retail": 8420,
        "price": 6810,
        "cpriceRaw": 6820.2,
        "group": "DC自适应超薄风管机大容量型(有泵型)"
      },
      {
        "kw": 9,
        "model": "FQDP90BAPN",
        "modelBase": "FQDP90BAPN",
        "pipe": "2管",
        "retail": 8700,
        "price": 7040,
        "cpriceRaw": 7050.3,
        "group": "DC自适应超薄风管机大容量型(有泵型)"
      },
      {
        "kw": 10,
        "model": "FQDP100BAPN",
        "modelBase": "FQDP100BAPN",
        "pipe": "2管",
        "retail": 9150,
        "price": 7400,
        "cpriceRaw": 7410.2,
        "group": "DC自适应超薄风管机大容量型(有泵型)"
      },
      {
        "kw": 11.2,
        "model": "FQDP112BAPN",
        "modelBase": "FQDP112BAPN",
        "pipe": "2管",
        "retail": 9440,
        "price": 7640,
        "cpriceRaw": 7650.4,
        "group": "DC自适应超薄风管机大容量型(有泵型)"
      },
      {
        "kw": 1.8,
        "model": "FQRP18EAPN",
        "modelBase": "FQRP18EAPN",
        "pipe": "3管",
        "retail": 7010,
        "price": 5680,
        "cpriceRaw": 5680.8,
        "group": "DC自适应超薄风管机大容量型(有泵型)"
      },
      {
        "kw": 2.2,
        "model": "FQRP22EAPN",
        "modelBase": "FQRP22EAPN",
        "pipe": "3管",
        "retail": 7090,
        "price": 5740,
        "cpriceRaw": 5750.7,
        "group": "DC自适应超薄风管机大容量型(有泵型)"
      },
      {
        "kw": 2.5,
        "model": "FQRP25EAPN",
        "modelBase": "FQRP25EAPN",
        "pipe": "3管",
        "retail": 7180,
        "price": 5810,
        "cpriceRaw": 5810.6,
        "group": "超薄风管式温湿平衡型(有泵)"
      },
      {
        "kw": 2.8,
        "model": "FQRP28EAPN",
        "modelBase": "FQRP28EAPN",
        "pipe": "3管",
        "retail": 7240,
        "price": 5860,
        "cpriceRaw": 5860.3,
        "group": "超薄风管式温湿平衡型(有泵)"
      },
      {
        "kw": 3.2,
        "model": "FQRP32EAPN",
        "modelBase": "FQRP32EAPN",
        "pipe": "3管",
        "retail": 7300,
        "price": 5920,
        "cpriceRaw": 5920,
        "group": "超薄风管式温湿平衡型(有泵)"
      },
      {
        "kw": 3.6,
        "model": "FQRP36EAPN",
        "modelBase": "FQRP36EAPN",
        "pipe": "3管",
        "retail": 7390,
        "price": 5980,
        "cpriceRaw": 5980.9,
        "group": "超薄风管式温湿平衡型(有泵)"
      },
      {
        "kw": 4,
        "model": "FQRP40EAPN",
        "modelBase": "FQRP40EAPN",
        "pipe": "3管",
        "retail": 7460,
        "price": 6030,
        "cpriceRaw": 6040.7,
        "group": "超薄风管式温湿平衡型(有泵)"
      },
      {
        "kw": 4.5,
        "model": "FQRP45EAPN",
        "modelBase": "FQRP45EAPN",
        "pipe": "3管",
        "retail": 7540,
        "price": 6110,
        "cpriceRaw": 6110.6,
        "group": "超薄风管式温湿平衡型(有泵)"
      },
      {
        "kw": 5,
        "model": "FQRP50EAPN",
        "modelBase": "FQRP50EAPN",
        "pipe": "3管",
        "retail": 7680,
        "price": 6220,
        "cpriceRaw": 6220.1,
        "group": "超薄风管式温湿平衡型(有泵)"
      },
      {
        "kw": 5.6,
        "model": "FQRP56EAPN",
        "modelBase": "FQRP56EAPN",
        "pipe": "3管",
        "retail": 7820,
        "price": 6340,
        "cpriceRaw": 6340.7,
        "group": "超薄风管式温湿平衡型(有泵)"
      },
      {
        "kw": 6.3,
        "model": "FQRP63EAPN",
        "modelBase": "FQRP63EAPN",
        "pipe": "3管",
        "retail": 7980,
        "price": 6450,
        "cpriceRaw": 6460.4,
        "group": "超薄风管式温湿平衡型(有泵)"
      },
      {
        "kw": 7.1,
        "model": "FQRP71EAPN",
        "modelBase": "FQRP71EAPN",
        "pipe": "3管",
        "retail": 8120,
        "price": 6570,
        "cpriceRaw": 6570.9,
        "group": "超薄风管式温湿平衡型(有泵)"
      },
      {
        "kw": 2.2,
        "model": "FJJGP22ABP",
        "modelBase": "FJJGP22ABP",
        "pipe": "2管",
        "retail": 7540,
        "price": 6110,
        "cpriceRaw": 6110.6,
        "group": "3D气流风管式新风净化型(有泵)(不含软接管)"
      },
      {
        "kw": 2.5,
        "model": "FJJGP25ABP",
        "modelBase": "FJJGP25ABP",
        "pipe": "2管",
        "retail": 7610,
        "price": 6150,
        "cpriceRaw": 6160.3,
        "group": "3D气流风管式新风净化型(有泵)(不含软接管)"
      },
      {
        "kw": 2.8,
        "model": "FJJGP28ABP",
        "modelBase": "FJJGP28ABP",
        "pipe": "2管",
        "retail": 7680,
        "price": 6220,
        "cpriceRaw": 6220.1,
        "group": "3D气流风管式新风净化型(有泵)(不含软接管)"
      },
      {
        "kw": 3.2,
        "model": "FJJGP32ABP",
        "modelBase": "FJJGP32ABP",
        "pipe": "2管",
        "retail": 7760,
        "price": 6280,
        "cpriceRaw": 6290,
        "group": "3D气流风管式新风净化型(有泵)(不含软接管)"
      },
      {
        "kw": 3.6,
        "model": "FJJGP36ABP",
        "modelBase": "FJJGP36ABP",
        "pipe": "2管",
        "retail": 7820,
        "price": 6340,
        "cpriceRaw": 6340.7,
        "group": "3D气流风管式新风净化型(有泵)(不含软接管)"
      },
      {
        "kw": 4,
        "model": "FJJGP40ABP",
        "modelBase": "FJJGP40ABP",
        "pipe": "2管",
        "retail": 7890,
        "price": 6380,
        "cpriceRaw": 6390.4,
        "group": "3D气流风管式新风净化型(有泵)(不含软接管)"
      },
      {
        "kw": 4.5,
        "model": "FJJGP45ABP",
        "modelBase": "FJJGP45ABP",
        "pipe": "2管",
        "retail": 7940,
        "price": 6430,
        "cpriceRaw": 6430,
        "group": "3D气流风管式新风净化型(有泵)(不含软接管)"
      },
      {
        "kw": 5,
        "model": "FJJGP50ABP",
        "modelBase": "FJJGP50ABP",
        "pipe": "2管",
        "retail": 8090,
        "price": 6550,
        "cpriceRaw": 6550.6,
        "group": "3D气流风管式新风净化型(有泵)(不含软接管)"
      },
      {
        "kw": 5.6,
        "model": "FJJGP56ABP",
        "modelBase": "FJJGP56ABP",
        "pipe": "2管",
        "retail": 8220,
        "price": 6660,
        "cpriceRaw": 6660,
        "group": "3D气流风管式新风净化型(有泵)(不含软接管)"
      },
      {
        "kw": 6.3,
        "model": "FJJGP63ABP",
        "modelBase": "FJJGP63ABP",
        "pipe": "2管",
        "retail": 8430,
        "price": 6820,
        "cpriceRaw": 6830.3,
        "group": "3D气流风管式新风净化型(有泵)(不含软接管)"
      },
      {
        "kw": 7.1,
        "model": "FJJGP71ABP",
        "modelBase": "FJJGP71ABP",
        "pipe": "2管",
        "retail": 8520,
        "price": 6890,
        "cpriceRaw": 6900.3,
        "group": "3D气流风管式新风净化型(有泵)(不含软接管)"
      },
      {
        "kw": 2.2,
        "model": "FJJFP22ABP",
        "modelBase": "FJJFP22ABP",
        "pipe": "2管",
        "retail": 7450,
        "price": 6030,
        "cpriceRaw": 6030.6,
        "group": "超薄风管式新风净化型(有泵)"
      },
      {
        "kw": 2.5,
        "model": "FJJFP25ABP",
        "modelBase": "FJJFP25ABP",
        "pipe": "2管",
        "retail": 7520,
        "price": 6090,
        "cpriceRaw": 6090.4,
        "group": "超薄风管式新风净化型(有泵)"
      },
      {
        "kw": 2.8,
        "model": "FJJFP28ABP",
        "modelBase": "FJJFP28ABP",
        "pipe": "2管",
        "retail": 7610,
        "price": 6150,
        "cpriceRaw": 6160.3,
        "group": "超薄风管式新风净化型(有泵)"
      },
      {
        "kw": 3.2,
        "model": "FJJFP32ABP",
        "modelBase": "FJJFP32ABP",
        "pipe": "2管",
        "retail": 7670,
        "price": 6210,
        "cpriceRaw": 6210,
        "group": "超薄风管式新风净化型(有泵)"
      },
      {
        "kw": 3.6,
        "model": "FJJFP36ABP",
        "modelBase": "FJJFP36ABP",
        "pipe": "2管",
        "retail": 7730,
        "price": 6260,
        "cpriceRaw": 6260.7,
        "group": "超薄风管式新风净化型(有泵)"
      },
      {
        "kw": 4,
        "model": "FJJFP40ABP",
        "modelBase": "FJJFP40ABP",
        "pipe": "2管",
        "retail": 7760,
        "price": 6280,
        "cpriceRaw": 6290,
        "group": "超薄风管式新风净化型(有泵)"
      },
      {
        "kw": 4.5,
        "model": "FJJFP45ABP",
        "modelBase": "FJJFP45ABP",
        "pipe": "2管",
        "retail": 7830,
        "price": 6350,
        "cpriceRaw": 6340.8,
        "group": "超薄风管式新风净化型(有泵)"
      },
      {
        "kw": 5,
        "model": "FJJFP50ABP",
        "modelBase": "FJJFP50ABP",
        "pipe": "2管",
        "retail": 8010,
        "price": 6480,
        "cpriceRaw": 6490.7,
        "group": "超薄风管式新风净化型(有泵)"
      },
      {
        "kw": 5.6,
        "model": "FJJFP56ABP",
        "modelBase": "FJJFP56ABP",
        "pipe": "2管",
        "retail": 8150,
        "price": 6600,
        "cpriceRaw": 6600.3,
        "group": "超薄风管式新风净化型(有泵)"
      },
      {
        "kw": 6.3,
        "model": "FJJFP63ABP",
        "modelBase": "FJJFP63ABP",
        "pipe": "2管",
        "retail": 8390,
        "price": 6790,
        "cpriceRaw": 6800.9,
        "group": "超薄风管式新风净化型(有泵)"
      },
      {
        "kw": 7.1,
        "model": "FJJFP71ABP",
        "modelBase": "FJJFP71ABP",
        "pipe": "2管",
        "retail": 8460,
        "price": 6850,
        "cpriceRaw": 6850.7,
        "group": "超薄风管式新风净化型(有泵)"
      },
      {
        "kw": 1.8,
        "model": "FJDSP18EAP",
        "modelBase": "FJDSP18EAP",
        "pipe": "2管",
        "retail": 7870,
        "price": 6370,
        "cpriceRaw": 6370.2,
        "group": "Air Mirror 3D气流风管式黑奢(有泵)(不含软接管)"
      },
      {
        "kw": 2.2,
        "model": "FJDSP22EAP",
        "modelBase": "FJDSP22EAP",
        "pipe": "2管",
        "retail": 7950,
        "price": 6440,
        "cpriceRaw": 6440.1,
        "group": "Air Mirror 3D气流风管式黑奢(有泵)(不含软接管)"
      },
      {
        "kw": 2.5,
        "model": "FJDSP25EAP",
        "modelBase": "FJDSP25EAP",
        "pipe": "2管",
        "retail": 8020,
        "price": 6490,
        "cpriceRaw": 6490.8,
        "group": "Air Mirror 3D气流风管式黑奢(有泵)(不含软接管)"
      },
      {
        "kw": 2.8,
        "model": "FJDSP28EAP",
        "modelBase": "FJDSP28EAP",
        "pipe": "2管",
        "retail": 8110,
        "price": 6560,
        "cpriceRaw": 6570.8,
        "group": "Air Mirror 3D气流风管式黑奢(有泵)(不含软接管)"
      },
      {
        "kw": 3.2,
        "model": "FJDSP32EAP",
        "modelBase": "FJDSP32EAP",
        "pipe": "2管",
        "retail": 8170,
        "price": 6620,
        "cpriceRaw": 6620.5,
        "group": "Air Mirror 3D气流风管式黑奢(有泵)(不含软接管)"
      },
      {
        "kw": 3.6,
        "model": "FJDSP36EAP",
        "modelBase": "FJDSP36EAP",
        "pipe": "2管",
        "retail": 8240,
        "price": 6670,
        "cpriceRaw": 6680.3,
        "group": "Air Mirror 3D气流风管式黑奢(有泵)(不含软接管)"
      },
      {
        "kw": 4,
        "model": "FJDSP40EAP",
        "modelBase": "FJDSP40EAP",
        "pipe": "2管",
        "retail": 8310,
        "price": 6730,
        "cpriceRaw": 6730,
        "group": "Air Mirror 3D气流风管式黑奢(有泵)(不含软接管)"
      },
      {
        "kw": 4.5,
        "model": "FJDSP45EAP",
        "modelBase": "FJDSP45EAP",
        "pipe": "2管",
        "retail": 8400,
        "price": 6800,
        "cpriceRaw": 6800,
        "group": "Air Mirror 3D气流风管式黑奢(有泵)(不含软接管)"
      },
      {
        "kw": 5,
        "model": "FJDSP50EAP",
        "modelBase": "FJDSP50EAP",
        "pipe": "2管",
        "retail": 8530,
        "price": 6900,
        "cpriceRaw": 6910.4,
        "group": "Air Mirror 3D气流风管式黑奢(有泵)(不含软接管)"
      },
      {
        "kw": 5.6,
        "model": "FJDSP56EAP",
        "modelBase": "FJDSP56EAP",
        "pipe": "2管",
        "retail": 8670,
        "price": 7020,
        "cpriceRaw": 7030,
        "group": "Air Mirror 3D气流风管式黑奢(有泵)(不含软接管)"
      },
      {
        "kw": 6.3,
        "model": "FJDSP63EAP",
        "modelBase": "FJDSP63EAP",
        "pipe": "2管",
        "retail": 8800,
        "price": 7120,
        "cpriceRaw": 7130.4,
        "group": "Air Mirror 3D气流风管式黑奢(有泵)(不含软接管)"
      },
      {
        "kw": 7.1,
        "model": "FJDSP71EAP",
        "modelBase": "FJDSP71EAP",
        "pipe": "2管",
        "retail": 8960,
        "price": 7250,
        "cpriceRaw": 7250.1,
        "group": "Air Mirror 3D气流风管式黑奢(有泵)(不含软接管)"
      },
      {
        "kw": 2.8,
        "model": "FJMP28AA",
        "modelBase": "FJMP28AA",
        "pipe": "2管",
        "retail": 8580,
        "price": 6950,
        "cpriceRaw": 6950,
        "group": "自由静压风管式(有泵)"
      },
      {
        "kw": 3.6,
        "model": "FJMP36AA",
        "modelBase": "FJMP36AA",
        "pipe": "2管",
        "retail": 8720,
        "price": 7060,
        "cpriceRaw": 7060.5,
        "group": "自由静压风管式(有泵)"
      },
      {
        "kw": 4,
        "model": "FJMP40AA",
        "modelBase": "FJMP40AA",
        "pipe": "2管",
        "retail": 8870,
        "price": 7180,
        "cpriceRaw": 7180.1,
        "group": "自由静压风管式(有泵)"
      },
      {
        "kw": 4.5,
        "model": "FJMP45AA",
        "modelBase": "FJMP45AA",
        "pipe": "2管",
        "retail": 9000,
        "price": 7290,
        "cpriceRaw": 7290.6,
        "group": "自由静压风管式(有泵)"
      },
      {
        "kw": 5.6,
        "model": "FJMP56AA",
        "modelBase": "FJMP56AA",
        "pipe": "2管",
        "retail": 9430,
        "price": 7630,
        "cpriceRaw": 7640.3,
        "group": "自由静压风管式(有泵)"
      },
      {
        "kw": 6.3,
        "model": "FJMP63AA",
        "modelBase": "FJMP63AA",
        "pipe": "2管",
        "retail": 9710,
        "price": 7860,
        "cpriceRaw": 7870.4,
        "group": "自由静压风管式(有泵)"
      },
      {
        "kw": 7.1,
        "model": "FJMP71AA",
        "modelBase": "FJMP71AA",
        "pipe": "2管",
        "retail": 10000,
        "price": 8100,
        "cpriceRaw": 8100.5,
        "group": "自由静压风管式(有泵)"
      },
      {
        "kw": 9,
        "model": "FJMP90AA",
        "modelBase": "FJMP90AA",
        "pipe": "2管",
        "retail": 11000,
        "price": 8910,
        "cpriceRaw": 8910.5,
        "group": "自由静压风管式(有泵)"
      },
      {
        "kw": 11.2,
        "model": "FJMP112AA",
        "modelBase": "FJMP112AA",
        "pipe": "2管",
        "retail": 11700,
        "price": 9470,
        "cpriceRaw": 9470.1,
        "group": "自由静压风管式(有泵)"
      },
      {
        "kw": 14,
        "model": "FJMP140AA",
        "modelBase": "FJMP140AA",
        "pipe": "2管",
        "retail": 12260,
        "price": 9920,
        "cpriceRaw": 9930.3,
        "group": "自由静压风管式(有泵)"
      },
      {
        "kw": 16,
        "model": "FJMP160AA",
        "modelBase": "FJMP160AA",
        "pipe": "2管",
        "retail": 12840,
        "price": 10390,
        "cpriceRaw": 10400.6,
        "group": "自由静压风管式(有泵)"
      },
      {
        "kw": 1.8,
        "model": "FJDP18BAS(VRV-N线控)",
        "modelBase": "FJDP18BAS",
        "pipe": "2管",
        "retail": 6950,
        "price": 5620,
        "cpriceRaw": 5630.1,
        "group": "自由静压风管式(有泵)"
      },
      {
        "kw": 2.2,
        "model": "FJDP22BAS(VRV-N线控)",
        "modelBase": "FJDP22BAS",
        "pipe": "2管",
        "retail": 7030,
        "price": 5690,
        "cpriceRaw": 5690,
        "group": "自由静压风管式(有泵)"
      },
      {
        "kw": 2.5,
        "model": "FJDP25BAS(VRV-N线控)",
        "modelBase": "FJDP25BAS",
        "pipe": "2管",
        "retail": 7090,
        "price": 5740,
        "cpriceRaw": 5750.7,
        "group": "双重净菌超薄风管式标准型(有泵)"
      },
      {
        "kw": 2.8,
        "model": "FJDP28BAS(VRV-N线控)",
        "modelBase": "FJDP28BAS",
        "pipe": "2管",
        "retail": 7180,
        "price": 5810,
        "cpriceRaw": 5810.6,
        "group": "双重净菌超薄风管式标准型(有泵)"
      },
      {
        "kw": 3.2,
        "model": "FJDP32BAS(VRV-N线控)",
        "modelBase": "FJDP32BAS",
        "pipe": "2管",
        "retail": 7260,
        "price": 5880,
        "cpriceRaw": 5880.5,
        "group": "双重净菌超薄风管式标准型(有泵)"
      },
      {
        "kw": 3.6,
        "model": "FJDP36BAS(VRV-N线控)",
        "modelBase": "FJDP36BAS",
        "pipe": "2管",
        "retail": 7320,
        "price": 5930,
        "cpriceRaw": 5930.2,
        "group": "双重净菌超薄风管式标准型(有泵)"
      },
      {
        "kw": 4,
        "model": "FJDP40BAS(VRV-N线控)",
        "modelBase": "FJDP40BAS",
        "pipe": "2管",
        "retail": 7330,
        "price": 5930,
        "cpriceRaw": 5940.3,
        "group": "双重净菌超薄风管式标准型(有泵)"
      },
      {
        "kw": 4.5,
        "model": "FJDP45BAS(VRV-N线控)",
        "modelBase": "FJDP45BAS",
        "pipe": "2管",
        "retail": 7400,
        "price": 5990,
        "cpriceRaw": 5990,
        "group": "双重净菌超薄风管式标准型(有泵)"
      },
      {
        "kw": 5,
        "model": "FJDP50BAS(VRV-N线控)",
        "modelBase": "FJDP50BAS",
        "pipe": "2管",
        "retail": 7580,
        "price": 6140,
        "cpriceRaw": 6140,
        "group": "双重净菌超薄风管式标准型(有泵)"
      },
      {
        "kw": 5.6,
        "model": "FJDP56BAS(VRV-N线控)",
        "modelBase": "FJDP56BAS",
        "pipe": "2管",
        "retail": 7720,
        "price": 6250,
        "cpriceRaw": 6260.6,
        "group": "双重净菌超薄风管式标准型(有泵)"
      },
      {
        "kw": 6.3,
        "model": "FJDP63BAS(VRV-N线控)",
        "modelBase": "FJDP63BAS",
        "pipe": "2管",
        "retail": 7950,
        "price": 6440,
        "cpriceRaw": 6440.1,
        "group": "双重净菌超薄风管式标准型(有泵)"
      },
      {
        "kw": 7.1,
        "model": "FJDP71BAS(VRV-N线控)",
        "modelBase": "FJDP71BAS",
        "pipe": "2管",
        "retail": 8030,
        "price": 6500,
        "cpriceRaw": 6500.9,
        "group": "双重净菌超薄风管式标准型(有泵)"
      },
      {
        "kw": 1.8,
        "model": "FQDAP18EAN",
        "modelBase": "FQDAP18EAN",
        "pipe": "2管",
        "retail": 6540,
        "price": 5300,
        "cpriceRaw": 5290.6,
        "group": "3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 2.2,
        "model": "FQDAP22EAN",
        "modelBase": "FQDAP22EAN",
        "pipe": "2管",
        "retail": 6600,
        "price": 5340,
        "cpriceRaw": 5350.3,
        "group": "3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 2.5,
        "model": "FQDAP25EAN",
        "modelBase": "FQDAP25EAN",
        "pipe": "2管",
        "retail": 6670,
        "price": 5400,
        "cpriceRaw": 5410.1,
        "group": "3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 2.8,
        "model": "FQDAP28EAN",
        "modelBase": "FQDAP28EAN",
        "pipe": "2管",
        "retail": 6750,
        "price": 5460,
        "cpriceRaw": 5460.9,
        "group": "3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 3.2,
        "model": "FQDAP32EAN",
        "modelBase": "FQDAP32EAN",
        "pipe": "2管",
        "retail": 6810,
        "price": 5510,
        "cpriceRaw": 5520.6,
        "group": "3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 3.6,
        "model": "FQDAP36EAN",
        "modelBase": "FQDAP36EAN",
        "pipe": "2管",
        "retail": 6890,
        "price": 5580,
        "cpriceRaw": 5580.5,
        "group": "3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 4,
        "model": "FQDAP40EAN",
        "modelBase": "FQDAP40EAN",
        "pipe": "2管",
        "retail": 6960,
        "price": 5630,
        "cpriceRaw": 5640.2,
        "group": "3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 4.5,
        "model": "FQDAP45EAN",
        "modelBase": "FQDAP45EAN",
        "pipe": "2管",
        "retail": 7030,
        "price": 5690,
        "cpriceRaw": 5690,
        "group": "3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 5,
        "model": "FQDAP50EAN",
        "modelBase": "FQDAP50EAN",
        "pipe": "2管",
        "retail": 7180,
        "price": 5810,
        "cpriceRaw": 5810.6,
        "group": "3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 5.6,
        "model": "FQDAP56EAN",
        "modelBase": "FQDAP56EAN",
        "pipe": "2管",
        "retail": 7300,
        "price": 5920,
        "cpriceRaw": 5920,
        "group": "3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 6.3,
        "model": "FQDAP63EAN",
        "modelBase": "FQDAP63EAN",
        "pipe": "2管",
        "retail": 7420,
        "price": 6010,
        "cpriceRaw": 6010.3,
        "group": "3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 7.1,
        "model": "FQDAP71EAN",
        "modelBase": "FQDAP71EAN",
        "pipe": "2管",
        "retail": 7580,
        "price": 6140,
        "cpriceRaw": 6140,
        "group": "3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 1.8,
        "model": "FJDAP18EAP",
        "modelBase": "FJDAP18EAP",
        "pipe": "2管",
        "retail": 6870,
        "price": 5560,
        "cpriceRaw": 5570.3,
        "group": "3D气流风管式标准型(有泵)(不含软接管)"
      },
      {
        "kw": 2.2,
        "model": "FJDAP22EAP",
        "modelBase": "FJDAP22EAP",
        "pipe": "2管",
        "retail": 6940,
        "price": 5610,
        "cpriceRaw": 5620,
        "group": "3D气流风管式标准型(有泵)(不含软接管)"
      },
      {
        "kw": 2.5,
        "model": "FJDAP25EAP",
        "modelBase": "FJDAP25EAP",
        "pipe": "2管",
        "retail": 7000,
        "price": 5670,
        "cpriceRaw": 5670.7,
        "group": "3D气流风管式标准型(有泵)(不含软接管)"
      },
      {
        "kw": 2.8,
        "model": "FJDAP28EAP",
        "modelBase": "FJDAP28EAP",
        "pipe": "2管",
        "retail": 7070,
        "price": 5720,
        "cpriceRaw": 5720.4,
        "group": "3D气流风管式标准型(有泵)(不含软接管)"
      },
      {
        "kw": 3.2,
        "model": "FJDAP32EAP",
        "modelBase": "FJDAP32EAP",
        "pipe": "2管",
        "retail": 7160,
        "price": 5800,
        "cpriceRaw": 5800.4,
        "group": "3D气流风管式标准型(有泵)(不含软接管)"
      },
      {
        "kw": 3.6,
        "model": "FJDAP36EAP",
        "modelBase": "FJDAP36EAP",
        "pipe": "2管",
        "retail": 7230,
        "price": 5850,
        "cpriceRaw": 5860.2,
        "group": "3D气流风管式标准型(有泵)(不含软接管)"
      },
      {
        "kw": 4,
        "model": "FJDAP40EAP",
        "modelBase": "FJDAP40EAP",
        "pipe": "2管",
        "retail": 7290,
        "price": 5910,
        "cpriceRaw": 5910.9,
        "group": "3D气流风管式标准型(有泵)(不含软接管)"
      },
      {
        "kw": 4.5,
        "model": "FJDAP45EAP",
        "modelBase": "FJDAP45EAP",
        "pipe": "2管",
        "retail": 7360,
        "price": 5950,
        "cpriceRaw": 5960.6,
        "group": "3D气流风管式标准型(有泵)(不含软接管)"
      },
      {
        "kw": 5,
        "model": "FJDAP50EAP",
        "modelBase": "FJDAP50EAP",
        "pipe": "2管",
        "retail": 7510,
        "price": 6080,
        "cpriceRaw": 6090.3,
        "group": "3D气流风管式标准型(有泵)(不含软接管)"
      },
      {
        "kw": 5.6,
        "model": "FJDAP56EAP",
        "modelBase": "FJDAP56EAP",
        "pipe": "2管",
        "retail": 7640,
        "price": 6190,
        "cpriceRaw": 6190.7,
        "group": "3D气流风管式标准型(有泵)(不含软接管)"
      },
      {
        "kw": 6.3,
        "model": "FJDAP63EAP",
        "modelBase": "FJDAP63EAP",
        "pipe": "2管",
        "retail": 7770,
        "price": 6290,
        "cpriceRaw": 6290.1,
        "group": "3D气流风管式标准型(有泵)(不含软接管)"
      },
      {
        "kw": 7.1,
        "model": "FJDAP71EAP",
        "modelBase": "FJDAP71EAP",
        "pipe": "2管",
        "retail": 7900,
        "price": 6390,
        "cpriceRaw": 6400.5,
        "group": "3D气流风管式标准型(有泵)(不含软接管)"
      },
      {
        "kw": 2.2,
        "model": "FQTP22CAPN",
        "modelBase": "FQTP22CAPN",
        "pipe": "2管",
        "retail": 7170,
        "price": 5800,
        "cpriceRaw": 5800.5,
        "group": "普通灯槽室内机(有泵)"
      },
      {
        "kw": 2.5,
        "model": "FQTP25CAPN",
        "modelBase": "FQTP25CAPN",
        "pipe": "2管",
        "retail": 7240,
        "price": 5860,
        "cpriceRaw": 5860.3,
        "group": "普通灯槽室内机(有泵)"
      },
      {
        "kw": 2.8,
        "model": "FQTP28CAPN",
        "modelBase": "FQTP28CAPN",
        "pipe": "2管",
        "retail": 7300,
        "price": 5920,
        "cpriceRaw": 5920,
        "group": "普通灯槽室内机(有泵)"
      },
      {
        "kw": 3.2,
        "model": "FQTP32CAPN",
        "modelBase": "FQTP32CAPN",
        "pipe": "2管",
        "retail": 7380,
        "price": 5970,
        "cpriceRaw": 5970.8,
        "group": "普通灯槽室内机(有泵)"
      },
      {
        "kw": 3.6,
        "model": "FQTP36CAPN",
        "modelBase": "FQTP36CAPN",
        "pipe": "2管",
        "retail": 7450,
        "price": 6030,
        "cpriceRaw": 6030.6,
        "group": "普通灯槽室内机(有泵)"
      },
      {
        "kw": 4,
        "model": "FQTP40CAPN",
        "modelBase": "FQTP40CAPN",
        "pipe": "2管",
        "retail": 7520,
        "price": 6090,
        "cpriceRaw": 6090.4,
        "group": "普通灯槽室内机(有泵)"
      },
      {
        "kw": 4.5,
        "model": "FQTP45CAPN",
        "modelBase": "FQTP45CAPN",
        "pipe": "2管",
        "retail": 7610,
        "price": 6150,
        "cpriceRaw": 6160.3,
        "group": "普通灯槽室内机(有泵)"
      },
      {
        "kw": 5,
        "model": "FQTP50CAPN",
        "modelBase": "FQTP50CAPN",
        "pipe": "2管",
        "retail": 7740,
        "price": 6260,
        "cpriceRaw": 6270.8,
        "group": "普通灯槽室内机(有泵)"
      },
      {
        "kw": 5.6,
        "model": "FQTP56CAPN",
        "modelBase": "FQTP56CAPN",
        "pipe": "2管",
        "retail": 7890,
        "price": 6380,
        "cpriceRaw": 6390.4,
        "group": "普通灯槽室内机(有泵)"
      },
      {
        "kw": 6.3,
        "model": "FQTP63CAPN",
        "modelBase": "FQTP63CAPN",
        "pipe": "2管",
        "retail": 8030,
        "price": 6500,
        "cpriceRaw": 6500.9,
        "group": "普通灯槽室内机(有泵)"
      },
      {
        "kw": 7.1,
        "model": "FQTP71CAPN",
        "modelBase": "FQTP71CAPN",
        "pipe": "2管",
        "retail": 8170,
        "price": 6620,
        "cpriceRaw": 6620.5,
        "group": "普通灯槽室内机(有泵)"
      },
      {
        "kw": 1.8,
        "model": "FJRP18BAS(VRV-N线控)",
        "modelBase": "FJRP18BAS",
        "pipe": "3管",
        "retail": 7870,
        "price": 6370,
        "cpriceRaw": 6370.2,
        "group": "温湿平衡双重净菌风管式(有泵)"
      },
      {
        "kw": 2.2,
        "model": "FJRP22BAS(VRV-N线控)",
        "modelBase": "FJRP22BAS",
        "pipe": "3管",
        "retail": 7940,
        "price": 6430,
        "cpriceRaw": 6430,
        "group": "温湿平衡双重净菌风管式(有泵)"
      },
      {
        "kw": 2.5,
        "model": "FJRP25BAS(VRV-N线控)",
        "modelBase": "FJRP25BAS",
        "pipe": "3管",
        "retail": 8010,
        "price": 6480,
        "cpriceRaw": 6490.7,
        "group": "温湿平衡双重净菌风管式(有泵)"
      },
      {
        "kw": 2.8,
        "model": "FJRP28BAS(VRV-N线控)",
        "modelBase": "FJRP28BAS",
        "pipe": "3管",
        "retail": 8080,
        "price": 6540,
        "cpriceRaw": 6540.5,
        "group": "温湿平衡双重净菌风管式(有泵)"
      },
      {
        "kw": 3.2,
        "model": "FJRP32BAS(VRV-N线控)",
        "modelBase": "FJRP32BAS",
        "pipe": "3管",
        "retail": 8150,
        "price": 6600,
        "cpriceRaw": 6600.3,
        "group": "温湿平衡双重净菌风管式(有泵)"
      },
      {
        "kw": 3.6,
        "model": "FJRP36BAS(VRV-N线控)",
        "modelBase": "FJRP36BAS",
        "pipe": "3管",
        "retail": 8220,
        "price": 6660,
        "cpriceRaw": 6660,
        "group": "温湿平衡双重净菌风管式(有泵)"
      },
      {
        "kw": 4,
        "model": "FJRP40BAS(VRV-N线控)",
        "modelBase": "FJRP40BAS",
        "pipe": "3管",
        "retail": 8290,
        "price": 6710,
        "cpriceRaw": 6710.8,
        "group": "温湿平衡双重净菌风管式(有泵)"
      },
      {
        "kw": 4.5,
        "model": "FJRP45BAS(VRV-N线控)",
        "modelBase": "FJRP45BAS",
        "pipe": "3管",
        "retail": 8360,
        "price": 6770,
        "cpriceRaw": 6770.6,
        "group": "温湿平衡双重净菌风管式(有泵)"
      },
      {
        "kw": 5,
        "model": "FJRP50BAS(VRV-N线控)",
        "modelBase": "FJRP50BAS",
        "pipe": "3管",
        "retail": 8500,
        "price": 6880,
        "cpriceRaw": 6880.1,
        "group": "温湿平衡双重净菌风管式(有泵)"
      },
      {
        "kw": 5.6,
        "model": "FJRP56BAS(VRV-N线控)",
        "modelBase": "FJRP56BAS",
        "pipe": "3管",
        "retail": 8650,
        "price": 7000,
        "cpriceRaw": 7000.7,
        "group": "温湿平衡双重净菌风管式(有泵)"
      },
      {
        "kw": 6.3,
        "model": "FJRP63BAS(VRV-N线控)",
        "modelBase": "FJRP63BAS",
        "pipe": "3管",
        "retail": 8780,
        "price": 7110,
        "cpriceRaw": 7110.2,
        "group": "温湿平衡双重净菌风管式(有泵)"
      },
      {
        "kw": 7.1,
        "model": "FJRP71BAS(VRV-N线控)",
        "modelBase": "FJRP71BAS",
        "pipe": "3管",
        "retail": 8930,
        "price": 7230,
        "cpriceRaw": 7230.8,
        "group": "温湿平衡双重净菌风管式(有泵)"
      },
      {
        "kw": 2.2,
        "model": "FJDAP22BAC",
        "modelBase": "FJDAP22BAC",
        "pipe": "2管",
        "retail": 7100,
        "price": 5750,
        "cpriceRaw": 5750.8,
        "group": "双重净菌3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 2.5,
        "model": "FJDAP25BAC",
        "modelBase": "FJDAP25BAC",
        "pipe": "2管",
        "retail": 7180,
        "price": 5810,
        "cpriceRaw": 5810.6,
        "group": "双重净菌3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 2.8,
        "model": "FJDAP28BAC",
        "modelBase": "FJDAP28BAC",
        "pipe": "2管",
        "retail": 7260,
        "price": 5880,
        "cpriceRaw": 5880.5,
        "group": "双重净菌3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 3.2,
        "model": "FJDAP32BAC",
        "modelBase": "FJDAP32BAC",
        "pipe": "2管",
        "retail": 7320,
        "price": 5930,
        "cpriceRaw": 5930.2,
        "group": "双重净菌3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 3.6,
        "model": "FJDAP36BAC",
        "modelBase": "FJDAP36BAC",
        "pipe": "2管",
        "retail": 7390,
        "price": 5980,
        "cpriceRaw": 5980.9,
        "group": "双重净菌3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 4,
        "model": "FJDAP40BAC",
        "modelBase": "FJDAP40BAC",
        "pipe": "2管",
        "retail": 7460,
        "price": 6030,
        "cpriceRaw": 6040.7,
        "group": "双重净菌3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 4.5,
        "model": "FJDAP45BAC",
        "modelBase": "FJDAP45BAC",
        "pipe": "2管",
        "retail": 7540,
        "price": 6110,
        "cpriceRaw": 6110.6,
        "group": "双重净菌3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 5,
        "model": "FJDAP50BAC",
        "modelBase": "FJDAP50BAC",
        "pipe": "2管",
        "retail": 7660,
        "price": 6200,
        "cpriceRaw": 6200.9,
        "group": "双重净菌3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 5.6,
        "model": "FJDAP56BAC",
        "modelBase": "FJDAP56BAC",
        "pipe": "2管",
        "retail": 7810,
        "price": 6320,
        "cpriceRaw": 6320.5,
        "group": "双重净菌3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 6.3,
        "model": "FJDAP63BAC",
        "modelBase": "FJDAP63BAC",
        "pipe": "2管",
        "retail": 7920,
        "price": 6410,
        "cpriceRaw": 6410.7,
        "group": "双重净菌3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 7.1,
        "model": "FJDAP71BAC",
        "modelBase": "FJDAP71BAC",
        "pipe": "2管",
        "retail": 8050,
        "price": 6520,
        "cpriceRaw": 6520.2,
        "group": "双重净菌3D气流风管式标准型(无泵)(不含软接管)"
      },
      {
        "kw": 1.8,
        "model": "FJDP18BAC(VRV-N线控)",
        "modelBase": "FJDP18BAC",
        "pipe": "2管",
        "retail": 6630,
        "price": 5370,
        "cpriceRaw": 5370.6,
        "group": "双重净菌超薄风管式标准型(无泵)"
      },
      {
        "kw": 2.2,
        "model": "FJDP22BAC(VRV-N线控)",
        "modelBase": "FJDP22BAC",
        "pipe": "2管",
        "retail": 6700,
        "price": 5420,
        "cpriceRaw": 5430.4,
        "group": "双重净菌超薄风管式标准型(无泵)"
      },
      {
        "kw": 2.5,
        "model": "FJDP25BAC(VRV-N线控)",
        "modelBase": "FJDP25BAC",
        "pipe": "2管",
        "retail": 6770,
        "price": 5480,
        "cpriceRaw": 5480.1,
        "group": "双重净菌超薄风管式标准型(无泵)"
      },
      {
        "kw": 2.8,
        "model": "FJDP28BAC(VRV-N线控)",
        "modelBase": "FJDP28BAC",
        "pipe": "2管",
        "retail": 6850,
        "price": 5540,
        "cpriceRaw": 5550,
        "group": "双重净菌超薄风管式标准型(无泵)"
      },
      {
        "kw": 3.2,
        "model": "FJDP32BAC(VRV-N线控)",
        "modelBase": "FJDP32BAC",
        "pipe": "2管",
        "retail": 6920,
        "price": 5610,
        "cpriceRaw": 5600.8,
        "group": "双重净菌超薄风管式标准型(无泵)"
      },
      {
        "kw": 3.6,
        "model": "FJDP36BAC(VRV-N线控)",
        "modelBase": "FJDP36BAC",
        "pipe": "2管",
        "retail": 7000,
        "price": 5670,
        "cpriceRaw": 5670.7,
        "group": "双重净菌超薄风管式标准型(无泵)"
      },
      {
        "kw": 4,
        "model": "FJDP40BAC(VRV-N线控)",
        "modelBase": "FJDP40BAC",
        "pipe": "2管",
        "retail": 7010,
        "price": 5680,
        "cpriceRaw": 5680.8,
        "group": "双重净菌超薄风管式标准型(无泵)"
      },
      {
        "kw": 4.5,
        "model": "FJDP45BAC(VRV-N线控)",
        "modelBase": "FJDP45BAC",
        "pipe": "2管",
        "retail": 7080,
        "price": 5720,
        "cpriceRaw": 5730.5,
        "group": "双重净菌超薄风管式标准型(无泵)"
      },
      {
        "kw": 5,
        "model": "FJDP50BAC(VRV-N线控)",
        "modelBase": "FJDP50BAC",
        "pipe": "2管",
        "retail": 7260,
        "price": 5880,
        "cpriceRaw": 5880.5,
        "group": "双重净菌超薄风管式标准型(无泵)"
      },
      {
        "kw": 5.6,
        "model": "FJDP56BAC(VRV-N线控)",
        "modelBase": "FJDP56BAC",
        "pipe": "2管",
        "retail": 7390,
        "price": 5980,
        "cpriceRaw": 5980.9,
        "group": "双重净菌超薄风管式标准型(无泵)"
      },
      {
        "kw": 6.3,
        "model": "FJDP63BAC(VRV-N线控)",
        "modelBase": "FJDP63BAC",
        "pipe": "2管",
        "retail": 7630,
        "price": 6180,
        "cpriceRaw": 6180.6,
        "group": "双重净菌超薄风管式标准型(无泵)"
      },
      {
        "kw": 7.1,
        "model": "FJDP71BAC(VRV-N线控)",
        "modelBase": "FJDP71BAC",
        "pipe": "2管",
        "retail": 7710,
        "price": 6240,
        "cpriceRaw": 6240.4,
        "group": "双重净菌超薄风管式标准型(无泵)"
      },
      {
        "kw": 1.8,
        "model": "FJRSP18EAP",
        "modelBase": "FJRSP18EAP",
        "pipe": "3管",
        "retail": 8270,
        "price": 6690,
        "cpriceRaw": 6700.6,
        "group": "Air Mirror 3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 2.2,
        "model": "FJRSP22EAP",
        "modelBase": "FJRSP22EAP",
        "pipe": "3管",
        "retail": 8350,
        "price": 6770,
        "cpriceRaw": 6770.5,
        "group": "Air Mirror 3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 2.5,
        "model": "FJRSP25EAP",
        "modelBase": "FJRSP25EAP",
        "pipe": "3管",
        "retail": 8430,
        "price": 6820,
        "cpriceRaw": 6830.3,
        "group": "Air Mirror 3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 2.8,
        "model": "FJRSP28EAP",
        "modelBase": "FJRSP28EAP",
        "pipe": "3管",
        "retail": 8500,
        "price": 6880,
        "cpriceRaw": 6880.1,
        "group": "Air Mirror 3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 3.2,
        "model": "FJRSP32EAP",
        "modelBase": "FJRSP32EAP",
        "pipe": "3管",
        "retail": 8570,
        "price": 6940,
        "cpriceRaw": 6940.9,
        "group": "Air Mirror 3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 3.6,
        "model": "FJRSP36EAP",
        "modelBase": "FJRSP36EAP",
        "pipe": "3管",
        "retail": 8650,
        "price": 7000,
        "cpriceRaw": 7000.7,
        "group": "Air Mirror 3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 4,
        "model": "FJRSP40EAP",
        "modelBase": "FJRSP40EAP",
        "pipe": "3管",
        "retail": 8710,
        "price": 7050,
        "cpriceRaw": 7050.4,
        "group": "Air Mirror 3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 4.5,
        "model": "FJRSP45EAP",
        "modelBase": "FJRSP45EAP",
        "pipe": "3管",
        "retail": 8800,
        "price": 7120,
        "cpriceRaw": 7130.4,
        "group": "Air Mirror 3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 5,
        "model": "FJRSP50EAP",
        "modelBase": "FJRSP50EAP",
        "pipe": "3管",
        "retail": 8930,
        "price": 7230,
        "cpriceRaw": 7230.8,
        "group": "Air Mirror 3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 5.6,
        "model": "FJRSP56EAP",
        "modelBase": "FJRSP56EAP",
        "pipe": "3管",
        "retail": 9070,
        "price": 7340,
        "cpriceRaw": 7340.3,
        "group": "Air Mirror 3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 6.3,
        "model": "FJRSP63EAP",
        "modelBase": "FJRSP63EAP",
        "pipe": "3管",
        "retail": 9180,
        "price": 7430,
        "cpriceRaw": 7430.5,
        "group": "Air Mirror 3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 7.1,
        "model": "FJRSP71EAP",
        "modelBase": "FJRSP71EAP",
        "pipe": "3管",
        "retail": 9340,
        "price": 7560,
        "cpriceRaw": 7570.3,
        "group": "Air Mirror 3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 1.8,
        "model": "FQRAP18EAPN",
        "modelBase": "FQRAP18EAPN",
        "pipe": "3管",
        "retail": 7180,
        "price": 5810,
        "cpriceRaw": 5810.6,
        "group": "3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 2.2,
        "model": "FQRAP22EAPN",
        "modelBase": "FQRAP22EAPN",
        "pipe": "3管",
        "retail": 7260,
        "price": 5880,
        "cpriceRaw": 5880.5,
        "group": "3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 2.5,
        "model": "FQRAP25EAPN",
        "modelBase": "FQRAP25EAPN",
        "pipe": "3管",
        "retail": 7320,
        "price": 5930,
        "cpriceRaw": 5930.2,
        "group": "3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 2.8,
        "model": "FQRAP28EAPN",
        "modelBase": "FQRAP28EAPN",
        "pipe": "3管",
        "retail": 7400,
        "price": 5990,
        "cpriceRaw": 5990,
        "group": "3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 3.2,
        "model": "FQRAP32EAPN",
        "modelBase": "FQRAP32EAPN",
        "pipe": "3管",
        "retail": 7480,
        "price": 6050,
        "cpriceRaw": 6060.9,
        "group": "3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 3.6,
        "model": "FQRAP36EAPN",
        "modelBase": "FQRAP36EAPN",
        "pipe": "3管",
        "retail": 7550,
        "price": 6110,
        "cpriceRaw": 6120.7,
        "group": "3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 4,
        "model": "FQRAP40EAPN",
        "modelBase": "FQRAP40EAPN",
        "pipe": "3管",
        "retail": 7610,
        "price": 6160,
        "cpriceRaw": 6170.4,
        "group": "3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 4.5,
        "model": "FQRAP45EAPN",
        "modelBase": "FQRAP45EAPN",
        "pipe": "3管",
        "retail": 7700,
        "price": 6230,
        "cpriceRaw": 6230.3,
        "group": "3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 5,
        "model": "FQRAP50EAPN",
        "modelBase": "FQRAP50EAPN",
        "pipe": "3管",
        "retail": 7820,
        "price": 6340,
        "cpriceRaw": 6340.7,
        "group": "3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 5.6,
        "model": "FQRAP56EAPN",
        "modelBase": "FQRAP56EAPN",
        "pipe": "3管",
        "retail": 7980,
        "price": 6450,
        "cpriceRaw": 6460.4,
        "group": "3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 6.3,
        "model": "FQRAP63EAPN",
        "modelBase": "FQRAP63EAPN",
        "pipe": "3管",
        "retail": 8090,
        "price": 6550,
        "cpriceRaw": 6550.6,
        "group": "3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 7.1,
        "model": "FQRAP71EAPN",
        "modelBase": "FQRAP71EAPN",
        "pipe": "3管",
        "retail": 8240,
        "price": 6660,
        "cpriceRaw": 6670.2,
        "group": "3D气流风管式温湿平衡型(有泵)(不含软接管)"
      },
      {
        "kw": 2.2,
        "model": "FJEP22AAP",
        "modelBase": "FJEP22AAP",
        "pipe": "2管",
        "retail": 8340,
        "price": 6750,
        "cpriceRaw": 6750.3,
        "group": "单向气流嵌入式(有泵)"
      },
      {
        "kw": 2.5,
        "model": "FJEP25AAP",
        "modelBase": "FJEP25AAP",
        "pipe": "2管",
        "retail": 8430,
        "price": 6820,
        "cpriceRaw": 6830.3,
        "group": "单向气流嵌入式(有泵)"
      },
      {
        "kw": 2.8,
        "model": "FJEP28AAP",
        "modelBase": "FJEP28AAP",
        "pipe": "2管",
        "retail": 8490,
        "price": 6870,
        "cpriceRaw": 6880,
        "group": "单向气流嵌入式(有泵)"
      },
      {
        "kw": 3.2,
        "model": "FJEP32AAP",
        "modelBase": "FJEP32AAP",
        "pipe": "2管",
        "retail": 8570,
        "price": 6940,
        "cpriceRaw": 6940.9,
        "group": "单向气流嵌入式(有泵)"
      },
      {
        "kw": 3.6,
        "model": "FJEP36AAP",
        "modelBase": "FJEP36AAP",
        "pipe": "2管",
        "retail": 8640,
        "price": 6990,
        "cpriceRaw": 7000.6,
        "group": "单向气流嵌入式(有泵)"
      },
      {
        "kw": 4,
        "model": "FJEP40AAP",
        "modelBase": "FJEP40AAP",
        "pipe": "2管",
        "retail": 8720,
        "price": 7060,
        "cpriceRaw": 7060.5,
        "group": "单向气流嵌入式(有泵)"
      },
      {
        "kw": 4.5,
        "model": "FJEP45AAP",
        "modelBase": "FJEP45AAP",
        "pipe": "2管",
        "retail": 8800,
        "price": 7120,
        "cpriceRaw": 7130.4,
        "group": "单向气流嵌入式(有泵)"
      },
      {
        "kw": 5,
        "model": "FJEP50AAP",
        "modelBase": "FJEP50AAP",
        "pipe": "2管",
        "retail": 9300,
        "price": 7530,
        "cpriceRaw": 7530.9,
        "group": "单向气流嵌入式(有泵)"
      },
      {
        "kw": 5.6,
        "model": "FJEP56AAP",
        "modelBase": "FJEP56AAP",
        "pipe": "2管",
        "retail": 9460,
        "price": 7660,
        "cpriceRaw": 7660.6,
        "group": "单向气流嵌入式(有泵)"
      },
      {
        "kw": 6.3,
        "model": "FJEP63AAP",
        "modelBase": "FJEP63AAP",
        "pipe": "2管",
        "retail": 9610,
        "price": 7780,
        "cpriceRaw": 7790.3,
        "group": "单向气流嵌入式(有泵)"
      },
      {
        "kw": 7.1,
        "model": "FJEP71AAP",
        "modelBase": "FJEP71AAP",
        "pipe": "2管",
        "retail": 9750,
        "price": 7900,
        "cpriceRaw": 7900.8,
        "group": "单向气流嵌入式(有泵)"
      },
      {
        "kw": 2.2,
        "model": "FJEKP22CA(25款VRV-N液晶彩屏)",
        "modelBase": "FJEKP22CA",
        "pipe": "3管",
        "retail": 6030,
        "price": 4880,
        "cpriceRaw": 4880,
        "group": "高耐久厨房用嵌入式（普通型）"
      },
      {
        "kw": 3.2,
        "model": "FJEKP32CA(25款VRV-N液晶彩屏)",
        "modelBase": "FJEKP32CA",
        "pipe": "3管",
        "retail": 6240,
        "price": 5060,
        "cpriceRaw": 5060.4,
        "group": "高耐久厨房用嵌入式（普通型）"
      },
      {
        "kw": 3.6,
        "model": "FJEKP36CB",
        "modelBase": "FJEKP36CB",
        "pipe": "3管",
        "retail": 7590,
        "price": 6140,
        "cpriceRaw": 6150.1,
        "group": "大容量厨房专用室内机标准型"
      },
      {
        "kw": 4,
        "model": "FJEKP40CB",
        "modelBase": "FJEKP40CB",
        "pipe": "3管",
        "retail": 8240,
        "price": 6660,
        "cpriceRaw": 6670.2,
        "group": "大容量厨房专用室内机标准型"
      },
      {
        "kw": 4.5,
        "model": "FJEKP45CB",
        "modelBase": "FJEKP45CB",
        "pipe": "3管",
        "retail": 8870,
        "price": 7190,
        "cpriceRaw": 7190.2,
        "group": "大容量厨房专用室内机标准型"
      },
      {
        "kw": 2.2,
        "model": "FJEKP22BAL(家V-N线控)",
        "modelBase": "FJEKP22BAL",
        "pipe": "3管",
        "retail": 6640,
        "price": 5370,
        "cpriceRaw": 5380.7,
        "group": "高耐久厨房用嵌入式（带灯型）"
      },
      {
        "kw": 3.2,
        "model": "FJEKP32BAL(家V-N线控)",
        "modelBase": "FJEKP32BAL",
        "pipe": "3管",
        "retail": 6860,
        "price": 5550,
        "cpriceRaw": 5550.1,
        "group": "高耐久厨房用嵌入式（带灯型）"
      },
      {
        "kw": 2.2,
        "model": "FJEKSP22CA(25款VRV-N液晶彩屏)",
        "modelBase": "FJEKSP22CA",
        "pipe": "3管",
        "retail": 6960,
        "price": 5630,
        "cpriceRaw": 5640.2,
        "group": "高耐久厨房（黑奢）"
      },
      {
        "kw": 3.2,
        "model": "FJEKSP32CA(25款VRV-N液晶彩屏)",
        "modelBase": "FJEKSP32CA",
        "pipe": "3管",
        "retail": 7170,
        "price": 5800,
        "cpriceRaw": 5800.5,
        "group": "高耐久厨房（黑奢）"
      },
      {
        "kw": 3.6,
        "model": "FJEKSP36CB",
        "modelBase": "FJEKSP36CB",
        "pipe": "3管",
        "retail": 8520,
        "price": 6890,
        "cpriceRaw": 6900.3,
        "group": "大容量厨房专用室内机黑奢型"
      },
      {
        "kw": 4,
        "model": "FJEKSP40CB",
        "modelBase": "FJEKSP40CB",
        "pipe": "3管",
        "retail": 9160,
        "price": 7410,
        "cpriceRaw": 7420.3,
        "group": "大容量厨房专用室内机黑奢型"
      },
      {
        "kw": 4.5,
        "model": "FJEKSP45CB",
        "modelBase": "FJEKSP45CB",
        "pipe": "3管",
        "retail": 9810,
        "price": 7930,
        "cpriceRaw": 7940.4,
        "group": "大容量厨房专用室内机黑奢型"
      },
      {
        "kw": 2.2,
        "model": "FJEBP22CA(VRV-N线控)",
        "modelBase": "FJEBP22CA",
        "pipe": "3管",
        "retail": 6460,
        "price": 5230,
        "cpriceRaw": 5240.8,
        "group": "卫浴用嵌入式"
      },
      {
        "kw": 2.2,
        "model": "FJEBP22BAL(家V-N线控)",
        "modelBase": "FJEBP22BAL",
        "pipe": "3管",
        "retail": 7080,
        "price": 5720,
        "cpriceRaw": 5730.5,
        "group": "卫浴用嵌入式（带灯型）"
      },
      {
        "kw": 2.2,
        "model": "FJECP22CA(VRV-N86线控)",
        "modelBase": "FJECP22CA",
        "pipe": "3管",
        "retail": 6460,
        "price": 5230,
        "cpriceRaw": 5240.8,
        "group": "衣帽间嵌入式"
      },
      {
        "kw": 2.2,
        "model": "FJECP22BAL(家V-N线控)",
        "modelBase": "FJECP22BAL",
        "pipe": "3管",
        "retail": 7080,
        "price": 5720,
        "cpriceRaw": 5730.5,
        "group": "衣帽间嵌入式（带灯型）"
      },
      {
        "kw": 2.2,
        "model": "FJECSP22CA(VRV-N86线控)",
        "modelBase": "FJECSP22CA",
        "pipe": "2管",
        "retail": 7380,
        "price": 5970,
        "cpriceRaw": 5970.8,
        "group": "衣帽间嵌入式（黑奢）"
      },
      {
        "kw": 1.8,
        "model": "FJDSP18EA",
        "modelBase": "FJDSP18EA",
        "pipe": "2管",
        "retail": 7540,
        "price": 6110,
        "cpriceRaw": 6110.6,
        "group": "Air Mirror 3D气流风管式黑奢(无泵)(不含软接管)"
      },
      {
        "kw": 2.2,
        "model": "FJDSP22EA",
        "modelBase": "FJDSP22EA",
        "pipe": "2管",
        "retail": 7610,
        "price": 6150,
        "cpriceRaw": 6160.3,
        "group": "Air Mirror 3D气流风管式黑奢(无泵)(不含软接管)"
      },
      {
        "kw": 2.5,
        "model": "FJDSP25EA",
        "modelBase": "FJDSP25EA",
        "pipe": "2管",
        "retail": 7680,
        "price": 6220,
        "cpriceRaw": 6220.1,
        "group": "Air Mirror 3D气流风管式黑奢(无泵)(不含软接管)"
      },
      {
        "kw": 2.8,
        "model": "FJDSP28EA",
        "modelBase": "FJDSP28EA",
        "pipe": "2管",
        "retail": 7770,
        "price": 6290,
        "cpriceRaw": 6290.1,
        "group": "Air Mirror 3D气流风管式黑奢(无泵)(不含软接管)"
      },
      {
        "kw": 3.2,
        "model": "FJDSP32EA",
        "modelBase": "FJDSP32EA",
        "pipe": "2管",
        "retail": 7830,
        "price": 6350,
        "cpriceRaw": 6340.8,
        "group": "Air Mirror 3D气流风管式黑奢(无泵)(不含软接管)"
      },
      {
        "kw": 3.6,
        "model": "FJDSP36EA",
        "modelBase": "FJDSP36EA",
        "pipe": "2管",
        "retail": 7900,
        "price": 6390,
        "cpriceRaw": 6400.5,
        "group": "Air Mirror 3D气流风管式黑奢(无泵)(不含软接管)"
      },
      {
        "kw": 4,
        "model": "FJDSP40EA",
        "modelBase": "FJDSP40EA",
        "pipe": "2管",
        "retail": 7990,
        "price": 6460,
        "cpriceRaw": 6470.5,
        "group": "Air Mirror 3D气流风管式黑奢(无泵)(不含软接管)"
      },
      {
        "kw": 4.5,
        "model": "FJDSP45EA",
        "modelBase": "FJDSP45EA",
        "pipe": "2管",
        "retail": 8070,
        "price": 6540,
        "cpriceRaw": 6540.4,
        "group": "Air Mirror 3D气流风管式黑奢(无泵)(不含软接管)"
      },
      {
        "kw": 5,
        "model": "FJDSP50EA",
        "modelBase": "FJDSP50EA",
        "pipe": "2管",
        "retail": 8180,
        "price": 6620,
        "cpriceRaw": 6630.6,
        "group": "Air Mirror 3D气流风管式黑奢(无泵)(不含软接管)"
      },
      {
        "kw": 5.6,
        "model": "FJDSP56EA",
        "modelBase": "FJDSP56EA",
        "pipe": "2管",
        "retail": 8340,
        "price": 6750,
        "cpriceRaw": 6750.3,
        "group": "Air Mirror 3D气流风管式黑奢(无泵)(不含软接管)"
      },
      {
        "kw": 6.3,
        "model": "FJDSP63EA",
        "modelBase": "FJDSP63EA",
        "pipe": "2管",
        "retail": 8450,
        "price": 6850,
        "cpriceRaw": 6850.6,
        "group": "Air Mirror 3D气流风管式黑奢(无泵)(不含软接管)"
      },
      {
        "kw": 7.1,
        "model": "FJDSP71EA",
        "modelBase": "FJDSP71EA",
        "pipe": "2管",
        "retail": 8610,
        "price": 6970,
        "cpriceRaw": 6970.3,
        "group": "Air Mirror 3D气流风管式黑奢(无泵)(不含软接管)"
      },
      {
        "kw": 2.2,
        "model": "FQSP22DAN(线控)",
        "modelBase": "FQSP22DAN",
        "pipe": "2管",
        "retail": 5920,
        "price": 4780,
        "cpriceRaw": 4790.8,
        "group": "中静压风管式"
      },
      {
        "kw": 2.8,
        "model": "FQSP28DAN(线控)",
        "modelBase": "FQSP28DAN",
        "pipe": "2管",
        "retail": 6090,
        "price": 4930,
        "cpriceRaw": 4930.7,
        "group": "中静压风管式"
      },
      {
        "kw": 3.6,
        "model": "FQSP36DAN(线控)",
        "modelBase": "FQSP36DAN",
        "pipe": "2管",
        "retail": 6260,
        "price": 5070,
        "cpriceRaw": 5070.6,
        "group": "中静压风管式"
      },
      {
        "kw": 4.5,
        "model": "FQSP45DAN(线控)",
        "modelBase": "FQSP45DAN",
        "pipe": "2管",
        "retail": 6460,
        "price": 5230,
        "cpriceRaw": 5240.8,
        "group": "中静压风管式"
      },
      {
        "kw": 5.6,
        "model": "FQSP56DAN(线控)",
        "modelBase": "FQSP56DAN",
        "pipe": "2管",
        "retail": 6630,
        "price": 5370,
        "cpriceRaw": 5370.6,
        "group": "中静压风管式"
      },
      {
        "kw": 7.1,
        "model": "FQSP71DAN(线控)",
        "modelBase": "FQSP71DAN",
        "pipe": "2管",
        "retail": 6810,
        "price": 5510,
        "cpriceRaw": 5520.6,
        "group": "中静压风管式"
      },
      {
        "kw": 8,
        "model": "FQSP80DAN(线控)",
        "modelBase": "FQSP80DAN",
        "pipe": "2管",
        "retail": 7170,
        "price": 5800,
        "cpriceRaw": 5800.5,
        "group": "中静压风管式"
      },
      {
        "kw": 9,
        "model": "FQSP90DAN(线控)",
        "modelBase": "FQSP90DAN",
        "pipe": "2管",
        "retail": 7350,
        "price": 5950,
        "cpriceRaw": 5950.5,
        "group": "中静压风管式"
      },
      {
        "kw": 10,
        "model": "FQSP100DAN(线控)",
        "modelBase": "FQSP100DAN",
        "pipe": "2管",
        "retail": 7520,
        "price": 6090,
        "cpriceRaw": 6090.4,
        "group": "中静压风管式"
      },
      {
        "kw": 11.2,
        "model": "FQSP112DAN(线控)",
        "modelBase": "FQSP112DAN",
        "pipe": "2管",
        "retail": 7710,
        "price": 6240,
        "cpriceRaw": 6240.4,
        "group": "中静压风管式"
      },
      {
        "kw": 12.5,
        "model": "FQSP125DAN(线控)",
        "modelBase": "FQSP125DAN",
        "pipe": "2管",
        "retail": 8050,
        "price": 6520,
        "cpriceRaw": 6520.2,
        "group": "中静压风管式"
      },
      {
        "kw": 14,
        "model": "FQSP140DAN(线控)",
        "modelBase": "FQSP140DAN",
        "pipe": "2管",
        "retail": 8240,
        "price": 6670,
        "cpriceRaw": 6680.3,
        "group": "中静压风管式"
      },
      {
        "kw": 15,
        "model": "FQSP150DAN(线控)",
        "modelBase": "FQSP150DAN",
        "pipe": "2管",
        "retail": 8430,
        "price": 6820,
        "cpriceRaw": 6830.3,
        "group": "中静压风管式"
      },
      {
        "kw": 16,
        "model": "FQSP160DAN(线控)",
        "modelBase": "FQSP160DAN",
        "pipe": "2管",
        "retail": 8590,
        "price": 6960,
        "cpriceRaw": 6960.1,
        "group": "中静压风管式"
      },
      {
        "kw": 2.2,
        "model": "FJFSP22BA",
        "modelBase": "FJFSP22BA",
        "pipe": "2管",
        "retail": 8550,
        "price": 6930,
        "cpriceRaw": 6930.7,
        "group": "智能感知环绕气流嵌入"
      },
      {
        "kw": 2.8,
        "model": "FJFSP28BA",
        "modelBase": "FJFSP28BA",
        "pipe": "2管",
        "retail": 8700,
        "price": 7040,
        "cpriceRaw": 7050.3,
        "group": "智能感知环绕气流嵌入"
      },
      {
        "kw": 3.6,
        "model": "FJFSP36BA",
        "modelBase": "FJFSP36BA",
        "pipe": "2管",
        "retail": 8860,
        "price": 7170,
        "cpriceRaw": 7170,
        "group": "智能感知环绕气流嵌入"
      },
      {
        "kw": 4.5,
        "model": "FJFSP45BA",
        "modelBase": "FJFSP45BA",
        "pipe": "2管",
        "retail": 8990,
        "price": 7280,
        "cpriceRaw": 7280.5,
        "group": "智能感知环绕气流嵌入"
      },
      {
        "kw": 5.6,
        "model": "FJFSP56BA",
        "modelBase": "FJFSP56BA",
        "pipe": "2管",
        "retail": 9370,
        "price": 7590,
        "cpriceRaw": 7590.6,
        "group": "智能感知环绕气流嵌入"
      },
      {
        "kw": 7.1,
        "model": "FJFSP71BA式",
        "modelBase": "FJFSP71BA式",
        "pipe": "2管",
        "retail": 9660,
        "price": 7820,
        "cpriceRaw": 7820.8,
        "group": "智能感知环绕气流嵌入"
      },
      {
        "kw": 8,
        "model": "FJFSP80BA",
        "modelBase": "FJFSP80BA",
        "pipe": "2管",
        "retail": 10380,
        "price": 8410,
        "cpriceRaw": 8410.7,
        "group": "智能感知环绕气流嵌入"
      },
      {
        "kw": 9,
        "model": "FJFSP90BA",
        "modelBase": "FJFSP90BA",
        "pipe": "2管",
        "retail": 10680,
        "price": 8650,
        "cpriceRaw": 8650,
        "group": "智能感知环绕气流嵌入"
      },
      {
        "kw": 10,
        "model": "FJFSP100BA",
        "modelBase": "FJFSP100BA",
        "pipe": "2管",
        "retail": 11110,
        "price": 8990,
        "cpriceRaw": 9000.7,
        "group": "智能感知环绕气流嵌入"
      },
      {
        "kw": 11.2,
        "model": "FJFSP112BA",
        "modelBase": "FJFSP112BA",
        "pipe": "2管",
        "retail": 11330,
        "price": 9180,
        "cpriceRaw": 9180.1,
        "group": "智能感知环绕气流嵌入"
      },
      {
        "kw": 12.5,
        "model": "FJFSP125BA",
        "modelBase": "FJFSP125BA",
        "pipe": "2管",
        "retail": 11760,
        "price": 9520,
        "cpriceRaw": 9520.8,
        "group": "智能感知环绕气流嵌入"
      },
      {
        "kw": 14,
        "model": "FJFSP140BA",
        "modelBase": "FJFSP140BA",
        "pipe": "2管",
        "retail": 11920,
        "price": 9650,
        "cpriceRaw": 9660.6,
        "group": "智能感知环绕气流嵌入"
      },
      {
        "kw": 1.8,
        "model": "FQDP18EAN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP18EAN-1C",
        "pipe": "2管",
        "retail": 6870,
        "price": 5560,
        "cpriceRaw": 5560.2,
        "group": "除甲醛室内机"
      },
      {
        "kw": 2.2,
        "model": "FQDP22EAN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP22EAN-1C",
        "pipe": "2管",
        "retail": 6930,
        "price": 5610,
        "cpriceRaw": 5610.9,
        "group": "除甲醛室内机"
      },
      {
        "kw": 2.5,
        "model": "FQDP25EAN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP25EAN-1C",
        "pipe": "2管",
        "retail": 7000,
        "price": 5670,
        "cpriceRaw": 5670.7,
        "group": "除甲醛室内机"
      },
      {
        "kw": 2.8,
        "model": "FQDP28EAN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP28EAN-1C",
        "pipe": "2管",
        "retail": 7110,
        "price": 5760,
        "cpriceRaw": 5760.9,
        "group": "除甲醛室内机"
      },
      {
        "kw": 3.2,
        "model": "FQDP32EAN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP32EAN-1C",
        "pipe": "2管",
        "retail": 7180,
        "price": 5810,
        "cpriceRaw": 5810.6,
        "group": "除甲醛室内机"
      },
      {
        "kw": 3.6,
        "model": "FQDP36EAN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP36EAN-1C",
        "pipe": "2管",
        "retail": 7240,
        "price": 5860,
        "cpriceRaw": 5860.3,
        "group": "除甲醛室内机"
      },
      {
        "kw": 4,
        "model": "FQDP40EAN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP40EAN-1C",
        "pipe": "2管",
        "retail": 7250,
        "price": 5870,
        "cpriceRaw": 5870.4,
        "group": "除甲醛室内机"
      },
      {
        "kw": 4.5,
        "model": "FQDP45EAN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP45EAN-1C",
        "pipe": "2管",
        "retail": 7330,
        "price": 5930,
        "cpriceRaw": 5940.3,
        "group": "除甲醛室内机"
      },
      {
        "kw": 5,
        "model": "FQDP50EAN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP50EAN-1C",
        "pipe": "2管",
        "retail": 7580,
        "price": 6140,
        "cpriceRaw": 6140,
        "group": "除甲醛室内机"
      },
      {
        "kw": 5.6,
        "model": "FQDP56EAN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP56EAN-1C",
        "pipe": "2管",
        "retail": 7730,
        "price": 6260,
        "cpriceRaw": 6260.7,
        "group": "除甲醛室内机"
      },
      {
        "kw": 6.3,
        "model": "FQDP63EAN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP63EAN-1C",
        "pipe": "2管",
        "retail": 8180,
        "price": 6620,
        "cpriceRaw": 6630.6,
        "group": "除甲醛室内机"
      },
      {
        "kw": 7.1,
        "model": "FQDP71EAN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP71EAN-1C",
        "pipe": "2管",
        "retail": 8260,
        "price": 6690,
        "cpriceRaw": 6690.5,
        "group": "除甲醛室内机"
      },
      {
        "kw": 1.8,
        "model": "FQDP18EAPN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP18EAPN-1C",
        "pipe": "2管",
        "retail": 7210,
        "price": 5830,
        "cpriceRaw": 5840,
        "group": "除甲醛室内机"
      },
      {
        "kw": 2.2,
        "model": "FQDP22EAPN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP22EAPN-1C",
        "pipe": "2管",
        "retail": 7270,
        "price": 5880,
        "cpriceRaw": 5890.6,
        "group": "除甲醛室内机"
      },
      {
        "kw": 2.5,
        "model": "FQDP25EAPN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP25EAPN-1C",
        "pipe": "2管",
        "retail": 7350,
        "price": 5950,
        "cpriceRaw": 5950.5,
        "group": "除甲醛室内机"
      },
      {
        "kw": 2.8,
        "model": "FQDP28EAPN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP28EAPN-1C",
        "pipe": "2管",
        "retail": 7440,
        "price": 6030,
        "cpriceRaw": 6030.5,
        "group": "除甲醛室内机"
      },
      {
        "kw": 3.2,
        "model": "FQDP32EAPN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP32EAPN-1C",
        "pipe": "2管",
        "retail": 7500,
        "price": 6070,
        "cpriceRaw": 6080.2,
        "group": "除甲醛室内机"
      },
      {
        "kw": 3.6,
        "model": "FQDP36EAPN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP36EAPN-1C",
        "pipe": "2管",
        "retail": 7570,
        "price": 6130,
        "cpriceRaw": 6130.9,
        "group": "除甲醛室内机"
      },
      {
        "kw": 4,
        "model": "FQDP40EAPN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP40EAPN-1C",
        "pipe": "2管",
        "retail": 7600,
        "price": 6140,
        "cpriceRaw": 6150.2,
        "group": "除甲醛室内机"
      },
      {
        "kw": 4.5,
        "model": "FQDP45EAPN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP45EAPN-1C",
        "pipe": "2管",
        "retail": 7680,
        "price": 6220,
        "cpriceRaw": 6220.1,
        "group": "除甲醛室内机"
      },
      {
        "kw": 5,
        "model": "FQDP50EAPN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP50EAPN-1C",
        "pipe": "2管",
        "retail": 7900,
        "price": 6390,
        "cpriceRaw": 6400.5,
        "group": "除甲醛室内机"
      },
      {
        "kw": 5.6,
        "model": "FQDP56EAPN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP56EAPN-1C",
        "pipe": "2管",
        "retail": 8070,
        "price": 6540,
        "cpriceRaw": 6540.4,
        "group": "除甲醛室内机"
      },
      {
        "kw": 6.3,
        "model": "FQDP63EAPN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP63EAPN-1C",
        "pipe": "2管",
        "retail": 8520,
        "price": 6890,
        "cpriceRaw": 6900.3,
        "group": "除甲醛室内机"
      },
      {
        "kw": 7.1,
        "model": "FQDP71EAPN-1C(N+系列除甲醛室内机黑色液晶彩屏)",
        "modelBase": "FQDP71EAPN-1C",
        "pipe": "2管",
        "retail": 8590,
        "price": 6960,
        "cpriceRaw": 6960.1,
        "group": "除甲醛室内机"
      },
      {
        "kw": 1.8,
        "model": "FQDP18EAN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP18EAN-2C",
        "pipe": "2管",
        "retail": 6500,
        "price": 5260,
        "cpriceRaw": 5270.2,
        "group": "除过敏原室内机"
      },
      {
        "kw": 2.2,
        "model": "FQDP22EAN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP22EAN-2C",
        "pipe": "2管",
        "retail": 6560,
        "price": 5310,
        "cpriceRaw": 5320.9,
        "group": "除过敏原室内机"
      },
      {
        "kw": 2.5,
        "model": "FQDP25EAN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP25EAN-2C",
        "pipe": "2管",
        "retail": 6640,
        "price": 5370,
        "cpriceRaw": 5380.7,
        "group": "除过敏原室内机"
      },
      {
        "kw": 2.8,
        "model": "FQDP28EAN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP28EAN-2C",
        "pipe": "2管",
        "retail": 6750,
        "price": 5460,
        "cpriceRaw": 5460.9,
        "group": "除过敏原室内机"
      },
      {
        "kw": 3.2,
        "model": "FQDP32EAN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP32EAN-2C",
        "pipe": "2管",
        "retail": 6810,
        "price": 5510,
        "cpriceRaw": 5520.6,
        "group": "除过敏原室内机"
      },
      {
        "kw": 3.6,
        "model": "FQDP36EAN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP36EAN-2C",
        "pipe": "2管",
        "retail": 6870,
        "price": 5560,
        "cpriceRaw": 5570.3,
        "group": "除过敏原室内机"
      },
      {
        "kw": 4,
        "model": "FQDP40EAN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP40EAN-2C",
        "pipe": "2管",
        "retail": 6880,
        "price": 5570,
        "cpriceRaw": 5580.4,
        "group": "除过敏原室内机"
      },
      {
        "kw": 4.5,
        "model": "FQDP45EAN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP45EAN-2C",
        "pipe": "2管",
        "retail": 6960,
        "price": 5630,
        "cpriceRaw": 5640.2,
        "group": "除过敏原室内机"
      },
      {
        "kw": 5,
        "model": "FQDP50EAN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP50EAN-2C",
        "pipe": "2管",
        "retail": 7190,
        "price": 5820,
        "cpriceRaw": 5820.7,
        "group": "除过敏原室内机"
      },
      {
        "kw": 5.6,
        "model": "FQDP56EAN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP56EAN-2C",
        "pipe": "2管",
        "retail": 7340,
        "price": 5940,
        "cpriceRaw": 5950.4,
        "group": "除过敏原室内机"
      },
      {
        "kw": 6.3,
        "model": "FQDP63EAN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP63EAN-2C",
        "pipe": "2管",
        "retail": 7630,
        "price": 6180,
        "cpriceRaw": 6180.6,
        "group": "除过敏原室内机"
      },
      {
        "kw": 7.1,
        "model": "FQDP71EAN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP71EAN-2C",
        "pipe": "2管",
        "retail": 7710,
        "price": 6240,
        "cpriceRaw": 6250.5,
        "group": "除过敏原室内机"
      },
      {
        "kw": 1.8,
        "model": "FQDP18EAPN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP18EAPN-2C",
        "pipe": "2管",
        "retail": 6850,
        "price": 5540,
        "cpriceRaw": 5550,
        "group": "除过敏原室内机"
      },
      {
        "kw": 2.2,
        "model": "FQDP22EAPN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP22EAPN-2C",
        "pipe": "2管",
        "retail": 6890,
        "price": 5580,
        "cpriceRaw": 5580.5,
        "group": "除过敏原室内机"
      },
      {
        "kw": 2.5,
        "model": "FQDP25EAPN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP25EAPN-2C",
        "pipe": "2管",
        "retail": 6980,
        "price": 5650,
        "cpriceRaw": 5660.5,
        "group": "除过敏原室内机"
      },
      {
        "kw": 2.8,
        "model": "FQDP28EAPN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP28EAPN-2C",
        "pipe": "2管",
        "retail": 7080,
        "price": 5720,
        "cpriceRaw": 5730.5,
        "group": "除过敏原室内机"
      },
      {
        "kw": 3.2,
        "model": "FQDP32EAPN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP32EAPN-2C",
        "pipe": "2管",
        "retail": 7140,
        "price": 5780,
        "cpriceRaw": 5780.2,
        "group": "除过敏原室内机"
      },
      {
        "kw": 3.6,
        "model": "FQDP36EAPN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP36EAPN-2C",
        "pipe": "2管",
        "retail": 7200,
        "price": 5830,
        "cpriceRaw": 5830.9,
        "group": "除过敏原室内机"
      },
      {
        "kw": 4,
        "model": "FQDP40EAPN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP40EAPN-2C",
        "pipe": "2管",
        "retail": 7230,
        "price": 5850,
        "cpriceRaw": 5860.2,
        "group": "除过敏原室内机"
      },
      {
        "kw": 4.5,
        "model": "FQDP45EAPN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP45EAPN-2C",
        "pipe": "2管",
        "retail": 7300,
        "price": 5920,
        "cpriceRaw": 5920,
        "group": "除过敏原室内机"
      },
      {
        "kw": 5,
        "model": "FQDP50EAPN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP50EAPN-2C",
        "pipe": "2管",
        "retail": 7500,
        "price": 6070,
        "cpriceRaw": 6080.2,
        "group": "除过敏原室内机"
      },
      {
        "kw": 5.6,
        "model": "FQDP56EAPN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP56EAPN-2C",
        "pipe": "2管",
        "retail": 7680,
        "price": 6220,
        "cpriceRaw": 6220.1,
        "group": "除过敏原室内机"
      },
      {
        "kw": 6.3,
        "model": "FQDP63EAPN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP63EAPN-2C",
        "pipe": "2管",
        "retail": 7970,
        "price": 6450,
        "cpriceRaw": 6460.3,
        "group": "除过敏原室内机"
      },
      {
        "kw": 7.1,
        "model": "FQDP71EAPN-2C(N+系列除过敏原室内机黑色液晶彩屏)",
        "modelBase": "FQDP71EAPN-2C",
        "pipe": "2管",
        "retail": 8040,
        "price": 6510,
        "cpriceRaw": 6520.1,
        "group": "除过敏原室内机"
      },
      {
        "kw": 1.8,
        "model": "FQDP18EAN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP18EAN-3C",
        "pipe": "2管",
        "retail": 6450,
        "price": 5210,
        "cpriceRaw": 5220.6,
        "group": "病菌净化室内机"
      },
      {
        "kw": 2.2,
        "model": "FQDP22EAN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP22EAN-3C",
        "pipe": "2管",
        "retail": 6510,
        "price": 5270,
        "cpriceRaw": 5270.3,
        "group": "病菌净化室内机"
      },
      {
        "kw": 2.5,
        "model": "FQDP25EAN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP25EAN-3C",
        "pipe": "2管",
        "retail": 6590,
        "price": 5330,
        "cpriceRaw": 5340.2,
        "group": "病菌净化室内机"
      },
      {
        "kw": 2.8,
        "model": "FQDP28EAN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP28EAN-3C",
        "pipe": "2管",
        "retail": 6690,
        "price": 5410,
        "cpriceRaw": 5420.3,
        "group": "病菌净化室内机"
      },
      {
        "kw": 3.2,
        "model": "FQDP32EAN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP32EAN-3C",
        "pipe": "2管",
        "retail": 6760,
        "price": 5470,
        "cpriceRaw": 5470,
        "group": "病菌净化室内机"
      },
      {
        "kw": 3.6,
        "model": "FQDP36EAN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP36EAN-3C",
        "pipe": "2管",
        "retail": 6820,
        "price": 5520,
        "cpriceRaw": 5520.7,
        "group": "病菌净化室内机"
      },
      {
        "kw": 4,
        "model": "FQDP40EAN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP40EAN-3C",
        "pipe": "2管",
        "retail": 6830,
        "price": 5520,
        "cpriceRaw": 5530.8,
        "group": "病菌净化室内机"
      },
      {
        "kw": 4.5,
        "model": "FQDP45EAN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP45EAN-3C",
        "pipe": "2管",
        "retail": 6910,
        "price": 5600,
        "cpriceRaw": 5600.7,
        "group": "病菌净化室内机"
      },
      {
        "kw": 5,
        "model": "FQDP50EAN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP50EAN-3C",
        "pipe": "2管",
        "retail": 7140,
        "price": 5780,
        "cpriceRaw": 5780.2,
        "group": "病菌净化室内机"
      },
      {
        "kw": 5.6,
        "model": "FQDP56EAN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP56EAN-3C",
        "pipe": "2管",
        "retail": 7290,
        "price": 5910,
        "cpriceRaw": 5910.9,
        "group": "病菌净化室内机"
      },
      {
        "kw": 6.3,
        "model": "FQDP63EAN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP63EAN-3C",
        "pipe": "2管",
        "retail": 7590,
        "price": 6140,
        "cpriceRaw": 6150.1,
        "group": "病菌净化室内机"
      },
      {
        "kw": 7.1,
        "model": "FQDP71EAN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP71EAN-3C",
        "pipe": "2管",
        "retail": 7660,
        "price": 6200,
        "cpriceRaw": 6200.9,
        "group": "病菌净化室内机"
      },
      {
        "kw": 1.8,
        "model": "FQDP18EAPN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP18EAPN-3C",
        "pipe": "2管",
        "retail": 6790,
        "price": 5500,
        "cpriceRaw": 5500.4,
        "group": "病菌净化室内机"
      },
      {
        "kw": 2.2,
        "model": "FQDP22EAPN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP22EAPN-3C",
        "pipe": "2管",
        "retail": 6850,
        "price": 5540,
        "cpriceRaw": 5550,
        "group": "病菌净化室内机"
      },
      {
        "kw": 2.5,
        "model": "FQDP25EAPN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP25EAPN-3C",
        "pipe": "2管",
        "retail": 6940,
        "price": 5610,
        "cpriceRaw": 5620,
        "group": "病菌净化室内机"
      },
      {
        "kw": 2.8,
        "model": "FQDP28EAPN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP28EAPN-3C",
        "pipe": "2管",
        "retail": 7030,
        "price": 5690,
        "cpriceRaw": 5690,
        "group": "病菌净化室内机"
      },
      {
        "kw": 3.2,
        "model": "FQDP32EAPN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP32EAPN-3C",
        "pipe": "2管",
        "retail": 7090,
        "price": 5740,
        "cpriceRaw": 5750.7,
        "group": "病菌净化室内机"
      },
      {
        "kw": 3.6,
        "model": "FQDP36EAPN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP36EAPN-3C",
        "pipe": "2管",
        "retail": 7160,
        "price": 5800,
        "cpriceRaw": 5800.4,
        "group": "病菌净化室内机"
      },
      {
        "kw": 4,
        "model": "FQDP40EAPN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP40EAPN-3C",
        "pipe": "2管",
        "retail": 7180,
        "price": 5810,
        "cpriceRaw": 5810.6,
        "group": "病菌净化室内机"
      },
      {
        "kw": 4.5,
        "model": "FQDP45EAPN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP45EAPN-3C",
        "pipe": "2管",
        "retail": 7260,
        "price": 5880,
        "cpriceRaw": 5880.5,
        "group": "病菌净化室内机"
      },
      {
        "kw": 5,
        "model": "FQDP50EAPN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP50EAPN-3C",
        "pipe": "2管",
        "retail": 7460,
        "price": 6030,
        "cpriceRaw": 6040.7,
        "group": "病菌净化室内机"
      },
      {
        "kw": 5.6,
        "model": "FQDP56EAPN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP56EAPN-3C",
        "pipe": "2管",
        "retail": 7630,
        "price": 6180,
        "cpriceRaw": 6180.6,
        "group": "病菌净化室内机"
      },
      {
        "kw": 6.3,
        "model": "FQDP63EAPN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP63EAPN-3C",
        "pipe": "2管",
        "retail": 7920,
        "price": 6410,
        "cpriceRaw": 6410.7,
        "group": "病菌净化室内机"
      },
      {
        "kw": 7.1,
        "model": "FQDP71EAPN-3C(N+系列病菌净化室内机黑色液晶彩屏)",
        "modelBase": "FQDP71EAPN-3C",
        "pipe": "2管",
        "retail": 8000,
        "price": 6470,
        "cpriceRaw": 6480.6,
        "group": "病菌净化室内机"
      }
    ],
    "ANOMALIES": [
      {
        "model": "FJFSP71BA式",
        "kind": "model-typo",
        "issue": "型号末尾多一个「式」字，按同组规律应为 FJFSP71BA（已按原文录入，未修改）"
      },
      {
        "model": "FQRP18EAPN(VRV-N线控)",
        "kind": "group-mislabel",
        "issue": "原表挂在「DC自适应超薄风管机大容量型(有泵型)」下，但型号属超薄风管式温湿平衡型、且为3管（同组107-110为2管），疑组名错标"
      },
      {
        "model": "FQRP22EAPN(VRV-N线控)",
        "kind": "group-mislabel",
        "issue": "同上，疑应归「超薄风管式温湿平衡型(有泵)」（该组正好缺18/22两档）"
      },
      {
        "model": "FJDP18BAS(VRV-N线控)",
        "kind": "group-mislabel",
        "issue": "原表挂在「自由静压风管式(有泵)」下，但型号属双重净菌超薄风管式，疑组名错标"
      },
      {
        "model": "FJDP22BAS(VRV-N线控)",
        "kind": "group-mislabel",
        "issue": "同上，疑应归「双重净菌超薄风管式标准型(有泵)」（该组正好从25档开始，缺18/22）"
      },
      {
        "model": "FJECSP22CA(VRV-N86线控)",
        "kind": "pipe-questionable",
        "issue": "管型标为2管，但同组卫浴/衣帽间其余4个型号均为3管，疑错填"
      }
    ]
  };
});
