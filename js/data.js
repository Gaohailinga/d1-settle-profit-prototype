/* 构造数据，用于验证计算口径与页面承载能力 */
window.D1 = {
  detail: [
    { date: '2026-11-28', mch: 'M8861001', name: '杭州味知香餐饮管理有限公司', org: 'ORG88001', orgName: '上海云收信息科技有限公司', project: '连锁餐饮', ptype: 'D1结算-笔笔收', code: 'D1_SETTLE_BY_TRANSACTION', ttype: '结算', count: 128, amount: 86400, fee: 86.40, cost: 43.20, profit: 43.20, zeroed: false, mRate: 0.10, cRate: 0.05, cFixed: 0, cFloor: 0, cCap: 0, orig: '' },
    { date: '2026-11-28', mch: 'M8861002', name: '杭州云栖便利店有限公司', org: 'ORG88001', orgName: '上海云收信息科技有限公司', project: '零售便利', ptype: 'D1结算-笔笔收', code: 'D1_SETTLE_BY_TRANSACTION', ttype: '结算', count: 96, amount: 52300, fee: 52.30, cost: 31.38, profit: 20.92, zeroed: false, mRate: 0.10, cRate: 0.06, cFixed: 0, cFloor: 0, cCap: 0, orig: '' },
    { date: '2026-11-28', mch: 'M8861003', name: '宁波港湾物流有限公司', org: 'ORG88002', orgName: '杭州星链数字科技有限公司', project: '物流运输', ptype: 'D1结算-节假日收', code: 'D1_SETTLE_HOLIDAY', ttype: '结算', count: 41, amount: 23800, fee: 23.80, cost: 11.90, profit: 11.90, zeroed: false, mRate: 0.10, cRate: 0.05, cFixed: 0, cFloor: 0, cCap: 0, orig: '' },
    { date: '2026-11-29', mch: 'M8861004', name: '苏州新干线商贸有限公司', org: 'ORG88002', orgName: '杭州星链数字科技有限公司', project: '批发贸易', ptype: 'D1结算-节假日收', code: 'D1_SETTLE_HOLIDAY', ttype: '结算', count: 73, amount: 41600, fee: 41.60, cost: 20.80, profit: 20.80, zeroed: false, mRate: 0.10, cRate: 0.05, cFixed: 0, cFloor: 0, cCap: 0, orig: '' },
    { date: '2026-11-29', mch: 'M8861001', name: '杭州味知香餐饮管理有限公司', org: 'ORG88001', orgName: '上海云收信息科技有限公司', project: '连锁餐饮', ptype: 'D1结算-笔笔收', code: 'D1_SETTLE_BY_TRANSACTION', ttype: '结算', count: 102, amount: 68900, fee: 68.90, cost: 34.45, profit: 34.45, zeroed: false, mRate: 0.10, cRate: 0.05, cFixed: 0, cFloor: 0, cCap: 0, orig: '' },
    { date: '2026-11-29', mch: 'M8861005', name: '合肥优鲜生活服务有限公司', org: 'ORG88003', orgName: '合肥优鲜数字科技有限公司', project: '生鲜零售', ptype: 'D1结算-笔笔收', code: 'D1_SETTLE_BY_TRANSACTION', ttype: '结算', count: 24, amount: 12400, fee: 12.40, cost: 12.90, profit: -0.50, zeroed: true, mRate: 0.10, cRate: 0.10, cFixed: 0.50, cFloor: 0, cCap: 0, orig: '' },
    { date: '2026-11-29', mch: 'M8861003', name: '宁波港湾物流有限公司', org: 'ORG88002', orgName: '杭州星链数字科技有限公司', project: '物流运输', ptype: 'D1结算-节假日收', code: 'D1_SETTLE_HOLIDAY', ttype: '退票', count: 41, amount: -23800, fee: -23.80, cost: -11.90, profit: -11.90, zeroed: false, mRate: 0.10, cRate: 0.05, cFixed: 0, cFloor: 0, cCap: 0, orig: 'JS2026112800003' },
    { date: '2026-11-30', mch: 'M8861002', name: '杭州云栖便利店有限公司', org: 'ORG88001', orgName: '上海云收信息科技有限公司', project: '零售便利', ptype: 'D1结算-笔笔收', code: 'D1_SETTLE_BY_TRANSACTION', ttype: '结算', count: 64, amount: 34700, fee: 34.70, cost: 20.82, profit: 13.88, zeroed: false, mRate: 0.10, cRate: 0.06, cFixed: 0, cFloor: 0, cCap: 0, orig: '' }
  ],
  day: [
    { date: '2026-11-29', org: 'ORG88001', orgName: '上海云收信息科技有限公司', card: 1286.40, qr: 3542.18, total: 4828.58, bank: 86.20, cash: 12.40, settle: 34.45, value: 18.60, invoice: 4690.52, tax: 289.71, real: 4690.52 },
    { date: '2026-11-29', org: 'ORG88002', orgName: '杭州星链数字科技有限公司', card: 962.30, qr: 2200.10, total: 3162.40, bank: 52.60, cash: 0, settle: 8.90, value: 6.20, invoice: 3040.36, tax: 189.74, real: 3040.36 },
    { date: '2026-11-29', org: 'ORG88003', orgName: '合肥优鲜数字科技有限公司', card: 310.20, qr: 651.95, total: 962.15, bank: 8.40, cash: 0, settle: 0, value: 2.10, invoice: 914.92, tax: 57.73, real: 914.92 }
  ],
  month: [
    { date: '2026-11', org: 'ORG88001', orgName: '上海云收信息科技有限公司', card: 38620.40, qr: 105318.20, total: 143938.60, bank: 2586.20, cash: 372.40, settle: 112.45, value: 558.60, invoice: 138931.93, tax: 8636.32, real: 138931.93 },
    { date: '2026-11', org: 'ORG88002', orgName: '杭州星链数字科技有限公司', card: 26180.60, qr: 71402.80, total: 97583.40, bank: 1742.60, cash: 208.20, settle: 20.80, value: 381.40, invoice: 94081.40, tax: 5855.00, real: 94081.40 },
    { date: '2026-11', org: 'ORG88003', orgName: '合肥优鲜数字科技有限公司', card: 8240.30, qr: 21608.90, total: 29849.20, bank: 486.20, cash: 62.40, settle: 0, value: 96.80, invoice: 28703.65, tax: 1790.95, real: 28703.65 }
  ],
  mail: [
    {
      type: '机构成本缺失', time: '2026-11-29 03:52:18', subject: 'D1结算手续费跑批异常：机构成本缺失 1 家',
      desc: '以下机构未配置 D1结算收费对应收费方式的签约成本，涉及结算流水未生成分润，补配置后可手工补跑。',
      cols: ['机构号', '机构名称', '收费方式', '涉及结算流水', '涉及手续费'],
      rows: [['ORG88004', '杭州云栖数字科技有限公司', '笔笔收', '36 条', '128.40']]
    },
    {
      type: '费率快照缺失', time: '2026-11-29 03:52:20', subject: 'D1结算手续费跑批异常：费率快照缺失 1 条',
      desc: '以下结算流水未记录机构百分比费率快照，无法核算机构成本，未生成分润。',
      cols: ['结算流水号', '商户号', '商户名称', '结算金额', '缺失字段'],
      rows: [['JS2026112900188', 'M8861007', '温州瓯海百货有限公司', '18,600.00', '机构百分比费率']]
    },
    {
      type: '退票未找到原结算', time: '2026-11-29 03:52:22', subject: 'D1结算手续费跑批异常：退票未找到原结算 1 条',
      desc: '以下退票流水在分润明细中找不到原结算分润记录，未生成冲回分润，需人工核实后走调整项。',
      cols: ['退票流水号', '原结算流水号', '商户号', '结算金额'],
      rows: [['JS2026112900231', 'JS2026112000096', 'M8861009', '6,400.00']]
    },
    {
      type: '计费结果异常', time: '2026-11-29 03:52:25', subject: 'D1结算手续费跑批异常：计费结果异常 1 条',
      desc: '以下结算流水手续费与结算金额之比超过 5%，已正常计算分润，同时在此提示核查计费结果。',
      cols: ['结算流水号', '商户号', '结算金额', '商户手续费', '比例'],
      rows: [['JS2026112900302', 'M8861012', '210.00', '26.40', '12.57%']]
    }
  ]
};
