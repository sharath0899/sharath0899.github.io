const termData={
 "Semaglutide": {
  "vomiting": [
   1,
   1,
   1,
   0
  ],
  "diarrhea": [
   1,
   1,
   1,
   0
  ],
  "constipation": [
   1,
   1,
   1,
   0
  ],
  "weight loss": [
   1,
   0,
   1,
   1
  ],
  "abdominal pain": [
   1,
   1,
   1,
   0
  ],
  "fatigue": [
   1,
   1,
   1,
   0
  ],
  "headache": [
   1,
   1,
   1,
   0
  ],
  "abdominal pain upper": [
   1,
   1,
   1,
   0
  ],
  "dizziness": [
   1,
   1,
   1,
   0
  ],
  "dyspepsia": [
   1,
   1,
   1,
   0
  ],
  "abdominal distension": [
   1,
   1,
   1,
   0
  ],
  "pancreatitis": [
   1,
   0,
   1,
   1
  ],
  "nausea": [
   1,
   0,
   1,
   0
  ],
  "loss of appetite": [
   1,
   0,
   1,
   0
  ],
  "blood glucose increased": [
   1,
   0,
   1,
   0
  ],
  "impaired gastric emptying": [
   1,
   0,
   1,
   0
  ],
  "dehydration": [
   1,
   0,
   1,
   0
  ],
  "asthenia": [
   1,
   0,
   1,
   0
  ],
  "malaise": [
   1,
   0,
   1,
   0
  ],
  "dyspnoea": [
   1,
   0,
   1,
   0
  ],
  "arthralgia": [
   1,
   0,
   1,
   0
  ],
  "abdominal pain lower": [
   0,
   1,
   1,
   0
  ],
  "abdominal tenderness": [
   0,
   1,
   1,
   0
  ],
  "allodynia": [
   0,
   1,
   1,
   0
  ],
  "burning sensation": [
   0,
   1,
   1,
   0
  ],
  "cholecystitis": [
   0,
   1,
   1,
   0
  ],
  "dysphagia": [
   0,
   1,
   1,
   0
  ],
  "eructation": [
   0,
   1,
   1,
   0
  ],
  "erythema": [
   0,
   1,
   1,
   0
  ],
  "flatulence": [
   0,
   1,
   1,
   0
  ],
  "gastroenteritis": [
   0,
   1,
   1,
   0
  ],
  "hypotension": [
   0,
   1,
   1,
   0
  ],
  "intestinal obstruction": [
   0,
   1,
   1,
   0
  ],
  "orthostatic hypotension": [
   0,
   1,
   1,
   0
  ],
  "pain of skin": [
   0,
   1,
   1,
   0
  ],
  "rash": [
   0,
   1,
   1,
   0
  ],
  "sensitive skin": [
   0,
   1,
   1,
   0
  ],
  "skin burning sensation": [
   0,
   1,
   1,
   0
  ]
 },
 "Sertraline": {
  "nausea": [
   1,
   1,
   1,
   1
  ],
  "anxiety": [
   1,
   1,
   1,
   1
  ],
  "insomnia": [
   1,
   1,
   1,
   1
  ],
  "fatigue": [
   1,
   1,
   1,
   0
  ],
  "headache": [
   1,
   1,
   1,
   0
  ],
  "dizziness": [
   1,
   1,
   1,
   0
  ],
  "vomiting": [
   1,
   1,
   1,
   0
  ],
  "tremor": [
   1,
   1,
   1,
   0
  ],
  "drowsiness": [
   1,
   1,
   1,
   0
  ],
  "diarrhea": [
   1,
   0,
   1,
   0
  ],
  "depression": [
   1,
   0,
   0,
   1
  ],
  "asthenia": [
   1,
   0,
   1,
   0
  ],
  "malaise": [
   1,
   0,
   1,
   0
  ],
  "arthralgia": [
   1,
   1,
   0,
   0
  ],
  "confusional state": [
   1,
   1,
   0,
   0
  ],
  "pneumonia": [
   1,
   0,
   1,
   0
  ],
  "pruritus": [
   1,
   1,
   0,
   0
  ],
  "abdominal pain": [
   0,
   1,
   1,
   0
  ],
  "decreased libido": [
   0,
   1,
   1,
   0
  ],
  "diaphoresis": [
   0,
   1,
   1,
   0
  ],
  "difficulty concentrating": [
   0,
   1,
   1,
   0
  ],
  "dry mouth": [
   0,
   1,
   1,
   0
  ],
  "dyspepsia": [
   0,
   1,
   1,
   0
  ],
  "ejaculation disorder": [
   0,
   1,
   1,
   0
  ],
  "ejaculation failure": [
   0,
   1,
   1,
   0
  ],
  "enuresis": [
   0,
   1,
   1,
   0
  ],
  "hyperhidrosis": [
   0,
   1,
   1,
   0
  ],
  "irritability": [
   0,
   1,
   1,
   0
  ],
  "lethargy": [
   0,
   1,
   1,
   0
  ],
  "loss of appetite": [
   0,
   1,
   1,
   0
  ],
  "mania": [
   0,
   1,
   1,
   0
  ],
  "tinnitus": [
   0,
   1,
   1,
   0
  ]
 }
};
function showTermSources(drug){
 const sourceData=termData[drug],select=document.querySelector('#safeTerm');
 const previous=select.value;
 select.replaceChildren(...Object.keys(sourceData).map(t=>new Option(t,t)));
 select.value=Object.hasOwn(sourceData,previous)?previous:'nausea';
 select.onchange=()=>{
 const flags=sourceData[select.value];
 document.querySelector('#flags').innerHTML='<p><b>'+drug+'</b> · '+flags.reduce((a,b)=>a+b)+' of 4 sources</p>'+['FAERS reports','DailyMed labels','ClinicalTrials.gov','PubMed'].map((s,i)=>'<div class="between flag"><span>'+s+'</span><b>'+(flags[i]?'Matched':'No match')+'</b></div>').join('');
 }; select.onchange();
}
function showMatrix(){
 const select=document.querySelector('#actual');if(!select)return;
 const labels=['Angiectasia','Erosion','Erythema','Foreign body','Ileocecal valve','Lymphangiectasia','Normal clean mucosa','Pylorus','Reduced mucosal view','Ulcer'];
 const n=[63,88,13,74,34,55,139,34,10,108],correct=[2,18,0,35,9,9,86,15,1,10];
 const m=[[3, 5, 0, 0, 13, 2, 67, 10, 0, 2], [10, 20, 0, 6, 8, 6, 32, 9, 3, 6], [8, 8, 0, 0, 8, 0, 62, 0, 0, 15], [4, 5, 4, 47, 11, 0, 15, 11, 3, 0], [9, 12, 3, 12, 26, 0, 26, 0, 6, 6], [0, 20, 0, 7, 2, 16, 38, 2, 0, 15], [5, 8, 4, 4, 4, 4, 62, 4, 1, 3], [12, 12, 3, 9, 0, 0, 12, 44, 0, 6], [0, 0, 10, 0, 60, 0, 20, 0, 10, 0], [15, 13, 2, 0, 33, 1, 19, 4, 5, 9]];
 select.replaceChildren(...labels.map((t,i)=>new Option(t,i)));select.value='9';
 select.onchange=()=>{
 let i=+select.value;
 document.querySelector('#interpret').textContent=labels[i]+' · '+correct[i]+' of '+n[i]+' correctly classified. Recall '+(100*correct[i]/n[i]).toFixed(1)+'%.';
 document.querySelector('#cm').innerHTML='<caption>Clip predictions by true label (%)</caption><thead><tr><th scope="col">True label</th>'+labels.map((s,j)=>'<th scope="col" title="'+s+'" aria-label="Predicted '+s+'">'+(j+1)+'</th>').join('')+'</tr></thead><tbody>'+m.map((r,j)=>'<tr class="'+(j===i?'active':'')+'"><th scope="row">'+(j+1)+'. '+labels[j]+'</th>'+r.map((v,k)=>'<td title="'+labels[j]+' → '+labels[k]+': '+v+'%" class="shade'+(v>=40?4:v>=25?3:v>=10?2:v?1:0)+'">'+v+'</td>').join('')+'</tr>').join('')+'</tbody>';
 };select.onchange();
}

const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
function init(){
 showMatrix();
 const nav=$('nav'),menu=$('.menu');
 menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
 all('[data-filter]').forEach(b=>b.onclick=()=>{
  all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  all('[data-kind]').forEach(x=>x.hidden=b.dataset.filter!='All'&&x.dataset.kind!==b.dataset.filter)
 });
 all('[data-copy]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied'}catch{b.textContent=b.dataset.copy}});
 if($('.form'))$('.form').onsubmit=e=>{
 e.preventDefault();let f=new FormData(e.target);
 location.href='mailto:sharathkasula14@gmail.com?subject='+encodeURIComponent(f.get('subject'))+'&body='+encodeURIComponent(f.get('body'));
 };
 const panel=$('[data-study]');if(!panel)return;
 const id=panel.dataset.study;
 const bars=(pairs,max,note)=>pairs.map(([label,n,v])=>'<div class="measure"><div class="between"><span>'+label+'</span><strong>'+ (v??n.toLocaleString('en-US'))+'</strong></div><div class="track"><div style="width:'+n/max*100+'%"></div></div></div>').join('')+'<p>'+note+'</p>';
 const groups={
 capsule:{
 'Model comparison':bars([['Baseline macro-F1',.254],['Fold-selected macro-F1',.263],['Baseline ulcer F1',.25],['Fold-selected ulcer F1',.192]],1,'Scores range from 0 to 1. An average across classes can hide a drop for a rare finding.'),
 'Class balance':bars([['Normal clean mucosa',34338],['Other nine classes',12377],['Ulcer subset',854]],46715,'Ulcers are part of the other nine classes. Always predicting normal mucosa gave 73.51% accuracy, compared with 72.94% for the classifier.'),
 'Review queue':'<label>Candidate category <select id="lesion">'+['Erosion','Lymphangiectasia','Angiectasia','Ulcer','Foreign body','Erythema'].map(t=>'<option>'+t+'</option>').join('')+'</select></label><p id="ls"></p>',
 'Video clips':bars([['Fold-selected features',.224],['Averaged predictions',.193]],1,'Macro-F1 on 618 clips of 16 frames. A 5,000-resample video bootstrap gave a 95% interval of −0.050 to 0.066 for the difference, so the improvement remains uncertain.')},
 lung:{'Selection':bars([['Cancer flag',187913],['After subtype check',122473],['After stage check',79702],['Stratified sample',10000]],187913,'We excluded records with “No Cancer” as subtype or stage despite the positive flag.'),
 'Recorded survival':bars([['Stage I',17.4],['Stage II',16.6],['Stage III',16.6],['Stage IV',15.3]],20,'Median recorded months by stage in the synthetic sample, assuming all events observed. No independent censoring status was available.'),
 'Test AUC':bars([['Logistic regression',.4984],['Random forest',.5081],['XGBoost',.4997]],1,'AUC of 0.5 corresponds to chance discrimination. The target was recorded survival of 24 months or less.')},
 dashboard:{'Coverage':bars([['Profiles with linked work',12,'12 / 15'],['Profiles without links',3,'3 / 15']],15,'Aggregate preview at handoff. 681 outputs include 563 core publication records.'),
 'Quality checks':bars([['Core records with DOIs',560],['Within appointment dates',536]],563,'These checks overlap. I reconciled name variants and dates, documented 66 duplicate removals and recovered 37 missing DOIs.')},
 kidney:{'Confusion matrix':'<table><caption>52 holdout cases</caption><tr><th>Actual class</th><th>Predicted CKD</th><th>Predicted no CKD</th></tr><tr><th>CKD</th><td>28</td><td>2</td></tr><tr><th>No CKD</th><td>0</td><td>22</td></tr></table>',
 'Features':'<p>Age describes the patient’s age in years. Blood pressure is a pressure measurement in mmHg. Serum creatinine is a blood measurement recorded in mg/dL. I excluded records missing any of these inputs.</p>'},
 trial:{'Term counts':bars([['Nausea',862],['Vomiting',750],['Fatigue',360],['Dizziness',288],['Headache',276],['Abdominal pain',232],['Constipation',231],['Pancreatitis',147],['Dyspepsia',76]],900,'The nine counts sum to 3,222. These are neither unique patients nor all FAERS reports.'),'Denominators':'<p><b>FAERS</b> · 862 nausea counts divided by 3,222 selected reaction counts gives 26.8%. The selection changes the denominator.</p><p><b>Trial</b> · Participants with nausea divided by participants in a defined trial arm. These fractions cannot be subtracted to estimate reporting differences.</p>'},
 career:{'Review an opening':['Found the job on the employer’s careers page','Checked the requisition ID against my tracker','Recorded the posting date or marked it unknown','Matched each required skill to a real example','Checked the employer’s sponsorship wording'].map(v=>'<label><input type="checkbox"> '+v+'</label>').join('')+'<p id="done"></p>'}
 };
 groups.safety={};
 for(const [drug,total,one,two,three,four] of [['Semaglutide',827,789,26,12,0],['Sertraline',389,357,23,6,3]]){
 groups.safety[drug]=bars([['One source',one],['Two sources',two],['Three sources',three],['Four sources',four]],total,(total-one)+' of '+total+' terms appeared in multiple sources ('+((total-one)/total*100).toFixed(2)+'%). The remainder appeared in one source.');
 }
 const d=groups[id];if(!d)return;
 const out=panel.querySelector('[aria-live]');
 for(const name in d){
 const b=document.createElement('button');b.textContent=name;panel.querySelector('.tabs').append(b);
 b.onclick=()=>{
 all('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));out.innerHTML=d[name];if(id==="safety")showTermSources(name);
 if($('#lesion'))($('#lesion').onchange=()=>$('#ls').textContent='150 candidates prepared. '+(['135 matched the ensemble’s top prediction.','13 matched the ensemble’s top prediction.'][$('#lesion').selectedIndex]||'')+' Expert labels pending. Selection categories are unverified.')();
 if($('#done'))(out.onchange=()=>$('#done').textContent=all('input:checked').length+' of 5 checks complete. Nothing is saved or submitted.')();
 }}
 panel.querySelector('button').click();
}
init();
