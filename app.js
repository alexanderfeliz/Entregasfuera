const m=document.getElementById('monto');
const e=document.getElementById('empresa');
const ch=document.getElementById('chofer');
const co=document.getElementById('cobrador');
const lista=document.getElementById('lista');
function fmt(n){return 'RD$'+Number(n).toLocaleString('es-DO',{minimumFractionDigits:2,maximumFractionDigits:2});}
function calc(){let v=parseFloat(m.value)||0;e.textContent=fmt(v*.7);ch.textContent=fmt(v*.2);co.textContent=fmt(v*.1);}
m.oninput=calc;
document.getElementById("calcular").onclick=calc;
document.getElementById("limpiar").onclick=()=>{m.value="";calc();m.focus();};
function cargar(){lista.innerHTML='';let datos=JSON.parse(localStorage.getItem('registros')||'[]');datos.reverse().forEach((r,i)=>{let d=document.createElement('div');d.className='item';d.innerHTML=`<b>${r.ficha}</b> - ${fmt(r.monto)}<br><span class='small'>${r.fecha} ${r.hora}</span>`;lista.appendChild(d);});}
document.getElementById('guardar').onclick=()=>{let monto=parseFloat(m.value);if(!Number.isFinite(monto)||monto<=0||!m.checkValidity()){alert('Digite un monto');return;}
let ahora=new Date();
let reg={ficha:document.getElementById('ficha').value,monto:monto,empresa:monto*.7,chofer:monto*.2,cobrador:monto*.1,fecha:ahora.toLocaleDateString('es-DO'),hora:ahora.toLocaleTimeString('es-DO')};
let datos=JSON.parse(localStorage.getItem('registros')||'[]');datos.push(reg);localStorage.setItem('registros',JSON.stringify(datos));m.value='';calc();cargar();alert('Guardado');};
calc();cargar();
if("serviceWorker" in navigator && location.protocol!=="file:"){navigator.serviceWorker.register("./sw.js").catch(console.error);}
