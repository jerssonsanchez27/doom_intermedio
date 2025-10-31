// TEMA
const temaBtn = document.getElementById('temaBtn');
function aplicarTema(d){ document.documentElement.classList.toggle('modo-oscuro', !!d); localStorage.setItem('modo', !!d); }
aplicarTema(localStorage.getItem('modo')==='true');
temaBtn.addEventListener('click', ()=> aplicarTema(!document.documentElement.classList.contains('modo-oscuro')));

// TAREAS
const entrada = document.getElementById('entradaTarea');
const btnAgregar = document.getElementById('btnAgregar');
const lista = document.getElementById('lista');
const sinTareas = document.getElementById('sinTareas');
function mostrarTareas(){
  const arr = JSON.parse(localStorage.getItem('tareas')||'[]');
  lista.innerHTML = '';
  if(!arr.length){ sinTareas.style.display = 'block'; return }
  sinTareas.style.display = 'none';
  arr.forEach((t,i)=>{
    const li = document.createElement('li'); li.className='tarea';
    const span = document.createElement('span'); span.textContent = t;
    const btn = document.createElement('button'); btn.textContent = 'Eliminar'; btn.className='boton';
    btn.addEventListener('click', ()=>{ arr.splice(i,1); localStorage.setItem('tareas',JSON.stringify(arr)); mostrarTareas(); });
    li.appendChild(span); li.appendChild(btn); lista.appendChild(li);
  })
}
btnAgregar.addEventListener('click', ()=>{
const v = entrada.value.trim(); if(!v) return; const arr = JSON.parse(localStorage.getItem('tareas')||'[]'); arr.push(v);
localStorage.setItem('tareas',JSON.stringify(arr)); entrada.value=''; mostrarTareas();
})
mostrarTareas();

// GALERÍA
const minis = document.querySelectorAll('.mini');
const grande = document.getElementById('grande');
const modal = document.getElementById('modal');
const modalImg = modal.querySelector('img');
const btnCerrar = document.getElementById('btnCerrar');
minis.forEach(m=> m.addEventListener('click', ()=>{ const url = m.dataset.full; grande.src = url; modalImg.src = url; modal.style.display = 'flex'; }));
btnCerrar.addEventListener('click', ()=> modal.style.display = 'none');
modal.addEventListener('click',(e)=>{ if(e.target === modal) modal.style.display = 'none' });

// RELOJ
const relojDiv = document.getElementById('relojDiv');
function actualizar(){ const d = new Date(); const h = String(d.getHours()).padStart(2,'0'); const m = String(d.getMinutes()).padStart(2,'0'); const s = String(d.getSeconds()).padStart(2,'0');
relojDiv.textContent = h+':'+m+':'+s; }
actualizar(); setInterval(actualizar,1000);

// JUEGO RÁPIDO
const area = document.getElementById('area');
const iniciar = document.getElementById('iniciar');
const tiempoEl = document.getElementById('tiempo');
const puntajeEl = document.getElementById('puntaje');
let tiempo=30, puntaje=0, timerI;
function aparecer(){ area.querySelectorAll('.objetivo').forEach(x=>x.remove());
const o = document.createElement('div'); o.className='objetivo'; o.style.left = Math.random()*(area.clientWidth-60)+'px';
o.style.top = Math.random()*(area.clientHeight-60)+'px'; o.style.background = '#f66'; o.textContent='X'; o.addEventListener('click', ()=>{ puntaje++; puntajeEl.textContent = puntaje; o.remove(); aparecer(); }); area.appendChild(o); }
iniciar.addEventListener('click', ()=>{ clearInterval(timerI); tiempo=30; puntaje=0; tiempoEl.textContent=tiempo; puntajeEl.textContent=puntaje; aparecer(); timerI = setInterval(()=>{ tiempo--; tiempoEl.textContent=tiempo;
if(tiempo<=0){ clearInterval(timerI); area.querySelectorAll('.objetivo').forEach(x=>x.remove()); alert('Tiempo! Puntaje: '+puntaje); } },1000); });

// QUIZ
const preguntas = [ {q:'Capital de España?', opts:['Lisboa','Madrid','París','Roma'], a:1}, {q:'5*3=?', opts:['15','8','10','20'], a:0} ];
let idx=0;
const preguntaEl = document.getElementById('pregunta');
const opcionesEl = document.getElementById('opciones');
const progreso = document.getElementById('progreso');
function mostrarQ(){ const cur = preguntas[idx]; preguntaEl.textContent = (idx+1)+'. '+cur.q; opcionesEl.innerHTML='';
     cur.opts.forEach((o,i)=>{ const b = document.createElement('button'); b.className='opcion boton';
         b.textContent = o; b.addEventListener('click', ()=>{ if(i===cur.a) b.textContent = '✓ '+o; else b.textContent = '✗ '+o; setTimeout(()=>{ idx++; if(idx>=preguntas.length){ alert('Fin del quiz');
         idx=0 } mostrarQ(); },600) }); opcionesEl.appendChild(b); }); progreso.style.width = ((idx/preguntas.length)*100)+'%'; }
mostrarQ();

// FORMULARIO
const form = document.getElementById('miForm');
const nombre = document.getElementById('nombre');
const correo = document.getElementById('correo');
const clave = document.getElementById('clave');
function marcar(el,msg){ const e = document.getElementById('err'+el.id.charAt(0).toUpperCase()+el.id.slice(1));
     if(msg){ e.textContent = msg; el.classList.add('invalid'); el.classList.remove('valid'); } else { e.textContent='';
         el.classList.remove('invalid'); if(el.value) el.classList.add('valid'); } }
     form.addEventListener('submit', (ev)=>{ ev.preventDefault(); let ok=true; if(!nombre.value.trim()){ marcar(nombre,'Nombre requerido');
     ok=false } else marcar(nombre,''); if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo.value)){ marcar(correo,'Correo inválido'); ok=false } else marcar(correo,'');
    if(clave.value.length<8){ marcar(clave,'>=8 caracteres'); ok=false } else marcar(clave,''); if(ok){ alert('Formulario OK (simulado)'); form.reset();
    [nombre,correo,clave].forEach(x=>x.classList.remove('valid')); } });

// CALCULADORA
const display = document.getElementById('display');
document.querySelectorAll('.num').forEach(b=>b.addEventListener('click', ()=> display.value += b.textContent));
document.querySelectorAll('.op').forEach(b=> display.value += b.textContent);
document.getElementById('limpiar').addEventListener('click', ()=> display.value='');
document.getElementById('igual').addEventListener('click', ()=>{ try{ const expr = display.value.replace(/×/g,'*').replace(/÷/g,'/'); if(!/^[0-9+\-*/().\s]+$/.test(expr)) throw new Error('inv');
const r = Function('return '+expr)(); display.value = String(r); } catch(e){ display.value = 'Error' } });

// TEXTO MÁGICO
const entMag = document.getElementById('entradaMagica');
const salida = document.getElementById('salida');
entMag.addEventListener('input', ()=>{ const s = entMag.value; let out = ''; for(const ch of s){ if(/[0-9]/.test(ch)) out += '<span class="azul">'+ch+'</span>';
else if(/[aeiouAEIOUáéíóúÁÉÍÓÚüÜ]/.test(ch)) out += ch.toUpperCase(); else out += ch.toLowerCase(); } salida.innerHTML = out || '(aquí aparece)'; });

// MENÚ DESPLEGABLE
document.querySelectorAll('.menuBtn').forEach(b=> b.addEventListener('click', ()=>{ const s = b.nextElementSibling;
     document.querySelectorAll('.menu .sub').forEach(x=> x.classList.remove('act')); s.classList.toggle('act'); }));
