(() => {
  // Tables 2–5. Group the manuscript rows by the original model family labels.
  const families = [
    ['Qwen3.5', 'Qwen3.5-'],
    ['Gemma 4', 'Gemma 4 '],
    ['InternVL2.5', 'InternVL2.5-'],
    ['ChatGPT', 'GPT-'],
    ['Gemini', 'Gemini ']
  ];
  const datasets = Object.entries(window.benchmarks.models).map(([name, rows]) => ({name, rows}));
  const translations = {
    en: {
      table: 'Table ', choose: 'Select a model comparison table',
      caption: name => 'Direct prompting and NutriCue across ' + (name === 'ACETADA' || name === 'MetaFood3D' ? 'Qwen3.5 models' : 'model families') + ' on ' + name,
      family: 'Model family', method: 'Model / method', direct: 'Direct', targets: ['Energy','Mass','Fat','Carbohydrate','Protein'],
      average: 'Five-target mean', hint: 'Scroll horizontally to see all metrics →',
      note: 'Lower is better. Bold marks the lower error for each backbone. The final column averages pMAE across all five targets.',
      samples: {
        Nutrition5k: 'GPT-5.5 and Gemini 3.5 Flash-Lite were evaluated on Nutrition5k only.',
        OmniFood8K: 'NutriCue reduced mean pMAE on all 11 backbones evaluated on OmniFood8K.',
        ACETADA: 'The ACETADA comparison covers 161 test meals.',
        MetaFood3D: 'We split MetaFood3D by food instance and evaluate each RGB view independently.'
      }
    },
    zh: {
      table: '表 ', choose: '选择模型对比表',
      caption: name => name + ' 上直接提示与 NutriCue 的' + (name === 'ACETADA' || name === 'MetaFood3D' ? ' Qwen3.5 系列模型比较' : '跨模型比较'),
      family: '模型系列', method: '模型 / 方法', direct: '直接预测', targets: ['能量','重量','脂肪','碳水化合物','蛋白质'],
      average: '五项平均', hint: '左右滑动查看全部指标 →',
      note: '各项误差越低越好。粗体标出同一骨干模型下较低的误差，最后一列为五项指标的平均 pMAE。',
      samples: {
        Nutrition5k: 'GPT-5.5 和 Gemini 3.5 Flash-Lite 仅在 Nutrition5k 上评估。',
        OmniFood8K: '在 OmniFood8K 上测试的 11 个骨干模型中，NutriCue 均降低了五项平均 pMAE。',
        ACETADA: '本表的 ACETADA 测试集包含 161 份餐食。',
        MetaFood3D: 'MetaFood3D 按食物实例划分，分别评估每张 RGB 图像。'
      }
    }
  };

  let selected = 0;
  let language = 'en';
  let container;

  function modelRows(name, model, pair, index, familyCell, copy) {
    return [0,1].map(strategy => {
      const rowId = 'mt-row-' + index + '-' + strategy;
      const label = strategy ? '+ NutriCue' : model + ' (' + copy.direct + ')';
      const cells = pair[strategy].map((numeric,col) => {
        let value = numeric.toFixed(1);
        if (numeric < pair[1-strategy][col]) value = '<strong>'+value+'</strong>';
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
    const caption = container.querySelector('.paper-table-caption');
    caption.innerHTML = '<b>'+number+'</b><span>'+title+'</span>';
    const groupHeads = copy.targets.map((name,i) => '<th id="mt-group-'+i+'" scope="colgroup" colspan="2">'+name+'</th>').join('');
    const unitHeads = copy.targets.map((_,i) => '<th id="mt-unit-'+(2*i)+'" scope="col">MAE ('+(i===0?'kcal':'g')+')</th><th id="mt-unit-'+(2*i+1)+'" scope="col">pMAE (%)</th>').join('');
    const head = '<thead><tr><th rowspan="2" scope="col">'+copy.family+'</th><th rowspan="2" scope="col">'+copy.method+'</th>'+groupHeads+
      '<th id="mt-group-5" scope="col">'+copy.average+'</th></tr><tr>'+unitHeads+'<th id="mt-unit-10" scope="col">pMAE (%)</th></tr></thead>';
    const bodies = families.map(([name,prefix],familyIndex) => {
      const visible = data.rows.filter(([model]) => model.startsWith(prefix));
      if (!visible.length) return '';
      const familyCell = '<th scope="rowgroup" class="mt-family" rowspan="'+(visible.length*2)+'">'+name+'</th>';
      const body = visible.map(([model, direct, ours],i) => {
        const method = name === 'ChatGPT' || name === 'Gemini' ? model : model.slice(prefix.length);
        return modelRows(name,method,[direct,ours],familyIndex+'-'+i,i===0 ? familyCell : '',copy);
      }).join('');
      return '<tbody>'+body+'</tbody>';
    });
    const table = container.querySelector('table');
    table.innerHTML = '<caption class="paper-table-sr">'+number+'. '+title+'</caption>'+head+bodies.join('');
    container.querySelector('.paper-table-hint').textContent = copy.hint;
    container.querySelector('.paper-table-notes').textContent = copy.note + ' ' + copy.samples[data.name];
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
      container.innerHTML = '<div class="mt-toolbar"><div class="paper-table-picker" role="group"></div></div>'+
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
      if ('ResizeObserver' in window) new ResizeObserver(updateScroll).observe(container.querySelector('.paper-table-scroll'));
    }
    render();
  };
})();
