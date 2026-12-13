
//source for claude graphs overview
// const D={"met":{"auc":0.801,"acc":0.861,"prec":0.7,"rec":0.237,"prec30":0.508,"rec30":0.525},"odds":[["OverTime",5.05,3.621,7.043],["Income ($1k/mo)",0.943,0.835,1.065],["Age",0.968,0.948,0.988],["Job satisfaction",0.693,0.599,0.801],["Work-life balance",0.74,0.593,0.923],["Years at company",0.998,0.941,1.058],["Years since promotion",1.165,1.081,1.255],["Job level",0.833,0.508,1.366],["Distance from home",1.033,1.014,1.053],["Travels frequently",2.326,1.604,3.373],["No stock options",2.432,1.48,3.997],["Env. satisfaction",0.685,0.591,0.795],["Years with manager",0.842,0.776,0.914],["Single",1.441,0.878,2.366]],"coef":[1.6194,-0.0588,-0.033,-0.3666,-0.3012,-0.0021,0.1526,-0.1828,0.0329,0.8443,0.8888,-0.3776,-0.1718,0.3656],"b0":1.5271,"cols":["OverTime","Income ($1k/mo)","Age","Job satisfaction","Work-life balance","Years at company","Years since promotion","Job level","Distance from home","Travels frequently","No stock options","Env. satisfaction","Years with manager","Single"],"mean":[0.283,6.503,36.924,2.729,2.761,7.008,2.188,2.064,9.193,0.188,0.429,2.722,4.123,0.32],"strat":{"A":{"elig":1031,"tiers":[[206,36.38,1905722.0,1859729.0],[516,61.7,3452336.0,5010464.0],[1031,70.34,4242160.0,12717082.0]]},"B":{"elig":848,"tiers":[[170,64.08,3215501.0,680000.0],[424,104.94,5904004.0,1696000.0],[848,120.91,7304537.0,3392000.0]]},"C":{"elig":793,"tiers":[[159,21.52,1388874.0,556500.0],[396,39.46,2771563.0,1386000.0],[793,48.12,3639554.0,2775500.0]]}},"clus":[[3,344,0.34,35.1,4803.71,5.3,2.77,2.75,1.0,1.67],[2,330,0.16,34.32,4557.77,5.34,1.49,2.75,0.0,1.63],[0,301,0.09,46.1,14087.71,13.42,2.77,2.76,0.24,3.79],[1,495,0.08,34.35,4368.42,5.41,3.5,2.78,0.0,1.58]],"by":{"All":{"n":1470,"left":237,"ten":5.1,"cost":13614492.0,"role":[["Sales Representative",0.398,83],["Laboratory Technician",0.239,259],["Human Resources",0.231,52],["Sales Executive",0.175,326],["Research Scientist",0.161,292],["Healthcare Representative",0.069,131],["Manufacturing Director",0.069,145],["Manager",0.049,102],["Research Director",0.025,80]],"ot":[["No",0.104,1054],["Yes",0.305,416]],"tr":[["Non-Travel",0.08,150],["Travel_Frequently",0.249,277],["Travel_Rarely",0.15,1043]],"ms":[["Divorced",0.101,327],["Married",0.125,673],["Single",0.255,470]],"js":[["1",0.228,289],["2",0.164,280],["3",0.165,442],["4",0.113,459]],"ten_b":[["0-1",0.349,215],["2-3",0.184,255],["4-5",0.131,306],["6-10",0.123,448],["11+",0.081,246]]},"Human Resources":{"n":63,"left":12,"ten":4.2,"cost":535068.0,"role":[["Human Resources",0.231,52],["Manager",0.0,11]],"ot":[["No",0.152,46],["Yes",0.294,17]],"tr":[["Non-Travel",0.0,6],["Travel_Frequently",0.364,11],["Travel_Rarely",0.174,46]],"ms":[["Divorced",0.312,16],["Married",0.176,34],["Single",0.077,13]],"js":[["1",0.455,11],["2",0.1,20],["3",0.2,15],["4",0.118,17]],"ten_b":[["0-1",0.8,5],["2-3",0.25,16],["4-5",0.133,15],["6-10",0.056,18],["11+",0.111,9]]},"Research & Development":{"n":961,"left":133,"ten":5.0,"cost":6556488.0,"role":[["Laboratory Technician",0.239,259],["Research Scientist",0.161,292],["Healthcare Representative",0.069,131],["Manufacturing Director",0.069,145],["Manager",0.056,54],["Research Director",0.025,80]],"ot":[["No",0.086,690],["Yes",0.273,271]],"tr":[["Non-Travel",0.082,97],["Travel_Frequently",0.203,182],["Travel_Rarely",0.129,682]],"ms":[["Divorced",0.08,224],["Married",0.113,433],["Single",0.217,304]],"js":[["1",0.198,192],["2",0.138,174],["3",0.143,300],["4",0.095,295]],"ten_b":[["0-1",0.315,149],["2-3",0.13,162],["4-5",0.115,209],["6-10",0.119,286],["11+",0.045,155]]},"Sales":{"n":446,"left":92,"ten":5.5,"cost":6522936.0,"role":[["Sales Representative",0.398,83],["Sales Executive",0.175,326],["Manager",0.054,37]],"ot":[["No",0.138,318],["Yes",0.375,128]],"tr":[["Non-Travel",0.085,47],["Travel_Frequently",0.333,84],["Travel_Rarely",0.19,315]],"ms":[["Divorced",0.115,87],["Married",0.141,206],["Single",0.346,153]],"js":[["1",0.267,86],["2",0.233,86],["3",0.213,127],["4",0.15,147]],"ten_b":[["0-1",0.393,61],["2-3",0.286,77],["4-5",0.171,82],["6-10",0.139,144],["11+",0.146,82]]}},"corr":{"v":["A","MonthlyIncome","Age","TotalWorkingYears","YearsAtCompany","YearsInCurrentRole","YearsSinceLastPromotion","JobSatisfaction","WorkLifeBalance"],"m":[[1.0,-0.16,-0.16,-0.17,-0.13,-0.16,-0.03,-0.1,-0.06],[-0.16,1.0,0.5,0.77,0.51,0.36,0.34,-0.01,0.03],[-0.16,0.5,1.0,0.68,0.31,0.21,0.22,-0.0,-0.02],[-0.17,0.77,0.68,1.0,0.63,0.46,0.4,-0.02,0.0],[-0.13,0.51,0.31,0.63,1.0,0.76,0.62,-0.0,0.01],[-0.16,0.36,0.21,0.46,0.76,1.0,0.55,-0.0,0.05],[-0.03,0.34,0.22,0.4,0.62,0.55,1.0,-0.02,0.01],[-0.1,-0.01,-0.0,-0.02,-0.0,-0.0,-0.02,1.0,-0.02],[-0.06,0.03,-0.02,0.0,0.01,0.05,0.01,-0.02,1.0]]},"desc":[["Age",37.56,33.61,36.0,32.0],["MonthlyIncome",6832.74,4787.09,5204.0,3202.0],["YearsAtCompany",7.37,5.13,6.0,3.0],["YearsSinceLastPromotion",2.23,1.95,1.0,1.0],["JobSatisfaction",2.78,2.47,3.0,3.0],["WorkLifeBalance",2.78,2.66,3.0,3.0]],"box":[[1051.0,3211.0,5204.0,8834.0,18105.0],[1009.0,2373.0,3202.0,5916.0,11053.0]],"heat":[["Healthcare Representative",0.074,0.054,131],["Human Resources",0.179,0.385,52],["Laboratory Technician",0.157,0.5,259],["Manager",0.013,0.148,102],["Manufacturing Director",0.057,0.103,145],["Research Director",0.018,0.043,80],["Research Scientist",0.072,0.34,292],["Sales Executive",0.112,0.33,326],["Sales Representative",0.288,0.667,83]],"hist":[769,289,165,88,55,45,25,22,10,2],"cut":0.264,"top":[[1494,"Laboratory Technician",0.934,["OverTime","Years with manager","Travels frequently"]],[702,"Research Scientist",0.915,["OverTime","Years since promotion","Travels frequently"]],[614,"Sales Representative",0.894,["OverTime","Years with manager","Travels frequently"]],[478,"Sales Representative",0.887,["OverTime","Travels frequently","Env. satisfaction"]],[33,"Research Scientist",0.877,["OverTime","Travels frequently","Job satisfaction"]],[1108,"Research Scientist",0.853,["OverTime","Env. satisfaction","Distance from home"]],[1273,"Sales Representative",0.833,["OverTime","Years with manager","Travels frequently"]],[911,"Laboratory Technician",0.817,["OverTime","Env. satisfaction","Years with manager"]],[1248,"Research Scientist",0.816,["OverTime","Years with manager","Env. satisfaction"]],[1758,"Sales Executive",0.808,["OverTime","Years with manager","Env. satisfaction"]]],"riskN":294,"riskRate":0.49,"prob":{"PA":0.1612,"PO":0.283,"POA":0.5359,"PAO":0.3053,"PAnO":0.1044,"L":237,"N":1470},"med":78035.0},$=s=>document.querySelector(s),pc=(x,d=1)=>(x*100).toFixed(d)+'%',M=x=>(x<0?'−':'')+'$'+(Math.abs(x)/1e6).toFixed(2)+'M',PA=D.prob.PA;
// const NM={A:'A. Compensation & Rewards',B:'B. Work-Life & Overtime',C:'C. Career & Manager Support'},CN={3:'Overtime-loaded juniors',2:'Dissatisfied early-career',0:'Established senior staff',1:'Settled early-career'};
// const bars=(rows,o={})=>{const mx=o.max||Math.max(...rows.map(r=>r[1]));return rows.map(r=>`<div class=br><span>${r[0]}</span><i class=bt><b style="width:${r[1]/mx*100}%;background:${r[1]>PA?'var(--left)':'var(--stay)'}"></b></i><span class=bv>${pc(r[1])}${r[2]!=null?`<small>n=${r[2]}</small>`:''}</span></div>`).join('')};
// const tabs=()=>{const h=(location.hash||'#overview').slice(1);document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id==h));document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash=='#'+h))};
// addEventListener('hashchange',tabs);tabs();

// overview
// const ds=$('#dept');ds.innerHTML=Object.keys(D.by).map(k=>`<option>${k}</option>`).join('');
// function ov(){const d=D.by[ds.value],lab={1:'Low',2:'Medium',3:'High',4:'Very high'};
// $('#kpi').innerHTML=[[pc(d.left/d.n),'Attrition rate'],[d.left,'Leavers of '+d.n+' employees'],[M(d.cost*(+$('#s1').value/100)),'Estimated yearly cost at '+$('#s1').value+'% of pay'],[d.ten+' yrs','Average tenure of leavers']].map(k=>`<div class=c><div class=k>${k[0]}<small>${k[1]}</small></div></div>`).join('');
// $('#role').innerHTML=bars(d.role);$('#ot').innerHTML=bars(d.ot.map(r=>['Overtime: '+r[0],r[1],r[2]]).concat(d.tr.map(r=>[r[0].replace('_',' '),r[1],r[2]]),d.ms.map(r=>[r[0],r[1],r[2]])),{max:.5});
// $('#ten').innerHTML=bars(d.ten_b.map(r=>[r[0]+' yrs',r[1],r[2]]),{max:.4});$('#js').innerHTML=bars(d.js.map(r=>[lab[r[0]],r[1],r[2]]),{max:.4})}
// ds.onchange=ov;
// $('#desc').innerHTML='<tr><th>Measure<th>Stayed<th>Left</tr>'+D.desc.map(r=>`<tr><td>${r[0]}<td>${r[1]} (${r[3]})<td>${r[2]} (${r[4]})</tr>`).join('');
// const bx=D.box,bm=bx[0][4]*1.05;$('#box').innerHTML=['Stayed','Left'].map((n,i)=>{const b=bx[i],p=v=>v/bm*100;return`<div class=br style="grid-template-columns:60px 1fr 70px"><span>${n}</span><i class=bt style="position:relative;background:none;height:22px"><b style="position:absolute;left:${p(b[0])}%;width:${p(b[4]-b[0])}%;height:2px;top:10px;background:var(--mu)"></b><b style="position:absolute;left:${p(b[1])}%;width:${p(b[3]-b[1])}%;background:${i?'var(--left)':'var(--stay)'};opacity:.7"></b><b style="position:absolute;left:${p(b[2])}%;width:3px;background:var(--ink)"></b></i><span class=bv>$${b[2].toLocaleString()}</span></div>`}).join('');



let employees=[];


Papa.parse("data/WA_Fn-UseC_-HR-Employee-Attrition.csv", {

    download: true,

    header: true,
 
    complete: function(results) {

        //  employees = results.data;
         employees = results.data.filter(r =>
    Object.values(r).some(v => v !== "")
);
         heatdata = results.data.filter(
     r =>
        r.Department &&
        r.Department !== "undefined" &&
        r.JobRole &&
        r.JobRole !== "undefined"
);

        console.log("Employees loaded: " + employees.length);
//   console.log(employees);
    
        buildFilters();
        buildDashboard(employees);
    }

  
});

function buildDashboard(data){

    buildKPIs(data);
        buildCompanyChart(data);
        buildDepartmentChart(data);
        buildRoleChart(data);
         buildJobstChart(data);
         buildEnviChart(data);
          buildWLBChart(data);
         buildGenderChart(data);       
        buildtreeChart(data);
        buildWLXChart(data);
        buildStockChart(data);
        buildTrainChart(data);

}

//// Filter builder
function buildFilters(){

         //dropdown for department filter
const ds = document.getElementById('departmentFiltesr');
    
   const  departments = [
        ...new Set(
            employees
                .filter(emp => emp.Department)
                .map(emp => emp.Department)
        )
    ].sort();

    ds.innerHTML =
        '<option id="ss" value="">All Departments</option>' +
        departments
            .map(dept =>
                `<option id="ss" value="${dept}">${dept}</option>`
            )
            .join('');

// Filter event listener for department filter
    document
    .getElementById('departmentFiltesr')
    .addEventListener('change', function(){

        const dept = this.value;

        const filtered =
            dept === ''
                ? employees
                : employees.filter(
                    e => e.Department === dept
                );

        buildDashboard(filtered);

    });

}


//KPI dashboard builder

function buildKPIs(data) {
////define and formulias for KPIs////
     const totalEmployees = data.length;

    const attritionCount =
        data.filter(e => e.Attrition === "Yes").length;

    const attritionRate =
        ((attritionCount / totalEmployees) * 100).toFixed(1);

        const avgTenure =
    (
        data
            .filter(e => e.Attrition === "Yes")
            .reduce((sum, e) =>
                sum + Number(e.YearsAtCompany || 0), 0)
        / attritionCount
    ).toFixed(1);

// const replacementCost = 25000; // example
// const yearlyCost = attritionCount * replacementCost;
const yearlyCost  =
    (
        data
            .filter(e => e.Attrition === "Yes")
            .reduce((sum, e) =>
                sum + Number(e.MonthlyIncome || 0), 0)
        / attritionCount
    ).toFixed(1);

////Display KPIs in the dashboard////
const selectedDept =
    document.getElementById('departmentFiltesr').value ||
    'All Departments';
document.getElementById('kpis').innerHTML=[
    [totalEmployees, 'Total Employees'],
    [attritionCount, 'Employees From '+selectedDept+' Who Left'],
    [attritionRate + '%', 'Attrition Rate'],
    [avgTenure + ' years', 'Average Tenure of Employees Who Left'],
    ['$' +yearlyCost.toLocaleString(), 'Average Monthly Salary of Employee who left']
]
.map(k => `
    <div class="c">
        <div class="k">
            ${k[0]}
            <small>${k[1]}</small>
        </div>
    </div>
`).join('');


}

//companychart builder
let companyChart = document.getElementById("companyChart");
let companyChart_F = null;

function buildCompanyChart(data){  
    const attritionchart = {};
    const deptchart = {};

    data.forEach(emp => {

            const dept = emp.Department;
    if (!deptchart[dept]) {
         deptchart[dept] = 0;
         attritionchart[dept] = 0;

    }

    if(emp.Attrition === "Yes"){
attritionchart[dept]++;
    } 
deptchart[dept]++;

});

const totalEmployees = data.length;

    const attritionCount =
        data.filter(e => e.Attrition === "Yes").length;

    const attritionRate =
        ((attritionCount / totalEmployees) * 100).toFixed(1);
///custom plugin
const centerText = {
    id: 'centerText',
    beforeDraw(chart) {
        const {width, height, ctx} = chart;

        ctx.restore();
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.fillStyle = '#333';

        ctx.fillText(
            // '100',
            attritionRate+ '%',
            width / 2,
            height / 2 - 15
        );

        ctx.font = '16px Arial';
        ctx.fillText(
            'Attrition Rate',
            width / 2,
            height / 2 + 15
        );

        ctx.save();
    }
};

//chart
if (companyChart_F) {
    companyChart_F.destroy();
}

companyChart_F =
 new Chart(

companyChart,

{
    type:'doughnut',
    data:{

        labels:Object.keys(deptchart),

        datasets:[{
            label:'Department Count',
            data:Object.values(deptchart),
            // data:ctreeData,
           backgroundColor: [
                '#003678',
                '#001242', 
                '#0d6efd' 
            ]
        },
        {
            label:'Attrition Count',

            data:Object.values(attritionchart),

           backgroundColor: [
                '#003678a7', 
                '#001242a7',                  
                '#0d6dfda7'  
            ]
            // ,
            // stack:'Business Travel'
        }
    ]
    }
    ,
    plugins: [centerText, ChartDataLabels],
    options: {
        plugins: {
            datalabels: {
                color: '#fff',
                font: {
                    weight: 'bold',
                    size: 14
                },
                 formatter: (value, ctx) => {
        const total = ctx.chart.data.datasets[0].data.reduce((a,b)=>a+b,0);
        return ((value/total)*100).toFixed(1) + '%';
    },
        //          formatter: (value, context) => {
        //     const total = context.chart.data.datasets[0].data
        //         .reduce((a, b) => a + b, 0);


        //     return `${value} out of ${total}`;
        // },
                anchor: 'center',
                align: 'center'
            }}}

});


}

/////////////////////////////////////////////////////////////////////////

//departmentchart builder
let departmentChart = document.getElementById("departmentChart");
let departmentChart_F = null;
function buildDepartmentChart(data){  
    const levels = {};
    const salesDept = {};
const hrDept = {};
const rdDept = {};

    data.forEach(emp => {

        //  const dept = emp.Department;
         const level =  emp.JobLevel;

    if (!levels[level]) {
levels[level] = 0;
        salesDept[level] = 0;
        hrDept[level] = 0;
        rdDept[level] = 0;

    }

    //  if (!leftLevel[level]) {

    //     leftLevel[level] = 0;

    // }

    if(emp.Attrition === "Yes" ){
        if(emp.Department==="Sales"){
            salesDept[level]++;
    } else if(emp.Department === "Research & Development"){
        rdDept[level]++;
     }else if(emp.Department === "Human Resources") { 
        hrDept[level]++;
    }
    levels[level]++;
}

});

// console.log(rdDept);
// console.log(leftByDept);
// console.log(Object.keys(departments));
// console.log(Object.values(departments));
 if (departmentChart_F) {
    departmentChart_F.destroy();
}

departmentChart_F =new Chart(

departmentChart,

{
    type:'bar',
    data:{

        labels:  Object.keys(levels),

        datasets:[{
            label:'Researchers Attrition',

            data:Object.values(rdDept),

            backgroundColor:'#001242'
    //         ,stack: 'combined',
    //   type: 'bar'
        }
        ,{
            label:'Sales Attrition',

            data:Object.values(salesDept),

            backgroundColor:'#003678'
            // , stack: 'combined'
        }
        ,{
            label:'HR Attrition',

            data:Object.values(hrDept),

            backgroundColor:'#0d6efd'
            // stack: 'combined',
    //   type: 'bar'
        }
    // ,{
    //         label:'Employees Stayed',

    //         data:Object.values(leftLevel),

    //         backgroundColor:'#000842'
    //         //  stack: 'combined'
    //     }
    ]
    }, 
    // plugins: [ChartDataLabels],
    options: {
         scales: {
              x: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Job Levels'
                }
            },
        y: {
            position: 'left',
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Employee Attrition Count'
                },
            min: 0
        }
        // plugins: {
        //     datalabels: {
        //         color: '#fff',
        //         font: {
        //             weight: 'bold',
        //             size: 11
        //         },
        //         formatter: (value, context) =>
        //             context.chart.data.labels[context.dataIndex],
        //         anchor: 'center',
        //         align: 'center'
        //     }
        // },
        //  scales: {
        //     x: {
        //         stacked: true
        //     },
        //     y: {
        //         stacked: true
        //     }
        }
    }

});


}


///////////////////rolechart builder
let roleChart = document.getElementById("roleChart");
let roleChart_F = null;
function buildRoleChart(data){  
    
    
const totalSalary = {};
const employeeCount = {};
const averageSalary = {};

    data.forEach(emp => {

          const role = emp.JobRole;


      if (!totalSalary[role]) {
        totalSalary[role] = 0;
        employeeCount[role] = 0;
    }

    if(emp.Attrition==="Yes"){
    totalSalary[role] += +emp.MonthlyIncome;
    employeeCount[role]++;}
// if(emp.Attrition==="Yes"){
// roleData[role] ++;}
//  else {[role] ++;}

});


Object.keys(totalSalary).forEach(role => {
    averageSalary[role] =
        totalSalary[role] / employeeCount[role];
});
const roleIncome = Object.entries(averageSalary)
    .sort((a, b) => b[1] - a[1]);

const labels = roleIncome.map(item => item[0]);
const values = roleIncome.map(item => item[1]);

// console.log(averageSalary);
// console.log(Object.keys(departments));
// console.log(Object.values(departments));
 if (roleChart_F) {
    roleChart_F.destroy();
}

roleChart_F =new Chart(

roleChart,

{
    type:'bar',
    data:{

        labels:labels,//Object.keys(averageSalary),

        datasets:[{
            label:'Average Monthly Income',

            data:values, //Object.values(averageSalary),

            backgroundColor:'#fd1d0d'
        }
    //     ,
    // {
    //         label:'Employees Stayed',

    //         data:Object.values(roleData),

    //         backgroundColor:'#0d6efd'
    //     }
    ],
    }
  ,options: {
         scales: {
              x: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Job Roles'
                }
            },
        y: {
            position: 'left',
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Average Monthly Income'
                },
            min: 0
        }}}

});


}

////////////PERFORMANCE///////

///////////////////Job Satisfaction builder
let jobChart = document.getElementById("jsChart");
let jobChart_F = null;
function buildJobstChart(data){  
    
    
const jobStats = {};
const envi = {};
const wlb = {};
// const left = {};
    data.forEach(emp => {

        //   const rating = emp.JobSatisfaction;
           const jrating = emp.JobSatisfaction;

            const erating = emp.EnvironmentSatisfaction;

             const wrating = emp.WorkLifeBalance;



       if (!jobStats[jrating]) {
        jobStats[jrating] = 0;
       
        // left[rating] = 0;

    }
       if (!envi[erating]) {
        envi[erating] = 0;

    }
       if (!wlb[wrating]) {
        wlb[wrating] = 0;

    }

    jobStats[jrating]++;
    envi[erating]++;
    wlb[wrating]++;
    // left[rating]++;
// if(emp.Attrition==="Yes"){
// left[rating]++;
// } else {jobStats[rating]++;}

});

// console.log("jobstat "+jobStats);
 if (jobChart_F) {
    jobChart_F.destroy();
}

jobChart_F =new Chart(

jobChart,

{
    type:'bar',
    data:{

        labels:Object.keys(jobStats),

        datasets:[{
            label:'Job Satisfaction',

            data:Object.values(jobStats),

            backgroundColor:'#3b9a00'
        }
        ,
    {
            label:'Environment Satisfation',

            data:Object.values(envi),

            backgroundColor:'#12c103'
        } ,
    {
            label:'Work Life Balance',

            data:Object.values(wlb),

            backgroundColor:'#027a4e'
        }
    ],
    }
    ,
    options: {
        scales: {
            x: {
               beginAtZero: true,
                title: {
                    display: true,
                    text: 'Employee Satisfaction Levels'
                }
            },
            y: {
                position: 'left',
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Count of Votes'
                }
            }
        }
    }

});


}

///////////////////Environmentchart builder
let environmentChart = document.getElementById("environmentChart");
let enivronmentChart_F = null;
function buildEnviChart(data){  
    
    
const jobStats = {};
// const envi = {};
// const wlb = {};
const left = {};
const attr = {};
    data.forEach(emp => {

        //   const rating = emp.JobSatisfaction;
           const rating = emp.JobSatisfaction;

            // const erating = emp.EnvironmentSatisfaction;

            //  const wrating = emp.WorkLifeBalance;



       if (!jobStats[rating]) {
        jobStats[rating] = 0;
       
        left[rating] = 0;
         attr[rating] = 0;

    }
    //    if (!envi[erating]) {
    //     envi[erating] = 0;

    // }
    //    if (!wlb[wrating]) {
    //     wlb[wrating] = 0;

    // }
if(emp.Attrition==="Yes"){
    left[rating]++;    
    // wlb[wrating]++;
    }else{
        jobStats[rating]++;
    }
    

   
    // left[rating]++;
// if(emp.Attrition==="Yes"){
// left[rating]++;
// } else {jobStats[rating]++;}

});

Object.keys(attr).forEach(rating => {
     attr[rating]=((left[rating]/(left[rating]+jobStats[rating]))*100).toFixed(1);
});

// console.log(averageSalary);
// console.log(Object.keys(departments));

// console.log(attr);
// console.log(left);
if (enivronmentChart_F) {
    enivronmentChart_F.destroy();
}

enivronmentChart_F = new Chart(

environmentChart,

{
    type:'bar',
    data:{

        labels:Object.keys(jobStats),

        datasets:[
           {
            label:'Employees Remaining',

            data:Object.values(jobStats),

            backgroundColor:'#10c103',
            stack:'combined',
            // type: 'bar'
            yAxisID: 'y',
            order: 2
        }, {
            label:'Attrition Count',

            data:Object.values(left),

            backgroundColor:'#c10303',
            // type: 'line',
            stack: 'combined',
            yAxisID: 'y',
            order: 2
            
        
        },
         {
            label:'Attrition Rate',

            data:Object.values(attr),
borderColor: '#ff0c0c',
                // backgroundColor: 'red',
                pointRadius: 5,
                tension: 0.3,
            backgroundColor:'#ff0c0c',
            type: 'line',
            yAxisID: 'y1',
            // stack: 'combined'
            order:1
            
        
        }
        
     
    //     ,
    // {
    //         label:'Work Life Balance',

    //         data:Object.values(wlb),

    //         backgroundColor:'#027a4e'
    //     }
    ],
    }
    ,
    options: {
        scales: {
            x: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Job Satisfaction levels'
                },
                stacked: true
            },
            y: {
                position: 'left',
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Employee Count'
                },
                stacked: true
            },  y1: {
                position: 'right',
                beginAtZero: true,
                grid: {
                    drawOnChartArea: false
                },
                title: {
                    display: true,
                    text: 'Attrition Rate (%)'
                },
                ticks: {
                    callback: value => value + '%'
                }
            }
        }
    }

});


}

///////////////////Environmentchart builder
let trainingChart = document.getElementById("trainingChart");
let trainingChart_F = null;
function buildTrainChart(data){  
    
    
const jobStats = {};
// const envi = {};
// const wlb = {};
const left = {};
const attr = {};
    data.forEach(emp => {

        //   const rating = emp.JobSatisfaction;
           const rating = emp.TrainingTimesLastYear;

            // const erating = emp.EnvironmentSatisfaction;

            //  const wrating = emp.WorkLifeBalance;



       if (!jobStats[rating]) {
        jobStats[rating] = 0;
       
        left[rating] = 0;
         attr[rating] = 0;

    }
    //    if (!envi[erating]) {
    //     envi[erating] = 0;

    // }
    //    if (!wlb[wrating]) {
    //     wlb[wrating] = 0;

    // }
if(emp.Attrition==="Yes"){
    left[rating]++;    
    // wlb[wrating]++;
    }else{
        jobStats[rating]++;
    }
    

   
    // left[rating]++;
// if(emp.Attrition==="Yes"){
// left[rating]++;
// } else {jobStats[rating]++;}

});

Object.keys(attr).forEach(rating => {
     attr[rating]=((left[rating]/(left[rating]+jobStats[rating]))*100).toFixed(1);
});

// console.log(averageSalary);
// console.log(Object.keys(departments));

// console.log(attr);
// console.log(left);
if (trainingChart_F) {
    trainingChart_F.destroy();
}

trainingChart_F = new Chart(

trainingChart,

{
    type:'bar',
    data:{

        labels:Object.keys(jobStats),

        datasets:[
           {
            label:'Employees Remaining',

            data:Object.values(jobStats),

            backgroundColor:'#10c103',
            stack:'combined',
            // type: 'bar'
            yAxisID: 'y',
            order: 2
        }, {
            label:'Attrition Count',

            data:Object.values(left),

            backgroundColor:'#c10303',
            // type: 'line',
            stack: 'combined',
            yAxisID: 'y',
            order: 2
            
        
        },
         {
            label:'Attrition Rate',

            data:Object.values(attr),
borderColor: '#ff0c0c',
                // backgroundColor: 'red',
                pointRadius: 5,
                tension: 0.3,
            backgroundColor:'#ff0c0c',
            type: 'line',
            yAxisID: 'y1',
            // stack: 'combined'
            order:1
            
        
        }
        
     
    //     ,
    // {
    //         label:'Work Life Balance',

    //         data:Object.values(wlb),

    //         backgroundColor:'#027a4e'
    //     }
    ],
    }
    ,
    options: {
        scales: {
            x: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Number of times Employees Trained'
                },
                stacked: true
            },
            y: {
                position: 'left',
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Employee Count'
                },
                stacked: true
            },  y1: {
                position: 'right',
                beginAtZero: true,
                grid: {
                    drawOnChartArea: false
                },
                title: {
                    display: true,
                    text: 'Attrition Rate (%)'
                },
                ticks: {
                    callback: value => value + '%'
                }
            }
        }
    }

});


}
///////////////////stockChart builder
let stockChart = document.getElementById("stockChart");
let stockChart_F = null;
function buildStockChart(data){  
    
    
const jobStats = {};
// const envi = {};
// const wlb = {};
const left = {};
const attr = {};
    data.forEach(emp => {

        //   const rating = emp.JobSatisfaction;
           const rating = emp.StockOptionLevel;

            // const erating = emp.EnvironmentSatisfaction;

            //  const wrating = emp.WorkLifeBalance;



       if (!jobStats[rating]) {
        jobStats[rating] = 0;
       
        left[rating] = 0;
         attr[rating] = 0;

    }
    //    if (!envi[erating]) {
    //     envi[erating] = 0;

    // }
    //    if (!wlb[wrating]) {
    //     wlb[wrating] = 0;

    // }
if(emp.Attrition==="Yes"){
    left[rating]++;    
    // wlb[wrating]++;
    }else{
        jobStats[rating]++;
    }
    

   
    // left[rating]++;
// if(emp.Attrition==="Yes"){
// left[rating]++;
// } else {jobStats[rating]++;}

});

Object.keys(attr).forEach(rating => {
     attr[rating]=((left[rating]/(left[rating]+jobStats[rating]))*100).toFixed(1);
});

// console.log(averageSalary);
// console.log(Object.keys(departments));

// console.log(attr);
// console.log(left);
if (stockChart_F) {
    stockChart_F.destroy();
}

stockChart_F = new Chart(

stockChart,

{
    type:'bar',
    data:{

        labels:Object.keys(jobStats),

        datasets:[
           {
            label:'Employees Remaining',

            data:Object.values(jobStats),

            backgroundColor:'#10c103',
            stack:'combined',
            // type: 'bar'
            yAxisID: 'y',
            order: 2
        }, {
            label:'Attrition Count',

            data:Object.values(left),

            backgroundColor:'#c10303',
            // type: 'line',
            stack: 'combined',
            yAxisID: 'y',
            order: 2
            
        
        },
         {
            label:'Attrition Rate',

            data:Object.values(attr),
borderColor: '#ff0c0c',
                // backgroundColor: 'red',
                pointRadius: 5,
                tension: 0.3,
            backgroundColor:'#ff0c0c',
            type: 'line',
            yAxisID: 'y1',
            // stack: 'combined'
            order:1
            
        
        }
        
     
    //     ,
    // {
    //         label:'Work Life Balance',

    //         data:Object.values(wlb),

    //         backgroundColor:'#027a4e'
    //     }
    ],
    }
    ,
    options: {
        scales: {
            x: {
               beginAtZero: true,
                title: {
                    display: true,
                    text: 'Stock Option Levels'
                }, 
                stacked: true
            },
            y: {
                position: 'left',
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Employee Count'
                },
                stacked: true
            },  y1: {
                position: 'right',
                beginAtZero: true,
                grid: {
                    drawOnChartArea: false
                },
                title: {
                    display: true,
                    text: 'Attrition Rate (%)'
                },
                ticks: {
                    callback: value => value + '%'
                }
            }
        }
    }

});


}


//genderchart builder
let genderChart = document.getElementById("genderChart");
let genderChart_F = null;
function buildGenderChart(data){  
    
    const genderData = {};
const attrData = {};


    data.forEach(emp => {

         const gender = emp.Gender;

  
     if (!genderData[gender]) {
genderData[gender]=0;
attrData[gender]=0;
    }


    if(emp.Attrition === "Yes"){
attrData[gender]++;
    } 
    genderData[gender]++;

});

// console.log(Object.keys(genderData));
// console.log(Object.values(femalegroup));
 if (genderChart_F) {
    genderChart_F.destroy();
}

genderChart_F =new Chart(

genderChart,

{
    type:'pie',
    data:{

        labels:Object.keys(genderData),

        datasets:[{
            label:'Gender count',

            data:Object.values(genderData),

            // backgroundColor:'#fd1d0d'
            backgroundColor: [
                '#75002b', '#001e4b' // Red for Male
            ]
        },
        {
            label:'Attrition share',

            data:Object.values(attrData),

            // backgroundColor:'#fd1d0d'
            backgroundColor: [
              '#c9004aa7', '#0051cba7'  // Blue for Female
            ]
        }

    ]
    }
    ,
    plugins: [ChartDataLabels],
    options: {
        responsive: true,
    plugins: {
      legend: {
        position: 'top'},
     datalabels: {
                color: '#fff',
                font: {
                    weight: 'bold',
                    size: 14
                }
                , 
                formatter: (value, ctx) => {
        const total = ctx.chart.data.datasets[0].data.reduce((a,b)=>a+b,0);
        return ((value/total)*100).toFixed(1) + '%';
    },
                 formatter: (value, context) => {
            const total = context.chart.data.datasets[0].data
                .reduce((a, b) => a + b, 0);
                const rate=((value/total)*100).toFixed(1) + '%';


            return `${value} out of ${total} (${rate})`;
        },
                anchor: 'center',
                align: 'center'
            }}
    //     scales: {
    //         x: {
    //             stacked: true
    //         },
    //         y: {
    //             stacked: true
    //         }
    //     }
    }

});


}

///////////////////worklife balancechart builder
let wlbChart = document.getElementById("wlbChart");
let wlbChart_F = null;
function buildWLBChart(data){  
    
    // const genderData = {};
const agegroup = {};
const femalegroup = {};
const malegroup = {};

    data.forEach(emp => {

        const age=emp.Age;
// const gender=emp.Gender;

         if (!agegroup[age]) {
        agegroup[age] = 0;
        // attrgroup[age] = 1;

    // }
    
        //  if (!femalegroup[gender]) {
        femalegroup[age] = 0;
        malegroup[age] = 0;

    }

    if(emp.Attrition === "Yes"){
// attrgroup[age]++;
agegroup[age]++;
if(emp.Gender==="Female")
    { femalegroup[age]++;

    }else{
 malegroup[age]++;
}
    } 
    // else {
    //     agegroup[age]++;
    // }
    // genderData[gender]++;

});

// console.log(agegroup);

// console.log(femalegroup);

// console.log(malegroup);
// console.log(Object.keys(genderData));
// console.log(Object.values(femalegroup));
 if (wlbChart_F) {
    wlbChart_F.destroy();
}

wlbChart_F =new Chart(

wlbChart,

{
    type:'bar',
    data:{

        labels:Object.keys(malegroup),

        datasets:[{
            label:'Males Employees',

            data:Object.values(malegroup),
            backgroundColor: [
                '#0051cb'
            ]
        },
        {
            label:'Female Employees',

            data:Object.values(femalegroup),

            // backgroundColor:'#fd1d0d'
            backgroundColor: [
                '#c9004a'  // Blue for Female
            ]
        }
    //     ,
    // {
    //         label:'Employees Stayed',

    //         data:Object.values(stayedByDept),

    //         backgroundColor:'#0d6efd'
    //     }
    ]
    }
    ,
    options: {
        responsive: true,
    plugins: {
      legend: {
        position: 'top'}},
        scales: {
            x: {
                title: {
                    display: true,
                    text: 'Age'
                },
                stacked: true
            },
            y: {
                title: {
                    display: true,
                    text: 'Employee Count'
                },
                stacked: true
            }
        }
    }

});


}


///////////////////worklife balancechart builder
let wlxChart = document.getElementById("wlxChart");
let wlxChart_F = null;
function buildWLXChart(data){  
    
    const otyData = {};
    const tyData = {};
const agegroup = {};
const femalegroup = {};
const malegroup = {};
const YearsSinceLastPromotion={}

    data.forEach(emp => {
// const ot=emp.OverTime;
const TotalWorkingYears=emp.TotalWorkingYears;
        const YearsInCurrentRole=emp.YearsInCurrentRole;
        const yrsManager=emp.YearsWithCurrManager;
const YearsAtCompany=emp.YearsAtCompany;
const promo=emp.YearsSinceLastPromotion;

     if (!tyData[TotalWorkingYears]) {
        tyData[TotalWorkingYears] = 0;
        // otyData[TotalWorkingYears]=0;
        // attrgroup[age] = 1;

    }
         if (!agegroup[YearsInCurrentRole]) {
        agegroup[YearsInCurrentRole] = 0;
        // attrgroup[age] = 1;

    }
             if (!femalegroup[yrsManager]) {
        femalegroup[yrsManager] = 0;

    }
         if (!malegroup[YearsAtCompany]) {
        // femalegroup[yrsManager] = 0;
        malegroup[YearsAtCompany] = 0;
         otyData[YearsAtCompany]=0;

    }
    if(!YearsSinceLastPromotion[promo]){
        YearsSinceLastPromotion[promo]=0;
    }
    //  if(!otyData[ot]){
    //     otyData[ot]=0;
    //     // otnData[ot]=0;
    // }


    if(emp.Attrition === "Yes" ){
// attrgroup[age]++;
agegroup[YearsInCurrentRole]++;
 malegroup[YearsAtCompany]++;
 YearsSinceLastPromotion[promo]++;
   femalegroup[yrsManager]++;
 tyData[TotalWorkingYears]++;
if(emp.OverTime==="Yes")  {
    otyData[YearsAtCompany]++;
    }
//     else{otnData[ot]++;
// }
    } 
    // else {
    //     agegroup[age]++;
    // }
    // genderData[gender]++;

});

// console.log(agegroup);

// console.log(femalegroup);

// console.log(malegroup);
// console.log(Object.keys(genderData));
// console.log(Object.values(femalegroup));
 if (wlxChart_F) {
    wlxChart_F.destroy();
}

wlxChart_F =new Chart(

wlxChart,

{
    type:'scatter',
    data:{

        labels:Object.keys(malegroup),

        datasets:[{
            label:'YearsAtCompany',

            data:Object.values(malegroup),
            backgroundColor: [
                '#0051cb'
            ]
        },
    //     {
    //         label:'yrsManager',

    //         data:Object.values(femalegroup),

    //         // backgroundColor:'#fd1d0d'
    //         backgroundColor: [
    //             '#9604ff'  // Blue for Female
    //         ]
    //     }
    //     ,
    // {
    //         label:'YearsInCurrentRole',

    //         data:Object.values(agegroup),

    //         backgroundColor:'#0aa739'
    //     } ,
    // {
    //         label:'YearsSinceLastPromotion',

    //         data:Object.values(YearsSinceLastPromotion),

    //         backgroundColor:'#fdb50d',
            
    //     }
        //  ,
    {
            label:'Over Time',

            data:Object.values(otyData),

            backgroundColor:'#d80000'
        }
            ,
    {
            label:'Total Working Years',

            data:Object.values(tyData),

            backgroundColor:'#063b52'
        }
    ]
    }
    ,
    options: {
        responsive: true,
    plugins: {
      legend: {
        position: 'top'}}
        ,scales: {
            x: {
                // max:12,
                title: {
                    display: true,
                    text: 'Years of Experience'
                }
                // stacked: true
            }, y: {
                // min:1,
                position: 'left',
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Employee Count'
                }
                // stacked: true
            }
            // ,
            // y: {
            //     // stacked: true
            // }
        }
    }

});


}


///////////////////otd balancechart builder
let overtimeChart = document.getElementById("otdChart");
const ctx = document.getElementById('otdChart');
let overtimeChart_F = null;
// let bChart = document.getElementById("bChart");
// let bChart_F = null;
// let rChart = document.getElementById("rstatusChart");
// let rChart_F = null;
function buildOTDChart(data){
   
        const overtimeDY = {};
      const attrDY = {};
        const attrDN = {};
const btravelDY = {};
const rstatusDY = {};
    const overtimeDN = {};
const btravelDN = {};
const rstatusDN = {};


    data.forEach(emp => {
 const attri= emp.Attrition;
        const overtime= emp.OverTime;
        const btravel=emp.MonthlyIncome;
        // const rstatus=emp.MaritalStatus;

 if (!attrDY[attri]) {
            attrDY[attri] = 0;
             attrDN[attri] = 0;
        } attrDY[attri]++;

        if (!overtimeDY[overtime]) {
            overtimeDY[overtime] = 0;
             overtimeDN[overtime] = 0;
        }

        
        if (!btravelDY[btravel]) {
            btravelDY[btravel] = 0;
             btravelDN[btravel] = 0;
        }

        
        if (!rstatusDY[rstatus]) {
            rstatusDY[rstatus] = 0;
            rstatusDN[rstatus] = 0;
        }

        if(emp.Attrition === "Yes"){
        overtimeDY[overtime]++;
         btravelDY[btravel]++;
          rstatusDY[rstatus]++;
        } else {
            overtimeDN[overtime]++;
            btravelDN[btravel]++;
            rstatusDN[rstatus]++;
        }

});

    const clusterData = [
    {
        name: 'Early-career',
        avgSalary: 4300,
        attritionRate: 11,
        employees: 280
    },
    {
        name: 'Workload-sensitive',
        avgSalary: 4650,
        attritionRate: 34,
        employees: 130
    },
    {
        name: 'Stable mid-career',
        avgSalary: 12850,
        attritionRate: 9,
        employees: 95
    },
    {
        name: 'Established senior',
        avgSalary: 15500,
        attritionRate: 10,
        employees: 50
    }
];

    const maxEmployees = Math.max(...clusterData.map(c => c.employees));

const datasets = clusterData.map(cluster => ({
    label: cluster.name,
    data: [{
        x: cluster.avgSalary,
        y: cluster.attritionRate,
        r: (cluster.employees / maxEmployees) * 60
    }]
}));
 




// console.log(overtimeDY);
// console.log(Object.keys(genderData));
// console.log(Object.values(femalegroup));
 if (overtimeChart_F) {
    overtimeChart_F.destroy();
}

overtimeChart_F =new Chart(overtimeChart, {
    type: 'bubble',
    data: {
        datasets: [
            {
                label: 'Workload-sensitive',
                data: [{
                    x: 4650,
                    y: 34,
                    r: 40
                }],
                backgroundColor: 'rgba(239, 83, 117, 0.7)',
                borderColor: 'rgba(239, 83, 117, 1)',
                borderWidth: 1
            },
            {
                label: 'Early-career',
                data: [{
                    x: 4300,
                    y: 11,
                    r: 60
                }],
                backgroundColor: 'rgba(244, 194, 66, 0.7)',
                borderColor: 'rgba(244, 194, 66, 1)',
                borderWidth: 1
            },
            {
                label: 'Established senior',
                data: [{
                    x: 15550,
                    y: 10,
                    r: 28
                }],
                backgroundColor: 'rgba(54, 162, 235, 0.7)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            },
            {
                label: 'Stable mid-career',
                data: [{
                    x: 12850,
                    y: 9,
                    r: 36
                }],
                backgroundColor: 'rgba(76, 205, 153, 0.7)',
                borderColor: 'rgba(76, 205, 153, 1)',
                borderWidth: 1
            }
        ]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'top'
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        const point = context.raw;
                        return [
                            context.dataset.label,
                            `Pay: $${point.x.toLocaleString()}`,
                            `Attrition: ${point.y}%`
                        ];
                    }
                }
            }
        },
        scales: {
            x: {
                title: {
                    display: true,
                    text: 'Average monthly pay ($)'
                },
                min: 4000,
                max: 16000
            },
            y: {
                title: {
                    display: true,
                    text: 'Share who left (%)'
                },
                min: 0,
                max: 35
            }
        }
    },
    plugins: [{
        id: 'bubbleLabels',
        afterDatasetsDraw(chart) {
            const { ctx } = chart;

            chart.data.datasets.forEach((dataset, i) => {
                const meta = chart.getDatasetMeta(i);

                meta.data.forEach((element) => {
                    ctx.save();

                    ctx.font = 'bold 16px Arial';
                    ctx.fillStyle = '#4a5a78';
                    ctx.textAlign = 'center';

                    ctx.fillText(
                        dataset.label,
                        element.x,
                        element.y - element.options.radius - 10
                    );

                    ctx.restore();
                });
            });
        }
    }]
});


// //////////////////////////////
//     const overtimeDY = {};
//       const attrDY = {};
//         const attrDN = {};
// const btravelDY = {};
// const rstatusDY = {};
//     const overtimeDN = {};
// const btravelDN = {};
// const rstatusDN = {};


//     data.forEach(emp => {
//  const attri='Attrition? ' + emp.Attrition;
//         const overtime='Overtime ' + emp.OverTime;
//         const btravel='Business Travel '+emp.BusinessTravel;
//         const rstatus=emp.MaritalStatus;

//  if (!attrDY[attri]) {
//             attrDY[attri] = 0;
//              attrDN[attri] = 0;
//         } attrDY[attri]++;

//         if (!overtimeDY[overtime]) {
//             overtimeDY[overtime] = 0;
//              overtimeDN[overtime] = 0;
//         }

        
//         if (!btravelDY[btravel]) {
//             btravelDY[btravel] = 0;
//              btravelDN[btravel] = 0;
//         }

        
//         if (!rstatusDY[rstatus]) {
//             rstatusDY[rstatus] = 0;
//             rstatusDN[rstatus] = 0;
//         }

//         if(emp.Attrition === "Yes"){
//         overtimeDY[overtime]++;
//          btravelDY[btravel]++;
//           rstatusDY[rstatus]++;
//         } else {
//             overtimeDN[overtime]++;
//             btravelDN[btravel]++;
//             rstatusDN[rstatus]++;
//         }

// });

// // console.log(overtimeDY);
// // console.log(Object.keys(genderData));
// // console.log(Object.values(femalegroup));
//  if (overtimeChart_F) {
//     overtimeChart_F.destroy();
// }

// overtimeChart_F =new Chart(

// overtimeChart,

// {
//     type:'bar',
//     data:{

//         labels:Object.keys(overtimeDY),

//         datasets:[{
//             label:'Attrition Count',
//             data:Object.values(overtimeDY),
//             backgroundColor: [
//                 '#ff0000'  // Blue for Female
//             ]
//             ,
//             stack:'Overtime'
//         }
//         ,{
//             label:'Employees Remaining',
//             data:Object.values(overtimeDN),
//             backgroundColor: [
//                 '#090024',
//             ],
//             stack: 'Overtime'
//         }
        
//     //     ,
//     // {
//     //         label:'Employees Stayed',

//     //         data:Object.values(stayedByDept),

//     //         backgroundColor:'#0d6efd'
//     //     }
//     ]
//     }
//     ,
//     options: { indexAxis: 'y',
//         responsive: true,
//         interaction: {
//       intersect: false,
//     },
//     // plugins: {
//     //   legend: {
//     //     position: 'top'}},
//         scales: {
//             x: {
//                 stacked: true
//             },
//             y: {
//                 stacked: true
//             }
//         }
//     }

// });


//  if (bChart_F) {
//     bChart_F.destroy();
// }

// bChart_F =new Chart(

// bChart,

// {
//     type:'bar',
//     data:{

//         labels:Object.keys(btravelDY),

//         datasets:[{
//             label:'Attrition Count',
//             data:Object.values(btravelDY),
//             backgroundColor: [
//                 '#ff0000' 
//             ],
//             stack:'Business Travel'
//         }
//         ,{
//             label:'Employees Remaining',
//             data:Object.values(btravelDN),
//             backgroundColor: [ '#090024' 
               
//             ],
//             stack:'Business Travel'
//         }
        
//     //     ,
//     // {
//     //         label:'Employees Stayed',

//     //         data:Object.values(stayedByDept),

//     //         backgroundColor:'#0d6efd'
//     //     }
//     ]
//     }
//     ,
//     options: { indexAxis: 'y',
//         responsive: true,
//         interaction: {
//       intersect: false,
//     },
//     // plugins: {
//     //   legend: {
//     //     position: 'top'}},
//         scales: {
//             x: {
//                 stacked: true
//             },
//             y: {
//                 stacked: true
//             }
//         }
//     }

// });



}


//treemap chart builder
let treeChart_F = null;
let treemapChart = document.getElementById("treemaps");
function buildtreeChart(data) {

    const treeData = [];
    const roleSummary = {};
const leftByDept = {};
    data.forEach(emp => {

        const dept = emp.Department;
        const role = emp.JobRole;

        const key = dept + "|" + role;



        if (!roleSummary[key]) {

            roleSummary[key] = {
                department: dept,
                role: role,
                total: 0,
                left: 0
            };

        }

        roleSummary[key].total++;

         if (!leftByDept[dept]) {
 leftByDept[dept] = {
                department: dept,               
                total: 0,
                left: 0
            };

    }
    leftByDept[dept].total++;

        if (emp.Attrition === "Yes") {

            roleSummary[key].left++;
            leftByDept[dept].left++;
        };

        // const deptAttritionRate =
        // ((leftByDept[dept] / (leftByDept[dept] + stayedByDept[dept])) * 100).toFixed(1);
        // console.log(`Department: ${dept}, Attrition Rate: ${deptAttritionRate}%`);
    });

    Object.values(roleSummary).forEach(item => {

        treeData.push({

            department: item.department,
            deptARate: (leftByDept[item.department].left /leftByDept[item.department].total * 100).toFixed(1) + "%",
            deptCount:leftByDept[item.department].total ,
            deptACount:leftByDept[item.department].left ,
            jobrole: item.role,
            jroleARate: ((item.left / item.total) * 100).toFixed(1) +"%",
            jroleCount: item.total ,
            jroleACount: item.left 

        });

    });
function rowOf(ctx) {
  if (ctx.type !== 'data' || !ctx.raw) return null;
  const d = ctx.raw._data;
//   console.log(" Context:", d) ;
  return d?.children?.[0] ?? d ?? null;  
      // leaf = first (only) row of its group
}
;
let cchart = treemapChart.getContext("2d");
// console.log(" Context:", treeData);
   if (treeChart_F) {
    treeChart_F.destroy();
}

treeChart_F  = new Chart(
        
            cchart,

        {

            type: "treemap",

            data: {

                datasets: [{

                    label: "Attrition",

                    tree: treeData,

                    key: "jroleACount",

                    groups: [
                        "department"
                        ,
                        "jobrole"
                    ],

                    spacing: 1,

                    borderWidth: 1,

                    borderColor: "#ffffff",
                    backgroundColor(ctx) {

    const dept = ctx.raw?.g;

    if (dept ===   "Research & Development" ) {
     return "#001242";
      } if ( dept === "Sales") {
     return "#003678";
      } if (
       dept ==="Human Resources"
    ) {  return "#005475";
    }

    return "#03436e00";
},
   captions: {                             // department titles
        display: true, 
        // color: '#ffffff',
        color(ctx) {
        const r = rowOf(ctx);
        // console.log(Number(r.deptARate));
        const thresh=parseFloat(r.deptARate.replace('%',''));
            return thresh > 20
                ? '#ff4444'   // Red for high attrition
                : '#ffffff';  // White otherwise
        },
         font: {size: 16, weight: '600'},
         formatter(ctx) {
         const r = rowOf(ctx);
        //  console.log (ctx.raw?.g);
       return [ctx.raw?.g,
       // r.deptACount+ ' out of '+ r.deptCount,
      'Total count: '+ r.deptCount+'  . Left: '+r.deptARate] ;
         }        
      },

       labels: {

       display: true,
        color(ctx) {
        const r = rowOf(ctx);
        // console.log(Number(r.jroleARate));
        const thresh=parseFloat(r.jroleARate.replace('%',''));
            return thresh > 20
                ? '#ff4444'   // Red for high attrition
                : '#ffffff';  // White otherwise
        },
       // color: "white",
        overflow:'fit',
                        font: {
                            size: 14,weight:'600'
                        },

                        formatter(ctx) {
// console.log("Department:", ctx.raw);
                            const r = rowOf(ctx);
                                return  [r.jobrole,
                                      r.jroleARate +' left',
                                     r.jroleACount+ ' out of '+ r.jroleCount] ;

                        }

                    }

                }]

            },

            options: {
//   maintainAspectRatio: false,
    plugins: {
      legend: {display: false},
      tooltip: {
        callbacks: {
          title: items => items[0].raw.g,
        //   label(item) {
        //     const r = rowOf({type:'data', raw:item.raw});
        //     // if (!r) return '';
        //     // return [`Leavers: ${r.left} of ${r.n}`,
        //     //         `Attrition rate: ${(r.rate*100).toFixed(1)}% (company ${(AVG*100).toFixed(1)}%)`];
        //   }
        }
      }
    }
                // plugins: {

                //     legend: {
                //         display: false
                //     }

                // }

            }

        }

    );

}
