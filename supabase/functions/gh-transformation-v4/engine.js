// GodHealth V4 deterministic draft engine; no external client data transmission.
export const foods=[
  {
    "id": "chicken",
    "name": "Roasted chicken breast",
    "group": "protein",
    "tag": "meat",
    "fdc": 171477,
    "kcal": 165,
    "p": 31,
    "c": 0,
    "f": 3.57,
    "fibre": 0,
    "sat": 1.01,
    "sodium": 74,
    "min": 60,
    "max": 220,
    "pref": "Chicken"
  },
  {
    "id": "salmon",
    "name": "Cooked salmon",
    "group": "protein",
    "tag": "fish",
    "fdc": 175168,
    "kcal": 206,
    "p": 22.1,
    "c": 0,
    "f": 12.4,
    "fibre": 0,
    "sat": 2.4,
    "sodium": 61,
    "min": 60,
    "max": 180,
    "pref": "Fish"
  },
  {
    "id": "egg",
    "name": "Hard-boiled egg",
    "group": "protein",
    "tag": "egg",
    "fdc": 173424,
    "kcal": 155,
    "p": 12.6,
    "c": 1.12,
    "f": 10.6,
    "fibre": 0,
    "sat": 3.27,
    "sodium": 124,
    "min": 50,
    "max": 150,
    "pref": "Eggs"
  },
  {
    "id": "yogurt",
    "name": "Plain Greek yogurt (pasteurized)",
    "group": "protein",
    "tag": "milk",
    "fdc": 170894,
    "kcal": 59,
    "p": 10.2,
    "c": 3.6,
    "f": 0.39,
    "fibre": 0,
    "sat": 0.12,
    "sodium": 36,
    "min": 100,
    "max": 350,
    "pref": "Greek yogurt / cottage cheese"
  },
  {
    "id": "tofu",
    "name": "Firm calcium-set tofu",
    "group": "protein",
    "tag": "soy",
    "fdc": 172475,
    "kcal": 144,
    "p": 17.3,
    "c": 2.78,
    "f": 8.72,
    "fibre": 2.3,
    "sat": 1.26,
    "sodium": 14,
    "min": 80,
    "max": 250,
    "pref": "Tofu / tempeh"
  },
  {
    "id": "lentil",
    "name": "Cooked unsalted lentils",
    "group": "protein",
    "tag": "plant",
    "fdc": 172421,
    "kcal": 116,
    "p": 9.02,
    "c": 20.1,
    "f": 0.38,
    "fibre": 7.9,
    "sat": 0.05,
    "sodium": 2,
    "min": 80,
    "max": 250,
    "pref": "Beans / lentils"
  },
  {
    "id": "chickpea",
    "name": "Cooked unsalted chickpeas",
    "group": "protein",
    "tag": "plant",
    "fdc": 173757,
    "kcal": 164,
    "p": 8.86,
    "c": 27.4,
    "f": 2.59,
    "fibre": 7.6,
    "sat": 0.27,
    "sodium": 7,
    "min": 80,
    "max": 250,
    "pref": "Beans / lentils"
  },
  {
    "id": "oats",
    "name": "Dry plain oats",
    "group": "starch",
    "tag": "oat",
    "fdc": 173904,
    "kcal": 379,
    "p": 13.2,
    "c": 67.7,
    "f": 6.52,
    "fibre": 10.1,
    "sat": 1.11,
    "sodium": 6,
    "min": 25,
    "max": 100,
    "pref": "Oats"
  },
  {
    "id": "barley",
    "name": "Cooked pearled barley",
    "group": "starch",
    "tag": "gluten",
    "fdc": 170285,
    "kcal": 123,
    "p": 2.26,
    "c": 28.2,
    "f": 0.44,
    "fibre": 3.8,
    "sat": 0.09,
    "sodium": 3,
    "min": 80,
    "max": 300,
    "pref": "Other (describe below)"
  },
  {
    "id": "sweetpotato",
    "name": "Baked sweet potato flesh",
    "group": "starch",
    "tag": "plant",
    "fdc": 168483,
    "kcal": 90,
    "p": 2.01,
    "c": 20.7,
    "f": 0.15,
    "fibre": 3.3,
    "sat": 0.05,
    "sodium": 36,
    "min": 80,
    "max": 350,
    "pref": "Potatoes / sweet potatoes"
  },
  {
    "id": "broccoli",
    "name": "Cooked unsalted broccoli",
    "group": "veg",
    "tag": "plant",
    "fdc": 169967,
    "kcal": 35,
    "p": 2.38,
    "c": 7.18,
    "f": 0.41,
    "fibre": 3.3,
    "sat": 0.08,
    "sodium": 41,
    "min": 100,
    "max": 200,
    "pref": "Broccoli / cauliflower"
  },
  {
    "id": "carrot",
    "name": "Cooked unsalted carrots",
    "group": "veg",
    "tag": "plant",
    "fdc": 170394,
    "kcal": 35,
    "p": 0.76,
    "c": 8.22,
    "f": 0.18,
    "fibre": 3,
    "sat": 0.03,
    "sodium": 58,
    "min": 100,
    "max": 200,
    "pref": "Carrots"
  },
  {
    "id": "apple",
    "name": "Raw apple with skin",
    "group": "fruit",
    "tag": "plant",
    "fdc": 171688,
    "kcal": 52,
    "p": 0.26,
    "c": 13.8,
    "f": 0.17,
    "fibre": 2.4,
    "sat": 0.03,
    "sodium": 1,
    "min": 100,
    "max": 200,
    "pref": "Apples / pears"
  },
  {
    "id": "grape",
    "name": "Raw grapes",
    "group": "fruit",
    "tag": "plant",
    "fdc": 174683,
    "kcal": 69,
    "p": 0.72,
    "c": 18.1,
    "f": 0.16,
    "fibre": 0.9,
    "sat": 0.05,
    "sodium": 2,
    "min": 100,
    "max": 200,
    "pref": "Grapes"
  },
  {
    "id": "almond",
    "name": "Unsalted almonds",
    "group": "fat",
    "tag": "tree_nut",
    "fdc": 170567,
    "kcal": 579,
    "p": 21.2,
    "c": 21.6,
    "f": 49.9,
    "fibre": 12.5,
    "sat": 3.8,
    "sodium": 1,
    "min": 10,
    "max": 30,
    "pref": "Nuts"
  },
  {
    "id": "olive",
    "name": "Olive oil (use extra virgin)",
    "group": "fat",
    "tag": "plant",
    "fdc": 171413,
    "kcal": 884,
    "p": 0,
    "c": 0,
    "f": 100,
    "fibre": 0,
    "sat": 13.8,
    "sodium": 2,
    "min": 5,
    "max": 20,
    "pref": "Olive oil"
  }
];
function buildFoundationPlan(detail,options,foods) {
 const i=detail?.intake?.intake||detail?.engine_run?.input_snapshot?.intake||{}, run=detail?.run||{}, safety=run.safety_flags||{}, scores=run.score_snapshot||{};
 const norm=v=>String(v??"").trim().toLowerCase(), val=k=>i[k], str=k=>String(i[k]??"").trim(), num=k=>str(k)===""?null:Number.isFinite(Number(i[k]))?Number(i[k]):null;
 const clip=(v,l,h)=>Math.max(l,Math.min(h,v)), rnd=(v,d=0)=>Math.round(v*10**d)/10**d, unique=a=>[...new Set(a)];
 const flags=[], dataGaps=[], priorities=[];
 if(detail?.intake?.consent?.explicit_safety_v4!==true)flags.push("Explicit V4 safety confirmation is missing; obtain a new safety intake before personalized prescriptions.");
 const gates=detail?.intake?.safety_answers||{};
 const gateNames=["Clinician-imposed restrictions","Possible concerning physical symptoms","Pregnancy, recovery or a relevant medical condition","Eating-disorder or severe restriction context","Urgent mental-health support","Medication or active treatment"];for(let n=1;n<=6;n++){const v=norm(gates["G"+n]);if(!["no","false"].includes(v))flags.push(gateNames[n-1]+": "+(["yes","true"].includes(v)?"reported":"not confirmed"));}
 if(run.status==="safety_paused"||safety.has_flags===true||safety.stop_normal_recommendation_flow===true||safety.requires_urgent_support===true||safety.medical_review_required===true)flags.push("Existing assessment safety routing requires review.");
 const age=num("PR1"),height=num("PR3"),weight=num("PR4"),goalWeight=num("GL5"),gender=norm(val("PR2")),goal=norm(val("GL1"));
 const validBody=age!==null&&age>=18&&age<=100&&height!==null&&height>=120&&height<=230&&weight!==null&&weight>=35&&weight<=300&&["man","woman","male","female"].includes(gender);
 const bmi=validBody?rnd(weight/(height/100)**2,1):null;
 if(!validBody)flags.push("Missing or out-of-range adult energy equation inputs.");
 if(bmi!==null&&(bmi<18.5||bmi>=40))flags.push("Body size requires individualized qualified review before automated targets.");
 if(goalWeight!==null&&height&&goalWeight/(height/100)**2<18.5)flags.push("Target weight below BMI 18.5 requires review.");
 const clinicalText=[str("GH4_MEDICAL"),str("NU11"),str("MP04A"),str("TR9")].join(" ");
 const medical=norm(val("GH4_MEDICAL")).replace(/[.!]+$/,"").trim();const noneMedical=["none","no","none known","not applicable","n/a","no medical conditions","no conditions","no medications","no medical conditions or medications"].includes(medical);
 if(!noneMedical)flags.push(medical?"Medical context reported or unclear: qualified review before automated prescriptions.":"Medical context not confirmed; complete the intake before individualized prescriptions.");
 if(/\b(pregnan\w*|postpartum|breastfeed\w*|diabet\w*|insulin|kidney|renal|dialysis|eating disorder|anorexia|bulimia|binge eating|bariatric|cancer|heart failure|fluid restrict\w*|medication)\b/i.test(clinicalText))flags.push("Medical/medication context requires qualified review.");
 const apnea=norm(val("SL5"));if(apnea==="yes"||apnea==="not sure")dataGaps.push("Reported snoring or possible breathing pauses: discuss sleep assessment, particularly if daytime sleepiness or witnessed pauses are present.");else if(!apnea)dataGaps.push("Sleep breathing symptoms not recorded.");
 const injuryReport=norm(val("TR9")).replace(/[.!]+$/,"").trim();if(!["","none","no","none known","n/a"].includes(injuryReport))flags.push("Reported pain or movement limitation: agree on individual activity limits before prescribing exercise.");
 const allergy=norm(val("MP04"));if(allergy!=="none known")dataGaps.push("Food allergy / restriction status requires explicit review; automated menu held.");
 if(!str("GH4_MEDICAL"))dataGaps.push("Detailed medical / medication context not yet supplied.");
 const sleep=num("SL1"),strength=num("TR1"),steps=num("PR8"),moderate=num("GH5_MODERATE"),vigorous=num("GH6_VIGOROUS"),water=num("GH3_WATER");
 const activity=moderate!==null&&vigorous!==null&&moderate>=0&&vigorous>=0&&moderate+vigorous<=10080?moderate+2*vigorous:null;
 const fv=norm(val("NU3")),proteinMeals=norm(val("NU5"))==="4+"?4:num("NU5");
 const produceScore={"0 g":100,"1–99 g":95,"100–249 g":80,"250–399 g":55,"400–500 g":15,"more than 500 g":10,"<2 portions/day":80,"2-3 portions/day":60,"4 portions/day":35,"5+ portions/day":20}[fv]??35;
 const foodBarriers=Array.isArray(val("MP14A"))?val("MP14A"):[],foodHelp=str("MP14"),foodOther=str("MP14A_OTHER");
 const otherFoods=["MP05","MP06","MP07","MP08","MP09"].map(k=>str(k+"_OTHER")).filter(Boolean);
 const urgent=["yes","true"].includes(norm(gates.G2))||["yes","true"].includes(norm(gates.G5))||safety.stop_normal_recommendation_flow===true||safety.requires_urgent_support===true;
 const short=(v,n=150)=>String(v??"").replace(/\s+/g," ").trim().slice(0,n);
 const domainScore=d=>{const a=scores.domain_scores?.[d];return a&&a.display!==null&&a.display!==undefined&&Number.isFinite(Number(a.display))?clip(Number(a.display),0,100):null;};
 const scoreGap=d=>domainScore(d)===null?0:(100-domainScore(d))/5;
 const add=(habit,title,points,reason,action,measure)=>priorities.push({habit,title,points:rnd(points,1),reason,action,measure});
 add("Protect Your Bedtime","Protect sleep and recovery",(sleep===null?35:sleep<6?95:sleep<7?75:15)+scoreGap("B2"),sleep===null?"Sleep duration not documented.":"Reported sleep: "+sleep+" hours/night.", "Schedule consistent sleep opportunity, work toward age-appropriate 7–9 hours, review caffeine and evening routine.","Average sleep duration and restedness; medical review for persistent fatigue or breathing symptoms.");
 add("Eat God-Created Food","Build a reliable meal structure",produceScore+(proteinMeals!==null&&proteinMeals<2?15:0)+Math.min(15,foodBarriers.filter(b=>b!=="No difficulty").length*3)+scoreGap("B1"),"Fruit/veg: "+(str("NU3")||"not reported")+"; protein meals: "+(str("NU5")||"not reported")+"; meal barrier: "+(short(foodBarriers.join(", "))||short(foodHelp)||str("EN7")||"clarify with coach")+".","Use the approved food list, regular meals, preplanned portions and the client's cooking schedule.","Meal plan adherence and actual produce, fibre and protein intake.");
 add("Move Your Body","Meet movement and strength standards",(activity===null?40:activity<60?85:activity<150?65:15)+(strength===null?10:strength<2?20:0)+scoreGap("B3"),"Moderate-equivalent minutes: "+(activity===null?"unknown (cardio minutes do not establish intensity)":activity)+"; strength days/week: "+(strength??"unknown")+".","When safe, work toward 150–300 moderate-equivalent minutes weekly plus 2–3 resistance sessions. Start at a safe current capacity; use individualized progression.","Moderate-equivalent minutes, sessions completed, recovery and pain.");
 add("Hydrate Your Temple","Build a steady hydration routine",(water===null?30:water<1?75:water<1.5?45:15),"Reported beverage water: "+(water===null?"unknown":water+" L/day")+". Total water from foods and drinks varies.","Drink regularly, adjust for heat, exertion and medical fluid restrictions; do not force a universal volume.","Drink routine and relevant clinical limits.");
 add("Renew Your Mind","Remove consistency barriers",35+Math.max(scoreGap("S1"),scoreGap("S2"),scoreGap("S3"),scoreGap("S4"))+(str("EN7")?15:0),"Reported routine barrier: "+(str("EN7")||"not specified")+"; emotional pattern: "+(str("SS1")||"not specified")+".","Create one if–then action around the actual barrier; use a stable daily cue, plan the environment and restart at the next opportunity.","Frequency of chosen action and perceived ease; coach discussion, not a mental-health diagnosis.");
 add("Morning with God","Anchor the day in faith",15+Math.max(scoreGap("P1"),scoreGap("P2"),scoreGap("P3"),scoreGap("P4")),"Preferred spiritual rhythm: "+(str("SS2")||"clarify with client")+".","Choose a client-led prayer and Scripture rhythm, with daylight when possible. Keep faith free from performance judgement.","Client reflection, if they choose to share.");
 add("Intermittent Fasting","Choose a sustainable eating rhythm",norm(val("FA1"))==="no"?1:20+scoreGap("B1"),"Interest: "+(str("FA1")||"not established")+"; current timing: "+(str("NU2")||"unknown")+".","Regular nourishing meals are the default. Consider a modest overnight eating break only after medical suitability and client preference are established. Never automatically escalate fasting.","Hunger, energy, tolerability and nutritional adequacy.");
 priorities.sort((a,b)=>b.points-a.points);
 const hard=unique(flags);
 let energy=null;
 if(!hard.length){
  let factor=1.4;
  if(norm(val("PR7")).includes("mix")||(steps??0)>=5000||(strength??0)>=1)factor=1.5;
  if(norm(val("PR7")).includes("standing")||(steps??0)>=8000||(activity??0)>=150)factor=1.6;
  if(norm(val("PR7")).includes("demanding")||(steps??0)>=11000)factor=1.75;
  const ree=rnd(10*weight+6.25*height-5*age+(["man","male"].includes(gender)?5:-161));
  const tdee=rnd(ree*factor),loss=goal==="fat loss"||(goalWeight!==null&&goalWeight<weight-1),gain=goal==="strength/muscle gain"||(goalWeight!==null&&goalWeight>weight+1);
  if((loss&&gain)||(loss&&bmi<25)||!Number.isFinite(tdee))hard.push("Goal or body-size context needs manual energy review.");
  else{
   const target=rnd(tdee*(loss?.88:gain?1.05:1)/25)*25;
   const min=["man","male"].includes(gender)?1500:1200;
   if(target*.95<min||target>3800)hard.push("Estimated calorie range outside automatic planning range; dietitian review required.");
   else{
    const referenceWeight=Math.min(weight,25*(height/100)**2);
    energy={ree,tdee,factor,target,low:rnd(target*.95),high:rnd(target*1.05),proteinLow:rnd(referenceWeight*(gain||loss?1.4:1.2)),proteinHigh:rnd(referenceWeight*1.6),goal:loss?"fat loss":gain?"muscle gain":"maintenance / health",note:"Mifflin-St Jeor estimate; activity multiplier is a heuristic, not measured metabolism. Protein estimate uses capped reference weight. Coach review and observed trend required."};
   }
  }
 }
 if(hard.length){energy=null;priorities.unshift({habit:"Safety",title:"Qualified safety review",points:1000,reason:hard.join(" "),action:"Hold individual calorie, fasting and training prescriptions until reviewed. If chest pain, severe breathlessness, fainting or an acute crisis is present, seek appropriate urgent local care.",measure:"Document suitability and individual restrictions."});}
 const habits=priorities.filter(p=>p.habit!=="Safety");
 const cues={"Morning with God":"After waking / before phone use.","Hydrate Your Temple":"With regular meals and after waking; adjust to clinical restrictions.","Intermittent Fasting":"At planned meals; regular nourishment first.","Eat God-Created Food":"After grocery planning and before the busiest part of the day.","Move Your Body":"Reserve time in the weekly calendar; attach walking to a regular daily activity.","Protect Your Bedtime":"Start an evening wind-down before the planned bedtime.","Renew Your Mind":"When the usual barrier or stressful trigger occurs."};
 for(const h of habits){h.cue=cues[h.habit];h.fallback=h.habit==="Move Your Body"?"If the full safe session is not feasible, use a shorter safe session and reschedule; this is not the WHO target.":h.habit==="Intermittent Fasting"?"Regular meals; never compensate for a missed fast.":h.habit==="Protect Your Bedtime"?"Protect the next available sleep opportunity; review persistent sleep problems.":"Use a simple feasible version and restart at the next planned cue.";}
 const reviewMode=urgent?"urgent_review":hard.length?"clinical_review":"standard";
 const safetyNote=urgent?"Your answers indicate a possible urgent concern. If chest pain, severe breathlessness, fainting or immediate danger is present, seek urgent local professional or emergency support now. Do not start a new program until assessed. The roadmap is for later review with your care team.":hard.length?"Your six-month roadmap is available. Discuss reported health concerns with the appropriate qualified professional before changing diet, fasting, exercise or fluids. Follow existing care instructions and medication advice. Use the roadmap for preparation until suitable individual limits are confirmed.":"This is coaching guidance. If symptoms or medical status change, seek appropriate advice. Progress based on recovery, not the calendar.";
 if(hard.length){
  const reviewActions={
  "Morning with God":"Choose a personal prayer or Scripture rhythm if desired, without pressure or a spiritual performance target.",
  "Hydrate Your Temple":"Follow any existing fluid guidance; ask your clinician about suitable hydration before changing intake.",
  "Intermittent Fasting":"Do not begin or extend a fast. Follow the existing meal rhythm or guidance of your care team.",
  "Eat God-Created Food":"Prepare your food preferences, allergies and current meal routine for a dietitian or clinician; follow existing dietary instructions.",
  "Move Your Body":"Discuss suitable activities and limits with the relevant professional. Do not start a new exercise program or increase intensity before appropriate review.",
  "Protect Your Bedtime":"Discuss sleep symptoms and current routine with your care team; protect a rest opportunity consistent with existing care.",
  "Renew Your Mind":"Identify practical support and discuss recurring barriers with your coach or appropriate professional; do not treat distress as a discipline failure."
  };
  for(const h of habits){h.action=reviewActions[h.habit];h.cue="Choose a time to review this topic with the appropriate support.";h.fallback="Follow existing care instructions and seek appropriate help if concerns worsen.";h.measure="Record agreed guidance and follow-up, if appropriate.";}
 }
 const phases=["RESTORE","NOURISH","REBUILD","RENEW","OPTIMIZE","SUSTAIN"];
 const milestones=[["Baseline + safety","Set the calendar, measurements and review the largest barrier."],["Protect the daily cue","Repeat the highest priority action at the same time and context."],["Remove friction","Prepare the environment and schedule the next two days."],["Month 1 review","Review adherence, symptoms, energy and progress before changing the load."],["Food structure","Confirm meal times and preferred meals; avoid extreme restriction."],["Shopping + preparation","Batch the approved ingredients; build an affordable fallback meal."],["Social meal strategy","Plan an if–then response for eating away from home."],["Month 2 review","Check portions, actual intake, hunger and training recovery."],["Training technique","Review movement quality, equipment and pain-free range with coach."],["Progressive resistance","Progress one variable only after recovery and technique are adequate."],["Aerobic consistency","Work toward the scientific activity standard from safe baseline."],["Recovery check","Hold or reduce load if pain, fatigue or sleep deteriorate."],["Midpoint reassessment","Compare trends and repeat selected KCA questions; agree next priorities."],["Thought renewal","Identify a recurring trigger and choose a wise alternative action."],["Stress plan","Schedule recovery and an if–then plan for high-pressure situations."],["Environment design","Align the household and work environment with the chosen habits."],["Month 4 review","Check habit ease, support and barriers; simplify where needed."],["Energy calibration","Use at least two weeks of reliable trend and adherence data, not one weigh-in."],["Nutrition variety","Review ingredient variety, nutrient gaps and preference fit."],["Training calibration","Review strength progress, technique and recovery before progression."],["Month 5 review","Compare outcomes to goals; avoid escalating multiple changes at once."],["Independent planning","Client builds next week's meal and movement schedule."],["Disruption rehearsal","Practice travel, social events and a demanding workday fallback."],["Maintenance transition","Review energy needs and body-weight or performance goals."],["Relapse prevention","Identify early warning signs, support and a return-to-routine plan."],["Final reassessment","Review outcomes, habit confidence, clinical referrals if relevant and next 90-day plan."]];
 const first=habits[0]?.habit||"Renew Your Mind",second=habits[1]?.habit||"Eat God-Created Food";
 const schedule=short(str("EN5")||str("GH1_DAY")||str("PR9"),180)||"choose a realistic daily time";
 const barrier=short(foodBarriers.filter(b=>b!=="No difficulty").join(", ")||foodHelp||str("EN7"))||"your busiest part of the week";
 const help=short(foodHelp),kitchen=short(str("MP11")||str("MP12"),100)||"your available cooking time";
 const sleepTimes=short(str("SL2"),100)||"not yet recorded";
 const move=short(str("TR7"),100)||"a preferred safe activity",faith=short(str("SS2"),100)||"prayer and Scripture";
 const foodCue=foodBarriers.includes("Late evenings")?"Prepare tomorrow's food before the evening becomes busy.":foodBarriers.includes("Skipping meals")?"Schedule regular eating times and arrange a practical meal at work.":foodBarriers.includes("Stress")||foodBarriers.includes("Emotional eating")?"Name the trigger and choose a supportive coping strategy; avoid compensating with restriction.":foodBarriers.includes("Travel")||foodBarriers.includes("Eating out")?"Plan a suitable meal before leaving home.":"Plan the next meal before the day becomes busy.";
 const focusActions={
 "Protect Your Bedtime":["Set a realistic wind-down and wake time. Your reported schedule: "+sleepTimes+".","Review caffeine, evening light and interruptions; protect adequate sleep opportunity.","Record sleep duration and restedness; seek help for persistent sleep problems."],
 "Eat God-Created Food":["Plan your next regular meal with confirmed tolerated foods. "+foodCue,"Set aside time for food prep within "+kitchen+"."+(help?" Your suggested support: "+help:""),"Work toward at least 400 g produce and 25 g fibre per day when suitable; increase gradually."],
 "Move Your Body":["Put "+move+" into your calendar within current safe capacity.","Schedule resistance sessions on available days; check technique and recovery.","Work toward 150–300 moderate-equivalent minutes and 2–3 resistance sessions weekly when suitable."],
 "Hydrate Your Temple":["Link drinking to meals and breaks.","Keep drinks accessible in your usual environment.","Review heat, exercise and clinical fluid limits; do not force a universal amount."],
 "Renew Your Mind":["Write an if–then plan for "+barrier+".","Remove one friction point and ask for practical support.","Practice restarting at the next opportunity without compensating."],
 "Morning with God":["Choose a short daily rhythm around "+faith+".","Attach the rhythm to waking or another reliable cue; add daylight if practical.","Reflect on how health supports your responsibilities and calling."],
 "Intermittent Fasting":["Plan regular nourishing meals at times that fit your day.","Discuss whether time-restricted eating is appropriate; no fasting escalation is required.","Review hunger, energy and meal adequacy rather than extending fasting."]};
 const phaseSteps=[
 ["Record your usual routine and biggest barrier.","Choose a daily cue from your schedule: "+schedule+".","Agree on one realistic first change and record your baseline."],
 ["Repeat the habit at a consistent time.","Prepare what you need the night before.","Record completion each day; restart at the next opportunity."],
 ["Identify the environment or schedule problem disrupting the habit.","Remove one source of friction.","Ask for support if work or family commitments interfere."],
 ["Compare the first three weeks with your baseline.","Review sleep, energy, adherence and barriers.","Keep the easiest successful routine and choose the next priority."],
 ["Plan regular meals around "+(short(str("MP03")||str("NU2"),100)||"agreed meal times")+".","List tolerated ingredients that match your preferences.","Build a workday and weekend meal routine."],
 ["Choose a shopping day and cooking time: "+kitchen+".","Choose two repeatable meal combinations with your coach.","Plan safe storage and a quick alternative for busy days."],
 ["Identify your hardest eating situation: "+barrier+".","Write a realistic response before it occurs.","Test the response and record what helped."],
 ["Review food variety, meal regularity and how meals fit your day.","Discuss hunger, energy and recovery.","Refine portions only if appropriate and agreed."],
 ["Review experience, equipment and available time.","Agree on suitable movement technique and exercises with your coach.","Choose sustainable weekly time slots."],
 ["Practice the agreed strength sessions.","Record completed sets, effort and symptoms.","Progress one variable only if technique and recovery support it."],
 ["Schedule "+move+" within safe capacity.","Record actual moderate and vigorous minutes.","Build gradually toward the WHO target when suitable."],
 ["Compare sleep, soreness, energy and pain with baseline.","Hold or reduce load if recovery deteriorates.","Protect rest and discuss persistent symptoms."],
 ["Review the first 12 weeks with the coach.","Repeat selected assessment questions and compare suitable outcome measures.","Choose the next priority based on current barriers."],
 ["Identify one recurring unhelpful thought or trigger.","Write a constructive response grounded in your values and Scripture.","Practice the response in a real situation."],
 ["Plan recovery time around the busiest part of your day.","Write an if–then plan for a stressful day.","Seek appropriate help if distress is persistent."],
 ["Review home, work and family routines.","Make suitable healthy choices easier to access.","Agree on one supportive change with the people involved."],
 ["Review habit ease and consistency.","Simplify any habit that repeatedly breaks down.","Keep the successful habits and plan the next month."],
 ["Review reliable progress data and consistency.","Check measurement variability, hunger, energy and recovery.","Discuss whether a change is actually necessary."],
 ["Review food variety, tolerances and preparation time.","Discuss missing nutrients and suitable substitutions with a qualified professional.","Update the grocery and backup meal lists."],
 ["Review your agreed strength and aerobic plan.","Compare performance and recovery with earlier weeks.","Adjust only one training variable at a time when appropriate."],
 ["Compare progress with your goal: "+short(str("GL1"),80)+".","Review obstacles and which habits feel automatic.","Choose whether to maintain, simplify or progress."],
 ["Plan the coming week yourself.","Schedule meals, suitable movement and recovery.","Ask your coach to review your plan."],
 ["Choose an upcoming disruption: travel, social event or a busy day.","Write a fallback and prepare resources.","Return to the normal routine at the next opportunity."],
 ["Discuss how needs change as you approach your goal.","Plan a sustainable routine for the next season of life.","Agree on appropriate follow-up and maintenance measures."],
 ["Write your early warning signs of disrupted habits.","List support people and a clear restart action.","Choose which habit to restore first after a setback."],
 ["Review six-month results with your coach.","Identify the seven habits you will keep and any further support needed.","Set a realistic next 90-day goal and follow-up date."]];
 const measures=["Baseline and first action recorded","Seven days of habit completion recorded","One environment change tested","Coach review of consistency and recovery","Regular meal rhythm agreed","One shopping list and backup meal","Trigger and response recorded","Coach review of nutrition and energy","Safe activity baseline agreed","Strength sessions and recovery logged","Weekly aerobic minutes recorded","Recovery reviewed","Midpoint review completed","Helpful response practiced","Stress plan tested","One environmental change agreed","Habit ease reviewed","Reliable progress trends reviewed","Food variety and adequacy reviewed","Training progression reviewed","Month-five progress review","Independent weekly plan written","Fallback tested","Maintenance routine agreed","Relapse prevention plan written","Final assessment and next 90 days agreed"];
 const reviewTasks=[
 ["Arrange appropriate professional review of the reported concerns.","Write down your usual routine and the main question you want answered. Bring your medication list and existing care instructions.","Choose a suitable daily prayer or reflection cue and a person who can support you."],
 ["Record the activity, diet and fluid limits advised by your care team.","Set up a calendar reminder for an existing agreed habit, not a new intervention.","Prepare a place to record questions and symptoms to discuss at follow-up."],
 ["Identify your biggest scheduling barrier: "+schedule+".","Ask a family member or colleague for one practical change that supports your existing routine.","Organize supplies needed for the habits that are already appropriate."],
 ["Review which agreed routines fit your schedule.","Write down any barriers and unresolved health questions.","Discuss whether the next stage can proceed or needs modification."],
 ["Write down your current meal times and what your care team has already advised.","Identify a practical meal break or support arrangement at work.","Ask a clinician or dietitian about a suitable meal rhythm; do not begin fasting independently."],
 ["List the foods you already tolerate and the budget you usually have.","Choose a grocery and preparation time that fits "+kitchen+".","Prepare a shopping list based only on foods and portions already agreed as suitable."],
 ["Identify the hardest eating situations: "+barrier+".","Write a supportive if–then plan that does not involve skipping meals, restriction or compensation.","Discuss what support would make meals easier: "+(help||"ask your coach to help identify it")+"."],
 ["Bring your meal routine and food preferences to a qualified nutrition professional.","Review affordability, preparation time and any existing dietary instructions.","Write down what to maintain and what needs further assessment before changing."],
 ["List your current activities, equipment, movement symptoms and available time.","Ask the appropriate professional which movements are suitable and which should be avoided.","Reserve calendar time for activities already approved, or for a review appointment if none are approved."],
 ["Write down the strength movements and limits agreed by the professional, if any.","Organize equipment and support for those approved activities.","Record how the agreed activity felt; stop if concerning symptoms occur and seek appropriate advice."],
 ["Discuss your preferred activity ("+move+") and suitable intensity or duration with the professional.","Record current approved activity only; do not increase it to meet a generic target.","Plan practical access, transport or support for the agreed routine."],
 ["Record rest, energy and any symptoms that affect existing activities.","Arrange enough recovery time within current care instructions.","Discuss persistent or worsening concerns before any progression."],
 ["Review your baseline and agreed goals with the coach and care team.","Compare the measures that your clinician considers appropriate, without judging spiritual worth.","Write down which habits are suitable now and which require further review."],
 ["Identify a recurring barrier or unhelpful thought without blame.","Choose a supportive, values-based response or Scripture reflection if desired.","Seek qualified mental-health support if distress is persistent or severe."],
 ["Write a plan for obtaining support during a busy or stressful day.","Choose a realistic reminder for a rest or reflection opportunity within your existing routine.","Discuss which situations need professional support rather than self-discipline."],
 ["Review what makes your existing routines easier or harder at home.","Ask your household or work contacts for one helpful practical change.","Place reminders or supplies where you already carry out your approved habits."],
 ["Review which agreed habits feel manageable and where support is still needed.","Simplify the logistics of a difficult habit without changing medical instructions.","Set the next review appointment or confirm the existing follow-up plan."],
 ["Collect the progress information the care team considers suitable.","Review consistency and changes in symptoms or circumstances with the coach.","Discuss whether qualified reassessment is needed; do not make a calorie or training adjustment independently."],
 ["Review your food preferences, allergies and current tolerances.","Ask a dietitian to review adequacy, nutrients and safe substitutions.","Update the shopping and preparation list only for the agreed foods."],
 ["Review any approved training routine and how it fits your calendar.","Record recovery and practical barriers within the agreed limits.","Ask the professional whether to maintain, adapt or defer progression."],
 ["Compare the original goal with the care team's current priorities.","Identify the routines you can sustain independently within agreed limits.","Discuss which support and follow-up are needed for maintenance."],
 ["Write next week's schedule using only agreed activities, meals and care instructions.","Organize groceries, reminders and appointments within those limits.","Ask the coach to review your schedule for practical feasibility."],
 ["Choose an upcoming disruption such as travel, social events or a busy day.","Plan access to agreed meals, care instructions and support during that disruption.","Write a fallback that does not involve changing medication, diet restrictions or training load."],
 ["Discuss suitable maintenance goals and follow-up with the care team.","Write a practical weekly routine using the agreed habits.","Identify the questions to revisit if your circumstances change."],
 ["Write your early warning signs of disrupted routines or recurring symptoms.","List relevant support contacts and the steps to obtain help.","Prepare a restart plan limited to the habits and activities already agreed as suitable."],
 ["Review six months of agreed actions, barriers and support with your coach.","Discuss any remaining health concerns and the need for reassessment.","Write a realistic next-90-day plan based on the care team's current advice."]
 ];
 const reviewMeasures=["Review requested and care questions listed","Existing limits and reminder recorded","One support or environment action arranged","Month-one review documented","Suitable meal timing discussed","Shopping and preparation plan within agreed limits","Support plan for difficult meals","Nutrition review questions recorded","Activity suitability and limits discussed","Approved movement response recorded","Approved activity routine reviewed","Symptoms and recovery reviewed","Midpoint review documented","Supportive response and support contact identified","Stress support plan written","One environment change arranged","Follow-up and habit feasibility reviewed","Appropriate progress information reviewed","Qualified nutrition review arranged or updated","Approved training limits reviewed","Maintenance needs agreed","Independent schedule within agreed guidance","Disruption fallback written","Maintenance follow-up confirmed","Support and restart plan written","Final review and next 90 days agreed"];
 const focusOrder=[first,first,first,first,"Eat God-Created Food","Eat God-Created Food","Eat God-Created Food",second,"Move Your Body","Move Your Body","Move Your Body","Protect Your Bedtime",second,"Renew Your Mind","Renew Your Mind","Renew Your Mind",second,first,"Eat God-Created Food","Move Your Body",second,first,second,first,"Renew Your Mind","Morning with God"];
 const weeks=milestones.map((m,j)=>{
  const month=j<4?0:j<8?1:j<13?2:j<17?3:j<21?4:5,focus=focusOrder[j],actions=focusActions[focus]||focusActions["Renew Your Mind"];
  const steps=hard.length?reviewTasks[j]:j<4?[actions[j%3],...phaseSteps[j].slice(1)]:phaseSteps[j];
  return {week:j+1,phase:phases[month],title:m[0],focus,action:hard.length?"Preparation and professional review — "+m[0]:m[1],personalAction:hard.length?"Apply only clinician-approved guidance; this is not a prescription.":actions[j%3],steps,measure:hard.length?reviewMeasures[j]:measures[j],decision:hard.length?"Do not progress until the relevant concerns are reviewed. The calendar is a framework, not a deadline.":j===3||j===7||j===12||j===16||j===20||j===25?"Review with your coach. Keep, simplify or progress based on results, consistency and recovery.":"Repeat if the action is not yet manageable; otherwise move to the next agreed step.",dailyAnchor:hard.length?"Follow existing care instructions; choose a suitable prayer or reflection habit.":"Maintain the seven foundations, with extra attention to "+focus+"."};
 });
 const standard={movement:"150–300 min moderate or 75–150 min vigorous/week; 2+ strength days (GodHealth 2–3). Older adults: appropriate balance/strength at least 3 days.",sleep:"Age-appropriate sleep; most adults 7+ h/night.",produce:"WHO >=400 g fruit and vegetables/day; GodHealth goal 300 g each when suitable.",fibre:"WHO >=25 g/day (increase gradually).",salt:"WHO <5 g salt/day (2 g sodium).",saturated:"WHO <10% energy saturated fat, <1% trans fat.",sugar:"WHO <10% energy free sugars, preferably <5%; whole-fruit sugar is not free sugar.",fasting:"Optional, no automatic prolonged fasting or OMAD."};
 const menu={status:"held",reason:"Coach must review actual allergy status, health suitability, food exclusions and confirm ingredients.",days:[],shopping:[],notes:["Nutrient amounts are estimated from USDA SR Legacy reference entries per 100 g edible portion, not branded food labels.","Micronutrient adequacy, iodine, vitamin D, B12, calcium, iron, omega-3 and cross-contact are NOT validated by this limited catalogue; dietitian review required before sharing.","No added salt or free sugar included; check actual cooking and packaging.","Amounts refer to cooked weights except oats (dry), fruit and nuts (raw), oil and tofu (as sold)."]};
 const styles={ "mixed diet (meat, fish and plant foods)":"mixed",pescatarian:"fish",vegetarian:"vegetarian",vegan:"vegan","dairy-free":"dairyfree"};
 const style=styles[norm(val("MP01"))],mealAnswer=norm(val("MP02")),mealCount=mealAnswer==="2"?2:mealAnswer==="3"?3:mealAnswer==="4 or more / smaller meals"?4:null;
 if(!style)dataGaps.push("Preferred eating style not confirmed.");
 if(!mealCount)dataGaps.push("Meal frequency needs coach confirmation; no default OMAD.");
 const allow=new Set(Array.isArray(options?.approvedFoods)?options.approvedFoods:[]);
 const allowedTag=f=>style==="mixed"||style==="fish"&&f.tag!=="meat"||style==="vegetarian"&&!["meat","fish"].includes(f.tag)||style==="vegan"&&!["meat","fish","egg","milk"].includes(f.tag)||style==="dairyfree"&&f.tag!=="milk";
 const likes=["MP05","MP06","MP07","MP08","MP09"].flatMap(k=>Array.isArray(val(k))?val(k):[]);
 const aliases={"Salmon":"Fish","Cod":"Fish","Tuna":"Fish","Trout":"Fish","Sardines":"Fish","Mackerel":"Fish","Tilapia":"Fish","Greek yogurt":"Greek yogurt / cottage cheese","Cottage cheese":"Greek yogurt / cottage cheese","Lentils":"Beans / lentils","Chickpeas":"Beans / lentils","Tofu":"Tofu / tempeh","Tempeh":"Tofu / tempeh","Sweet potatoes":"Potatoes / sweet potatoes","Potatoes":"Potatoes / sweet potatoes","Almonds":"Nuts","Broccoli":"Broccoli / cauliflower","Cauliflower":"Broccoli / cauliflower","Apples":"Apples / pears","Pears":"Apples / pears","Barley":"Other (describe below)"};
 const weightedLikes=new Set([...likes,...likes.map(x=>aliases[x]).filter(Boolean)]);
 const foodPreference=f=>Number(likes.some(x=>x.length>2&&norm(f.name).includes(norm(x))))*2+Number(weightedLikes.has(f.pref));
 const allowed=foods.filter(f=>allow.has(f.id)&&allowedTag(f));
 const totals=items=>{const r={kcal:0,p:0,c:0,f:0,fibre:0,sat:0,sodium:0,produce:0,fruit:0,veg:0};for(const x of items){for(const k of ["kcal","p","c","f","fibre","sat","sodium"])r[k]+=x.food[k]*x.g/100;if(x.food.group==="fruit"||x.food.group==="veg"){r.produce+=x.g;r[x.food.group]+=x.g;}}return r;};
 const penalty=t=>{const E=energy.target;return ((t.kcal-E)/E*100)**2+(Math.max(0,energy.proteinLow+2-t.p)*3)**2+(Math.max(0,t.p-energy.proteinHigh-12)*.35)**2+(Math.max(0,27-t.fibre)*4)**2+(Math.max(0,t.fibre-45)*.55)**2+(Math.max(0,420-t.produce)*.3)**2+(Math.max(0,200-t.fruit)*.05)**2+(Math.max(0,200-t.veg)*.05)**2+(Math.max(0,t.sat*9/t.kcal*100-9)*5)**2+(Math.max(0,t.f*9/t.kcal*100-28)*5)**2+(Math.max(0,22-t.f*9/t.kcal*100)*5)**2+(Math.max(0,t.sodium-1900)/30)**2;};
 const pick=(group,n,filter=()=>true)=>{const xs=allowed.filter(f=>f.group===group&&filter(f)).sort((a,b)=>foodPreference(b)-foodPreference(a)||a.id.localeCompare(b.id));return xs.length?xs[(n%xs.length+xs.length)%xs.length]:null;};
 if(hard.length)menu.reason="Your nutrition roadmap is available. Personal calorie targets, fasting, portions and a calculated menu need appropriate clinical review before use.";
 else if(allergy!=="none known")menu.reason="Allergies, intolerances or medical restrictions present/unknown. No automatic menu; qualified individualized review required.";
 else if(!style||!mealCount)menu.reason="Diet style and 2–4 meal preference must be documented. OMAD is not automatically generated.";
 else if(options?.foodReviewConfirmed!==true)menu.reason="Select and explicitly confirm tolerated foods after checking preferences, medical history and all allergy / cross-contact details.";
 else if(!str("GH4_MEDICAL"))menu.reason="Medical conditions, medication and supplement details must be recorded (write 'none' if none).";
 else if(energy&&["protein","starch","fruit","veg","fat"].every(g=>allowed.some(f=>f.group===g))){
  for(let day=0;day<7;day++){
   let bestDay=null,bestCost=Infinity;
   for(let attempt=0;attempt<24;attempt++){
   const items=[];function addFood(food,meal,g){if(food)items.push({food,meal,g:clip(g,food.min,food.max)});}
   for(let meal=0;meal<mealCount;meal++){
    const breakfast=meal===0&&mealCount>=3;
    const protein=pick("protein",day+meal+attempt*(meal+1),f=>attempt%4===0?f.p>=12&&(breakfast?["egg","milk","soy","plant"].includes(f.tag):true):breakfast?["egg","milk","soy","plant"].includes(f.tag):attempt%3===0?f.p>=12:true)||pick("protein",day+meal+attempt);
    const starch=pick("starch",day+meal+Math.floor(attempt/3),f=>breakfast?f.id==="oats":f.id!=="oats")||pick("starch",day+meal);
    addFood(protein,meal,breakfast?150:140);addFood(starch,meal,starch?.id==="oats"?60:170);
    if(!breakfast)addFood(pick("veg",day+meal),meal,150);
    if(breakfast||mealCount===2||meal===mealCount-1)addFood(pick("fruit",day+meal),meal,150);
    addFood(pick("fat",day+meal,f=>breakfast?f.id!=="olive":f.id==="olive")||pick("fat",day+meal),meal,breakfast?15:10);
   }
   let running=totals(items);function shifted(t,x,delta){const q={...t};for(const k of ["kcal","p","c","f","fibre","sat","sodium"])q[k]+=x.food[k]*delta/100;if(x.food.group==="veg"||x.food.group==="fruit"){q.produce+=delta;q[x.food.group]+=delta;}return q;}
   for(let iter=0;iter<300;iter++){let best=penalty(running),change=null;for(let j=0;j<items.length;j++){const x=items[j];for(const delta of [-10,-5,5,10]){const next=x.g+delta;if(next<x.food.min||next>x.food.max)continue;const candidate=shifted(running,x,delta),p=penalty(candidate);if(p<best-1e-8){best=p;change=[j,next,candidate];}}}if(!change)break;items[change[0]].g=change[1];running=change[2];}
   const t=totals(items);
   const pass=t.kcal>=energy.low&&t.kcal<=energy.high&&t.p>=energy.proteinLow&&t.p<=energy.proteinHigh+15&&t.fibre>=25&&t.fibre<=55&&t.produce>=400&&t.sat*9/t.kcal<.1&&t.sodium<2000&&t.f*9/t.kcal>=.2&&t.f*9/t.kcal<=.30;
   const meals=Array.from({length:mealCount},(_,m)=>{const entries=items.filter(x=>x.meal===m),ts=totals(entries);return {name:"Meal "+(m+1)+" — "+entries[0].food.name+" with "+entries[1].food.name,ingredients:entries.map(x=>({food:x.food.name,grams:x.g,fdc:x.food.fdc,id:x.food.id})),kcal:rnd(ts.kcal),protein:rnd(ts.p,1),carbs:rnd(ts.c,1),fat:rnd(ts.f,1),prep:"Cook or reheat cooked components safely; weigh edible portions in the listed state. Serve fruit separately if desired. Use only confirmed tolerated seasonings."};});
   const candidate={day:day+1,meals,totals:Object.fromEntries(Object.entries(t).map(([k,v])=>[k,rnd(v,1)])),passed:pass};
   if(pass){const repeated=menu.days.some(d=>JSON.stringify(d.meals.map(m=>m.ingredients.map(x=>x.id)))===JSON.stringify(meals.map(m=>m.ingredients.map(x=>x.id))));const cost=penalty(t)+(repeated?30:0);if(cost<bestCost){bestCost=cost;bestDay=candidate;}if(!repeated&&cost<3)break;}
   }
   if(bestDay)menu.days.push(bestDay);else{menu.days=[];break;}
  }
  if(menu.days.length===7&&menu.days.every(d=>d.passed)){
   menu.status="draft_passed_macro_checks";menu.reason="Seven-day draft meets configured calorie, minimum protein, fibre, produce, saturated fat, sodium and total fat checks; not clinically approved.";
   const shopping=new Map();for(const d of menu.days)for(const m of d.meals)for(const x of m.ingredients){const p=shopping.get(x.id)||{food:x.food,grams:0,fdc:x.fdc};p.grams+=x.grams;shopping.set(x.id,p);}menu.shopping=[...shopping.values()];
  }else{menu.status="held";menu.reason="Approved foods/portion limits could not meet every daily macro and health-standard constraint. No automatic menu is released; expand the safe catalogue or ask a dietitian.";menu.days=[];}
 }else if(energy)menu.reason="Choose approved options in all five food groups: protein, starch, fruit, vegetables and fats.";
 const nutritionRoadmap={preference:short(str("MP01"))||"Confirm eating style",timing:short(str("MP03")||str("NU2"))||"Agree on regular eating times",cooking:kitchen,barriers:barrier,clientSolution:help||"Discuss what makes meals easier.",preferredFoods:[...likes,...otherFoods].filter(x=>!["Other (describe below)","No preference"].includes(x)),restrictions:short([str("MP04"),str("MP04A"),str("MP10")].filter(Boolean).join(" | "),300),steps:hard.length?["Review medical and dietary restrictions with a qualified professional.","Bring preferred foods, allergies, usual meals and medication details to that review.","Agree on suitable meals, portion guidance, timing and nutrient needs before changing the current diet.","Plan shopping and prep for the agreed foods; review tolerability and follow-up."]:["Choose regular eating times that fit your day.","Choose suitable whole foods from the reviewed preference list and a practical backup meal.","Review the calculated menu, portions, labels, allergies and nutrient adequacy.","Use the grocery list, prepare meals and review adherence, energy and recovery before changing portions."],note:"Food preferences are not a prescription. New ingredients require confirmation and verified nutrient data. Use the Biblical whole-food tradition as a faith-based preference, with scientific nutrient needs and clinical advice taking precedence."};
 const movementAvailable=num("TR4"),equipment=norm(val("TR6")),duration=str("TR5"),injury=norm(val("TR9")).replace(/[.!]+$/,"").trim();
 const trainingHold=hard.length||(!["","none","no","none known","n/a"].includes(injury));
 const exerciseExamples=equipment.includes("gym")||equipment.includes("dumbbell")||equipment.includes("barbell")||equipment.includes("machines")?["Squat or leg press","Hip hinge","Row","Chest press","Calf raise","Supported carry / core"]:equipment.includes("bands")?["Sit-to-stand","Hip hinge","Band row","Band press","Calf raise","Supported balance"]:["Sit-to-stand","Hip hinge","Wall push-up","Supported row if equipment available","Calf raise","Supported balance"];
 const trainingPlan={status:trainingHold?"held_for_review":"draft_for_coach",reason:trainingHold?"Safety or movement limitation requires individual review.":"Select pain-free exercises and coach-check technique before starting.",sessions:trainingHold?null:(movementAvailable===null?null:Math.min(3,Math.max(0,Math.floor(movementAvailable)))),availableDays:movementAvailable,duration:duration||"confirm with coach",exercises:trainingHold?[]:exerciseExamples,progression:trainingHold?"Do not progress until restrictions are reviewed.":"Start with manageable loads and 1–2 sets of 8–12 controlled repetitions, leaving 2–3 repetitions in reserve; build toward 2–3 sets as tolerated. Progress one variable only after repeatable technique, adequate recovery and no worsening symptoms. Do not prescribe impact for bone health before checking fracture/joint risk.",aerobic:trainingHold?"Await individualized clearance.":"WHO target is 150–300 moderate-equivalent minutes per week from the start as the goal, not an instant requirement. Schedule safe brisk walking or another chosen mode across the week; add gradually from baseline.",fallback:"Use shorter safe sessions only temporarily, not as the health standard."};
 const p=options?.progress||{}, numeric=v=>v!==null&&v!==""&&v!==undefined&&Number.isFinite(Number(v))?Number(v):null;
 const prev=numeric(p.previousAvgKg),recent=numeric(p.recentAvgKg),adherence=numeric(p.adherence),sleepNow=numeric(p.sleepHours),days=numeric(p.days),weighins=numeric(p.weighins),recovery=norm(p.recovery);
 let adaptation="No automatic adjustment: collect at least 14 days of reliable data, at least 8 morning weights if weight is a relevant goal, adherence, sleep and recovery.";
 if(hard.length)adaptation="Medical safety hold: no automatic change to calories, training or fasting.";
 else if(days>=14&&weighins>=8&&prev>0&&recent>0&&adherence!==null&&adherence>=0&&adherence<=100&&sleepNow>0&&sleepNow<=24&&["good","poor"].includes(recovery)){
  const delta=rnd((recent-prev)/prev*100,2);
  if(adherence<80||sleepNow<7||recovery==="poor")adaptation="Hold calorie/training escalation. Review the adherence, sleep or recovery barrier before changing targets.";
  else if(Math.abs(delta)>1)adaptation="Large week-to-week weight change ("+delta+"%): check measurement quality, hydration, symptoms and adequacy; coach review required, not an automatic adjustment.";
  else if(energy?.goal==="fat loss"&&delta>=-.1)adaptation="Trend is not moving toward fat loss despite reported consistency. Review tracking quality, cycle/fluid variation, actual portions and activity; coach may consider a small adjustment after verification.";
  else adaptation="Trend change "+delta+"%: review against the client's goal and performance. Maintain the plan if progress, energy and recovery are acceptable.";
 }
 return {version:"GodHealth Transformation Engine V4.1",status:"coach_review_draft",reviewMode,safetyNote,nutritionRoadmap,clientName:detail?.client?.name||"GodHealth client",runId:run.id||null,goal:str("GL1")||"Not recorded",why:str("GL4")||"Clarify with client",context:{typicalDay:str("GH1_DAY"),foodRecall:str("GH2_FOOD"),energyPattern:str("GH7_ENERGY"),digestion:str("GH8_DIGESTION"),labAvailability:str("GH9_LABS"),schedule:str("PR9"),barrier:str("EN7"),budget:str("NU13"),cooking:str("MP11"),equipment:str("TR6"),trainingDays:num("TR4"),trainingTime:str("TR5"),eatingTimes:str("MP03"),diet:str("MP01"),household:str("EN1"),travel:str("MP13"),favoriteFoods:[...likes,...otherFoods].join(", "),eatingChallenges:[...foodBarriers,foodOther].filter(Boolean).join(", "),eatingSupport:foodHelp,dislikes:str("MP10"),allergy:str("MP04"),medical:str("GH4_MEDICAL"),mealCount:mealCount??null},flags:hard,dataGaps,energy,priorities:priorities.map(({points,...x})=>x),habits,standards:standard,weeks,menu,adaptation,trainingPlan,training:trainingHold?"Held pending qualified review.":"GodHealth standard: 150–300 moderate-equivalent min/week, 2–3 strength days for major muscle groups, progressive bone-loading and balance as appropriate. Coach sets exercise selection, technique and individualized progression around stated equipment, time, pain and recovery.",sources:["Mifflin-St Jeor energy equation: https://pubmed.ncbi.nlm.nih.gov/2305711/","Morton et al. resistance training and protein meta-analysis: https://pubmed.ncbi.nlm.nih.gov/28698222/","WHO Physical Activity: https://www.who.int/europe/news-room/fact-sheets/item/physical-activity","WHO Healthy Diet: https://www.who.int/news-room/fact-sheets/detail/healthy-diet","CDC Sleep: https://www.cdc.gov/sleep/about/","CDC Healthy Weight: https://www.cdc.gov/healthy-weight-growth/losing-weight/","Habit formation review: https://pubmed.ncbi.nlm.nih.gov/39685110/","Time-restricted eating RCT: https://pubmed.ncbi.nlm.nih.gov/35443107/","USDA FoodData Central SR Legacy: https://fdc.nal.usda.gov/ (individual FDC IDs shown; values checked against Batchbase USDA mirror)"],scripture:["Morning with God — Matthew 6:33","Hydrate Your Temple — 1 Corinthians 10:31","Intermittent Fasting — Matthew 6:16–18 (optional, suitable only)","Eat God-Created Food — Genesis 1:29; Genesis 9:3","Move Your Body — 1 Corinthians 6:19–20","Protect Your Bedtime — Psalm 4:8","Renew Your Mind — Romans 12:2"]};
}

export function buildGHPlan(detail,options,foods){
 const supplement=options?.coachSupplement||{},original=detail?.intake?.intake,originalAnswers=detail?.intake?.safety_answers||{},originalConsent=detail?.intake?.consent||{};
 const existingSafety=detail?.run?.safety_flags||{},changes=[];
 if(original&&typeof original==="object"&&!Array.isArray(original)){
  const next={...original},answers={...originalAnswers},consent={...originalConsent};
  const empty=x=>x===null||x===undefined||String(x).trim()==="";
  const explicitNo=x=>["no","false"].includes(String(x??"").trim().toLowerCase());
  const knownMedicalNone=x=>["none","no","none known","not applicable","n/a","no medical conditions","no conditions","no medications","no medical conditions or medications"].includes(String(x??"").trim().toLowerCase().replace(/[.!]+$/,""));
  const knownGateValues=Array.from({length:6},(_,k)=>originalAnswers["G"+(k+1)]);
  const canConfirm=knownGateValues.every(v=>empty(v)||explicitNo(v))&&detail?.run?.status!=="safety_paused"&&!existingSafety.has_flags&&!existingSafety.stop_normal_recommendation_flow&&!existingSafety.requires_urgent_support&&!existingSafety.medical_review_required&&(empty(next.GH4_MEDICAL)||knownMedicalNone(next.GH4_MEDICAL));
  if(supplement.confirmedNoRestrictions===true&&canConfirm&&(consent.explicit_safety_v4!==true||knownGateValues.some(empty)||empty(next.GH4_MEDICAL))){
    for(let k=1;k<=6;k++)answers["G"+k]="no";
    consent.explicit_safety_v4=true;
    if(empty(next.GH4_MEDICAL))next.GH4_MEDICAL="none";
    changes.push("Coach confirmed all six safety answers as negative and no relevant medical conditions, medication or restrictions; older missing fields completed for this draft only.");
  }
  const styles=["Mixed diet (meat, fish and plant foods)","Pescatarian","Vegetarian","Vegan","Dairy-free"];
  if((empty(next.MP01)||next.MP01==="Other / no preference")&&styles.includes(supplement.diet)){next.MP01=supplement.diet;changes.push("Client-confirmed eating style: "+next.MP01);}
  if((empty(next.MP02)||next.MP02==="Flexible / not sure")&&["2","3","4 or more / smaller meals"].includes(supplement.meals)){next.MP02=supplement.meals;changes.push("Client-confirmed meal frequency: "+next.MP02);}
  if(empty(next.MP04)&&supplement.confirmedNoAllergies===true){next.MP04="None known";changes.push("Coach confirmed client reports no known food allergies, intolerances or medical food exclusions.");}
  detail={...detail,intake:{...detail.intake,intake:next,safety_answers:answers,consent}};
 }
 const p=buildFoundationPlan(detail,options,foods);
 p.coachSupplement=changes;
 const i=detail?.intake?.intake||detail?.engine_run?.input_snapshot?.intake||{};
 const g=detail?.intake?.safety_answers||{};
 const n=k=>{const x=i[k];return x!==null&&x!==undefined&&String(x).trim()!==""&&Number.isFinite(Number(x))?Number(x):null;};
 const t=(k,max=160)=>String(i[k]??"").replace(/\s+/g," ").trim().slice(0,max);
 const arr=k=>Array.isArray(i[k])?i[k].map(x=>String(x).slice(0,100)):[];
 const norm=v=>String(v??"").trim().toLowerCase(), yes=k=>["yes","true"].includes(norm(g[k]));
 const restricted=p.flags.length>0, urgent=p.reviewMode==="urgent_review", eatingRisk=yes("G4"), sleepRisk=["yes","not sure"].includes(norm(i.SL5));
 const sleep=n("SL1"),strength=n("TR1"),moderate=n("GH5_MODERATE"),vigorous=n("GH6_VIGOROUS"),active=moderate!==null&&vigorous!==null&&moderate>=0&&vigorous>=0&&moderate+vigorous<=10080?moderate+2*vigorous:null;
 const goal=t("GL1")||"Build sustainable health habits";
 const schedule=t("EN5")||t("GH1_DAY")||t("PR9")||"choose a reliable slot in your day";
 const obstacle=arr("MP14A").filter(x=>x!=="No difficulty"&&!x.startsWith("Other")).concat(t("MP14A_OTHER")||[]).filter(Boolean);
 const barrier=obstacle.join(", ")||t("EN7")||"busy days";
 const support=t("MP14")||"prepare before the busiest part of the day";
 const kitchen=t("MP11")||t("NU12")||"use one practical preparation session";
 const mealTimes=t("MP03")||t("NU2")||"use regular times that fit your current routine";
 const wake=t("SL2")||"choose a consistent wake time";
 const preferredMove=arr("TR7").join(", ")||t("TR7")||"brisk walking or another activity you enjoy";
 const faith=t("SS2")||"prayer and Scripture";
 const nutritionAllowed=!restricted&&norm(i.MP04)==="none known"&&["mixed diet (meat, fish and plant foods)","pescatarian","vegetarian","vegan","dairy-free"].includes(norm(i.MP01));
 const trainingAllowed=!restricted&&p.trainingPlan.status==="draft_for_coach"&&Number(p.trainingPlan.sessions)>0;
 const numbersAllowed=!!p.energy&&!restricted&&!eatingRisk;
 const priority=p.habits[0]?.habit||"Renew Your Mind",second=p.habits[1]?.habit||"Protect Your Bedtime";
 const goalStrategies={
 "fat loss":numbersAllowed?"Use the estimated starting energy range, regular protein-containing meals and progressive movement. Evaluate a sustainable trend over several weeks, not a daily scale reading.":"Build a consistent meal and recovery routine before considering any individualized body-weight target.",
 "weight maintenance/recomposition":numbersAllowed?"Maintain a stable, nourishing eating routine and improve strength and physical capacity; review body composition or performance trends over time.":"Build a stable routine and focus on functional outcomes without a new calorie target.",
 "strength/muscle gain":trainingAllowed?"Prioritize repeatable full-body strength sessions, adequate energy, protein-containing meals and recovery. Track exercise loads and repetitions rather than chasing rapid weight changes.":"Organize the existing activity routine, recovery and meal access. Set suitable performance measures once movement limits are established.",
 "fitness/work capacity":trainingAllowed?"Increase comfortable aerobic work from your baseline and add strength for major muscle groups. Track weekly minutes and how daily tasks feel.":"Maintain your existing suitable activity and track how daily routines fit your schedule.",
 "energy":"Protect sleep opportunity, meal regularity and a manageable routine; compare morning and afternoon energy across weeks rather than making unsupported claims about the cause of fatigue.",
 "sleep/recovery":"Build a repeatable wake and wind-down rhythm, record sleep opportunity and morning restedness, and address persistent sleep or breathing symptoms appropriately.",
 "nutrition consistency":"Plan meals and grocery preparation around your actual work and family constraints. Use repeatable tolerated choices and a realistic fallback.",
 "discipline/habits":"Keep a stable cue, visible checklist and weekly review; practice restarting rather than using guilt or compensation.",
 "mental/emotional resilience":"Use a supportive if–then routine for recurring stress, recovery time and healthy social support. Coaching is not treatment for a mental-health condition.",
 "spiritual alignment":"Build a voluntary prayer and Scripture rhythm linked to daily stewardship; reflect on how the seven foundations support your values and calling."
 };
 p.goalStrategy=goalStrategies[norm(goal)]||"Build the seven foundations in priority order, review practical barriers each week and choose sustainable measures for the client’s stated goal.";
 const sleepTarget=sleep===null?"Record your usual sleep opportunity for seven days":sleep<7?"Protect an additional 15–30 minutes of sleep opportunity if feasible; build toward 7–9 hours":"Keep your current adequate sleep opportunity consistent";
 const foodTarget=nutritionAllowed?"Work toward at least 400 g of vegetables and fruit and 25 g fibre per day; increase gradually":"Use your current tolerated meals and existing dietary instructions; focus on planning and regular access to food";
 const activityTarget=trainingAllowed?"Work toward 150–300 moderate-equivalent minutes and at least 2 strength days per week":"Keep activity within your current safe or previously agreed limits; do not increase intensity or load";
 const trigger=obstacle.includes("Skipping meals")?"Put a meal break in your calendar and have your usual tolerated meal ready.":obstacle.includes("Stress")||obstacle.includes("Emotional eating")?"Name the trigger, take a short pause and use a supportive coping strategy; return to your usual eating routine without compensation.":obstacle.includes("Late evenings")||obstacle.includes("Snacking")?"Plan your usual evening meal and make your intended choices easy to access before the evening becomes busy.":obstacle.includes("Travel")||obstacle.includes("Eating out")||obstacle.includes("Social events")?"Check meal options before leaving home and bring a familiar tolerated backup if needed.":"Decide in advance what your next usual meal and backup will be.";
 
 const habitContent={
 "Morning with God":{action:"Attach a short period of "+faith+" to the start of your day. Choose a passage or prayer intention for the week; keep the practice voluntary and meaningful.",cue:"Before opening your phone, or after your usual morning routine.",fallback:"Read one verse or take a moment for prayer when time is limited.",measure:"Record whether your chosen rhythm happened, without judging faith by a score.",verse:"Matthew 6:33"},
 "Protect Your Bedtime":{action:"Set a realistic wind-down and wake-time routine. "+sleepTarget+". Prepare tomorrow's essentials before bedtime; keep the sleeping area dark, quiet and comfortable.",cue:"Set an evening reminder based on your reported schedule: "+wake+".",fallback:"Return to the normal bedtime routine at the next opportunity.",measure:"Record sleep opportunity and morning restedness; compare weekly averages.",verse:"Psalm 4:8"},
 "Eat God-Created Food":{action:foodTarget+". "+trigger+" Plan groceries around "+kitchen+".",cue:"Before shopping and before the busiest meal of the day.",fallback:"Use a familiar tolerated meal from your existing routine instead of skipping or compensating.",measure:nutritionAllowed?"Track planned meals completed, produce and food variety.":"Track access to meals and preparation; avoid calorie or weight tracking if unsuitable.",verse:"Genesis 1:29; Genesis 9:3"},
 "Move Your Body":{action:activityTarget+". Reserve the time in your calendar around "+schedule+".",cue:"At a planned time that fits work and family.",fallback:trainingAllowed?"Use a shorter, comfortable session if time is limited, then return to your schedule.":"Use the time to prepare or organize your existing activity routine; do not add exercise independently.",measure:trainingAllowed?"Track weekly aerobic minutes, strength sessions and recovery.":"Track the practicality of your existing routine and any symptoms; no progression target.",verse:"1 Corinthians 6:19–20"},
 "Hydrate Your Temple":{action:restricted?"Keep your usual fluids accessible and follow existing fluid instructions; avoid changing volume or forcing water.":"Keep a drink available at meals and breaks. Drink regularly, adjust to heat and activity, and avoid forcing a fixed volume.",cue:"With meals and regular work breaks.",fallback:"Refill your usual drink when you next take a break.",measure:"Track whether the routine fits your day; no compulsory litre target.",verse:"1 Corinthians 10:31"},
 "Intermittent Fasting":{action:restricted||sleepRisk||norm(i.FA1)!=="yes"?"Maintain regular nourishing meals; no fasting requirement or escalation.":"If you prefer, align meals with a consistent daily eating rhythm; do not extend fasting automatically or sacrifice adequate nourishment.",cue:"At the meal times that fit your day: "+mealTimes+".",fallback:"Return to regular meals; never compensate for a missed fast.",measure:"Record meal regularity, energy and comfort, not fasting duration as a success score.",verse:"Matthew 6:16–18"},
 "Renew Your Mind":{action:"Write an if–then plan for "+barrier+". Your preferred support: "+support+". Practice restarting at the next opportunity rather than using guilt or all-or-nothing thinking.",cue:"When you notice your recurring barrier.",fallback:"Choose the next manageable action; ask a supportive person for help when needed.",measure:"Record the trigger, response and whether it made the next step easier.",verse:"Romans 12:2"}
 };
 p.habits=p.habits.map(h=>({...h,...habitContent[h.habit]}));
 p.priorities=p.habits.map(h=>({...h}));
 p.version="GodHealth Transformation Engine V4.2";
 const snapshot=detail?.run?.score_snapshot||{};
 const validScore=x=>x!==null&&x!==undefined&&x!==""&&Number.isFinite(Number(x))&&Number(x)>=0&&Number(x)<=100?Math.round(Number(x)):null;
 p.capacityScores=["BODY","SOUL","SPIRIT"].map(key=>({label:key.charAt(0)+key.slice(1).toLowerCase(),value:validScore(snapshot.pillar_scores?.[key]?.display)})).filter(x=>x.value!==null);
 p.safetyNote=urgent?"An urgent health concern was reported. Seek appropriate urgent local support now if symptoms or immediate danger are present. This document is a coaching concept for use after that concern is assessed.":restricted?"Some medical or safety information needs clarification. Continue existing care instructions. The roadmap focuses on practical habits and does not prescribe new calorie restriction, fasting, fluid targets or exercise progression. Your coach will confirm the appropriate scope.":sleepRisk?"Sleep breathing symptoms were reported. Discuss possible sleep assessment; do not train through unusual sleepiness or concerning symptoms.":"Your plan is based on your answers, not a medical diagnosis. Adjust to your energy and recovery.";
 p.dataGaps=p.dataGaps.filter(x=>!x.includes("qualified review")&&!x.includes("automated menu held"));
 p.baseline=[
 {label:"Main goal",value:goal,target:t("GL3")||"Build a sustainable routine and review progress monthly"},
 {label:"Sleep",value:sleep===null?"Not recorded":sleep+" hours/night",target:sleepTarget},
 {label:"Produce",value:t("NU3")||"Not recorded",target:foodTarget},
 {label:"Movement",value:active===null?"Intensity-specific minutes not recorded":active+" moderate-equivalent min/week",target:activityTarget},
 {label:"Strength",value:strength===null?"Not recorded":strength+" days/week",target:trainingAllowed?"2–3 suitable sessions/week":"Maintain only the existing safe routine"},
 {label:"Eating challenge",value:barrier,target:trigger}
 ];
 if(numbersAllowed&&n("PR4")!==null)p.baseline.push({label:"Starting body weight",value:n("PR4")+" kg",target:p.energy.goal==="fat loss"&&n("GL5")!==null?n("GL5")+" kg as a personal goal, not a deadline":"Follow suitable weight or performance trends"});
 p.dailyRoutine=[
 {time:"After waking",action:"Start with your chosen prayer or Scripture rhythm. Open the curtains or go into daylight when practical. "+(restricted?"Follow existing morning care instructions.":"Drink according to thirst and your routine.")},
 {time:"First meal",action:"Use "+mealTimes+". Prepare your usual tolerated foods and avoid rushing or skipping when possible."},
 {time:"Work / daytime",action:"Use your planned break and schedule: "+schedule+". "+trigger},
 {time:"Movement window",action:trainingAllowed?"Complete the day's planned aerobic or strength session at comfortable effort; use the training table.":"Keep your existing activity routine within established limits; reserve time for practical preparation instead of adding exertion."},
 {time:"Evening",action:"Prepare tomorrow's food and essentials, then begin your wind-down. "+sleepTarget+"."},
 {time:"Before sleep",action:"Reflect on the day, mark completed habits and choose tomorrow's first step. No guilt or compensation for missed habits."}
 ];
 const available=Math.max(0,Math.min(3,Number(p.trainingPlan.sessions)||0));
 const duration=Number((t("TR5").match(/\d+/)||[])[0])||30;
 const eq=norm(i.TR6),gym=/full gym|machines|barbell/.test(eq),db=eq.includes("dumbbell"),band=eq.includes("bands");
 const trainRows=gym?[["A","Leg press","Chest press","Seated row","Romanian deadlift","Calf raise"],["B","Goblet squat or leg press","Lat pulldown","Machine chest press","Hip thrust","Supported carry"]]:db?[["A","Goblet squat","Dumbbell floor press","One-arm dumbbell row","Dumbbell Romanian deadlift","Calf raise"],["B","Supported split squat","Dumbbell press","One-arm row","Glute bridge","Farmer carry"]]:band?[["A","Sit-to-stand","Band chest press","Band row","Hip hinge","Calf raise"],["B","Supported squat","Band press","Band pull-apart","Glute bridge","Supported balance"]]:[["A","Sit-to-stand","Wall push-up","Prone W raise","Glute bridge","Calf raise"],["B","Supported squat","Incline push-up","Prone reverse fly","Hip hinge","Supported balance"]];
 if(trainingAllowed){
  const count=duration<=20?4:5;
  p.trainingPlan.workouts=trainRows.map(([name,...ex])=>({name:"Full body "+name,exercises:ex.slice(0,count).map(x=>({name:x,sets:strength>=2?2:1,reps:/carry|balance/.test(x.toLowerCase())?"20–30 seconds":"8–12 controlled reps",rest:"60–90 sec"})),note:"Start with a comfortable warm-up. Leave 2–3 repetitions in reserve; use a stable, pain-free range. Never train through concerning symptoms."}));
  p.trainingPlan.calendar=available===1?["Monday: A (or your chosen available day)","Aim to create a second suitable session as your schedule allows."]:available===2?["Monday: A","Thursday: B"]:["Monday: A","Wednesday: B","Friday: A; alternate B/A/B next week"];
  p.trainingPlan.calendar.push("Example days only: move sessions to your available days, leaving recovery between full-body sessions.");
  p.trainingPlan.progression="Weeks 1–4: learn technique and repeat a manageable workload. Weeks 5–12: progress to 2 sets as tolerated, then add a little load only when the top repetition range is repeatable with good form. Weeks 13–26: maintain or progress one variable at a time; reduce load when recovery declines.";
 }else{
  p.trainingPlan.workouts=[];p.trainingPlan.calendar=["Use the time you already have available: "+schedule+".","Keep any previously agreed activity routine unchanged; plan equipment, calendar and recovery logistics."];
  p.trainingPlan.reason="Movement implementation stays within existing suitable limits.";
 }
 const startMinutes=active===null?null:Math.max(0,Math.round(active));
 
 const stages=["RESTORE","NOURISH","REBUILD","RENEW","OPTIMIZE","SUSTAIN"];
 const titles=["Build the foundation","Make meals consistent","Build movement capacity","Strengthen resilience","Refine the routine","Make it sustainable"];
 const bounds=[4,8,13,17,21,26];
 p.months=stages.map((phase,m)=>{const end=bounds[m],start=m?bounds[m-1]+1:1;let aerobic=null;if(trainingAllowed&&startMinutes!==null){aerobic=startMinutes>=150?startMinutes:Math.min(150,startMinutes+10*end);}
  return {phase,title:titles[m],weeks:start+"–"+end,focus:m===0?priority:m===1?"Eat God-Created Food":m===2?"Move Your Body":m===3?"Renew Your Mind":m===4?second:"All seven foundations",outcome:[sleepTarget,foodTarget,activityTarget,"Use a repeatable response to "+barrier,"Improve consistency without escalating multiple changes","Keep a weekly routine and next-90-day plan"][m],aerobic:aerobic===null?null:aerobic+" min/week illustrative milestone, not a mandatory increase"};
 });
 const times=["Morning","Midday","Evening"], mealCount=p.context.mealCount||3;
 const favorites=p.nutritionRoadmap.preferredFoods||[];
 const diet=norm(i.MP01),plantProtein=/beans|lentils|chickpeas|tofu|tempeh|edamame/,animalProtein=/chicken|turkey|beef|lamb|goat|venison/,fishProtein=/fish|salmon|cod|tuna|trout|sardines|mackerel|tilapia/,milkProtein=/yogurt|cottage cheese|milk|kefir|cheese/;const protein=arr("MP05").filter(x=>!["Other (describe below)","No preference"].includes(x)).filter(x=>diet==="vegan"?plantProtein.test(norm(x)):diet==="vegetarian"?!animalProtein.test(norm(x))&&!fishProtein.test(norm(x)):diet==="pescatarian"?!animalProtein.test(norm(x)):diet==="dairy-free"?!milkProtein.test(norm(x)):true);
 const starch=arr("MP06").filter(x=>!["Other (describe below)","No preference"].includes(x));
 const veg=arr("MP08").filter(x=>!["Other (describe below)","No preference"].includes(x));
 const fruit=arr("MP09").filter(x=>!["Other (describe below)","No preference"].includes(x));
 const fats=arr("MP07").filter(x=>!["Other (describe below)","No preference"].includes(x));
 const approvedSet=new Set(Array.isArray(options?.approvedFoods)?options.approvedFoods:[]);
 const candidate=group=>foods.filter(f=>f.group===group&&approvedSet.has(f.id)&&(diet==="vegan"?!["meat","fish","egg","milk"].includes(f.tag):diet==="vegetarian"?!["meat","fish"].includes(f.tag):diet==="pescatarian"?f.tag!=="meat":diet==="dairy-free"?f.tag!=="milk":true)).map(f=>f.name);
 const pick=(a,k,group)=>{const list=a.length?a:candidate(group);return list.length?list[k%list.length]:"a familiar tolerated "+(group==="veg"?"vegetable":group==="starch"?"grain or starch":group==="fat"?"fat source":group)+" option";};
 p.nutritionRoadmap.steps=[ "Plan the coming day's meals around "+mealTimes+". "+trigger,"Set one shopping time and one preparation time within "+kitchen+". Start from foods already tolerated and available.","Use your preferred foods and the existing meal rhythm. Prepare a familiar backup for "+barrier+". "+support+".","Review meal completion, comfort and energy weekly. Keep the practical changes that work and change one variable at a time." ];
 p.nutritionRoadmap.framework=nutritionAllowed?Array.from({length:7},(_,d)=>({day:d+1,meals:Array.from({length:mealCount},(_,m)=>({label:mealCount===2?["First meal","Second meal"][m]:mealCount===4?["First meal","Second meal","Third meal","Fourth meal"][m]:times[m]||"Meal "+(m+1),idea:m===0?"Combine "+pick(protein,d,"protein")+" with "+pick(starch,d,"starch")+" and "+pick(fruit,d,"fruit")+".": "Combine "+pick(protein,d+m,"protein")+" with "+pick(veg,d+m,"veg")+", "+pick(starch,d+m,"starch")+" and "+pick(fats,d+m,"fat")+" if suitable."})),prep:d===0||d===3?"Prepare ingredients for the next two days using safe storage.":"Use the prepared ingredients or your familiar backup."})):Array.from({length:7},(_,d)=>({day:d+1,meals:Array.from({length:mealCount},(_,m)=>({label:"Meal "+(m+1),idea:["Write down your usual tolerated meal and prepare it before the day starts.","Repeat a familiar meal that fits your existing instructions; check what is available before shopping.","Arrange your usual meal ahead of the busy period; use the backup plan if needed.","Use a familiar meal and prepare supplies for tomorrow.","Plan how to access your usual meal away from home.","Organize your usual weekend meal without changing prescribed portions.","Choose the familiar meals that were most practical this week and plan next week."][d]})),prep:d===0||d===3?"Plan groceries and prepare only your existing suitable foods.":d===2?"Practice the backup plan for "+barrier+".":"Follow your existing meal routine; no new restriction or ingredient required."}));
 p.nutritionRoadmap.frameworkTitle=nutritionAllowed?"Seven-day meal ideas from your stated preferences (confirm tolerated ingredients; calculated menu follows if available)":"Seven-day practical meal organization (existing tolerated meals; no prescribed diet change)";
 p.nutritionRoadmap.note="The Biblical whole-food tradition guides food choices. Use actual tolerances, individual nutritional needs and existing dietary instructions. Preference-based ideas are not calculated menus.";
 p.nutritionRoadmap.shoppingGroups=[["Protein",protein],["Grains and starches",starch],["Vegetables",veg],["Fruit",fruit],["Fats",fats],["Other preferred foods",favorites.filter(x=>![...protein,...starch,...veg,...fruit,...fats].includes(x))]].filter(x=>x[1].length).map(([group,items])=>({group,items}));
 if(p.menu.days.length){p.menu.averageTotals=Object.fromEntries(["kcal","p","c","f","fibre","produce","sodium"].map(k=>[k,Math.round(p.menu.days.reduce((sum,d)=>sum+d.totals[k],0)/p.menu.days.length)]));for(const day of p.menu.days){for(const meal of day.meals){const has=id=>meal.ingredients.some(x=>x.id===id);const steps=[];if(has("oats"))steps.push("Cook the measured dry oats in water or prepare according to the package.");if(has("chicken"))steps.push("Use cooked chicken breast; if preparing from raw, cook to 165°F/74°C internally.");if(has("salmon"))steps.push("Use cooked salmon; if preparing from raw, cook to 145°F/63°C internally.");if(has("egg"))steps.push("Use a fully cooked hard-boiled egg.");if(has("tofu"))steps.push("Heat the measured tofu in a pan if desired.");if(has("lentil")||has("chickpea")||has("barley")||has("sweetpotato")||has("broccoli")||has("carrot"))steps.push("Use the listed cooked edible weights; reheat or serve the cooked components as appropriate.");if(has("yogurt"))steps.push("Serve the measured plain yogurt chilled.");if(has("apple")||has("grape"))steps.push("Wash the fruit and serve the listed edible portion.");if(has("almond"))steps.push("Serve the measured unsalted almonds.");if(has("olive"))steps.push("Use the measured olive oil for dressing or cooking.");meal.prep=steps.join(" ")+" Refrigerate perishable food promptly; use only tolerated seasonings.";}}}
 if(!p.menu.days.length)p.menu.reason=restricted?"The practical meal schedule and shopping organization are ready. Individual calorie and gram targets are not assigned from incomplete or restricted health information.":"The meal ideas and planning structure are ready. Select confirmed foods in the coach dashboard to calculate portions and nutrient totals.";
 p.weeks=p.weeks.map((w,j)=>{
 const m=j<4?0:j<8?1:j<13?2:j<17?3:j<21?4:5;
 const focus=j<4?priority:m===1?"Eat God-Created Food":m===2?"Move Your Body":m===3?"Renew Your Mind":m===4?second:w.focus;
 const h=habitContent[focus]||habitContent["Renew Your Mind"];
 const safeSteps=[
 ["Set the first habit cue: "+h.cue,"Prepare your environment tonight for tomorrow's routine.","Record your starting routine and choose the simplest action you can repeat."],
 ["Repeat the first habit at its planned cue each day.","Set a reminder and prepare essentials before the busy period.","Mark completion in a simple seven-day checklist."],
 ["Identify the situation that disrupts your habit: "+barrier+".","Use your practical fallback: "+h.fallback,"Ask a supportive person to help remove one obstacle."],
 ["Review which days your first habit happened.","Keep the successful cue and simplify the biggest obstacle.","Choose the next habit while keeping the first one in place."],
 ["Write your usual meal times: "+mealTimes+".","Put meal breaks into your calendar.","Prepare your existing tolerated meals before the busiest period."],
 ["Choose one shopping time around "+kitchen+".","Make a list of the foods you already use and tolerate.","Organize storage and a familiar backup meal."],
 ["Name your hardest eating moment: "+barrier+".",trigger,"Test your support idea: "+support+"."],
 ["Compare the planned meal routine with what happened.","Keep the meal preparation step that worked best.","Write next week's grocery and backup meal plan."],
 ["Reserve realistic calendar slots around "+schedule+".","Organize shoes, clothing, equipment or transport for the activity you already do.","Record how your existing activity routine fits your day without increasing it."],
 ["Prepare the next existing activity session the night before.","Keep your agreed technique and limits unchanged.","Record how you felt and whether the slot worked."],
 ["Identify the most convenient route or space for your existing activity.","Arrange practical support or access for the current routine.","Review time, comfort and recovery rather than adding intensity."],
 ["Protect rest time before and after the current routine.","Remove one unnecessary scheduling conflict.","Record unusual symptoms or persistent recovery difficulties for appropriate follow-up."],
 ["Review the first 12 weeks of habit completion.","Identify the two changes that most improved your routine.","Set one realistic next action with your coach."],
 ["Write down one thought or trigger that interrupts your routine.","Choose a constructive response aligned with Romans 12:2.","Practice the response in one real situation."],
 ["Identify your busiest or most stressful time of day.","Arrange a short rest or reflection opportunity within your current routine.","Write a support contact and fallback for that situation."],
 ["Choose one location at home where you can prepare tomorrow's essentials.","Move useful items into easy reach.","Ask the household for one change that makes your routine easier."],
 ["Look at your habit completion for the previous two weeks.","Simplify the habit you miss most often.","Keep the cue that is easiest to repeat."],
 ["Review your habit, rest and routine records.","Identify what is improving and what remains difficult.","Choose one logistical change, not a new restrictive target."],
 ["List meals you enjoy and already tolerate.","Organize your grocery list around those familiar choices.","Choose a practical backup meal and preparation time."],
 ["Review whether existing activity times fit your work and family schedule.","Prepare an alternative time for a disrupted day.","Keep the current suitable activity limits and recovery routine."],
 ["Review your initial goal and the habits that support it.","Choose the next manageable habit improvement.","Write what you will maintain rather than constantly adding changes."],
 ["Plan next week's meals, rest, faith rhythm and existing activities.","Prepare your calendar and shopping list.","Use the daily checklist without relying on motivation."],
 ["Pick a realistic disruption such as travel or a busy weekend.","Prepare your familiar meal, routine supplies and support in advance.","Return to the normal routine at the next opportunity."],
 ["Write a weekly schedule you can maintain after the program.","Choose a simple way to track your agreed habits.","Arrange ongoing support and follow-up."],
 ["Write three early signs that your routine is slipping.","Choose a small restart action and a supportive contact.","Practice your fallback without compensation or guilt."],
 ["Review six months of routine changes and habit completion.","Write the habits you will keep and what still needs support.","Set your next 90-day routine goal and review date."]
 ];
 let steps=restricted?safeSteps[j]:[...w.steps];
 if(!restricted){
  if(j<4)steps=[h.action, ...safeSteps[j].slice(1)];
  if(j===4||j===5||j===6||j===7)steps=[...safeSteps[j]];
  if(j===4&&nutritionAllowed)steps[2]=foodTarget+". Use your confirmed preferred ingredients.";
  if(j===8&&trainingAllowed)steps=["Schedule your "+available+" planned strength session(s) in your available days.","Use Workout A/B and comfortable technique; complete the sets listed in your training table.","Record effort and recovery before progressing."];
  if(j===9&&trainingAllowed)steps=["Repeat the planned strength sessions with the same exercises.","Add repetitions within the prescribed range only when form and recovery are good.","Keep 2–3 repetitions in reserve and log your sets."];
  if(j===10&&trainingAllowed)steps=["Schedule "+preferredMove+" at a comfortable conversational intensity.","Record moderate-equivalent minutes across the week.","Build toward the WHO target gradually; repeat the previous workload if recovery is poor."];
  if(j===18&&nutritionAllowed)steps=["Review your seven-day meal plan and ingredient variety.","Use familiar suitable alternatives only after checking allergies and equivalent portions.","Check the grocery list, actual labels and nutrient adequacy."];
 }
 
 return {...w,focus,action:"",personalAction:h.action,steps,dailyAnchor:"Keep the seven foundations; this week's main cue: "+h.cue,measure:restricted?"Record completion of the planned routine actions; note what helped or got in the way.":w.measure,weeklyAerobic:trainingAllowed&&startMinutes!==null?(startMinutes>=150?startMinutes:Math.min(150,startMinutes+10*j))+" min moderate-equivalent as a flexible weekly milestone. Repeat the previous safe workload if recovery is not good.":null,decision:j===3||j===7||j===12||j===16||j===20||j===25?"Review progress with Coach Robin. Keep what works; adjust one practical barrier at a time.":"Repeat this week if the action is not yet sustainable. Continue existing medical or activity limits."};
 });
 p.adaptation=restricted?"Review habit consistency, meal access, sleep opportunity and the practicality of the daily schedule. Adjust logistical barriers first. Do not automatically change calories, fasting, fluid amounts or exercise intensity.":p.adaptation;
 p.training=trainingAllowed?"Your weekly strength and aerobic structure is designed around the reported available days and equipment. Progress when technique and recovery support it.":"Your movement roadmap focuses on scheduling, access, equipment and the existing suitable routine.";
 p.sources.push("ACSM 2026 resistance training position stand (healthy adults): https://acsm.org/resistance-training-guidelines-update-2026/");
 return p;
}
