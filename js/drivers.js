//////////////////////////////
let heets=[];
Papa.parse("data/WA_Fn-UseC_-HR-Employee-Attrition.csv", {

    download: true,

    header: true,
 
    complete: function(results) {
heets = results.data
            .filter(r => Object.values(r).some(v => v !== ""))
            .map(r => ({
                ...r,
                Attrition: r.Attrition === "Yes" ? 1 : 0
            }))
            // .filter(r => r.Attrition === 1)
            ;
// console.log(employees)  ;
const XBM = toCSV(heets);
load(XBM,'Built-in data');
    }

  
});

function toCSV(data) {
    const headers = Object.keys(data[0]);

    const rows = data.map(emp =>
        headers.map(h => emp[h]).join(",")
    );

    return [headers.join(","), ...rows].join("\n");
}



// console.log("XBM: " + XBM);

////////////////////////////

const DEFAULT=['Attrition','OverTime','MonthlyIncome','Age','TotalWorkingYears','YearsAtCompany','YearsInCurrentRole','YearsSinceLastPromotion','JobSatisfaction','WorkLifeBalance'];
const LAB={MonthlyIncome:'Income',TotalWorkingYears:'Total yrs',YearsAtCompany:'Yrs company',YearsInCurrentRole:'Yrs role',YearsSinceLastPromotion:'Since promo',JobSatisfaction:'Job sat.',WorkLifeBalance:'WLB',YearsWithCurrManager:'Yrs manager'};
const lab=c=>LAB[c]||c.replace(/([a-z])([A-Z])/g,'$1 $2');
const $$=s=>document.querySelector(s);let data={},depts=[],sel=[],idx=[];
function parse(text){const L=text.trim().split(/\r?\n/),h=L[0].replace(/^\uFEFF/,'').split(',').map(s=>s.trim()),cols={};h.forEach(k=>cols[k]=[]);
 L.slice(1).forEach(l=>{const c=l.split(',');h.forEach((k,i)=>cols[k].push((c[i]||'').trim()))});
 const out={};depts=cols.Department||[]; 
 for(const k of h){if(k==='Department'||/^employee(number|id|count)$/i.test(k))continue;const v=cols[k].map(x=>x==='Yes'?1:x==='No'?0:x===''?NaN:Number(x));
  if(v.some(x=>Number.isNaN(x))||v.every(x=>x===v[0]))continue;out[k]=v}return out}
function pearson(x,y){const n=x.length;let sx=0,sy=0;for(let i=0;i<n;i++){sx+=x[i];sy+=y[i]}const mx=sx/n,my=sy/n;let a=0,b=0,c=0;
 for(let i=0;i<n;i++){const dx=x[i]-mx,dy=y[i]-my;a+=dx*dy;b+=dx*dx;c+=dy*dy}return b*c>0?a/Math.sqrt(b*c):NaN}
const f2=r=>Number.isNaN(r)?'–':(t=>t==='-0.00'?'0.00':t)(r.toFixed(2));
const col=r=>Number.isNaN(r)?'transparent':`color-mix(in srgb,var(${r<0?'--neg':'--pos'}) ${Math.round(Math.abs(r)*100)}%,transparent)`;
function render(){const cache={},g=c=>cache[c]||(cache[c]=idx.map(i=>data[c][i])),n=idx.length,show=$('#vals').checked;
 const rate=data.Attrition?g('Attrition').reduce((a,b)=>a+b,0)/n:null;
 $('#status').textContent=`${$('#departmentFilter2').value}: ${n} employees${rate!=null?`, attrition ${(rate*100).toFixed(1)}%`:''}`;
//  $('#note').textContent=n<100?`Small group (n = ${n}): correlations move a lot with a few people, so read them with caution.`:'';
 const hd='<tr><th class=c0></th>'+sel.map(c=>`<th class=rot><div>${lab(c)}</div></th>`).join('')+'</tr>';
 const body=sel.map(a=>`<tr><td class=rl>${lab(a)}</td>`+sel.map(b=>{const r=a===b?1:pearson(g(a),g(b));return`<td class=v style="background:${col(r)}" title="${lab(a)} vs ${lab(b)}: r = ${Number.isNaN(r)?'undefined (no variation)':r.toFixed(3)} (n = ${n})">${show?f2(r):''}</td>`}).join('')+'</tr>').join('');
 $('#mx').innerHTML='<table>'+hd+body+'</table>';
 if(data.Attrition){const rows=Object.keys(data).filter(k=>k!=='Attrition').map(k=>[k,pearson(g('Attrition'),g(k)),pearson(data.Attrition,data[k])]).filter(r=>!Number.isNaN(r[1])).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));
  const sc=Math.max(.4,...rows.map(r=>Math.max(Math.abs(r[1]),Math.abs(r[2]))));
  $('#rank').innerHTML=rows.slice(0,15).map(([k,r,ra])=>`<div class=row><span>${lab(k)}</span><div class=trk><i></i><b style="${r<0?'right':'left'}:50%;width:${Math.abs(r)*50/sc}%;background:var(${r<0?'--neg':'--pos'})"></b><u style="left:${50+ra*50/sc}%" title="All Departments: ${ra.toFixed(2)}"></u></div><span>${f2(r)}</span></div>`).join('')}
 else $('#rank').textContent='No Attrition column found in this file.'}
function setIdx(){const v=$('#departmentFilter2').value;idx=data.Attrition?data.Attrition.map((_,i)=>i).filter(i=>v==='All Departments'||depts[i]===v):[]}
function load(text,name){data=parse(text);const keys=Object.keys(data);sel=DEFAULT.filter(k=>data[k]);if(sel.length<2)sel=keys.slice(0,9);
 const ds=[...new Set(depts)].sort(),cnt=d=>depts.filter(x=>x===d).length;
 $('#departmentFilter2').innerHTML=['All Departments',...ds].map(d=>`<option value="${d}">${d}${d==='All Departments'?` (${depts.length||keys.length&&data[keys[0]].length})`:` (${cnt(d)})`}</option>`).join('');
 $('#departmentFilter2').disabled=!ds.length;
 $('#chips').innerHTML=keys.map(k=>`<label><input type=checkbox value="${k}" ${sel.includes(k)?'checked':''}> ${lab(k)}</label>`).join('');setIdx();render()}
$('#departmentFilter2').onchange=()=>{setIdx();render()};
$('#chips').onchange=()=>{sel=[...document.querySelectorAll('#chips input:checked')].map(i=>i.value);if(sel.length>=2)render()};
$('#vals').onchange=render;
$('#reset').onclick=()=>load(XBM,'Built-in data');
// load(XBM,'Built-in data');


