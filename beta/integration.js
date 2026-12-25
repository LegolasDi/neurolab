// NeuroLab · загружается перед приложением. Не содержит текстов внешних бланков.
const LAB_GROUPS = [
  [
    "mood",
    "Депрессия и ангедония",
    "phq9 bdi gds15 shaps"
  ],
  [
    "bipolar",
    "Биполярный спектр",
    "mdq asrm hcl33"
  ],
  [
    "anxiety",
    "Тревога и паника",
    "gad7 shars stai lsas phillips pdsssr"
  ],
  [
    "mixed",
    "Общий дистресс и многопрофильный скрининг",
    "hads dass21 pdsq scl90 un_wasserman"
  ],
  [
    "ocd",
    "Обсессии и компульсии",
    "moci ybocs"
  ],
  [
    "trauma",
    "Травма и диссоциация",
    "caps5 itq pcl5 des2"
  ],
  [
    "safety",
    "Суицидальный риск и безнадёжность",
    "cssrs bhs"
  ],
  [
    "psychosis",
    "Психотические симптомы",
    "panss sops"
  ],
  [
    "substance",
    "Употребление алкоголя",
    "rusaudit"
  ],
  [
    "sleep",
    "Сон",
    "isi"
  ],
  [
    "eating",
    "Пищевое поведение",
    "eat26 debq"
  ],
  [
    "somatic",
    "Соматические симптомы",
    "phq15"
  ],
  [
    "emotion",
    "Эмоции и саморегуляция",
    "ders tas20 guilt45"
  ],
  [
    "personality",
    "Личность и схемы",
    "smol cattell16pf tipi shmishek bsl23 sapas mmpi566 ysq_s3r"
  ],
  [
    "neurodev",
    "Нейроразвитие",
    "asrs aq10 raads14 catq"
  ],
  [
    "cognition",
    "Когнитивные функции и мышление",
    "raven schulte stroop tmt gonogo mmse fourth_extra luria10"
  ],
  [
    "wellbeing",
    "Благополучие, выгорание и функционирование",
    "mbi who5 whodas12"
  ],
  [
    "therapy",
    "Психотерапевтический альянс",
    "wais"
  ],
  [
    "explore",
    "Цветовые предпочтения · исследовательские пробы",
    "luscher"
  ]
];
const LAB_SPEC = [
  [
    "itq",
    "ITQ",
    "Международный опросник травмы",
    18,
    0,
    4,
    "P1–P9, затем C1–C9. Учитывайте функциональные нарушения отдельно.",
    "https://psyjournals.ru/journals/cpp/archive/2022_n3/Padun_et_al",
    "Падун и соавт., 2022"
  ],
  [
    "pcl5",
    "PCL-5",
    "Симптомы ПТСР по DSM-5",
    20,
    0,
    4,
    "Стандартная форма за последний месяц. Отдельно оцените событие и критерий A.",
    "https://www.ptsd.va.gov/professional/assessment/adult-sr/ptsd-checklist.asp",
    "National Center for PTSD"
  ],
  [
    "des2",
    "DES-II",
    "Диссоциативные переживания",
    28,
    0,
    100,
    "Проценты от 0 до 100 с шагом 10. Только форма DES-II.",
    "https://www.eomega.org/sites/default/files/resources/des.pdf",
    "Carlson и Putnam"
  ],
  [
    "ybocs",
    "Y-BOCS",
    "Тяжесть обсессий и компульсий",
    10,
    0,
    4,
    "Только оценки специалиста после интервью. Исходная версия, без дополнительных пунктов.",
    "https://pubmed.ncbi.nlm.nih.gov/2684084/",
    "Goodman et al., 1989"
  ],
  [
    "rusaudit",
    "RUS-AUDIT",
    "Скрининг употребления алкоголя",
    10,
    0,
    4,
    "Перенесите баллы пунктов 1–10 из российского бланка. Пункты 9 и 10 допускают 0, 2 или 4. Пропуски не заменяйте нулями.",
    "https://www.who.int/europe/ru/publications/i/item/9789289055765",
    "ВОЗ, российская валидация"
  ],
  [
    "whodas12",
    "WHODAS 2.0 · 12",
    "Повседневное функционирование",
    1,
    0,
    48,
    "Только готовая простая сумма из внешнего протокола за 30 дней. 12 пунктов по 0–4. Не вводите балл IRT.",
    "https://www.who.int/standards/classifications/international-classification-of-functioning-disability-and-health/who-disability-assessment-schedule",
    "ВОЗ"
  ],
  [
    "pdsssr",
    "PDSS-SR",
    "Тяжесть панического расстройства",
    7,
    0,
    4,
    "Версия самоотчёта. Баллы семи пунктов за прошедшую неделю.",
    "https://pubmed.ncbi.nlm.nih.gov/21110405/",
    "Исследование PDSS и PDSS-SR"
  ],
  [
    "shaps",
    "SHAPS",
    "Ангедония",
    14,
    0,
    1,
    "Дихотомический ключ. Любое согласие — 0, любое несогласие — 1. Не используйте SHAPS-C.",
    "https://www.mediasphera.ru/issues/zhurnal-nevrologii-i-psikhiatrii-im-s-s-korsakova/2025/7/1199772982025071110",
    "Российская валидация, 2025"
  ],
  [
    "who5",
    "WHO-5",
    "Индекс благополучия ВОЗ",
    5,
    0,
    5,
    "Последние две недели. Никогда — 0, всё время — 5. Чем выше результат, тем лучше самочувствие.",
    "https://www.who.int/ru/publications/m/item/WHO-UCN-MSD-MHE-2024.01",
    "ВОЗ, 2024"
  ],
  [
    "wais",
    "WAI-S",
    "Рабочий альянс в психотерапии",
    11,
    1,
    7,
    "Российская адаптация 2025 года. Введите исходные оценки без инверсии. Выберите форму ниже.",
    "https://psyjournals.ru/journals/cpp/archive/2025_n2/Khlomov_Pavlenko_Varenov_et_al",
    "Хломов и соавт., 2025"
  ]
];
function registerLab(tests,groups,spec) {
  for(const [id,code,title,count,min,max,help,sourceUrl,authors] of spec){
    const test={id,code,title,count,min,max,help,sourceUrl,authors,external:true,sourceLabel:'Публикация',duration:'Внешний бланк',recommendedAgeText:'Баллы без возрастных норм',shortDesc:'Для специалиста. '+help,
      questions:Array.from({length:count},(_,i)=>({id:'p'+i})),
      getAgeStatus:()=>({status:'adapted',label:'Ввод специалистом',note:help}),
      score:a=>scoreExternal(test,a)}
    test.direct=['pcl5','itq'].includes(id)
    test.duration=test.direct?'Самоотчёт':'Беседа'
    test.shortDesc=test.direct?'Рабочий перевод NeuroLab. Прохождение на сайте без ввода личных сведений.':'Авторские вопросы для беседы без баллов. Отдельно доступен ввод оценок из готового бланка.'
    test.getAgeStatus=()=>({status:'adapted',label:test.direct?'Рабочий перевод':'Для специалиста',note:test.shortDesc})
    tests.push(test)
  }
  const assigned=new Set()
  for(const [id,label,keys] of groups) for(const key of keys.split(' ')){
    const t=tests.find(t=>t.id===key)
    if(!t||assigned.has(key)) throw Error('Проверьте каталог: '+key)
    assigned.add(key)
    Object.assign(t,{category:id,categoryLabel:label,searchIndex:[t.code,t.title,t.shortDesc,label].join(' ').toLowerCase().replace(/ё/g,'е')})
  }
  if(assigned.size!==tests.length)throw Error('Не все методики классифицированы')
}

function scoreExternal(t,a){
  const id=t.id, clinician=id==='wais'&&a.form==='therapist'
  if(id==='wais'&&!['client','therapist'].includes(a.form))throw Error('Выберите форму WAI-S')
  const n=clinician?10:t.count
  const v=Array.from({length:n},(_,i)=>a['p'+i])
  v.forEach((x,i)=>{
    if(!Number.isInteger(x)||x<t.min||x>t.max||x%labStep(id,i)!==0)throw Error('Проверьте балл № '+(i+1))
  })
  const sum=(l=0,r=n)=>v.slice(l,r).reduce((a,b)=>a+b,0)
  let value=sum(),max=n*t.max,level='Сумма баллов',summary=t.help
  const rows=[]
  function row(label,value,note){rows.push({label,value:String(value),note})}
  if(id==='itq'){
    const sets=['Повторное переживание','Избегание','Чувство угрозы','Регуляция эмоций','Я-концепция','Отношения']
    const meets=[0,9].map((start,k)=>{
      const positives=[0,2,4].map((j,i)=>{
        const p=start+j,yes=v[p]>=2||v[p+1]>=2
        row(sets[k*3+i],sum(p,p+2)+' / 8',yes?'Есть ответ ≥ 2':'Оба ответа < 2')
        return yes
      })
      const fi=v.slice(start+6,start+9).some(x=>x>=2)
      row('Влияние на жизнь · '+(k?'C':'P'),fi?'Есть':'Не отмечено','Хотя бы один ответ ≥ 2')
      row(k?'Нарушения самоорганизации':'Симптомы ПТСР',sum(start,start+6)+' / 24','Сумма шести симптомов')
      return fi&&positives.every(Boolean)
    })
    value=sum(0,6)+sum(9,15);max=48
    level='Сумма симптомов'
    summary=meets[0]?(meets[1]?'Оба блока отвечают кластерному правилу с функциональными нарушениями.':'Кластерное правило с нарушениями выполнено только для блока P.'):'Кластерное правило блока P с нарушениями не выполнено.'
  }
  if(id==='pcl5'){
    const flags=[[0,5,1],[5,7,1],[7,14,2],[14,20,2]].map(([l,r,min],i)=>{
      const c=v.slice(l,r).filter(x=>x>=2).length
      row('Кластер '+ 'BCDE'[i],sum(l,r)+' / '+4*(r-l),'Ответов ≥ 2: '+c+' · требуется '+min)
      return c>=min
    })
    summary='Симптомное правило B–E '+(flags.every(Boolean)?'выполнено':'не выполнено')+'. Проверьте событие, длительность, влияние на жизнь и исключения.'
  }
  if(id==='des2'){value=Math.round(value/28*100)/100;max=100;level='Среднее, %';summary='Средняя частота диссоциативных переживаний по 28 ответам.'}
  if(id==='ybocs'){row('Обсессии',sum(0,5),'0–20');row('Компульсии',sum(5),'0–20');summary='Оценка тяжести по интервью специалиста. Большее значение отражает более выраженные симптомы.'}
  if(id==='rusaudit')summary='Итог десяти пунктов. Используйте правила российской версии для конкретной цели скрининга.'
  if(id==='whodas12'){level='Внешняя простая сумма';summary='Выше балл — больше ограничений функционирования. Баллы IRT не сопоставимы с этой суммой.'}
  if(id==='pdsssr')summary='Более высокая сумма соответствует большей выраженности панической симптоматики.'
  if(id==='shaps')summary='Число ответов, указывающих на снижение способности получать удовольствие.'
  if(id==='who5'){row('Исходный балл',value,'0–25');value*=4;max=100;level='Индекс благополучия';summary='Более высокий индекс отражает лучшее самочувствие за последние две недели.'}
  if(id==='wais'){
    if(!clinician)value+=16-2*(v[2]+v[8])
    level=clinician?'Терапевт · 10 пунктов':'Клиент · 11 пунктов'
    summary='Выше балл — сильнее рабочий альянс. Сравнивайте только одинаковые формы.'
    row('Ключ',clinician?'Прямой':'Инверсия 3, 9',clinician?'10–70':'11–77')
  }
  row(level,value+' / '+max,'Без диагностического порога')
  return {external:true,primaryValue:value+' / '+max,level,summary,severityColor:'slate',normalizedPct:null,
    recommendation:'Сверьте с исходным протоколом и данными беседы. Автоматическая диагностика отключена.',
    ageNote:'Возрастные нормы не применялись.',extraNotes:[t.direct&&!a.manual?'Рабочий перевод NeuroLab с английского. Валидация перевода не проводилась. '+(id==='itq'?'ITQ · Cloitre et al.':'PCL-5 · National Center for PTSD'):'Баллы перенесены специалистом. '+t.authors],keyBreakdown:rows,
    chartType:'bar',chartMax:max,chartData:{labels:[t.code],datasets:[{label:level,data:[value],backgroundColor:'#0f766e'}]}}
}

function labStep(id,i){return id==='des2'?10:id==='rusaudit'&&i>=8?2:1}

function externalView(t){
  const a=state.currentAnswers, id=t.id
  const fields=t.questions.map(({id:key},i)=>{
    const step=labStep(id,i)
    const name=id==='itq'?(i<9?'P':'C')+(i%9+1):id==='whodas12'?'Итог':'№ '+(i+1)
    return `<label class="text-sm text-slate-600">${name}<input name="${key}" required type="number" inputmode="numeric" min="${t.min}" max="${t.max}" step="${step}" value="${a[key]??''}" placeholder="${t.min}–${t.max}" class="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2"></label>`
  }).join('')
  return `<form id="labForm" class="bg-white rounded-2xl p-6 border space-y-5">
    <div class="text-sm font-bold text-teal-700">ДЛЯ СПЕЦИАЛИСТА · ВНЕШНИЙ ПРОТОКОЛ</div>
    <h2 class="text-xl font-bold">${t.code} · ${t.title}</h2>
    <p>${t.help}</p><p class="text-sm">Используйте разрешённый бланк указанной версии. Не вводите ответы из другой адаптации. Пропуски недопустимы. <a class="underline text-teal-700" target="_blank" rel="noopener noreferrer" href="${t.sourceUrl}">${t.authors} ↗</a></p>
    ${id==='wais'?`<select name="roleChoice" required class="border p-2 rounded-lg"><option value="">Выберите форму</option><option value="client">Клиент · 11</option><option value="therapist">Терапевт · 10</option></select>`:''}
    <div class="grid grid-cols-3 sm:grid-cols-6 gap-3">${fields}</div>
    <button type="button" id="labBack" class="mr-4">Назад</button><button class="bg-teal-700 text-white rounded-lg px-4 py-2">Сохранить результат</button></form>`
}

function bindExternal(t){
  const f=document.getElementById('labForm'),a=state.currentAnswers
  const role=f.elements.namedItem('roleChoice')
  function sync(){
    if(!role)return
    a.form=role.value
    const last=f.elements.namedItem('p10')
    last.disabled=a.form==='therapist'
    last.parentElement.hidden=last.disabled
  }
  if(role){role.value=a.form||'';sync();role.onchange=()=>{for(const q of t.questions){delete a[q.id]; f.elements.namedItem(q.id).value=''}sync()}}
  f.oninput=()=>{for(const q of t.questions){const x=f.elements.namedItem(q.id);if(x.value&&!x.disabled)a[q.id]=x.valueAsNumber;else delete a[q.id]}}
  document.getElementById('labBack').onclick=()=>{state.view='catalog';render()}
  f.onsubmit=e=>{
    e.preventDefault();sync();f.oninput()
    try{t.score(a)}catch(err){showToast(err.message,'error');return}
    completeActiveTest(t)
  }
}

function trialOrders(trials){
  const shuffle=x=>{for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x}
  const offset=Math.floor(Math.random()*4)
  const slots=shuffle(trials.map((_,i)=>(i+offset)%4))
  return Object.fromEntries(trials.map((t,i)=>{
    const order=shuffle([0,1,2,3].filter(x=>x!==t.target))
    order.splice(slots[i],0,t.target)
    return [t.id,order]
  }))
}
function renderSymptomMindMapBlock(latestMap){
  const e=escapeXml,all=Object.values(latestMap),limited=state.mindMapFilter==='elevated'
  const visible=all.filter(({result:r})=>!limited||r.safetyFlag||['amber','rose','orange'].includes(r.severityColor))
  const links=evaluateClinicalLinks(latestMap).map(l=>l.tests.filter(id=>visible.includes(latestMap[id]))).filter(ids=>ids.length>1)
  const groupMap=new Map()
  for(const r of visible){
    const label=TESTS.find(t=>t.id===r.testId)?.categoryLabel||'Другие'
    if(!groupMap.has(label))groupMap.set(label,[])
    groupMap.get(label).push(r)
  }
  const clip=(x,n)=>e(String(x??'').length>n?String(x).slice(0,n-1)+'…':x)
  let y=62
  const nodes=[]
  for(const [label,recs] of groupMap){
    const mid=y+recs.length*35
    const split=label.lastIndexOf(' ',26)
    const parts=label.length>26&&split>0?[label.slice(0,split),label.slice(split+1)]:[label]
    nodes.push(`<path d="M22 ${mid} H320" stroke="#90b5ae" fill="none"/><circle cx="22" cy="${mid}" r="5" fill="#0f766e"/>
    <rect x="42" y="${mid-28}" width="255" height="56" rx="12" fill="#def0eb"/>
    ${parts.map((s,i)=>`<text x="56" y="${mid+5+(i-(parts.length-1)/2)*18}" fill="#134e4a" font-weight="bold">${e(s)}</text>`).join('')}
    <path d="M320 ${y+35} V${y+70*recs.length-35}" stroke="#90b5ae"/>`)
    for(const rec of recs){
      const r=rec.result,color=r.safetyFlag?'#b91c1c':({rose:'#be123c',orange:'#c2410c',amber:'#a16207',emerald:'#047857'})[r.severityColor]||'#64748b'
      const refs=links.flatMap((ids,i)=>ids.includes(rec.testId)?[i+1]:[]).join(', ')
      nodes.push(`<path d="M320 ${y+35} h20" stroke="#90b5ae"/>
      <g transform="translate(340 ${y+5})" role="button" tabindex="0" style="cursor:pointer" data-mindmap-rec="${e(rec.id)}">
      <title>${e([rec.testCode,rec.timestamp,r.primaryValue,r.level].join(' · '))}</title>
      <rect width="544" height="60" rx="10" fill="white" stroke="#cbdcd8"/>
      <rect width="5" height="44" y="8" fill="${color}" rx="2"/>
      <text x="16" y="23" font-weight="bold">${clip(rec.testCode,27)}</text>
      <text x="526" text-anchor="end" y="23" font-weight="bold" fill="${color}">${clip(r.primaryValue,27)}</text>
      <text x="16" y="45" font-size="13" fill="#475569">${clip((r.safetyFlag?'! Безопасность · ':'')+r.level,48)}</text>
      <text x="526" y="45" text-anchor="end" font-size="12" fill="#0f766e">${refs?'Связи '+clip(refs,14):''}</text></g>`)
      y+=70
    }
    y+=14
  }
  const h=y+16
  return `<section class="p-4 bg-white border rounded-2xl">
  <div class="flex gap-3 flex-wrap items-center mb-3"><h2 class="font-bold mr-auto">Карта обследования</h2>
  ${[['all','Все'],['elevated','Сигналы']].map(([key,title])=>`<button data-mm-filter="${key}" aria-pressed="${state.mindMapFilter===key}" class="rounded-lg px-3 py-2 ${state.mindMapFilter===key?'bg-teal-700 text-white':'bg-slate-100'}">${title}</button>`).join('')}
  ${visible.length?'<button id="downloadMindMapPngBtn" class="text-teal-700">Скачать PNG</button>':''}</div>
  ${!visible.length?'<p>Нет отмеченных сигналов в текущем фильтре.</p>':`<div style="overflow:auto;max-height:72vh"><svg id="symptomMindMapSvg" xmlns="http://www.w3.org/2000/svg" width="900" height="${h}" viewBox="0 0 900 ${h}" style="width:100%;min-width:760px;height:auto" font-family="Arial,sans-serif" font-size="15" fill="#183832">
  <rect width="900" height="${h}" rx="14" fill="#f6f9f8"/><text x="18" y="33" font-weight="bold">Профиль · ${visible.length} из ${all.length}</text>
  <text x="356" y="33" font-size="14">Последние результаты по методикам</text><path d="M22 46 V${y-48}" stroke="#90b5ae"/>${nodes.join('')}</svg></div>`}
  <p class="text-xs text-slate-600 mt-3">Выберите узел, чтобы открыть протокол. Цвет повторяет отметку шкалы. Серый — без оценки выраженности. Связи отражают совместные сигналы, причинность не установлена.</p>
  ${links.map((ids,i)=>`<p class="text-sm mt-2">${i+1}. ${ids.map(id=>e(latestMap[id].testCode)).join(' ↔ ')}</p>`).join('')}</section>`
}

function labWord(list,title,images=''){
  const e=escapeXml
  const latest=Object.fromEntries(list.filter(x=>!x.result.pendingCoding).map(x=>[x.testId,x]))
  const final=evaluateClinicalLinks(latest).map(l=>'<div class="box-indigo"><b>'+e(l.title)+'</b><p>'+e(l.text)+'</p></div>')
  const details=list.map((rec,i)=>{
    const r=rec.result,p=rec.profile||{},name=`${i+1}. ${e(rec.testCode)} · ${e(rec.timestamp)}`
    const pd=r.pendingCoding||r.external?null:getProvisionalDiagnosis(rec)
    if(pd&&!pd.isNormal)final.push(`<div class="box-indigo"><p><b>${name}</b></p><p>${e(pd.headline)}</p>`+
      [['МКБ-10',pd.icd10],['МКБ-11',pd.icd11],['DSM-5',pd.dsm5],['Для уточнения',pd.diffNote]].filter(x=>x[1]).map(([a,b])=>`<p>${a} — ${e(b)}</p>`).join('')+'</div>')
    const fields=[['Показатель',r.primaryValue],['Уровень',r.level],['Интерпретация',r.summary],['Возраст и нормы',r.ageNote],
    [r.leadingTraits?.title||'Профиль',r.leadingTraits?.traits],['Основание',r.leadingTraits?.basis],['Рекомендации',r.recommendation],['Заметка специалиста',rec.doctorNote]]
    if(rec.testId==='fourth_extra'&&rec.answers?._series==='B'){
      if(rec.answers._feNote)fields.push(['Наблюдения',rec.answers._feNote])
      for(const trial of FOURTH_EXTRA_TRIALS){
        const answer=rec.answers[trial.id]
        if(answer)fields.push([trial.title,(trial.cards[answer.choiceIdx]?.label||'нет выбора')+' · '+(answer.timeSec??'—')+' с'])
      }
    }
    const rows=(r.keyBreakdown||[]).map(k=>`<tr><td>${e(k.label)}</td><td>${e(k.value)}</td><td>${e(k.note)}</td></tr>`).join('')
    return `<h2>${name}</h2><p><strong>${e(rec.testTitle)}</strong></p><p>Возраст — ${e(p.age||'не указан')} · Пол — ${p.sex==='female'?'женский':p.sex==='male'?'мужской':'не указан'}</p>
    ${r.safetyFlag?`<div class="box-warn"><b>Безопасность</b> ${e(r.safetyMessage)}</div>`:''}
    ${r.pendingCoding?'<p><b>Ожидается кодирование специалистом</b></p>':''}
    ${fields.filter(x=>x[1]!=null&&x[1]!=='').map(([k,v])=>`<p><strong>${e(k)}</strong> — ${e(v)}</p>`).join('')}
    ${(r.extraNotes||[]).map(x=>`<p>${e(x)}</p>`).join('')}
    ${rows?`<table class="keys"><thead><tr><th>Шкала / показатель</th><th>Результат</th><th>Пояснение</th></tr></thead><tbody>${rows}</tbody></table>`:''}`
  }).join('')
  return `<h1>Протокол обследования · ${e(title)}</h1>
    <p>Методик — ${new Set(list.map(r=>r.testId)).size}. Прохождений — ${list.length}. Сформировано ${new Date().toLocaleDateString('ru-RU')}.</p>
    ${details}${images}
    <h2>Предположительные диагнозы и направления уточнения</h2>
    <p>Гипотезы по отдельным результатам требуют клинической проверки. Сами по себе баллы не устанавливают диагноз.</p>
    ${final.join('')||'<p>Автоматические гипотезы не сформированы.</p>'}`
}

function reportScope(rec){
  return state.history.filter(r=>!!r.savedToArchive===!!rec.savedToArchive&&getPatientKey(r)===getPatientKey(rec))
}

async function exportHistoryToWord(rec=null){
  const list=rec?reportScope(rec):getFilteredHistory()
  if(!list.length)return showToast('Нет протоколов для экспорта','error')
  if(new Set(list.map(getPatientKey)).size>1)return showToast('В приёме несколько пациентов. Выберите отдельную карточку.','error')
  const name=getPatientDisplayName(getPatientKey(list[0]))
  if(list.length>1&&!window.confirm(`Сформировать отчёт «${name}»? Прохождений: ${list.length}. Проверьте, что все записи относятся к одному человеку.`))return
  let images=''
  const canvas=document.getElementById(rec?'resultChartCanvas':'summaryChartCanvas')
  if(canvas)try{images=`<h2>${rec?'Профиль · '+escapeXml(rec.testCode):'Сводный профиль по методикам с индексом'}</h2><img width="530" src="${canvas.toDataURL('image/png')}"/>`}catch{}
  const svg=document.getElementById('symptomMindMapSvg')
  if(svg&&svg.viewBox.baseVal.height<=1120){
    const png=await svgToPngDataUrl(svg,1350,svg.viewBox.baseVal.height*1.5)
    if(png)images+=`<h2>Карта обследования · текущий фильтр</h2><img width="560" src="${png}"/>`
  }
  downloadWordDoc('Протокол обследования',labWord([...list].reverse(),name,images),'neurolab_report.doc')
}

const betaItems={
  "itq": [
    "Сны, которые расстраивали вас и воспроизводили событие целиком или частично.",
    "Очень яркие образы или воспоминания, при которых казалось, что всё снова происходит здесь и сейчас.",
    "Стремление избегать мыслей, чувств или телесных ощущений, напоминающих о случившемся.",
    "Стремление избегать людей, мест, разговоров, занятий или ситуаций, напоминающих о случившемся.",
    "Повышенная настороженность, ощущение, что нужно постоянно быть начеку.",
    "Вы легко вздрагивали или пугались.",
    "Насколько эти трудности повлияли на ваши отношения или общение с людьми?",
    "Насколько они повлияли на работу или способность работать?",
    "Насколько они затронули другие важные сферы жизни, например учёбу, заботу о семье или досуг?",
    "Когда я расстраиваюсь, мне требуется много времени, чтобы успокоиться.",
    "Я чувствую оцепенение, словно мои эмоции отключены.",
    "Мне кажется, что я неудачник.",
    "Я чувствую, что ничего не сто́ю.",
    "Я чувствую отдалённость от других людей или оторванность от них.",
    "Мне трудно сохранять эмоциональную близость с людьми.",
    "Насколько эти трудности с эмоциями, отношением к себе и близостью вызывали переживания по поводу ваших отношений или общения с людьми?",
    "Насколько они влияли на работу или способность работать?",
    "Насколько они затронули другие важные сферы жизни, например учёбу, семейные обязанности или досуг?"
  ],
  "pcl5": [
    "Непрошеные, тревожащие воспоминания о событии, которые возвращались снова и снова.",
    "Повторяющиеся тревожные сны о случившемся.",
    "Внезапное ощущение, будто вы вновь переживаете событие, или действия, как если бы оно происходило снова.",
    "Сильное огорчение или тревога, когда что-то напоминало о случившемся.",
    "Сильная телесная реакция на напоминания, например сердцебиение, нехватка воздуха или потливость.",
    "Попытки избегать воспоминаний, мыслей и чувств, связанных с событием.",
    "Попытки избегать внешних напоминаний о событии, например людей, мест, бесед, занятий, вещей или ситуаций.",
    "Трудности с тем, чтобы вспомнить важные части случившегося.",
    "Стойкие резко отрицательные представления о себе, других людях или мире, например убеждение, что никому нельзя доверять.",
    "Обвинение себя или кого-то ещё в случившемся или его последствиях.",
    "Сильные неприятные чувства, например страх, ужас, гнев, вина или стыд.",
    "Потеря интереса к занятиям, которые раньше нравились.",
    "Ощущение отдалённости или отчуждения от других людей.",
    "Трудности с переживанием приятных чувств, например радости или любви к близким.",
    "Раздражительность, вспышки гнева или агрессивное поведение.",
    "Чрезмерный риск или поступки, от которых вы могли пострадать.",
    "Повышенная бдительность, постоянная готовность к опасности.",
    "Вы стали легко пугаться или вздрагивать.",
    "Трудности с сосредоточением.",
    "Трудности с засыпанием или поддержанием сна."
  ],
  "ybocs": [
    "Вспомните последний раз, когда мысль возвращалась вопреки вашему желанию. Что тогда происходило?",
    "Что вы сделали, чтобы стало спокойнее? Были ли действия или мысленные проверки, которые пришлось повторить?",
    "Что, по вашим ощущениям, произошло бы, если бы вы отложили это действие?",
    "Сколько времени в обычный день уходит на сами мысли и сколько на действия в ответ?",
    "От чего приходится отказываться? Как близкие участвуют в этих ситуациях?"
  ],
  "pdsssr": [
    "Опишите последний внезапный приступ страха или сильного дискомфорта. Как он начался и что вы заметили в теле?",
    "Сколько подобных эпизодов случилось за неделю и как они закончились?",
    "Как ожидание следующего приступа меняет ваши планы?",
    "Есть ли места, поездки или физические нагрузки, которых вы стали избегать?",
    "Как это сказывается на работе, учёбе и встречах с людьми?"
  ],
  "des2": [
    "Бывали ли моменты, когда вы не могли восстановить в памяти часть дня?",
    "Случалось ли ощущать, что окружающее выглядит непривычным или нереальным?",
    "Было ли чувство, будто вы наблюдаете за собственными действиями со стороны?",
    "Как часто это происходит, сколько длится и что этому предшествует?",
    "Как это связано со сном, самочувствием, лекарствами или употреблением веществ?"
  ],
  "rusaudit": [
    "Когда вы в последний раз употребляли алкоголь и что именно вы пили?",
    "Как выглядит типичная неделя? Вспомните объёмы напитков и их крепость.",
    "Бывало ли, что вы выпивали больше, чем собирались? Что происходило потом?",
    "Как употребление влияло на сон, здоровье, обязанности и отношения?",
    "Пробовали ли вы изменить привычки? Как при этом менялось самочувствие?"
  ],
  "whodas12": [
    "Какие дела за прошедший месяц требовали больше всего усилий по состоянию здоровья?",
    "Как проходил обычный день дома, на работе или учёбе?",
    "Что изменилось в передвижении и уходе за собой?",
    "Как удавалось сосредоточиться, запоминать планы и взаимодействовать с людьми?",
    "Какая помощь была нужна и в чём хотелось бы вернуть самостоятельность?"
  ],
  "shaps": [
    "Вспомните занятие, которое прежде приносило удовольствие. Как вы воспринимаете его теперь?",
    "Что меняется между ожиданием приятного события и тем, что вы чувствуете во время него?",
    "Что вы замечаете во время еды, прогулки или прослушивания музыки?",
    "Какие чувства оставляет общение с близкими?",
    "В каких обстоятельствах удовольствие всё же появляется?"
  ],
  "who5": [
    "Как вы описали бы своё самочувствие за две недели?",
    "В какие моменты вы чувствовали прилив сил или спокойствие?",
    "Как вы восстанавливаетесь после нагрузки и сна?",
    "Что за это время вас увлекло? Как это повлияло на настроение?"
  ],
  "wais": [
    "Как бы вы описали общую цель нашей работы?",
    "Какая часть последней встречи оказалась для вас полезной и какая вызвала сомнения?",
    "Насколько свободно вы можете сказать мне, когда не согласны со мной?",
    "Как вы понимаете смысл того, что мы делаем между встречами?",
    "Что вы хотели бы изменить в следующей встрече?"
  ]
};
function betaView(t){
 const id=t.id,a=state.currentAnswers,items=betaItems[id],direct=['pcl5','itq'].includes(id)
 const exit='<button type="button" id="questionExit" class="text-sm font-semibold text-teal-800 py-2">← Каталог</button>'
 if(a.manual)return '<button id="switchForm" class="mb-3 font-semibold text-teal-800">← Вернуться к вопросам</button>'+externalView(t)
 const manual='<button id="switchForm" class="text-sm text-teal-800 font-semibold py-3">Ввести оценки из готового бланка →</button>'
 if(!direct)return `<section class="betaSheet">${exit}<div class="betaKicker">Для специалиста · ориентиры беседы</div>
 <h2>${t.title}</h2><p>Авторские вопросы NeuroLab. Это отдельная беседа без баллов. Для расчёта ${t.code} используйте заполненный оригинальный бланк.</p>
 ${manual}<ol>${items.map((q,i)=>`<li><strong>${i+1}.</strong> ${q}</li>`).join('')}</ol>
 <label>Заметки к беседе · только вымышленные данные<textarea id="talkNotes" maxlength="3000" placeholder="Ответы и наблюдения" class="border rounded-xl p-3 w-full mt-2" rows="5">${escapeXml(a.notes||'')}</textarea></label><p>Скопируйте заметки до выхода из беседы. Они не записываются в результаты шкалы.</p>
 <button class="betaAction" id="copyTalk">Скопировать заметки</button></section>`
 const i=state.currentStepIndex,isItq=id==='itq',n=items.length,stamp=isItq?(i<9?'P':'C')+(i%9+1):i+1
 const instruction=!isItq?'Держите в уме самое тяжёлое для вас событие. Насколько за последний месяц вас беспокоило следующее?':i<6?'Подумайте о событии, которое беспокоит вас больше всего. Насколько за последний месяц вас беспокоило следующее?':i<9?'Вспомните, как перечисленные переживания влияли на вашу жизнь за последний месяц.':i<15?'Насколько это описание соответствует тому, как вы обычно себя чувствуете, воспринимаете себя и общаетесь с людьми?':'Подумайте о влиянии этих трудностей за последний месяц.'
 return `<section class="betaSheet">${exit}<div class="betaKicker">${state.hideTestTitle?'Опросник':t.code} · ${i+1} из ${n}</div>
 <progress value="${i+1}" max="${n}" style="width:100%;accent-color:#0f766e"></progress>
 <p class="betaNotice">Рабочий перевод NeuroLab без клинической валидации. Только для тестирования. Можно прервать прохождение в любой момент.</p>
 <p>${instruction}</p><fieldset><legend>${stamp}. ${items[i]}</legend>
 ${['Совсем нет','Немного','Умеренно','Довольно сильно','Крайне сильно'].map((label,k)=>`<label class="betaOption"><input type="radio" name="betaAnswer" value="${k}" ${a['p'+i]===k?'checked':''}>${label}</label>`).join('')}</fieldset>
 <div style="display:flex;justify-content:space-between;align-items:center"><button id="betaPrev" ${i?'':'disabled'} class="disabled:opacity-30">Назад</button><button class="betaAction" id="betaNext" ${a['p'+i]===undefined?'disabled':''}>${i===n-1?'К результату':'Далее →'}</button></div>
 ${i===0?manual:''}</section>`
}
function betaBind(t){
 const a=state.currentAnswers,i=state.currentStepIndex,el=id=>document.getElementById(id)
 const move=n=>{state.currentStepIndex=n;render();window.scrollTo(0,0)}
 if(el('switchForm'))el('switchForm').onclick=()=>{state.currentAnswers={manual:!a.manual,notes:a.notes||''};move(0)}
 if(a.manual)return bindExternal(t)
 el('questionExit').onclick=()=>{state.view='catalog';state.currentAnswers={};move(0)}
 if(el('talkNotes')){
   el('talkNotes').oninput=e=>a.notes=e.target.value
   el('copyTalk').onclick=()=>copyTextSafe('Беседа NeuroLab · '+t.title+' · без подсчёта баллов\n'+(a.notes||''))
   return
 }
 document.querySelectorAll('[name="betaAnswer"]').forEach(r=>r.onchange=()=>{a['p'+i]=Number(r.value);el('betaNext').disabled=false})
 el('betaPrev').onclick=()=>{if(i>0)move(i-1)}
 el('betaNext').onclick=()=>{
   if(a['p'+i]===undefined)return
   if(i+1<t.count)return move(i+1)
   try{t.score(a)}catch(e){showToast(e.message,'error');return}
   completeActiveTest(t)
 }
}
function scoreDeck(a){
 const coding=a._feCoding||{}, labels={cat:'Категория',sit:'Ситуация',lat:'Особый признак',circ:'Подробное описание',para:'Неясная логика',res:'Отвлечённое рассуждение',div:'Смена основания',err:'Отказ / нет ответа',alt:'Альтернативное обоснование'}
 const count=FOURTH_EXTRA_TRIALS.filter(t=>labels[coding[t.id]]).length
 const data=Object.keys(labels).map(k=>FOURTH_EXTRA_TRIALS.filter(t=>coding[t.id]===k).length)
 return {primaryValue:count+' / 15',level:count===15?'Разметка завершена':'Ожидает разметки',pendingCoding:count!==15,qualitative:true,severityColor:'slate',normalizedPct:null,
 summary:'Показано число проб, размеченных специалистом. Альтернативное обоснование допустимо. Совпадение с ориентиром само по себе не оценивается.',
 recommendation:'Сопоставьте объяснения и устойчивость выбранного основания. Уточните, знакомы ли участнику предметы и слова.',
 ageNote:'Авторская серия B · без возрастных норм и клинических порогов.',extraNotes:[],chartType:'bar',chartMax:15,chartData:{labels:Object.values(labels),datasets:[{label:'Количество проб',data,backgroundColor:'#0e7569'}]},
 keyBreakdown:FOURTH_EXTRA_TRIALS.map((t,i)=>({label:(i+1)+'. '+t.title,value:t.cards[a[t.id]?.choiceIdx]?.label||'Без выбора',note:labels[coding[t.id]]||'Не размечено'}))}
}
