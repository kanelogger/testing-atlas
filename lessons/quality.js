(function () {
  'use strict';

  const { txt, rect, line, arrow, icon, group } = window.Art;
  const clamp = n => Math.max(0, Math.min(1, n));
  const mix = (a, b, amount) => a + (b - a) * amount;
  const phase = (time, start, duration = 1) => clamp((time - start) / duration);
  const fade = (opacity, svg) => '<g opacity="' + clamp(opacity) + '">' + svg + '</g>';
  const caption = (x, y, label) => txt(x, y, label, 16, 'muted', 550);
  const panel = (x, y, w, h, fill = 'paper') => rect(x, y, w, h, fill, 'line', 12);
  const title = (x, y, label) => txt(x, y, label, 21, 'ink', 740);
  const pill = (x, y, w, label, fill = 'mint', color = 'teal') =>
    rect(x, y, w, 31, fill, fill, 8) + txt(x + w / 2, y + 21, label, 16, color, 680);
  const lesson = (id, category, name, en, def, steps, draw) =>
    window.LESSONS.push({ id, group: category, name, en, def, steps, draw });

  lesson('uat', 'acceptance', '用户验收测试', 'User Acceptance Testing',
    '让使用系统的业务方按事先约定的规则办一件事，决定是否接受交付。',
    [
      ['经理拿出退票规则', '这家影院规定，开场前 2 小时退票可退全款。经理用这条约定作为验收标准。'],
      ['按日常流程退票', '经理拿一张 40 元的测试票，在离开场还有 3 小时时申请退票。'],
      ['核对退款凭证', '测试账单显示退回 40 元。经理把实际金额与应退的 40 元逐项对照。'],
      ['记录验收结果', '这一项满足影院的约定，经理在退票条目上签收。其他条目仍需分别验收。']
    ], (i, t) => {
      const time = i + t;
      const slip = phase(time, 1);
      let art = panel(37, 34, 280, 215, 'cream') + title(177, 70, '影院的退票约定');
      art += line(62, 86, 292, 86) + caption(177, 119, '距开场至少 2 小时') + txt(177, 164, '应退 40 元', 30, 'ink', 750);
      art += pill(98, 187, 158, '影院经理核对', 'paper', 'ink');
      art += panel(395, 34, 287, 215) + title(538, 70, '本次测试订单');
      art += caption(538, 104, '票价 40 元 · 距开场 3 小时');
      art += fade(1 - phase(time, 2), icon('ticket', mix(438, 556, slip), 152, 57, 'orange'));
      art += fade(phase(time, 2), txt(538, 163, '实退 40 元', 30, 'teal', 750));
      art += fade(phase(time, 3), pill(476, 192, 124, '经理已签收'));
      art += fade(phase(time, 0), arrow(328, 142, 382, 142, 'teal'));
      return art;
    });

  lesson('alpha', 'acceptance', '阿尔法测试（内测）', 'Alpha Testing',
    '在开发方能控制的环境里，请内部人员或受邀者先试用产品。',
    [
      ['在测试场里排练', '开发团队准备一场模拟放映，邀请两名票务员，各用一台终端操作。'],
      ['同时点选 A2', '两名票务员都选中 A2。团队可以在现场看到两次请求的处理结果。'],
      ['看第二台的提示', '甲拿到了座位。乙收到“已被选走”的提示后，改选旁边的 A3。'],
      ['对照座位清单', '团队核对出票记录，确认甲拿到 A2、乙拿到 A3，两张票各有座位。']
    ], (i, t) => {
      const time = i + t, converge = phase(time, 1), alternate = phase(time, 2);
      let art = title(360, 51, '开发方测试场 · 两名票务员') + line(70, 72, 650, 72);
      art += icon('terminal', 96, 139, 85) + caption(96, 207, '甲的终端');
      art += icon('terminal', 624, 139, 85, 'orange') + caption(624, 207, '乙的终端');
      art += rect(260, 111, 79, 77, time >= 2 ? 'mint' : 'cream', 'teal', 13) + title(300, 158, 'A2');
      art += rect(378, 111, 79, 77, time >= 3 ? 'peach' : 'paper', 'orange', 13) + title(418, 158, 'A3');
      art += fade(phase(time, 0), arrow(155, 134, mix(159, 255, converge), 134));
      art += fade(converge, arrow(561, 99, mix(311, 425, alternate), 107, 'orange'));
      if (i >= 2) art += pill(164, 223, 130, '甲已获 A2');
      if (i >= 2) art += fade(phase(time, 2, 0.5), pill(403, 223, 155, i === 2 ? '乙改选 A3' : '乙已获 A3', 'peach', 'ink'));
      art += fade(phase(time, 3), icon('check', 276, 195, 28) + icon('check', 451, 195, 28, 'orange'));
      return art;
    });

  function handset(x, y, w, h, fill, inner) {
    return group(x, y, rect(0, 0, w, h, 'ink', 'ink', 12)
      + rect(4, 5, w - 8, h - 10, fill, fill, 9) + line(w / 2 - 7, 12, w / 2 + 7, 12, 'muted', 2)
      + inner + line(w / 2 - 8, h - 10, w / 2 + 8, h - 10, 'muted', 2));
  }

  lesson('beta', 'acceptance', '贝塔测试（外测）', 'Beta Testing',
    '先向一部分外部用户开放，让他们在平常的使用环境里试用并反馈。',
    [
      ['向部分观众开放', '影院把试用资格发给三位观众。他们都使用自己的手机。'],
      ['在各自的环境订票', '三人分别在家中、地铁和影院大堂下单，手机和网络条件各不相同。'],
      ['收集现场反馈', '地铁里的观众发来一条反馈，描述付款后在哪个页面找不到票。'],
      ['带回团队核对', '团队把这条反馈登记为待核实问题，保留设备、地点和实际看到的页面。']
    ], (i, t) => {
      const time = i + t, send = phase(time, 2), log = phase(time, 3);
      let art = '';
      ['家中', '地铁', '影院'].forEach((place, index) => {
        const x = 44 + index * 120;
        const inner = icon('ticket', 45, 59, 45, index === 1 ? 'orange' : 'teal') +
          fade(phase(time, 1 + index * 0.15, 0.55), txt(45, 104, index === 1 ? '找票？' : '已出票', 15, 'ink', 670));
        art += fade(0.25 + 0.75 * phase(time, index * 0.16, 0.6), handset(x, 58, 90, 133, 'paper', inner));
        art += caption(x + 45, 221, place);
      });
      art += panel(452, 56, 227, 162, 'cream') + title(565, 93, '团队反馈箱');
      art += fade(send * (1 - log), group(mix(207, 506, send), mix(42, 129, send), pill(0, 0, 111, '找不到票', 'peach', 'ink')));
      art += fade(log, icon('receipt', 491, 149, 50) + txt(531, 143, '地铁 · 手机', 17, 'ink', 640, 'start')
        + txt(531, 172, '问题待核实', 16, 'teal', 650, 'start'));
      return art;
    });

  lesson('oat', 'acceptance', '运行验收测试', 'Operational Acceptance Testing',
    '由运维人员演练备份、恢复等日常工作，确认出故障后影院还能继续营业。',
    [
      ['留下可核对的备份', '测试场次已售 A1、A2 两个座位。运维人员备份订单，并记录这两个座位。'],
      ['演练服务中断', '运维人员在演练环境模拟中断。售票暂停，但备份中的两条订单仍然可用。'],
      ['从备份恢复', '把备份还原到恢复环境，逐条核对订单与已售座位，防止同一座位再次售出。'],
      ['继续卖下一张票', '确认 A1 和 A2 都已占用，再售出旁边的 A3，证明恢复后的系统可以继续营业。']
    ], (i, t) => {
      const time = i + t;
      let art = panel(38, 45, 230, 187, 'cream') + title(153, 81, '订单备份') + line(59, 96, 248, 96);
      ['A1', 'A2'].forEach((s, k) => { art += fade(phase(time, k * 0.2, 0.55), icon('receipt', 91, 128 + k * 47, 33) + txt(159, 135 + k * 47, s + ' 已售', 18)); });
      art += arrow(282, 140, 340, 140) + panel(356, 45, 327, 187) + title(520, 81, '售票系统');
      ['A1', 'A2', 'A3'].forEach((s, k) => {
        const active = k < 2 ? (i === 1 ? 1 - t : i === 2 ? phase(time, 2 + k * 0.28, 0.62) : 1) : phase(time, 3);
        const x = 382 + 93 * k;
        art += rect(x, 102, 86, 64, 'paper', 'line', 9) + fade(active, rect(x, 102, 86, 64, 'mint', 'teal', 9)) + txt(x + 43, 142, s, 23);
      });
      art += pill(432, 181, 176, ['可核对两张订单', '售票暂停', '正在核对座位', t < 0.8 ? '试售 A3' : 'A3 已成功售出'][i], i === 1 ? 'peach' : 'mint', i === 1 ? 'ink' : 'teal');
      return art;
    });

  lesson('performance', 'performance', '性能测试', 'Performance Testing',
    '给售票系统一定数量的工作，测量观众要等多久，以及系统能处理多少订单。',
    [
      ['给系统同一批订单', '让测试观众按同一种方式买票，约定从提交订单开始计时。'],
      ['量一位观众等多久', '一位观众提交后，过了 2 秒收到票。这个样本的响应时间就是 2 秒。'],
      ['数一分钟出了几张', '再观察整个售票系统，数一个完整的分钟里一共成功出了多少张票。'],
      ['把两种结果分开读', '示例中这一单等了 2 秒，全系统一分钟出了 24 张票。两项指标回答不同问题。']
    ], (i, t) => {
      const time = i + t, wait = phase(time, 1), tickets = Math.round(24 * phase(time, 2));
      let art = panel(39, 43, 300, 197, 'cream') + title(189, 82, '一位观众等多久') + panel(379, 43, 300, 197) + title(529, 82, '全系统一分钟出几张');
      art += icon('clock', 121, 150, 70, 'orange') + txt(228, 160, (wait * 2).toFixed(1) + ' 秒', 31, 'ink', 740);
      art += caption(189, 209, i < 2 ? '从提交到收到票' : '这笔订单的响应时间');
      for (let n = 0; n < 24; n++) {
        const x = 404 + (n % 12) * 21, y = 105 + Math.floor(n / 12) * 23;
        art += rect(x, y, 15, 15, n < tickets ? 'teal' : 'cream', n < tickets ? 'teal' : 'line', 3);
      }
      art += txt(529, 194, tickets + ' 张 / 分', 27, 'teal', 740) + fade(phase(time, 3), txt(529, 220, '每个方块代表一张票', 15, 'muted'));
      art += fade(1 - phase(time, 1), icon('ticket', mix(55, 91, phase(time, 0)), 216, 30));
      return art;
    });

  // Samples are indexed by the four teaching steps. Keep the endpoint visible when playback is paused.
  function sampleAt(samples, time) {
    const next = samples.findIndex(point => point[0] >= time);
    if (next <= 0) return next === 0 ? samples[0][1] : samples[samples.length - 1][1];
    const [a, v] = samples[next - 1], [b, w] = samples[next];
    return mix(v, w, (time - a) / (b - a));
  }

  function chart(spec, time) {
    const x = n => 88 + n * 88, y = n => 202 - n / spec.max * 122;
    let art = txt(49, 48, spec.yLabel, 16, 'ink', 670, 'start');
    if (spec.band) {
      const [low, high] = spec.band;
      art += rect(88, y(high), 352, y(low) - y(high), 'mint', 'mint', 0);
    }
    spec.ticks.forEach(n => { art += line(88, y(n), 440, y(n), 'line', 1, true) + txt(77, y(n) + 5, String(n), 14, 'muted', 500, 'end'); });
    art += line(88, 76, 88, 202, 'muted') + line(88, 202, 440, 202, 'muted');
    spec.xLabels.forEach(([position, label]) => { art += txt(x(position), 228, label, 15, 'muted'); });
    if (spec.limit) art += line(88, y(spec.limit), 440, y(spec.limit), 'orange', 2, true);
    const shown = spec.samples.filter(p => p[0] < time).concat([[time, sampleAt(spec.samples, time)]]);
    for (let n = 1; n < shown.length; n++) {
      const [a, b] = shown[n - 1], [c, d] = shown[n];
      art += line(x(a), y(b), x(c), y(d), spec.color || 'teal', 4);
    }
    const endY = y(sampleAt(spec.samples, time));
    art += rect(x(time) - 5, endY - 5, 10, 10, spec.color || 'teal', 'paper', 5);
    return art;
  }

  function meter(x, y, w, fraction, color) {
    const fill = clamp(fraction) * w;
    return rect(x, y, w, 9, 'cream', 'line', 4) + (fill > 0 ? rect(x, y, fill, 9, color, color, 4) : '');
  }

  function readout(head, value, detail, fraction, color = 'teal') {
    return panel(471, 59, 213, 162) + title(578, 94, head) + txt(578, 147, value, 29, color, 740)
      + meter(496, 163, 164, fraction, color) + caption(578, 201, detail);
  }

  const loadProfile = { yLabel:'同时购票人数', max:120, ticks:[0,60,120], band:[70,90],
    xLabels:[[0,'0 分'],[2,'10 分'],[4,'20 分']], samples:[[0,0],[0.45,42],[1,70],[1.4,83],[1.9,75],[2.45,88],[2.9,77],[3.45,86],[4,81]] };
  lesson('load', 'performance', '负载测试', 'Load Testing',
    '按预计会出现的客流售票，检查系统在日常忙碌程度下是否达标。',
    [
      ['定下周末的目标', '假设影院周末通常有 70 至 90 人同时买票，要求平均等待不超过 2 秒。'],
      ['升到预计客流', '让模拟观众逐渐进入系统。图上的绿色区间代表预计的周末客流。'],
      ['在日常范围内波动', '让同时买票的人数在区间内上下变化，逐段记录平均出票用时。'],
      ['对照等待标准', '最后一个时间段约有 81 人同时购票，平均等 1.6 秒。各段示例记录都在 2 秒以内。']
    ], (i, t) => {
      const time = i + t, latency = sampleAt([[0,0],[1,1.2],[2,1.5],[3,1.7],[4,1.6]], time);
      return chart(loadProfile, time) + readout('平均等待', latency.toFixed(1) + ' 秒', '目标不超过 2 秒', latency / 2)
        + txt(262, 261, '绿色区间表示周末预计有 70–90 人同时购票', 16, 'teal');
    });

  const stressProfile = { yLabel:'同时购票人数', max:180, ticks:[0,100,180], limit:100, color:'orange',
    xLabels:[[0,'开始'],[2,'继续加人'],[4,'降回平时']], samples:[[0,40],[0.35,40],[0.42,80],[1.1,80],[1.17,115],[1.9,115],[1.97,140],[2.55,140],[2.62,165],[3.12,165],[3.55,60],[4,60]] };
  lesson('stress', 'performance', '压力测试', 'Stress Testing',
    '逐渐把客流推过预计上限，找出系统何时变慢、出错，以及减压后能否恢复。',
    [
      ['从正常客流开始', '影院预计高峰约有 100 人同时购票。先让 80 人购票，记录正常状态。'],
      ['一档一档加人', '越过 100 人后继续提升人数。模拟记录开始出现较长等待。'],
      ['观察超载的后果', '当 165 人同时买票，示例中每 100 笔订单有 8 笔失败。记录当时的客流和失败比例。'],
      ['降压后再观察', '把客流降到 60 人，再采样一批订单，确认本次失败率回到零。']
    ], (i, t) => {
      const time = i + t, failed = sampleAt([[0,0],[1.8,0],[2.15,2],[3,8],[3.35,8],[3.85,0],[4,0]], time);
      return chart(stressProfile, time) + readout('订单失败率', Math.round(failed) + '%', '每 100 笔中的失败数', failed / 10, 'orange')
        + txt(263, 261, '橙色虚线表示预计高峰 100 人', 16, 'muted');
    });

  const spikeProfile = { yLabel:'同时购票人数', max:200, ticks:[0,100,200], color:'orange',
    xLabels:[[0,'0 秒'],[2,'30 秒'],[4,'60 秒']], samples:[[0,24],[1.07,24],[1.24,185],[1.88,185],[2.06,24],[4,24]] };
  lesson('spike', 'performance', '尖峰测试', 'Spike Testing',
    '突然涌入一大批观众，再让人流骤降，观察系统能否扛住突变、多久恢复。',
    [
      ['记录平时的队伍', '开票前有 24 人同时购票，待出票队列为空。'],
      ['让人流突然冲高', '开票信号一到，人数很快升到 185 人。系统来不及处理的订单进入队列。'],
      ['人流回落后看队列', '购票人数很快跌回 24 人，先前积压的订单还在陆续处理。'],
      ['找出恢复的时刻', '示例中第 55 秒队列清空。对照约第 31 秒结束的客流尖峰，恢复大约花了 24 秒。']
    ], (i, t) => {
      const time = i + t, queued = sampleAt([[0,0],[1.15,0],[1.9,36],[2.06,36],[3,14],[55/15,0],[4,0]], time);
      let queue = '';
      for(let n = 0; n < 8; n++) queue += rect(492 + (n % 4) * 45, 151 + Math.floor(n / 4) * 20, 33, 13, queued > n * 4.5 ? 'orange' : 'cream', 'line', 3);
      return chart(spikeProfile, time) + panel(471, 59, 213, 162) + title(578, 94, '待出票队列')
        + txt(578, 132, Math.round(queued) + ' 笔', 28, 'ink', 740) + queue + caption(578, 206, '等系统处理的订单')
        + txt(262, 261, '从开票前开始计时', 16, 'muted');
    });

  const longProfile = { yLabel:'平均出票用时（秒）', max:3, ticks:[0,1.5,3], limit:2, color:'teal',
    xLabels:[[0,'0 小时'],[2,'6 小时'],[4,'12 小时']], samples:[[0,1],[0.5,1.05],[1,1.03],[1.5,1.15],[2,1.28],[2.4,1.42],[2.9,1.68],[3.3,2.03],[3.6,2.22],[4,2.4]] };
  lesson('endurance', 'performance', '耐久测试', 'Endurance Testing',
    '让系统长时间承受相近的客流，观察它会不会越跑越慢或逐渐出错。',
    [
      ['固定同时购票人数', '让 80 人持续买票，每售出一张就有新的订单补进来。起初平均约 1 秒出票。'],
      ['连续跑几个小时', '保持相同客流，定时取样。图中每次记录的都是这一段时间的平均出票用时。'],
      ['查看长期变化', '买票人数一直是 80 人，出票用时却逐渐增加。短时间内很难看到这段趋势。'],
      ['核对一天的记录', '第 12 小时平均出票用时变成 2.4 秒，已超过 2 秒目标。把变慢的时段交给团队排查。']
    ], (i, t) => {
      const time = i + t;
      return chart(longProfile, time) + readout('持续运行时间', (3 * time).toFixed(1) + ' 小时', '全程 80 人同时购票', time / 4)
        + txt(261, 261, '橙色虚线表示 2 秒的平均出票目标', 16, 'muted');
    });

  lesson('scalability', 'performance', '可扩展性测试', 'Scalability Testing',
    '改变服务器等资源的数量，在相同服务要求下比较系统能多处理多少订单。',
    [
      ['先测两台服务器', '使用 2 台相同的服务器，逐渐加人，找出平均等待不超过 2 秒时的每分钟出票量。'],
      ['记下第一组容量', '在相同类型的订单下，2 台服务器每分钟能出 120 张票，把它作为比较起点。'],
      ['加到四台再测', '换成 4 台相同服务器，用同样的订单和 2 秒等待标准重新测量。'],
      ['比较增加的容量', '示例中每分钟由 120 张增至 210 张，增加 75%。服务器数量翻倍，实际增量由测量得出。']
    ], (i, t) => {
      const time = i + t;
      let art = title(360, 54, '同一要求 · 平均等候不超过 2 秒');
      [2,4].forEach((count, row) => {
        const top = 83 + row * 79, show = row ? phase(time, 2) : phase(time, 0);
        const value = (row ? 210 : 120) * phase(time, row ? 3 : 1);
        art += txt(54, top+40, count + ' 台', 17, 'ink', 680, 'start');
        for (let n = 0; n < count; n++) art += fade(0.12 + 0.88 * show, icon('server', 135 + 35 * n, top+33, 34));
        art += rect(285, top + 18, 245, 28, 'cream', 'line', 5);
        if(value > 0) art += rect(285, top + 18, value / 210 * 245, 28, row ? 'teal' : 'orange', row ? 'teal' : 'orange', 5);
        art += txt(552, top + 40, Math.round(value) + ' 张 / 分', 19, row ? 'teal' : 'ink', 720, 'start');
      });
      return art + fade(phase(time, 3), pill(257, 231, 206, '每分钟多售 90 张'));
    });

  lesson('security', 'security', '安全测试', 'Security Testing',
    '按影院的权限规则核对谁能看数据、谁能做操作，检查订单有没有受到保护。',
    [
      ['认清当前身份', '这次用测试观众甲登录。这里有两份模拟订单，一份属于甲，另一份属于乙。'],
      ['查看自己的票', '甲打开自己的订单，系统显示场次和座位，符合影院的规则。'],
      ['核对他人的订单', '核对同一身份面对乙的订单时的结果。系统应保护乙的订单内容。'],
      ['逐项比较结果', '甲自己的票可见、乙的订单内容受保护。这两个结果分别符合本例的权限规则。']
    ], (i, t) => {
      const time = i + t, own = phase(time, 1), other = phase(time, 2);
      let art = panel(35, 62, 167, 154, 'cream') + icon('person', 118, 118, 57)
        + title(118, 176, '测试观众甲') + fade(phase(time, 0), txt(118, 200, '已登录', 15, 'teal', 680));
      art += line(204, 138, 230, 138, 'muted') + line(230, 84, 230, 187, 'muted')
        + arrow(230, 84, 257, 84) + arrow(230, 187, 257, 187);
      [ ['甲的订单',65], ['乙的订单',170] ].forEach(([label,y], index) => {
        const state = index ? other : own;
        art += panel(271,y-22,404,83) + icon('ticket',307,y+20,49,index ? 'orange' : 'teal')
          + txt(347,y+16,label,19,'ink',720,'start');
        art += txt(347,y+43,index ? '属于另一位观众' : '属于当前观众',15,'muted',550,'start');
        const x = 512, mask = index ? state : 1 - state;
        art += index ? fade(other, icon('shield', 578, y + 18, 41)) : fade(own, txt(578,y+28,'A2 · 19:30',19,'teal',720));
        if(index) art += fade(other, txt(578,y+49,'内容受保护',14,'teal',680));
        if(!index) art += fade(mask, line(x+20,y+19,x+114,y+19,'line',7));
      });
      return art + fade(phase(time,3), pill(271,238,270,'两项结果均符合权限规则'));
    });

  lesson('vulnerability', 'security', '漏洞测试', 'Vulnerability Testing',
    '有系统地寻找可能削弱保护的地方，给团队留下可核实、可修复的问题清单。',
    [
      ['列出该保护的资料', '以模拟订单的姓名和座位信息为例，列出哪些资料只应该对指定人员可见。'],
      ['按清单检查', '检查三个展示位置的保护情况，分别记录订单页、票根样张和测试报表的核对结果。'],
      ['标记可疑项', '测试报表的可见范围与约定不符。团队把这一项标成疑似资料暴露，交给负责人核实。'],
      ['修复后再核对', '负责人缩小了报表可见范围。复查时再把这一项与原规则比较，并登记复查结果。']
    ], (i,t) => {
      const time = i + t;
      const labels = ['订单页','票根样张','测试报表'];
      let art = title(364, 52, '保护清单 · 模拟订单资料');
      labels.forEach((label,k) => {
        const x = 46 + k * 212, check = phase(time, 1 + k * 0.26, 0.46);
        const issue = k === 2 && i >= 2, fixed = issue && i === 3 && t > 0.55;
        art += panel(x, 75, 195, 146, issue && !fixed ? 'peach' : 'paper');
        art += icon(k === 0 ? 'phone' : k === 1 ? 'ticket' : 'receipt',x+97,114,50,k === 2 ? 'orange' : 'teal');
        art += title(x+97,160,label);
        const state = !issue ? (k < 2 ? '符合规则' : '待核实') : fixed ? '复查通过' : '疑似暴露';
        art += fade(check,pill(x+36,174,123,state, k === 2 && !fixed ? 'cream':'mint',k === 2 && !fixed ? 'ink':'teal'));
      });
      const scan = phase(time, 1);
      art += fade((1 - phase(time, 2)) * phase(time,0),icon('search',mix(99,600,scan),228,45,'orange'));
      return art + fade(phase(time,3),txt(360,257,'已按原规则重新核对报表可见范围',16,'teal'));
    });

  lesson('penetration', 'security', '渗透测试', 'Penetration Testing',
    '由获授权的团队在约定范围内模拟攻击，验证已知疑点实际会影响哪些资料或业务。',
    [
      ['先划定授权范围', '影院只授权核验演练场中的模拟订单，并约定允许的操作与停止条件。'],
      ['写清待验证的影响', '团队要确认一个疑点，一个模拟观众的订单资料，会不会对另一个模拟观众可见？'],
      ['记录实际影响', '在约定范围内核验后，团队记录本例实际可见的是模拟座位号，并把其他影响列为未验证。'],
      ['按证据提交结论', '报告写明授权范围、已确认的影响和仍待确认的事项，交给影院安排修复与复查。']
    ], (i,t) => {
      const time = i + t;
      let art = panel(38,55,382,174,'cream') + title(229,89,'影院批准的演练范围');
      art += rect(60,104,338,105,'paper','teal',9) + icon('shield',100,154,54)
        + txt(138,142,'只用模拟订单',19,'ink',700,'start')
        + txt(138,174,'按约定的条件停止',16,'muted',560,'start');
      art += line(68,105,68+322*phase(time,0,0.7),105,'teal',3)
        + line(398,112,398,112+86*phase(time,0.7,0.3),'teal',3);
      art += fade(phase(time,1),arrow(425,144,464,144,'orange'));
      art += panel(477,55,203,174) + title(579,89,'影响记录');
      art += fade(phase(time,1),txt(578,126,'订单资料可见？',17,'ink',640));
      art += fade(phase(time,2),pill(493,143,171,'座位号 · 已确认','peach','ink'));
      art += fade(phase(time,3),txt(578,203,'其他影响 · 未验证',16,'muted',620));
      return art + fade(phase(time,0),txt(228,256,'仅使用这组已授权的测试资料',16,'teal'));
    });

  lesson('configuration', 'security', '安全配置测试', 'Security Configuration Testing',
    '把系统当前的权限或安全设置与约定逐项对照，找出配错、漏配的地方。',
    [
      ['读影院的导出规定', '影院规定只有经理可以导出整场订单，票务员只负责日常售票。'],
      ['对照经理的开关', '经理这一行，规定允许，当前设置也允许，两列相符。'],
      ['查出票务员的差异', '票务员这一行，规定应关闭，但当前设置为开启。把这处不符标给负责人。'],
      ['更正后复查', '负责人关闭票务员的导出权限，再核对两行，确认只有经理保留导出权限。']
    ], (i,t) => {
      const time = i + t;
      let art = title(359,48,'谁可以导出整场订单？') + panel(62,62,597,175);
      ['角色','影院规定','当前开关','核对结果'].forEach((label, k) => { art += txt([126,273,412,573][k],93,label,16,'muted',650); });
      art += line(76,103,645,103) + line(76,165,645,165);
      ['经理','票务员'].forEach((role,k) => {
        const y = 134 + 61*k, fix = phase(time,3), active = k ? 1 - fix : 1;
        art += txt(126,y+6,role,19,'ink',680) + fade(phase(time,0),txt(273,y+6,k?'关闭':'开启',18,'ink',640));
        const visible = phase(time,1+k,0.6);
        art += fade(visible,rect(383,y-13,58,26,active>0.5?'teal':'muted',active>0.5?'teal':'muted',13)
          + rect(386+32*active,y-10,20,20,'paper','paper',10));
        art += fade(visible,txt(573,y+6,k && fix < 0.95 ? '设置不符':'符合',17,k && fix < 0.95 ? 'orange':'teal',710));
      });
      return art;
    });

  lesson('usability', 'experience', '易用性测试', 'Usability Testing',
    '请目标用户自己完成任务，观察他们在哪里停顿、走错，或需要别人解释。',
    [
      ['给观众一个任务', '请第一次使用系统的观众退掉一张电影票，观察者先不指路。'],
      ['看他先找哪里', '观众先去“帮助”寻找退票，又退回首页。这个绕路过程说明入口可能难找。'],
      ['等他自己找到入口', '观众改进“我的票”，终于看见“申请退票”。观察者记录他花了多久、绕了哪一步。'],
      ['区分费时的环节', '找到入口后，观众点一下就退成了。示例里 2 分钟花在寻找入口，可以据此改进导航。']
    ], (i,t) => {
      const time = i + t;
      let art = panel(43,43,388,187) + title(237,79,'观众眼中的菜单') + line(63,92,410,92);
      const labels = ['影院首页','帮助','我的票'];
      const selection = i === 0 ? 0 : i === 1 ? 1 : 2;
      labels.forEach((label,k) => {
        const y=104+k*36;
        art += rect(63,y,126,29,selection===k?'mint':'paper',selection===k?'teal':'line',5) + txt(126,y+20,label,15,'ink',630);
      });
      if(i <= 1) {
        art += icon(i === 0 ? 'ticket':'search',299,140,54,i===0?'teal':'orange') + caption(299,196,i===0?'先从这里找':'绕到帮助页面');
      } else {
        art += fade(phase(time,2),icon('ticket',300,129,48) + pill(240,157,124,i===3 && t>0.5?'已退票':'申请退票'));
      }
      art += panel(455,43,220,187,'cream') + title(565,80,'观察员记录');
      art += fade(phase(time,0),txt(565,119,'请退掉一张票',17,'ink',600));
      art += fade(phase(time,1),txt(565,153,'先找了“帮助”',16,'muted'));
      art += fade(phase(time,2),txt(565,195,'找入口用了 2 分钟',18,'orange',700));
      const cursorX = sampleAt([[0,177],[1,178],[2,177],[2.6,196],[3,250],[4,278]],time);
      const cursorY = sampleAt([[0,117],[1,117],[2,154],[2.55,190],[3,184],[4,176]],time);
      art += group(cursorX,cursorY,'<path d="M0 0l3 20 5-6 6 8 5-4-6-8 8-1z" fill="#bb542e" stroke="#fffdf3" stroke-width="1.6"/>');
      art += fade(phase(time,3),txt(359,260,'入口找到后，退票只需点一下',16,'teal',660));
      return art;
    });

  lesson('compatibility', 'experience', '兼容性测试', 'Compatibility Testing',
    '把同一个任务放到不同设备、系统版本等环境里重复，检查有没有环境会把功能卡住。',
    [
      ['准备不同环境', '选择大屏手机、新款小屏手机和装有旧系统的小屏手机，各放一张条件相同的可退测试票。'],
      ['在大屏和小屏退票', '前两部手机里都能找到完整按钮，并能完成退票。把两个环境分别登记。'],
      ['检查旧系统的小屏', '在第三台设备上，底部栏挤住了按钮。相同任务在这个环境里无法完成。'],
      ['修复后再回测', '调整布局后，在第三台设备上用另一张测试票再试，确认按钮完整出现并能完成退款。']
    ], (i,t) => {
      const time=i+t;
      let art='';
      [{x:59,w:122,h:156,n:'大屏 · 新系统'},{x:292,w:95,h:144,n:'小屏 · 新系统'},{x:517,w:95,h:144,n:'小屏 · 旧系统'}].forEach((device,k) => {
        const {x,w,h,n}=device, mid=w/2, y=54+(156-h), visible = k<2?phase(time,1+k*0.35,0.55):phase(time,2);
        const fix=phase(time,3), buttonY= k===2 ? h-40-12*fix:h-52;
        let inner=icon('ticket',mid,53,42) + txt(mid,84,'可退电影票',13,'muted',620);
        inner += fade(visible,rect(11,buttonY,w-22,24,'mint','teal',4)
          +txt(mid,buttonY+17,k===2 && fix<0.9?'退票':'已退票',14,'teal',680));
        if(k===2) inner += fade(visible*(1-fix),rect(6,h-29,w-12,14,'ink','ink',2));
        art += fade(0.26+0.74*phase(time,k*0.18,0.56),handset(x,y,w,h,'paper',inner));
        art += txt(x+mid,239,n,16,'ink',650);
      });
      return art + fade(phase(time,3),txt(565,264,'按钮已完整显示',14,'teal',630));
    });

  lesson('cross-browser', 'experience', '跨浏览器测试', 'Cross-browser Testing',
    '用不同浏览器重复同一网页任务，检查各浏览器里的显示与操作是否正常。这是兼容性测试的一种。',
    [
      ['固定电脑和测试条件', '使用同一台电脑和同一个退票网页，为每次操作准备一张条件相同的测试票。'],
      ['先用 Chrome 退票', '在 Chrome 中打开第一张测试票，点击退票，核对页面是否出现退款凭证。'],
      ['换 Safari 再试', '保持同一台电脑和同一套步骤，在 Safari 中用第二张测试票完成退款。'],
      ['再用 Firefox 核对', '换到 Firefox 操作第三张测试票，并对照三个浏览器里的退款结果。']
    ], (i,t) => {
      const time=i+t, names=['Chrome','Safari','Firefox'], active=Math.max(0,i-1);
      let art=panel(50,45,379,179) + rect(61,56,357,151,'cream','line',6);
      art += line(63,88,416,88) + txt(80,78,i===0?'同一台电脑':names[active],16,'ink',690,'start');
      art += txt(243,119,'我的电影票 · 退票',17,'ink',710);
      art += icon('ticket',mix(118,153,phase(time,0)),159,53,'orange');
      art += pill(207,142,150,i===0 || t<0.5?'申请退票':'退款凭证',i===0?'paper':'mint');
      art += line(200,226,275,226,'muted',4) + line(237,224,237,238,'muted',4) + line(197,239,277,239,'muted',4);
      art += title(561,68,'浏览器核对表');
      names.forEach((name,k) => {
        const y=91+k*50, progress=phase(time,k+1), done=progress>0.65;
        art+=rect(459,y,215,41,k===active && i>0?'cream':'paper','line',6)
          +txt(473,y+27,name,18,'ink',680,'start')+txt(658,y+26,done?'已退票':'待核对',15,done?'teal':'muted',650,'end');
        art+=fade(progress,line(461,y+40,461+210*progress,y+40,'teal',2));
      });
      return art;
    });
}());
