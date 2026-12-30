(() => {
  const copy = {
    weight: {
      dataset: 'DietDiary',
      title: ['个体体重预测', 'Body weight prediction'],
      measure: ['体重 MAE（kg）↓ 越低越好', 'Body weight MAE (kg) ↓ Lower is better'],
      axis: ['历史天数 → 预测天数', 'History → forecast (days)'],
      note: [
        '柱顶标出各组误差的变化量（克）。在 42 名参与者的六种预测设置中，平均绝对误差从 0.3444 kg 降至 0.3378 kg，降幅为 1.92%。',
        'Labels above each pair show the change in error in grams. Across 42 participants and six forecast settings, mean absolute error fell from 0.3444 kg to 0.3378 kg (1.92%).'
      ],
      ticks: 5,
      limit: 0.5
    },
    fam: {
      dataset: 'FAM-Bench · Task 1',
      title: ['个性化餐食推荐', 'Personalized meal recommendation'],
      measure: ['营养 pMAE（%）↓ 越低越好，准确率（%）↑ 越高越好', 'pMAE (%) ↓ Lower is better · Accuracy (%) ↑ Higher is better'],
      axis: ['评估指标', 'Evaluation metric'],
      note: [
        '与直接估计相比，NutriCue 将四项营养指标的平均 pMAE 降低了 4.26 个百分点。模型根据个人健康状况判断餐食是否合适，准确率提高了 4.20 个百分点。',
        'Compared with direct estimation, NutriCue reduced mean pMAE across four nutrients by 4.26 percentage points. Accuracy in judging whether a meal suited a person’s health condition rose by 4.20 percentage points.'
      ],
      ticks: 5,
      limit: 100
    }
  };

  function figure(experiment, lang) {
    const spec = copy[experiment.id];
    const index = lang === 'en' ? 1 : 0;
    const local = value => Array.isArray(value) ? value[index] : value;
    const isWeight = experiment.id === 'weight';
    const rows = experiment.rows.map(([group, detail, baseline, ours]) => ({
      label: local(group),
      detail: local(detail),
      baseline, ours
    }));
    const ticks = Array.from({length: spec.ticks + 1}, (_, i) =>
      `<span class="health-tick" style="bottom:${100 * i / spec.ticks}%"><span>${(spec.limit * i / spec.ticks).toFixed(isWeight ? 1 : 0)}</span></span>`
    ).join('');

    const format = value => value.toFixed(experiment.decimals);
    const bar = (value, method) => `<div class="health-bar ${method}" style="height:${100 * value / spec.limit}%">${isWeight ? '' : `<b>${format(value)}</b>`}</div>`;
    const bars = rows.map(({baseline, ours}) => {
      let change = '';
      if (isWeight) {
        const delta = ((ours - baseline) * 1000).toFixed(1).replace('-', '−');
        const top = 100 * Math.max(baseline, ours) / spec.limit;
        change = `<span class="health-change" style="bottom:${top}%">${delta} g</span>`;
      }
      return `<div class="health-bar-slot">${change}${bar(baseline, 'direct')}${bar(ours, 'ours')}</div>`;
    }).join('');
    const labels = rows.map(row => `<div class="health-x-label">${row.label}
      ${row.detail ? `<small>${row.detail}</small>` : ''}
      ${isWeight ? `<div class="health-values"><span class="direct">${format(row.baseline)}</span><span class="ours">${format(row.ours)}</span></div>` : ''}
    </div>`).join('');
    const description = rows.map(row => {
      const label = row.detail ? row.label + ' (' + row.detail + ')' : row.label;
      return lang === 'en' ? `${label}, direct ${format(row.baseline)}${experiment.unit}, NutriCue ${format(row.ours)}${experiment.unit}.` :
        `${label}，直接估计 ${format(row.baseline)}${experiment.unit}，NutriCue ${format(row.ours)}${experiment.unit}。`;
    }).join(' ');
    const key = 'health-' + experiment.id;
    return `<figure class="health-figure ${key}">
      <figcaption>
        <span class="health-source" lang="en">${spec.dataset}</span>
        <h3 id="${key}-title">${local(spec.title)}</h3>
      </figcaption>
      <p class="health-measure" id="${key}-metric">${local(spec.measure)}</p>
      <div class="health-legend" aria-hidden="true">
        <span class="direct">${local(['直接估计', 'Direct'])}</span><span class="ours">NutriCue</span>
      </div>
      <div class="health-plot" role="img" aria-labelledby="${key}-title ${key}-metric" aria-describedby="${key}-values">
        <div class="health-graph" style="--health-cols:${rows.length}" aria-hidden="true">
          <div class="health-plot-area">${ticks}<div class="health-bars">${bars}</div></div>
          <div class="health-x-labels">${labels}</div>
          <p class="health-x-axis">${local(spec.axis)}</p>
        </div>
      </div>
      <span id="${key}-values" class="health-sr">${description}</span>
      <p class="health-note">${local(spec.note)}</p>
    </figure>`;
  }

  window.renderHealthFigures = function (lang, experiments) {
    const root = document.getElementById('health-figures');
    if (root) root.innerHTML = experiments.filter(experiment => copy[experiment.id]).map(experiment => figure(experiment, lang)).join('');
  };
})();
