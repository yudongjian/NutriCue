(() => {
  const copy = {
    weight: {
      dataset: 'DietDiary',
      title: ['个体体重预测', 'Body weight prediction'],
      measure: ['相较于直接估计营养，体重 MAE 的降幅（g）', 'Reduction in weight MAE versus direct estimation (g)'],
      axis: ['历史天数 → 预测天数', 'History → forecast (days)'],
      note: [
        '同一批 100 名参与者，均从第 6 天开始预测。两种方法均使用 Qwen3.5-9B。此处仅在餐食估重时应用 HG-RL。',
        'Both methods use Qwen3.5-9B and forecast from day 6 for the same 100 participants. Here, NutriCue applies HG-RL only to meal mass.'
      ],
      ticks: 5,
      interval: 5
    },
    fam: {
      dataset: 'Food-as-Medicine (FAM)',
      title: ['个性化餐食推荐', 'Personalized meal recommendation'],
      measure: ['相较于基线，推荐准确率的提升（百分点）', 'Accuracy gain over baseline (percentage points)'],
      axis: ['推荐任务', 'Recommendation task'],
      note: [
        'Qwen3.5-9B 根据个体健康需求评估餐食。首选菜品按排序题计分，逐项推荐按单个菜品选项计分。',
        'Qwen3.5-9B evaluates meals for individual health needs. Top choice is scored per ranking question and per-option recommendation is scored per meal option.'
      ],
      ticks: 4,
      interval: 0.5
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
      gain: isWeight ? (baseline - ours) * 1000 : ours - baseline,
      baseline, ours
    }));
    const step = Math.max(spec.interval, Math.ceil(Math.max(...rows.map(r => r.gain)) / (spec.ticks * spec.interval)) * spec.interval);
    const limit = spec.ticks * step;
    const ticks = Array.from({length: spec.ticks + 1}, (_, i) =>
      `<span class="health-tick" style="bottom:${100 * i / spec.ticks}%"><span>${step * i}</span></span>`
    ).join('');

    const bars = rows.map(row => `<div class="health-bar-slot">
      <div class="health-bar" style="height:${100 * row.gain / limit}%"><b>${row.gain.toFixed(2)}</b></div>
    </div>`).join('');
    const labels = rows.map(row => `<div class="health-x-label">${row.label}${row.detail ? `<small>${row.detail}</small>` : ''}</div>`).join('');
    const description = rows.map(row => {
      const baseline = row.baseline.toFixed(isWeight ? 5 : 2);
      const ours = row.ours.toFixed(isWeight ? 5 : 2);
      return lang === 'en' ? `${row.label}: baseline ${baseline}${experiment.unit}, NutriCue ${ours}${experiment.unit}.` :
        `${row.label}，基线 ${baseline}${experiment.unit}，NutriCue ${ours}${experiment.unit}。`;
    }).join(' ');
    const key = 'health-' + experiment.id;
    return `<figure class="health-figure">
      <figcaption>
        <span class="health-source" lang="en">${spec.dataset}</span>
        <h3 id="${key}-title">${local(spec.title)}</h3>
      </figcaption>
      <p class="health-measure" id="${key}-metric">${local(spec.measure)}</p>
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
