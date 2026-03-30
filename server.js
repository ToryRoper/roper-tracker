const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json({ limit: '50mb' }));
app.use(express.static('public'));

const DATA_FILE = path.join(__dirname, 'data.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) return { projects: defaultProjects(), subs: defaultSubs(), events: defaultEvents() };
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); }
  catch(e) { return { projects: defaultProjects(), subs: defaultSubs(), events: defaultEvents() }; }
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get('/api/data', (req, res) => res.json(loadData()));
app.post('/api/data', (req, res) => { saveData(req.body); res.json({ ok: true }); });

app.listen(process.env.PORT || 3000, () => console.log('Roper tracker running'));

function defaultProjects() {
  return [
    {id:1,nm:"Falgoust Home",ad:"13819 Hwy 643, Vacherie, LA",cp:2,cl:{name:"Falgoust",phone:"",email:"",lender:"",amt:""},tasks:[{t:"Framing crew progress check",due:"2026-03-27",u:"urgent"},{t:"Order window package",due:"2026-04-03",u:"soon"},{t:"Schedule rough-in subs",due:"2026-04-10",u:"ok"}],sel:[],files:[],lnks:[],notes:"",bdg:[{c:"Foundation",b:0,a:0},{c:"Framing",b:0,a:0},{c:"Rough-ins",b:0,a:0},{c:"Finishes",b:0,a:0}],drw:[{n:"Draw 1",amt:0,st:"upcoming",dt:""},{n:"Draw 2",amt:0,st:"upcoming",dt:""}],cos:[],pch:[]},
    {id:2,nm:"Becnel Home (Brandon)",ad:"St. Andrew's Court West, Prairieville, LA",cp:1,cl:{name:"Brandon Becnel",phone:"",email:"",lender:"",amt:""},tasks:[{t:"Foundation inspection",due:"2026-03-26",u:"urgent"},{t:"Confirm framing sub start",due:"2026-04-01",u:"soon"},{t:"Review lumber package",due:"2026-04-07",u:"ok"}],sel:[],files:[],lnks:[],notes:"",bdg:[{c:"Foundation",b:0,a:0},{c:"Framing",b:0,a:0},{c:"Rough-ins",b:0,a:0},{c:"Finishes",b:0,a:0}],drw:[{n:"Draw 1",amt:0,st:"upcoming",dt:""}],cos:[],pch:[]},
    {id:3,nm:"Clark Home",ad:"East First Street, Gramercy, LA",cp:6,cl:{name:"Clark",phone:"",email:"",lender:"",amt:""},tasks:[{t:"Paint contractor confirm",due:"2026-03-26",u:"urgent"},{t:"Trim carpenter items",due:"2026-04-02",u:"soon"},{t:"Cabinet hardware install",due:"2026-04-09",u:"ok"}],sel:[],files:[],lnks:[],notes:"",bdg:[{c:"Foundation",b:0,a:0},{c:"Framing",b:0,a:0},{c:"Rough-ins",b:0,a:0},{c:"Finishes",b:0,a:0}],drw:[{n:"Draw 1",amt:0,st:"paid",dt:""},{n:"Draw 2",amt:0,st:"paid",dt:""},{n:"Draw 3",amt:0,st:"paid",dt:""},{n:"Draw 4",amt:0,st:"pending",dt:""}],cos:[],pch:[]},
    {id:4,nm:"Danos Home",ad:"Chackbay, LA",cp:0,cl:{name:"Danos",phone:"",email:"",lender:"",amt:""},tasks:[{t:"Permit submittal follow-up",due:"2026-03-28",u:"urgent"},{t:"Site prep / clearing",due:"2026-04-05",u:"soon"},{t:"Foundation sub lined up",due:"2026-04-15",u:"ok"}],sel:[],files:[],lnks:[],notes:"",bdg:[{c:"Foundation",b:0,a:0},{c:"Framing",b:0,a:0},{c:"Rough-ins",b:0,a:0},{c:"Finishes",b:0,a:0}],drw:[{n:"Draw 1",amt:0,st:"upcoming",dt:""}],cos:[],pch:[]},
    {id:5,nm:"Reulet Garage & Addition",ad:"Bellevue Lakes, Paulina, LA",cp:0,cl:{name:"Brian Reulet",phone:"",email:"",lender:"",amt:""},tasks:[{t:"Permit status check",due:"2026-03-27",u:"urgent"},{t:"Foundation sub pricing",due:"2026-04-04",u:"soon"},{t:"Review structural drawings",due:"2026-04-12",u:"ok"}],sel:[],files:[],lnks:[],notes:"",bdg:[{c:"Foundation",b:0,a:0},{c:"Framing",b:0,a:0},{c:"Rough-ins",b:0,a:0},{c:"Finishes",b:0,a:0}],drw:[{n:"Draw 1",amt:0,st:"upcoming",dt:""}],cos:[],pch:[]},
    {id:6,nm:"Nickel Home",ad:"Gonzales, LA",cp:3,cl:{name:"Nickel",phone:"",email:"",lender:"",amt:""},tasks:[{t:"HVAC rough-in final check",due:"2026-03-26",u:"urgent"},{t:"Brick sub start confirm",due:"2026-03-30",u:"urgent"},{t:"Schedule insulation after brick",due:"2026-04-06",u:"soon"}],sel:[],files:[],lnks:[],notes:"Finishing HVAC rough-in. About to start exterior brick.",bdg:[{c:"Foundation",b:0,a:0},{c:"Framing",b:0,a:0},{c:"Rough-ins",b:0,a:0},{c:"Finishes",b:0,a:0}],drw:[{n:"Draw 1",amt:0,st:"paid",dt:""},{n:"Draw 2",amt:0,st:"paid",dt:""},{n:"Draw 3",amt:0,st:"pending",dt:""}],cos:[],pch:[]},
    {id:7,nm:"Shepard Home",ad:"Vacherie, LA",cp:7,cl:{name:"Shepard",phone:"",email:"",lender:"",amt:""},tasks:[{t:"Flooring sub start date",due:"2026-03-26",u:"urgent"},{t:"Confirm flooring delivery",due:"2026-03-28",u:"urgent"},{t:"Touch-up paint before floor",due:"2026-04-02",u:"soon"}],sel:[],files:[],lnks:[],notes:"Starting flooring.",bdg:[{c:"Foundation",b:0,a:0},{c:"Framing",b:0,a:0},{c:"Rough-ins",b:0,a:0},{c:"Finishes",b:0,a:0}],drw:[{n:"Draw 1",amt:0,st:"paid",dt:""},{n:"Draw 2",amt:0,st:"paid",dt:""},{n:"Draw 3",amt:0,st:"paid",dt:""},{n:"Draw 4",amt:0,st:"pending",dt:""}],cos:[],pch:[]},
    {id:8,nm:"Becnel Home (Jade)",ad:"Louisiana",cp:8,cl:{name:"Jade Becnel",phone:"",email:"",lender:"",amt:""},tasks:[{t:"Driveway pour scheduled",due:"2026-03-27",u:"urgent"},{t:"Flooring material on site",due:"2026-03-29",u:"urgent"},{t:"Final grading & cleanup",due:"2026-04-05",u:"soon"}],sel:[],files:[],lnks:[],notes:"About to pour driveway. Flooring starting soon.",bdg:[{c:"Foundation",b:0,a:0},{c:"Framing",b:0,a:0},{c:"Rough-ins",b:0,a:0},{c:"Finishes",b:0,a:0}],drw:[{n:"Draw 1",amt:0,st:"paid",dt:""},{n:"Draw 2",amt:0,st:"paid",dt:""},{n:"Draw 3",amt:0,st:"paid",dt:""},{n:"Draw 4",amt:0,st:"paid",dt:""},{n:"Final Draw",amt:0,st:"pending",dt:""}],cos:[],pch:[]},
    {id:9,nm:"Punchlist Projects (x2)",ad:"Various",cp:9,cl:{name:"Multiple",phone:"",email:"",lender:"",amt:""},tasks:[{t:"Punchlist walkthrough — Project A",due:"2026-03-26",u:"urgent"},{t:"Punchlist walkthrough — Project B",due:"2026-03-28",u:"urgent"},{t:"CO submittal prep",due:"2026-04-03",u:"soon"}],sel:[],files:[],lnks:[],notes:"Two homes in final punchlist phase.",bdg:[{c:"Finishes",b:0,a:0}],drw:[{n:"Final Draw",amt:0,st:"pending",dt:""}],cos:[],pch:[]}
  ];
}
function defaultSubs() {
  return [{n:"",tr:"Framing",ph:"",wc:"",gl:""},{n:"",tr:"HVAC",ph:"",wc:"",gl:""},{n:"",tr:"Plumbing",ph:"",wc:"",gl:""},{n:"",tr:"Electrical",ph:"",wc:"",gl:""}];
}
function defaultEvents() { return []; }
