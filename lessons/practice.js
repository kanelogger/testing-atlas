(() => {
  'use strict';

  const { txt, rect, line, arrow, icon, group } = window.Art;
  const add = (id, category, name, en, def, steps, draw) => {
    window.LESSONS.push({ id, group: category, name, en, def, steps, draw });
  };

  const bound = value => Math.max(0, Math.min(1, value));
  const mix = (a, b, t) => a + (b - a) * bound(t);
  const fade = (amount, body) => `<g opacity="${bound(amount)}">${body}</g>`;
  const reveal = (step, current, t, body) => fade(current > step ? 1 : current === step ? t : 0, body);
  const label = (x, y, text) => txt(x, y, text, 16, 'muted', 550);
  const note = text => txt(360, 257, text, 18, 'ink', 650);
  const tag = (x, y, w, text, tone = 'teal') => {
    const fill = tone === 'orange' ? 'peach' : tone === 'muted' ? 'paper' : 'mint';
    return rect(x, y, w, 32, fill, tone === 'muted' ? 'line' : tone, 7)
      + txt(x + w / 2, y + 22, text, 16, 'ink', 620);
  };

  function chair(x, y, name, state = '空座') {
    const occupied = ['已售', '已锁', '已选'].includes(state);
    const tone = occupied ? 'orange' : 'teal';
    return group(x, y, rect(-34, -36, 68, 53, occupied ? 'peach' : 'mint', tone, 11)
      + rect(-39, 6, 9, 23, 'paper', tone, 4) + rect(30, 6, 9, 23, 'paper', tone, 4)
      + rect(-30, 14, 60, 13, occupied ? 'peach' : 'mint', tone, 5)
      + line(-25, 27, -25, 32, tone, 3) + line(25, 27, 25, 32, tone, 3)
      + txt(0, -3, name, 21, 'ink', 720) + txt(0, 55, state, 16, 'ink', 570));
  }

  function ticket(x, y, seat = 'A2', no = '001', live = true) {
    const edge = live ? 'teal' : 'orange';
    return group(x, y, rect(0, 0, 152, 68, live ? 'cream' : 'peach', edge, 8)
      + line(98, 5, 98, 63, edge, 1.5, true)
      + txt(49, 25, '18:00 场', 14, 'muted', 570) + txt(49, 53, seat, 27, 'ink', 720)
      + txt(124, 25, '票号', 13, 'muted', 570) + txt(124, 50, no, 18, 'ink', 690));
  }

  function dot(x, y, tone = 'teal') {
    return rect(x - 7, y - 7, 14, 14, tone, 'paper', 7);
  }

  function pointer(x, y) {
    return group(x, y, '<path d="M0 0 4 26l6-7 6 9 5-3-6-9 10-1z" fill="'
      + window.Art.paint('paper') + '" stroke="' + window.Art.paint('ink') + '" stroke-width="2" stroke-linejoin="round"/>');
  }

  function ledger(x, y, rows, title = '有效票记录') {
    return group(x, y, rect(0, 0, 285, 145, 'paper', 'line', 9)
      + txt(18, 25, title, 17, 'ink', 700, 'start') + line(1, 37, 284, 37)
      + ['票号', '座位', '状态'].map((v, k) => label(48 + k * 92, 59, v)).join('')
      + rows.map((row, j) => row.map((v, k) => txt(48 + k * 92, 90 + j * 33, v, 18,
        j === 1 ? 'orange' : 'ink', 680)).join('')).join(''));
  }

  add('branch-coverage', 'code', '分支覆盖率', 'Branch Coverage',
    '程序遇到判断会分路。分支覆盖率记录测试走过了几条路，占所有分支的多少。',
    [
      ['找出岔路', '程序问「A2 空着吗？」。回答是就锁座，回答否就跳过锁座。这里共有两个分支。'],
      ['先试空座', '把 A2 设为空座，运行一次。程序走过「是」这条路，覆盖了两个分支中的一个。'],
      ['再试已占的座', '在 A2 已被占用时再运行一次，程序走过「否」这条路。'],
      ['算覆盖率', '两个分支都走过，覆盖率为 2 ÷ 2 = 100%。还要另查锁座和显示的结果是否正确。']
    ],
    (i, t) => {
      const top = i >= 1, bottom = i >= 2;
      const path = (y, active, text) => {
        const tone = active ? 'teal' : 'muted';
        return line(242, 135, 288, y, tone, active ? 3 : 1.5)
          + arrow(288, y, 383, y, tone) + rect(392, y - 23, 135, 46, active ? 'mint' : 'paper', tone)
          + txt(460, y + 6, text, 17, 'ink', 640) + line(527, y, 564, 135, tone, active ? 3 : 1.5);
      };
      let body = rect(52, 109, 190, 52, 'cream', 'gold') + txt(147, 142, 'A2 空着吗？', 22, 'ink', 700)
        + path(81, top, '是 · 锁定 A2') + path(186, bottom, '否 · 跳过锁座')
        + arrow(564, 135, 584, 135, 'muted') + rect(589, 112, 94, 46, 'paper', 'line')
        + txt(636, 141, '显示状态', 16, 'ink', 610);
      if (i === 1 || i === 2) {
        const target = i === 1 ? 81 : 186;
        body += dot(mix(242, 384, t), mix(135, target, bound(t * 3.1)));
      }
      const seen = i === 3 ? 2 : Math.min(i, 2);
      return body + note(['0 / 2 条分支', '1 / 2 条分支 · 50%', '2 / 2 条分支 · 100%', '2 / 2 = 100% · 结果还要核对'][i])
        + rect(141, 218, 437, 8, 'paper', 'line', 4)
        + (seen ? rect(141, 218, Math.max(1, 437 * (i === 3 ? 1 : (seen - 1 + t) / 2)), 8, 'teal', 'teal', 4) : '');
    });

  add('black-box', 'methods', '黑盒测试', 'Black Box Testing',
    '从用户能操作的入口给系统输入，再查看外部结果是否符合约定。',
    [
      ['准备已售座', '座位图显示 18:00 场的 A2 已售。影院规定已售的座位不能再选。'],
      ['点击 A2', '测试者从选座页面点击已售的 A2，只使用观众能看到的界面。'],
      ['看页面答复', '页面应提示「座位已售」，不让这次选座进入订单。'],
      ['核对外部结果', '从「我的订单」确认新增订单为 0。凭页面提示和订单结果就能判断这次表现。']
    ], (i, t) => {
      const progress = i === 1 ? t : i > 1 ? 1 : 0;
      const x = mix(63, 139, progress);
      return txt(136, 55, '选座页面', 17, 'ink', 650) + chair(136, 128, 'A2', '已售')
        + (i === 1 ? pointer(x, mix(197, 141, progress)) : '')
        + arrow(195, 128, 272, 128, 'muted') + rect(280, 85, 154, 88, 'navy', 'navy', 11)
        + txt(357, 138, '售票系统', 24, 'paper', 720) + arrow(442, 128, 490, 128, 'muted')
        + group(502, 79, rect(0, 0, 152, 104, 'paper', 'line') + label(76, 26, '观众看到')
          + (i >= 2 ? fade(i === 2 ? t : 1, tag(12, 48, 128, '座位已售', 'orange')) : label(76, 72, '等待操作')))
        + reveal(3, i, t, tag(500, 193, 158, '新增订单 0 笔')) + note(['输入前确认座位状态', '从公开页面提交选择', '观察提示', '提示和订单都符合约定'][i]);
    });

  add('exploratory', 'methods', '探索式测试', 'Exploratory Testing',
    '边操作边观察，根据刚看到的现象提出问题，决定下一步怎么试。',
    [
      ['带着问题换座', '先选 A2，再改选 A3。想看看换座后旧座位会不会释放。'],
      ['发现异常', '页面把 A3 标为已选，A2 却也还写着已选。这个现象决定下一步要查什么。'],
      ['刷新再看', '为分辨旧画面和真实占座状态，刷新页面，再看 A2 和 A3。'],
      ['留下复查线索', '刷新后 A2 恢复为空座，A3 仍被选。记下换座和刷新前后的画面，供复查。']
    ], (i, t) => {
      const ahead = i > 1 || (i === 1 && t > .45);
      const refreshed = i > 2 || (i === 2 && t > .55);
      const lensX = i === 0 ? mix(142, 310, t) : i === 1 ? mix(310, 140, t) : i === 2 ? mix(140, 295, t) : 295;
      return rect(49, 47, 353, 157, 'paper', 'line', 10)
        + chair(143, 118, 'A2', refreshed ? '空座' : '已选') + chair(308, 118, 'A3', ahead ? '已选' : '空座')
        + (i <= 2 ? icon('search', lensX + 26, 151, 34, 'teal') : '')
        + rect(438, 55, 227, 143, 'cream', 'gold', 9) + txt(454, 83, '观察笔记', 17, 'ink', 720, 'start')
        + line(452, 94, 651, 94, 'gold', 1)
        + txt(454, 121, ['换座后，旧座会放开吗？', '为什么两座都被选中？', '刷新能更新旧座吗？', '刷新前：两座都已选'][i], 16, 'ink', 570, 'start')
        + reveal(3, i, t, txt(454, 153, '刷新后：只有 A3 已选', 16, 'teal', 650, 'start'))
        + note(['从 A2 换到 A3', '发现 A2 还显示「已选」', '试着刷新，观察变化', '记录可重复的操作顺序'][i]);
    });

  add('monkey', 'methods', '猴子测试', 'Monkey Testing',
    '让工具无固定顺序地乱点、返回或切换，观察系统是否卡住或意外退出。',
    [
      ['圈定可点的操作', '给工具三个操作：选座、返回、换场次。每一步随意挑一个按钮。'],
      ['执行一次随机点击', '这次先抽到选座。工具点击按钮，进入座位图。'],
      ['继续乱点', '接着抽到返回，再抽到换场次。工具按抽出的顺序继续点。'],
      ['看页面是否存活', '操作后尝试打开座位图，确认页面仍有响应。如果卡死，保存当时的点击次序。']
    ], (i, t) => {
      const boxes = [[74, '选座'], [256, '返回'], [438, '换场次']];
      const position = i === 0 ? -1 : i === 1 ? 0 : i === 2 ? (t < .48 ? 1 : 2) : 2;
      const pointerX = i === 1 ? mix(64, 138, t) : i === 2 ? mix(138, 502, t) : 502;
      return boxes.map(([x, name], j) => rect(x, 82, 126, 58, j === position ? 'peach' : 'paper', j === position ? 'orange' : 'line', 9)
        + txt(x + 63, 117, name, 21, 'ink', 680)).join('')
        + (i > 0 ? pointer(pointerX, 132) : '')
        + label(95, 206, '操作记录') + reveal(1, i, t, tag(153, 184, 87, '选座'))
        + reveal(2, i, bound(t * 2), tag(254, 184, 87, '返回'))
        + reveal(2, i, bound(t * 2 - .65), tag(355, 184, 104, '换场次'))
        + reveal(3, i, t, tag(478, 184, 145, '页面有响应'))
        + note(['从三个操作里随机挑选', '第 1 次点击', '记录实际抽到的顺序', '本轮操作后仍能打开座位图'][i]);
    });

  add('oracle', 'practice', '测试判据', 'Test Oracle',
    '测试判据给出判断对错的依据。拿实际结果与事先知道的规则或答案核对。',
    [
      ['先定判断依据', '影院规定，同一场次、同一座位，最多只能有一张不同票号的有效票。'],
      ['第一位买到票', '甲已买到 18:00 场 A2，票号 001，仍然有效。'],
      ['另一位再买同座', '甲没有退票。乙再买同场 A2 时应被拒绝。现在查出票记录，看看实际发生了什么。'],
      ['用规则判错', '记录中 001 和 002 同时有效，而且都是 18:00 场 A2。这个结果违反了先前的规则。']
    ], (i, t) => {
      const rows = i === 0 ? [] : [['001', 'A2', '有效']];
      if (i > 2 || (i === 2 && t >= .6)) rows.push(['002', 'A2', '有效']);
      return txt(178, 60, '18:00 场 · A2', 20, 'ink', 710) + chair(178, 135, 'A2', i ? '已售' : '空座')
        + arrow(244, 129, 328, 129, 'muted') + ledger(356, 59, rows, '18:00 场的出票记录')
        + reveal(3, i, t, icon('cross', 664, 181, 36, 'orange'))
        + note(['判据：同场同座最多一张有效票', '票号 001 有效', '查到乙的票号 002 也有效', '两个不同票号同时有效，判为失败'][i]);
    });

  add('contract', 'practice', '契约', 'Contract',
    '给一个操作写下约定，说明调用前要满足什么、成功后要保证什么，以及前后都要守住的规则。',
    [
      ['约定出票操作', '这里只看给空座出票的一步。把开始时的要求和成功时的保证写清楚。'],
      ['进门查条件', '开始前，18:00 场的 A2 必须空着。查到空座才执行这一步。'],
      ['成功查结果', '出票成功后，新票必须有效，票面必须对应 18:00 场的 A2。'],
      ['前后查同一规则', '操作开始前和完成后都数一遍，同场同座的不同有效票最多一张。']
    ], (i, t) => {
      const active = i >= 2;
      const gate1 = i >= 1 ? 'teal' : 'line', gate2 = active ? 'teal' : 'line';
      return txt(113, 57, '开始前', 18, 'ink', 700) + txt(358, 57, '给空座出票', 19, 'ink', 720) + txt(594, 57, '成功后', 18, 'ink', 700)
        + chair(112, 127, 'A2') + line(197, 74, 197, 184, gate1, 4) + arrow(212, 128, 294, 128, gate1)
        + icon('terminal', 358, 127, 72, 'teal') + arrow(416, 128, 490, 128, gate2) + line(502, 74, 502, 184, gate2, 4)
        + (active ? fade(i === 2 ? t : 1, ticket(522, 94)) : label(597, 133, '等待出票'))
        + reveal(3, i, t, line(112, 211, 596, 211, 'teal', 2) + dot(112, 211) + dot(596, 211))
        + note(['先写明出票前后的约定', '前置条件：A2 是空座', '后置条件：A2 的新票有效', '不变量：两端都是同场同座最多一张有效票'][i]);
    });

  add('precondition', 'practice', '前置条件', 'Precondition',
    '某个操作开始前，先检查它对当前状态或输入的要求。',
    [
      ['确定从哪里查', '要执行「给空座出票」，先去看座位记录。此时还没有出票。'],
      ['尝试已售的座位', '第一次查到 A2 已售，前置条件不满足，这次不能执行给空座出票。'],
      ['换一个空座', '换查同场 A3。它空着，满足这一步的前置条件。'],
      ['允许开始出票', '通过开始前的检查，才把 A3 交给出票操作。接下来还要检查出票结果。']
    ], (i, t) => {
      const ok = i >= 2;
      const lens = i < 2 ? 105 : i === 2 ? mix(105, 249, t) : 249;
      return chair(110, 123, 'A2', '已售') + chair(253, 123, 'A3') + icon('search', lens + 25, 148, 33, 'navy')
        + arrow(315, 122, 374, 122, 'muted') + rect(385, 81, 140, 85, ok ? 'mint' : 'cream', ok ? 'teal' : 'gold', 10)
        + label(455, 108, '出票前检查') + txt(455, 139, '座位空着？', 20, 'ink', 680)
        + (i === 1 ? fade(t, icon('cross', 563, 123, 45, 'orange')) : '')
        + (i >= 2 ? reveal(2, i, t, icon('check', 563, 123, 42, 'teal')) : '')
        + reveal(3, i, t, icon('terminal', 641, 123, 56, 'teal') + label(641, 181, '开始出票'))
        + note(['要求：要买的座位空着', 'A2 已售，本次停在检查处', 'A3 空着，可以执行', '这次交给出票机的是 A3'][i]);
    });

  add('postcondition', 'practice', '后置条件', 'Postcondition',
    '操作结束后检查它承诺的结果，例如出票成功就应拿到对应场次和座位的有效票。',
    [
      ['写下成功的约定', '订单要求 18:00 场的 A2。若系统报告出票成功，交付的有效票必须与订单相符。'],
      ['让出票操作完成', '从空座 A2 开始，出票机处理后发出成功提示。'],
      ['拿出实际票面', '出票记录显示一张有效的 001 号票，票面上的座位却是 A3。'],
      ['逐项比对', '场次和有效状态都符合约定，座位不符。操作虽然报告成功，后置条件仍然失败。']
    ], (i, t) => {
      const actual = i >= 2;
      return txt(153, 58, '订单要求', 18, 'ink', 710) + rect(62, 84, 184, 76, 'cream', 'gold', 9)
        + txt(154, 114, '18:00 场', 17, 'muted', 580) + txt(154, 144, 'A2 · 有效票', 22, 'ink', 700)
        + arrow(258, 123, 305, 123, 'muted') + icon('terminal', 360, 124, 67, 'teal')
        + reveal(1, i, t, tag(296, 178, 131, '出票成功')) + arrow(413, 123, 455, 123, 'muted')
        + txt(550, 58, '实际交付', 18, 'ink', 710)
        + (actual ? fade(i === 2 ? t : 1, ticket(482, 89, 'A3') + label(557, 182, '有效票')) : label(555, 130, '等待票面'))
        + reveal(3, i, t, icon('cross', 652, 130, 35, 'orange'))
        + note(['出票成功应交付哪张票？', '收到成功提示，开始检查', '票面座位是 A3', '要求 A2，实际 A3：后置条件失败'][i]);
    });

  add('invariant', 'practice', '不变量', 'Invariant',
    '数值可以变化，但有些规则在每次操作开始前和完成后都必须成立。',
    [
      ['在空座时数一次', '只数 18:00 场 A2 的不同有效票号。开始时为 0 张，满足最多一张的规则。'],
      ['甲购票后再数', '甲买到 001 号票。有效票从 0 张变为 1 张，仍符合规则。'],
      ['甲退票后再数', '甲退票成功，001 作废。历史记录保留，但有效票回到 0 张。'],
      ['乙重新购买', '乙买到 002 号有效票，此时只有 1 张有效。数量可以变，最多一张的规则一直成立。']
    ], (i, t) => {
      const counts = [0, 1, 0, 1], names = ['空座', '甲出票', '甲退票', '乙出票'];
      const xs = [103, 266, 438, 612], y = n => n ? 112 : 183;
      let graph = line(66, 112, 662, 112, 'orange', 1.5, true) + label(119, 86, '上限 · 1 张')
        + line(68, 184, 663, 184) + label(74, 211, '0');
      for (let j = 0; j < 4; j++) {
        graph += txt(xs[j], 233, names[j], 16, j <= i ? 'ink' : 'muted', 590);
        if (j > 0 && j <= i) {
          const p = j === i ? t : 1;
          graph += line(xs[j - 1], y(counts[j - 1]), mix(xs[j - 1], xs[j], p), mix(y(counts[j - 1]), y(counts[j]), p), 'teal', 4);
        }
        if (j <= i) graph += reveal(j, i, t, dot(xs[j], y(counts[j])));
      }
      return graph + txt(361, 47, '18:00 场 A2 的有效票数', 20, 'ink', 700)
        + note(['目前 0 张有效', '001 有效 · 共 1 张', '001 作废 · 共 0 张', '002 有效 · 共 1 张'][i]);
    });

  add('property', 'practice', '属性测试', 'Property-Based Testing',
    '写一条适用于许多输入的规则，换一批场次、座位或操作，再逐次检查这条规则。',
    [
      ['写通用规则', '任意同场同座，最多只有一个有效票号。换成哪一场、哪个座位，都用这个标准。'],
      ['生成不同输入', '准备三组不同的场次和座位。每组都从空座开始，两个人先后尝试购买同一座位。'],
      ['逐组检查', '每轮查询该场该座的不同有效票号。第一、二组各有一个，符合规则。'],
      ['留下反例', '第三组 21:00 场 B3 查出 017 和 018 两个有效票号。保留这组输入，便可重试这个失败案例。']
    ], (i, t) => {
      const runs = [['18:00 · A2', '001'], ['19:30 · A4', '009'], ['21:00 · B3', '017、018']];
      return txt(357, 53, '每组都检查：有效票号数 ≤ 1', 22, 'ink', 720)
        + runs.map(([input, ids], j) => {
          const x = 53 + j * 211, done = j < 2 ? i >= 2 : i === 3;
          return rect(x, 81, 192, 133, done ? (j === 2 ? 'peach' : 'mint') : 'paper', done ? (j === 2 ? 'orange' : 'teal') : 'line', 9)
            + label(x + 96, 109, '第 ' + (j + 1) + ' 组') + reveal(1, i, t, txt(x + 96, 142, input, 21, 'ink', 680))
            + (done ? reveal(j === 2 ? 3 : 2, i, t, txt(x + 96, 176, '有效：' + ids, 16, 'ink', 590)
              + txt(x + 96, 202, j === 2 ? '2 张 · 失败' : '1 张 · 通过', 16, j === 2 ? 'orange' : 'teal', 700)) : '');
        }).join('') + note(['一条规则适用于所有场次和座位', '换输入，保留同一条规则', '逐组统计不同的有效票号', '反例：21:00 场 B3 有两个有效票号'][i]);
    });

  const combos = [['A1', 'A1'], ['A1', 'A2'], ['A2', 'A1'], ['A2', 'A2']];
  function matrix(visits, cursor = -1) {
    const cells = combos.map(([a, b], k) => {
      const x = 100 + (k % 2) * 118, y = 78 + Math.floor(k / 2) * 53;
      const marked = visits[k] > 0;
      return rect(x, y, 109, 45, marked ? 'mint' : 'paper', k === cursor ? 'orange' : marked ? 'teal' : 'line', 5)
        + txt(x + 54, y + 28, a + ' → ' + b, 16, 'ink', marked ? 700 : 520);
    }).join('');
    return label(209, 61, '乙选 A1 或 A2') + cells + label(62, 107, '甲 A1') + label(62, 160, '甲 A2');
  }

  add('enumeration', 'practice', '枚举', 'Enumeration',
    '先规定输入范围，把范围里的每一种可能都列出来，再依次测试。',
    [
      ['算出全部组合', '甲和乙按顺序各选一次，每人只能选 A1 或 A2。两个选择乘两个选择，共四种。'],
      ['依次试第一行', '先试甲 A1、乙 A1，再试甲 A1、乙 A2。每种组合开始前都恢复两个空座。'],
      ['接着试第二行', '把甲的选择改成 A2，依次搭配乙选 A1 和乙选 A2。'],
      ['核对清单', '本例的四种有序组合各试一次。甲 A1、乙 A2 与甲 A2、乙 A1 算两种输入。']
    ], (i, t) => {
      const count = i === 0 ? 0 : i === 1 ? (t < .5 ? 1 : 2) : i === 2 ? (t < .5 ? 3 : 4) : 4;
      const visits = combos.map((_, j) => Number(j < count));
      return matrix(visits, count - 1) + rect(371, 62, 281, 132, 'cream', 'gold')
        + label(511, 93, '本轮范围') + txt(511, 127, '2 × 2 ＝ 4 组', 24, 'ink', 720)
        + txt(511, 166, '已试 ' + count + ' / 4 组', 18, 'teal', 690)
        + rect(106, 203, 214, 8, 'paper', 'line', 4)
        + (count ? rect(106, 203, 214 * count / 4, 8, 'teal', 'teal', 4) : '')
        + note(['每组开始前，两座都空着', '甲固定选 A1，乙有两种选择', '甲固定选 A2，乙还有两种选择', '四种组合全部试过'][i]);
    });

  add('random', 'practice', '随机测试', 'Random Testing',
    '从允许的输入里随机抽取一组来测。下一次抽取可以重复，也可能一直漏掉某些组合。',
    [
      ['准备抽样范围', '每轮恢复 A1、A2 两个空座，再从甲和乙的四种选座组合里随机抽一组。'],
      ['抽第一组', '这次抽到「甲 A1、乙 A2」。按这个顺序测试，记下实际抽到的输入。'],
      ['可能重复', '第二轮恰好又抽到「甲 A1、乙 A2」。总共试了两轮，只覆盖一种组合。'],
      ['统计不同组合', '第三轮抽到「甲 A2、乙 A2」。三轮覆盖两种组合，另外两种还没试。']
    ], (i, t) => {
      const draws = [1, 1, 3];
      const done = i > 0 && t < .4 ? i - 1 : i;
      const chosen = draws.slice(0, done), visits = combos.map((_, k) => chosen.filter(v => v === k).length);
      return matrix(visits, chosen.at(-1))
        + txt(493, 62, '本次抽样记录', 18, 'ink', 700)
        + draws.map((k, j) => {
          const y = 80 + j * 40;
          return label(396, y + 23, '第 ' + (j + 1) + ' 轮') + (j < i ? reveal(j + 1, i, t, tag(444, y, 174, combos[k].join(' → '), j === 1 ? 'orange' : 'teal')) : line(445, y + 22, 616, y + 22, 'line', 1, true));
        }).join('') + note(['每次都从同样的四组里抽', '抽到第一组输入', '抽了两次，输入相同', '3 次抽取，只试到 2 种不同组合'][i]);
    });

  add('stateful', 'practice', '有状态测试', 'Stateful Testing',
    '让系统记住前面发生过什么，再连续执行操作。相同的下一步可能因当前状态不同而得到不同结果。',
    [
      ['从相同状态开始', '对比两轮测试。两轮都从甲已经买到 18:00 场 A2 开始。'],
      ['让历史分叉', '第一轮甲留着票，A2 仍已售。第二轮甲先成功退票，A2 恢复为空座。'],
      ['让乙做相同的事', '在两轮里，乙都请求购买同一场次的 A2。测试过程中保留上一操作留下的座位状态。'],
      ['比较两次答复', '第一轮系统拒绝乙，因为甲仍占座。第二轮乙能买到票，因为此前的退票释放了 A2。']
    ], (i, t) => {
      const histories = [['甲保留票', '已售', '乙买失败'], ['甲先退票', '空座', '乙买成功']];
      return histories.map(([change, state, result], k) => {
        const y = 55 + 98 * k, open = k === 1 && i >= 1;
        const affected = i >= 1 ? state : '已售';
        return rect(48, y, 625, 79, k ? 'paper' : 'cream', 'line', 8)
          + txt(85, y + 46, '第' + (k ? '二' : '一') + '轮', 17, 'muted', 620)
          + txt(180, y + 46, i >= 1 ? change : '甲已购票', 19, 'ink', 680)
          + arrow(243, y + 39, 287, y + 39, 'muted')
          + fade(i === 1 ? .4 + .6 * t : 1, tag(302, y + 24, 103, 'A2 ' + affected, affected === '已售' ? 'orange' : 'teal'))
          + reveal(2, i, t, arrow(419, y + 39, 459, y + 39, 'teal') + txt(517, y + 45, i < 3 ? '乙买 A2' : result, 18, 'ink', 680))
          + reveal(3, i, t, icon(open ? 'check' : 'cross', 619, y + 39, 38, open ? 'teal' : 'orange'));
      }).join('') + note(['起点相同：甲已买到 A2', '甲退不退票，留下不同的状态', '同样的输入：乙买 A2', '历史不同，下一次购票结果也不同'][i]);
    });

  add('model', 'practice', '参考模型', 'Reference Model',
    '另写一份按规则工作的简化模型，让它独立推算预期，再与真实系统逐步对照。',
    [
      ['单独做张座位表', '纸上记一个 A2。空座可卖，卖出就标为已售，成功退票就改为空座。这些规则独立于售票系统。'],
      ['给两边相同的购票操作', '甲买 A2。按纸面规则应成功且座位变已售。实际售票系统也显示已售。'],
      ['给两边相同的退票操作', '甲成功退票。纸上的规则推算 A2 变为空座。实际系统却仍显示已售。'],
      ['对照差异', '纸面模型推算乙现在能买 A2。实际系统拒绝乙。记录这串操作，检查退票后座位为何没有释放。']
    ], (i, t) => {
      const actual = ['空座', '已售', '已售', '仍显示已售'][i], exp = ['空座', '已售', '空座', '乙买到票'][i];
      const cols = [[56, '纸面模型', exp, i === 3 ? '预测：乙能买到' : '按纸面规则推算'], [388, '售票系统', actual, i === 3 ? '实测：拒绝乙' : '读取实际结果']];
      return cols.map(([x, title, state, detail], k) => {
        const mismatch = k === 1 && i >= 2;
        return rect(x, 42, 275, 164, mismatch ? 'peach' : k ? 'paper' : 'cream', mismatch ? 'orange' : k ? 'line' : 'gold', 9)
          + txt(x + 19, 71, title, 18, 'ink', 710, 'start') + line(x + 15, 83, x + 259, 83)
          + icon(k ? 'terminal' : 'receipt', x + 48, 126, 48, k ? 'teal' : 'orange')
          + fade(.35 + t * .65, tag(x + 92, 107, 153, 'A2 · ' + state, state.includes('已售') ? 'orange' : 'teal'))
          + txt(x + 137, 183, detail, 16, mismatch ? 'orange' : 'muted', 620);
      }).join('') + (i >= 2 ? icon('cross', 359, 130, 32, 'orange') : txt(360, 137, '＝', 24, 'teal', 720))
        + note(['按影院规则建模，两边都从空座开始', '甲购票：两个结果一致', '甲退票：预期空座，系统仍显示已售', '同样的操作序列，找到了分歧'][i]);
    });

  add('idempotent', 'practice', '幂等性', 'Idempotency',
    '同一请求即使重复处理，最终业务效果也和处理一次相同。例如，同一笔订单重试，仍只有原来那张票。',
    [
      ['提交 52 号订单', '甲第一次提交订单 52，购买 18:00 场 A2。影院为这笔订单生成 001 号有效票。'],
      ['回执在途中丢失', '影院已出票，但手机没有收到成功回执。甲看到的是等待状态，影院账本已有记录。'],
      ['用原单号重试', '手机把同一个 52 号订单再发一次。影院按单号查到已有票号 001。'],
      ['核对最终效果', '影院将原来的 001 号票发回手机。两次请求，只生成一张有效票，无须再占一个座。']
    ], (i, t) => {
      const attempts = i >= 2 ? 2 : 1;
      return rect(49, 50, 249, 153, 'paper', 'line', 9) + txt(66, 79, '手机提交记录', 18, 'ink', 720, 'start')
        + line(62, 91, 284, 91) + txt(73, 120, '第 1 次', 16, 'muted', 550, 'start') + tag(160, 99, 116, '订单 52')
        + (attempts === 2 ? reveal(2, i, t, txt(73, 168, '第 2 次', 16, 'muted', 550, 'start') + tag(160, 147, 116, '订单 52')) : '')
        + arrow(311, 123, 361, 123, 'teal') + rect(373, 50, 295, 153, 'cream', 'gold', 9)
        + txt(390, 79, '影院账本', 18, 'ink', 720, 'start') + line(387, 91, 652, 91, 'gold')
        + label(429, 123, '订单 52') + fade(i === 0 ? t : 1, ticket(491, 102))
        + (i === 1 ? fade(t, tag(77, 147, 195, '成功回执丢失', 'orange')) : '')
        + (i === 3 ? fade(t, icon('check', 461, 152, 31, 'teal')) : '')
        + note(['初次提交，生成 001 号票', '手机等待，影院却已经出票', '原单重试，命中同一笔出票记录', '2 次提交 · 1 笔订单 · 1 张有效票'][i]);
    });

  add('example', 'practice', '基于示例的测试', 'Example-Based Testing',
    '先选好一组具体输入和它的预期答案，再运行程序，逐项核对实际结果。',
    [
      ['固定一个例子', '选择两张原价票，每张 40 元，没有优惠和额外费用。这个例子只检查这样的输入。'],
      ['先写预期答案', '先算出 2 × 40 = 80，把「应付 80 元」写成这个例子的预期答案。'],
      ['运行这个例子', '把相同的票数和单价交给计价系统，读取系统实际返回的应付金额。'],
      ['核对两个值', '本轮实际报价 80 元，与预期相同，这个例子通过。要测折扣票，可以另写有具体答案的例子。']
    ], (i, t) => {
      return txt(151, 57, '给定输入', 18, 'ink', 700)
        + icon('ticket', 121, 108, 62, 'teal') + icon('ticket', 181, 108, 62, 'teal')
        + txt(150, 163, '2 张 × 40 元', 22, 'ink', 680)
        + arrow(242, 126, 297, 90, 'muted') + arrow(242, 126, 297, 165, 'muted')
        + rect(308, 59, 265, 60, 'cream', 'gold') + label(365, 96, '预期金额')
        + reveal(1, i, t, txt(500, 99, '80 元', 23, 'ink', 720))
        + rect(308, 138, 265, 60, 'paper', 'line') + label(365, 175, '实际金额')
        + reveal(2, i, t, txt(500, 179, '80 元', 23, 'ink', 720))
        + reveal(3, i, t, icon('check', 624, 137, 53, 'teal'))
        + note(['两张原价票，每张 40 元', '预期答案先写好', '对具体输入实际计价', '80 元等于 80 元，本例通过'][i]);
    });

  add('fault', 'practice', '故障注入', 'Fault Injection',
    '在指定环节人为制造一次可控故障，观察系统能否按约定处理或恢复。',
    [
      ['选定故障点', '测试环境里，让甲提交 52 号订单。仅打算丢掉从影院返回手机的第一条出票回执。'],
      ['订单先成功', '影院已为订单 52 生成 001 号有效票，此时请求已处理。'],
      ['主动丢掉回执', '在回程拦下成功回执，模拟网络丢消息。手机等待超时，影院的出票记录仍然存在。'],
      ['恢复后验证', '恢复回程，让手机用原单 52 重试。核对它收到 001 号票，且影院账本中这笔订单只有一张有效票。']
    ], (i, t) => {
      const left = 117, right = 597, upper = 101, lower = 173;
      let network = icon('phone', left, 131, 73, 'teal') + icon('server', right, 131, 79, 'teal')
        + label(left, 207, '甲的手机') + label(right, 207, '影院服务')
        + arrow(170, upper, 541, upper, 'teal') + label(355, 84, i === 3 ? '原单 52 重试' : '提交订单 52')
        + (i === 2 ? line(541, lower, 366, lower, 'orange', 2.5) + line(334, lower, 174, lower, 'muted', 1.5, true) : arrow(541, lower, 172, lower, 'muted'));
      if (i === 0) network += dot(mix(174, 538, t), upper);
      if (i === 1) network += fade(t, tag(506, 40, 171, '票号 001 已生成'));
      if (i === 2) network += dot(mix(536, 364, t), lower, 'orange') + fade(t, icon('cross', 350, lower, 42, 'orange'));
      if (i === 3) network += dot(mix(536, 176, t), lower) + label(354, 204, '返回原票 001');
      return network + note(['故障点选在返回手机的路上', '先确认影院已成功出票', '在回程丢一条消息，手机超时', '恢复网络后，核对收票和账本'][i]);
    });
})();
