import { createClient } from "npm:@supabase/supabase-js@2.95.0";
import { PDFDocument, StandardFonts, rgb } from "npm:pdf-lib@1.17.1";
import { buildGHPlan, foods } from "./engine.js";
const ORIGINS=new Set(["https://www.godhealth.org","https://godhealth.org"]);
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const headers=(req:Request)=>({"Access-Control-Allow-Origin":ORIGINS.has(req.headers.get("origin")||"")?req.headers.get("origin")!:"https://www.godhealth.org","Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS","Vary":"Origin","Cache-Control":"no-store"});
const json=(req:Request,data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers:{...headers(req),"Content-Type":"application/json"}});
const ascii=(v:unknown)=>String(v??"").replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,"-").replace(/≥/g,">=").replace(/≤/g,"<=").replace(/…/g,"...").replace(/[^\x20-\x7e\xa0-\xff\n]/g," ").replace(/\r/g,"").trim();
const safeText=(v:unknown,n=1000)=>ascii(v).slice(0,n);
const round=(v:number)=>Math.round(v*10)/10;
const validNumber=(v:unknown,min:number,max:number)=>typeof v==="number"&&Number.isFinite(v)&&v>=min&&v<=max?v:null;

async function micronutrients(plan:any){
 if(!plan.menu.days.length)return {status:"not_applicable",reason:"No menu was generated."};
 const key=Deno.env.get("USDA_FDC_API_KEY");
 if(!key)return {status:"not_audited",reason:"USDA_FDC_API_KEY is not configured. Full micronutrient review is required."};
 const ids=[...new Set(plan.menu.days.flatMap((d:any)=>d.meals.flatMap((m:any)=>m.ingredients.map((x:any)=>x.fdc))))];
 const wanted=[["calcium",1087,"MG"],["iron",1089,"MG"],["magnesium",1090,"MG"],["potassium",1092,"MG"],["zinc",1095,"MG"],["vitamin C",1162,"MG"],["vitamin D",1114,"UG"],["vitamin B12",1178,"UG"],["folate DFE",1190,"UG"],["EPA",1278,"G"],["DHA",1272,"G"],["iodine",1100,"UG"]];
 try{
  const url="https://api.nal.usda.gov/fdc/v1/foods?api_key="+encodeURIComponent(key);
  const response=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fdcIds:ids,format:"full"}),signal:AbortSignal.timeout(8000)});
  if(!response.ok)throw Error("FDC unavailable");
  const rows=await response.json();if(!Array.isArray(rows))throw Error("FDC response invalid");
  const map=new Map(rows.filter((f:any)=>ids.includes(f.fdcId)&&f.dataType==="SR Legacy").map((f:any)=>[f.fdcId,f]));
  const days=plan.menu.days.map((d:any)=>{
   const amounts:any={};
   for(const [name,id,unit] of wanted){
    let total=0,complete=true;
    for(const m of d.meals)for(const x of m.ingredients){
     const f:any=map.get(x.fdc);const entry=f?.foodNutrients?.find((n:any)=>n.nutrient?.id===id&&String(n.nutrient?.unitName).toUpperCase()===unit);
     if(!entry||typeof entry.amount!=="number"||!Number.isFinite(entry.amount)){complete=false;continue;}
     total+=entry.amount*x.grams/100;
    }
    amounts[name as string]={amount:complete?round(total):null,unit,complete};
   }
   return {day:d.day,amounts};
  });
  return {status:"partial_audit",reason:"Reported USDA micronutrient amounts only. Missing data are unknown, not zero. Individual reference intakes and medical suitability require qualified review.",days};
 }catch(_err){return {status:"not_audited",reason:"USDA data could not be retrieved or validated. No micronutrient adequacy claim is made."};}
}

async function makePdf(plan:any,report:string,approved=false){
 const pdf=await PDFDocument.create();
 const fonts={regular:await pdf.embedFont(StandardFonts.Helvetica),bold:await pdf.embedFont(StandardFonts.HelveticaBold),serif:await pdf.embedFont(StandardFonts.TimesRomanBold)};
 const navy=rgb(.039,.098,.192),gold=rgb(.72,.58,.31),darkGold=rgb(.45,.32,.13),paper=rgb(.99,.985,.972),ink=rgb(.08,.13,.20),muted=rgb(.32,.38,.45),white=rgb(1,1,1),line=rgb(.87,.86,.81);
 const W=595.28,H=841.89,M=47,R=W-M;let page:any,y=0;
 const name=safeText(plan.clientName,120), titles:any={summary:"Kingdom Capacity Report",lifestyle:"Six-Month Lifestyle Plan",nutrition:"Biblical Nutrition Plan"};
 const title=titles[report];
 function wrap(v:unknown,font:any,size:number,width:number){
  const out:string[]=[];
  for(const para of ascii(v).split("\n")){
   let current="";
   for(let word of para.split(/\s+/).filter(Boolean)){
    while(font.widthOfTextAtSize(word,size)>width){let end=word.length;while(end>1&&font.widthOfTextAtSize(word.slice(0,end),size)>width)end--;if(current){out.push(current);current="";}out.push(word.slice(0,end));word=word.slice(end);}
    const next=current?current+" "+word:word;if(font.widthOfTextAtSize(next,size)>width&&current){out.push(current);current=word;}else current=next;
   }
   out.push(current||"");
  }
  return out;
 }
 function draw(text:unknown,x:number,yy:number,size=11,font=fonts.regular,color=ink){page.drawText(ascii(text),{x,y:yy,size,font,color});}
 function newPage(section:string){
  page=pdf.addPage([W,H]);page.drawRectangle({x:0,y:0,width:W,height:H,color:paper});page.drawRectangle({x:0,y:H-72,width:W,height:72,color:navy});draw("GODHEALTH",M,H-33,14,fonts.serif,white);draw(safeText(section,65).toUpperCase(),M,H-53,8.5,fonts.bold,gold);
  page.drawLine({start:{x:M,y:42},end:{x:R,y:42},thickness:.7,color:line});draw(approved?"PRIVATE / COACH REVIEWED":"PRIVATE / COACH REVIEW DRAFT",M,25,8,fonts.bold,muted);draw(String(pdf.getPageCount()),R-15,25,8,fonts.regular,muted);y=H-101;
 }
 function ensure(n:number,section="CONTINUED"){if(y-n<65)newPage(section);}
 function text(v:unknown,size=11,font=fonts.regular,color=ink){
  const lines=wrap(v,font,size,R-M);const leading=size*1.43;
  for(const ln of lines){ensure(leading);draw(ln,M,y,size,font,color);y-=leading;}y-=5;
 }
 function h(v:unknown){const lines=wrap(safeText(v,180),fonts.serif,17,R-M);ensure(lines.length*23+32);y-=8;for(const ln of lines){draw(ln,M,y,17,fonts.serif,navy);y-=23;}y-=4;}
 function block(label:string,body:unknown){ensure(46);draw(label.toUpperCase(),M,y,9,fonts.bold,darkGold);y-=17;text(body);}
 function rule(){ensure(14);page.drawLine({start:{x:M,y},end:{x:R,y},thickness:.6,color:line});y-=15;}
 page=pdf.addPage([W,H]);page.drawRectangle({x:0,y:0,width:W,height:H,color:navy});
 page.drawRectangle({x:20,y:20,width:W-40,height:H-40,borderColor:gold,borderWidth:.7});page.drawRectangle({x:M,y:H-110,width:W-2*M,height:1.5,color:gold});
 draw("GODHEALTH",M,H-80,25,fonts.serif,white);draw("RETURN TO GOD'S ORIGINAL DESIGN",M,H-130,10,fonts.bold,gold);
 let cy=H-235;
 for(const ln of wrap(title,fonts.serif,36,R-M)){draw(ln,M,cy,36,fonts.serif,white);cy-=45;}
 cy-=25;draw("PREPARED FOR",M,cy,10,fonts.bold,gold);cy-=30;
 for(const ln of wrap(name,fonts.bold,18,R-M)){draw(ln,M,cy,18,fonts.bold,white);cy-=25;}
 cy-=25;draw("SIX MONTHS / 26 WEEKS",M,cy,12,fonts.bold,gold);cy-=35;
 for(const ln of wrap("Your seven foundational habits. Your personal priorities. Your sustainable transformation.",fonts.regular,14,R-M)){draw(ln,M,cy,14,fonts.regular,white);cy-=22;}
 page.drawRectangle({x:M,y:107,width:R-M,height:75,color:rgb(.10,.17,.27)});draw(approved?"COACH REVIEWED":"COACH REVIEW DRAFT",M+15,155,12,fonts.bold,gold);draw(approved?"Personal coaching guidance, not a medical diagnosis or treatment.":"Not a diagnosis or treatment. Not approved for automatic delivery.",M+15,131,10,fonts.regular,white);draw("PRIVATE EDITION / V4.2",M,50,9,fonts.regular,white);
 function introNote(){
  if(!plan.safetyNote)return;
  const lines=wrap(plan.safetyNote,fonts.regular,10,R-M-28),height=lines.length*14+38;
  ensure(height+12);page.drawRectangle({x:M,y:y-height+7,width:R-M,height,color:white,borderColor:line,borderWidth:.6});
  draw(plan.reviewMode==="urgent_review"?"IMPORTANT / URGENT SUPPORT":"PERSONAL PLAN NOTE",M+14,y-7,9,fonts.bold,darkGold);
  let yy=y-25;for(const ln of lines){draw(ln,M+14,yy,10,fonts.regular,muted);yy-=14;}y-=height+13;
 }
 function routine(){
  h("Your daily rhythm");
  for(const entry of plan.dailyRoutine||[])block(entry.time,entry.action);
 }
 function targetRows(){
  h("Starting point and next target");
  for(const row of plan.baseline||[]){block(row.label,row.value);text("Next: "+row.target,10.5,fonts.regular,muted);rule();}
 }
 if(report==="summary"){
  newPage("Executive overview");introNote();h("Your objective");block("Goal",plan.goal);block("Why this matters",plan.why);if(plan.goalStrategy)block("Your strategy",plan.goalStrategy);
  if(plan.capacityScores?.length){h("Your Kingdom Capacity");text("Self-reported coaching scores, not medical or spiritual-worth measurements.",10,fonts.regular,muted);for(const score of plan.capacityScores){ensure(43);draw(score.label,M,y,11,fonts.bold);draw(String(score.value)+" / 100",R-60,y,11,fonts.bold);page.drawRectangle({x:M,y:y-19,width:R-M,height:7,color:line});if(score.value>0)page.drawRectangle({x:M,y:y-19,width:(R-M)*score.value/100,height:7,color:gold});y-=36;}}
  if(plan.flags.length&&!plan.safetyNote){h("Safety review required");for(const f of plan.flags)text("- "+f,11,fonts.bold);text("Do not progress calorie, fasting or exercise prescriptions until the appropriate qualified professional has reviewed the restrictions.");}
  h("First priorities");for(const [n,p] of plan.priorities.slice(0,3).entries()){block("Priority "+(n+1)+" / "+p.habit,p.reason);text(p.action);text("Measure: "+p.measure,10,fonts.regular,muted);rule();}
  targetRows();
  h("Energy estimate");if(plan.energy){block("Estimated energy",plan.energy.ree+" kcal REE / "+plan.energy.tdee+" kcal TDEE");block("Starting range",plan.energy.low+"-"+plan.energy.high+" kcal/day; protein estimate "+plan.energy.proteinLow+"-"+plan.energy.proteinHigh+" g/day");text(plan.energy.note,10,fonts.regular,muted);}else text("Focus first on your daily routine, meal access and consistency. Individual calorie and protein targets are not assigned from incomplete or restricted health information.");
  newPage("Your daily rhythm");routine();
  h("First-week commitment");for(const [idx,step] of (plan.weeks?.[0]?.steps||[]).entries())block("Action "+(idx+1),step);
  if(!approved&&plan.coachSupplement?.length){h("Coach-confirmed intake additions");for(const note of plan.coachSupplement)text(note,10);}
  if(!approved&&plan.flags?.length){h("Coach context");for(const flag of plan.flags)text(flag,10);}
  if(!approved&&plan.dataGaps?.length){h("Information to confirm");for(const gap of plan.dataGaps)text(gap,10);}
 }else if(report==="lifestyle"){
  newPage("Foundations");introNote();h("Seven Daily Temple Habits");text("All seven foundations begin in week one. The order of coaching attention follows the client's reported barriers, not a spiritual ranking. Health standards remain the goal, with individualized safe progression.");
  if(plan.flags.length&&!plan.safetyNote){h("Safety review");for(const f of plan.flags)text("- "+f,11,fonts.bold);}
  for(const habit of plan.habits){h(habit.habit);text(habit.reason);block("Action",habit.action);block("Daily cue",habit.cue);block("Temporary fallback",habit.fallback);block("Measure",habit.measure);if(habit.verse)block("Scripture",habit.verse);rule();}
  newPage("Daily routine");routine();
  newPage("Movement and recovery");h("Your movement plan");text(plan.training);const t=plan.trainingPlan;
  block("Availability",(t.availableDays??"Not reported")+" days / "+t.duration);if(t.sessions!==null)block("Weekly strength sessions",t.sessions);for(const item of t.calendar||[])text(item,11);
  for(const workout of t.workouts||[]){
   h(workout.name);
   for(const exercise of workout.exercises)block(exercise.name,exercise.sets+" set(s) x "+exercise.reps+" | Rest "+exercise.rest);
   text(workout.note,10,fonts.regular,muted);
  }
  if(t.workouts?.length){block("Progression",t.progression);block("Aerobic activity",t.aerobic);}else block("Practical routine","Reserve suitable times, prepare equipment and maintain existing safe activity limits.");
  block("Fallback",t.workouts?.length?t.fallback:"Prepare the next existing session or protect recovery time; no added training intensity is needed.");
  h("Health standards");for(const [key,value] of Object.entries(plan.standards))block(key,value);
  newPage("Your journey");h("Six months. One foundation.");text("Build your seven habits from the beginning. Your first priority is "+(plan.habits?.[0]?.habit||"your biggest barrier")+". Each stage includes a review; do not progress simply because another week begins.",12);
  for(const [idx,month] of (plan.months||[]).entries()){block("MONTH "+(idx+1)+" / "+month.phase,"Weeks "+month.weeks+" | "+month.title);text("Focus: "+month.focus+". "+month.outcome,11);if(month.aerobic)text(month.aerobic,10,fonts.regular,muted);rule();}
  for(const w of plan.weeks){
   newPage("Week "+String(w.week).padStart(2,"0")+" / "+w.phase);
   page.drawRectangle({x:M,y:y-70,width:R-M,height:80,color:navy});
   draw("WEEK "+String(w.week).padStart(2,"0")+"  /  26",M+16,y-15,11,fonts.bold,gold);
   const titles=wrap(w.title,fonts.serif,23,R-M-32);
   let yy=y-42;for(const ln of titles.slice(0,2)){draw(ln,M+16,yy,23,fonts.serif,white);yy-=25;}y-=91;
   block("Your focus",w.focus);if(w.action)text(w.action,12);
   h("Your actions this week");
   const tasks=Array.isArray(w.steps)?w.steps:[w.personalAction];
   for(const [i,task] of tasks.entries()){const lines=wrap(task,fonts.regular,11.5,R-M-31);const height=Math.max(42,lines.length*16+19);ensure(height+9,"Week "+w.week+" continued");page.drawRectangle({x:M,y:y-height+10,width:R-M,height,color:white,borderColor:line,borderWidth:.5});draw(String(i+1).padStart(2,"0"),M+10,y-7,10,fonts.bold,darkGold);let ty=y-7;for(const ln of lines){draw(ln,M+31,ty,11.5,fonts.regular,ink);ty-=16;}y-=height+8;}
   block("Daily anchor",w.dailyAnchor||w.personalAction);block("How to measure progress",w.measure);if(w.weeklyAerobic)block("Movement milestone",w.weeklyAerobic);
   if(w.decision)block("Before moving to next week",w.decision);
   ensure(55,"Week "+w.week+" notes");draw("MY REFLECTION / COACH NOTES",M,y,9,fonts.bold,darkGold);y-=20;for(let n=0;n<2;n++){page.drawLine({start:{x:M,y},end:{x:R,y},thickness:.5,color:line});y-=21;}
  }
  h("Progress review");text(plan.adaptation);
  h("Biblical foundations");for(const item of plan.scripture)text(item,10);
 }else{
  newPage("Personal nutrition");introNote();h("Your nutrition strategy");block("Eating style",plan.context.diet||"Not confirmed");block("Preferred meals per day",plan.context.mealCount??"Not confirmed");block("Practical context",[plan.context.cooking,plan.context.budget,plan.context.eatingTimes].filter(Boolean).join(" | ")||"Clarify with coach.");
  if(plan.energy)block("Estimated starting targets",plan.energy.low+"-"+plan.energy.high+" kcal; protein "+plan.energy.proteinLow+"-"+plan.energy.proteinHigh+" g/day (coach review).");
  if(plan.nutritionRoadmap){const n=plan.nutritionRoadmap;h("Your practical nutrition roadmap");block("Your preferred rhythm",n.timing);block("Your cooking routine",n.cooking);block("Your difficult moments",n.barriers);block("What helps you",n.clientSolution);if(n.preferredFoods?.length)block("Foods you enjoy",n.preferredFoods.join(", "));if(n.restrictions)block("Foods or restrictions to confirm",n.restrictions);h("Your next steps");for(const [idx,step] of n.steps.entries())block("Step "+(idx+1),step);text(n.note,10,fonts.regular,muted);}
  if(!plan.menu.days.length&&plan.nutritionRoadmap?.framework?.length){newPage("Seven-day meal organization");h(plan.nutritionRoadmap.frameworkTitle);for(const day of plan.nutritionRoadmap.framework){h("Day "+day.day);for(const meal of day.meals)block(meal.label,meal.idea);text(day.prep,10,fonts.regular,muted);rule();}if(plan.nutritionRoadmap.shoppingGroups?.length){h("Your preferred shopping list");text("Use only foods already known to be suitable for you; confirm unfamiliar ingredients before use.",10);for(const group of plan.nutritionRoadmap.shoppingGroups)block(group.group,group.items.join(", "));}}
  block("Menu status",plan.menu.reason);
  if(plan.menu.averageTotals){const a=plan.menu.averageTotals;h("Your average daily intake");block("Seven-day calculated average",a.kcal+" kcal | Protein "+a.p+" g | Carbs "+a.c+" g | Fat "+a.f+" g");block("Fibre and produce",a.fibre+" g fibre | "+a.produce+" g vegetables and fruit");}if(plan.menu.days.length)for(const note of plan.menu.notes)text(note,10,fonts.regular,muted);
  if(plan.menu.days.length){
   for(const d of plan.menu.days){newPage("Day "+d.day+" / Seven-day menu");h("Day "+d.day+" meal rhythm");block("Estimated daily totals",d.totals.kcal+" kcal | P "+d.totals.p+" g | C "+d.totals.c+" g | F "+d.totals.f+" g | fibre "+d.totals.fibre+" g | produce "+d.totals.produce+" g | sodium "+d.totals.sodium+" mg");
    for(const m of d.meals){h(m.name);for(const x of m.ingredients)text(x.grams+" g - "+x.food+" (FDC "+x.fdc+")",10);text(m.kcal+" kcal | P "+m.protein+" g | C "+m.carbs+" g | F "+m.fat+" g",10,fonts.bold);text(m.prep,9.5,fonts.regular,muted);rule();}}
   newPage("Shopping and preparation");h("Weekly ingredients");for(const x of plan.menu.shopping)text(x.food+" - "+x.grams+" g edible portion (FDC "+x.fdc+")",10);text("Purchase quantities differ for uncooked foods and trimmings. Batch cook suitable foods and refrigerate/freeze safely. Confirm cost, household portions and tolerated seasonings.");
  }
  if(plan.menu.days.length){newPage("Nutrient review");h("Micronutrient verification");text(plan.micronutrients?.reason||"Micronutrient data not audited.");
  if(plan.micronutrients?.days){for(const d of plan.micronutrients.days){block("Day "+d.day,Object.entries(d.amounts).map(([k,v]:any)=>k+": "+(v.complete?v.amount+" "+v.unit:"unknown")).join(" | "));}}
  text("Nutrient totals are estimates. Check actual food labels, allergies and dietary suitability; micronutrient adequacy is not established by macro totals alone.",10,fonts.regular,muted);}
  h("Biblical foundations");text("Genesis 1:29 and Genesis 9:3: choose nourishing, suitable whole foods. 1 Corinthians 10:31: eat and drink with gratitude. Biblical dietary preferences guide food selection; science and individual suitability guide portions and nutrient needs.");
 }
 newPage("Evidence and review");h("Evidence foundations");for(const source of plan.sources)text(source,10);h("Your next step");text("Start with the first week, keep the seven foundations, and review consistency and recovery with Coach Robin. Your KCA reflects self-reported habits; it is not a clinical diagnosis or a measure of spiritual worth. Results vary.");
 pdf.setTitle("GodHealth "+title+(approved?" - Coach Reviewed":" - Coach Review Draft"));pdf.setAuthor("GodHealth");return await pdf.save();
}
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers:headers(req)});
 if(req.method!=="POST")return json(req,{error:"Method not allowed."},405);
 const origin=req.headers.get("origin")||"";if(origin&&!ORIGINS.has(origin))return json(req,{error:"Origin not allowed."},403);
 try{
  const jwt=(req.headers.get("authorization")||"").replace(/^Bearer\s+/i,"").trim();
  if(!jwt)return json(req,{error:"Sign in again."},401);
  const raw=await req.text();if(new TextEncoder().encode(raw).byteLength>16384)return json(req,{error:"Request too large."},413);
  let body:any;try{body=JSON.parse(raw);}catch{return json(req,{error:"Invalid request."},400);}
  const runId=String(body?.run_id||""),action=String(body?.action||"generate");if(!UUID.test(runId)||!["generate","load","publish","summary","lifestyle","nutrition"].includes(action))return json(req,{error:"Invalid assessment or report type."},400);
  const url=Deno.env.get("SUPABASE_URL"),key=req.headers.get("apikey");
  if(!url||!key)return json(req,{error:"Missing configuration."},503);
  // Authenticate the caller and verify owner status before creating the private server client.
  const sb=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{headers:{Authorization:"Bearer "+jwt}}});
  const {data:auth,error:authError}=await sb.auth.getUser(jwt);if(authError||!auth?.user)return json(req,{error:"Sign in again."},401);
  const {data:owner,error:ownerError}=await sb.rpc("kca_is_owner");if(ownerError||owner!==true)return json(req,{error:"Owner access required."},403);
  const actor=auth.user.id;
  let secret=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||"";
  if(!secret){try{secret=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default||"";}catch{}}
  if(!secret)return json(req,{error:"Private report storage is not configured."},503);
  const admin=createClient(url,secret,{auth:{persistSession:false,autoRefreshToken:false}});
  const draftId=String(body.draft_id||"");
  if(draftId&&!UUID.test(draftId))return json(req,{error:"Invalid draft ID."},400);
  const {data:source,error:sourceError}=await admin.rpc("gh_v4_owner_source",{p_actor:actor,p_run:runId,p_draft:draftId||null});
  if(sourceError||!source?.fingerprint)return json(req,{error:"Assessment unavailable or archived."},404);
  if(action==="load")return json(req,{ok:true,draft:source.draft,published:source.published});
  const asBase64=(pdf:Uint8Array)=>{if(pdf.length>5*1024*1024)throw Error("Report too large.");let binary="";for(let i=0;i<pdf.length;i+=8192)binary+=String.fromCharCode(...pdf.subarray(i,i+8192));return btoa(binary);};
  if(action!=="generate"){
   const draft=source.draft;
   if(!draftId||!draft||draft.id!==draftId||!draft.current||draft.plan?.version!=="GodHealth Transformation Engine V4.2")return json(req,{error:"The saved draft is missing or uses an older engine. Generate a new V4.2 draft."},409);
   const plan=draft.plan;
   if(action==="publish"){
    if(body.review_confirmed!==true)return json(req,{error:"Review the PDFs and confirm approval first."},400);
    if(!Array.isArray(body.reports)||body.reports.some((k:unknown)=>!["summary","lifestyle","nutrition"].includes(String(k))))return json(req,{error:"Select valid reports."},400);
    const reports=[...new Set<string>(body.reports)];
    const safeRoadmap=plan.reviewMode==="clinical_review"&&plan.energy===null&&plan.trainingPlan?.status==="held_for_review"&&plan.trainingPlan?.exercises?.length===0&&plan.menu?.days?.length===0&&plan.weeks?.length===26&&plan.weeks.every((w:any)=>Array.isArray(w.steps)&&w.steps.length>=3);
    if(!reports.length||plan.flags.length&&!safeRoadmap)return json(req,{error:"Select reports. Urgent safety concerns need appropriate support before release."},409);
    if(reports.includes("lifestyle")&&plan.trainingPlan?.status!=="draft_for_coach"&&!safeRoadmap)return json(req,{error:"Training review is required."},409);
    if(reports.includes("nutrition")&&(body.qualified_nutrition_review!==true||(!safeRoadmap&&(plan.menu?.status!=="draft_passed_macro_checks"||plan.menu?.days?.length!==7))))return json(req,{error:"A qualified nutrition review and a valid menu or safe clinical-review nutrition roadmap are required."},409);
    const files:Record<string,string>={};
    for(const kind of reports)files[kind]=asBase64(await makePdf(plan,kind,true));
    const {data:published,error:publishError}=await admin.rpc("gh_v4_publish",{p_actor:actor,p_run:runId,p_draft:draftId,p_reports:files,p_nutrition_review:body.qualified_nutrition_review===true});
    if(publishError||!published?.ok)return json(req,{error:"Publication was not confirmed. Refresh and check status; no partial batch is committed."},409);
    return json(req,{ok:true,published_count:published.published_count});
   }
   return json(req,{ok:true,pdf_base64:asBase64(await makePdf(plan,action)),filename:"GodHealth-V4-"+action+"-coach-draft.pdf"});
  }
  const {data:detail,error}=await sb.rpc("kca_coach_dashboard_run_detail",{p_run_id:runId});if(error||!detail?.run||detail.run.id!==runId)return json(req,{error:"Assessment unavailable."},404);
  const o=body.options||{},ids=new Set(foods.map(f=>f.id));
  const options={coachSupplement:{confirmedNoRestrictions:o.coachSupplement?.confirmedNoRestrictions===true,confirmedNoAllergies:o.coachSupplement?.confirmedNoAllergies===true,diet:typeof o.coachSupplement?.diet==="string"?o.coachSupplement.diet.slice(0,100):"",meals:typeof o.coachSupplement?.meals==="string"?o.coachSupplement.meals.slice(0,40):""},foodReviewConfirmed:o.foodReviewConfirmed===true,approvedFoods:Array.isArray(o.approvedFoods)?o.approvedFoods.filter((x:unknown)=>typeof x==="string"&&ids.has(x)).slice(0,foods.length):[],progress:{
   previousAvgKg:validNumber(o.progress?.previousAvgKg,20,400),recentAvgKg:validNumber(o.progress?.recentAvgKg,20,400),adherence:validNumber(o.progress?.adherence,0,100),sleepHours:validNumber(o.progress?.sleepHours,0,24),days:validNumber(o.progress?.days,0,365),weighins:validNumber(o.progress?.weighins,0,365),recovery:["good","poor"].includes(o.progress?.recovery)?o.progress.recovery:"unknown"}};
  const plan=buildGHPlan(detail,options,foods);plan.micronutrients=await micronutrients(plan);
  const {data:id,error:saveError}=await admin.rpc("gh_v4_save_draft",{p_actor:actor,p_run:runId,p_plan:plan,p_fingerprint:source.fingerprint});
  if(saveError||!id)return json(req,{error:"Could not save this draft. Assessment may have changed; generate again."},409);
  return json(req,{ok:true,plan,draft_id:id,published:source.published});
 }catch(_err){return json(req,{error:"Could not complete the private report action. Refresh and check the report status."},500);}
});