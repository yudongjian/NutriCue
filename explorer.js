(() => {
  'use strict';

  const explorer = document.getElementById('explorer');
  if (!explorer) return;

  // Nutrition5k, dish_1564773876. Only meal-level trace values are embedded here.
  const words = {
    zh: {
      labels: { energy: '能量', protein: '蛋白质', fat: '脂肪', carb: '碳水化合物' },
      routes: ['图像直接预测', '整餐密度换算', '逐食材检索'],
      headings: ['估计策略', '候选估计', 'HG-RL 权重'],
      tabs: '选择营养指标', review: 'GGR 食材复核', stage: 'GGR 食材复核阶段',
      before: '复核前', after: '复核后', caption: '候选估计及 HG-RL 权重',
      title: label => '整餐' + label + ' · 加权估计',
      noteBefore: '当前展示原始食材匹配。切换至「复核后」可查看核查樱桃番茄条目对估计值的影响。',
      noteAfter: (label, before, after, unit) => 'GGR 将樱桃番茄匹配到生番茄条目。复核后，检索分支的整餐' + label + '估计由 ' + before + ' 降至 ' + after + ' ' + unit + '。',
      announce: (label, stage, total) => label + '，' + stage + '加权估计 ' + total
    },
    en: {
      labels: { energy: 'Energy', protein: 'Protein', fat: 'Fat', carb: 'Carbs' },
      routes: ['Direct image estimate', 'Mass × nutrient density', 'Ingredient lookup'],
      headings: ['Strategy', 'Estimate', 'HG-RL weight'],
      tabs: 'Choose a nutrient', review: 'GGR ingredient review', stage: 'Stage of ingredient review',
      before: 'Before review', after: 'After review', caption: 'Candidate estimates and their HG-RL weights',
      title: label => 'Weighted estimate · ' + label,
      noteBefore: 'These estimates use the original ingredient match. Select “After review” to see how checking the cherry tomato entry changes the result.',
      noteAfter: (label, before, after, unit) => 'GGR matched the cherry tomatoes to the “Tomatoes, raw” entry. The ingredient lookup estimate for ' + label.toLowerCase() + ' fell from ' + before + ' to ' + after + ' ' + unit + ' for the whole meal.',
      announce: (label, stage, total) => label + ', weighted estimate ' + stage.toLowerCase() + ', ' + total
    }
  };
  const nutrients = [
    {
      id: 'energy', unit: 'kcal',
      direct: 115, density: 108, before: 193.31925289408153, after: 175.88707358791694,
      weights: [0.0016382399938213688, 0.9982841876118697, 0.00007757239430896755]
    },
    {
      id: 'protein', unit: 'g',
      direct: 12.5, density: 16.2, before: 14.313864598015911, after: 13.888356589932524,
      weights: [0.5678390662911522, 0.0002417234124011367, 0.43191921029644664]
    },
    {
      id: 'fat', unit: 'g',
      direct: 4.2, density: 5.4, before: 10.13163102319604, after: 9.354878615442097,
      weights: [0.28283639056486676, 0.0016224800465579157, 0.7155411293885753]
    },
    {
      id: 'carb', unit: 'g',
      direct: 8.1, density: 10.8, before: 11.034877448111267, after: 8.57389941999245,
      weights: [0.5785112874294518, 0.41749442625652927, 0.003994286314018916]
    }
  ];

  let current = nutrients[2];
  let reviewed = true;

  function percent(weight) {
    return weight < 0.001 ? '<0.1%' : (weight * 100).toFixed(1) + '%';
  }

  explorer.classList.add('nc-explorer');
  explorer.innerHTML = `
    <div class="cx-tabs" role="tablist">
      ${nutrients.map(n => `<button type="button" role="tab" id="cx-tab-${n.id}"
        aria-controls="cx-panel" data-nutrient="${n.id}"></button>`).join('')}
    </div>
    <div id="cx-panel" role="tabpanel" tabindex="0">
      <div class="cx-overview">
        <div><div class="cx-kicker" data-output-title></div>
          <div class="cx-reading"><strong data-total></strong><span data-unit></span></div>
        </div>
        <div class="cx-review">
          <div class="cx-kicker" data-review-label></div>
          <div class="cx-choices" role="group">
            <button type="button" data-review="before"></button>
            <button type="button" data-review="after"></button>
          </div>
        </div>
      </div>
      <table class="cx-table">
        <caption class="cx-sr"></caption>
        <thead><tr><th scope="col"></th><th scope="col"></th><th scope="col"></th></tr></thead>
        <tbody>${words.en.routes.map((_, i) => `<tr>
          <th scope="row"></th><td data-value="${i}"></td>
          <td><div class="cx-weight"><span class="cx-track" aria-hidden="true"><i></i></span>
            <span class="cx-pct"></span></div></td></tr>`).join('')}
        </tbody>
      </table>
      <p class="cx-note" data-note></p>
    </div>
    <span class="cx-sr" role="status" aria-live="polite" data-announce></span>`;

  const tabs = Array.from(explorer.querySelectorAll('[role="tab"]'));
  const choices = Array.from(explorer.querySelectorAll('[data-review]'));
  const panel = explorer.querySelector('#cx-panel');
  const tableRows = Array.from(explorer.querySelectorAll('tbody tr'));

  function render() {
    const copy = document.documentElement.lang.startsWith('en') ? words.en : words.zh;
    const label = copy.labels[current.id];
    explorer.querySelector('.cx-tabs').setAttribute('aria-label', copy.tabs);
    explorer.querySelector('.cx-choices').setAttribute('aria-label', copy.stage);
    explorer.querySelector('[data-review-label]').textContent = copy.review;
    explorer.querySelector('caption').textContent = copy.caption;
    explorer.querySelectorAll('thead th').forEach((th, i) => { th.textContent = copy.headings[i]; });
    tabs.forEach(tab => {
      const selected = tab.dataset.nutrient === current.id;
      tab.textContent = copy.labels[tab.dataset.nutrient];
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', 'cx-tab-' + current.id);
    choices.forEach(choice => {
      choice.textContent = copy[choice.dataset.review];
      choice.setAttribute('aria-pressed', String((choice.dataset.review === 'after') === reviewed));
    });
    const values = [current.direct, current.density, reviewed ? current.after : current.before];
    const total = values.reduce((sum, value, i) => sum + value * current.weights[i], 0);
    const leading = current.weights.indexOf(Math.max(...current.weights));
    explorer.querySelector('[data-output-title]').textContent = copy.title(label);
    explorer.querySelector('[data-total]').textContent = total.toFixed(2);
    explorer.querySelector('[data-unit]').textContent = current.unit;
    tableRows.forEach((row, i) => {
      row.classList.toggle('cx-leading', i === leading);
      row.querySelector('th').textContent = copy.routes[i];
      row.querySelector('[data-value]').textContent = values[i].toFixed(2) + ' ' + current.unit;
      row.querySelector('.cx-pct').textContent = percent(current.weights[i]);
      row.querySelector('.cx-track i').style.width = (current.weights[i] * 100) + '%';
    });
    explorer.querySelector('[data-note]').textContent = reviewed
      ? copy.noteAfter(label, current.before.toFixed(2), current.after.toFixed(2), current.unit)
      : copy.noteBefore;
    explorer.querySelector('[data-announce]').textContent = copy.announce(
      label, reviewed ? copy.after : copy.before, total.toFixed(2) + ' ' + current.unit
    );
  }

  function select(tab) {
    current = nutrients.find(n => n.id === tab.dataset.nutrient);
    render();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      let next;
      switch (event.key) {
        case 'ArrowLeft': next = (i + tabs.length - 1) % tabs.length; break;
        case 'ArrowRight': next = (i + 1) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      select(tabs[next]);
      tabs[next].focus();
    });
  });
  choices.forEach(choice => choice.addEventListener('click', () => {
    reviewed = choice.dataset.review === 'after';
    render();
  }));
  window.addEventListener('nutricue:language', render);
  render();
})();
