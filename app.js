function showView(id){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===id));
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));

const lessonContent=[
  {title:'الدرس 6.1: أشكال الطاقة',items:['الطاقة هي القدرة على إحداث تغيير.','الطاقة الحركية للطاقة للأجسام المتحركة، وتعتمد على الكتلة والسرعة.','طاقة الوضع مخزنة بسبب موقع الجسم أو بنيته، ومنها طاقة الوضع الجذبية والكيميائية والنووية.','الطاقة تنقسم إلى حركية ووضع ميكانيكية، كهربائية، حرارية، صوتية، زلزالية، إشعاعية.']},
  {title:'الدرس 6.2: التحولات والشغل',items:['قانون حفظ الطاقة: لا تُستحدث الطاقة ولا تفنى؛ بل تتحول من شكل إلى آخر.','عربة الأفعوانية تتحول بين طاقة الوضع الجذبية والطاقة الحركية.','الشغل يحدث عند انتقال الطاقة إلى جسم بقوة تؤثر على مسافة واتجاه حركة.','معادلة الشغل: الشغل (جول) = القوة (نيوتن) × المسافة (متر).']},
  {title:'الدرس 6.3: الآلات البسيطة',items:['الآلة البسيطة تُغيّر مقدار القوة المبذولة أو اتجاهها أو المسافة التي تؤثر فيها.','الأمثلة: الرافعة، المستوى المائل، الوتد، البرغي، العجلة والمحور، والبكرة.','الآلة المعقدة تتكون من آلة بسيطة أو أكثر؛ والدراجة مثال عليها.','الكفاءة = الشغل الناتج ÷ الشغل المبذول × 100%.']}
];
function openLesson(index){
  const panel=document.getElementById('lessonPanel');
  panel.className='lesson-panel';
  panel.innerHTML=`<h2>${lessonContent[index].title}</h2><ul>${lessonContent[index].items.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  panel.scrollIntoView({behavior:'smooth',block:'center'});
}

const force=document.getElementById('forceRange'),distance=document.getElementById('distanceRange');
function updateLab(){
  document.getElementById('forceVal').textContent=force.value;
  document.getElementById('distanceVal').textContent=distance.value;
  document.getElementById('workResult').textContent=(force.value*distance.value)+' جول';
}
force.addEventListener('input',updateLab);distance.addEventListener('input',updateLab);
document.getElementById('runLab').addEventListener('click',()=>{
  const work=force.value*distance.value;
  const box=document.getElementById('box');
  box.style.bottom=(18+Math.min(distance.value*5.5,68))+'%';
  document.getElementById('labInsight').textContent=`تم نقل ${work} جول من الطاقة إلى الصندوق. الشغل = ${force.value} نيوتن × ${distance.value} متر.`;
  showToast('تم تنفيذ التجربة بنجاح');
});
document.getElementById('resetLab').addEventListener('click',()=>{
  force.value=20;distance.value=2;updateLab();
  document.getElementById('box').style.bottom='18%';
  document.getElementById('labInsight').textContent='زد القوة أو المسافة، وسيتغير مقدار الشغل المبذول.';
});

const machines=[
  {icon:'▲',name:'المستوى المائل',desc:'سطح مائل يساعد على رفع الجسم بقوة أقل ومسافة أكبر.',example:'منحدر الأثاث'},
  {icon:'◩',name:'الوتد',desc:'مستوى مائل ينقل القوة ويغيّر اتجاهها لفصل أو قطع جسم.',example:'سكين أو فأس'},
  {icon:'⌁',name:'البرغي',desc:'مستوى مائل ملفوف حول أسطوانة.',example:'غطاء زجاجة'},
  {icon:'⚖',name:'الرافعة',desc:'ساق تدور حول نقطة ارتكاز ثابتة.',example:'فتاحة زجاجة ومقص'},
  {icon:'⟳',name:'العجلة والمحور',desc:'جسمان دائريان يدوران معًا حول محور.',example:'مقبض الباب'},
  {icon:'◉',name:'البكرة',desc:'عجلة ذات أخدود حولها حبل أو سلك لتغيير اتجاه القوة.',example:'سارية العلم'}
];
document.getElementById('machineGrid').innerHTML=machines.map((m,i)=>`<article class="machine-card" onclick="showMachine(${i})"><div class="machine-visual">${m.icon}</div><h3>${m.name}</h3><p>${m.desc}</p></article>`).join('');
function showMachine(i){showToast(`${machines[i].name}: مثال عليها ${machines[i].example}`)}

const questions=[
  {q:'ما تعريف الطاقة؟',a:['القدرة على إحداث تغيير','قوة تؤثر دائمًا على الأرض','كتلة الجسم','سرعة الضوء'],c:0},
  {q:'أي قانون ينص على عدم استحداث الطاقة أو فنائها؟',a:['قانون الجاذبية','قانون حفظ الطاقة','قانون الحركة','قانون الشغل والناتج'],c:1},
  {q:'معادلة الشغل هي:',a:['القوة - المسافة','القوة + المسافة','القوة × المسافة','القوة ÷ المسافة'],c:2},
  {q:'أي الآتي آلة بسيطة؟',a:['الدراجة','السيارة','الرافعة','الروبوت'],c:2},
  {q:'ما نوع الطاقة التي يكتسبها الجسم بسبب حركته؟',a:['طاقة الوضع','الطاقة الحركية','الطاقة الكيميائية','الطاقة النووية'],c:1},
  {q:'ما الوظيفة الرئيسة للآلة؟',a:['زيادة الشغل دائمًا','تسهيل بذل الشغل بتغيير القوة أو المسافة أو الاتجاه','إنتاج الطاقة','إلغاء الاحتكاك'],c:1},
  {q:'ما نوع الآلة التي تمثلها فتاحة الزجاجة؟',a:['رافعة','برغي','عجلة ومحور','بكرة'],c:0},
  {q:'كيف نحسب الكفاءة المئوية؟',a:['الشغل المبذول ÷ الناتج','الشغل الناتج ÷ المبذول × 100%','القوة × الزمن','المسافة ÷ القوة'],c:1}
];
let qi=0,score=0,answered=false;
function renderQuestion(){
  const x=questions[qi];
  document.getElementById('questionNumber').textContent=`السؤال ${qi+1} من ${questions.length}`;
  document.getElementById('progressBar').style.width=((qi+1)/questions.length*100)+'%';
  document.getElementById('questionText').textContent=x.q;
  document.getElementById('answers').innerHTML=x.a.map((a,i)=>`<button class="answer" onclick="chooseAnswer(${i})">${a}</button>`).join('');
  document.getElementById('nextQuestion').disabled=true;answered=false;
}
function chooseAnswer(i){
  if(answered)return;
  answered=true;
  const x=questions[qi],buttons=[...document.querySelectorAll('.answer')];
  buttons.forEach((b,n)=>{if(n===x.c)b.classList.add('correct');if(n===i&&i!==x.c)b.classList.add('wrong')});
  if(i===x.c){score++;document.getElementById('score').textContent=score;showToast('إجابة ممتازة!')}
  else showToast('راجع المفهوم وحاول مرة أخرى');
  document.getElementById('nextQuestion').disabled=false;
}
document.getElementById('nextQuestion').addEventListener('click',()=>{
  qi++;
  if(qi<questions.length)renderQuestion();
  else{
    document.querySelector('.quiz-card').innerHTML=`<div style="text-align:center;padding:30px"><div style="font-size:58px">🏆</div><h2>أحسنت يا بطل المعرفة!</h2><p>نتيجتك: <strong>${score} من ${questions.length}</strong></p><button class="primary" onclick="location.reload()">أعد التحدي</button></div>`;
  }
});
renderQuestion();

function showToast(text){
  const t=document.getElementById('toast');t.textContent=text;t.classList.add('show');
  clearTimeout(t.timer);t.timer=setTimeout(()=>t.classList.remove('show'),2200);
}
