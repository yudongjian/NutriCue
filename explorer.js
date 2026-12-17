(() => {
  'use strict';

  const explorer = document.getElementById('explorer');
  if (!explorer) return;

  // OmniFood8K 254, Fig. 4. The review baseline uses the weighted ingredient matches.
  // CA-HGF weights stay fixed during GGR. The final totals include HNDC.
  const words = {
    zh: {
      labels: { energy: '能量', protein: '蛋白质', fat: '脂肪', carb: '碳水化合物' },
      routes: ['图像直接预测', '整餐密度换算', '逐食材检索'],
      headings: ['估计策略', '候选估计', 'CA-HGF 权重'],
      tabs: '选择营养指标', review: 'GGR 食材复核', stage: 'GGR 食材复核阶段',
      before: '复核前', after: '复核后', caption: '候选估计及 CA-HGF 权重',
      title: label => '整餐' + label + ' · 加权估计',
      noteBefore: '复核前，可见食材使用候选条目的加权平均营养密度。切换至「复核后」查看花椰菜匹配对整餐估计的影响。',
      noteAfter: (label, before, after, unit) => 'GGR 将花椰菜匹配到不额外加油的熟花椰菜条目。检索分支的整餐' + label + '估计由 ' + before + ' 降至 ' + after + ' ' + unit + '。经 HNDC 校准后，整餐' + label + '的最终预测为 ' + current.final.toFixed(1) + ' ' + unit + '。',
      announce: (label, stage, total) => label + '，' + stage + '加权估计 ' + total
    },
    en: {
      labels: { energy: 'Energy', protein: 'Protein', fat: 'Fat', carb: 'Carbs' },
      routes: ['Direct image estimate', 'Mass × nutrient density', 'Ingredient lookup'],
      headings: ['Strategy', 'Estimate', 'CA-HGF weight'],
      tabs: 'Choose a nutrient', review: 'GGR ingredient review', stage: 'Stage of ingredient review',
      before: 'Before review', after: 'After review', caption: 'Candidate estimates and their CA-HGF weights',
      title: label => 'Weighted estimate · ' + label,
      noteBefore: 'Before review, each visible ingredient uses a weighted average of its database matches. Select “After review” to see the effect of checking the cauliflower match.',
      noteAfter: (label, before, after, unit) => 'GGR selected cooked cauliflower with no added fat. The ingredient lookup estimate for ' + label.toLowerCase() + ' fell from ' + before + ' to ' + after + ' ' + unit + '. After HNDC, the final meal estimate is ' + current.final.toFixed(1) + ' ' + unit + '.',
      announce: (label, stage, total) => label + ', weighted estimate ' + stage.toLowerCase() + ', ' + total
    }
  };
  const nutrients = [
    {
      id: 'energy', unit: 'kcal', final: 261.1,
      direct: 145, density: 167.2, before: 188.56013489809072, after: 183.7628510181083,
      weights: [0.4625857858279602, 0.015268181420569935, 0.5221460327514699]
    },
    {
      id: 'protein', unit: 'g', final: 4.8,
      direct: 5.2, density: 5.016, before: 5.259681196403554, after: 5.247546506968012,
      weights: [0.0884183164850559, 0.9113206876854723, 0.0002609958294718303]
    },
    {
      id: 'fat', unit: 'g', final: 15.3,
      direct: 1.8, density: 1.672, before: 8.076855572259392, after: 7.694062922926567,
      weights: [0.027579062262725048, 0.037871458634552324, 0.9345494791027226]
    },
    {
      id: 'carb', unit: 'g', final: 20.5,
      direct: 28.5, density: 33.44, before: 24.33843942708796, after: 24.04260760181379,
      weights: [0.012598072883733217, 0.08811737428114717, 0.8992845528351195]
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
