const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let DATA;
fetch('data.json').then(r=>r.json()).then(d=>{DATA=d;renderContent()}).catch(()=>console.error('No se pudo cargar data.json'));
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderReadings(id,items){$(id).innerHTML=items.map(x=>`<div class="reading"><b>${esc(x[0])}</b><p>${esc(x[1])}</p><a href="${x[2]}" target="_blank" rel="noopener">Consultar lectura ↗</a></div>`).join('')}
function rubricTable(rows,headers){return `<table><thead><tr>${headers.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`}
function renderContent(){
 renderReadings('#reading1',DATA.readings1);renderReadings('#reading2',DATA.readings2);
 $('#rubric1').innerHTML=rubricTable(DATA.rubric1,['Criterio','Nota']);
 $('#rubric4').innerHTML=rubricTable(DATA.rubric4,['Criterio','Nota']);
 $('#rubric2').innerHTML=rubricTable(DATA.rubric2,['Criterio','4 · Excelente','3 · Bueno','2 · En proceso','1 · Por mejorar']);
 $('#rubric3').innerHTML=rubricTable(DATA.rubric3,['Criterio','4 · Excelente','3 · Bueno','2 · En proceso','1 · Por mejorar']);\n $('#rubric5').innerHTML=rubricTable(DATA.rubric5,['Criterio','4 · Excelente','3 · Bueno','2 · En proceso','1 · Por mejorar']);
 $('#grade16').innerHTML=rubricTable(DATA.grade16,['Puntaje obtenido (sobre 16)','Nota']);
 $('#grade16a').innerHTML='<h4>Tabla de calificación de 1.0 a 5.0</h4>'+rubricTable(DATA.grade16,['Puntaje obtenido (sobre 16)','Nota']);
 $('#grade16b').innerHTML='<h4>Tabla de calificación de 1.0 a 5.0</h4>'+rubricTable(DATA.grade16,['Puntaje obtenido (sobre 16)','Nota']);\n $('#grade16c').innerHTML='<h4>Tabla de calificación de 1.0 a 5.0</h4>'+rubricTable(DATA.grade16,['Puntaje obtenido (sobre 16)','Nota']);
 $('#gradeQuiz').innerHTML=rubricTable(DATA.gradequiz,['Respuestas correctas','Nota']);
 const vids=[['¿Qué es una campaña publicitaria?','https://youtu.be/1eJjSzqVAVk?si=oCudsScifKsgwo72'],['La campaña publicitaria en medios digitales','https://youtu.be/oh9nIxWcgfg?si=DmENnka0jSvB7Fqp'],['Tipos de campaña publicitaria','https://youtu.be/lWUFSgl8DUU?si=Uv1SjhUbrdlADWBq'],['Estructura de la campaña publicitaria','https://youtu.be/wAFbFTIW-8c?si=wWDE1Q38yPemavp1'],['Objetivos y evaluación de campañas publicitarias','https://youtu.be/UjZVysrrPI4?si=q3-cm8lzL06mU9U_']];
 $('#campaignVideos').innerHTML=vids.map((v,i)=>`<a class="resource" href="${v[1]}" target="_blank" rel="noopener"><span>VIDEO ${i+1}</span><b>${v[0]}</b><small>Ver en YouTube ↗</small></a>`).join('');
}
$$('.rubric-toggle').forEach(b=>b.addEventListener('click',()=>{const el=$('#'+b.dataset.target);el.classList.toggle('open');b.textContent=el.classList.contains('open')?'Ocultar rúbrica ↑':'Consultar rúbrica ↓'}));
$('#menuBtn').addEventListener('click',()=>$('#nav').classList.toggle('show'));
$$('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav').classList.remove('show')));
function calc(){let v=['f1','f2','a1','a2','ev'].map(id=>{let n=Number($('#'+id).value);return Number.isFinite(n)?Math.min(5,Math.max(0,n)):0});let forum=(v[0]+v[1])/2*.2,activity=(v[2]+v[3])/2*.45,exam=v[4]*.35;$('#finalGrade').textContent=(forum+activity+exam).toFixed(2);$('#gradeBreakdown').textContent=`Foros: ${forum.toFixed(2)} · Actividades: ${activity.toFixed(2)} · Evaluación: ${exam.toFixed(2)}`}
['f1','f2','a1','a2','ev'].forEach(id=>$('#'+id).addEventListener('input',calc));calc();
$('#resetCalc').addEventListener('click',()=>{['f1','f2','a1','a2','ev'].forEach(id=>$('#'+id).value=4);calc()});
// Evaluación interactiva: 10 preguntas aleatorias, 60 minutos y máximo dos intentos guardados en este navegador.
const STORE='igualdadGeneroQuizAttemptsV1';let attempts=Number(localStorage.getItem(STORE)||0),selected=[],answers={},current=0,seconds=3600,clock=null;
function updateAttempt(){let left=Math.max(0,2-attempts);$('#attemptInfo').textContent=`${left} intento${left===1?'':'s'} disponible${left===1?'':'s'} · 60 minutos`;$('#startQuiz').disabled=left===0}
function shuffle(a){let x=[...a];for(let i=x.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x}
function startQuiz(){if(attempts>=2)return;attempts++;localStorage.setItem(STORE,String(attempts));updateAttempt();selected=shuffle(DATA.quiz).slice(0,10);answers={};current=0;seconds=3600;$('#quizResult').innerHTML='';$('#quizCount').textContent='Pregunta 1 de 10';renderQuestion();clearInterval(clock);clock=setInterval(()=>{seconds--;let m=String(Math.floor(seconds/60)).padStart(2,'0'),s=String(seconds%60).padStart(2,'0');$('#timer').textContent=`${m}:${s}`;$('#timer').classList.toggle('warning',seconds<300);if(seconds<=0)finishQuiz()},1000)}
function renderQuestion(){let q=selected[current];$('#quizCount').textContent=`Pregunta ${current+1} de 10`;$('#progress').style.width=`${current*10}%`;$('#quizArea').innerHTML=`<div class="question">${esc(q.q)}</div><div>${q.opts.map((o,i)=>`<label class="option"><input type="radio" name="answer" value="${'ABCD'[i]}" ${answers[current]==='ABCD'[i]?'checked':''}><span><b>${'ABCD'[i]}.</b> ${esc(o)}</span></label>`).join('')}</div><div class="quiz-controls"><button class="btn ghost" id="prevQ" ${current===0?'disabled':''}>← Anterior</button><button class="btn primary" id="nextQ">${current===9?'Finalizar':'Siguiente →'}</button></div>`;
 $$('input[name="answer"]').forEach(x=>x.addEventListener('change',()=>answers[current]=x.value));
 $('#prevQ').addEventListener('click',()=>{if(current>0){current--;renderQuestion()}});
 $('#nextQ').addEventListener('click',()=>{if(current===9)finishQuiz();else{current++;renderQuestion()}});
}
function finishQuiz(){if(!selected.length)return;clearInterval(clock);let correct=selected.reduce((n,q,i)=>n+(answers[i]===q.ans?1:0),0),grade=correct*.5,passed=correct>=5;$('#progress').style.width='100%';$('#timer').textContent='Finalizada';$('#quizArea').innerHTML=`<div class="result-card"><h3>${passed?'¡Buen trabajo!':'Evaluación finalizada'}</h3><p>Respuestas correctas: <b>${correct} de 10</b> · Nota: <b>${grade.toFixed(1)} / 5.0</b></p><p>${passed?'Alcanzaste el mínimo de cinco respuestas correctas indicado en el diseño instruccional.':'No alcanzaste el mínimo de cinco respuestas correctas. Puedes revisar los contenidos y utilizar el segundo intento si aún está disponible.'}</p><button class="btn ghost" id="reviewAnswers">Revisar respuestas y explicaciones</button></div>`;$('#quizResult').innerHTML='';$('#reviewAnswers').addEventListener('click',()=>{let out=selected.map((q,i)=>`<div class="reading"><b>${i+1}. ${esc(q.q)}</b><p>Tu respuesta: ${answers[i]||'Sin responder'} · Correcta: ${q.ans}</p><p>${esc(q.exp)}</p></div>`).join('');$('#quizResult').innerHTML=`<div class="result-card"><h3>Retroalimentación</h3>${out}</div>`});$('#quizCount').textContent='Evaluación completada';$('#startQuiz').disabled=attempts>=2}
$('#startQuiz').addEventListener('click',startQuiz);updateAttempt();
