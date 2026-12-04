/* Shared data for index (dashboard) and admin page. Saved data lives in this browser's localStorage under "kk-dash". */
window.KK_DEFAULT={
 meta:{name:"PR1MA Residensi Kubang Kerian",period:"Weekly progress report · Nov 30 – Dec 4, 2026 · 2 towers (21 storeys), 4-storey elevated carpark, multipurpose hall, kindergarten, amenities",week:"Week 38 of 64"},
 kpis:[
  {l:"Overall complete",v:"54%",s:"Plan: 58% · 4 pts behind",c:"warn"},
  {l:"Schedule variance",v:"−9 days",s:"Monsoon rain stopped 3 pours this week",c:"bad"},
  {l:"Cost to date",v:"RM 128.6M",s:"of RM 241.0M contract sum",c:"ok"},
  {l:"Days without lost-time injury",v:"112",s:"1 near miss logged this week",c:"ok"}
 ],
 phases:[
  {n:"Tower A · 21 storeys (structure at L14)",a:58,p:63},
  {n:"Tower B · 21 storeys (structure at L13)",a:55,p:62},
  {n:"Elevated carpark · 4 storeys",a:81,p:80},
  {n:"Multipurpose hall",a:47,p:50},
  {n:"Kindergarten",a:35,p:40},
  {n:"Amenities and external works",a:12,p:15}
 ],
 days:["Mon","Tue","Wed","Thu","Fri"],
 crew:{"Formwork":[38,40,34,30,36],"Rebar":[26,28,24,22,26],"Concrete":[18,22,8,6,20],"MEP":[24,26,28,30,28],"Brickwork and finishes":[30,32,34,36,34]},
 issues:[
  {id:"RFI-214",t:"Balcony slab edge detail, Tower A L15",o:"Architect",d:"Dec 7",s:"open"},
  {id:"RFI-209",t:"Duct and beam clash at corridor, Tower B L11",o:"MEP lead",d:"Dec 4",s:"pending"},
  {id:"VO-031",t:"Extra fire hydrant riser at carpark, BOMBA comment",o:"PR1MA",d:"Dec 10",s:"pending"},
  {id:"EOT-07",t:"Extension of time claim for monsoon rain days",o:"Contract manager",d:"Dec 9",s:"open"},
  {id:"ISS-077",t:"Kindergarten playground equipment sample approval",o:"PR1MA",d:"Dec 8",s:"open"},
  {id:"ISS-071",t:"Tower crane TC2 inspection certificate renewed",o:"Safety officer",d:"Dec 2",s:"closed"}
 ],
 look:[
  ["Tower A: pour L15 slab","Mon–Tue"],
  ["Tower B: pour L13 slab","Wed–Thu"],
  ["Carpark: roof slab formwork and rebar","Mon–Fri"],
  ["Multipurpose hall: roof steel erection","Tue"],
  ["Kindergarten: brickwork and plastering","Mon–Fri"],
  ["Site progress meeting with PR1MA and consultants","Fri"]
 ],
 safety:[
  ["Toolbox talks held","5 of 5"],
  ["Near misses reported","1"],
  ["Site inspections passed","3 of 3"],
  ["Open corrective actions","2"]
 ],
 wx:[["Mon","29°","Showers",14],["Tue","27°","Heavy rain",46],["Wed","27°","Heavy rain",58],["Thu","28°","Showers",18],["Fri","30°","Dry",2]],
 diary:[
  {date:"2026-12-04",work:"Tower A L15 slab rebar 80% done. Carpark roof formwork continued. Kindergarten plastering ground floor.",probs:"Afternoon rain 2.30–4.00 pm, Tower B pour postponed to Monday.",cond:"Showers",rain:22,toolbox:true,nm:0,crew:144},
  {date:"2026-12-03",work:"Tower B L12 column casting. MEP first-fix Tower A L9–L10.",probs:"Concrete truck late 1.5 h from batching plant.",cond:"Heavy rain",rain:41,toolbox:true,nm:1,crew:124}
 ]
};
window.KK={
 key:"kk-dash",
 load:function(){var d=JSON.parse(JSON.stringify(KK_DEFAULT));try{var s=localStorage.getItem(this.key);if(s)Object.assign(d,JSON.parse(s))}catch(e){}if(!Array.isArray(d.diary))d.diary=[];return d},
 save:function(d){localStorage.setItem(this.key,JSON.stringify(d))},
 reset:function(){localStorage.removeItem(this.key)}
};
