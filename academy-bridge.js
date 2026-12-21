/* Route all old Resource Center Academy links to the original Toolkit Academy. */
(() => {
  const map={data:[4,4,4],foundations:[2,10,3],families:[5,5,7],investment:[12,5,12]};
  window.grpsAcademyRoute=(parts=[])=>{
    let id;
    if(parts[0]==='refresher')id=Number(parts[1]);
    else if(parts[0]==='experience')id=map[parts[1]]?.[Number(parts[2])||0];
    const hash=id>=1&&id<=12?'#/m/'+id:'#/';
    location.replace(new URL('academy/'+hash,location.href).href);
  };
  if(location.hash.startsWith('#academy'))window.grpsAcademyRoute(location.hash.slice(1).split('/').slice(1));
})();
