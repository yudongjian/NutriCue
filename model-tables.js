(() => {
  // Column order follows Tables 2–4 in the manuscript. Each entry pairs Direct and NutriCue.
  const datasets = [
    { name: 'Nutrition5k', values: {
      'Qwen3.5/27B-INT4': [
        [82.5,32.3,58.3,29.4,6.3,49.2,8.7,44.1,7.3,41.8,39.3],
        [76.2,29.8,56.5,28.4,5.7,44.4,6.3,31.9,6.9,39.2,34.7]
      ],
      'Qwen3.5/35B-A3B-INT4': [
        [80.5,31.5,75.0,37.8,5.9,46.2,9.0,45.7,7.3,41.7,40.6],
        [74.5,29.2,51.7,26.0,5.6,43.7,7.1,35.9,6.7,38.6,34.7]
      ],
      'Gemma 4/E4B-it': [
        [177.0,69.3,122.7,61.8,10.3,80.6,12.3,62.5,11.4,65.4,67.9],
        [120.5,47.2,76.4,38.5,9.4,73.6,9.4,47.8,8.2,46.7,50.8]
      ],
      'Gemma 4/26B-A4B-it': [
        [117.3,45.9,109.9,55.4,8.1,63.3,12.2,61.8,7.4,42.2,53.7],
        [83.7,32.8,51.3,25.8,7.0,54.4,8.7,44.1,6.6,38.0,39.0]
      ],
      'Gemma 4/31B-it-INT4': [
        [147.9,57.9,98.3,49.5,8.8,68.2,16.7,84.7,8.0,45.9,61.2],
        [86.0,33.7,48.7,24.5,6.7,52.2,8.1,41.0,6.2,35.7,37.4]
      ],
      'ChatGPT/GPT-5.5': [
        [78.4,30.7,66.4,33.4,5.8,45.5,9.2,46.8,7.1,40.4,39.4],
        [73.8,28.9,55.5,28.0,5.6,43.3,6.7,34.1,7.5,43.1,35.5]
      ]
    }},
    { name: 'OmniFood8K', values: {
      'Qwen3.5/27B-INT4': [
        [184.1,48.2,41.5,20.0,19.7,72.0,14.3,62.5,7.1,58.0,52.1],
        [144.2,37.8,46.8,22.6,13.9,50.8,12.6,54.7,5.5,45.2,42.2]
      ],
      'Qwen3.5/35B-A3B-INT4': [
        [169.2,44.3,77.1,37.2,19.1,69.9,15.4,67.3,6.7,54.5,54.6],
        [159.7,41.8,30.0,14.5,15.9,58.1,10.8,47.2,5.6,45.6,41.4]
      ],
      'Gemma 4/E4B-it': [
        [135.2,35.4,147.5,71.2,11.9,43.6,22.7,99.1,16.2,132.2,76.3],
        [132.5,34.7,51.5,24.8,11.2,41.0,16.9,73.5,7.1,58.2,46.5]
      ],
      'Gemma 4/26B-A4B-it': [
        [139.5,36.5,115.9,55.9,13.5,49.5,20.2,88.2,7.6,62.5,58.5],
        [137.1,35.9,32.7,15.8,14.0,51.0,13.0,56.4,5.7,46.9,41.2]
      ],
      'Gemma 4/31B-it-INT4': [
        [166.0,43.5,153.8,74.2,14.5,53.2,29.5,128.5,11.4,93.2,78.5],
        [141.0,36.9,31.7,15.3,13.1,47.9,12.8,55.8,5.7,46.3,40.4]
      ]
    }},
    { name: 'ACETADA', values: {
      'Qwen3.5/9B': [
        [238.8,34.5,311.4,41.7,9.9,38.5,26.2,33.9,14.0,41.5,38.0],
        [168.4,24.4,113.6,15.2,9.8,38.3,23.6,30.4,9.8,29.2,27.5]
      ]
    }}
  ];
  const families = [
    ['Qwen3.5', ['2B','4B','9B','27B-INT4','35B-A3B-INT4']],
    ['Gemma 4', ['E4B-it','26B-A4B-it','31B-it-INT4']],
    ['InternVL2.5', ['4B','8B','26B-AWQ']],
    ['ChatGPT', ['GPT-5.5']]
  ];
  const translations = {
    en: {
      table: 'Table ', choose: 'Select a model comparison table', includeMissing: 'Show unreported configurations',
      caption: name => 'Direct prompting and NutriCue across model families on ' + name,
      family: 'Model family', method: 'Model / method', direct: 'Direct', targets: ['Energy','Mass','Fat','Carbohydrate','Protein'],
      average: 'Five-target mean', hint: 'Scroll horizontally to see all metrics →',
      note: 'Lower is better. Bold marks the lower error for each backbone. The final column averages pMAE across all five targets.',
      missing: 'Not reported', missingNote: 'A dash indicates an unreported value.', sample: 'The ACETADA comparison covers 161 meals.'
    },
    zh: {
      table: '表 ', choose: '选择模型对比表', includeMissing: '显示尚未报告的配置',
      caption: name => name + ' 上直接提示与 NutriCue 的跨模型比较',
      family: '模型系列', method: '模型 / 方法', direct: '直接预测', targets: ['能量','重量','脂肪','碳水化合物','蛋白质'],
      average: '五项平均', hint: '左右滑动查看全部指标 →',
      note: '各项误差越低越好。粗体标出同一骨干模型下较低的误差，最后一列为五项指标的平均 pMAE。',
      missing: '未报告', missingNote: '破折号表示该配置尚未报告数值。', sample: '本表的 ACETADA 对比包含 161 份餐食。'
    }
  };

  let selected = 0;
  let showMissing = false;
  let language = 'en';
  let container;

  function modelRows(name, model, index, familyCell, copy) {
    const pair = datasets[selected].values[name + '/' + model];
    return [0,1].map(strategy => {
      const rowId = 'mt-row-' + index + '-' + strategy;
      const label = strategy ? '+ NutriCue' : model + ' (' + copy.direct + ')';
      const cells = Array.from({length:11}, (_,col) => {
        let value = '<span aria-hidden="true">—</span><span class="paper-table-sr">' + copy.missing + '</span>';
        if (pair) {
          const numeric = pair[strategy][col];
          value = numeric.toFixed(1);
          if (numeric < pair[1-strategy][col]) value = '<strong>'+value+'</strong>';
        }
        return '<td headers="'+rowId+' mt-group-'+Math.floor(col/2)+' mt-unit-'+col+'">'+value+'</td>';
      }).join('');
      const nameForReader = '<span class="paper-table-sr">'+name+' '+(strategy ? model+' ' : '')+'</span>';
      return '<tr class="'+(strategy ? 'mt-assisted' : 'mt-direct')+'">'+(strategy ? '' : familyCell)+
        '<th scope="row" id="'+rowId+'" class="mt-method">'+nameForReader+label+'</th>'+cells+'</tr>';
    }).join('');
  }

  function render() {
    const copy = translations[language];
    const data = datasets[selected];
    const number = copy.table + (selected+2);
    const title = copy.caption(data.name);
    const picker = container.querySelector('.paper-table-picker');
    picker.setAttribute('aria-label',copy.choose);
    Array.from(picker.children).forEach((button,i) => {
      button.textContent = copy.table + (i+2) + ' · ' + datasets[i].name;
      button.setAttribute('aria-pressed', String(i===selected));
    });
    container.querySelector('.mt-toggle span').textContent = copy.includeMissing;
    const caption = container.querySelector('.paper-table-caption');
    caption.innerHTML = '<b>'+number+'</b><span>'+title+'</span>';
    const groupHeads = copy.targets.map((name,i) => '<th id="mt-group-'+i+'" scope="colgroup" colspan="2">'+name+'</th>').join('');
    const unitHeads = copy.targets.map((_,i) => '<th id="mt-unit-'+(2*i)+'" scope="col">MAE ('+(i===0?'kcal':'g')+')</th><th id="mt-unit-'+(2*i+1)+'" scope="col">pMAE (%)</th>').join('');
    const head = '<thead><tr><th rowspan="2" scope="col">'+copy.family+'</th><th rowspan="2" scope="col">'+copy.method+'</th>'+groupHeads+
      '<th id="mt-group-5" scope="col">'+copy.average+'</th></tr><tr>'+unitHeads+'<th id="mt-unit-10" scope="col">pMAE (%)</th></tr></thead>';
    const bodies = families.map(([name,models],familyIndex) => {
      const visible = models.filter(model => data.values[name+'/'+model] || (showMissing && name!=='ChatGPT'));
      if (!visible.length) return '';
      const familyCell = '<th scope="rowgroup" class="mt-family" rowspan="'+(visible.length*2)+'">'+name+'</th>';
      const body = visible.map((model,i) => modelRows(name,model,familyIndex+'-'+i,i===0 ? familyCell : '',copy)).join('');
      return '<tbody>'+body+'</tbody>';
    });
    const table = container.querySelector('table');
    table.innerHTML = '<caption class="paper-table-sr">'+number+'. '+title+'</caption>'+head+bodies.join('');
    container.querySelector('.paper-table-hint').textContent = copy.hint;
    container.querySelector('.paper-table-notes').textContent = [copy.note, selected===2 ? copy.sample : '',showMissing ? copy.missingNote : ''].filter(Boolean).join(' ');
    updateScroll();
  }

  function updateScroll() {
    const viewport = container.querySelector('.paper-table-scroll');
    const overflows = viewport.scrollWidth > viewport.clientWidth + 1;
    viewport.tabIndex = overflows ? 0 : -1;
    container.querySelector('.paper-table-hint').hidden = !overflows;
  }

  window.renderModelTables = (lang = document.documentElement.lang) => {
    language = lang.startsWith('zh') ? 'zh' : 'en';
    if (!container) {
      container = document.getElementById('model-tables');
      if (!container) return;
      container.innerHTML = '<div class="mt-toolbar"><div class="paper-table-picker" role="group"></div><label class="mt-toggle"><input type="checkbox" aria-controls="model-benchmark-values"><span></span></label></div>'+
        '<div id="model-table-caption" class="paper-table-caption" aria-live="polite"></div><p class="paper-table-hint" hidden></p>'+
        '<div class="paper-table-scroll" role="region" aria-labelledby="model-table-caption"><table id="model-benchmark-values" aria-describedby="model-table-notes"></table></div>'+
        '<p id="model-table-notes" class="paper-table-notes"></p>';
      const picker = container.querySelector('.paper-table-picker');
      datasets.forEach((_,i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-controls','model-benchmark-values');
        button.addEventListener('click', () => { selected=i; render(); container.querySelector('.paper-table-scroll').scrollLeft=0; });
        picker.append(button);
      });
      container.querySelector('input').addEventListener('change', event => { showMissing=event.target.checked; render(); });
      if ('ResizeObserver' in window) new ResizeObserver(updateScroll).observe(container.querySelector('.paper-table-scroll'));
    }
    render();
  };
})();
