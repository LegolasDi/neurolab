// Run with node test.cjs from this directory. Synthetic records only.
const fs=require('node:fs')
const read=p=>fs.readFileSync(p,'utf8')
const doc={getElementById:()=>null,querySelectorAll:()=>[],addEventListener(){}}
const win={navigator:{},matchMedia:()=>({matches:false})}
const script=read('integration.js')+'\n'+read('cards.js')+'\n'+read('index.html').split('<script>')[1].split('</script>')[0]
const run=new Function('window','document','navigator','localStorage','location',script+'\n'+checks.toString()+'\nreturn checks()')
console.log(run(win,doc,{userAgent:''},{getItem(){return null},setItem(){}},{}),'checks passed')
function checks(){
  let checks=0
  function ok(x,label){if(!x)throw Error(label);checks++}
  function rejects(fn,label){let threw=false;try{fn()}catch{threw=true}ok(threw,label)}
  const find=id=>TESTS.find(t=>t.id===id)
  const scores={itq:48,pcl5:80,des2:100,ybocs:40,rusaudit:40,whodas12:48,pdsssr:28,shaps:14,who5:100,wais:77}
  ok(TESTS.length===61&&new Set(TESTS.map(t=>t.id)).size===61,'catalog')
  ok(CATEGORIES.length===20,'categories')
  for(const cat of CATEGORIES){
    state.categoryFilter=cat.id
    const expected=TESTS.filter(t=>cat.id==='all'||t.category===cat.id)
    ok(expected.length>0&&renderCatalogView(true).match(/data-start-test=/g).length===expected.length,cat.id)
  }
  state.categoryFilter='all'
  const records=[]
  for(const [id,max] of Object.entries(scores)){
    const t=find(id),a={form:'client'},b={form:'client'}
    for(const [i,q] of t.questions.entries()){
      const rev=id==='wais'&&[2,8].includes(i)
      a[q.id]=rev?t.min:t.max;b[q.id]=rev?t.max:t.min
    }
    ok(t.score(a).primaryValue===max+' / '+max,'max '+id)
    ok(t.score(b).primaryValue===(id==='wais'?11:0)+' / '+max,'min '+id)
    rejects(()=>t.score({...a,p0:undefined}),id+' missing')
    rejects(()=>t.score({...a,p0:t.max+1}),id+' range')
    const r={profile:{name:'TEST'},testId:id,result:t.score(a),testCode:t.code,testTitle:t.title,answers:a,id:'rec_'+id,timestamp:'TEST'}
    records.push(r);state.activeResultRecord=r;state.activeTestId=id;state.currentAnswers={}
    ok(renderTestView().includes('labForm')&&renderResultView().includes(r.result.primaryValue)&&!getProvisionalDiagnosis(r),id+' rendering')
  }
  const a=records[0].answers
  ok(find('itq').score({...a,p15:0,p16:0,p17:0}).summary.includes('только'),'ITQ C impairment')
  ok(find('itq').score({...a,p6:0,p7:0,p8:0}).summary.includes('не выполнено'),'ITQ P impairment')
  ok(find('pcl5').score({...records[1].answers,p5:1,p6:0}).summary.includes('не выполнено'),'PCL C')
  rejects(()=>find('des2').score({...records[2].answers,p3:15}),'DES step')
  rejects(()=>find('rusaudit').score({...records[4].answers,p9:3}),'AUDIT step')
  ok(find('wais').score({...records[9].answers,form:'therapist',p2:7,p8:7,p10:undefined}).primaryValue==='70 / 70','WAI therapist')
  for(let k=0;k<100;k++){
    const orders=trialOrders(FOURTH_EXTRA_TRIALS),counts=[0,0,0,0]
    for(const tr of FOURTH_EXTRA_TRIALS){
      const ids=orders[tr.id]
      ok(new Set(ids).size===4&&ids.every(i=>window.labArt[tr.id][i].startsWith('data:image/')),'images')
      counts[ids.indexOf(tr.target)]++
    }
    ok(counts.sort().join('')==='3444','balance')
  }
  const phq=find('phq9'),answers=Object.fromEntries(phq.questions.map(q=>[q.id,3]))
  const p={...records[0],id:'phq',testId:'phq9',testCode:phq.code,testTitle:phq.title,answers,result:phq.score(answers,{age:28,sex:'all'}),doctorNote:'<demo>'}
  records.push(p,{...p,id:'phq2',timestamp:'REPEAT'})
  state.history=records
  const html=labWord(records,'<test>')
  ok(html.includes('&lt;demo&gt;')&&!html.includes('<demo>'),'escape')
  ok(html.indexOf('REPEAT')>0&&html.indexOf('REPEAT')<html.indexOf('Предположительные диагнозы')&&html.indexOf('МКБ-10')>html.indexOf('Предположительные диагнозы'),'order')
  ok(renderHistoryView().includes('symptomMindMapSvg'),'history')
  ok(buildClinicalConclusionText().includes('WHO-5'),'clinic')
  const map=Object.fromEntries(TESTS.map(t=>[t.id,{...records[0],testCode:t.code,testId:t.id}]))
  ok(renderSymptomMindMapBlock(map).match(/data-mindmap-rec=/g).length===61,'full map')
  ok(reportScope({...p,profile:{name:'Other'}}).length===0,'other patient')
  return checks
}
