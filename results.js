(() => {
  const root = document.getElementById('results-view');
  if (!root) return;

  let activeIndex = 0;
  const english = () => document.documentElement.lang.startsWith('en');
  const localize = field => Array.isArray(field) ? field[english() ? 1 : 0] : field;

  const experiments = [
    {
      id: 'meal', label: ['餐食营养', 'Meal nutrition'], title: ['五项指标的平均 pMAE', 'Mean pMAE across five targets'],
      note: ['论文表 2–5 在同一骨干模型上比较直接预测与 NutriCue。平均 pMAE 由整餐重量、能量、脂肪、碳水化合物和蛋白质五项的 pMAE 等权计算。',
        'Tables 2–5 compare direct prompting with NutriCue on the same backbone. The mean gives equal weight to pMAE for meal mass, energy, fat, carbohydrate and protein.'],
      direction: ['越低越好', 'Lower is better'], group: ['测试集 / 骨干模型', 'Test set / backbone'], baseline: ['直接预测', 'Direct'],
      unit: '%', decimals: 1, max: 100,
      rows: Object.entries(window.benchmarks.models).map(([dataset, rows]) => {
        const [model, direct, ours] = rows.find(([name]) => name === 'Qwen3.5-9B');
        return [dataset, model, direct[10], ours[10]];
      })
    },
    {
      id: 'weight', label: ['体重预测', 'Body weight'], title: ['体重预测误差（MAE）', 'Mean absolute error in body weight'],
      note: ['在 DietDiary 随机抽取的 100 名参与者中进行五折交叉验证，报告其中记录延续至第 14 天的 42 人的结果。两种方法使用相同的体重记录和岭回归模型，仅 Qwen3.5-9B 的营养估计方式不同。',
        'We ran five-fold cross-validation across 100 randomly sampled DietDiary participants and report results for the 42 with records through day 14. Both methods used the same weight histories and ridge regression model. Only the nutrient estimates from Qwen3.5-9B differed.'],
      direction: ['越低越好', 'Lower is better'], group: ['历史天数 → 预测天数', 'History → forecast (days)'], baseline: ['直接估营养', 'Direct'],
      unit: ' kg', decimals: 4, max: 0.60,
      rows: [
        ['5→3', '', 0.3072, 0.3069],
        ['5→5', '', 0.3323, 0.3309],
        ['5→7', '', 0.3655, 0.3619],
        ['7→3', '', 0.3042, 0.2945],
        ['7→5', '', 0.3546, 0.3403],
        ['7→7', '', 0.4025, 0.3922]
      ]
    },
    {
      id: 'fam', label: ['膳食推荐', 'Meal recommendations'], title: ['营养估计与个性化餐食推荐', 'Nutrient estimation and meal recommendations'],
      note: ['选取 FAM-Bench 任务 1 中图示分量与食谱标注相符的 115 张餐图，对应 119 道推荐题。Qwen3.5-9B 根据餐图、菜名、营养估计和个人健康状况判断餐食是否合适。两种方法均未使用历史餐食记忆。营养 pMAE 取能量、蛋白质、脂肪和碳水化合物四项的均值。',
        'The FAM-Bench Task 1 subset covers 115 images with portions consistent with the recipes and 119 recommendation questions. Qwen3.5-9B used each dish’s image, name and estimated nutrients to judge whether it suited the individual’s health condition. Neither method used historical meal memory. Nutrient pMAE averages energy, protein, fat and carbohydrate errors.'],
      direction: ['↓ 越低越好，↑ 越高越好', '↓ Lower is better · ↑ Higher is better'], group: ['评估指标', 'Metric'], baseline: ['直接估计', 'Direct'],
      unit: '%', decimals: 2, max: 100,
      rows: [
        [['营养 pMAE ↓', 'Nutrient pMAE ↓'], ['115 张餐图', '115 images'], 46.73, 42.47, false],
        [['推荐准确率 ↑', 'Accuracy ↑'], ['119 道推荐题', '119 questions'], 63.03, 67.23, true]
      ]
    }
  ];

  function score(value, experiment, ours) {
    const width = (value / experiment.max * 100).toFixed(2);
    return `<td class="cue-score${ours ? ' cue-score-ours' : ''}"><span class="cue-score-value">${value.toFixed(experiment.decimals)}<small>${experiment.unit}</small></span><span class="cue-meter" aria-hidden="true"><i style="width:${width}%"></i></span></td>`;
  }

  function panel(experiment, i) {
    const rows = experiment.rows.map(([group, detail, direct, ours]) =>
      `<tr><th scope="row">${localize(group)}${detail ? `<span class="cue-subgroup">${localize(detail)}</span>` : ''}</th>${score(direct, experiment, false)}${score(ours, experiment, true)}</tr>`
    ).join('');
    const attributes = i === undefined ? 'id="cue-panel-meal"' :
      `role="tabpanel" tabindex="0" id="cue-panel-${experiment.id}" aria-labelledby="cue-tab-${experiment.id}"${i === activeIndex ? '' : ' hidden'}`;
    return `<div class="cue-result-panel" ${attributes}>
      <div class="cue-result-copy"><h3>${localize(experiment.title)}</h3><p>${localize(experiment.note)}</p></div>
      <table class="cue-result-table" aria-label="${localize(experiment.title)}"><caption>${localize(experiment.direction)}</caption><thead><tr><th scope="col">${localize(experiment.group)}</th><th scope="col">${localize(experiment.baseline)}</th><th scope="col">NutriCue</th></tr></thead><tbody>${rows}</tbody></table>
    </div>`;
  }

  let buttons;
  let panels;
  function render() {
    const focused = root.contains(document.activeElement) ? document.activeElement.id : '';
    const healthTasks = experiments.filter(experiment => experiment.id !== 'meal');
    const tabs = healthTasks.map(({id, label}, i) =>
      `<button type="button" role="tab" id="cue-tab-${id}" aria-controls="cue-panel-${id}" aria-selected="${i === activeIndex}" tabindex="${i === activeIndex ? 0 : -1}">${localize(label)}</button>`
    ).join('');
    const groupLabel = english() ? 'Choose an evaluation task' : '选择评估任务';
    root.innerHTML = `<div class="cue-result-tabs" role="tablist" aria-label="${groupLabel}">${tabs}</div>${healthTasks.map(panel).join('')}`;
    document.getElementById('nutrition-detail').innerHTML = panel(experiments[0]);
    window.renderHealthFigures(english() ? 'en' : 'zh', experiments);
    buttons = Array.from(root.querySelectorAll('[role="tab"]'));
    panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));
    if (focused) document.getElementById(focused)?.focus({preventScroll: true});
  }

  function activate(index, moveFocus = false) {
    activeIndex = index;
    buttons.forEach((button, i) => {
      button.setAttribute('aria-selected', String(i === index));
      button.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (moveFocus) buttons[index].focus();
  }
  root.addEventListener('click', event => {
    const i = buttons.indexOf(event.target.closest('[role="tab"]'));
    if (i >= 0) activate(i);
  });
  root.addEventListener('keydown', event => {
    const i = buttons.indexOf(event.target);
    if (i < 0) return;
    const indices = {ArrowLeft: (i - 1 + buttons.length) % buttons.length, ArrowRight: (i + 1) % buttons.length, Home: 0, End: buttons.length - 1};
    if (!(event.key in indices)) return;
    event.preventDefault();
    activate(indices[event.key], true);
  });
  document.querySelector('[data-meal-results]')?.addEventListener('click', () => {
    document.getElementById('aggregate-results').open = true;
  });
  window.addEventListener('nutricue:language', render);
  render();
})();
