const statusEl=document.getElementById('qiblaStatus');
const angleEl=document.getElementById('qiblaAngle');
const needle=document.getElementById('needle');
const locateButton=document.getElementById('locateButton');
const compassButton=document.getElementById('compassButton');
let qiblaBearing=null;
let heading=0;

function calculateBearing(lat,lon){
  const kaabaLat=21.4225*Math.PI/180;
  const kaabaLon=39.8262*Math.PI/180;
  const userLat=lat*Math.PI/180;
  const userLon=lon*Math.PI/180;
  const delta=kaabaLon-userLon;
  const y=Math.sin(delta);
  const x=Math.cos(userLat)*Math.tan(kaabaLat)-Math.sin(userLat)*Math.cos(delta);
  return (Math.atan2(y,x)*180/Math.PI+360)%360;
}
function updateCompass(){
  if(qiblaBearing===null)return;
  needle.style.transform=`translateX(-50%) rotate(${qiblaBearing-heading}deg)`;
}
locateButton.addEventListener('click',()=>{
  if(!navigator.geolocation){
    statusEl.textContent='المتصفح لا يدعم تحديد الموقع.';
    return;
  }
  statusEl.textContent='جارٍ تحديد موقعك...';
  navigator.geolocation.getCurrentPosition(position=>{
    qiblaBearing=calculateBearing(position.coords.latitude,position.coords.longitude);
    angleEl.textContent=`${qiblaBearing.toFixed(1)}°`;
    statusEl.textContent='تم حساب اتجاه القبلة. الرقم محسوب من الشمال الحقيقي.';
    compassButton.hidden=false;
    updateCompass();
  },error=>{
    statusEl.textContent=error.code===1?'لم تسمح بالوصول للموقع. فعّل إذن الموقع للمتصفح.':'تعذر تحديد الموقع. تأكد من تشغيل GPS والإنترنت.';
  },{enableHighAccuracy:true,timeout:20000,maximumAge:60000});
});
function handleOrientation(event){
  let value=null;
  if(typeof event.webkitCompassHeading==='number') value=event.webkitCompassHeading;
  else if(event.absolute && typeof event.alpha==='number') value=360-event.alpha;
  if(value!==null){heading=value;updateCompass();statusEl.textContent='البوصلة تعمل. حرّك الهاتف ببطء لمعايرتها.';}
}
compassButton.addEventListener('click',async()=>{
  try{
    if(typeof DeviceOrientationEvent!=='undefined' && typeof DeviceOrientationEvent.requestPermission==='function'){
      const permission=await DeviceOrientationEvent.requestPermission();
      if(permission!=='granted'){statusEl.textContent='لم يتم السماح باستخدام البوصلة.';return;}
    }
    window.addEventListener('deviceorientation',handleOrientation,true);
    statusEl.textContent='في انتظار بيانات البوصلة...';
  }catch(error){statusEl.textContent='تعذر تشغيل البوصلة على هذا الجهاز.';}
});
