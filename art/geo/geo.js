const fs=require('fs'),t=require('topojson-client'),W=require('world-countries'),pc=require('polygon-clipping');
(async()=>{const top=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const cc={};for(const w of W)cc[w.ccn3]=w.region==='Americas'?(w.subregion==='South America'?'sa':'na'):{Europe:'eu',Africa:'af',Asia:'as',Oceania:'oc',Antarctic:'an'}[w.region];
Object.assign(cc,{'304':'na','010':'an'});
const URAL=[[[15,40],[49,40],[49,46.5],[51.5,51],[60,51],[60,66],[66,69],[69,72],[69,85],[15,85],[15,40]]];
const out={eu:[],af:[],as:[],oc:[],an:[],na:[],sa:[]};const box=(a,b,c,d)=>[[[a,b],[c,b],[c,d],[a,d],[a,b]]];
for(const f of t.feature(top,top.objects.countries).features){let k=cc[f.id];if(!k){k={Kosovo:'eu',Somaliland:'af','N. Cyprus':'as'}[f.properties.name];if(!k){console.error('omit',f.id,f.properties.name);continue}}
 const g=f.geometry;if(!g)continue;let ps=g.type==='Polygon'?[g.coordinates]:g.coordinates;
 if(f.id==='643'||f.id==='242')ps=ps.map(p=>p.map(r=>r.map(([x,y])=>[x<0?x+360:x,y]))); // whole countries across the 180° line
 const put=(k,m)=>out[k].push(...m.map(p=>p.map(r=>[...r].reverse())));
 if(f.id==='643'){put('eu',pc.intersection(ps,URAL));put('as',pc.difference(ps,URAL));continue}
 if(f.id==='818'){put('as',pc.intersection(ps,box(32.5,27.6,36,32)));put('af',pc.difference(ps,box(32.5,27.6,36,32)));continue}
 if(f.id==='360'){put('oc',pc.intersection(ps,box(129.8,-10,142,1)));put('as',pc.difference(ps,box(129.8,-10,142,1)));continue}
 if(f.id==='792'){put('eu',pc.intersection(ps,box(25,40.05,29.05,42.5)));put('as',pc.difference(ps,box(25,40.05,29.05,42.5)));continue}
 if(f.id==='250'){for(const p of ps){const[x,y]=p[0][0];out[x<-30?(x>-56?'sa':'na'):x>40?'af':'eu'].push(p)}continue}
 out[k].push(...ps)}
fs.writeFileSync('lonlat.json',JSON.stringify(out))})()
