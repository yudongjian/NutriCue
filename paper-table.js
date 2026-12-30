(() => {
  const root = document.getElementById('paper-table');
  if (!root) return;

  // Table 1 uses country codes in both the dataset picker and caption.
  const countries = {Nutrition5k: 'US', OmniFood8K: 'CN', ACETADA: 'AU'};
  const datasets = Object.entries(window.benchmarks.main).map(([key, methods]) => ({
    name: countries[key] ? `${key} (${countries[key]})` : key,
    rows: methods.map(([, scores]) => scores)
  }));
  const labels = {
    zh: {
      choose: '结果表数据集', caption: name => name + ' 上的整餐营养估计', table: '表 1',
      method: '方法', targets: ['能量','重量','脂肪','碳水化合物','蛋白质'], average: '五项平均',
      methods: ['直接提示','自一致性直接预测','结构化分解（无知识库）','RAG 加权前 K 项','RAG + 视觉语言模型选择','DietAI24','Open-KNEAD','NutriCue'],
      hint: '左右滑动查看全部指标', missing: '未报告',
      metric: 'MAE 为平均绝对误差。pMAE 为 MAE 除以该指标的真实值均值，以百分比表示。最后一列为五项指标 pMAE 的算术平均。各列数值越低越好，粗体为该列最低值。',
      origin: 'DietAI24 的结果引自原文，其余方法均以 Gemma 4 26B-A4B-it 为骨干模型。',
      full: '采用数据集官方的训练集与测试集划分。', subset: 'ACETADA 按参与者划分，参考集含 639 份餐食，测试集含 161 份餐食。'
    },
    en: {
      choose: 'Dataset for the results table', caption: name => 'Meal-level nutrition estimation on ' + name, table: 'Table 1',
      method: 'Method', targets: ['Energy','Mass','Fat','Carbohydrate','Protein'], average: 'Five-target mean',
      methods: ['Direct prompting','Self-consistency direct','Structured decomposition (no KB)','RAG, weighted top-K','RAG + VLM pick','DietAI24','Open-KNEAD','NutriCue'],
      hint: 'Scroll horizontally to see all metrics', missing: 'Not reported',
      metric: 'MAE denotes mean absolute error. For each target, pMAE is the MAE divided by the mean ground-truth value, expressed as a percentage. The final column averages pMAE across all five targets. Lower is better. Bold marks the lowest value in each column.',
      origin: 'DietAI24 scores come from the original study. All other methods use Gemma 4 26B-A4B-it.',
      full: 'We use the official train/test split.', subset: 'The participant-level split for ACETADA includes 639 reference meals and 161 test meals.'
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
