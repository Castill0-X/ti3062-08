'use strict';
(async()=>{
 try {
  const r=await fetch('./data/proyecto-08.json',{cache:'no-store'});
  if(!r.ok) throw new Error('JSON inicial no disponible');
  window.INITIAL_PROJECT=await r.json();
 } catch(e) {
  window.INITIAL_PROJECT={project:{name:'SGAIR-08',objective:'Completar objetivo',scope:''},governance:{},participants:[],milestones:[],tasks:[],requirements:[],cloud:[],risks:[],controls:[],tests:[],evidences:[],logbook:[],cia:[],topology:[],awsInventory:[],findings:[],traceability:[]};
 }
 const s=document.createElement('script'); s.src='./js/app-core.js'; document.body.appendChild(s);
})();