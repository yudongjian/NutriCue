(() => {
  const root = document.getElementById('paper-table');
  if (!root) return;

  // Table 1 of the manuscript: energy, mass, fat, carbohydrate, protein
  // (MAE and pMAE for each), followed by the reported five-target mean pMAE.
  const datasets = [
    {name: 'Nutrition5k', rows: [
      [121.9,48.1,80.2,41.8,9.0,65.7,11.7,61.6,7.1,44.5,52.3],
      [121.6,48.0,80.1,41.7,8.9,65.3,11.7,61.1,7.1,44.8,52.2],
      [111.6,44.1,71.2,37.1,8.8,64.4,9.6,50.5,6.5,40.7,47.4],
      [126.3,49.8,67.7,36.3,9.2,67.0,12.2,64.0,7.2,45.3,52.5],
      [111.2,43.9,66.9,35.8,8.7,63.3,9.8,51.2,7.0,43.6,47.6],
      [164.9,52.9,123.7,46.7,null,null,null,null,null,null,null],
      [109.7,43.3,66.7,34.7,8.5,62.2,9.7,50.8,7.0,44.0,47.0],
      [83.7,32.7,51.3,25.8,7.0,54.4,8.7,44.1,6.6,38.0,39.0]
    ]},
    {name: 'OmniFood8K', rows: [
      [155.2,40.6,62.4,30.2,16.6,60.5,19.3,84.3,7.1,58.2,54.8],
      [155.4,40.7,61.9,29.9,16.6,60.4,19.3,84.2,7.1,58.0,54.6],
      [165.2,43.2,45.5,22.0,16.8,61.3,14.7,64.4,6.6,53.6,48.9],
      [181.6,47.5,44.6,22.3,18.0,65.6,17.5,76.4,6.4,52.2,52.8],
      [184.1,48.2,45.7,23.0,18.1,65.9,13.7,59.9,6.5,53.0,50.0],
      [224.6,57.9,102.0,50.7,null,null,null,null,null,null,null],
      [139.1,36.4,43.5,21.0,10.8,39.6,17.9,78.4,6.7,55.0,46.1],
      [137.1,35.9,32.7,15.8,13.9,51.0,12.9,56.5,5.7,46.9,41.2]
    ]},
    {name: 'ACETADA (AU)', rows: [
      [163.5,24.2,254.1,30.5,9.1,37.8,21.2,27.8,12.7,36.3,31.3],
      [163.8,24.6,255.1,30.6,9.0,37.6,20.7,27.3,12.7,36.3,31.3],
      [162.9,24.1,174.4,20.9,9.0,37.7,24.1,31.7,12.2,35.1,29.9],
      [222.7,32.9,175.4,20.9,13.1,54.6,30.5,40.1,12.1,34.7,36.6],
      [186.9,27.6,174.6,20.8,8.9,37.2,24.5,32.2,13.7,39.3,31.4],
      [250.6,37.5,368.7,45.6,null,null,null,null,null,null,null],
      [163.5,24.2,167.3,20.1,9.1,37.8,21.2,27.8,12.7,36.3,29.2],
      [132.6,18.5,102.4,13.2,8.8,33.5,20.0,24.7,8.3,23.8,22.8]
    ]}
  ];
  const labels = {
    zh: {
      choose: '结果表数据集', caption: name => name + ' 上的整餐营养估计', table: '表 1',
      method: '方法', targets: ['能量','重量','脂肪','碳水化合物','蛋白质'], average: '五项平均',
      methods: ['直接提示','自一致性直接预测','结构化分解（无知识库）','RAG 加权前 K 项','RAG + 视觉语言模型选择','DietAI24','Open-KNEAD','NutriCue'],
      hint: '左右滑动查看全部指标', missing: '未报告',
      metric: 'MAE 为平均绝对误差。最后一列为五项指标 pMAE 的算术平均。各列数值越低越好，粗体为该列最低值。',
      origin: 'NutriCue 以 Gemma 4 26B-A4B-it 为骨干模型。基线采用论文表 1 引用的比较结果。',
      full: 'NutriCue 在该数据集的完整官方测试集上评估。', subset: 'NutriCue 的 ACETADA 结果基于 151 份餐食。'
    },
    en: {
      choose: 'Dataset for the results table', caption: name => 'Meal-level nutrition estimation on ' + name, table: 'Table 1',
      method: 'Method', targets: ['Energy','Mass','Fat','Carbohydrate','Protein'], average: 'Five-target mean',
      methods: ['Direct prompting','Self-consistency direct','Structured decomposition (no KB)','RAG, weighted top-K','RAG + VLM pick','DietAI24','Open-KNEAD','NutriCue'],
      hint: 'Scroll horizontally to see all metrics', missing: 'Not reported',
      metric: 'MAE denotes mean absolute error. The final column averages pMAE across all five targets. Lower is better. Bold marks the lowest value in each column.',
      origin: 'NutriCue uses Gemma 4 26B-A4B-it. Baseline values are the comparison results reported in the manuscript’s Table 1.',
      full: 'NutriCue was evaluated on the full official test set.', subset: 'The ACETADA result for NutriCue covers 151 meals.'
    }
  };
  let selected = 0;
  const language = () => document.documentElement.lang.startsWith('en') ? labels.en : labels.zh;
  root.innerHTML = '<div class="paper-table-picker" role="group"></div><div class="paper-table-caption"><b></b><span></span></div><p class="paper-table-hint" hidden></p><div class="paper-table-scroll" role="region" aria-labelledby="paper-number-caption"><table><caption class="paper-table-sr"></caption><thead></thead><tbody></tbody></table></div><div class="paper-table-notes" id="paper-metric-notes"><p></p><p></p></div>';
  const picker = root.querySelector('.paper-table-picker');
  const caption = root.querySelector('.paper-table-caption');
  caption.id = 'paper-number-caption';
  const viewport = root.querySelector('.paper-table-scroll');
  const table = root.querySelector('table');
  table.id = 'paper-benchmark-values';
  table.setAttribute('aria-describedby','paper-metric-notes');
  const hint = root.querySelector('.paper-table-hint');
  const buttons = datasets.map(({name},i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.setAttribute('aria-controls',table.id);
    button.addEventListener('click',() => { selected = i; render(); });
    picker.append(button);
    return button;
  });
  function setScrollHint() {
    const overflows = viewport.scrollWidth > viewport.clientWidth + 1;
    hint.hidden = !overflows;
    viewport.tabIndex = overflows ? 0 : -1;
  }
  function render() {
    const copy = language();
    const {name, rows} = datasets[selected];
    buttons.forEach((button,i) => button.setAttribute('aria-pressed',String(i === selected)));
    picker.setAttribute('aria-label',copy.choose);
    caption.firstElementChild.textContent = copy.table;
    caption.lastElementChild.textContent = copy.caption(name);
    table.caption.textContent = copy.table + '. ' + copy.caption(name);
    hint.textContent = copy.hint + ' →';
    const groups = copy.targets.map((label,i) => '<th id="pm-group-'+i+'" colspan="2" scope="colgroup">'+label+'</th>').join('');
    const measures = copy.targets.map((_,i) => '<th id="pm-m-'+(2*i)+'" scope="col">MAE <small>('+(i===0?'kcal':'g')+')</small></th><th id="pm-m-'+(2*i+1)+'" scope="col">pMAE <small>(%)</small></th>').join('');
    table.tHead.innerHTML = '<tr><th rowspan="2" scope="col">'+copy.method+'</th>'+groups+'<th id="pm-group-5" scope="col">'+copy.average+'</th></tr><tr>'+measures+'<th id="pm-m-10" scope="col">pMAE <small>(%)</small></th></tr>';
    const best = rows[0].map((_,col) => Math.min(...rows.map(row => row[col] ?? Infinity)));
    table.tBodies[0].innerHTML = rows.map((row,i) => {
      const cells = row.map((value,col) => {
        const formatted = value === null ? '<span aria-label="'+copy.missing+'">—</span>' : value.toFixed(1);
        const content = value === best[col] ? '<strong>'+formatted+'</strong>' : formatted;
        return '<td headers="pm-row-'+i+' pm-group-'+Math.floor(col/2)+' pm-m-'+col+'">'+content+'</td>';
      }).join('');
      return '<tr'+(i===rows.length-1?' class="paper-table-ours"':'')+'><th id="pm-row-'+i+'" scope="row">'+copy.methods[i]+'</th>'+cells+'</tr>';
    }).join('');
    const notes = root.querySelectorAll('.paper-table-notes p');
    notes[0].textContent = copy.metric;
    notes[1].textContent = copy.origin + ' ' + (selected === 2 ? copy.subset : copy.full);
    setScrollHint();
  }
  render();
  if ('ResizeObserver' in window) new ResizeObserver(setScrollHint).observe(viewport);
  window.addEventListener('nutricue:language',render);
})();
