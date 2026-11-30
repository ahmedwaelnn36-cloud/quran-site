const hijriFormatter=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'});
const hijriParts=new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'});
const gregorianFormatter=new Intl.DateTimeFormat('ar-EG',{dateStyle:'full'});
const today=new Date();
document.getElementById('todayHijri').textContent=hijriFormatter.format(today);
document.getElementById('todayGregorian').textContent=gregorianFormatter.format(today);
const grid=document.getElementById('calendarGrid');
const title=document.getElementById('monthTitle');
let shown=new Date(today.getFullYear(),today.getMonth(),1);
const weekdays=['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function parts(date){return hijriParts.formatToParts(date).reduce((o,p)=>(o[p.type]=p.value,o),{});}
function render(){
 const first=new Date(shown.getFullYear(),shown.getMonth(),1);
 const last=new Date(shown.getFullYear(),shown.getMonth()+1,0);
 const firstH=parts(first);
 title.textContent=hijriFormatter.format(first).replace(/\d+/g,'').trim()+' '+firstH.year+' هـ';
 grid.replaceChildren();
 weekdays.forEach(day=>{const el=document.createElement('div');el.className='weekday';el.textContent=day;grid.append(el);});
 for(let i=0;i<first.getDay();i++){const blank=document.createElement('div');blank.className='day empty';grid.append(blank);}
 for(let day=1;day<=last.getDate();day++){
  const date=new Date(shown.getFullYear(),shown.getMonth(),day);
  const hp=parts(date);
  const cell=document.createElement('div');cell.className='day';
  if(date.toDateString()===today.toDateString())cell.classList.add('today');
  const g=document.createElement('div');g.textContent=day;
  const h=document.createElement('small');h.textContent=hp.day;
  cell.append(g,h);cell.title=hijriFormatter.format(date);grid.append(cell);
 }
}
document.getElementById('previousMonth').addEventListener('click',()=>{shown=new Date(shown.getFullYear(),shown.getMonth()-1,1);render();});
document.getElementById('nextMonth').addEventListener('click',()=>{shown=new Date(shown.getFullYear(),shown.getMonth()+1,1);render();});
render();
