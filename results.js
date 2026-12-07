(() => {
  const root = document.getElementById('results-view');
  if (!root) return;

  let activeIndex = 0;
  const english = () => document.documentElement.lang.startsWith('en');
  const localize = field => Array.isArray(field) ? field[english() ? 1 : 0] : field;

  const experiments = [
    {
      id: 'meal', label: ['餐食营养', 'Meal nutrition'], title: ['四项营养指标的平均 pMAE', 'Mean pMAE across four nutrition targets'],
      note: ['在同一骨干模型上比较直接预测与 NutriCue，分别计算能量、蛋白质、脂肪和碳水化合物的 pMAE 后取平均。',
        'We compare direct prediction and NutriCue using the same backbone. Each score averages the percentage mean absolute error (pMAE) for energy, protein, fat, and carbohydrate.'],
      direction: ['越低越好', 'Lower is better'], group: ['测试集 / 骨干模型', 'Test set / backbone'], baseline: ['直接预测', 'Direct'],
      unit: '%', decimals: 2, max: 100,
      rows: [
        ['Nutrition5k', 'Qwen3.5-27B', 41.84, 36.33],
        ['OmniFood8K', 'Qwen3.5-27B', 60.17, 47.11],
        ['ACETADA', ['Qwen3.5-9B · 161 餐', 'Qwen3.5-9B · 161 meals'], 37.11, 30.57],
        ['Nutrition5k', 'GPT-5.5', 40.85, 37.35]
      ]
    },
    {
      id: 'weight', label: ['体重预测', 'Body weight'], title: ['每日体重预测误差（MAE）', 'Mean absolute error in daily body weight'],
      note: ['在 DietDiary 的同一批 100 名参与者中，两种方式均使用 Qwen3.5-9B 和相同的体重记录，从第 6 天开始预测。此处 NutriCue 关闭营养 HG-RL。',
        'Both methods use Qwen3.5-9B and the same weight histories for 100 DietDiary participants. All forecasts start on day 6. NutriCue uses HG-RL for meal mass only in this experiment.'],
      direction: ['越低越好', 'Lower is better'], group: ['历史天数 → 预测天数', 'History → forecast (days)'], baseline: ['直接估营养', 'Direct'],
      unit: ' kg', decimals: 3, max: 0.60,
      rows: [
        ['3 → 5', '', 0.50372, 0.48934],
        ['3 → 7', '', 0.55849, 0.54496],
        ['5 → 5', '', 0.51440, 0.49278],
        ['5 → 7', '', 0.56157, 0.54691]
      ]
    },
    {
      id: 'fam', label: ['膳食推荐', 'Meal recommendations'], title: ['个性化餐食推荐准确率', 'Personalized meal recommendation accuracy'],
      note: ['在 Food-as-Medicine（FAM）上，Qwen3.5-9B 根据个人健康需求比较候选餐食。排序题统计首选菜品的命中率，逐项推荐统计每个菜品选项的判断准确率。',
        'On Food-as-Medicine (FAM), Qwen3.5-9B evaluates candidate meals against individual health needs. Top-choice accuracy scores the highest-ranked meal. Option-level accuracy scores the decision to recommend each meal.'],
      direction: ['越高越好', 'Higher is better'], group: ['评估任务', 'Task'], baseline: ['基线', 'Baseline'],
      unit: '%', decimals: 2, max: 100,
      rows: [
        [['首选菜品', 'Top choice'], ['293 道排序题', '293 ranking questions'], 23.89, 24.57],
        [['逐项推荐', 'Per option'], ['3,876 个菜品选项', '3,876 meal options'], 53.41, 54.95]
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
