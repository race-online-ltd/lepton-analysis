// Invented sample data for the prototype. Day numbers count from 1 Jan 1970 (UTC).
{
const day=(y,m,d)=>Date.UTC(y,m-1,d)/864e5, TODAY=day(2026,12,22);
let s=20261222; const rnd=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const ri=(a,b)=>Math.floor(a+rnd()*(b-a+1)), wp=(o)=>{let t=0;for(const x of o)t+=x[1];let r=rnd()*t;for(const x of o)if((r-=x[1])<=0)return x[0];return o[0][0]};
// name, division, district, area, lat, lon, size weight, idle factor
const POPS=[["DHK-MIR","Dhaka","Dhaka","Mirpur",23.805,90.365,9,.7],["DHK-UTT","Dhaka","Dhaka","Uttara",23.873,90.395,8,.8],["DHK-DHN","Dhaka","Dhaka","Dhanmondi",23.745,90.373,8,.6],["DHK-MOT","Dhaka","Dhaka","Motijheel",23.728,90.42,7,.7],["GZP-TON","Dhaka","Gazipur","Tongi",23.97,90.42,5,1.2],["NRG-SAD","Dhaka","Narayanganj","Chashara",23.63,90.505,5,1],["TNG-SAD","Dhaka","Tangail","Tangail Sadar",24.25,89.92,2,1.7],
["CTG-AGR","Chattogram","Chattogram","Agrabad",22.33,91.81,7,.9],["CTG-HAL","Chattogram","Chattogram","Halishahar",22.42,91.75,5,1.3],["CXB-SAD","Chattogram","Cox's Bazar","Cox's Bazar Sadar",21.45,92.02,3,2.1],["CML-KAN","Chattogram","Cumilla","Kandirpar",23.46,91.17,4,1.1],["FEN-SAD","Chattogram","Feni","Feni Sadar",23.02,91.4,2,1.4],
["RAJ-BOA","Rajshahi","Rajshahi","Boalia",24.38,88.62,4,1.8],["BOG-SAD","Rajshahi","Bogura","Satmatha",24.85,89.37,3,1.1],["PAB-SAD","Rajshahi","Pabna","Pabna Sadar",24.0,89.24,2,1.5],
["KHL-SON","Khulna","Khulna","Sonadanga",22.82,89.54,4,1.1],["JSR-SAD","Khulna","Jashore","Jashore Sadar",23.17,89.21,3,1.2],["KUS-SAD","Khulna","Kushtia","Kushtia Sadar",23.9,89.12,2,1.3],
["BAR-SAD","Barishal","Barishal","Barishal Sadar",22.7,90.37,3,1.6],["SYL-ZIN","Sylhet","Sylhet","Zindabazar",24.895,91.87,4,.9],["MVB-SRE","Sylhet","Maulvibazar","Sreemangal",24.31,91.73,2,1.9],
["RNG-SAD","Rangpur","Rangpur","Jahaj Company More",25.75,89.25,3,1.3],["DNJ-SAD","Rangpur","Dinajpur","Dinajpur Sadar",25.63,88.64,2,1.6],["MYM-SAD","Mymensingh","Mymensingh","Ganginarpar",24.75,90.4,3,1.2]];
const BES=[["Race",5,.8],["Earth",4,1.6],["Backbone",3,.7],["Dhaka Colo",2,.9],["Orbit OWN",2,1.2]];
// item: code, spec, capacity, unit rate, service rate, weight
const ITEMS={Cable:[["2F","2 core drop",2,14,4,3],["4F","4 core",4,20,5,3],["12F","12 core ADSS",12,32,8,4],["24F","24 core ADSS",24,48,10,4],["48F","48 core ADSS",48,78,12,3],["96F","96 core underground",96,140,18,1]],
Duct:[["DCT-40","40 mm HDPE, 2 way",2,95,30,1]],Trench:[["TRN-OT","Open trench",0,25,260,1]],
"Primary Splitter":[["PSP-1x4","PLC 1:4",4,650,150,1],["PSP-1x8","PLC 1:8",8,950,150,1]],"Secondary Splitter":[["SSP-1x8","PLC 1:8",8,900,120,1],["SSP-1x16","PLC 1:16",16,1600,120,1]],
ODF:[["ODF-48","48 port rack ODF",48,9500,1500,1],["ODF-96","96 port rack ODF",96,17500,2200,2]],POP:[["POP-STD","POP rack, 42U",42,85000,15000,1]],FDC:[["FDC-144","144 port cabinet",144,38000,6000,1]],
FAT:[["FAT-8","8 port FAT",8,1100,300,2],["FAT-16","16 port FAT",16,1700,300,3]],CPE:[["ONU-1G","1G ONU",1,1450,200,1]],"TJ Box":[["TJB-24","24 splice box",24,1800,600,1]]};
// type: count, id prefix, line?, unit
const ET={Cable:[460,"CBL",1,"cores"],Duct:[70,"DCT",1,"ways"],Trench:[36,"TRN",1,""],"Primary Splitter":[130,"PSP",0,"ports"],"Secondary Splitter":[260,"SSP",0,"ports"],ODF:[62,"ODF",0,"ports"],POP:[24,"POP",0,"rack units"],FDC:[90,"FDC",0,"ports"],FAT:[380,"FAT",0,"ports"],CPE:[210,"ONU",0,"units"],"TJ Box":[110,"TJB",0,"splices"]};
const VF={"Vendor A":1,"Vendor B":1.05,"Vendor C":.96,"Vendor D":1.12};
const A=[];
for(const et in ET){const [n,pre,line]=ET[et];
 for(let i=1;i<=n;i++){
  const p=et=="POP"?POPS[i-1]:wp(POPS.map(x=>[x,x[6]])), be=wp(BES.map(x=>[x,x[1]*(x[0]=="Dhaka Colo"&&p[1]!="Dhaka"?.1:1)])), it=wp(ITEMS[et].map(x=>[x,x[5]]));
  const ven=wp([["Vendor A",4],["Vendor B",3],["Vendor C",3],["Vendor D",2]]), own=et=="POP"?"Own":wp([["Own",84],["Third Party",16]]);
  let qty=1; if(line)qty=it[0]=="2F"?ri(80,900):et=="Cable"?Math.round(300+Math.pow(rnd(),1.7)*7200):ri(200,3200);
  let f=VF[ven]*(ven=="Vendor D"&&it[0]=="48F"?1.24:1)*(1+(rnd()-.5)*.03), ur=Math.round(it[3]*f*10)/10, sr=it[4]; const z=rnd();
  if(z<.022)ur=sr=0;else if(z<.05)sr=0;else if(z<.062)ur=0;
  let st=et=="POP"?"As-Built":wp([["As-Built",80],["Planned",11],["Dormant",9]]);
  let inst=null,act=null,dorm=null,cap=it[2]||null,used=0,res=0,bad=0;
  if(st!="Planned"){
   inst=TODAY-Math.round(Math.pow(rnd(),.85)*1500)-4; if(et=="POP")inst=TODAY-ri(1300,1800);
   const pi=Math.min(.6,.1*p[7]*be[2]);
   if(cap&&!(rnd()<pi)||et=="POP"){act=Math.min(TODAY,inst+ri(5,120)); used=et=="CPE"?1:Math.max(1,Math.round(cap*Math.min(1,.12+.95*Math.pow(rnd(),.75)*(1.12-.14*p[7]))))}
   if(st=="Dormant"){dorm=Math.min(TODAY,Math.max(inst+30,TODAY-ri(10,700))); if(dorm>=TODAY||act==null&&!cap)dorm=TODAY-3; if(dorm<inst){inst=dorm-40;if(act!=null)act=inst+10}}
   if(cap>4&&st=="As-Built"){res=Math.min(cap-used,Math.round(cap*rnd()*.12)); bad=rnd()<.18?Math.min(cap-used-res,ri(1,2)):0}
  }
  let gis=line?Math.round(qty*(.86+rnd()*.14)):null;
  const a={id:pre+"-"+String(i).padStart(4,"0"),et,be:be[0],div:p[1],reg:p[2],area:p[3],pop:p[0],ven,item:it[0],spec:it[1],own,st,qty,line:!!line,cap,used,res,bad,gis,ur,sr,plan:Math.round(qty*(it[3]+it[4])*(.93+rnd()*.13)),inst,act,dorm};
  a.name=et=="POP"?p[3]+" POP":et+" "+p[3]+" "+String(i).padStart(3,"0");
  // gaps and errors for the data health view
  if(et!="POP"){const q=rnd(); if(q<.014)a.ven=null; else if(q<.03&&cap){a.cap=null}else if(q<.045&&inst)a.instMissing=true; else if(q<.056)a.pop=a.area=null; else if(q<.064&&line)a.gis=null; else if(q<.069&&cap>2&&used)a.over=used=a.used=cap+1; else if(q<.076&&st=="Planned"&&cap)a.ghost=Math.max(1,cap>>1)}
  if(own=="Third Party"){a.owner="Provider "+wp([["X",3],["Y",2],["Z",2]]);a.fee=line?Math.round(qty*.55+400):ri(150,900);a.exp=TODAY+ri(-20,900)}
  A.push(a);
 }}
window.DATA={A,POPS,ITEMS,ET,TODAY,day,BES:BES.map(x=>x[0]),VENS:Object.keys(VF)};
}
