(() => {
  'use strict';
  const { txt, rect, line, arrow, icon, group } = window.Art;
  const lessons = window.LESSONS;
  const ink = '#283b3c', teal = '#087f72', mint = '#cde8d9';
  const orange = '#c45735', peach = '#f3aa82', gold = '#efd18c';
  const paper = '#fffdf4', faint = '#cecfc0';
  const ease = n => n * n * (3 - 2 * n);
  const during = (i, t, step) => i < step ? 0 : i > step ? 1 : ease(t);
  const shift = (x, y, content, angle = 0, scale = 1) =>
    `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${content}</g>`;
  const fade = (n, content) => `<g opacity="${n}">${content}</g>`;
  const path = (d, fill = 'none', stroke = ink, width = 2, extra = '') =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
  const dot = (x, y, r, fill, stroke = 'none', width = 1.5) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const label = (x, y, s) => txt(x, y, s, 16, 'muted', 600);
  const title = (x, y, s) => txt(x, y, s, 19, 'ink', 720);
  const at = (x, y, s, size = 17, color = 'ink', weight = 560) => txt(x, y, s, size, color, weight, 'start');
  const pill = (x, y, w, s, fill = 'mint', color = 'teal') =>
    rect(x - w / 2, y - 14, w, 28, fill, color, 14) + txt(x, y + 5.5, s, 15, color, 690);
  const check = (x, y, n = 1, size = 1) => shift(x, y, dot(0, 0, 13, mint, teal) +
    path('m-6 0 4 4 8-9', 'none', teal, 2.8, `pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - n}"`), 0, size);
  const barcode = (x, y, h, color = ink) => group(x, y, [0, 3, 7, 9, 13, 17, 20, 24, 26]
    .map((dx, k) => path(`M${dx},0v${h}`, 'none', color, k % 3 === 0 ? 2.2 : 1)).join(''));
  const stamp = (x, y, s, progress, color = 'teal') => fade(progress, shift(x, y - 14 * (1 - progress),
    rect(-36, -14, 72, 28, color === 'teal' ? 'mint' : 'peach', color, 4) +
    txt(0, 6, s, 16, color, 790), -8 + 5 * (1 - progress)));
  const ring = (x, y, progress, r = 23) =>
    dot(x, y, 7 + r * progress, 'none', teal, 1.6);
  const register = (groupId, id, name, en, def, steps, draw) =>
    lessons.push({ id, group: groupId, name, en, def, steps, draw });

  // The perforation and curved notch belong to the paper ticket itself.
  function admitTicket(x, y, seat, fill = peach, angle = 0, scale = 1) {
    const d = 'M5 0H139Q144 0 144 5V22c-9 2-9 13 0 15v20q0 5-5 5H5q-5 0-5-5V37c9-2 9-13 0-15V5q0-5 5-5Z';
    return shift(x, y, path(d, fill, ink, 2) +
      path('M9 5h92m-92 52h92M108 2v58', 'none', ink, 1, 'stroke-dasharray="3 3"') +
      at(14, 17, '电影票', 13, 'ink', 650) + at(13, 49, '¥40', 25, 'ink', 800) +
      at(68, 46, seat, 15, 'ink', 700) + barcode(113, 18, 22), angle, scale);
  }

  function calculator(x, y, phase, pressed) {
    const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '='];
    return group(x, y,
      path('M10 3h105q9 0 10 10l7 100q1 9-8 10H6q-8 0-6-9L3 13q0-8 7-10Z', '#80af9f', ink, 2.3) +
      path('M5 114h124l-2 9H4Z', '#476f64', ink, 1.8) +
      rect(13, 14, 100, 38, 'cream', 'ink', 4) +
      txt(103, 41, phase, 25, 'ink', 760, 'end') +
      keys.map((key, k) => {
        const col = k % 3, row = Math.floor(k / 3);
        const isPressed = k === 8 && pressed;
        return rect(16 + 33 * col, 61 + 17 * row + (isPressed ? 2 : 0), 26, 13, k === 8 ? 'gold' : 'paper', 'ink', 3) +
          txt(29 + 33 * col, 71.5 + 17 * row + (isPressed ? 2 : 0), key, 10, 'ink', 740);
      }).join(''));
  }

  function receipt(x, y, actual, verified) {
    const tear = Array.from({length: 10}, (_, k) => `l-6 ${k % 2 ? -4 : 4} -6 ${k % 2 ? 4 : -4}`).join(' ');
    return group(x, y, path(`M0 0h120v115${tear}Z`, paper, ink, 1.8) +
      txt(60, 23, '小计核对单', 16, 'ink', 740) + line(10, 32, 110, 32, 'line', 1.3, true) +
      at(11, 53, '预期', 13, 'muted') + txt(109, 54, '¥80', 20, 'ink', 750, 'end') +
      at(11, 81, '实际', 13, 'muted') + txt(109, 82, actual, 20, verified ? 'teal' : 'ink', 750, 'end') +
      line(10, 92, 110, 92, 'line', 1.2, true) + barcode(12, 99, 8));
  }

  register('scope', 'unit', '单元测试', 'Unit Testing',
    '单独检查一小段程序。给算价函数两张 40 元的票，看它是否算出 80 元。', [
      ['准备两张票', 'A2 和 A3 的票价各为 40 元，先在核对单上写下预期小计 80 元。'],
      ['送入算价函数', '把两张票的价格交给算价函数，这次只调用这个函数。'],
      ['读取返回值', '算价函数将 40 和 40 相加，返回小计 80 元。'],
      ['比较两个金额', '实际小计与预期小计同为 80 元，这个用例通过。']
    ], (i, t) => {
      const p = during(i, t, 1), adding = during(i, t, 2), verified = during(i, t, 3);
      const focus = during(i, t, 0);
      const flight = i === 1 ? ['A2', 'A3'].map((seat, k) => {
        const n = Math.max(0, Math.min(1, (t - k * .26) / .74));
        const x = 155 + 166 * ease(n), y = 116 + 30 * k * (1 - n) - 20 * Math.sin(Math.PI * n);
        return fade(Math.sin(Math.PI * n), admitTicket(x, y, seat, k ? peach : gold, -5, .50));
      }).join('') : '';
      const display = i === 0 || (i === 1 && p < .30) ? '0'
        : i === 1 && p < .8 ? '40' : adding < .45 ? '40 + 40' : '80';
      return title(132, 47, '两张原价票') + title(359, 47, '算价函数') + title(586, 47, '预期与实际') +
        path('M266 58h190v160H266Z', '#eaf3e9', '#91ad99', 1.4, 'fill-opacity=".65" stroke-dasharray="5 5"') +
        admitTicket(44, 85 - 3 * focus, 'A2', gold, -7) + admitTicket(68, 134 + 3 * focus, 'A3', peach, 4) +
        arrow(218, 143, 256, 143, 'muted') + arrow(461, 143, 503, 143, 'muted') + flight +
        calculator(296, 77, display, i === 2 && t < .7) +
        receipt(527, 83, adding > .65 ? '¥80' : '—', verified > .45) + stamp(620, 192, '相符', verified) +
        label(133, 248, '输入：40、40') + label(361, 248, '只测试这一块') + label(589, 248, i < 3 ? '应得 80 元' : '80 元 ＝ 80 元');
    });

  function station(x, y, kind, name, active = false) {
    return group(x, y,
      rect(-61, -53, 122, 101, active ? 'mint' : 'paper', active ? 'teal' : 'line', 12) +
      icon(kind, 0, -16, 48, active ? 'teal' : 'muted') + txt(0, 28, name, 18, 'ink', 700));
  }

  register('scope', 'integration', '集成测试', 'Integration Testing',
    '将两个或多个组件连接起来，检查它们传递的数据和协作行为是否符合约定。', [
      ['付款成功', '支付模块记录订单 B17 已付款，准备通知出票模块。'],
      ['发送订单号', '支付模块把含有订单号 B17 的付款成功通知发出。'],
      ['接收并出票', '出票模块读取通知，为收到的订单号生成电影票。'],
      ['对上同一单', '比对付款记录与票面，两边都写着 B17，交接正确。']
    ], (i, t) => {
      const move = during(i, t, 1), issue = during(i, t, 2), compare = during(i, t, 3);
      const x = 225 + 250 * move;
      return title(142, 49, '支付模块') + title(573, 49, '出票模块') +
        station(142, 137, 'card', '付款记录', i === 0 || i === 3) +
        station(573, 137, 'ticket', '出票记录', i >= 2) + line(207, 139, 505, 139, 'line', 3, true) +
        shift(x, 112 + 21 * Math.sin(move * Math.PI), rect(-37, -17, 74, 34, 'cream', 'ink', 4) +
          path('m-37-17 36 15 37-15', 'none', ink, 1.2) + txt(0, 11, 'B17', 14, 'ink', 750)) +
        pill(142, 217, 132, '已付款 · B17') +
        fade(.3 + .7 * issue, pill(573, 217 - 4 * (1 - issue), 132, issue > .5 ? '已出票 · B17' : '等候通知', issue > .5 ? 'mint' : 'paper', issue > .5 ? 'teal' : 'muted')) +
        fade(compare, line(213, 217, 502, 217, 'teal', 2, true) + check(359, 217, compare)) +
        (i === 0 ? fade(.9 - .7 * t, ring(149, 116, ease(t), 14)) : '');
    });

  // A small, reusable seat map keeps A2 in the same place between lessons.
  function seats(x, y, selected = '', scale = 1) {
    return shift(x, y, path('M7 7Q72-2 137 7', 'none', teal, 3) +
      [0,1,2,3,4,5].map(k => {
        const s = (k < 3 ? 'A' : 'B') + (k % 3 + 1);
        const cx = 27 + (k % 3) * 45, cy = 34 + Math.floor(k / 3) * 36;
        return rect(cx - 17, cy - 12, 34, 25, s === selected ? 'teal' : 'cream', s === selected ? 'ink' : 'line', 5) +
          txt(cx, cy + 5, s, 13, s === selected ? 'paper' : 'ink', 680);
      }).join(''), 0, scale);
  }
  function pointer(x, y) {
    return shift(x, y, path('M0 0 4 23l5-6 6 10 5-3-6-9h9Z', gold, ink, 1.8));
  }

  register('scope', 'system', '系统测试', 'System Testing',
    '把已经组装好的系统作为整体，从系统入口操作，核对整体表现是否符合要求。', [
      ['找到原票', '观众在售票系统里打开订单 B17，原票此时可以入场。'],
      ['从入口退票', '观众在订单页申请退票，售票系统处理这次请求。'],
      ['看退款和票态', '在同一订单里查看，款项已退回，原票也应随之作废。'],
      ['查原票效力', '用系统的验票入口查询原票，系统显示已作废，拒绝入场。']
    ], (i, t) => {
      const refund = during(i, t, 1), voided = during(i, t, 2), scan = during(i, t, 3);
      return rect(44, 44, 632, 198, 'paper', 'teal', 15) + at(64, 74, '售票系统', 19, 'teal', 750) +
        line(60, 86, 660, 86) + line(249, 98, 249, 224, 'line', 1.5, true) + line(473, 98, 473, 224, 'line', 1.5, true) +
        title(148, 116, '订单 B17') + pill(148, 160, 116, refund > .5 ? '已申请退票' : '申请退票', refund > .5 ? 'mint' : 'cream', refund > .5 ? 'teal' : 'ink') +
        (i < 2 ? pointer(177 - 28 * refund, 197 - 28 * refund) : check(147, 202)) +
        title(359, 116, '订单状态') + at(273, 159, '款项') + txt(446, 159, voided > .3 ? '已退回' : '已支付', 17, 'teal', 690, 'end') +
        at(273, 199, '原票') + txt(446, 199, voided > .65 ? '已作废' : '可入场', 17, voided > .65 ? 'orange' : 'teal', 690, 'end') +
        icon('gate', 574, 147, 62, scan > .35 ? 'orange' : 'muted') +
        label(574, 211, scan > .4 ? '拒绝入场' : '验票入口') +
        (i === 3 ? line(542, 128 + 42 * scan, 607, 128 + 42 * scan, 'orange', 3) : '') +
        (i === 0 ? fade(.75 - .6 * t, ring(116, 159, ease(t), 17)) : '');
    });

  register('scope', 'e2e', '端到端测试', 'End-to-End Testing',
    '从用户任务的起点走到终点，检查各环节串起来能否交付最终结果。', [
      ['选座', '观众在手机上选择晚场的 A2 座位。'],
      ['付款', '观众为这张票支付 40 元，收到支付成功的提示。'],
      ['拿到电影票', '付款后收到晚场 A2 电影票，带着同一张票去影院。'],
      ['验票入场', '检票口读到有效票，闸机放行，观众完成入场。']
    ], (i, t) => {
      const xs = [99, 269, 441, 612], kinds = ['seat','card','ticket','gate'], names = ['选座 A2','付款 ¥40','收到 A2 票','验票入场'];
      const traveler = i === 0 ? xs[0] : xs[i-1] + (xs[i]-xs[i-1]) * ease(t);
      return path('M56 177h600', 'none', faint, 2, 'stroke-dasharray="5 6"') +
        xs.map((x,k) => dot(x, 177, 7, k <= i ? teal : paper, k <= i ? teal : faint) +
          dot(x, 100, 37, k <= i ? '#e2eee4' : '#f4f1e6', k === i ? teal : faint, k === i ? 2 : 1) +
          icon(kinds[k], x, 100, 57, k <= i ? 'teal' : 'muted') + title(x, 153, names[k])).join('') +
        shift(traveler, 212 - 3 * Math.sin(Math.PI * t), icon('person', 0, 0, 49, 'orange')) +
        (i === 3 ? stamp(606, 49, '放行', ease(t)) : '') +
        (i === 0 ? fade(.8 - .5*t, ring(99, 100, ease(t), 28)) : '');
    });

  register('execution', 'manual', '手动测试', 'Manual Testing',
    '测试人员亲自操作系统、观察结果，并根据预期作出判断。', [
      ['读测试任务', '测试员拿到任务，要买一张 19:30 场的 A2 票。'],
      ['亲手选座', '测试员在座位图上点 A2，再确认购票。'],
      ['看实际票面', '出票后，测试员看到票面写着 19:30 和 A2。'],
      ['逐项核对', '测试员把票面与任务单逐项比对，场次和座号都一致。']
    ], (i, t) => {
      const tap = during(i, t, 1), take = during(i, t, 2), verify = during(i, t, 3);
      return title(150, 57, '测试任务单') + rect(67, 85, 167, 123, 'cream', 'ink', 4) +
        at(86, 127, '场次', 15, 'muted') + at(142, 127, '19:30', 20, 'ink', 730) +
        line(84, 141, 216, 141) + at(86, 173, '座号', 15, 'muted') + at(142, 173, 'A2', 20, 'ink', 730) +
        title(359, 57, '手机选座') + rect(276, 73, 168, 156, 'paper', 'ink', 14) +
        rect(326, 81, 68, 5, 'ink', 'ink', 3) + seats(288, 110, tap > .55 ? 'A2' : '') +
        title(573, 57, '实收电影票') +
        fade(.36 + .64 * take, shift(502, 104 + 19 * (1 - take), admitTicket(0, 0, 'A2', peach) + label(71, 92, '19:30 场'))) +
        (i === 0 ? pointer(200 - 28 * ease(t), 179 - 17 * ease(t)) :
          i === 1 ? pointer(402 - 42 * tap, 194 - 49 * tap) :
          i === 2 ? icon('search', 612 - 41 * take, 211 - 13 * take, 36, 'teal') :
          fade(verify, check(210, 120, verify, .64) + check(210, 168, verify, .64) + stamp(580, 227, '通过', verify)));
    });

  register('execution', 'automated', '自动化测试', 'Automated Testing',
    '让程序执行预先写好的测试步骤，并按设定的规则核对实际结果。', [
      ['写下检查', '脚本约定选择 19:30 场的 A2，出票后检查场次和座号。'],
      ['脚本下单', '运行脚本，程序按步骤选择 A2 并提交订单。'],
      ['读出票面', '程序读取这次实际出的票，场次是 19:30，座号却是 A3。'],
      ['自动报错', '脚本比对两个字段，场次通过，座号 A3 与预期 A2 不同，测试失败。']
    ], (i, t) => {
      const sel = during(i,t,1), got = during(i,t,2), diff = during(i,t,3);
      const activeLine = i === 0 ? 0 : i === 1 ? 1 : i === 2 ? 2 : 3;
      return rect(38, 57, 302, 179, 'navy', 'ink', 10) + at(54, 83, '购票检查脚本', 16, 'paper', 680) +
        line(54, 95, 322, 95, 'muted', 1) +
        ['设定  19:30 / A2','执行  选座并下单','读取  票面字段','核对  预期与实际'].map((s,k) =>
          (k === activeLine ? rect(50, 104 + k*30, 276 * (.87 + .13 * ease(t)), 25, 'teal', 'teal', 4) : '') +
          at(60, 122+k*30, '0'+(k+1), 12, 'mint', 690) + at(97,122+k*30,s,15,'paper')).join('') +
        title(513, 75, '出票后自动比对') +
        at(365, 115, '字段', 15,'muted') + at(451,115,'预期',15,'muted') + at(550,115,'实际',15,'muted') +
        line(361, 125, 672, 125) +
        at(365,154,'场次') + at(451,154,'19:30') + at(550,154,got > .5 ? '19:30' : '—') +
        at(365,197,'座号') + at(451,197,'A2') + at(550,197,got > .5 ? 'A3' : '—', 17, diff > .5 ? 'orange' : 'ink',700) +
        fade(diff, check(645,148,diff,.8) + icon('cross',645,191,25,'orange')) +
        (i === 1 ? fade(Math.sin(Math.PI*t), icon('ticket', 339+31*sel, 226, 32,'teal')) : '');
    });

  register('execution', 'continuous', '持续测试', 'Continuous Testing',
    '把测试安排在开发和交付流程的多个环节，让每次重要改动都能及时得到反馈。', [
      ['提交改动', '第一次提交修改选座页面，提交后自动触发一次试订。'],
      ['收到反馈', '第一次试订出票成功，开发者收到通过结果。'],
      ['改动又触发', '第二次提交修改出票逻辑，试订失败，流程立即指出这个版本有问题。'],
      ['修复再检查', '第三次提交修复出票逻辑，试订再次自动运行并通过。']
    ], (i,t) => {
      const states = [during(i,t,1),during(i,t,2),during(i,t,3)];
      const rows = ['修改选座','修改出票','修复出票'];
      return at(47,60,'代码提交',18,'ink',730) + at(334,60,'自动试订',18,'ink',730) + at(563,60,'反馈',18,'ink',730) +
        rows.map((s,k) => {
          const y = 98+k*57, started = k === 0 ? during(i,t,0) : states[k];
          const done = states[k] > .65, visible = k === 0 || (k === 1 ? i >= 2 : i >= 3);
          return fade(visible ? 1 : .30, dot(53,y,7,k === 1 ? peach : mint,ink) +
            at(73,y+6,s,17,'ink',650) + line(176,y,327,y,'line',2,true) +
            dot(182+138*started,y,5,teal) + rect(335,y-14,96,29,'paper','line',5) +
            txt(383,y+6,'试订一张',15,'ink',650) + line(438,y,546,y,'line',2,true) +
            fade(states[k],dot(444+92*states[k],y,5,k === 1 ? orange : teal)) +
            (done ? pill(602,y,100,k===1?'出票失败':'出票成功',k===1?'peach':'mint',k===1?'orange':'teal') :
              label(601,y+5,visible?'待反馈':'待提交')));
        }).join('');
    });

  register('execution', 'functional', '功能测试', 'Functional Testing',
    '按功能要求给系统输入或执行操作，核对系统给出的行为和结果。', [
      ['明确要求', '购票要求规定，观众选哪个座位，电影票上就应显示哪个座号。'],
      ['选择 A2', '在座位图点选 A2，提交这张票的订单。'],
      ['出票后读取', '在已出票的订单中读取票面上的实际座号。'],
      ['核对座号', '预期 A2，实际也是 A2，所选座位正确地印在票面上。']
    ], (i,t) => {
      const select = during(i,t,1), issue = during(i,t,2), compare = during(i,t,3);
      return title(139,61,'选中的座位') + title(374,61,'票面座号') + title(590,61,'核对结果') +
        seats(52,91,select > .4 ? 'A2' : '',1.19) + arrow(244,151,285,151,'muted') +
        fade(.45+.55*issue, admitTicket(299,120-12*issue,'A2',gold,-2,1.05)) +
        line(476,85,476,220,'line',1.3,true) + label(589,113,'预期座号') +
        txt(589,153,'A2',36,'ink',800) +
        (i === 0 ? fade(.85-.5*t,ring(139,131,ease(t),16)) : '') +
        (i === 1 ? pointer(177-36*select,172-36*select) : '') +
        (i === 2 ? icon('search',430-28*issue,193-28*issue,38,'teal') : '') +
        (i === 3 ? stamp(590,193,'相符',compare) : label(590,194,'等候出票'));
    });

  register('execution', 'nonfunctional', '非功能测试', 'Non-Functional Testing',
    '检查系统的质量特性，例如在给定负载下测量出票速度，并与约定目标比较。', [
      ['约定指标', '这次要求为：在十人同时购票时，每张票都应在 2 秒内出完。'],
      ['十人同购', '同时提交十笔订单，从各自付款成功的时刻开始计时。'],
      ['记录耗时', '记录每笔订单从付款到出票的耗时，找出最慢的一笔。'],
      ['比较上限', '最慢的一笔用了 1.8 秒，十张票都达到了本次的 2 秒目标。']
    ], (i,t) => {
      const start = during(i,t,1), measure = during(i,t,2), compare = during(i,t,3);
      const samples = [1.1,1.5,1.2,1.6,1.3,1.8,1.2,1.5,1.1,1.4], base=208, rate=65;
      return title(146,57,'十笔同时购票') + title(480,57,'付款至出票的用时') +
        samples.map((v,k) => {
          const cx=75+(k%5)*35, cy=110+Math.floor(k/5)*51, h=rate*v*measure;
          const col=k === 5 && i>=3 ? 'orange' : 'teal';
          return icon('person',cx,cy+(1-start)*3,33, start+.12 > k/11 ? 'teal':'muted') +
            rect(312+k*32,base-Math.max(h,2),17,Math.max(h,2),col,col,2);
        }).join('') + line(297,base,647,base,'ink',1.6) +
        line(297,base-rate*2,647,base-rate*2,'orange',1.6,true) + txt(656,base-rate*2+6,'2 s',14,'orange',720,'start') +
        label(475,241, i < 3 ? '每根柱代表一笔订单' : '最慢 1.8 秒，低于 2 秒') +
        (i===0 ? fade(.8-.65*t, ring(635,base-rate*2,ease(t),13)) : '') +
        (i===3 ? fade(compare,check(636,232,compare,.82)) : '');
    });

  const modules = ['选座', '订单', '出票'];
  const symbols = ['seat','receipt','ticket'];
  function moduleUnit(x, y, k, on) {
    return group(x,y, rect(-50,-45,100,87,on ? 'mint' : 'paper',on ? 'teal' : 'line',9) +
      icon(symbols[k],0,-12,43,on ? 'teal':'muted') + txt(0,27,modules[k],18,'ink',730));
  }
  function cable(left,right,y,n) {
    return line(left,y,right,y,'line',2,true) + line(left,y,left+(right-left)*n,y,'teal',4) +
      dot(left,y,3.5,teal) + dot(right,y,3.5,n>.96?teal:faint);
  }

  register('code','incremental','增量集成测试','Incremental Integration Testing',
    '分批接入组件，每接入一批就检查新接口以及已连接组件能否协作。', [
      ['先接两块','先把选座模块接到订单模块，出票模块暂时独立。'],
      ['先测一次','选择 A2，检查订单里是否记下了 A2，第一段交接通过。'],
      ['再接出票','在刚测过的组合上接入出票模块，加入订单到出票的新接口。'],
      ['再测一轮','从选座开始重跑，核对订单和电影票是否都保留了 A2。']
    ], (i,t) => {
      const first=during(i,t,0), test=during(i,t,1), second=during(i,t,2), retest=during(i,t,3);
      return title(360,52, i < 2 ? '第一批：选座 ＋ 订单' : '第二批：接入出票') +
        cable(186,307,132,first) + cable(409,530,132,second) +
        moduleUnit(135,132,0,true) + moduleUnit(358,132,1,first>.35) + moduleUnit(581,132,2,second>.35) +
        fade(test, pill(245,202,138,'第一段通过')) +
        (i===1 ? fade(Math.sin(Math.PI*t),pill(196+98*test,108,52,'A2','cream','ink')) : '') +
        (i===3 ? fade(retest,pill(471,202,148,'整条流程通过')) + dot(136+446*retest,180,5,teal) : '');
    });

  register('code','nonincremental','非增量集成测试','Non-Incremental Integration Testing',
    '先把计划测试的组件全部接到一起，然后首次检查整组组件能否协作。', [
      ['准备三个模块','选座、订单和出票已各自准备好，接下来要检查它们之间的配合。'],
      ['一次接齐','把三个模块的接口全部接上，接线期间尚未运行集成用例。'],
      ['首次联测','第一次从头试订 A2，订单接到座号，出票环节也要收到同一座号。'],
      ['核对整组结果','这次票面座号为空，整组联测失败，还需追查座号在哪次交接时丢失。']
    ], (i,t) => {
      const connect=during(i,t,1), trial=during(i,t,2), fail=during(i,t,3);
      const xx=[128+28*connect,358,589-28*connect], yy=[118+20*connect,138,158-20*connect];
      return title(360,52,i<2?'三个模块，一次接齐':'整组第一次联测') +
        cable(xx[0]+50,xx[1]-50,138,connect) + cable(xx[1]+50,xx[2]-50,138,connect) +
        xx.map((x,k)=>moduleUnit(x,yy[k],k,connect>.65)).join('') +
        (i===0 ? fade(.8-.5*t, ring(xx[0],yy[0]-10,ease(t),24)) : '') +
        (i===2 ? dot(155+404*trial,194,6,teal) + txt(155+404*trial,221,trial>.85?'已出票':'试订 A2',15,'teal',670) : '') +
        (i===3 ? fade(fail, pill(156,213,136,'选座 A2') + pill(562,213,161,'票面座号为空','peach','orange') +
          line(235,213,469,213,'orange',2,true) + icon('search',356,212,32,'orange')) : '');
    });

  register('code','smoke','冒烟测试','Smoke Testing',
    '在新构建上快速走查少数关键功能，判断这个版本是否适合继续深入测试。', [
      ['装好新版本','售票系统刚更新，先决定购票主流程能否跑通。'],
      ['快查选座','打开座位图，选中一个可售座位 A2。'],
      ['快查付款','用测试支付完成一笔付款，订单显示已支付。'],
      ['快查出票','确认订单生成了一张票，主流程走通，可以继续细测。']
    ], (i,t) => {
      const progress=[during(i,t,1),during(i,t,2),during(i,t,3)];
      return rect(43,47,634,201,'paper','line',12) + at(65,80,'新版售票系统',19,'ink',740) +
        pill(598,72,111,i===3 && t>.56?'可继续测试':'快速走查',i===3?'mint':'cream',i===3?'teal':'ink') +
        line(62,94,656,94) + ['选座','付款','出票'].map((s,k)=>{
          const x=150+k*208, n=progress[k];
          return icon(['seat','card','ticket'][k],x,138-3*n,58,n>.5?'teal':'muted') +
            title(x,192,s) + line(x-51,209,x+51,209,'line',3) +
            line(x-51,209,x-51+102*n,209,'teal',3) +
            (n>.55 ? check(x+45,125,n,.73) : '');
        }).join('') + (i===0 ? fade(.8-.6*t,ring(144,75,ease(t),16)) : '');
    });

  register('code','sanity','健全性测试','Sanity Testing',
    '针对刚修改的功能及其紧邻影响范围，快速检查这次改动是否基本正常。', [
      ['定位改动','新版刚修复退款金额。规则规定，符合条件的票按实付金额全额退款。'],
      ['查原价票','退掉实付 40 元的原价票，核对系统退回 40 元。'],
      ['查折扣票','再退掉实付 30 元的折扣票，核对退款按 30 元计算。'],
      ['判断修复','两种票的退款都等于各自实付金额，这次退款快查通过。']
    ], (i,t) => {
      const a=during(i,t,1), b=during(i,t,2), result=during(i,t,3);
      return rect(48,53,624,177,'paper','line',10) + at(70,83,'退款金额核对',19,'ink',730) +
        at(281,83,'实付',16,'muted',650) + at(449,83,'实退',16,'muted',650) + line(63,95,656,95) +
        [['原价票',40,a],['折扣票',30,b]].map(([s,v,n],k)=>{
          const y=127+k*60;
          return icon('ticket',84,y,38,k===0?'teal':'orange') + at(115,y+7,s,18,'ink',670) +
            at(277,y+8,'¥'+v,22,'ink',730) + arrow(355,y,423,y,n>.5?'teal':'muted') +
            at(448,y+8,n>.45?'¥'+v:'—',22,n>.45?'teal':'muted',730) +
            fade(n,check(593,y,n,.85));
        }).join('') + (i===0 ? fade(.8-.5*t,ring(513,78,ease(t),14)) : '') +
        (i===3 ? stamp(603,74,'通过',result) : '');
    });

  function fieldCard(x,y,caption,value,fill='paper') {
    return group(x,y,rect(-73,-51,146,103,fill,fill==='mint'?'teal':'line',8) +
      label(0,-20,caption) + line(-51,-10,51,-10,'line',1,true) + txt(0,25,value,23,'ink',720));
  }
  register('code','data-flow','数据流','Data Flow',
    '沿着同一个数据项，追踪它在哪里被读取、赋值，以及新值在哪里被使用。', [
      ['找到数据项','跟踪座位 A2 的状态字段，座位库里当前记的是“空闲”。'],
      ['读取旧值','选座程序从座位库取出 A2 的状态，读到“空闲”。'],
      ['写入新值','锁座成功后，程序把 A2 的状态从“空闲”更新为“已锁”。'],
      ['使用新值','界面读取更新后的状态，把 A2 显示为已锁定。']
    ], (i,t) => {
      const read=during(i,t,1), write=during(i,t,2), use=during(i,t,3);
      return title(360,50,'跟踪同一个字段：A2 的座位状态') +
        fieldCard(125,145,'座位库',write>.55?'已锁':'空闲','cream') +
        fieldCard(359,145,'选座程序',write>.55?'已锁':read>.55?'空闲':'待读取',read>.55?'mint':'paper') +
        fieldCard(594,145,'界面',use>.65?'已锁定':'待更新',use>.65?'mint':'paper') +
        (i===2 ? arrow(278,145,207,145,'teal') : arrow(207,145,278,145,'muted')) +
        arrow(442,145,509,145,use>.5?'teal':'muted') +
        (i===0 ? fade(.85-.55*t,ring(125,165,ease(t),19)) : '') +
        (i===1 ? pill(183+117*read,214,72,'读取') : '') +
        (i===2 ? pill(301-117*write,214,72,'回写') : '') +
        (i===3 ? pill(413+108*use,214,72,'显示') : '');
    });

  // The empty-seat and occupied-seat runs converge on the same display operation.
  register('code','control-flow','控制流','Control Flow',
    '跟踪程序实际执行指令的顺序，观察条件判断让它走上哪条路径。', [
      ['遇到判断','程序检查 A2 是否空闲，判断结果决定下一步。'],
      ['先试空座','第一次给出空闲座位，走“是”这条路，执行锁座。'],
      ['再试已占','另起一次，给出已占座位，走“否”这条路，跳过锁座。'],
      ['看汇合点','两次都到达显示状态这一步，一次显示已锁，另一次仍显示已占。']
    ], (i,t) => {
      const n=ease(t), top=i===1||i===3, bottom=i>=2;
      const route=(y,color)=>path(`M204 148h30v${y-148}H482v${148-y}h42`,'none',color,3);
      const laneDot=(y,n,color)=>{
        const lengths=[30,Math.abs(y-148),248,Math.abs(y-148),42];
        let dist=n*lengths.reduce((a,b)=>a+b,0);
        const points=[[204,148],[234,148],[234,y],[482,y],[482,148],[524,148]];
        for(let k=0;k<lengths.length;k++){
          if(dist<=lengths[k]){const f=dist/lengths[k];return dot(points[k][0]+f*(points[k+1][0]-points[k][0]),points[k][1]+f*(points[k+1][1]-points[k][1]),6,color,ink);}
          dist-=lengths[k];
        }
        return dot(524,148,6,color,ink);
      };
      return route(88,top?teal:faint)+route(207,bottom?orange:faint) +
        path('M112 92 207 148 112 202 26 148Z','#f7e5ad',ink,1.8) + txt(115,154,'A2 空闲？',18,'ink',730) +
        rect(281,66,140,46,top?'mint':'paper',top?'teal':'line',7) + title(351,95,'是 · 锁定 A2') +
        rect(277,185,148,44,bottom?'peach':'paper',bottom?'orange':'line',7) + title(351,213,'否 · 跳过锁座') +
        rect(526,118,148,61,'paper','ink',9) + title(600,155,'显示座位状态') +
        (i===0 ? fade(.8-.5*t,ring(113,148,n,23)) : i===1 ? laneDot(88,n,teal) :
          i===2 ? laneDot(207,n,orange) : fade(n,check(651,192,n,.82)));
    });

  register('code','statement-coverage','语句覆盖率','Statement Coverage',
    '测试中至少执行过一次的可执行语句数，除以全部可执行语句数，就是语句覆盖率。', [
      ['数可执行语句','本例按三条可执行语句计数：判断空闲、锁定 A2、显示状态。'],
      ['执行判断','输入一个空座，程序先判断 A2 是否空闲，已执行一条。'],
      ['执行锁座','条件为真，程序执行锁座，累计执行两条。'],
      ['执行显示','程序显示状态，三条都运行过，覆盖率是 100%。已占座的分支还没有试。']
    ], (i,t) => {
      const count=i===0?0:(t>.6?i:i-1), pct=Math.round(100*count/3);
      const filled=i===0?0:(i-1+ease(t))/3;
      const list=['判断 A2 是否空闲','如果空闲，锁定 A2','显示 A2 的状态'];
      return title(206,58,'可执行语句') + title(540,58,'语句覆盖率') +
        list.map((s,k)=>{
          const y=91+k*47, visited=k<count;
          return rect(52,y,318,37,visited?'mint':'paper',visited?'teal':'line',5) +
            at(69,y+25,'0'+(k+1),14,'muted',690) + at(109,y+25,s,17,'ink',670) +
            (visited?check(348,y+18,1,.65):'');
        }).join('') + dot(540,151,60,'none',faint,10) +
        `<circle cx="540" cy="151" r="60" fill="none" stroke="${teal}" stroke-width="10" pathLength="1" stroke-dasharray="${filled} 1" transform="rotate(-90 540 151)"/>` +
        txt(540,153,pct+'%',32,'ink',790) + txt(540,177,count+' / 3 条',15,'muted',680) +
        (i===0 ? fade(.8-.6*t,ring(78,111,ease(t),15)) : '') +
        (i===3 ? label(540,250,'本次只走了空座路径') : '');
    });
})();
