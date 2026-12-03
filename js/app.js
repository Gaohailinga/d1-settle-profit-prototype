(function () {
  'use strict';

  var D = window.D1;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function money(n) {
    var v = Number(n) || 0;
    return v.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function moneySigned(n) {
    var v = Number(n) || 0;
    return (v > 0 ? '+' : '') + money(v);
  }
  function pct(n) { return (Number(n) || 0).toFixed(2) + '%'; }
  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function toast(msg, type) {
    var wrap = $('#toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'toast-wrap';
      wrap.className = 'toast-wrap';
      document.body.appendChild(wrap);
    }
    var el = document.createElement('div');
    el.className = 'toast' + (type ? ' toast-' + type : '');
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () { el.classList.add('out'); }, 2000);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2500);
  }

  /* ---------- 分润明细 ---------- */
  function profitCell(r) {
    if (r.zeroed) {
      return '<span class="muted">0.00</span><span class="muted">（记零）</span>';
    }
    return '<span class="' + (r.profit < 0 ? 'neg' : 'pos') + '">' + moneySigned(r.profit) + '</span>';
  }

  function renderDetail(rows) {
    var tbody = $('#detail-tbody');
    if (!rows) rows = D.detail;
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="15" class="muted">暂无数据</td></tr>';
    } else {
      tbody.innerHTML = rows.map(function (r, i) {
        var typeTag = r.ttype === '退票'
          ? '<span class="tag tag-red">退票</span>'
          : '<span class="tag tag-blue">结算</span>';
        var ptag = r.code === 'D1_SETTLE_HOLIDAY'
          ? '<span class="tag tag-orange">D1结算-节假日收</span>'
          : '<span class="tag tag-green">D1结算-笔笔收</span>';
        return '<tr>' +
          '<td>' + (i + 1) + '</td>' +
          '<td>' + esc(r.date) + '</td>' +
          '<td>' + esc(r.mch) + '</td>' +
          '<td>' + esc(r.name) + '</td>' +
          '<td>' + esc(r.org) + '</td>' +
          '<td>' + esc(r.orgName) + '</td>' +
          '<td>' + esc(r.project) + '</td>' +
          '<td>' + ptag + '</td>' +
          '<td>' + typeTag + '</td>' +
          '<td>' + r.count + '</td>' +
          '<td class="num">' + money(r.amount) + '</td>' +
          '<td class="num">' + money(r.fee) + '</td>' +
          '<td class="num">' + money(r.cost) + '</td>' +
          '<td class="num">' + profitCell(r) + '</td>' +
          '<td><span class="link" data-comp="' + r._i + '">查看组成</span></td>' +
          '</tr>';
      }).join('');
    }

    var amount = rows.reduce(function (a, r) { return a + r.amount; }, 0);
    var fee = rows.reduce(function (a, r) { return a + r.fee; }, 0);
    var cost = rows.reduce(function (a, r) { return a + r.cost; }, 0);
    var profit = rows.reduce(function (a, r) { return a + (r.zeroed ? 0 : r.profit); }, 0);

    $('#detail-stat-count').textContent = rows.length;
    $('#detail-stat-amount').textContent = money(amount);
    $('#detail-stat-fee').textContent = money(fee);
    $('#detail-stat-cost').textContent = money(cost);
    var pEl = $('#detail-stat-profit');
    pEl.textContent = money(profit);
    pEl.className = 'stat-value ' + (profit < 0 ? 'red' : 'blue');
    $('#detail-page-info').textContent = '共 ' + rows.length + ' 条';
  }

  function filteredDetail() {
    var ds = $('#f-date-start');
    var de = $('#f-date-end');
    var org = $('#f-org');
    var mch = $('#f-mch');
    var pt = $('#f-profit-type');
    var tt = $('#f-trade-type');
    return D.detail.map(function (r, i) {
      var o = {};
      for (var k in r) { if (Object.prototype.hasOwnProperty.call(r, k)) o[k] = r[k]; }
      o._i = i;
      return o;
    }).filter(function (r) {
      if (ds && ds.value && r.date < ds.value) return false;
      if (de && de.value && r.date > de.value) return false;
      if (org && org.value.trim() && r.org.indexOf(org.value.trim()) < 0) return false;
      if (mch && mch.value.trim() && r.mch.indexOf(mch.value.trim()) < 0) return false;
      if (pt && pt.value && r.code !== pt.value) return false;
      if (tt && tt.value && (tt.value === 'REFUND') !== (r.ttype === '退票')) return false;
      return true;
    });
  }

  function exportDetail(rows) {
    if (!rows.length) { toast('没有可导出的数据，请调整筛选条件', 'warn'); return; }
    var head = ['分润日期', '商户号', '商户名称', '机构号', '机构名称', '项目名称', '分润类型', '交易类型', '结算笔数', '结算金额', '商户手续费', '机构成本', '分润金额'];
    var lines = [head.join(',')];
    rows.forEach(function (r) {
      lines.push([
        r.date, r.mch, r.name, r.org, r.orgName, r.project, r.ptype, r.ttype, r.count,
        r.amount.toFixed(2), r.fee.toFixed(2), r.cost.toFixed(2),
        (r.zeroed ? 0 : r.profit).toFixed(2)
      ].join(','));
    });
    try {
      var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'D1结算手续费分润明细.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      toast('已导出 ' + rows.length + ' 条明细', 'ok');
    } catch (e) {
      toast('导出失败，请稍后重试', 'warn');
    }
  }

  /* ---------- 查看组成 ---------- */
  function openComp(idx) {
    var r = D.detail[idx];
    if (!r) return;
    var rows = [
      ['结算流水号', 'JS' + r.date.replace(/-/g, '') + '0000' + (idx + 1)],
      ['分润日期', r.date],
      ['商户号 / 商户名称', r.mch + ' / ' + r.name],
      ['机构号 / 机构名称', r.org + ' / ' + r.orgName],
      ['分润类型', r.ptype],
      ['结算笔数', r.count + ' 笔'],
      ['结算金额', money(r.amount) + ' 元'],
      ['商户费率', pct(r.mRate)],
      ['商户手续费', money(r.fee) + ' 元']
    ];
    if (r.ttype === '退票') {
      rows.push(['原结算流水号', r.orig]);
      rows.push(['冲回方式', '整笔冲回，取原结算分润的相反数']);
    }
    rows.push(['机构百分比费率', pct(r.cRate)]);
    rows.push(['机构固定值费率', money(r.cFixed) + ' 元']);
    rows.push(['机构保底 / 封顶', (r.cFloor ? money(r.cFloor) : '未配置') + ' / ' + (r.cCap ? money(r.cCap) : '未配置')]);
    rows.push(['机构成本', money(r.cost) + ' 元']);
    rows.push(['分润金额', (r.zeroed ? '0.00（原始差额 ' + money(r.profit) + '，已记零）' : moneySigned(r.profit) + ' 元')]);

    var html = rows.map(function (p) {
      return '<div class="modal-row"><div class="modal-key">' + p[0] + '</div><div class="modal-val">' + esc(p[1]) + '</div></div>';
    }).join('');

    var formula = r.ttype === '退票'
      ? '退票分润 = −原结算分润 = ' + moneySigned(r.profit) + ' 元'
      : '机构成本 = ' + money(r.amount) + ' × ' + pct(r.cRate) + (r.cFixed ? ' + ' + money(r.cFixed) : '') + ' = ' + money(r.cost) + ' 元；' +
        '分润 = ' + money(r.fee) + ' − ' + money(r.cost) + ' = ' + moneySigned(r.profit) + ' 元';

    $('#modal-body').innerHTML = html + '<div class="modal-row"><div class="modal-key">计算过程</div><div class="modal-val">' + esc(formula) + '</div></div>';
    $('#modal-mask').classList.add('show');
  }

  /* ---------- 通用导出 ---------- */
  function downloadCsv(head, lines, filename) {
    if (!lines.length) { toast('没有可导出的数据，请调整筛选条件', 'warn'); return; }
    try {
      var blob = new Blob(['\ufeff' + [head.join(',')].concat(lines).join('\r\n')], { type: 'text/csv;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      toast('已导出 ' + lines.length + ' 行数据', 'ok');
    } catch (e) {
      toast('导出失败，请稍后重试', 'warn');
    }
  }

  /* ---------- 日结外表 ---------- */
  function val(id) {
    var el = $('#' + id);
    return el ? String(el.value || '').trim() : '';
  }

  function dayFiltered() {
    var d = val('d-date'), org = val('d-org'), name = val('d-org-name');
    return D.day.filter(function (r) {
      if (d && r.date !== d) return false;
      if (org && r.org.indexOf(org) < 0) return false;
      if (name && r.orgName.indexOf(name) < 0) return false;
      return true;
    });
  }

  function renderDay(rows) {
    if (!rows) rows = dayFiltered();
    var tbody = $('#day-tbody');
    if (!rows.length) {
      tbody.innerHTML = '<tr class="empty-row"><td colspan="15">所选条件下暂无日结数据</td></tr>';
    } else {
      tbody.innerHTML = rows.map(function (r, i) {
        return '<tr>' +
          '<td>' + (i + 1) + '</td>' +
          '<td>' + esc(r.date) + '</td>' +
          '<td>' + esc(r.org) + '</td>' +
          '<td>' + esc(r.orgName) + '</td>' +
          '<td class="num">' + money(r.card) + '</td>' +
          '<td class="num">' + money(r.qr) + '</td>' +
          '<td class="num">' + money(r.total) + '</td>' +
          '<td class="num">' + money(r.bank) + '</td>' +
          '<td class="num">' + money(r.cash) + '</td>' +
          '<td class="num"><span class="pos">' + money(r.settle) + '</span></td>' +
          '<td class="num">' + money(r.value) + '</td>' +
          '<td class="num">' + money(r.invoice) + '</td>' +
          '<td class="num">' + money(r.tax) + '</td>' +
          '<td class="num">' + money(r.real) + '</td>' +
          '<td><span class="link" data-drill="day" data-org="' + esc(r.org) + '" data-date="' + esc(r.date) + '">查看明细</span></td>' +
          '</tr>';
      }).join('');
    }
    var total = rows.reduce(function (a, r) { return a + r.total; }, 0);
    var settle = rows.reduce(function (a, r) { return a + r.settle; }, 0);
    $('#day-stat-count').textContent = rows.length;
    $('#day-stat-total').textContent = money(total);
    var sEl = $('#day-stat-settle');
    sEl.textContent = money(settle);
    sEl.className = 'stat-value ' + (settle < 0 ? 'red' : 'blue');
    $('#day-page-info').textContent = '共 ' + rows.length + ' 条';
  }

  /* ---------- 月结外表 ---------- */
  function monthFiltered() {
    var m = val('m-month'), org = val('m-org'), name = val('m-org-name');
    return D.month.filter(function (r) {
      if (m && r.date !== m) return false;
      if (org && r.org.indexOf(org) < 0) return false;
      if (name && r.orgName.indexOf(name) < 0) return false;
      return true;
    });
  }

  function renderMonth(rows) {
    if (!rows) rows = monthFiltered();
    var tbody = $('#month-tbody');
    if (!rows.length) {
      tbody.innerHTML = '<tr class="empty-row"><td colspan="15">所选条件下暂无月结数据</td></tr>';
    } else {
      tbody.innerHTML = rows.map(function (r, i) {
        return '<tr>' +
          '<td>' + (i + 1) + '</td>' +
          '<td>' + esc(r.date) + '</td>' +
          '<td>' + esc(r.org) + '</td>' +
          '<td>' + esc(r.orgName) + '</td>' +
          '<td class="num">' + money(r.card) + '</td>' +
          '<td class="num">' + money(r.qr) + '</td>' +
          '<td class="num">' + money(r.total) + '</td>' +
          '<td class="num">' + money(r.bank) + '</td>' +
          '<td class="num">' + money(r.cash) + '</td>' +
          '<td class="num"><span class="pos">' + money(r.settle) + '</span></td>' +
          '<td class="num">' + money(r.value) + '</td>' +
          '<td class="num">' + money(r.invoice) + '</td>' +
          '<td class="num">' + money(r.tax) + '</td>' +
          '<td class="num">' + money(r.real) + '</td>' +
          '<td><span class="link" data-drill="month" data-org="' + esc(r.org) + '" data-date="' + esc(r.date) + '">查看明细</span></td>' +
          '</tr>';
      }).join('');
    }
    var total = rows.reduce(function (a, r) { return a + r.total; }, 0);
    var settle = rows.reduce(function (a, r) { return a + r.settle; }, 0);
    var real = rows.reduce(function (a, r) { return a + r.real; }, 0);
    $('#month-stat-count').textContent = rows.length;
    $('#month-stat-total').textContent = money(total);
    var sEl = $('#month-stat-settle');
    sEl.textContent = money(settle);
    sEl.className = 'stat-value ' + (settle < 0 ? 'red' : 'blue');
    $('#month-stat-real').textContent = money(real);
    $('#month-page-info').textContent = '共 ' + rows.length + ' 条';
  }

  /* ---------- 跑批异常邮件 ---------- */
  function mailFiltered() {
    var type = val('ml-type'), org = val('ml-org');
    return D.mail.filter(function (m) {
      if (type && m.type !== type) return false;
      if (org) {
        var hit = m.rows.some(function (row) {
          return row.some(function (c) { return String(c).indexOf(org) >= 0; });
        });
        if (!hit) return false;
      }
      return true;
    });
  }

  function renderMail(rows) {
    if (!rows) rows = mailFiltered();
    var box = $('#mail-list');
    if (!rows.length) {
      box.innerHTML = '<div class="panel"><div class="empty-row" style="padding:36px 0">所选条件下暂无异常邮件</div></div>';
      return;
    }
    box.innerHTML = rows.map(function (m) {
      var thr = m.cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('');
      var trs = m.rows.map(function (row) {
        return '<tr>' + row.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
      }).join('');
      return '<div class="panel">' +
        '<div class="panel-title">' + esc(m.subject) + '</div>' +
        '<div class="mail-row"><div class="mail-k">异常类型</div><div class="mail-v"><span class="tag tag-red">' + esc(m.type) + '</span></div></div>' +
        '<div class="mail-row"><div class="mail-k">发送时间</div><div class="mail-v">' + esc(m.time) + '</div></div>' +
        '<div class="hint-bar" style="margin-top:10px">' + esc(m.desc) + '</div>' +
        '<div class="table-wrap"><table class="grid"><thead><tr>' + thr + '</tr></thead><tbody>' + trs + '</tbody></table></div>' +
        '</div>';
    }).join('');
    var cnt = rows.reduce(function (a, m) { return a + m.rows.length; }, 0);
    if ($('#mail-page-info')) $('#mail-page-info').textContent = '共 ' + cnt + ' 条异常';
  }

  /* ---------- 下钻到明细 ---------- */
  function drillToDetail(org, date, monthMode) {
    if (monthMode) {
      var y = date.slice(0, 4), mo = date.slice(5, 7);
      var last = new Date(Number(y), Number(mo), 0).getDate();
      $('#f-date-start').value = date + '-01';
      $('#f-date-end').value = date + '-' + (last < 10 ? '0' + last : last);
    } else {
      $('#f-date-start').value = date;
      $('#f-date-end').value = date;
    }
    $('#f-org').value = org;
    $('#f-mch').value = '';
    $('#f-profit-type').value = '';
    $('#f-trade-type').value = '';
    location.hash = '#detail';
    renderDetail(filteredDetail());
    toast('已按 ' + org + ' 下钻到分润明细', 'ok');
  }

  /* ---------- 手工跑批 ---------- */
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }

  function syncIdentityInput() {
    var sel = $('#batch-identity');
    var inp = $('#batch-identity-value');
    var all = sel.value === 'ALL';
    inp.disabled = all;
    inp.value = all ? '' : inp.value;
    inp.placeholder = all ? '选择全部时无需填写' : ({
      ORG: '请输入机构号，最长 32 位',
      MCH: '请输入商户号，最长 32 位',
      PROJECT: '请输入项目号，最长 32 位'
    })[sel.value] || '';
  }

  function batchErrors() {
    var errs = [];
    var byT = $('#ck-by-transaction').checked;
    var hd = $('#ck-holiday').checked;
    if (!byT && !hd) errs.push('请至少选择一个子类型');
    var sel = $('#batch-identity');
    var v = val('batch-identity-value');
    if (sel.value !== 'ALL') {
      if (!v) {
        errs.push('已选择' + sel.options[sel.selectedIndex].text + '维度，请填写对应编号');
      } else if (!/^[A-Za-z0-9]{1,32}$/.test(v)) {
        errs.push('身份值只能填字母与数字，最长 32 位');
      }
    }
    var s = val('batch-date-start'), e = val('batch-date-end');
    if (!s) errs.push('请选择结算开始日期');
    if (!e) errs.push('请选择结算结束日期');
    if (s && e && s > e) errs.push('结算开始日期不能晚于结算结束日期');
    if (e && e > todayStr()) errs.push('结算结束日期不能晚于当前日期');
    if (val('batch-remark').length > 200) errs.push('备注不超过 200 字');
    return errs;
  }

  function submitBatch() {
    var errs = batchErrors();
    if (errs.length) { toast(errs[0], 'warn'); return; }
    var subs = [];
    if ($('#ck-by-transaction').checked) subs.push('D1结算手续费（笔笔收）');
    if ($('#ck-holiday').checked) subs.push('D1结算手续费（节假日收）');
    var sel = $('#batch-identity');
    var scope = sel.value === 'ALL' ? '全部' : sel.options[sel.selectedIndex].text + '：' + val('batch-identity-value');
    var msg = '确认提交本次跑批？\n\n' +
      '跑批类型：结算产品\n' +
      '子类型：' + subs.join('、') + '\n' +
      '身份范围：' + scope + '\n' +
      '结算日期：' + val('batch-date-start') + ' 至 ' + val('batch-date-end') + '\n\n' +
      '覆盖语义：结果按结算流水号覆盖，不累加；同一请求号重复提交只执行一次。';
    if (!window.confirm(msg)) return;
    toast('跑批任务已提交，可在跑批记录中查看执行结果', 'ok');
  }

  function resetBatch() {
    $('#batch-type').value = 'SETTLE';
    $('#batch-identity').value = 'ALL';
    $('#batch-identity-value').value = '';
    $('#batch-identity-value').disabled = true;
    $('#batch-identity-value').placeholder = '选择全部时无需填写';
    $('#batch-date-start').value = '2026-11-28';
    $('#batch-date-end').value = '2026-11-29';
    $('#batch-remark').value = '';
    $('#ck-by-transaction').checked = true;
    $('#ck-holiday').checked = true;
    toast('已重置跑批条件');
  }

  /* ---------- 页面刷新与重置 ---------- */
  function refreshPage(pageId) {
    if (pageId === 'page-detail') renderDetail(filteredDetail());
    else if (pageId === 'page-day') renderDay(dayFiltered());
    else if (pageId === 'page-month') renderMonth(monthFiltered());
    else if (pageId === 'page-mail') renderMail(mailFiltered());
  }

  function resetFilters(pageId) {
    if (pageId === 'page-detail') {
      $('#f-date-start').value = '2026-11-01';
      $('#f-date-end').value = '2026-11-30';
      $('#f-org').value = '';
      $('#f-mch').value = '';
      $('#f-detail-type').value = 'SETTLE';
      $('#f-profit-type').value = '';
      $('#f-trade-type').value = '';
    } else if (pageId === 'page-day') {
      $('#d-date').value = '2026-11-29';
      $('#d-org').value = '';
      $('#d-org-name').value = '';
    } else if (pageId === 'page-month') {
      $('#m-month').value = '2026-11';
      $('#m-org').value = '';
      $('#m-org-name').value = '';
    } else if (pageId === 'page-mail') {
      $('#ml-date').value = '2026-11-29';
      $('#ml-type').value = '';
      $('#ml-org').value = '';
    }
  }

  function exportPage(pageId) {
    if (pageId === 'page-detail') {
      exportDetail(filteredDetail());
    } else if (pageId === 'page-day') {
      var rows = dayFiltered();
      downloadCsv(
        ['分润日期', '机构号', '机构名称', '银行卡分润', '二维码分润', '分润合计', '银行账户产品分润', '提现产品分润', '结算产品分润', '增值产品分润', '开票金额', '扣除税点', '实发金额'],
        rows.map(function (r) {
          return [r.date, r.org, r.orgName, r.card.toFixed(2), r.qr.toFixed(2), r.total.toFixed(2), r.bank.toFixed(2), r.cash.toFixed(2), r.settle.toFixed(2), r.value.toFixed(2), r.invoice.toFixed(2), r.tax.toFixed(2), r.real.toFixed(2)].join(',');
        }),
        'D1结算手续费分润-日结外表.csv'
      );
    } else if (pageId === 'page-month') {
      var mrows = monthFiltered();
      downloadCsv(
        ['分润月份', '机构号', '机构名称', '银行卡分润', '二维码分润', '分润合计', '银行账户产品分润', '提现产品分润', '结算产品分润', '增值产品分润', '开票金额', '扣除税点', '实发金额'],
        mrows.map(function (r) {
          return [r.date, r.org, r.orgName, r.card.toFixed(2), r.qr.toFixed(2), r.total.toFixed(2), r.bank.toFixed(2), r.cash.toFixed(2), r.settle.toFixed(2), r.value.toFixed(2), r.invoice.toFixed(2), r.tax.toFixed(2), r.real.toFixed(2)].join(',');
        }),
        'D1结算手续费分润-月结外表.csv'
      );
    }
  }

  /* ---------- 路由 ---------- */
  var PAGES = ['detail', 'day', 'month', 'batch', 'mail'];

  function route() {
    var h = String(location.hash || '').replace('#', '');
    if (PAGES.indexOf(h) < 0) h = 'detail';
    $$('.page').forEach(function (p) {
      p.classList.toggle('active', p.id === 'page-' + h);
    });
    $$('.menu-item').forEach(function (m) {
      m.classList.toggle('active', m.getAttribute('data-page') === h);
    });
    refreshPage('page-' + h);
    window.scrollTo(0, 0);
  }

  /* ---------- 绑定 ---------- */
  function bind() {
    $$('.menu-item').forEach(function (m) {
      m.addEventListener('click', function () {
        location.hash = '#' + m.getAttribute('data-page');
      });
    });

    $$('.page').forEach(function (p) {
      $$('.btn-area .btn', p).forEach(function (btn) {
        var t = btn.textContent.trim();
        btn.addEventListener('click', function () {
          if (t === '查询') {
            refreshPage(p.id);
            toast('已按筛选条件查询', 'ok');
          } else if (t === '重置') {
            resetFilters(p.id);
            refreshPage(p.id);
            toast('筛选条件已重置');
          } else if (t === '导出') {
            exportPage(p.id);
          } else if (t === '申请分润') {
            toast('申请入口沿用现有机构分润按月申请流程');
          }
        });
      });
    });

    $('#detail-tbody').addEventListener('click', function (ev) {
      var el = ev.target.closest('[data-comp]');
      if (el) openComp(Number(el.getAttribute('data-comp')));
    });

    document.addEventListener('click', function (ev) {
      var drill = ev.target.closest('[data-drill]');
      if (drill) {
        drillToDetail(drill.getAttribute('data-org'), drill.getAttribute('data-date'), drill.getAttribute('data-drill') === 'month');
      }
    });

    if ($('#batch-identity')) {
      $('#batch-identity').addEventListener('change', syncIdentityInput);
      syncIdentityInput();
    }
    if ($('#btn-batch-submit')) $('#btn-batch-submit').addEventListener('click', submitBatch);
    if ($('#btn-batch-reset')) $('#btn-batch-reset').addEventListener('click', resetBatch);

    var mask = $('#modal-mask');
    if (mask) {
      mask.addEventListener('click', function (ev) {
        if (ev.target === mask) mask.classList.remove('show');
      });
      var close = $('.modal-close', mask);
      if (close) close.addEventListener('click', function () { mask.classList.remove('show'); });
    }
  }

  function init() {
    bind();
    route();
    window.addEventListener('hashchange', route);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
