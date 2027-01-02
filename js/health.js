/* oneFaMiLe Health - Reminder UI. Integrated into health.js.
   Preserves the existing backend reminder date/time format. */
(function(){
    'use strict';

    const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const FULL_MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
    const MONTH_DAYS=[31,29,31,30,31,30,31,31,30,31,30,31];
    const REPEATS=['Once','Daily','Weekly','Monthly','Yearly'];
    const pad=n=>String(n).padStart(2,'0');
    const istNow=()=>new Date(Date.now()+330*60000).toISOString();
    const datePart=s=>String(s||'').slice(0,10);
    const timePart=s=>String(s||'').slice(0,5);
    const parseDate=str=>{
        if(!/^\d{4}-\d{2}-\d{2}$/.test(str))return null;
        const d=new Date(str+'T00:00:00Z');
        return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===str?d:null;
    };
    const validTime=t=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t);
    function options(items,blank){
        return (blank?'<option value="">'+blank+'</option>':'')+
            items.map(x=>'<option value="'+x+'">'+x+'</option>').join('');
    }
    function markup(){
        return '<div class="ofa-health-reminder wide" id="healthReminderBox">'+
        '<div class="ofa-health-field"><label for="healthReminder">Reminder</label><select id="healthReminder"><option value="false">No</option><option value="true">Yes</option></select></div>'+
        '<div class="ofa-health-field"><label for="healthRepeat">Repeat</label><select id="healthRepeat">'+options(REPEATS)+'</select></div>'+
        '<div class="ofa-health-field health-rem-date-cell"><label id="healthRemDateLabel" for="healthRemDate">Date/Week</label>'+
        '<input id="healthRemDate" type="date" aria-label="Reminder date">'+
        '<select id="healthRemWeekday" aria-label="Reminder weekday" hidden>'+options(DAYS.slice(1).concat(DAYS[0]),'Select Week')+'</select>'+
        '<button type="button" id="healthRemDayPicker" aria-haspopup="dialog" aria-expanded="false" hidden>Date</button>'+
        '</div>'+
        '<div class="ofa-health-field"><label for="healthRemTime">Time</label><input id="healthRemTime" type="time"></div>'+
        '</div>';
    }

    /* Recurrences are represented by an ISO start date in the existing Health.gs.
       Choose the first matching occurrence on or after the current IST minute. */
    function nextAnchor(repeat,week,day,month,time,now=istNow()){
        if(!validTime(time))throw Error('Please select Reminder Time.');
        if(repeat==='Weekly'&&!DAYS.includes(week))throw Error('Please select Weekday.');
        if(repeat==='Monthly'&&!(day>=1&&day<=31))throw Error('Please select Date.');
        if(repeat==='Yearly'&&!(month>=1&&month<=12&&day>=1&&day<=MONTH_DAYS[month-1]))throw Error('Please select Month and Date.');
        if(!['Daily','Weekly','Monthly','Yearly'].includes(repeat))throw Error('Invalid Reminder Repeat.');
        const today=now.slice(0,10);
        const d=parseDate(today);
        for(let i=0;i<366*8;i++){
            const iso=d.toISOString().slice(0,10);
            if(Number(iso.slice(0,4))>2100)break;
            const match=repeat==='Daily' ||
                (repeat==='Weekly'&&DAYS[d.getUTCDay()]===week) ||
                (repeat==='Monthly'&&d.getUTCDate()===day) ||
                (repeat==='Yearly'&&d.getUTCDate()===day&&d.getUTCMonth()+1===month);
            if(match&&(iso!==today||time>=now.slice(11,16)))return iso;
            d.setUTCDate(d.getUTCDate()+1);
        }
        throw Error('Please select a valid Reminder Date.');
    }

    function bind(root,oldReminder={}){
        const get=id=>root.querySelector('#'+id);
        const enabled=get('healthReminder'),repeat=get('healthRepeat'),date=get('healthRemDate'),
              week=get('healthRemWeekday'),picker=get('healthRemDayPicker'),time=get('healthRemTime');
        if(!enabled||!repeat||!date||!week||!picker||!time)throw Error('Missing Health reminder fields.');
        const oldDate=datePart(oldReminder.date),oldTime=timePart(oldReminder.time),
              oldRepeat=REPEATS.includes(oldReminder.repeat)?oldReminder.repeat:'Once',
              original=parseDate(oldDate);
        let selectedDay=0,selectedMonth=0,calendarMonth=1,overlay=null;
        enabled.value=oldReminder.enabled===true?'true':'false';
        repeat.value=oldRepeat;
        time.value=validTime(oldTime)?oldTime:'';
        if(original){
            if(oldRepeat==='Once')date.value=oldDate;
            if(oldRepeat==='Weekly')week.value=DAYS[original.getUTCDay()];
            if(oldRepeat==='Monthly'||oldRepeat==='Yearly'){
                selectedDay=original.getUTCDate();
                selectedMonth=original.getUTCMonth()+1;
            }
        }

        function show(el,visible,active){
            el.hidden=!visible;
            el.disabled=!active;
            if(el.tagName!=='BUTTON')el.required=active;
        }
        function closeCalendar(focus=true){
            if(overlay){overlay.remove();overlay=null;}
            picker.setAttribute('aria-expanded','false');
            if(focus&&!picker.disabled&&!picker.hidden)picker.focus();
        }
        function pickerLabel(){
            picker.textContent=repeat.value==='Monthly'
                ?(selectedDay?pad(selectedDay):'Date')
                :(selectedDay&&selectedMonth?pad(selectedDay)+'-'+MONTHS[selectedMonth-1]:'DD-MMM');
        }
        function sync(){
            const yes=enabled.value==='true',kind=repeat.value;
            repeat.disabled=!yes;time.disabled=!yes;time.required=yes;
            show(date,!yes||kind==='Once'||kind==='Daily',yes&&kind==='Once');
            show(week,yes&&kind==='Weekly',yes&&kind==='Weekly');
            show(picker,yes&&(kind==='Monthly'||kind==='Yearly'),yes&&(kind==='Monthly'||kind==='Yearly'));
            if(!yes||kind==='Daily')date.value='';
            if(yes&&kind==='Once'){
                const nowDate=istNow().slice(0,10);
                date.min=oldRepeat==='Once'&&original&&oldReminder.enabled&&oldDate<nowDate?oldDate:nowDate;
                date.max='2100-12-31';
            }
            pickerLabel();date._healthDateRefresh?.();
        }
        function resetDate(){
            date.value='';week.value='';selectedDay=0;selectedMonth=0;
        }
        enabled.addEventListener('change',()=>{
            closeCalendar(false);
            if(enabled.value==='false'){repeat.value='Once';time.value='';resetDate();}
            sync();
        });
        repeat.addEventListener('change',()=>{closeCalendar(false);resetDate();sync();});

        function choose(day,month){
            selectedDay=day;
            selectedMonth=month;
            pickerLabel();
            closeCalendar();
        }
        function draw(){
            if(!overlay)return;
            const monthly=repeat.value==='Monthly',now=parseDate(istNow().slice(0,10));
            const days=monthly?31:MONTH_DAYS[calendarMonth-1];
            const monthArea=overlay.querySelector('.health-rem-calendar-months');
            monthArea.hidden=monthly;
            monthArea.innerHTML=monthly?'':MONTHS.map((m,i)=>'<button type="button" data-month="'+(i+1)+'" class="'+(calendarMonth===i+1?'selected':'')+'">'+m+'</button>').join('');
            const title=overlay.querySelector('.health-rem-calendar-month-name');
            title.hidden=monthly;
            title.textContent=monthly?'':FULL_MONTHS[calendarMonth-1];
            overlay.querySelector('.health-rem-calendar-days').innerHTML=Array.from({length:days},(_,i)=>{
                const n=i+1,selected=selectedDay===n&&(monthly||selectedMonth===calendarMonth),
                      isToday=n===now.getUTCDate()&&(monthly||calendarMonth===now.getUTCMonth()+1);
                return '<button type="button" data-day="'+n+'" class="'+(selected?'selected ':'')+(isToday?'today':'')+'">'+n+'</button>';
            }).join('');
        }
        function openCalendar(){
            if(picker.disabled||!['Monthly','Yearly'].includes(repeat.value))return;
            closeCalendar(false);
            const now=parseDate(istNow().slice(0,10));
            calendarMonth=selectedMonth||now.getUTCMonth()+1;
            overlay=document.createElement('div');
            overlay.className='health-rem-calendar-overlay';
            overlay.innerHTML='<div class="health-rem-calendar" role="dialog" aria-modal="true" aria-label="Select Reminder Date">'+
            '<h3>'+ (repeat.value==='Monthly'?'Select Date':'Select Month &amp; Date') +'</h3>'+
            '<div class="health-rem-calendar-months"></div>'+
            '<div class="health-rem-calendar-month-name"></div>'+
            '<div class="health-rem-calendar-days"></div>'+
            '<div class="health-rem-calendar-actions"><button type="button" data-close>Close</button><button type="button" data-today>Today</button></div>'+
            '</div>';
            root.appendChild(overlay);
            picker.setAttribute('aria-expanded','true');
            draw();
            overlay.addEventListener('click',ev=>{
                if(ev.target===overlay){closeCalendar();return;}
                const b=ev.target.closest('button');if(!b)return;
                if(b.hasAttribute('data-month')){calendarMonth=Number(b.dataset.month);draw();}
                else if(b.hasAttribute('data-day'))choose(Number(b.dataset.day),calendarMonth);
                else if(b.hasAttribute('data-close'))closeCalendar();
                else if(b.hasAttribute('data-today')){
                    const day=parseDate(istNow().slice(0,10));
                    choose(day.getUTCDate(),day.getUTCMonth()+1);
                }
            });
            overlay.addEventListener('keydown',ev=>{if(ev.key==='Escape')closeCalendar();});
            overlay.querySelector('[data-day]')?.focus();
        }
        picker.addEventListener('click',openCalendar);
        sync();

        return {
            read(){
                if(enabled.value!=='true')return {enabled:false,repeat:'Once',date:'',time:''};
                const kind=repeat.value,value=time.value,now=istNow(),today=now.slice(0,10);
                if(!validTime(value))throw Error('Please select Reminder Time.');
                const sameSchedule=oldReminder.enabled===true&&oldRepeat===kind&&oldTime===value&&original;
                let anchor='';
                if(kind==='Once'){
                    anchor=date.value;
                    if(!parseDate(anchor)||anchor>'2100-12-31')throw Error('Please select Reminder Date.');
                    if(!(sameSchedule&&anchor===oldDate)&&(anchor<today||anchor===today&&value<now.slice(11,16)))throw Error('Reminder date and time cannot be in the past.');
                }else{
                    const sameChoice=sameSchedule&&(
                        kind==='Daily' ||
                        kind==='Weekly'&&week.value===DAYS[original.getUTCDay()] ||
                        kind==='Monthly'&&selectedDay===original.getUTCDate() ||
                        kind==='Yearly'&&selectedDay===original.getUTCDate()&&selectedMonth===original.getUTCMonth()+1
                    );
                    anchor=sameChoice?oldDate:nextAnchor(kind,week.value,selectedDay,selectedMonth,value,now);
                }
                return {enabled:true,repeat:kind,date:anchor,time:value};
            }
        };
    }
    function format(r){
        if(!r||!r.enabled)return 'No';
        const d=parseDate(datePart(r.date)),t=timePart(r.time);
        if(!d)return [r.repeat,t].filter(Boolean).join(' ');
        const info=r.repeat==='Daily'?'':r.repeat==='Weekly'?DAYS[d.getUTCDay()]:r.repeat==='Monthly'?pad(d.getUTCDate()):r.repeat==='Yearly'?pad(d.getUTCDate())+'-'+MONTHS[d.getUTCMonth()]:pad(d.getUTCDate())+'-'+pad(d.getUTCMonth()+1)+'-'+d.getUTCFullYear();
        return [r.repeat,info,t].filter(Boolean).join(' ');
    }
    window.ONEFAMILE_HEALTH_REMINDER=Object.freeze({markup,bind,format,nextAnchor});
})();


/* oneFaMiLe - Health & Medical. Load AFTER common.js and app.js. */
(function () {
  'use strict';
  const SCHEMA = {"Doctor Consultation":{"categories":{"General Medicine":["General Consultation","Follow-up","Health Checkup"],"Specialist":["Cardiology","Orthopaedics","Neurology","Dermatology","ENT","Eye","Dental","Gynaecology","Paediatrics","Other Specialist"],"Others":["Other"]},"fields":[{"key":"reason","label":"Reason for Consultation","type":"textarea","wide":true},{"key":"symptoms","label":"Symptoms","type":"textarea","wide":true},{"key":"diagnosis","label":"Diagnosis","type":"textarea","wide":true},{"key":"advice","label":"Doctor’s Advice","type":"textarea","wide":true},{"key":"suggestedTests","label":"Suggested Tests","type":"textarea","wide":true},{"key":"prescribedMedicines","label":"Prescribed Medicines","type":"textarea","wide":true},{"key":"hospitalised","label":"Hospitalisation","type":"select","choices":["Yes","No"]},{"key":"admission","label":"Admission Date","type":"date"},{"key":"discharge","label":"Discharge Date","type":"date"},{"key":"treatment","label":"Treatment Details","type":"textarea","wide":true},{"key":"procedureDone","label":"Surgery / Procedure","type":"select","choices":["Yes","No"]},{"key":"procedureName","label":"Surgery / Procedure Name","type":"text"},{"key":"procedureDate","label":"Procedure Date","type":"date"},{"key":"surgeon","label":"Surgeon Name","type":"text"},{"key":"procedureDetails","label":"Procedure Details","type":"textarea","wide":true}],"rows":{"label":"Medicine","key":"medicines","fields":[{"key":"name","label":"Medicine Name (with strength)","type":"text"},{"key":"condition","label":"Treatment / Condition","type":"text"},{"key":"dosage","label":"Dosage / Schedule","type":"text"},{"key":"medicineChange","label":"Medicine Change","type":"select","choices":["First Medicine","In Addition To","Replacement","Continue","Stop"]},{"key":"medicineStatus","label":"Medicine Status","type":"select","choices":["New","Continue","Active","Stopped","Completed","Unknown"]},{"key":"startDate","label":"Start Date","type":"date"},{"key":"endDate","label":"End Date","type":"date"}]}},"Health Measurements":{"categories":{"Vitals":["Blood Pressure","Pulse","Temperature","Oxygen Saturation"],"Blood Sugar":["Fasting","Post Meal","Random"],"Body Measurements":["Weight","Height"],"Others":["Other"]},"fields":[{"key":"remarks","label":"Remarks","type":"textarea","wide":true}],"rows":{"label":"Measurement","key":"measurements","fields":[{"key":"measurement","label":"Measurement","type":"select","choices":["Blood Pressure (BP)","Pulse","Blood Sugar","Height","Weight","Temperature","SpO₂","Respiratory Rate","Other","Systolic BP (mmHg)","Diastolic BP (mmHg)","Pulse (bpm)","Blood Sugar (mg/dL)","Height (cm)","Weight (kg)","Temperature (°F)","Temperature (°C)","SpO₂ (%)"],"required":true},{"key":"value","label":"Value","type":"text","required":true},{"key":"context","label":"Measurement context","type":"select","choices":["Not specified","Fasting","Post Meal","Random","Before Medicine","After Medicine","Other"]},{"key":"unit","label":"Unit","type":"text"},{"key":"reference","label":"Reference Range","type":"text"},{"key":"referenceSource","label":"Reference Source","type":"text"},{"key":"remarks","label":"Notes","type":"text"}]}},"Lab Tests":{"categories":{"Blood":["Blood Count","Blood Sugar","Lipid Profile","Kidney Function","Liver Function","Thyroid","Other"],"Urine":["Routine","Culture","Other"],"Others":["Other"]},"fields":[{"key":"remarks","label":"Remarks","type":"textarea","wide":true}],"rows":{"label":"Test Result","key":"testResults","fields":[{"key":"name","label":"Test Name","type":"text","required":true},{"key":"value","label":"Result Value","type":"text"},{"key":"unit","label":"Unit","type":"text"},{"key":"reference","label":"Reference Range","type":"text"},{"key":"remarks","label":"Remarks","type":"text"},{"key":"referenceSource","label":"Reference Source","type":"text"}]}},"Diagnostic Tests":{"categories":{"Imaging":["X-Ray","MRI","CT Scan","Ultrasound","Other"],"Cardiac":["ECG","Echo","Other"],"Others":["Other"]},"fields":[{"key":"testType","label":"Test Type","type":"text"},{"key":"bodyPart","label":"Body Part","type":"text"},{"key":"findings","label":"Findings","type":"textarea","wide":true},{"key":"impression","label":"Impression","type":"textarea","wide":true},{"key":"remarks","label":"Doctor’s Remarks","type":"textarea","wide":true}]},"Prescription":{"categories":{"Prescription":["New Prescription","Repeat Prescription","Medication Change"],"Others":["Other"]},"fields":[{"key":"treatmentCondition","label":"Treatment / Condition","type":"text","wide":true},{"key":"remarks","label":"Prescription Notes","type":"textarea","wide":true}],"rows":{"label":"Medicine","key":"medicines","fields":[{"key":"name","label":"Medicine Name","type":"text","required":true},{"key":"medicineStatus","label":"Medicine Status","type":"select","choices":["New","Continue","Active","Stopped","Completed","Unknown"]},{"key":"strength","label":"Strength","type":"text"},{"key":"dosage","label":"Dosage (as prescribed)","type":"text"},{"key":"frequency","label":"Frequency (as prescribed)","type":"text"},{"key":"food","label":"Food Instruction","type":"select","choices":["Not specified","Before Food","After Food","With Food","Other"]},{"key":"startDate","label":"Start Date","type":"date"},{"key":"endDate","label":"End Date","type":"date"},{"key":"time","label":"Reminder / medicine time (as recorded)","type":"time"},{"key":"notes","label":"Additional instructions","type":"textarea","wide":true}]}},"Hospitalisation":{"categories":{"Hospitalisation":["Inpatient","Day Care","Emergency","Other"]},"fields":[{"key":"admission","label":"Admission Date","type":"date"},{"key":"discharge","label":"Discharge Date","type":"date"},{"key":"reason","label":"Reason for Admission","type":"textarea","wide":true},{"key":"diagnosis","label":"Diagnosis","type":"textarea","wide":true},{"key":"treatment","label":"Treatment Details","type":"textarea","wide":true},{"key":"summary","label":"Discharge Summary","type":"textarea","wide":true}]},"Surgery / Procedure":{"categories":{"Surgery":["Major Surgery","Minor Surgery","Other"],"Procedure":["Diagnostic Procedure","Treatment Procedure","Other"]},"fields":[{"key":"name","label":"Surgery / Procedure Name","type":"text","required":true},{"key":"surgeon","label":"Surgeon Name","type":"text"},{"key":"reason","label":"Reason","type":"textarea","wide":true},{"key":"procedure","label":"Procedure Details","type":"textarea","wide":true},{"key":"instructions","label":"Post-operative Instructions","type":"textarea","wide":true}]},"Vaccination":{"categories":{"Vaccination":["Routine","Booster","Travel","Other"]},"fields":[{"key":"vaccine","label":"Vaccine Name","type":"text","required":true},{"key":"dose","label":"Dose Number","type":"text"},{"key":"batch","label":"Batch Number","type":"text"},{"key":"nextDose","label":"Next Dose Date","type":"date"},{"key":"remarks","label":"Remarks","type":"textarea","wide":true}]},"Others":{"categories":{"Others":["Other"]},"fields":[{"key":"title","label":"Title","type":"text","required":true},{"key":"remarks","label":"Remarks","type":"textarea","wide":true}]},"Health Profile":{"categories":{},"fields":[{"key":"bloodGroup","label":"Blood Group","type":"select","choices":["Unknown","A+","A-","B+","B-","AB+","AB-","O+","O-"]},{"key":"dob","label":"Date of Birth","type":"date"},{"key":"height","label":"Height","type":"text"},{"key":"heightUnit","label":"Height Unit","type":"text"},{"key":"weight","label":"Weight","type":"text"},{"key":"weightUnit","label":"Weight Unit","type":"text"},{"key":"familyDoctor","label":"Family Doctor","type":"text"},{"key":"conditions","label":"Existing Health Conditions","type":"textarea","wide":true},{"key":"allergies","label":"Allergies","type":"textarea","wide":true},{"key":"medicines","label":"Regular Medicines (recorded)","type":"textarea","wide":true},{"key":"surgeries","label":"Previous Surgeries","type":"textarea","wide":true},{"key":"insurance","label":"Health Insurance Details","type":"textarea","wide":true}]}};
  const TYPES=Object.keys(SCHEMA).filter(t=>t!=='Health Profile');
  const $=id=>document.getElementById(id);
  const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
  const today=()=>{const d=new Date();return day(d);};
  const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  const current=()=>{
    let f={};try{f=JSON.parse(localStorage.getItem('currentFamily')||'{}');}catch(_){}
    return {familyId:String(f.familyId||''),sessionToken:sessionStorage.getItem('sessionToken')||''};
  };
  let access=null;
  let healthMemberCache=null;
  let healthSelectedMember=null;
  let healthMemberPending=null;
  const same=(a,b)=>a.familyId===b.familyId&&a.sessionToken===b.sessionToken;
  const accessToken=()=>{
    if(!access||access.expires<=Date.now()||!same(access.context,current())){access=null;return '';}
    return access.token;
  };
  const unique=()=> 'HLT-'+(crypto.randomUUID?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),(b,i)=>[4,6,8,10].includes(i)?'-'+b.toString(16).padStart(2,'0'):b.toString(16).padStart(2,'0')).join(''));
  async function request(action,fields={},ctx=current(),signal){
    const api=window.ONEFAMILE_CONFIG&&window.ONEFAMILE_CONFIG.apiUrl;
    if(!api)throw Error('Health requires js/config.js. API URL not configured.');
    if(!ctx.sessionToken||!ctx.familyId)throw Error('Please login and open your own family first.');
    if(!same(ctx,current()))throw Error('Family or login changed. Please reopen Health.');
    const body=new URLSearchParams(Object.assign({action:action,familyId:ctx.familyId,sessionToken:ctx.sessionToken,healthAccessToken:accessToken()},fields));
    const result=await fetch(api,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body,...(signal?{signal}:{})}).then(r=>r.json());
    if(!same(ctx,current()))throw Error('Family or login changed. Please reopen Health.');
    if(result.status!=='success')throw Error(result.message||'Health request failed.');
    return result;
  }
  function button(id,label,primary=false){return '<button type="button" class="ofa-health-btn'+(primary?' primary':'')+'" id="'+id+'">'+esc(label)+'</button>';}
  function goHome(){access=null;healthSelectedMember=null;const b=$('homeBtn');if(b)b.click();else if(typeof window.showHome==='function')window.showHome();}
  function page(title,body,actions=''){
    if(typeof window.showPage!=='function')throw Error('oneFaMiLe page navigation unavailable.');
    window.showPage('<section class="ofa-health" id="ofaHealthPage"><h2>'+esc(title)+'</h2><div class="ofa-health-panel">'+body+'</div><div class="ofa-health-status" role="status" aria-live="polite" id="ofaHealthStatus"></div>'+actions+'</section>');
    return $('ofaHealthPage');
  }
  function actions(items){return '<div class="ofa-health-actions">'+items.join('')+'</div>';}
  // Health result messages: common modal with OK and 2-second auto-close.
  const healthMessagePopups=new WeakMap();
  function showHealthMessage(root,message,type,focusTarget){
    if(!root||!root.isConnected)return;
    const previous=healthMessagePopups.get(root);
    const restore=focusTarget||(previous&&previous.restore)||document.activeElement;
    if(previous)previous.close(false);
    const popup=document.createElement('div');
    popup.className='ofa-health-modal ofa-health-message-popup';
    popup.style.setProperty('z-index','2147483647','important');
    const dialog=document.createElement('div');
    dialog.className='ofa-health-dialog';
    dialog.setAttribute('role','alertdialog');
    dialog.setAttribute('aria-modal','true');
    dialog.setAttribute('aria-labelledby','ofaHealthMessageTitle');
    dialog.setAttribute('aria-describedby','ofaHealthMessageText');
    Object.assign(dialog.style,{textAlign:'center',maxWidth:'320px',maxHeight:'calc(100vh - 32px)',overflowY:'auto'});
    const heading=document.createElement('h3');
    heading.id='ofaHealthMessageTitle';
    heading.textContent=type==='success'?'Success':'Error';
    Object.assign(heading.style,{color:type==='success'?'#18794e':'#b42318',fontSize:'17px',margin:'0 0 10px'});
    const msg=document.createElement('div');
    msg.id='ofaHealthMessageText';
    msg.textContent=String(message||'');
    Object.assign(msg.style,{fontSize:'14px',lineHeight:'1.45',overflowWrap:'anywhere'});
    const ok=document.createElement('button');
    ok.type='button';
    ok.className='ofa-health-btn primary';
    ok.textContent='OK';
    Object.assign(ok.style,{display:'block',width:'100px',minWidth:'100px',margin:'14px auto 0'});
    dialog.append(heading,msg,ok);popup.appendChild(dialog);
    let timer;
    function close(restoreFocus=true){
      clearTimeout(timer);
      const focused=popup.contains(document.activeElement);
      popup.remove();
      if(healthMessagePopups.get(root)?.close===close)healthMessagePopups.delete(root);
      if(restoreFocus&&focused&&root.isConnected&&restore&&restore.isConnected&&!restore.disabled&&typeof restore.focus==='function'){
        restore.focus({preventScroll:true});
      }
    }
    healthMessagePopups.set(root,{close,restore});
    ok.onclick=()=>close();
    popup.addEventListener('keydown',e=>{
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();}
      if(e.key==='Tab'){e.preventDefault();ok.focus({preventScroll:true});}
    });
    root.appendChild(popup);
    ok.focus({preventScroll:true});
    timer=setTimeout(close,2000);
  }
  function status(root,msg,type='',focusTarget){
    if(!root||!root.isConnected)return;
    const result=type==='success'||type==='error';
    const s=root.querySelector('#ofaHealthStatus');
    if(s){s.textContent=result?'':msg;s.className='ofa-health-status';}
    if(result&&msg)showHealthMessage(root,msg,type,focusTarget);
  }
  function healthMemberRequired(root,id){
    const memberId=val(root,id);
    if(memberId&&memberId!==ADD_OTHER_MEMBER)return true;
    if(!root.isConnected)return false;
    status(root,'Please select a Member.','error',root.querySelector('#'+id+'SearchButton'));
    return false;
  }
  function bind(root,id,fn){const e=root.querySelector('#'+id);if(e)e.onclick=fn;}
  function nav(root){bind(root,'healthBack',openMenu);bind(root,'healthHome',goHome);}
  function selectedHealthMember(ctx=current()){
    if(!healthSelectedMember||!same(healthSelectedMember.context,ctx)){healthSelectedMember=null;return null;}
    return healthSelectedMember.member;
  }
  function rememberHealthMember(ctx,member){healthSelectedMember=member?{context:ctx,member}:null;}
  function healthLockedMember(id,member){
    return '<div class="ofa-health-field"><label for="'+id+'Name">Member</label><input id="'+id+'Name" type="text" value="'+esc(member.name)+'" readonly style="background:#eaf4ff"><input id="'+id+'" type="hidden" value="'+esc(member.memberId)+'"></div>';
  }
  function healthLoading(root,label){
    const overlay=document.createElement('div');overlay.className='ofa-health-modal ofa-health-loading';
    const dialog=document.createElement('div');dialog.className='ofa-health-dialog';dialog.setAttribute('role','status');dialog.style.textAlign='center';dialog.style.padding='22px';
    const h=document.createElement('h3');h.textContent=label;const p=document.createElement('div');p.textContent='Please wait';
    dialog.append(h,p);overlay.appendChild(dialog);root.appendChild(overlay);return ()=>overlay.remove();
  }
  function refreshHealthMemberCache(ctx,members){

    const active=members.filter(m=>m.status!=='Archived');

    if(healthMemberPending &&
       same(healthMemberPending.context,ctx))
        healthMemberPending=null;

    const now=Date.now();

    healthMemberCache={
        context:ctx,
        members:active,
        refreshAt:now+300000,
        expires:now+1800000
    };

    const selected=selectedHealthMember(ctx);

    rememberHealthMember(
        ctx,
        selected
            ? active.find(m=>m.memberId===selected.memberId)||null
            : null
    );

    return active;
}
  async function openMenu(message=''){
    access=null;if(typeof message!=='string')message='';
    const ctx=current(),selected=selectedHealthMember(ctx);
    const b=$('healthBtn');if(typeof window.updateMenuIcon==='function')window.updateMenuIcon();if(b&&typeof window.setActiveButton==='function')window.setActiveButton(b);
    const items=[['healthProfile','Health Profile','Health1.png'],['healthAdd','Add Health','Add1.png'],['healthReports','Medical Reports','Reports1.png'],['healthAbout','About','About1.png']];
    const root=page('Health & Medical','<div class="ofa-health-main-member">'+healthMemberSelect('healthMainMember',[], '', 'Select Member',false,true,false)+'<button type="button" class="ofa-health-btn" id="healthMemberList" disabled>Members List</button></div><div class="ofa-health-menu">'+items.map(x=>'<button class="grid-btn" id="'+x[0]+'"'+(x[0]==='healthAbout'?'':' disabled')+'><img class="btn-icon" src="images/colorbtns/'+x[2]+'" alt=""><span>'+x[1]+'</span></button>').join('')+'</div>',actions([button('healthHome','Back')]));
    const el=root.querySelector('#healthMainMember');
   let members=[],initialized=false;

const list=root.querySelector('#healthMemberList');


function syncMenu(){

    const member=!el.disabled
        ? members.find(m=>m.memberId===el.value)
        : null;

    if(!el.disabled)
        rememberHealthMember(ctx,member||null);

    ['healthProfile','healthAdd','healthReports']
        .forEach(id=>{
            root.querySelector('#'+id).disabled=!member;
        });
}


function applyMembers(next){

    if(!root.isConnected||!same(ctx,current()))
        return false;

    const picked=initialized
        ? el.value
        : (selected?.memberId||'');

    members=next;

    el.disabled=false;

    el.innerHTML=healthMemberOptions(
        members,'Select Member',picked,false
    );

    el.value=members.some(m=>m.memberId===picked)
        ? picked
        : '';

    if(!initialized){

        installHealthMemberSearch(root,'healthMainMember');

        el.addEventListener('change',syncMenu);

        initialized=true;
    }

    syncHealthMemberSearch(el);

    syncMenu();

    list.disabled=false;

    return true;
}


list.onclick=()=>openHealthMembersList(root,ctx);

bind(root,'healthProfile',()=>openProfile());
bind(root,'healthAdd',()=>openForm());
bind(root,'healthReports',()=>openReports());
bind(root,'healthAbout',openAbout);

nav(root);


try{

    const cached=cachedHealthMembers(ctx);

    if(cached){

        if(!applyMembers(cached))
            return;

        if(message)
            status(root,message,'success');

        const snapshot=healthMemberCache;

        if(snapshot.refreshAt<=Date.now()){

            loadMembers(root,ctx,true)

                .then(updated=>applyMembers(updated))

                .catch(err=>{

                    if(!same(ctx,current()) ||
                       healthMemberCache!==snapshot)
                        return;

                    healthMemberCache=null;

                    rememberHealthMember(ctx,null);

                    if(!root.isConnected)
                        return;

                    members=[];

                    el.innerHTML=healthMemberOptions(
                        [],'Select Member'
                    );

                    el.value='';
                    el.disabled=true;

                    syncHealthMemberSearch(el);

                    syncMenu();

                    status(root,err.message,'error');
                });
        }

        return;
    }

    const next=await loadMembers(root,ctx);

    if(applyMembers(next)&&message)
        status(root,message,'success');

}catch(err){

    if(root.isConnected&&same(ctx,current()))
        status(root,err.message,'error');
}

}
   async function openHealthMembersList(root,ctx){
    if(!root.isConnected||root.querySelector('.ofa-health-registry-modal'))return;
    const popup=document.createElement('div');popup.className='ofa-health-modal ofa-health-registry-modal';
    popup.innerHTML='<div class="ofa-health-dialog ofa-health-registry-dialog" role="dialog" aria-modal="true" aria-label="Members List"><h3>Members List</h3><input type="search" placeholder="Search Member" aria-label="Search Member" data-query><div class="ofa-health-registry-list"></div><div class="ofa-health-actions"><button type="button" class="ofa-health-btn primary" data-add>+ Add New Member</button><button type="button" class="ofa-health-btn" data-close>Close</button></div></div>';
    root.appendChild(popup);
    const list=popup.querySelector('.ofa-health-registry-list'),query=popup.querySelector('[data-query]'),add=popup.querySelector('[data-add]'),close=popup.querySelector('[data-close]');
    let members=[],busy=false;
    const valid=()=>root.isConnected&&popup.isConnected&&same(ctx,current());
    const finish=()=>{if(!busy){popup.remove();openMenu();}};
    close.onclick=finish;popup.addEventListener('keydown',e=>{if(e.key==='Escape'&&!busy){e.preventDefault();finish();}});
    function render(){
      list.replaceChildren();
      const matches=members.filter(m=>matchesHealthMember(m.name,query.value));
      if(!matches.length){list.textContent='No matching members.';return;}
      for(const m of matches){
        const row=document.createElement('div');row.className='ofa-health-registry-row';
        const name=document.createElement('span');name.textContent=m.name+(m.status==='Archived'?' (Archived)':'');
        const more=document.createElement('button');more.type='button';more.className='ofa-health-btn';more.textContent='⋮';more.setAttribute('aria-label','Options for '+m.name);
        const menu=document.createElement('div');menu.className='ofa-health-registry-options';menu.hidden=true;
        more.onclick=()=>{if(busy)return;const hidden=menu.hidden;list.querySelectorAll('.ofa-health-registry-options').forEach(x=>x.hidden=true);menu.hidden=!hidden;};
        const operations=m.status==='Archived'?['Restore','Delete']:['Archive','Delete'];
        for(const operation of operations){
          const btn=document.createElement('button');btn.type='button';btn.className='ofa-health-btn';btn.textContent=operation+' Member';
          if(operation==='Delete')btn.style.color='#b42318';
          btn.onclick=()=>confirmChange(m,operation);
          menu.appendChild(btn);
        }
        row.append(name,more,menu);list.appendChild(row);
      }
    }
    async function reload(){
      const res=await request('healthMemberList',{},ctx);if(!valid())return;
      members=res.members;refreshHealthMemberCache(ctx,members);render();
    }
    function confirmChange(member,operation){
      if(busy||!valid()||root.querySelector('.ofa-health-member-confirm'))return;
      const confirm=document.createElement('div');confirm.className='ofa-health-modal ofa-health-member-confirm';
      const box=document.createElement('div');box.className='ofa-health-dialog';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
      const h=document.createElement('h3');h.textContent=operation+' Member?';
      const p=document.createElement('p');p.textContent=operation==='Delete'?'Delete '+member.name+'? Only members without medical records can be deleted.':operation==='Archive'?'Archive '+member.name+'? Medical records remain saved. Restore to use this member again.':'Restore '+member.name+' to the active list?';
      const buttons=document.createElement('div');buttons.className='ofa-health-actions';buttons.innerHTML=button('healthMemberConfirmYes','Yes',true)+button('healthMemberConfirmNo','No');
      box.append(h,p,buttons);confirm.appendChild(box);root.appendChild(confirm);
      const yes=buttons.querySelector('#healthMemberConfirmYes'),no=buttons.querySelector('#healthMemberConfirmNo');
      no.onclick=()=>confirm.remove();confirm.addEventListener('keydown',e=>{if(e.key==='Escape'&&!busy)confirm.remove();});
      yes.onclick=async()=>{
        if(busy)return;busy=true;yes.disabled=no.disabled=true;
        try{
          const res=await request('healthMemberChange',{memberId:member.memberId,operation},ctx);
          if(!valid())return;
          members=res.members;refreshHealthMemberCache(ctx,members);render();confirm.remove();
          status(root,'Member '+({Delete:'deleted',Archive:'archived',Restore:'restored'}[operation])+' successfully.','success');
        }catch(err){confirm.remove();if(valid())status(root,err.message,'error');}
        finally{busy=false;}
      };
      no.focus();
    }
    add.onclick=async()=>{
      if(busy||!valid())return;busy=true;
      try{const res=await addOtherMemberDialog(root,ctx);if(res&&valid()){await reload();rememberHealthMember(ctx,res.member);status(root,res.alreadyExists?'Member already exists.':'Health Member added successfully.','success');}}
      catch(err){if(valid())status(root,err.message,'error');}
      finally{busy=false;}
    };
    query.oninput=render;
    list.textContent='Loading members…';add.disabled=true;
    try{await reload();}catch(err){if(valid()){list.textContent='Unable to load members.';status(root,err.message,'error');}}
    finally{if(valid())add.disabled=false;}
  }
  function options(items,placeholder='Select',selected=''){
    return (placeholder===null?'':'<option value="">'+esc(placeholder)+'</option>')+items.map(x=>{
      const value=typeof x==='string'?x:x.memberId,label=typeof x==='string'?x:x.name;
      return '<option value="'+esc(value)+'"'+(value===selected?' selected':'')+'>'+esc(label)+'</option>';
    }).join('');
  }
  const ADD_OTHER_MEMBER='__add_other_member__';
  function healthMemberOptions(members,placeholder='Select Member',selected='',allowAdd=false){
    // Registry members only. Do not show Family Tree people.
    const items=(Array.isArray(members)?members:[]).filter(m=>m.source==='Other')
      .slice().sort((a,b)=>String(a.name).localeCompare(String(b.name)));
    return '<option value="">'+esc(placeholder)+'</option>'+
      (items.length?'<optgroup label="Health Members">'+options(items,null,selected)+'</optgroup>':'')+
      (allowAdd?'<option value="'+ADD_OTHER_MEMBER+'">＋ Add New Member</option>':'');
  }
  function healthMemberSelect(id,members,value='',placeholder='Select Member',required=false,disabled=false,allowAdd=false){
    return '<div class="ofa-health-field"><label for="'+id+'">Member'+(required?' *':'')+'</label>'+
      '<select id="'+id+'"'+(required?' required':'')+(disabled?' disabled':'')+'>'+
      healthMemberOptions(members,placeholder,value,allowAdd&&!disabled)+'</select></div>';
  }
  function addOtherMemberDialog(root,ctx){
    if(!root.isConnected)return Promise.resolve(null);
    return new Promise(resolve=>{
      const modal=document.createElement('div');
      modal.className='ofa-health-modal';
      modal.innerHTML='<div class="ofa-health-dialog ofa-health-member-dialog" role="dialog" aria-modal="true" aria-label="Add New Member">'+
        '<h3>Add New Member</h3><form id="healthOtherMemberForm" autocomplete="off">'+
        '<div class="ofa-health-grid">'+
        '<div class="ofa-health-field wide"><label for="healthOtherName">Member Name *</label><input id="healthOtherName" type="text" maxlength="150" required></div>'+
        select('healthOtherGender','Gender',['Male','Female','Other','Prefer not to say'],'','Optional')+
        field('healthOtherDOB','Date of Birth','','date')+
        '<div class="ofa-health-field wide"><label for="healthOtherRelation">Relationship</label><input id="healthOtherRelation" maxlength="100" type="text" placeholder="Optional"></div>'+
        '</div><small class="ofa-health-member-note">Register only people whose health details you have permission to keep.</small>'+
        '<div class="ofa-health-status" id="healthOtherStatus" role="status" aria-live="polite"></div>'+
        '<div class="ofa-health-actions"><button type="submit" class="ofa-health-btn primary">Save</button>'+
        button('healthOtherClose','Close')+'</div></form></div>';
      root.appendChild(modal);
      const form=modal.querySelector('form'),close=modal.querySelector('#healthOtherClose'),
        name=modal.querySelector('#healthOtherName'),dob=modal.querySelector('#healthOtherDOB'),
        msg=modal.querySelector('#healthOtherStatus');
      dob.max=new Date(Date.now()+330*60000).toISOString().slice(0,10);dob.min='1900-01-01';syncHealthDates(modal);
      let busy=false;
      function finish(result){if(!modal.isConnected)return;modal.remove();resolve(result);}
      close.onclick=()=>{if(!busy)finish(null);};
      modal.addEventListener('keydown',e=>{if(e.key==='Escape'&&!busy)finish(null);});
      modal.onclick=e=>{if(e.target===modal&&!busy)finish(null);};
      form.onsubmit=async e=>{
        e.preventDefault();if(busy||!form.reportValidity())return;
        const data={name:val(modal,'healthOtherName'),gender:val(modal,'healthOtherGender'),
          dob:val(modal,'healthOtherDOB'),relationship:val(modal,'healthOtherRelation')};
        if(!data.name){msg.textContent='';showHealthMessage(root,'Please enter Member Name.','error',name);return;}
        const controls=Array.from(form.querySelectorAll('button,input,select'));
        busy=true;controls.forEach(el=>el.disabled=true);
        msg.className='ofa-health-status';msg.textContent='Saving member…';
        try{
          const res=await request('healthAddMember',{member:JSON.stringify(data)},ctx);
          if(!root.isConnected||!same(ctx,current())){modal.remove();resolve(null);return;}
          if(!res.member||!res.member.memberId||res.member.source!=='Other')throw Error('Unable to register Health Member.');
          finish(res);
        }catch(err){
          if(modal.isConnected){
            msg.textContent='';
            busy=false;controls.forEach(el=>el.disabled=false);
            showHealthMessage(root,err.message,'error',name);
          }else resolve(null);
        }
      };
      name.focus();
    });
  }
  /* Searchable Member selector. The original select retains the actual member ID
     and its existing change listeners; the searchable picker is only its UI. */
  const matchesHealthMember=(name,query)=>String(name||'').toLocaleLowerCase().includes(String(query||'').trim().toLocaleLowerCase());
  function syncHealthMemberSearch(el){
    const button=el.parentElement?.querySelector('.ofa-health-member-search-button');
    if(!button)return;
    const selected=el.selectedOptions[0],label=selected?selected.textContent:'Select Member';
    button.querySelector('.ofa-health-member-search-label').textContent=label;
    button.title=label;
    button.disabled=el.disabled;
  }
  function installHealthMemberSearch(root,id){
    const el=root.querySelector('#'+id);
    if(!el||el.disabled||el.dataset.healthSearchInstalled)return;
    el.dataset.healthSearchInstalled='true';
    el.classList.add('ofa-health-member-native');
    el.setAttribute('aria-hidden','true');
    el.tabIndex=-1;
    // The underlying select is not focusable; validate required Member explicitly.
    el.required=false;
    const trigger=document.createElement('button');
    trigger.type='button';
    trigger.id=id+'SearchButton';
    trigger.className='ofa-health-member-search-button';
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.setAttribute('aria-expanded','false');
    trigger.setAttribute('aria-label','Select or search Member');
    trigger.innerHTML='<span class="ofa-health-member-search-label"></span><span class="ofa-health-member-search-arrow" aria-hidden="true"></span>';
    el.insertAdjacentElement('afterend',trigger);
    const fieldLabel=el.parentElement.querySelector('label[for="'+id+'"]');
    if(fieldLabel)fieldLabel.htmlFor=trigger.id;
    syncHealthMemberSearch(el);
    el.addEventListener('change',()=>syncHealthMemberSearch(el));
    let popup=null;
    function closePicker(restoreFocus=true){
      if(!popup)return;
      popup.remove();popup=null;
      trigger.setAttribute('aria-expanded','false');
      if(restoreFocus&&trigger.isConnected&&!trigger.disabled)trigger.focus();
    }
    function openPicker(){
      if(!root.isConnected||el.disabled||popup)return;
      popup=document.createElement('div');
      popup.className='ofa-health-modal ofa-health-member-search-overlay';
      popup.innerHTML='<div class="ofa-health-dialog ofa-health-member-search-dialog" role="dialog" aria-modal="true" aria-labelledby="ofaHealthSearchTitle">'+
        '<div class="ofa-health-member-search-head"><h3 id="ofaHealthSearchTitle">Select Member</h3><button type="button" class="ofa-health-member-search-close" aria-label="Close member selection">×</button></div>'+
        '<label for="ofaHealthMemberQuery">Search Member</label><input id="ofaHealthMemberQuery" type="search" maxlength="150" placeholder="Enter name" autocomplete="off" spellcheck="false">'+
        '<div class="ofa-health-member-search-results" role="list"></div>'+
        '<div class="ofa-health-member-search-footer"></div></div>';
      root.appendChild(popup);
      trigger.setAttribute('aria-expanded','true');
      const query=popup.querySelector('#ofaHealthMemberQuery'),results=popup.querySelector('.ofa-health-member-search-results'),
            footer=popup.querySelector('.ofa-health-member-search-footer');
      function choose(option){
        if(!option||option.disabled)return;
        const value=option.value;
        closePicker(value!==ADD_OTHER_MEMBER);
        el.value=value;
        el.dispatchEvent(new Event('change',{bubbles:true}));
        syncHealthMemberSearch(el);
      }
      function optionButton(option,kind='member'){
        const btn=document.createElement('button');
        btn.type='button';btn.className='ofa-health-member-search-option'+(kind==='add'?' add':'')+(option.value===el.value?' selected':'');
        btn.textContent=option.textContent;
        btn.setAttribute('aria-pressed',String(option.value===el.value));
        btn.dataset.value=option.value;
        btn.onclick=()=>choose(option);
        return btn;
      }
      function render(){
        results.replaceChildren();footer.replaceChildren();
        const text=query.value.trim(),all=Array.from(el.options);
        const empty=all.find(o=>o.value==='');
        if(empty&&!text)results.appendChild(optionButton(empty,'empty'));
        let count=0;
        Array.from(el.querySelectorAll('optgroup')).forEach(group=>{
          const found=Array.from(group.querySelectorAll('option')).filter(o=>!o.disabled&&matchesHealthMember(o.textContent,text));
          if(!found.length)return;
          const header=document.createElement('div');header.className='ofa-health-member-search-group';header.textContent=group.label;
          results.appendChild(header);
          found.forEach(o=>{results.appendChild(optionButton(o));count++;});
        });
        if(!count){
          const msg=document.createElement('div');msg.className='ofa-health-member-search-empty';msg.textContent='No matching members.';
          results.appendChild(msg);
        }
        const add=all.find(o=>o.value===ADD_OTHER_MEMBER);
        if(add)footer.appendChild(optionButton(add,'add'));
        footer.hidden=!add;
      }
      query.oninput=render;
      popup.querySelector('.ofa-health-member-search-close').onclick=()=>closePicker();
      popup.onclick=e=>{if(e.target===popup)closePicker();};
      popup.addEventListener('keydown',e=>{
        if(e.key==='Escape'){e.preventDefault();closePicker();}
        if(e.key==='Enter'&&e.target===query){
          e.preventDefault();
          const first=Array.from(results.querySelectorAll('button')).find(b=>b.dataset.value);
          if(first)first.click();
        }
        if(e.key==='ArrowDown'&&e.target===query){
          e.preventDefault();results.querySelector('button')?.focus();
        }
      });
      render();query.focus();
    }
    trigger.onclick=openPicker;
  }
  function installOtherMemberPicker(root,id,members,ctx){
    const el=root.querySelector('#'+id);
    if(!el||el.disabled)return;
    let previous=el.value,opening=false;
    el.addEventListener('change',async()=>{
      if(el.value!==ADD_OTHER_MEMBER){previous=el.value;return;}
      el.value=previous;
      if(opening)return;
      opening=true;el.disabled=true;
      try{
        const res=await addOtherMemberDialog(root,ctx);
        if(!res||!root.isConnected||!same(ctx,current()))return;
        const member=res.member;
        const i=members.findIndex(m=>m.memberId===member.memberId);
        if(i<0)members.push(member);else members[i]=member;
        // Reuse the current list immediately and cancel any stale pending cache refresh.
        if(healthMemberPending&&same(healthMemberPending.context,ctx))healthMemberPending=null;
        healthMemberCache={context:ctx,members:members,expires:Date.now()+300000};
        el.innerHTML=healthMemberOptions(members,'Select Member',member.memberId,true);
        el.value=member.memberId;previous=member.memberId;
        status(root,res.alreadyExists?'Health Member already exists. Selected.':'Health Member added successfully.','success');
      }catch(err){if(root.isConnected)status(root,err.message,'error');}
      finally{opening=false;if(el.isConnected){el.disabled=false;el.dispatchEvent(new Event('change',{bubbles:true}));syncHealthMemberSearch(el);const trigger=el.parentElement.querySelector('.ofa-health-member-search-button');if(!root.querySelector('.ofa-health-message-popup')){if(trigger)trigger.focus();else el.focus();}}}
    });
  }
  function select(id,label,items,value='',placeholder='Select',required=false,disabled=false){
    return '<div class="ofa-health-field"><label for="'+id+'">'+esc(label)+(required?' *':'')+'</label><select id="'+id+'"'+(required?' required':'')+(disabled?' disabled':'')+'>'+options(items,placeholder,value)+'</select></div>';
  }
  function formatHealthDate(value){
    const s=String(value||'');
    return /^\d{4}-\d{2}-\d{2}$/.test(s)?s.slice(8,10)+'-'+s.slice(5,7)+'-'+s.slice(0,4):s;
  }
  function syncHealthDates(scope){
    scope.querySelectorAll('input[type="date"]').forEach(input=>{
      if(input._healthDateRefresh){input._healthDateRefresh();return;}
      const wrap=document.createElement('span');wrap.className='ofa-health-date-format';
      const label=document.createElement('span');label.className='ofa-health-date-text';label.setAttribute('aria-hidden','true');
      input.parentNode.insertBefore(wrap,input);wrap.append(label,input);
      const refresh=()=>{
        wrap.hidden=input.hidden;wrap.classList.toggle('is-disabled',input.disabled);
        label.textContent=formatHealthDate(input.value)||'DD-MM-YYYY';
      };
      input._healthDateRefresh=refresh;
      input.addEventListener('input',refresh);input.addEventListener('change',refresh);
      input.addEventListener('click',()=>{if(!input.disabled&&typeof input.showPicker==='function'){try{input.showPicker();}catch(_){}}});
      if(typeof MutationObserver!=='undefined')new MutationObserver(refresh).observe(input,{attributes:true,attributeFilter:['disabled','hidden','value','min','max']});
      refresh();
    });
  }
  function field(id,label,value='',type='text',required=false,wide=false){
    const tag=type==='textarea'?'<textarea id="'+id+'" maxlength="2000" rows="2"'+(required?' required':'')+'>'+esc(value)+'</textarea>':'<input id="'+id+'" type="'+type+'"'+(type==='text'?' maxlength="250"':'')+' value="'+esc(value)+'"'+(required?' required':'')+'>';
    return '<div class="ofa-health-field'+(wide?' wide':'')+'"><label for="'+id+'">'+esc(label)+(required?' *':'')+'</label>'+tag+'</div>';
  }
  function val(root,id){const e=root.querySelector('#'+id);return e?e.value.trim():'';}
  // Editable condition field: suggestions are labels, not validation rules.
  const HEALTH_CONDITION_OPTIONS=Object.freeze([
    ['BP','BP – High Blood Pressure (Hypertension)'],
    ['Sugar','Sugar – Diabetes'],
    ['Cholesterol','Cholesterol'],
    ['Thyroid','Thyroid'],
    ['Heart Disease','Heart Disease'],
    ['Asthma','Asthma'],
    ['Respiratory Condition','Respiratory Condition'],
    ['Kidney Disease','Kidney Disease'],
    ['Liver Disease','Liver Disease'],
    ['Gastric / Acidity','Gastric / Acidity'],
    ['Arthritis','Arthritis / Joint Pain'],
    ['Bone / Muscle Condition','Bone / Muscle Condition'],
    ['Neurological Condition','Neurological / Nerve Condition'],
    ['Migraine','Migraine'],
    ['Allergy','Allergy'],
    ['Skin Condition','Skin Condition'],
    ['Eye Condition','Eye Condition'],
    ['ENT Condition','ENT Condition'],
    ['Dental Condition','Dental Condition'],
    ['Vitamin Deficiency','Vitamin Deficiency'],
    ['Infection','Infection'],
    ['Other Pain','Other Pain']
  ]);
  function healthConditionChoices(text=''){
    const q=String(text).trim().toLowerCase();
    return HEALTH_CONDITION_OPTIONS.filter(([value,label])=>!q||value.toLowerCase().includes(q)||label.toLowerCase().includes(q));
  }
  function healthConditionField(id,label,value='',wide=false,required=false){
    return '<div class="ofa-health-field'+(wide?' wide':'')+'"><label for="'+id+'">'+esc(label)+(required?' *':'')+'</label>'+
      '<div class="ofa-health-condition-picker" data-health-condition-picker>'+
      '<div class="ofa-health-condition-input"><input id="'+id+'" type="text" maxlength="250" autocomplete="off" placeholder="Select or type" value="'+esc(value)+'"'+(required?' required':'')+'>'+
      '<button type="button" class="ofa-health-condition-toggle" aria-label="Choose treatment or condition" aria-expanded="false" aria-controls="'+id+'Choices">▾</button></div>'+
      '<div id="'+id+'Choices" class="ofa-health-condition-options" aria-label="Suggested conditions" hidden></div></div></div>';
  }
  function bindHealthCondition(root,id){
    const input=root.querySelector('#'+id);
    if(!input)return null;
    const picker=input.closest('[data-health-condition-picker]');
    if(!picker)return null;
    const toggle=picker.querySelector('.ofa-health-condition-toggle'),list=picker.querySelector('.ofa-health-condition-options');
    const close=()=>{list.hidden=true;toggle.setAttribute('aria-expanded','false');};
    function render(query){
      list.replaceChildren();
      const choices=healthConditionChoices(query);
      for(const [value,label] of choices){
        const option=document.createElement('button');
        option.type='button';option.className='ofa-health-condition-choice';option.textContent=label;
        option.addEventListener('pointerdown',e=>e.preventDefault());
        option.onclick=()=>{
          if(input.disabled)return;
          input.value=value;close();input.focus();
          input.dispatchEvent(new Event('input',{bubbles:true}));
          input.dispatchEvent(new Event('change',{bubbles:true}));
          close();
        };
        list.appendChild(option);
      }
      if(!choices.length){
        const hint=document.createElement('div');hint.className='ofa-health-condition-hint';
        hint.textContent='No matching suggestion. Your typed condition can be used.';list.appendChild(hint);
      }
    }
    function show(query=''){
      if(input.disabled)return;
      render(query);list.hidden=false;toggle.setAttribute('aria-expanded','true');
    }
    picker._healthCloseCondition=close;
    picker._healthSyncCondition=()=>{toggle.disabled=input.disabled;if(input.disabled)close();};
    toggle.onclick=()=>{if(!input.disabled){if(list.hidden)show();else close();}};
    input.addEventListener('input',()=>show(input.value));
    picker.addEventListener('focusout',e=>{if(e.relatedTarget&&!picker.contains(e.relatedTarget))close();});
    picker.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!list.hidden){e.preventDefault();close();input.focus();return;}
      if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
      if(list.hidden){if(e.key!=='ArrowDown')return;show();}
      const items=Array.from(list.querySelectorAll('button'));
      if(!items.length)return;
      e.preventDefault();
      const index=items.indexOf(document.activeElement),next=index<0?0:(index+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
      items[next].focus();
    });
    healthBindOutsideDropdowns();
    picker._healthSyncCondition();
    return picker;
  }
  function dynamicField(def,id,value){
    if(def.key==='treatmentCondition')return healthConditionField(id,def.label,value,!!def.wide,!!def.required);
    return def.type==='select'?select(id,def.label,def.choices,value,def.required?'Select':'Optional',!!def.required):field(id,def.label,value,def.type,!!def.required,!!def.wide);
  }
  async function ensureAccess(root){
    if(accessToken())return;
    if(!root.isConnected)throw Error('Page closed.');
    const ctx=current();
    return new Promise((resolve,reject)=>{
      const modal=document.createElement('div');
      modal.className='ofa-health-modal';
      modal.innerHTML='<div class="ofa-health-dialog" role="dialog" aria-modal="true" aria-label="Sensitive Pass Code"><form id="ofaHealthPinForm"><h3>Sensitive Pass Code</h3><label for="ofaHealthPin">Enter 6-digit Pass Code</label><input id="ofaHealthPin" type="password" inputmode="numeric" pattern="[0-9]{6}" minlength="6" maxlength="6" autocomplete="off" required><div class="ofa-health-status" id="ofaHealthPinStatus" role="status"></div><div class="ofa-health-actions"><button class="ofa-health-btn primary" type="submit">Verify</button>'+button('ofaHealthPinCancel','Cancel')+'</div></form></div>';
      root.appendChild(modal);
      const form=modal.querySelector('form'),pin=modal.querySelector('input'),pinStatus=modal.querySelector('#ofaHealthPinStatus');
      const cancel=()=>{modal.remove();reject(Error('Sensitive access cancelled.'));};
      modal.querySelector('#ofaHealthPinCancel').onclick=cancel;
      modal.addEventListener('keydown',e=>{if(e.key==='Escape')cancel();});
      form.onsubmit=async e=>{
        e.preventDefault();const submit=form.querySelector('[type=submit]');submit.disabled=true;pinStatus.textContent='Verifying…';
        try{
          const result=await request('healthVerify',{sensitivePassCode:pin.value},ctx);
          pin.value='';
          if(!modal.isConnected||!same(ctx,current()))throw Error('Page closed.');
          access={context:ctx,token:result.healthAccessToken,expires:Date.now()+Math.min(result.expiresIn,300)*1000-3000};
          modal.remove();resolve();
        }catch(err){pin.value='';submit.disabled=false;if(modal.isConnected){pinStatus.textContent='';showHealthMessage(root,err.message,'error',pin);}}
      };
      pin.focus();
    });
  }
 function cachedHealthMembers(ctx=current()){

    if(!same(ctx,current()) ||
       !ctx.familyId ||
       !ctx.sessionToken)
        return null;

    if(!healthMemberCache)
        return null;

    if(!same(healthMemberCache.context,ctx) ||
       healthMemberCache.expires<=Date.now()){

        healthMemberCache=null;

        return null;
    }

    return healthMemberCache.members;
}


async function loadMembers(root,ctx=current(),force=false){

    if(root&&!root.isConnected)
        throw Error('Page closed.');

    if(!same(ctx,current()))
        throw Error('Family or login changed. Please reopen Health.');

    const cached=cachedHealthMembers(ctx);

    if(cached&&!force)
        return cached;

    if(!healthMemberPending ||
       !same(healthMemberPending.context,ctx)){

        healthMemberPending={
            context:ctx,
            promise:request('healthMembers',{},ctx)
        };
    }

    const pending=healthMemberPending;

    try{

        const res=await pending.promise;

        if(!same(ctx,current()))
            throw Error('Family or login changed. Please reopen Health.');

        if(root&&!root.isConnected &&
           healthMemberPending!==pending)
            throw Error('Page closed.');

        if(healthMemberPending!==pending){

            const latest=cachedHealthMembers(ctx);

            if(latest)return latest;

            throw Error('Health Member list changed. Please reopen Health.');
        }

        if(!Array.isArray(res.members))
            throw Error('Unable to load Health members.');

        if(Array.isArray(res.conditions))
            healthSetConditions(ctx,res.conditions);

        const members=refreshHealthMemberCache(ctx,res.members);

        if(root&&!root.isConnected)
            throw Error('Page closed.');

        return members;

    }finally{

        if(healthMemberPending===pending)
            healthMemberPending=null;

    }
}
  const blank=(memberId='',profile=false)=>({recordId:unique(),version:0,memberId:memberId,recordType:profile?'Health Profile':'',recordDate:today(),recordTime:'',category:'',subCategory:'',doctor:'',facility:'',description:'',followUpDate:'',privacy:'Sensitive',details:{},reminder:{enabled:false,repeat:'Once',date:'',time:''},attachments:[]});
  function healthEnteredValue(value){
    if(Array.isArray(value))return value.some(healthEnteredValue);
    if(value&&typeof value==='object')return Object.values(value).some(healthEnteredValue);
    return typeof value==='string'&&!!value.trim();
  }
  function healthHasManualData(record){
    // Exclude mandatory identifiers, record date/time, privacy and reminder settings.
    const details=Object.assign({},record.details||{});delete details.entryVersion;delete details.hospitalised;delete details.procedureDone;
    return ['category','subCategory','doctor','facility','description','followUpDate'].some(key=>healthEnteredValue(record[key]))||healthEnteredValue(details);
  }
  function healthMedicineReviewDialog(root,items,condition,privacy){
    return new Promise(resolve=>{
      const modal=document.createElement('div');modal.className='ofa-health-modal ofa-health-medicine-review';
      modal.innerHTML='<div class="ofa-health-dialog ofa-health-medicine-dialog" role="dialog" aria-modal="true" aria-label="Previous Medicines"><h3>Previous Medicines</h3><div data-condition></div><small>Record the actual status of each medicine. No medication changes are made automatically.</small><div class="ofa-health-medicine-list"></div><div class="ofa-health-actions">'+button('healthMedicineApply','Apply',true)+button('healthMedicineSkip','Skip Review')+button('healthMedicineCancel','Cancel')+'</div></div>';
      const list=modal.querySelector('.ofa-health-medicine-list'),conditionLabel=modal.querySelector('[data-condition]');
      conditionLabel.textContent=condition+(privacy==='Normal'?' • Normal records only':' • All authorized records');
      const controls=items.map(item=>{
        const row=document.createElement('div');row.className='ofa-health-medicine-row';
        const name=document.createElement('strong');name.textContent=[item.medicine.name,item.medicine.strength].filter(Boolean).join(' ');
        const previous=document.createElement('small');previous.textContent='Previous: '+formatHealthDate(item.previousDate)+' • '+item.previousStatus;
        const details=document.createElement('small');details.textContent=[item.medicine.dosage,item.medicine.frequency].filter(Boolean).join(' • ');
        const selectEl=document.createElement('select');selectEl.setAttribute('aria-label','Status of '+name.textContent);
        selectEl.innerHTML=options(['Continue','Stopped','Completed','Unknown','Not included'],'Select Action');
        row.append(name,previous,details,selectEl);list.appendChild(row);return selectEl;
      });
      root.appendChild(modal);
      let finished=false,timer=null;
      const reviewContext=current();
      const done=result=>{if(finished)return;finished=true;clearInterval(timer);modal.remove();resolve(result);};
      timer=setInterval(()=>{
        if(!root.isConnected||!modal.isConnected||!same(reviewContext,current()))done(null);
        else if(privacy!=='Normal'&&!accessToken()){done(null);status(root,'Sensitive access expired. Review again.','error');}
      },500);
      modal.querySelector('#healthMedicineCancel').onclick=()=>done(null);
      modal.querySelector('#healthMedicineSkip').onclick=()=>done([]);
      modal.querySelector('#healthMedicineApply').onclick=()=>{
        const i=controls.findIndex(el=>!el.value);
        if(i!==-1){showHealthMessage(root,'Select an action for each previous medicine, or choose Skip Review.','error',controls[i]);return;}
        done(items.map((item,index)=>({item,action:controls[index].value})).filter(x=>x.action!=='Not included'));
      };
      modal.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();done(null);}});
      (controls[0]||modal.querySelector('#healthMedicineCancel')).focus();
    });
  }
  function healthEntryFormMarkup(r,selected,profile){
    const attachments='<div class="wide ofa-health-field ofa-health-entry-files"><label>Attachments (PDF / Photos)</label>'+
      '<div class="ofa-health-file-picker ofa-health-profile-picker"><button type="button" id="healthChooseFiles" class="ofa-health-choose-files">Choose File</button><div id="healthAttachments" class="ofa-health-profile-slots"></div></div>'+
      '<span id="healthFileCount">0 files selected</span>'+
      '<input id="healthFiles" type="file" accept="application/pdf,image/jpeg,image/png,image/webp" multiple hidden>'+
      '<small>Max 5 files • Photo 8 MB before compression • PDF 2 MB • 5 MB total saved</small></div>';
    const head=healthLockedMember('healthMember',selected)+
      select('healthType','Record Type',profile?['Health Profile']:TYPES,r.recordType,'Select Type',true,profile||!!r.version)+
      field('healthDate','Record Date',r.recordDate,'date',true);
   if(profile)return '<form id="ofaHealthForm" autocomplete="off"><div class="ofa-health-grid">'+head+

    field('healthTime','Record Time',r.recordTime,'time')+

    '<div id="healthDetails" class="wide"></div>'+

    attachments+

    field('healthDescription','Description',
        r.description,'textarea',false,true)+

    '</div></form>';
    return '<form id="ofaHealthForm" class="ofa-health-simple-entry" autocomplete="off"><div class="ofa-health-grid">'+head+
      select('healthPrivacy','Privacy',['Normal','Sensitive'],r.privacy,null,false)+
      '<div id="healthDetails" class="wide"></div>'+attachments+
      '<details id="healthOptionalRecord" class="ofa-health-optional wide"><summary>Additional Record Details (optional)</summary><div class="ofa-health-grid">'+
      field('healthTime','Record Time',r.recordTime,'time')+field('healthFollow','Follow-up Date',r.followUpDate,'date')+
      field('healthDoctor','Doctor Name',r.doctor)+field('healthFacility','Hospital / Clinic / Lab',r.facility)+
      select('healthCategory','Category',[],r.category,'Select Type first')+select('healthSub','Sub Category',[],r.subCategory,'Select Category first')+
      field('healthDescription','Description',r.description,'textarea',false,true)+'</div></details>'+
      '<details class="ofa-health-optional wide"'+(r.reminder&&r.reminder.enabled?' open':'')+'><summary>Reminder (optional)</summary>'+window.ONEFAMILE_HEALTH_REMINDER.markup()+'</details>'+
      '</div></form>';
  }
  // Primary display only. All schema fields remain editable under optional sections.
  const HEALTH_ENTRY_PRIMARY=Object.freeze({
    'Doctor Consultation':['reason','symptoms','diagnosis','advice'],
    'Health Measurements':[],
    'Lab Tests':[],
    'Diagnostic Tests':['testType','bodyPart','findings','impression'],
    'Prescription':['treatmentCondition'],
    'Hospitalisation':['admission','discharge','reason','diagnosis'],
    'Surgery / Procedure':['name','surgeon','reason','procedure'],
    'Vaccination':['vaccine','dose','nextDose'],
    'Others':['title','remarks']
  });
 function healthEntryFields(type){

    const fields=SCHEMA[type]?.fields||[];

    if(type==='Health Profile'){

        const order=[
            'bloodGroup',
            'dob',
            'height',
            'heightUnit',
            'weight',
            'weightUnit',
            'familyDoctor',
            'conditions',
            'medicines',
            'surgeries',
            'allergies',
            'insurance'
        ];

        return {
            core:order
                .map(k=>fields.find(f=>f.key===k))
                .filter(Boolean)
                .map(f=>({...f,wide:false})),
            more:[]
        };

    }

    const keys=HEALTH_ENTRY_PRIMARY[type];

    return {
        core:keys
            ? fields.filter(f=>keys.includes(f.key))
            : fields,

        more:keys
            ? fields.filter(f=>!keys.includes(f.key))
            : []
    };
}
  function healthEntryRowFields(cfg){
    let order;
    if(cfg.key==='medicines')order=['name','strength','dosage','medicineStatus','startDate','endDate'];
    else if(cfg.key==='testResults')order=['name','value','unit','reference'];
    else return {core:cfg.fields,more:[]};
    return {core:order.map(key=>cfg.fields.find(d=>d.key===key)).filter(Boolean),more:cfg.fields.filter(d=>!order.includes(d.key))};
  }
  // An explicit, read-only request: failure must never prevent normal Save.
  async function healthLoadPreviousMedicines(filters,ctx){
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),15000);
    try{
      const result=await request('healthList',{filters:JSON.stringify(filters)},ctx,controller.signal);
      if(!Array.isArray(result.medicines))throw Error('Previous medicines are unavailable. Enter details manually and press Save.');
      return result.medicines;
    }catch(err){
      if(controller.signal.aborted)throw Error('Previous medicines request timed out. Enter details manually and press Save.');
      throw err;
    }finally{clearTimeout(timer);}
  }
  // V26: new five-type entry layout. Legacy records use their original edit form.
  const HEALTH_V26_TYPES=[
    {memberId:'Doctor Consultation',name:'Doctor Consultation'},
    {memberId:'Health Measurements',name:'Regular Health Measurements'},
    {memberId:'Tests',name:'Tests'},
    {memberId:'Vaccination',name:'Vaccination'},
    {memberId:'Others',name:'Others'}
  ];
  const HEALTH_V26_REPORT_TYPES=[HEALTH_V26_TYPES[0],{memberId:'Prescription',name:'Prescriptions'},HEALTH_V26_TYPES[1],HEALTH_V26_TYPES[2],{memberId:'Hospitalisation',name:'Hospitalisation'},{memberId:'Surgery / Procedure',name:'Surgery / Procedure'},HEALTH_V26_TYPES[3],HEALTH_V26_TYPES[4]];
  const healthV26Logical=t=>['Lab Tests','Diagnostic Tests'].includes(t)?'Tests':t;
  const healthV26Physical=(t,kind)=>t==='Tests'?(['Lab Tests','Diagnostic Tests'].includes(kind)?kind:''):t;
  const healthDisplayType=t=>t==='Health Measurements'?'Regular Health Measurements':t==='Lab Tests'?'Tests – Lab Tests':t==='Diagnostic Tests'?'Tests – Diagnostic Tests':t;
  let healthV26Conditions=null,healthV26ConditionPending=null;
  function healthSetConditions(ctx,conditions){
    if(same(ctx,current())&&Array.isArray(conditions))healthV26Conditions={ctx,items:conditions.filter(x=>typeof x==='string')};
  }
  function healthCurrentConditions(ctx=current()){
    const extra=healthV26Conditions&&same(ctx,healthV26Conditions.ctx)?healthV26Conditions.items:[];
    return HEALTH_CONDITION_OPTIONS.concat(extra.map(x=>[x,x]));
  }
  function healthConditionSelectMarkup(id,label,value='',any=false,wide=false){
    return '<div class="ofa-health-field'+(wide?' wide':'')+'"><label for="'+id+'">'+esc(label)+'</label><select data-v26-condition data-any="'+(any?'true':'false')+'" id="'+id+'" data-value="'+esc(value)+'"></select></div>';
  }
  function healthRefreshConditionSelect(root,ctx){
    root.querySelectorAll('[data-v26-condition]').forEach(el=>{
      const value=el.dataset.value||'',choices=healthCurrentConditions(ctx).map(([v,label])=>({memberId:v,name:label}));
      if(value&&!choices.some(c=>c.memberId===value))choices.push({memberId:value,name:value});
      choices.push({memberId:'__ADD_CONDITION__',name:'+ Add New Condition'});
      el.innerHTML=options(choices,el.dataset.any==='true'?'Any':'Select Condition',value);
      el.value=value;
    });
  }
  async function healthLoadConditions(root,ctx){
    if(healthV26Conditions&&same(ctx,healthV26Conditions.ctx)){healthRefreshConditionSelect(root,ctx);return;}
    if(!healthV26ConditionPending||!same(ctx,healthV26ConditionPending.ctx)){
      healthV26ConditionPending={ctx,promise:request('healthConditions',{},ctx)};
    }
    const task=healthV26ConditionPending;
    try{const res=await task.promise;healthSetConditions(ctx,res.conditions);if(root.isConnected&&same(ctx,current()))healthRefreshConditionSelect(root,ctx);}
    catch(_){/* Built-in choices remain usable. The explicit Add action can report errors. */}
    finally{if(healthV26ConditionPending===task)healthV26ConditionPending=null;}
  }
  function healthBindConditionSelect(root,ctx){
    if(!root.querySelector('[data-v26-condition]'))return;
    healthRefreshConditionSelect(root,ctx);
    root.querySelectorAll('[data-v26-condition]').forEach(el=>{
      el.onchange=()=>{
        if(el.value!=='__ADD_CONDITION__'){el.dataset.value=el.value;return;}
        el.value=el.dataset.value||'';
        if(root.querySelector('.ofa-health-new-condition'))return;
        const modal=document.createElement('div');modal.className='ofa-health-modal ofa-health-new-condition';
        modal.innerHTML='<div class="ofa-health-dialog" role="dialog" aria-modal="true" aria-label="Add New Condition"><h3>Add New Condition</h3><label for="healthNewConditionName">Condition Name</label><input id="healthNewConditionName" type="text" maxlength="120" autocomplete="off"><div class="ofa-health-actions">'+button('healthNewConditionAdd','Add',true)+button('healthNewConditionCancel','Cancel')+'</div></div>';
        root.appendChild(modal);const input=modal.querySelector('input'),add=modal.querySelector('#healthNewConditionAdd'),cancel=modal.querySelector('#healthNewConditionCancel');
        const close=()=>{modal.remove();if(el.isConnected)el.focus();};
        cancel.onclick=close;add.onclick=async()=>{
          const name=input.value.trim().replace(/\s+/g,' ');if(!name||name==='__ADD_CONDITION__'){showHealthMessage(root,'Please enter a Condition Name.','error',input);return;}
          add.disabled=cancel.disabled=true;
          try{
            const res=await request('healthAddCondition',{conditionName:name},ctx);
            if(!root.isConnected||!same(ctx,current())||!modal.isConnected)return;
            if(!res.condition||!Array.isArray(res.conditions))throw Error('Unable to save Condition.');
            healthSetConditions(ctx,res.conditions);el.dataset.value=res.condition;healthRefreshConditionSelect(root,ctx);close();
          }catch(err){if(modal.isConnected){add.disabled=cancel.disabled=false;showHealthMessage(root,err.message,'error',input);}}
        };
        modal.addEventListener('keydown',e=>{if(e.key==='Escape'&&!add.disabled)close();if(e.key==='Enter'&&e.target===input&&!add.disabled){e.preventDefault();add.click();}});
        input.focus();
      };
    });
    healthLoadConditions(root,ctx);
  }
  // V27: member-specific lookup tuples, filtered symmetrically by every other selected field.
  const HEALTH_LOOKUP_KEYS=['doctor','facility','followUpDate','test'];
  const healthLookupNorm=v=>String(v||'').trim().replace(/\s+/g,' ').toLowerCase();
  function healthLookupValues(rows,key,selected){
    const matched=rows.filter(r=>HEALTH_LOOKUP_KEYS.every(k=>k===key||!selected[k]||healthLookupNorm(r[k])===healthLookupNorm(selected[k])));
    const values=new Map();
    for(const r of matched){const value=String(r[key]||'').trim(),norm=healthLookupNorm(value);if(norm&&!values.has(norm))values.set(norm,value);}
    return Array.from(values.values()).sort((a,b)=>key==='followUpDate'?a.localeCompare(b):a.localeCompare(b,undefined,{sensitivity:'base'}));
  }
  function healthLookupOptions(values,key,placeholder,selected=''){
    return options(values.map(v=>({memberId:v,name:key==='followUpDate'?formatHealthDate(v):v})),placeholder,selected);
  }
  async function healthTimedLookup(filters,ctx){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
    try{return await request('healthList',{filters:JSON.stringify(filters)},ctx,controller.signal);}
    catch(err){if(controller.signal.aborted)throw Error('Unable to load saved details. Try again.');throw err;}
    finally{clearTimeout(timer);}
  }
  // V29: one editable field with an attached list button (no separate Saved List control).
  function healthEntryLookupField(id,label,value='',key='doctor',type='text',wide=false){
    const plain=field(id,label,value,type,false,wide);
    const start=plain.indexOf('<input'),control=plain.slice(start,-6);
    return plain.slice(0,start)+'<div class="ofa-health-lookup-picker" data-health-lookup-key="'+key+'" data-health-lookup-input="'+id+'"><div class="ofa-health-lookup-control">'+control+
      '<button type="button" class="ofa-health-lookup-toggle" aria-label="Open '+esc(label)+' list" aria-expanded="false" aria-controls="'+id+'History">▾</button></div>'+
      '<div id="'+id+'History" class="ofa-health-lookup-options" aria-label="'+esc(label)+' suggestions" role="group" hidden></div></div></div>';
  }
  function healthEntryLookupChoices(rows,key,id,active,all=false){
    const matched=healthLookupValues(rows,key,all||['reason','diagnosis','dosage'].includes(key)?{}:active);
    const presets=key==='reason'?HEALTH_REASON_PRESETS:key==='diagnosis'?HEALTH_DIAGNOSIS_PRESETS:key==='dosage'?HEALTH_DOSAGE_PRESETS:key==='test'?(id==='healthDetail_testType'?HEALTH_DIAGNOSTIC_PRESETS:HEALTH_TEST_PRESETS):[];
    const seen=new Set();
    return presets.concat(matched).filter(v=>{const n=healthLookupNorm(v);if(seen.has(n))return false;seen.add(n);return true;});
  }
  let healthOutsideDropdownsBound=false;
  function healthBindOutsideDropdowns(){
    if(healthOutsideDropdownsBound)return;
    healthOutsideDropdownsBound=true;
    const closeOutside=e=>{
      for(const p of document.querySelectorAll('.ofa-health [data-health-lookup-key]')){
        const menu=p.querySelector('.ofa-health-lookup-options');
        if(menu&&!menu.hidden&&!p.contains(e.target))healthCloseEntryLookup(p);
      }
      for(const p of document.querySelectorAll('.ofa-health [data-health-condition-picker]')){
        if(!p.contains(e.target))p._healthCloseCondition?.();
      }
    };
    // Capture also works when other app controls stop a click from bubbling.
    document.addEventListener('pointerdown',closeOutside,true);
    document.addEventListener('click',closeOutside,true);
    document.addEventListener('focusin',closeOutside,true);
  }
  function healthCloseEntryLookup(picker,focus=false){
    const menu=picker.querySelector('.ofa-health-lookup-options'),toggle=picker.querySelector('.ofa-health-lookup-toggle');
    menu.hidden=true;menu.innerHTML='';menu._signature='';toggle.setAttribute('aria-expanded','false');
    picker._lookupQuery='';picker._lookupAll=false;
    if(focus&&!toggle.disabled)toggle.focus();
  }
  function healthBindEntryLookups(root,rows,state={}){
    const items=Array.from(root.querySelectorAll('[data-health-lookup-key]'));
    const gather=()=>{const out={},tests=new Set();for(const el of items){const k=el.dataset.healthLookupKey,input=root.querySelector('#'+el.dataset.healthLookupInput);if(input?.value){if(k==='test')tests.add(input.value.trim());else if(HEALTH_LOOKUP_KEYS.includes(k))out[k]=input.value.trim();}}if(tests.size===1)out.test=[...tests][0];return out;};
    const allowed=()=>!state.canInteract||state.canInteract();
    function refresh(){
      const active=gather();
      for(const el of items){
        const key=el.dataset.healthLookupKey,id=el.dataset.healthLookupInput,input=root.querySelector('#'+id),menu=el.querySelector('.ofa-health-lookup-options');
        if(!input||menu.hidden)continue;
        const linked=healthEntryLookupChoices(rows,key,id,active,false),all=healthEntryLookupChoices(rows,key,id,active,true),query=healthLookupNorm(el._lookupQuery);
        const choices=(el._lookupAll?all:linked).filter(v=>!query||healthLookupNorm(key==='followUpDate'?formatHealthDate(v):v).includes(query));
        const showAll=!el._lookupAll&&all.length>linked.length;
        const signature=JSON.stringify([choices,showAll,el._lookupAll,state.loading,state.error,state.loadLabel]);
        if(menu._signature!==signature){
          menu._signature=signature;
          menu.innerHTML=choices.map(v=>'<button type="button" class="ofa-health-lookup-choice" data-lookup-value="'+esc(v)+'">'+esc(key==='followUpDate'?formatHealthDate(v):v)+'</button>').join('')+
            (!choices.length?'<div class="ofa-health-lookup-hint">'+(state.loading?'Loading saved details…':query?'No matching entries. Continue typing manually.':'No matching saved entries. '+(key==='followUpDate'?'Choose a date directly.':'Enter manually.'))+'</div>':'')+
            (showAll?'<button type="button" class="ofa-health-lookup-choice ofa-health-lookup-action" data-lookup-action="all">Show all saved entries</button>':'')+
            (el._lookupAll?'<button type="button" class="ofa-health-lookup-choice ofa-health-lookup-action" data-lookup-action="linked">Show linked entries</button>':'')+
            (state.error?'<div class="ofa-health-lookup-hint" role="status">'+esc(state.error)+'</div>':'')+
            (state.request?'<button type="button" class="ofa-health-lookup-choice ofa-health-lookup-action" data-lookup-action="load"'+(state.loading?' disabled':'')+'>'+esc(state.loading?'Loading…':state.loadLabel||'Refresh Lists')+'</button>':'');
        }
        const rect=el.getBoundingClientRect();
        menu.classList.toggle('opens-up',window.innerHeight-rect.bottom<Math.min(230,menu.scrollHeight+8)&&rect.top>window.innerHeight-rect.bottom);
      }
    }
    for(const el of items){
      const input=root.querySelector('#'+el.dataset.healthLookupInput),toggle=el.querySelector('.ofa-health-lookup-toggle'),menu=el.querySelector('.ofa-health-lookup-options');
      if(!input)continue;
      function open(){
        if(!allowed())return;
        items.forEach(other=>{if(other!==el)healthCloseEntryLookup(other);});
        el._lookupAll=false;el._lookupQuery='';menu.hidden=false;toggle.setAttribute('aria-expanded','true');refresh();
      }
      toggle.onclick=()=>{if(!allowed())return;if(menu.hidden)open();else healthCloseEntryLookup(el);};
      menu.onclick=e=>{
        const b=e.target.closest('button');if(!b||b.disabled||!allowed())return;e.stopPropagation();
        if(b.dataset.lookupAction==='all'||b.dataset.lookupAction==='linked'){
          el._lookupAll=b.dataset.lookupAction==='all';el._lookupQuery='';refresh();return;
        }
        if(b.dataset.lookupAction==='load'){state.request?.();return;}
        if(b.dataset.lookupValue!==undefined){
          input.value=b.dataset.lookupValue;healthCloseEntryLookup(el);input._healthDateRefresh?.();
          input.dispatchEvent(new Event('change',{bubbles:true}));toggle.focus();refresh();
        }
      };
      input.oninput=()=>{if(!menu.hidden&&input.type!=='date')el._lookupQuery=input.value;refresh();};
      input.onchange=()=>{refresh();if(el.dataset.healthLookupKey==='facility')root.querySelectorAll('[data-v26row]').forEach(row=>row._healthV28Refresh?.());};
      input.onkeydown=e=>{
        if(e.key==='ArrowDown'&&input.type!=='date'&&allowed()){e.preventDefault();if(menu.hidden)open();menu.querySelector('button:not(:disabled)')?.focus();}
        if(e.key==='Enter'&&!menu.hidden&&input.type!=='date'){e.preventDefault();const choice=menu.querySelector('[data-lookup-value]');if(choice&&menu.querySelectorAll('[data-lookup-value]').length===1)choice.click();else healthCloseEntryLookup(el);}
      };
      el.onkeydown=e=>{if(e.key==='Escape'&&!menu.hidden){e.preventDefault();e.stopPropagation();healthCloseEntryLookup(el,true);}};
    }
    healthBindOutsideDropdowns();
    refresh();
  }
  // V28: recording presets, not treatment recommendations.
  const HEALTH_REASON_PRESETS=['Regular Health Check-up','Follow-up Consultation','Fever','Headache','Cough / Cold','Body Pains','Joint Pain','Dizziness','Stomach Pain','BP Check-up','Sugar Check-up','Medicine Review'];
  const HEALTH_DIAGNOSIS_PRESETS=['Not Specified','Hypertension (BP)','Diabetes (Sugar)','Thyroid Disorder','High Cholesterol','Arthritis','Asthma','Allergy','Gastritis'];
  const HEALTH_DOSAGE_PRESETS=['1-0-0','0-1-0','0-0-1','1-0-1','1-1-1','½-0-0','As prescribed'];
  const HEALTH_TEST_PRESETS=['Haemoglobin','WBC','RBC','Platelet Count','Fasting Blood Sugar','Postprandial Blood Sugar','Random Blood Sugar','HbA1c','Creatinine','Urea','Total Cholesterol','HDL','LDL','Triglycerides','TSH','Total T3','Total T4','Free T3','Free T4','Vitamin D (25-OH)','Vitamin B12','Sodium','Potassium','SGOT (AST)','SGPT (ALT)','Urine Routine'];
  const HEALTH_MEASURE_CHOICES=['Blood Pressure (BP)','Pulse','Blood Sugar','Height','Weight','Temperature','SpO₂','Respiratory Rate','Other'];
  const HEALTH_DIAGNOSTIC_PRESETS=['ECG','Echo','X-Ray','Ultrasound','CT Scan','MRI'];
  const HEALTH_CUSTOM_UNIT='__OTHER_UNIT__';
  const healthMeasureKey=name=>{
    const n=healthLookupNorm(name);
    if(n.includes('systolic bp'))return 'systolic';
    if(n.includes('diastolic bp'))return 'diastolic';
    if(n==='bp'||n.includes('blood pressure'))return 'bp';
    if(n.includes('pulse'))return 'pulse';
    if(n.includes('blood sugar'))return 'glucose';
    if(n.includes('temperature'))return 'temp';
    if(n.includes('weight'))return 'weight';
    if(n.includes('height'))return 'height';
    if(n.includes('spo₂')||n.includes('spo2')||n.includes('oxygen saturation'))return 'spo2';
    if(n.includes('respiratory'))return 'resp';
    return '';
  };
  function healthV28MeasureUnits(name){
    const k=healthMeasureKey(name),map={bp:['mmHg'],systolic:['mmHg'],diastolic:['mmHg'],pulse:['bpm'],glucose:['mg/dL','mmol/L'],weight:['kg','lb'],height:['cm','m','in','ft/in'],temp:['°F','°C'],spo2:['%'],resp:['breaths/min']};
    const units=(map[k]||[]).slice();
    if(k==='temp'&&String(name).includes('°C'))units.reverse();
    return units;
  }
  function healthV28TestUnits(name){
    const n=healthLookupNorm(name);
    if(/haemoglobin|hemoglobin|^hb$/.test(n)&&!n.includes('a1c'))return ['g/dL','g/L'];
    if(/hba1c|a1c/.test(n))return ['%','mmol/mol'];
    if(/blood sugar|glucose|fbs|ppbs|rbs/.test(n))return ['mg/dL','mmol/L'];
    if(/cholesterol|triglyceride|^hdl$|^ldl$|^vldl$/.test(n))return ['mg/dL','mmol/L'];
    if(/creatinine/.test(n))return ['mg/dL','µmol/L'];
    if(/urea|bun|uric acid/.test(n))return ['mg/dL','mmol/L'];
    if(/(^wbc$|white blood|platelet|^tlc$)/.test(n))return ['cells/µL','10³/µL','10⁹/L'];
    if(/(^rbc$|red blood)/.test(n))return ['million/µL','10⁶/µL','10¹²/L'];
    if(/tsh/.test(n))return ['µIU/mL','mIU/L'];
    if(/^(t3|total t3)$/.test(n))return ['ng/dL','nmol/L'];
    if(/^(t4|total t4)$/.test(n))return ['µg/dL','nmol/L'];
    if(/^(ft3|free t3)$/.test(n))return ['pg/mL','pmol/L'];
    if(/^(ft4|free t4)$/.test(n))return ['ng/dL','pmol/L'];
    if(/vitamin d/.test(n))return ['ng/mL','nmol/L'];
    if(/vitamin b12/.test(n))return ['pg/mL','pmol/L'];
    if(/sodium|potassium|chloride/.test(n))return ['mmol/L','mEq/L'];
    if(/sgot|sgpt|\b(ast|alt|alp)\b/.test(n))return ['U/L','IU/L'];
    return [];
  }
  // General adult reference only. Do not interpret a result, compare children or propose a treatment target.
  // Numeric references are general screening guides, not treatment/weight targets.
  function healthV29Age(dob,date){
    const valid=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
    if(!valid(dob)||!valid(date)||dob>date)return null;
    const age=Number(date.slice(0,4))-Number(dob.slice(0,4))-(date.slice(5)<dob.slice(5)?1:0);
    return age>=0&&age<=125?age:null;
  }
  function healthV29HeightMeters(value,unit){
    const s=String(value||'').trim(),u=String(unit||'').trim().toLowerCase();let m;
    if(u==='ft/in'){
      const v=s.match(/^(\d+)\s*(?:'|ft|\/|-)\s*(\d+(?:\.\d+)?)\s*(?:"|in)?$/i);
      if(!v||Number(v[2])>=12)return null;
      m=(Number(v[1])*12+Number(v[2]))*.0254;
    }else{
      if(!/^\d+(?:\.\d+)?$/.test(s))return null;
      const n=Number(s);
      m=u==='cm'?n/100:u==='m'?n:u==='in'?n*.0254:NaN;
    }
    return Number.isFinite(m)&&m>=.4&&m<=2.8?m:null;
  }
  function healthV29GlucoseReference(unit,context){
    if(!['mg/dL','mmol/L'].includes(unit))return {text:'',source:'Use the reference for the selected unit from the laboratory or clinician.'};
    const mg=unit==='mg/dL';
    if(context==='Fasting')return {text:mg?'70–99 mg/dL':'3.9–5.5 mmol/L',source:'MedlinePlus – fasting blood glucose general lab reference (8+ hours); not a personal target.'};
    if(context==='Post Meal')return {text:mg?'<140 mg/dL (2 h)':'<7.8 mmol/L (2 h)',source:'NHM – 2-hour post-meal plasma glucose general reference; not a diabetes treatment target or diagnosis. Use only for a 2-hour reading.'};
    if(context==='Random')return {text:mg?'Often ≤125 mg/dL':'Often ≤6.9 mmol/L',source:'MedlinePlus – random blood glucose varies with last meal and timing; no fixed normal range.'};
    return {text:'',source:'Select Fasting, Post Meal (2 hours), or Random. Other contexts require the lab/clinician reference.'};
  }
  function healthV29WeightReference(unit,info={}){
    const age=healthV29Age(info.dob,info.date);
    if(age===null)return {text:'',source:'Date of birth and record date are needed for an age-appropriate reference.'};
    if(age<20)return {text:'',source:'CDC – ages under 20 need age/sex-specific growth assessment; no adult BMI weight range.'};
    const m=healthV29HeightMeters(info.height,info.heightUnit);
    if(!m)return {text:'',source:'Enter Height in this record or use the authorized Health Profile height.'};
    if(!['kg','lb'].includes(unit))return {text:'',source:'Choose kg or lb, or enter the clinician’s reference for another unit.'};
    const multiplier=unit==='lb'?2.20462262185:1;
    const lo=(18.5*m*m*multiplier).toFixed(1),hi=(25*m*m*multiplier).toFixed(1);
    return {text:'≈ '+lo+'–<'+hi+' '+unit,source:'CDC – adult BMI screening category (18.5 to below 25); approximate range, not a weight goal.'+(info.profile?' Sensitive profile details.':' Current record height.'),protected:!!info.profile};
  }

  function healthV28Reference(name,unit,context='',info={}){
    const k=healthMeasureKey(name),u=String(unit||'');
    if(k==='glucose')return healthV29GlucoseReference(u,context);
    if(k==='weight')return healthV29WeightReference(u,info);
    if(k==='bp'&&u==='mmHg')return {text:'Systolic <120 and diastolic <80 mmHg',source:'AHA 2025 – general adult category, not personal target'};
    if(k==='systolic'&&u==='mmHg')return {text:'Systolic <120 mmHg (both BP values matter)',source:'AHA 2025 – general adult category'};
    if(k==='diastolic'&&u==='mmHg')return {text:'Diastolic <80 mmHg (both BP values matter)',source:'AHA 2025 – general adult category'};
    if(k==='temp'&&u==='°F')return {text:'97.7–99.1 °F',source:'MedlinePlus – average healthy adult at rest; varies by measurement site'};
    if(k==='temp'&&u==='°C')return {text:'36.5–37.3 °C',source:'MedlinePlus – average healthy adult at rest; varies by measurement site'};
    if(k==='pulse'&&u==='bpm')return {text:'60–100 bpm',source:'MedlinePlus – average healthy adult at rest'};
    if(k==='resp'&&u==='breaths/min')return {text:'12–18 breaths/min',source:'MedlinePlus – average healthy adult at rest'};
    if(k==='spo2'&&u==='%')return {text:'95–100%',source:'FDA – most healthy individuals; may vary with condition and altitude'};
    return {text:'',source:k==='height'?'No single reference height; depends on age and individual context.':''};
  }
  function healthV28PriorRange(rows,name,facility,unit,date=''){
    if(!name||!facility||!unit)return null;
    return rows.filter(r=>healthLookupNorm(r.test)===healthLookupNorm(name)&&healthLookupNorm(r.facility)===healthLookupNorm(facility)&&String(r.unit||'').trim()===String(unit||'').trim()&&r.reference&&(!r.referenceSource||String(r.referenceSource).startsWith('Entered by user'))&&(!date||!r.recordDate||r.recordDate<=date))
      .sort((a,b)=>String(b.recordDate||'').localeCompare(String(a.recordDate||'')))[0]||null;
  }
  function healthV28UnitMarkup(valueId,unitId,label,value,unit='',choices=[]){
    const list=[...new Set([...choices,...(unit?[unit]:[])])].filter(Boolean),selected=unit||list[0]||'';
    return '<div class="ofa-health-field ofa-health-v28-value-field"><label for="'+valueId+'">'+esc(label)+' / Unit</label><div class="ofa-health-v28-value-unit"><input id="'+valueId+'" type="text" inputmode="text" maxlength="250" value="'+esc(value||'')+'" placeholder="Value"><select id="'+unitId+'" aria-label="'+esc(label)+' unit">'+options(list,'Unit',selected)+'<option value="'+HEALTH_CUSTOM_UNIT+'">Custom…</option></select></div><input id="'+unitId+'Custom" type="text" maxlength="80" placeholder="Custom Unit" hidden></div>';
  }
  function healthV28ReferenceMarkup(prefix,data,wide=true){
    return '<div class="ofa-health-field'+(wide?' wide':'')+'"><label for="'+prefix+'reference">Reference Range</label><input id="'+prefix+'reference" type="text" maxlength="250" value="'+esc(data.reference||'')+'" placeholder="Reference range"><input type="hidden" id="'+prefix+'referenceSource" value="'+esc(data.referenceSource||'')+'"></div><small id="'+prefix+'referenceHint" class="ofa-health-v28-reference-hint wide">'+esc(data.referenceSource||'')+'</small><button type="button" id="'+prefix+'profileReference" class="ofa-health-reference-profile wide" hidden>Use Profile Details</button>';
  }
  function healthV28UnitValue(scope,id){
    const v=val(scope,id);
    return v===HEALTH_CUSTOM_UNIT?val(scope,id+'Custom'):v;
  }
  function healthV28BindUnit(scope,unitId,valueId,onChange){
    const unit=scope.querySelector('#'+unitId),custom=scope.querySelector('#'+unitId+'Custom'),value=scope.querySelector('#'+valueId);
    if(!unit||!custom||!value)return;
    unit.addEventListener('change',()=>{custom.hidden=unit.value!==HEALTH_CUSTOM_UNIT;if(value.value)value.value='';if(unit.value===HEALTH_CUSTOM_UNIT)custom.focus();onChange?.();});
    custom.addEventListener('change',()=>{if(value.value)value.value='';onChange?.();});
  }
  function healthV28MeasurementMarkup(prefix,cfg,data){

    const isLab=cfg.key==='testResults';

    const name=data[isLab?'name':'measurement']||'';

    const nameId=prefix+(isLab?'name':'measurement');

    const choices=isLab
        ? healthV28TestUnits(name)
        : healthV28MeasureUnits(name);

    const title=isLab
        ? healthEntryLookupField(
            nameId,'Test Name',name,'test'
          )
        : select(
            nameId,
            'Measurement',
            HEALTH_MEASURE_CHOICES.concat(
                name&&!HEALTH_MEASURE_CHOICES.includes(name)
                    ? [name]:[]
            ),
            name,
            'Select Measurement'
          );

    const contextMarkup=isLab?'':select(
        prefix+'context',
        'Measurement Context',
        cfg.fields.find(d=>d.key==='context')
            .choices.map(v=>v==='Post Meal'
                ? {memberId:v,name:'Post Meal (2 hours)'}
                : v),
        data.context||'',
        'Optional'
    );

    const firstRow=isLab
        ? title
        : '<div class="ofa-health-measure-pair wide">'+
          title+contextMarkup+'</div>';

    return firstRow+

        healthV28UnitMarkup(
            prefix+'value',
            prefix+'unit',
            isLab?'Result':'Value',
            data.value||'',
            data.unit||'',
            choices
        )+

        healthV28ReferenceMarkup(prefix,data,isLab)+

        field(prefix+'remarks','Notes',
            data.remarks||'','text',false,true);
}
  // V30: strictly identified blood-test examples, matched to the selected unit.
  // Sources: medlineplus.gov/ency/article/003642.htm (CBC), /003647.htm (platelets),
  // /003468.htm (CMP), /003687.htm (T3), /003705.htm (B12),
  // medlineplus.gov/cholesterollevelswhatyouneedtoknow.html (lipids);
  // Oxford University Hospitals NHS Urea & Triglyceride catalogues; CUH NHS Blood tests R-Z (TSH);
  // Mayo Clinic Laboratories T4FT4 adult reference; NIH ODS Vitamin D; NIDDK A1C.
  // Examples are not patient-specific targets, diagnostic rules, or current lab results.
  function healthV30LabReference(name,unit,age=null){
    const n=healthLookupNorm(name),u=String(unit||'').trim();
    const empty=(hint='Enter the reference printed on the current lab report.')=>({text:'',source:'',hint});
    if(typeof age==='number'&&age<20)return empty('Under 20: use age-specific laboratory reference.');
    const make=(text,ref='MedlinePlus',hint='Adult example • Confirm current lab range.')=>text?{text,source:ref+' – general adult example only; age, sex, pregnancy, method and clinical context may change the applicable reference. Confirm the current lab report. Not a treatment target.',hint}:empty();
    const two=(a,b,u1,u2,ref,hint)=>make(u===u1?a:u===u2?b:'',ref,hint);
    const from=(map,ref,hint)=>make(Object.prototype.hasOwnProperty.call(map,u)?map[u]:'',ref,hint);
    const glucose=/^(?:fasting blood sugar|fasting (?:plasma )?glucose|fbs)$/.test(n)?'Fasting':/^(?:postprandial blood sugar|postprandial glucose|ppbs)$/.test(n)?'Post Meal':/^(?:random blood sugar|random (?:plasma )?glucose|rbs)$/.test(n)?'Random':'';
    if(glucose){
      const v=healthV29GlucoseReference(u,glucose);
      return v.text?{...v,hint:glucose==='Random'?'Meal timing varies • No fixed normal range.':glucose==='Post Meal'?'2-hour post-meal • Confirm lab range.':'Fasting 8+ hrs • Confirm lab range.'}:empty();
    }
    if(/^(?:haemoglobin|hemoglobin|hb)$/.test(n))return two('M 13–18; F 12–16 g/dL','M 130–180; F 120–160 g/L','g/dL','g/L','MedlinePlus CBC','Adult sex-specific example • Confirm lab range.');
    if(/^(?:wbc|wbc count|white blood cell count|tlc)$/.test(n))return from({'cells/µL':'4,500–11,000 cells/µL','10³/µL':'4.5–11 ×10³/µL','10⁹/L':'4.5–11 ×10⁹/L'},'MedlinePlus CBC');
    if(/^(?:rbc|rbc count|red blood cell count)$/.test(n))return from({'million/µL':'M 4.6–6.2; F 4.2–5.4 million/µL','10⁶/µL':'M 4.6–6.2; F 4.2–5.4 ×10⁶/µL','10¹²/L':'M 4.6–6.2; F 4.2–5.4 ×10¹²/L'},'MedlinePlus CBC','Adult sex-specific example • Confirm lab range.');
    if(/^(?:platelet|platelets|platelet count)$/.test(n))return from({'cells/µL':'150,000–400,000 cells/µL','10³/µL':'150–400 ×10³/µL','10⁹/L':'150–400 ×10⁹/L'},'MedlinePlus platelet count');
    if(/^(?:hba1c|a1c|hemoglobin a1c|haemoglobin a1c)$/.test(n))return two('<5.7%','<39 mmol/mol','%','mmol/mol','NIDDK A1C screening','General screening category • Not a personal target.');
    if(/^(?:creatinine|serum creatinine|blood creatinine)$/.test(n))return two('0.6–1.3 mg/dL','53–114.9 µmol/L','mg/dL','µmol/L','MedlinePlus CMP','Adult example • Varies with age and muscle mass.');
    if(/^(?:urea|serum urea|blood urea)$/.test(n))return two('≈15–46.8 mg/dL','2.5–7.8 mmol/L','mg/dL','mmol/L','Oxford University Hospitals NHS (serum urea; mg/dL converted)','Serum urea, not BUN • Confirm lab range.');
    if(/^(?:bun|blood urea nitrogen)$/.test(n))return two('6–20 mg/dL','2.14–7.14 mmol/L','mg/dL','mmol/L','MedlinePlus CMP','BUN, not serum urea • Confirm lab range.');
    const lipidHint='Adult desirable category • Not a personal treatment target.';
    if(/^(?:total cholesterol|cholesterol)$/.test(n))return two('<200 mg/dL','≈<5.18 mmol/L','mg/dL','mmol/L','MedlinePlus cholesterol (SI converted)',lipidHint);
    if(/^(?:hdl|hdl cholesterol|hdl-c)$/.test(n))return two('≥60 mg/dL (desirable)','≈≥1.55 mmol/L (desirable)','mg/dL','mmol/L','MedlinePlus cholesterol (SI converted)',lipidHint);
    if(/^(?:ldl|ldl cholesterol|ldl-c)$/.test(n))return two('<100 mg/dL','≈<2.59 mmol/L','mg/dL','mmol/L','MedlinePlus cholesterol (SI converted)',lipidHint);
    if(/^(?:triglyceride|triglycerides)$/.test(n))return two('<150 mg/dL (fasting)','<1.7 mmol/L (fasting)','mg/dL','mmol/L','MedlinePlus / Oxford University Hospitals NHS','Fasting adult example • Confirm lab and meal timing.');
    if(n==='tsh')return two('0.35–5.50 µIU/mL','0.35–5.50 mIU/L','µIU/mL','mIU/L','Cambridge University Hospitals NHS','Adult example • Pregnancy/age may change range.');
    if(/^(?:t3|total t3)$/.test(n))return two('78–158 ng/dL','1.2–2.4 nmol/L','ng/dL','nmol/L','MedlinePlus total T3','Total T3 only • Confirm total/free and lab range.');
    if(/^(?:t4|total t4)$/.test(n))return two('4.5–11.7 µg/dL','≈58–151 nmol/L','µg/dL','nmol/L','Mayo Clinic Laboratories total T4 (SI converted)','Total T4 only • Confirm total/free and lab range.');
    if(/^(?:ft3|free t3)$/.test(n))return two('2.1–4.4 pg/mL','3.2–6.8 pmol/L','pg/mL','pmol/L','MedlinePlus free T3 (pg/mL converted)','Free T3 only • Confirm lab range.');
    if(/^(?:ft4|free t4)$/.test(n))return two('0.9–1.7 ng/dL','≈11.6–21.9 pmol/L','ng/dL','pmol/L','Mayo Clinic Laboratories free T4 (SI converted)','Free T4 only • Confirm lab range.');
    if(/^(?:vitamin d \(25-oh\)|25-oh vitamin d|25\(oh\)d|25-hydroxyvitamin d|25 hydroxy vitamin d)$/.test(n))return two('20–50 ng/mL (general guide)','50–125 nmol/L (general guide)','ng/mL','nmol/L','NIH ODS vitamin D','25-OH D general guide • Confirm lab range.');
    if(n==='vitamin d')return empty('Select Vitamin D (25-OH) if that is the test on the report.');
    if(n==='vitamin b12')return two('299–1,054 pg/mL','219–773 pmol/L','pg/mL','pmol/L','MedlinePlus vitamin B12');
    if(/^(?:sodium|serum sodium)$/.test(n))return from({'mmol/L':'135–145 mmol/L','mEq/L':'135–145 mEq/L'},'MedlinePlus CMP');
    if(/^(?:potassium|serum potassium)$/.test(n))return from({'mmol/L':'3.7–5.2 mmol/L','mEq/L':'3.7–5.2 mEq/L'},'MedlinePlus CMP');
    if(/^(?:chloride|serum chloride)$/.test(n))return from({'mmol/L':'96–106 mmol/L','mEq/L':'96–106 mEq/L'},'MedlinePlus CMP');
    if(/^(?:sgot \(ast\)|sgot|ast)$/.test(n))return from({'U/L':'8–33 U/L','IU/L':'8–33 IU/L'},'MedlinePlus CMP');
    if(/^(?:sgpt \(alt\)|sgpt|alt)$/.test(n))return from({'U/L':'4–36 U/L','IU/L':'4–36 IU/L'},'MedlinePlus CMP');
    if(/^(?:alp|alkaline phosphatase)$/.test(n))return from({'U/L':'20–130 U/L','IU/L':'20–130 IU/L'},'MedlinePlus CMP');
    if(n==='urine routine')return empty('Multiple urine parameters • Use the individual report ranges.');
    return empty();
  }
  function healthV30ReferenceHint(kind,context,info,v,loading=false,profileError=''){
    if(kind==='glucose'){
      if(!v.text)return context?'Use the lab or clinician’s reference.':'Select Fasting, Post Meal or Random.';
      if(context==='Fasting')return 'Fasting 8+ hrs • General range, not a target.';
      if(context==='Post Meal')return '2-hour post-meal • General range, not a target.';
      if(context==='Random')return 'Meal timing varies • No fixed normal range.';
    }
    if(kind==='weight'){
      if(loading)return 'Loading Health Profile details…';
      if(v.text){
        const h=healthV29HeightMeters(info.height,info.heightUnit);
        if(h)return (info.profileHeight?'Profile height: ':'Height: ')+Number((h*100).toFixed(1))+' cm • BMI screening, not a target.';
      }
      if(profileError)return profileError;
      const age=healthV29Age(info.dob,info.date);
      if(age===null)return 'DOB is needed for an age-based reference.';
      if(age<20)return 'Under 20: use age/sex growth assessment.';
      if(!healthV29HeightMeters(info.height,info.heightUnit))return info.sensitive?'Height missing • Enter Height or update Health Profile.':'Enter Height; profile access requires Sensitive mode.';
    }
    return v.source||'Enter a reference only if applicable.';
  }
  function healthV28BindMeasurement(block,prefix,cfg,data,root,lookupRows,preserveSaved=false,weightAccess={}){
    const lab=cfg.key==='testResults',nameId=prefix+(lab?'name':'measurement'),name=block.querySelector('#'+nameId),unit=block.querySelector('#'+prefix+'unit'),custom=block.querySelector('#'+prefix+'unitCustom'),value=block.querySelector('#'+prefix+'value'),ref=block.querySelector('#'+prefix+'reference'),source=block.querySelector('#'+prefix+'referenceSource'),hint=block.querySelector('#'+prefix+'referenceHint'),context=block.querySelector('#'+prefix+'context'),profileButton=block.querySelector('#'+prefix+'profileReference');
    let lastName=healthLookupNorm(name.value),manual=!!ref.value&&(!source.value||source.value.startsWith('Entered by user')),protectedReference=/Sensitive profile/i.test(source.value);
    const setRef=(v,s,h,protectedValue=false)=>{ref.value=v;ref.title=v;source.value=s;hint.textContent=h||s;hint.title=s||h||'';protectedReference=protectedValue;};
    function refresh(allowProfilePrompt=false){
      const current=healthLookupNorm(name.value),facility=val(root,'healthFacility'),date=val(root,'healthDate');
      const nameChanged=current!==lastName;
      if(nameChanged){lastName=current;if(value.value)value.value='';manual=false;setRef('','','');}
      if(protectedReference&&(!weightAccess.permitted?.())){
        manual=false;setRef('','','');
      }
       // V31 - Measurement Context Enable / Disable

// V31 - Measurement Context Layout

if(!lab && context){

    const show=healthMeasureKey(name.value)==='glucose';

    const allowed=show
        ? ['Fasting','Post Meal','Random']
        : [];

    const previous=nameChanged?'':context.value;

    const items=allowed.slice();

    if(previous&&!items.includes(previous))
        items.push(previous);

    const contextOptions=options(
        items.map(v=>v==='Post Meal'
            ? {memberId:v,name:'Post Meal (2 hours)'}
            : v),
        'Optional',
        previous
    );

    if(context._healthContextOptions!==contextOptions){

        context.innerHTML=contextOptions;
        context._healthContextOptions=contextOptions;

    }

    context.value=previous;
    context.disabled=!show;

    context.parentElement.hidden=!show;

    name.parentElement.classList.toggle('wide',!show);

}
      const priorUnit=healthV28UnitValue(block,prefix+'unit'),prevChoice=unit.value;
      const matching=lab?lookupRows().filter(r=>healthLookupNorm(r.test)===current&&facility&&healthLookupNorm(r.facility)===healthLookupNorm(facility)&&r.unit).map(r=>r.unit):[];
      const units=[...new Set([...(lab?healthV28TestUnits(name.value):healthV28MeasureUnits(name.value)),...matching,...(!nameChanged&&priorUnit?[priorUnit]:[])])];
      const chosen=nameChanged?units[0]||'':prevChoice===HEALTH_CUSTOM_UNIT?HEALTH_CUSTOM_UNIT:priorUnit||units[0]||'';
      const opts=options(units,'Unit',chosen)+'<option value="'+HEALTH_CUSTOM_UNIT+'">Custom…</option>';
      if(unit._healthOptions!==opts){unit.innerHTML=opts;unit._healthOptions=opts;}
      unit.value=chosen;unit.title=healthV28UnitValue(block,prefix+'unit');custom.hidden=chosen!==HEALTH_CUSTOM_UNIT;
      if(profileButton)profileButton.hidden=true;
      if(!current){if(!manual)setRef('','','');return;}
      const selected=healthV28UnitValue(block,prefix+'unit'),kind=healthMeasureKey(name.value);
      const info=!lab&&kind==='weight'?weightAccess.info?.()||{}:{};
      if(!lab&&kind==='weight'){
        const age=healthV29Age(info.dob,info.date),needsProfile=(age===null||age>=20&&!healthV29HeightMeters(info.height,info.heightUnit));
        if(needsProfile&&weightAccess.offer?.()){
          profileButton.hidden=false;profileButton.disabled=!!weightAccess.loading?.();
          profileButton.textContent=weightAccess.loading?.()?'Loading…':'Use Profile Details';
          if(!manual&&!ref.value)weightAccess.auto?.(allowProfilePrompt);
        }
      }
      if(manual){hint.textContent=source.value||'Entered reference – confirm for this result and unit.';return;}
      if(lab){
        const prior=healthV28PriorRange(lookupRows(),name.value,facility,selected,date);
        if(prior)setRef(prior.reference,'Previous lab range; verify against current report','Previous range ('+formatHealthDate(prior.recordDate||'')+'). Confirm against current lab report.');
        else{
          const fallback=healthV30LabReference(name.value,selected,weightAccess.memberAge?.());
          setRef(fallback.text,fallback.source,fallback.hint);
        }
      }else{
        const v=healthV28Reference(name.value,selected,context?.value||'',info);
        setRef(v.text,v.text?v.source:'',healthV30ReferenceHint(kind,context?.value||'',info,v,!!weightAccess.loading?.(),weightAccess.error?.()||''),!!v.protected);
      }
    }
    ref.addEventListener('input',()=>{manual=true;ref.title=ref.value;source.value=ref.value?(protectedReference?'Entered by user – based on Sensitive profile details':'Entered by user'):'';hint.textContent=source.value;});
    name.addEventListener('change',()=>{refresh(!lab&&healthMeasureKey(name.value)==='weight');weightAccess.refresh?.();});
    context?.addEventListener('change',()=>{manual=false;setRef('','','');refresh();});
    value.addEventListener('input',()=>{if(!lab&&healthMeasureKey(name.value)==='height')weightAccess.refresh?.();});
    healthV28BindUnit(block,prefix+'unit',prefix+'value',()=>{manual=false;setRef('','','');refresh();weightAccess.refresh?.();});
    if(profileButton)profileButton.onclick=()=>weightAccess.request?.();
    block._healthV28Refresh=(allowProfilePrompt=false)=>refresh(allowProfilePrompt===true);
    // Keep previously saved references until the user changes context or unit. Protected
    // sources cannot be copied into Normal records via an automatic reference.
    if(data.reference&&preserveSaved){manual=true;hint.textContent=data.referenceSource||'Previously recorded reference – confirm for this result.';}
    refresh();
  }

  function healthV26FileMarkup(id,title){
    return '<div class="ofa-health-field wide ofa-health-v26-file"><label>'+esc(title)+'</label><div class="ofa-health-file-picker ofa-health-profile-picker"><button type="button" id="'+id+'Choose" class="ofa-health-choose-files">Choose File</button><div id="'+id+'Slots" class="ofa-health-profile-slots"></div></div><input id="'+id+'Input" type="file" accept="application/pdf,image/jpeg,image/png,image/webp" multiple hidden><small id="'+id+'Count">0 files selected</small></div>';
  }
 function healthV26RowFields(cfg){

    const keys=cfg.key==='medicines'
        ? ['name','condition','dosage',
           'medicineChange','startDate','endDate']

        : cfg.key==='testResults'
        ? ['name','value','unit','reference',
           'remarks','referenceSource']

        : ['measurement','value','unit','context',
           'reference','remarks','referenceSource'];

    return keys.map(k=>cfg.fields.find(f=>f.key===k))
        .filter(Boolean);
}


function healthMedicineActionSpec(data={}){

    const items=[

        {
            memberId:'First Medicine',
            name:'First Medicine',
            change:'First Medicine',
            status:'New'
        },

        {
            memberId:'In Addition To',
            name:'In Addition To',
            change:'In Addition To',
            status:'New'
        },

        {
            memberId:'Replacement',
            name:'Replacement',
            change:'Replacement',
            status:'New'
        },

        {
            memberId:'Continue',
            name:'Continue',
            change:'Continue',
            status:'Continue'
        },

        {
            memberId:'Stop',
            name:'Stopped',
            change:'Stop',
            status:'Stopped'
        },

        {
            memberId:'Completed',
            name:'Completed',
            change:'',
            status:'Completed'
        }

    ];

    const change=String(data.medicineChange||'');
    const status=String(data.medicineStatus||'');

    let selected=items.find(
        x=>x.change===change&&x.status===status
    )?.memberId||'';

    if(!selected&&(change||status)){

        selected='__RECORDED__';

        items.push({
            memberId:selected,
            name:(change||status)+' (Recorded)',
            change,
            status
        });

    }

    return {items,selected};

}


function healthMedicineActionMarkup(prefix,data){

    const spec=healthMedicineActionSpec(data);

    const hidden=
        '<input type="hidden" style="display:none!important" id="'+
        prefix+'medicineChange" value="'+
        esc(data.medicineChange||'')+'">'+

        '<input type="hidden" style="display:none!important" id="'+
        prefix+'medicineStatus" value="'+
        esc(data.medicineStatus||'')+'">';

    return select(
        prefix+'medicineAction',
        'Medicine Status / Change',
        spec.items,
        spec.selected,
        'Select'
    ).replace('</div>',hidden+'</div>');

}
  function healthV26DetailsMarkup(type,data,r){
    const df=(key,label,kind='text',wide=false)=>field('healthDetail_'+key,label,data[key]||'',kind,false,wide);
    if(type==='Doctor Consultation')return '<div class="ofa-health-v26-block"><div class="ofa-health-grid">'+
      healthEntryLookupField('healthDoctor','Doctor Name',r.doctor,'doctor')+healthEntryLookupField('healthFacility','Hospital / Clinic',r.facility,'facility')+
      healthEntryLookupField('healthDetail_reason','Reason / Condition',data.reason||'','reason')+healthEntryLookupField('healthDetail_diagnosis','Diagnosis',data.diagnosis||'','diagnosis')+df('advice',"Doctor’s Advice",'textarea',true)+'</div></div>'+
      '<div class="ofa-health-v26-block"><h3>Prescription (Optional)</h3><div id="healthV26Rows"></div>'+
      healthV26FileMarkup('v26Main','Prescription – Photos / PDF')+button('healthV26AddRow','+ Add Medicine')+'</div>'+
      '<div class="ofa-health-v26-block"><div class="ofa-health-grid">'+select('healthDetail_hospitalised','Hospitalisation',['No','Yes'],data.hospitalised||'No',null)+select('healthDetail_procedureDone','Surgery / Procedure',['No','Yes'],data.procedureDone||'No',null)+'</div>'+
      '<div id="healthV26Admission" class="ofa-health-grid" hidden>'+df('admission','Admission Date','date')+df('discharge','Discharge Date','date')+df('treatment','Treatment Details','textarea',true)+'</div>'+
      '<div id="healthV26Procedure" class="ofa-health-grid" hidden>'+df('procedureName','Surgery / Procedure Name')+df('procedureDate','Procedure Date','date')+df('surgeon','Surgeon Name','text',true)+df('procedureDetails','Procedure Details','textarea',true)+'</div>'+
      '<div id="healthV26HospitalDocs" hidden>'+healthV26FileMarkup('v26Hospital','Discharge / Procedure – Photos / PDF')+'</div></div>';
    let body='';
    if(type==='Health Measurements')body='<div id="healthV26Rows"></div>'+button('healthV26AddRow','+ Add Measurement');
    if(type==='Lab Tests')body='<div class="ofa-health-grid">'+healthEntryLookupField('healthFacility','Lab / Hospital',r.facility,'facility','text',true)+'</div><div id="healthV26Rows"></div>'+button('healthV26AddRow','+ Add Test');
    if(type==='Diagnostic Tests')body='<div class="ofa-health-grid">'+healthEntryLookupField('healthFacility','Hospital / Lab',r.facility,'facility','text',true)+healthEntryLookupField('healthDetail_testType','Test Type',data.testType||'','test')+df('bodyPart','Body Part')+df('impression','Result / Impression','textarea',true)+'</div>';
    if(type==='Vaccination')body='<div class="ofa-health-grid">'+df('vaccine','Vaccine Name')+df('dose','Dose Number')+healthEntryLookupField('healthFacility','Vaccination Centre',r.facility,'facility')+df('nextDose','Next Dose Date','date')+'</div>';
    if(type==='Others')body='<div class="ofa-health-grid">'+df('title','Title','text',true)+'</div>';
    return '<div class="ofa-health-v26-block">'+body+healthV26FileMarkup('v26Main','Attachments – Photos / PDF')+'</div>';
  }
  function healthV26Markup(r,selected){
    const logical=healthV26Logical(r.recordType),kind=logical==='Tests'?r.recordType:'Lab Tests';
    return '<form id="ofaHealthForm" class="ofa-health-v26" autocomplete="off"><div class="ofa-health-v26-block ofa-health-v26-head"><div class="ofa-health-grid">'+
      healthLockedMember('healthMember',selected)+select('healthPrivacy','Privacy',['Normal','Sensitive'],r.privacy,null)+
      select('healthV26Type','Record Type',HEALTH_V26_TYPES,logical,'Select Record Type',true,!!r.version)+field('healthDate','Record Date',r.recordDate,'date',true)+'</div></div>'+
      '<div id="healthV26Content" hidden><div id="healthV26TestKind" class="ofa-health-v26-tests" hidden>'+
      ['Lab Tests','Diagnostic Tests'].map(t=>'<label><input type="radio" name="healthV26TestKind" value="'+t+'"'+(t===kind?' checked':'')+(r.version?' disabled':'')+'><span>'+t+'</span></label>').join('')+'</div>'+
      '<div id="healthV26Details"></div><div class="ofa-health-v26-block ofa-health-grid">'+field('healthDescription','Remarks / Notes',r.description,'textarea',false,true)+healthEntryLookupField('healthFollow','Follow-up Date',r.followUpDate,'followUpDate','date',true)+'</div>'+
      '<div class="ofa-health-v26-block">'+window.ONEFAMILE_HEALTH_REMINDER.markup()+'</div><small class="ofa-health-v26-limit">Max 5 files per record • 2 MB per saved file • 5 MB total</small></div></form>';
  }
  function healthV26Section(item,physical){
    if(physical!=='Doctor Consultation')return 'General';
    return item.section==='Hospital'?'Hospital':'Prescription';
  }
  async function openHealthEntryV26(existing=null,members=null,fromReports=false){
    const ctx=current(),selected=selectedHealthMember(ctx);if(!selected||existing&&existing.memberId!==selected.memberId){openMenu();return;}
    const r=existing||blank(selected.memberId,false);
    const root=page(r.version?'Edit Health Record':'Add Health','',actions([button('healthBack','Back'),button('healthHome','Home')]));nav(root);
    try{
      members=members||cachedHealthMembers(ctx)||await loadMembers(root,ctx);if(!root.isConnected||!same(ctx,current()))return;
      if(!members.some(m=>m.memberId===selected.memberId)){rememberHealthMember(ctx,null);openMenu();return;}
      root.querySelector('.ofa-health-panel').innerHTML=healthV26Markup(r,selected);
      root.querySelector('.ofa-health-actions').outerHTML=actions([button('healthSave','Save',true),button('healthReset','Reset'),button('healthBack','Back'),button('healthHome','Home')]);nav(root);
      if(fromReports)bind(root,'healthBack',()=>openReports());
      const q=id=>root.querySelector('#'+id),form=q('ofaHealthForm'),typeChoice=q('healthV26Type'),details=q('healthV26Details'),content=q('healthV26Content'),testKind=q('healthV26TestKind');
      const isHere=()=>root.isConnected&&same(ctx,current());
      const physical=()=>healthV26Physical(typeChoice.value,root.querySelector('[name=healthV26TestKind]:checked')?.value);
      let activeType='',rowId=0,busy=false,kept=(r.attachments||[]).slice(),pending=[],snapshot={doctor:r.doctor,facility:r.facility};
      let lookupRows=[],normalLookupRows=[],lookupSeq=0,lookupSensitive=false,lookupLoading=false,lookupError='',normalLoaded=false;
      let profileData=null,profileSeq=0,profileLoading=false,profileTried=false,profileError='';
      const registryDob=members.find(m=>m.memberId===selected.memberId)?.dob||selected.dob||'';
      const sensitive=()=>val(root,'healthPrivacy')==='Sensitive';
      const profilePermitted=()=>sensitive()&&!!accessToken();
      function refreshMeasurements(allowProfilePrompt=false){if(isHere())root.querySelectorAll('[data-v26row]').forEach(row=>row._healthV28Refresh?.(allowProfilePrompt===true));}
      function clearProfile(){profileSeq++;profileData=null;profileLoading=false;profileTried=false;profileError='';}
      function dropExpired(){
        if(lookupSensitive&&!accessToken()){lookupSeq++;lookupSensitive=false;lookupLoading=false;lookupRows=normalLookupRows;lookupError='';}
        if(profileData&&!profilePermitted())clearProfile();
      }
      function refreshEntryLookups(){
        if(!isHere())return;
        dropExpired();
        healthBindEntryLookups(root,lookupRows,{
          loading:lookupLoading,error:lookupError,loadLabel:sensitive()&&!lookupSensitive?'Load Sensitive Lists':'Refresh Lists',
          canInteract:()=>{if(!isHere()||busy||root.querySelector('.ofa-health-modal'))return false;if(lookupSensitive&&!accessToken()){refreshEntryLookups();return false;}return true;},
          request:()=>loadEntryLookup(sensitive())
        });refreshMeasurements();
      }
      async function loadEntryLookup(loadSensitive=false){
        if(!isHere()||busy||lookupLoading||root.querySelector('.ofa-health-modal'))return;
        const seq=++lookupSeq;lookupLoading=true;lookupError='';refreshEntryLookups();
        try{
          if(loadSensitive)await ensureAccess(root);
          if(!isHere()||seq!==lookupSeq)return;
          const res=await healthTimedLookup({lookup:true,memberId:selected.memberId,privacy:loadSensitive?'All':'Normal'},ctx);
          if(!isHere()||seq!==lookupSeq||loadSensitive&&(!accessToken()||!sensitive()))return;
          lookupRows=Array.isArray(res.lookup)?res.lookup:[];
          lookupSensitive=loadSensitive;if(!loadSensitive){normalLookupRows=lookupRows;normalLoaded=true;}
        }catch(err){if(isHere()&&seq===lookupSeq)lookupError=err.message||'Unable to load saved details.';}
        finally{if(isHere()&&seq===lookupSeq){lookupLoading=false;refreshEntryLookups();}}
      }
      function currentHeight(){
        let result=null;
        for(const row of details.querySelectorAll('[data-v26row]')){
          const prefix='v26row'+row.dataset.v26row+'_';
          if(healthMeasureKey(val(row,prefix+'measurement'))!=='height')continue;
          const h=val(row,prefix+'value'),u=healthV28UnitValue(row,prefix+'unit');
          if(healthV29HeightMeters(h,u))result={height:h,heightUnit:u};
        }
        return result;
      }
      function weightInfo(){
        const date=val(root,'healthDate'),local=currentHeight(),profile=profilePermitted()&&profileData&&(!profileData.recordDate||profileData.recordDate<=date)?profileData:null;
        const fromProfileDob=!registryDob&&!!profile?.dob,fromProfileHeight=!local&&!!profile?.height;
        return {date,dob:registryDob||profile?.dob||'',height:local?.height||profile?.height||'',heightUnit:local?.heightUnit||profile?.heightUnit||'',profile:fromProfileDob||fromProfileHeight,profileHeight:fromProfileHeight,sensitive:sensitive()};
      }
      async function loadWeightProfile(auto=false,allowPin=false){
        if(!isHere()||busy||!sensitive()||profileLoading||root.querySelector('.ofa-health-modal')||auto&&(profileTried||!accessToken()&&!allowPin))return;
        const seq=++profileSeq;profileLoading=true;profileTried=true;profileError='';refreshMeasurements();
        try{
          if(!accessToken())await ensureAccess(root);
          if(!isHere()||seq!==profileSeq||!profilePermitted())return;
          const res=await healthTimedLookup({profile:true,privacy:'Sensitive',memberId:selected.memberId},ctx);
          if(!isHere()||seq!==profileSeq||!profilePermitted())return;
          if(!Array.isArray(res.records)||res.records.length>1)throw Error('Unable to read a unique Health Profile.');
          const p=res.records[0],d=p?.details||{};
          profileData={recordDate:p?.recordDate||'',height:d.height||'',heightUnit:d.heightUnit||'cm',dob:d.dob||''};
          if(!profileData.height&&!currentHeight())profileError='No profile height saved. Enter Height or update Health Profile.';
          else if(!registryDob&&!profileData.dob)profileError='No DOB saved. Update Health Profile.';
          else if(profileData.recordDate&&profileData.recordDate>val(root,'healthDate')&&!currentHeight())profileError='Profile height was saved after this record date. Enter Height for this date.';
        }catch(err){if(isHere()&&seq===profileSeq)profileError=err.message||'Unable to load profile.';}
        finally{if(isHere()&&seq===profileSeq){profileLoading=false;refreshMeasurements();if(profileError&&!auto)status(root,profileError,'error');}}
      }
      const weightAccess={info:weightInfo,memberAge:()=>healthV29Age(registryDob,val(root,'healthDate')),permitted:profilePermitted,offer:()=>sensitive(),loading:()=>profileLoading,error:()=>profileError,auto:(allowPin=false)=>{if(sensitive()&&!profileTried&&!profileLoading&&(profilePermitted()||allowPin))loadWeightProfile(true,allowPin);},request:()=>loadWeightProfile(false),refresh:refreshMeasurements};

      const reminder=window.ONEFAMILE_HEALTH_REMINDER.bind(root,r.reminder||{});
      const previews=new Map();
      const closePreview=item=>{const entry=previews.get(item);if(entry){entry.dead=true;if(entry.url)URL.revokeObjectURL(entry.url);previews.delete(item);}};
      const timer=setInterval(()=>{if(!isHere()){clearInterval(timer);for(const item of previews.keys())closePreview(item);}else if(r.privacy==='Sensitive'&&!accessToken()){for(const item of kept)closePreview(item);root.querySelectorAll('[data-v26-saved-preview]').forEach(img=>img.remove());}if(lookupSensitive&&!accessToken()||profileData&&!profilePermitted()){dropExpired();refreshEntryLookups();}},1000);
      function addRow(cfg,data={}){
        const list=q('healthV26Rows');if(!list)return;
        if(list.children.length>=20){status(root,'Maximum 20 rows.','error');return;}
        const n=++rowId,block=document.createElement('div');block.dataset.v26row=String(n);block.className='ofa-health-v26-row';
        const prefix='v26row'+n+'_';
const fields=cfg.key==='medicines'

    ? healthV26RowFields(cfg).map(d=>{

        if(d.key==='condition')
            return healthConditionSelectMarkup(
                prefix+'condition',
                d.label,
                data.condition||''
            );

        if(d.key==='dosage')
            return healthEntryLookupField(
                prefix+'dosage',
                d.label,
                data.dosage||'',
                'dosage'
            );

        if(d.key==='medicineChange')
            return healthMedicineActionMarkup(
                prefix,data
            );

        return dynamicField(
            {...d,required:false},
            prefix+d.key,
            data[d.key]||''
        );

    }).join('')

    : healthV28MeasurementMarkup(prefix,cfg,data);    
         const replacement=cfg.key==='medicines'?'<div class="ofa-health-field wide ofa-health-v27-replacement" hidden><label>Medicines to Replace</label>'+button(prefix+'chooseReplacement','Select Medicines to Replace')+'<small data-v27-replacement-names></small></div>':'';
        block._v27Replaces=Array.isArray(data.replaces)?data.replaces.slice():[];
        block.innerHTML='<div class="ofa-health-detail-head"><strong'+(cfg.key==='testResults'?' style="color:#18864b"':'')+'>'+esc(cfg.label)+'</strong><button type="button" class="ofa-health-remove">Remove</button></div><div class="ofa-health-grid">'+fields+replacement+'</div>';
        block.querySelector('button').onclick=()=>{if(!busy){block.remove();refreshEntryLookups();}};list.appendChild(block);syncHealthDates(block);healthBindConditionSelect(root,ctx);refreshEntryLookups();
        if(cfg.key==='medicines')bindMedicineChange(block,prefix);else healthV28BindMeasurement(block,prefix,cfg,data,root,()=>lookupRows,!!r.version,weightAccess);
      }
      function medicineChangeLabel(block){
        const e=block.querySelector('[data-v27-replacement-names]');
        if(e)e.textContent=(block._v27Replaces||[]).join(', ')||'No medicines selected';
      }
      function resetReplacements(){
        details.querySelectorAll('[data-v26row]').forEach(block=>{block._v27Replaces=[];medicineChangeLabel(block);});
      }
      function bindMedicineChange(block,prefix){

    const change=block.querySelector('#'+prefix+'medicineChange'),

          state=block.querySelector('#'+prefix+'medicineStatus'),

          action=block.querySelector('#'+prefix+'medicineAction'),

          cond=block.querySelector('#'+prefix+'condition'),

          wrap=block.querySelector('.ofa-health-v27-replacement'),

          choose=block.querySelector('#'+prefix+'chooseReplacement');


    const choices=healthMedicineActionSpec({

        medicineChange:change.value,

        medicineStatus:state.value

    }).items;


    const sync=()=>{

        wrap.hidden=change.value!=='Replacement';

        if(wrap.hidden)
            block._v27Replaces=[];

        medicineChangeLabel(block);

    };


    action.onchange=()=>{

        const item=choices.find(
            x=>x.memberId===action.value
        );

        change.value=item?.change||'';

        state.value=item?.status||'';

        block._v27Replaces=[];

        sync();

    };
        // Preserve the condition picker, and invalidate a replacement selected for a different condition.
        cond.addEventListener('change',()=>{if(cond.value!=='__ADD_CONDITION__'){block._v27Replaces=[];medicineChangeLabel(block);}});
        choose.onclick=async()=>{
          if(busy||choose.disabled||root.querySelector('.ofa-health-modal'))return;
          const condition=cond.value,date=val(root,'healthDate'),privacy=val(root,'healthPrivacy'),name=val(block,prefix+'name');
          if(!condition||!date||!name){status(root,'Enter Medicine Name, Treatment / Condition and Record Date first.','error');return;}
          choose.disabled=true;
          try{
            // Explicitly opening existing Sensitive medicine names requires the passcode; ordinary Add / Continue / Stop never loads them.
            if(privacy==='Sensitive')await ensureAccess(root);
            if(!isHere()||!block.isConnected)return;
            status(root,'Loading existing medicines…');
            const res=await healthTimedLookup({replacementChoices:true,privacy,memberId:selected.memberId,treatmentCondition:condition,to:date,excludeRecordId:r.version?r.recordId:''},ctx);
            if(!isHere()||!block.isConnected||date!==val(root,'healthDate')||privacy!==val(root,'healthPrivacy')||condition!==cond.value||change.value!=='Replacement'||privacy==='Sensitive'&&!accessToken())return;
            status(root,'');
            const optionsList=(Array.isArray(res.choices)?res.choices:[]).filter(x=>healthLookupNorm(x.name)!==healthLookupNorm(name));
            if(!optionsList.length){status(root,'No active medicines found for this condition, date and privacy.','error');return;}
            const modal=document.createElement('div');modal.className='ofa-health-modal ofa-health-v27-replace-dialog';
            modal.innerHTML='<div class="ofa-health-dialog" role="dialog" aria-modal="true" aria-label="Select Medicines to Replace"><h3>Select Medicines to Replace</h3><div class="ofa-health-v27-choice-list">'+optionsList.map((x,i)=>'<label><input type="checkbox" data-v27-index="'+i+'"'+(block._v27Replaces.includes(x.name)?' checked':'')+'><span>'+esc(x.name)+' <small>'+esc(formatHealthDate(x.recordDate))+'</small></span></label>').join('')+'</div><div class="ofa-health-actions">'+button('v27ReplaceApply','Select',true)+button('v27ReplaceClose','Close')+'</div></div>';
            root.appendChild(modal);
            let expiry;const close=()=>{clearInterval(expiry);modal.remove();if(choose.isConnected)choose.focus();};
            modal.querySelector('#v27ReplaceClose').onclick=close;
            modal.querySelector('#v27ReplaceApply').onclick=()=>{
              if(privacy==='Sensitive'&&!accessToken()){close();return;}
              const selectedNames=Array.from(modal.querySelectorAll('[data-v27-index]:checked')).map(cb=>optionsList[Number(cb.dataset.v27Index)].name);
              if(!selectedNames.length||selectedNames.length>20){status(root,'Select 1 to 20 medicines to replace.','error');return;}
              block._v27Replaces=selectedNames;medicineChangeLabel(block);close();
            };
            modal.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
            expiry=setInterval(()=>{if(!isHere()||!modal.isConnected||privacy==='Sensitive'&&!accessToken())close();},500);
          }catch(err){if(isHere())status(root,err.message,'error');}finally{if(choose.isConnected)choose.disabled=false;}
        };
        sync();
      }
      function readDetails(t){
        const s=SCHEMA[t],o={entryVersion:'28'};
        if(!s)return o;
        s.fields.forEach(d=>o[d.key]=val(root,'healthDetail_'+d.key));
        if(s.rows)o[s.rows.key]=Array.from(details.querySelectorAll('[data-v26row]')).map(row=>{
          const out={},prefix='v26row'+row.dataset.v26row+'_';s.rows.fields.forEach(d=>out[d.key]=val(row,prefix+d.key));
          if(['Health Measurements','Lab Tests'].includes(t)){
            out.unit=healthV28UnitValue(row,prefix+'unit');
            if(!out.measurement&&!out.name&&!out.value&&!out.context&&!out.remarks)return {};
          }
          if(t==='Doctor Consultation'&&out.medicineChange==='Replacement')out.replaces=(row._v27Replaces||[]).slice();
          return out;
        }).filter(healthEnteredValue);
        if(t==='Doctor Consultation'){
          if(o.hospitalised!=='Yes'){o.admission='';o.discharge='';o.treatment='';}
          if(o.procedureDone!=='Yes'){o.procedureName='';o.procedureDate='';o.surgeon='';o.procedureDetails='';}
        }
        return o;
      }
      function updateAdmission(){
        if(activeType!=='Doctor Consultation')return;
        q('healthV26Admission').hidden=val(root,'healthDetail_hospitalised')!=='Yes';
        q('healthV26Procedure').hidden=val(root,'healthDetail_procedureDone')!=='Yes';
        const docs=kept.concat(pending).some(a=>a.section==='Hospital');
        q('healthV26HospitalDocs').hidden=q('healthV26Admission').hidden&&q('healthV26Procedure').hidden&&!docs;
      }
      function confirmRemove(entry){
        if(busy||root.querySelector('.ofa-health-confirm-remove'))return;
        const dialog=document.createElement('div');dialog.className='ofa-health-modal ofa-health-confirm-remove';
        dialog.innerHTML='<div class="ofa-health-dialog" role="dialog" aria-modal="true" aria-label="Remove File"><h3>Remove File?</h3><div>Are you sure you want to remove this file?</div><div class="ofa-health-actions">'+button('v26RemoveYes','Yes',true)+button('v26RemoveNo','No')+'</div></div>';
        root.appendChild(dialog);dialog.querySelector('#v26RemoveNo').onclick=()=>dialog.remove();dialog.querySelector('#v26RemoveYes').onclick=()=>{dialog.remove();if(!isHere()||busy)return;closePreview(entry.source);if(entry.saved)kept=kept.filter(a=>a!==entry.source);else pending=pending.filter(a=>a!==entry.source);renderFiles();};
      }
      function preview(entry){
        const key=entry.source,old=previews.get(key);if(old)return old.promise;
        if(entry.saved&&r.privacy==='Sensitive'&&!accessToken())return Promise.resolve('');
        const cache={dead:false,url:''};previews.set(key,cache);
        cache.promise=(async()=>{try{
          const blob=entry.saved?healthBlobFromResponse(await request('healthAttachment',{recordId:r.recordId,attachmentId:key.id},ctx)):key.file;
          const thumb=blob.type==='application/pdf'?await healthPdfThumbnail(blob):blob;
          if(cache.dead||!isHere()||entry.saved&&r.privacy==='Sensitive'&&!accessToken())return '';
          cache.url=URL.createObjectURL(thumb);return cache.url;
        }catch(_){return '';}})();return cache.promise;
      }
      function renderFiles(){
        const all=[...kept.map(source=>({source,saved:true,name:source.name,mime:source.mime,group:healthV26Section(source,activeType)})),...pending.map(source=>({source,saved:false,name:source.file.name,mime:source.file.type,group:healthV26Section(source,activeType)}))];
        for(const [id,group] of [['v26Main',activeType==='Doctor Consultation'?'Prescription':'General'],['v26Hospital','Hospital']]){
          const list=q(id+'Slots');if(!list)continue;
          const files=all.filter(x=>x.group===group);q(id+'Count').textContent=files.length+' file(s) selected';list.replaceChildren();
          for(let i=0;i<5;i++){
            const entry=files[i],slot=document.createElement('div');slot.className='ofa-health-profile-slot'+(entry?' filled':'');
            if(entry){
              const label=document.createElement(entry.saved?'button':'div');label.className='ofa-health-profile-slot-label';label.title=entry.name;
              const tag=document.createElement('span');tag.className='ofa-health-slot-fallback';tag.textContent=entry.mime==='application/pdf'?'PDF':'Photo';label.appendChild(tag);
              if(entry.saved){label.type='button';label.onclick=()=>{if(!busy)openHealthAttachment(root,r,entry.source,ctx);};}
              const x=document.createElement('button');x.type='button';x.className='ofa-health-profile-slot-remove';x.textContent='×';x.title='Remove '+entry.name;x.setAttribute('aria-label','Remove '+entry.name);x.onclick=()=>confirmRemove(entry);slot.append(label,x);
              preview(entry).then(url=>{if(!url||!slot.isConnected||!isHere()||entry.saved&&r.privacy==='Sensitive'&&!accessToken())return;const img=document.createElement('img');img.src=url;img.alt=entry.mime==='application/pdf'?'PDF preview':'Photo preview';if(entry.saved)img.dataset.v26SavedPreview='true';img.onerror=()=>img.remove();label.appendChild(img);});
            }
            list.appendChild(slot);
          }
        }
        updateAdmission();
      }
      function bindFilePicker(id,section){
        const choose=q(id+'Choose'),input=q(id+'Input');if(!choose||!input)return;
        choose.onclick=()=>{if(!busy)input.click();};
        input.onchange=async e=>{
          const files=Array.from(e.target.files||[]);input.value='';if(!files.length||busy||!isHere())return;
          if(kept.length+pending.length+files.length>5){status(root,'Maximum 5 files in total per record.','error');return;}
          if(files.some(f=>!HEALTH_ATTACHMENT_TYPES.includes(f.type)||!f.size||f.size>(f.type==='application/pdf'?HEALTH_FILE_LIMIT:HEALTH_PHOTO_INPUT_LIMIT))){status(root,'Choose photos up to 8 MB, or PDF files up to 2 MB.','error');return;}
          busy=true;const controls=Array.from(root.querySelectorAll('button,input,select,textarea')),old=controls.map(x=>x.disabled);controls.forEach(x=>x.disabled=true);
          try{status(root,'Preparing attachments…');const prepared=[];for(const f of files){prepared.push({file:await compressHealthPhoto(f),section});if(!isHere())return;}
            const next=pending.concat(prepared);if(next.some(x=>x.file.size>HEALTH_FILE_LIMIT)||next.reduce((n,x)=>n+x.file.size,0)+kept.reduce((n,x)=>n+Number(x.size||0),0)>HEALTH_TOTAL_LIMIT)throw Error('Maximum 2 MB per saved file and 5 MB total.');
            pending=next;renderFiles();status(root,'');
          }catch(err){if(isHere())status(root,err.message,'error');}finally{busy=false;controls.forEach((x,i)=>x.disabled=old[i]);}
        };
      }
      const drafts={};
      function syncType(initial=false){
        const t=physical();content.hidden=!t;testKind.hidden=typeChoice.value!=='Tests';
        if(activeType&&!initial){drafts[activeType]={details:readDetails(activeType),doctor:val(root,'healthDoctor'),facility:val(root,'healthFacility')};}
        if(!t||!SCHEMA[t]){details.replaceChildren();activeType='';return;}
        activeType=t;const saved=initial?{details:r.details||{},doctor:r.doctor,facility:r.facility}:drafts[t]||{details:{},doctor:'',facility:''};
        details.innerHTML=healthV26DetailsMarkup(t,saved.details,saved);const schema=SCHEMA[t];
        if(schema.rows&&q('healthV26Rows')){
          const list=saved.details[schema.rows.key];(Array.isArray(list)&&list.length?list:[{}]).forEach(row=>addRow(schema.rows,row));
          q('healthV26AddRow').onclick=()=>addRow(schema.rows);
        }
        if(t==='Doctor Consultation'){q('healthDetail_hospitalised').onchange=updateAdmission;q('healthDetail_procedureDone').onchange=updateAdmission;}
        bindFilePicker('v26Main',t==='Doctor Consultation'?'Prescription':'General');bindFilePicker('v26Hospital','Hospital');renderFiles();syncHealthDates(root);refreshEntryLookups();
      }
      typeChoice.onchange=()=>syncType();testKind.querySelectorAll('input').forEach(i=>i.onchange=()=>syncType());
      syncType(true);syncHealthDates(root);
      q('healthDate').addEventListener('change',()=>{resetReplacements();refreshEntryLookups();});
      q('healthPrivacy').addEventListener('change',()=>{resetReplacements();lookupSeq++;lookupSensitive=false;lookupLoading=false;lookupError='';lookupRows=normalLookupRows;clearProfile();refreshEntryLookups();if(sensitive())refreshMeasurements(true);if(!normalLoaded)loadEntryLookup(false);});
      loadEntryLookup(false);

      bind(root,'healthReset',()=>{if(!busy)openHealthEntryV26(existing,members,fromReports);});
      bind(root,'healthSave',()=>{if(!busy&&!root.querySelector('.ofa-health-modal'))form.requestSubmit();});
      form.onsubmit=async e=>{
        e.preventDefault();if(busy||root.querySelector('.ofa-health-modal')||!healthMemberRequired(root,'healthMember')||!form.reportValidity())return;
        const t=physical();if(!t){status(root,'Select Record Type.','error');return;}
        refreshMeasurements();const extra=readDetails(t);
        if(t==='Doctor Consultation'){
          const changed=extra.medicines.filter(m=>m.medicineChange);
          if(changed.some(m=>!m.name||!m.condition)){status(root,'Enter Medicine Name and Treatment / Condition for Medicine Change.','error');return;}
          if(changed.some(m=>m.medicineChange==='Replacement'&&(!m.replaces?.length||m.replaces.some(n=>healthLookupNorm(n)===healthLookupNorm(m.name))))){status(root,'Select valid medicines to replace.','error');return;}
          if(!r.version&&val(root,'healthPrivacy')==='Sensitive'&&changed.some(m=>m.medicineChange==='Replacement')&&!accessToken()){status(root,'Please reopen Select Medicines to Replace to verify existing Sensitive records.','error');return;}
        }
        if(t==='Doctor Consultation'&&extra.medicines.some(m=>m.startDate&&m.endDate&&m.endDate<m.startDate)){status(root,'Medicine End Date cannot precede Start Date.','error');return;}
        if(extra.admission&&extra.discharge&&extra.discharge<extra.admission){status(root,'Discharge Date cannot precede Admission Date.','error');return;}
        let rem;try{rem=reminder.read();}catch(err){status(root,err.message,'error');return;}
        const payload={recordId:r.recordId,version:r.version||0,memberId:selected.memberId,recordType:t,recordDate:val(root,'healthDate'),recordTime:'',category:'',subCategory:'',doctor:val(root,'healthDoctor'),facility:val(root,'healthFacility'),description:val(root,'healthDescription'),followUpDate:val(root,'healthFollow'),privacy:val(root,'healthPrivacy'),details:extra,reminder:rem,retainAttachments:kept.map(a=>a.id)};
        if(!healthHasManualData(payload)&&!kept.length&&!pending.length){status(root,'Please enter medical details or attach at least one photo/PDF.','error');return;}
        busy=true;const controls=Array.from(root.querySelectorAll('button,input,select,textarea')),disabled=controls.map(x=>x.disabled);controls.forEach(x=>x.disabled=true);status(root,'Saving health record…');
        try{
          if(r.version&&r.privacy==='Sensitive')await ensureAccess(root);
          if(!isHere())return;
          const files=await Promise.all(pending.map(async x=>({name:x.file.name,mime:x.file.type,section:healthV26Section(x,t),data:await readFile(x.file)})));
          const result=await request('healthSave',{payload:JSON.stringify(payload),files:JSON.stringify(files)},ctx);
          if(!isHere())return;if(fromReports)await openReports();else await openHealthEntryV26(null,members,false);const currentPage=$('ofaHealthPage');if(currentPage)status(currentPage,result.alreadySaved?'Record was already saved.':'Health record saved successfully.','success');
        }catch(err){if(isHere())status(root,err.message,'error');}finally{busy=false;controls.forEach((x,i)=>x.disabled=disabled[i]);}
      };
    }catch(err){if(root.isConnected){root.querySelector('.ofa-health-panel').textContent='Unable to open Add Health.';status(root,err.message,'error');}}
  }

  async function openForm(existing=null,members=null,fromReports=false,profile=false){
    if(!profile&&(!existing||existing.recordType!=='Health Profile'&&['26','27','28'].includes(existing.details?.entryVersion)))return openHealthEntryV26(existing,members,fromReports);
    const ctx=current(),selected=selectedHealthMember(ctx);
    if(!selected||existing&&existing.memberId!==selected.memberId){openMenu();return;}
    const r=existing||blank(selected.memberId,profile);
    profile=r.recordType==='Health Profile'||profile;
    members=members||cachedHealthMembers(ctx);
    const root=page(profile?'Health Profile':r.version?'Edit Health Record':'Add Health',members?'':'<p>Loading Health Members…</p>',actions([button('healthBack','Back'),button('healthHome','Home')]));
    nav(root);
    try{
      members=members||await loadMembers(root,ctx);
      if(!root.isConnected||!same(ctx,current()))return;
      root.querySelector('.ofa-health-panel').innerHTML=healthEntryFormMarkup(r,selected,profile);
      root.querySelector('.ofa-health-actions').outerHTML=actions([button('healthSave','Save',true),button('healthReset','Reset'),button('healthBack','Back'),button('healthHome','Home')]);
      nav(root);if(profile)root.querySelector('#healthBack').onclick=()=>openMenu();
      else if(fromReports)root.querySelector('#healthBack').onclick=e=>{e.stopImmediatePropagation();openReports();};
      const form=root.querySelector('#ofaHealthForm'),type=root.querySelector('#healthType'),details=root.querySelector('#healthDetails');
      // Native validation can focus date/required controls even when optional sections are collapsed.
      form.addEventListener('invalid',e=>{let section=e.target.closest('details');while(section){section.open=true;section=section.parentElement?.closest('details');}},true);

      const cat=root.querySelector('#healthCategory'),sub=root.querySelector('#healthSub');
      let rowCounter=0,kept=(r.attachments||[]).slice(),pending=[],busy=false,reviewBusy=false,reviewedKey='',importedKey='',sensitiveImported=false;
      if(!members.some(m=>m.memberId===selected.memberId)){rememberHealthMember(ctx,null);openMenu();return;}
      function syncSub(selected=''){if(!sub)return;const s=SCHEMA[type.value];sub.innerHTML=options(s&&cat.value?s.categories[cat.value]||[]:[],'Select Sub Category',selected);sub.disabled=!cat.value;}
      function addDetailRow(cfg,data={}){
        const list=details.querySelector('#healthDetailRows');
        if(list.children.length>=20){status(root,'Maximum 20 rows.','error');return null;}
        const i=++rowCounter,block=document.createElement('div');block.className='ofa-health-detail-row';block.dataset.row=String(i);
        const renderFields=defs=>defs.map(d=>dynamicField(Object.assign({},d,{required:false}),'healthRow'+i+'_'+d.key,data[d.key]||'')).join('');
        const {core,more}=healthEntryRowFields(cfg);
        if(cfg.key==='medicines')block.classList.add('ofa-health-medicine-card');
        const body='<div class="ofa-health-grid">'+renderFields(core)+
          (more.length?'<details class="ofa-health-optional wide medicine-more"><summary>'+(cfg.key==='medicines'?'More Medicine Details':'More Test Details')+' (optional)</summary><div class="ofa-health-grid">'+renderFields(more)+'</div></details>':'')+'</div>';
        block.innerHTML='<div class="ofa-health-detail-head"><strong>'+esc(cfg.label)+'</strong><button type="button" class="ofa-health-remove" aria-label="Remove '+esc(cfg.label)+'">Remove</button></div>'+body;
        if(cfg.key==='testResults'){
          const heading=block.querySelector('.ofa-health-detail-head strong');
          heading.style.color='#18864b';heading.style.fontWeight='700';
        }
        block.querySelector('button').onclick=()=>{block.remove();if(!importedRows().length){importedKey='';sensitiveImported=false;}syncReview();};list.appendChild(block);syncHealthDates(block);return block;
      }
      const reviewCondition=()=>val(root,'healthDetail_treatmentCondition').replace(/\s+/g,' ').trim();
      const reviewKey=()=>JSON.stringify([type.value,reviewCondition().toLowerCase(),val(root,'healthDate'),val(root,'healthTime'),val(root,'healthPrivacy')]);
      const importedRows=()=>Array.from(details.querySelectorAll('[data-previous-medicine]'));
      function syncReview(){
        const btn=details.querySelector('#healthReviewMedicines'),hint=details.querySelector('#healthReviewHint');
        if(!btn||!hint)return;
        btn.disabled=reviewBusy||!reviewCondition()||!val(root,'healthDate')||importedRows().length>0;
        hint.textContent=!reviewCondition()?'Select or type Treatment / Condition first.':reviewedKey===reviewKey()?'Reviewed.':'';
      }
      async function reviewPrevious(){
        if(reviewBusy||!same(ctx,current())||!root.isConnected||!reviewCondition())return false;
        const key=reviewKey(),condition=reviewCondition(),privacy=val(root,'healthPrivacy');
        if(!val(root,'healthDate')){status(root,'Select Record Date.','error');return false;}
        if(importedRows().length){status(root,'Remove previously reviewed rows before reviewing again.','error');return false;}
        reviewBusy=true;syncReview();
        try{
          if(privacy!=='Normal')await ensureAccess(root);
          if(!root.isConnected||!same(ctx,current())||reviewKey()!==key)return false;
          const finish=healthLoading(root,'Checking Previous Medicines...');
          let items;
          try{
            items=await healthLoadPreviousMedicines({medicineReview:true,privacy:privacy==='Normal'?'Normal':'All',memberId:selected.memberId,treatmentCondition:condition,to:val(root,'healthDate'),recordTime:val(root,'healthTime'),excludeRecordId:r.recordId},ctx);
          }finally{finish();}
          if(!root.isConnected||!same(ctx,current())||reviewKey()!==key)return false;
          if(privacy!=='Normal'&&!accessToken()){status(root,'Sensitive access expired. Review again.','error');return false;}
          if(!items.length){reviewedKey=key;const hint=details.querySelector('#healthReviewHint');if(hint)hint.textContent='No eligible previous medicines found.';return true;}
          const choices=await healthMedicineReviewDialog(root,items,condition,privacy);
          if(choices===null||!root.isConnected||!same(ctx,current())||reviewKey()!==key)return false;
          if(privacy!=='Normal'&&!accessToken()){status(root,'Sensitive access expired. Review again.','error');return false;}
          const cfg=SCHEMA.Prescription.rows,list=details.querySelector('#healthDetailRows');
          // Remove only completely blank placeholder rows, never user-entered details.
          const empty=Array.from(list.children).filter(row=>!cfg.fields.some(d=>val(row,'healthRow'+row.dataset.row+'_'+d.key)));
          if(list.children.length-empty.length+choices.length>20){status(root,'Maximum 20 medicine rows. Select fewer previous medicines.','error');return false;}
          if(choices.length){
            empty.forEach(row=>row.remove());
            // Keep historical dates/dose exactly as recorded; user can edit the new entry.
            for(const choice of choices){
              const item=choice.item,previous=item.medicine;
              const copied=Object.assign({},previous,{medicineStatus:choice.action,endDate:''});
              const row=addDetailRow(cfg,copied);
              if(row){row.dataset.previousMedicine='true';if(item.sourcePrivacy==='Sensitive')sensitiveImported=true;}
            }
            importedKey=key;
          }
          reviewedKey=key;
          status(root,choices.length?'Previous medicine decisions added. Review the details and press Save.':'Review skipped. No previous medicines changed.','success');
          return false; // Let the user inspect the newly added rows before saving.
        }catch(err){if(root.isConnected){status(root,err.message||'Previous medicines could not be loaded. You can enter details manually and Save.','error');}return false;}
        finally{reviewBusy=false;if(root.isConnected)syncReview();}
      }
      function syncType(data={},category='',subCategory=''){
        const s=SCHEMA[type.value];
        if(cat){cat.innerHTML=options(s?Object.keys(s.categories):[],'Select Category',category);cat.disabled=!s;syncSub(subCategory);}
        if(!s){details.innerHTML='';return;}
        const render=defs=>defs.filter(d=>!profile||!['heightUnit','weightUnit'].includes(d.key)).map(d=>{
          if(profile&&d.key==='dob')return field('healthDetail_dob','Date of Birth',members.find(m=>m.memberId===selected.memberId)?.dob||data.dob||'','date');
          if(profile&&['height','weight'].includes(d.key))return healthV28UnitMarkup('healthDetail_'+d.key,'healthDetail_'+d.key+'Unit',d.label,data[d.key]||'',data[d.key+'Unit']||'',healthV28MeasureUnits(d.key));
          return dynamicField(Object.assign({},d,{required:false}),'healthDetail_'+d.key,data[d.key]||'');
        }).join('');
        const prescription=type.value==='Prescription',{core,more}=healthEntryFields(type.value);
        details.innerHTML='<div class="ofa-health-section'+(prescription?' ofa-health-prescription-section':'')+'">'+
          (profile?'<h3>'+esc(type.value)+'</h3>':'')+
          (core.length?'<div class="ofa-health-grid">'+render(core)+'</div>':'')+
          (s.rows?'<div id="healthDetailRows"></div>'+button('healthAddRow','+ Add '+s.rows.label):'')+
          (more.length?'<details class="ofa-health-optional"><summary>'+(prescription?'Prescription Notes':'More '+esc(type.value)+' Details')+' (optional)</summary><div class="ofa-health-grid">'+render(more)+'</div></details>':'')+
          (prescription&&!r.version?'<details class="ofa-health-optional ofa-health-previous-optional"><summary>Previous Medicines (optional)</summary><div class="ofa-health-prescription-review">'+button('healthReviewMedicines','Load Previous Medicines')+'<small id="healthReviewHint" aria-live="polite"></small></div></details>':'')+'</div>';
        if(profile){for(const k of ['height','weight'])healthV28BindUnit(details,'healthDetail_'+k+'Unit','healthDetail_'+k);const dob=details.querySelector('#healthDetail_dob');if(dob){dob.max=today();dob.min='1900-01-01';if(members.find(m=>m.memberId===selected.memberId)?.dob)dob.readOnly=true;}}
        if(prescription)bindHealthCondition(root,'healthDetail_treatmentCondition');
        if(prescription&&!r.version){
          details.querySelector('#healthReviewMedicines').onclick=reviewPrevious;
          details.querySelector('#healthDetail_treatmentCondition').addEventListener('input',syncReview);
          syncReview();
        }
        if(s.rows){
          const rows=data[s.rows.key];(Array.isArray(rows)&&rows.length?rows:[{}]).forEach(row=>addDetailRow(s.rows,row));
          details.querySelector('#healthAddRow').onclick=()=>addDetailRow(s.rows);
        }
      }
      if(cat)cat.onchange=()=>syncSub();
      type.onchange=()=>{reviewedKey='';importedKey='';sensitiveImported=false;syncType();};
      ['healthDate','healthTime'].forEach(id=>root.querySelector('#'+id)?.addEventListener('change',syncReview));
      const privacyField=root.querySelector('#healthPrivacy');
      if(privacyField)privacyField.addEventListener('change',()=>{
        if(sensitiveImported&&importedRows().length&&privacyField.value==='Normal'){privacyField.value='Sensitive';status(root,'Reviewed Sensitive medicines must remain Sensitive.','error');}
        syncReview();
      });
      syncType(r.details||{},r.category,r.subCategory);
      const reminderControl=profile?null:window.ONEFAMILE_HEALTH_REMINDER.bind(root,r.reminder||{});syncHealthDates(root);
      const previewCache=new Map();
      const samePage=()=>root.isConnected&&same(ctx,current());
      const stillPresent=entry=>entry.saved?kept.includes(entry.item):pending.includes(entry.item);
      const mayPreview=entry=>samePage()&&stillPresent(entry)&&(!entry.saved||r.privacy==='Normal'||!!accessToken());
      function releasePreview(item){
        const cached=previewCache.get(item);if(!cached)return;
        cached.cancelled=true;if(cached.url)URL.revokeObjectURL(cached.url);previewCache.delete(item);
      }
      function clearPreviews(savedOnly=false){
        for(const [item,cached] of previewCache){if(!savedOnly||cached.entry.saved)releasePreview(item);}
        root.querySelectorAll('.ofa-health-profile-slot img').forEach(img=>{
          if(!savedOnly||img.dataset.saved==='true')img.remove();
        });
      }
      const previewTimer=setInterval(()=>{
        if(!samePage()){clearPreviews();clearInterval(previewTimer);return;}
        if(r.privacy!=='Normal'&&!accessToken())clearPreviews(true);
      },1000);
      function preview(entry){
        if(!mayPreview(entry))return Promise.resolve('');
        const old=previewCache.get(entry.item);if(old)return old.promise;
        const ticket={entry,cancelled:false,url:'',promise:null};
        previewCache.set(entry.item,ticket);
        ticket.promise=(async()=>{
          try{
            const blob=entry.saved?healthBlobFromResponse(await request('healthAttachment',{recordId:r.recordId,attachmentId:entry.item.id},ctx)):entry.item;
            if(ticket.cancelled||!mayPreview(entry))return '';
            const thumbnail=blob.type==='application/pdf'?await healthPdfThumbnail(blob):blob;
            if(ticket.cancelled||!mayPreview(entry))return '';
            ticket.url=URL.createObjectURL(thumbnail);return ticket.url;
          }catch(_){return '';}
        })();
        return ticket.promise;
      }
      function confirmRemove(entry,remove){
        if(busy||root.querySelector('.ofa-health-confirm-remove'))return;
        const popup=document.createElement('div');popup.className='ofa-health-modal ofa-health-confirm-remove';
        popup.innerHTML='<div class="ofa-health-dialog" role="dialog" aria-modal="true" aria-label="Remove File?">'+
          '<h3 style="text-align:center">Remove File?</h3><div style="text-align:center">Are you sure you want to remove this file?</div>'+
          '<div class="ofa-health-actions">'+button('healthConfirmRemove','Yes',true)+button('healthCancelRemove','No')+'</div></div>';
        root.appendChild(popup);
        const yes=popup.querySelector('#healthConfirmRemove'),no=popup.querySelector('#healthCancelRemove');
        const cancel=()=>{popup.remove();if(remove.isConnected)remove.focus();};
        no.onclick=cancel;
        yes.onclick=()=>{
          if(busy||!samePage()){cancel();return;}
          popup.remove();releasePreview(entry.item);
          if(entry.saved)kept=kept.filter(a=>a.id!==entry.item.id);
          else{const index=pending.indexOf(entry.item);if(index!==-1)pending.splice(index,1);}
          renderFiles();
        };
        popup.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();cancel();}if(e.key==='Tab'){e.preventDefault();(document.activeElement===yes?no:yes).focus();}});
        no.focus();
      }
      function renderFiles(){
        const files=[...kept.map(item=>({item,saved:true})),...pending.map(item=>({item,saved:false}))];
        const count=files.length;
        root.querySelector('#healthFileCount').textContent=count+(count===1?' file selected':' files selected');
        const list=root.querySelector('#healthAttachments');list.replaceChildren();
        for(let i=0;i<5;i++){
          const entry=files[i],slot=document.createElement('div');slot.className='ofa-health-profile-slot'+(entry?' filled':'');
          if(entry){
            const item=entry.item,isPdf=(item.mime||item.type)==='application/pdf';
            const label=document.createElement(entry.saved?'button':'div');label.className='ofa-health-profile-slot-label';
            label.title=item.name;
            const fallback=document.createElement('span');fallback.className='ofa-health-slot-fallback';fallback.textContent=isPdf?'PDF':'Photo';label.appendChild(fallback);
            if(entry.saved){label.type='button';label.setAttribute('aria-label','Open '+item.name);label.onclick=()=>{if(!busy)openHealthAttachment(root,r,item,ctx);};}
            const remove=document.createElement('button');remove.type='button';remove.className='ofa-health-profile-slot-remove';remove.textContent='×';remove.title='Remove '+item.name;remove.setAttribute('aria-label','Remove '+item.name);remove.onclick=()=>confirmRemove(entry,remove);
            slot.append(label,remove);
            preview(entry).then(url=>{
              if(!url||!slot.isConnected||!mayPreview(entry))return;
              const img=document.createElement('img');img.alt=isPdf?'PDF preview':'Photo preview';img.dataset.saved=String(entry.saved);img.src=url;img.onerror=()=>img.remove();label.appendChild(img);
            });
          }
          list.appendChild(slot);
        }
      }
      root.querySelector('#healthChooseFiles').onclick=()=>{if(!busy)root.querySelector('#healthFiles').click();};
      root.querySelector('#healthFiles').onchange=async e=>{
        const files=Array.from(e.target.files||[]);e.target.value='';
        if(!files.length||busy||!samePage())return;
        if(files.some(f=>!HEALTH_ATTACHMENT_TYPES.includes(f.type)||!f.size||f.size>(f.type==='application/pdf'?HEALTH_FILE_LIMIT:HEALTH_PHOTO_INPUT_LIMIT))){status(root,'Choose JPEG, PNG or WebP photos up to 8 MB, or PDF files up to 2 MB.','error');return;}
        if(kept.length+pending.length+files.length>5){status(root,'Maximum 5 files.','error');return;}
        busy=true;const controls=Array.from(root.querySelectorAll('button,input,select,textarea'));const old=controls.map(x=>x.disabled);controls.forEach(x=>x.disabled=true);
        try{
          status(root,'Preparing attachments…');
          const prepared=[];
          for(const f of files){prepared.push(await compressHealthPhoto(f));if(!samePage())return;}
          const all=pending.concat(prepared);
          if(all.some(f=>f.size>HEALTH_FILE_LIMIT)||all.reduce((n,f)=>n+f.size,0)+kept.reduce((n,f)=>n+Number(f.size||0),0)>HEALTH_TOTAL_LIMIT){throw Error('Maximum 2 MB per saved file and 5 MB total.');}
          pending=all;renderFiles();status(root,'');
        }catch(err){if(samePage())status(root,err.message||'Unable to prepare attachments.','error');}
        finally{busy=false;controls.forEach((x,i)=>x.disabled=old[i]);}
      };
      renderFiles();
      bind(root,'healthReset',()=>{if(!busy&&!reviewBusy)openForm(existing,members,fromReports,profile);});
      bind(root,'healthSave',()=>{
        if(busy||reviewBusy||root.querySelector('#healthOtherMemberForm,.ofa-health-member-search-overlay,.ofa-health-confirm-remove,.ofa-health-medicine-review'))return;
        if(healthMemberRequired(root,'healthMember'))form.requestSubmit();
      });
      form.onsubmit=async e=>{
        e.preventDefault();if(busy||reviewBusy||root.querySelector('#healthOtherMemberForm,.ofa-health-member-search-overlay,.ofa-health-confirm-remove,.ofa-health-medicine-review'))return;
        if(!healthMemberRequired(root,'healthMember')||!form.reportValidity())return;
        const t=type.value,s=SCHEMA[t];if(!s){status(root,'Select Record Type.','error');return;}
        if(t==='Prescription'&&importedRows().length&&importedKey!==reviewKey()){status(root,'Condition, date or privacy changed. Remove the reviewed rows or restore the original selection.','error');return;}
        // New entries save directly. Previous medicines are available only by explicit request.
        if(t==='Prescription'&&sensitiveImported&&importedRows().length&&val(root,'healthPrivacy')!=='Sensitive'){status(root,'Reviewed Sensitive medicines must remain Sensitive.','error');return;}
        const extra={};s.fields.forEach(d=>extra[d.key]=val(root,'healthDetail_'+d.key));
        if(profile){extra.entryVersion='28';for(const k of ['height','weight'])extra[k+'Unit']=extra[k]?healthV28UnitValue(root,'healthDetail_'+k+'Unit'):'';}
        if(s.rows){
          extra[s.rows.key]=Array.from(details.querySelectorAll('[data-row]')).map(row=>{
            const record={};s.rows.fields.forEach(d=>record[d.key]=val(row,'healthRow'+row.dataset.row+'_'+d.key));return record;
          });
          extra[s.rows.key]=extra[s.rows.key].filter(healthEnteredValue);
        }
        let savedReminder={enabled:false,repeat:'Once',date:'',time:''};
        try{if(reminderControl)savedReminder=reminderControl.read();}
        catch(err){status(root,err.message,'error');return;}
        const payload={recordId:r.recordId,version:r.version||0,memberId:val(root,'healthMember'),recordType:t,recordDate:val(root,'healthDate'),recordTime:val(root,'healthTime'),category:val(root,'healthCategory'),subCategory:val(root,'healthSub'),doctor:val(root,'healthDoctor'),facility:val(root,'healthFacility'),description:val(root,'healthDescription'),followUpDate:val(root,'healthFollow'),privacy:profile?'Sensitive':val(root,'healthPrivacy'),details:extra,reminder:savedReminder,retainAttachments:kept.map(x=>x.id)};
        if(!healthHasManualData(payload)&&!kept.length&&!pending.length){
          status(root,'Please enter medical details or attach at least one photo/PDF.','error');
          return;
        }
        busy=true;const controls=Array.from(root.querySelectorAll('button,input,select,textarea'));const disabled=controls.map(x=>x.disabled);controls.forEach(x=>x.disabled=true);
        status(root,'Saving health record…');
        try{
          if(profile||(r.version&&r.privacy==='Sensitive')||sensitiveImported&&importedRows().length)await ensureAccess(root);
          const files=await Promise.all(pending.map(async file=>({name:file.name,mime:file.type,data:await readFile(file)})));
          const result=await request('healthSave',{payload:JSON.stringify(payload),files:JSON.stringify(files)},ctx);
          if(!root.isConnected)return;
          if(profile){await openMenu('Profile saved successfully.');}
          else {if(fromReports)await openReports();else await openForm(null,members,false,false);const active=$('ofaHealthPage');if(active)status(active,result.alreadySaved?'Record was already saved.':'Health record saved successfully.','success');}
        }catch(err){if(root.isConnected)status(root,err.message,'error');}
        finally{busy=false;controls.forEach((x,i)=>x.disabled=disabled[i]);}
      };
    }catch(err){if(root.isConnected){root.querySelector('.ofa-health-panel').textContent='Unable to open Health form.';status(root,err.message,'error');}}
  }
  const HEALTH_MB=1024*1024;
  const HEALTH_PHOTO_INPUT_LIMIT=8*HEALTH_MB;
  const HEALTH_FILE_LIMIT=2*HEALTH_MB;
  const HEALTH_TOTAL_LIMIT=5*HEALTH_MB;
  const HEALTH_PHOTO_TARGET=HEALTH_MB;
  const HEALTH_ATTACHMENT_TYPES=['application/pdf','image/jpeg','image/png','image/webp'];
  async function compressHealthPhoto(file){
    if(file.type==='application/pdf'||file.size<=HEALTH_PHOTO_TARGET)return file;
    const url=URL.createObjectURL(file),image=new Image();
    try{
      await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(Error('Unable to read photo.'));image.src=url;});
      const scale=Math.min(1,2400/Math.max(image.naturalWidth,image.naturalHeight));
      let w=Math.max(1,Math.round(image.naturalWidth*scale)),h=Math.max(1,Math.round(image.naturalHeight*scale));
      const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
      if(!g)throw Error('Photo compression unavailable.');
      for(let pass=0;pass<5;pass++){
        canvas.width=w;canvas.height=h;
        g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.drawImage(image,0,0,w,h);
        for(let q of [.92,.85,.78,.70]){
          const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',q));
          if(blob&&blob.size&&blob.size<=HEALTH_PHOTO_TARGET){
            return new File([blob],file.name.replace(/\.[^/.]+$/,'')+'.jpg',{type:'image/jpeg'});
          }
        }
        if(Math.max(w,h)<=1200)break;
        w=Math.max(1,Math.round(w*.85));h=Math.max(1,Math.round(h*.85));
      }
      // Preserve the original when already within the backend file limit.
      if(file.size<=HEALTH_FILE_LIMIT)return file;
      throw Error('Photo could not be compressed. Please choose a smaller photo or PDF.');
    }finally{URL.revokeObjectURL(url);}
  }
  let healthPdfPreviewLibrary=null;
  function loadHealthPdfPreviewLibrary(){
    if(!healthPdfPreviewLibrary){
      healthPdfPreviewLibrary=import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/pdf.mjs').then(lib=>{
        lib.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/pdf.worker.mjs';
        return lib;
      }).catch(err=>{healthPdfPreviewLibrary=null;throw err;});
    }
    return healthPdfPreviewLibrary;
  }
  async function healthPdfThumbnail(blob){
    const lib=await loadHealthPdfPreviewLibrary();
    let task;
    try{
      task=lib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false,enableXfa:false,disableFontFace:true,useSystemFonts:true,stopAtErrors:true});
      const pdf=await task.promise,page=await pdf.getPage(1),original=page.getViewport({scale:1});
      const viewport=page.getViewport({scale:Math.min(1,240/Math.max(original.width,original.height))});
      const canvas=document.createElement('canvas');
      canvas.width=Math.max(1,Math.ceil(viewport.width));canvas.height=Math.max(1,Math.ceil(viewport.height));
      await page.render({canvasContext:canvas.getContext('2d'),viewport,background:'rgb(255,255,255)'}).promise;
      return await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('PDF preview unavailable.')),'image/png'));
    }finally{if(task)await task.destroy().catch(()=>{});}
  }
  function healthBlobFromResponse(res){
    if(!HEALTH_ATTACHMENT_TYPES.includes(res.mime))throw Error('Invalid attachment type.');
    const raw=atob(res.data),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));
    return new Blob([bytes],{type:res.mime});
  }
  function readFile(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=()=>reject(Error('Unable to read '+file.name));reader.readAsDataURL(file);});}
  function saveBlob(blob,filename){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
  // Open authorized attachments in an in-app viewer; download is an explicit action.
  const healthAttachmentOpening=new WeakSet();
  async function openHealthAttachment(root,r,item,ctx=current(),reportProtected=false){
    if(!root.isConnected||healthAttachmentOpening.has(root)||root.querySelector('.ofa-health-attachment-viewer'))return;
    healthAttachmentOpening.add(root);
    const protectedView=reportProtected||r.privacy==='Sensitive';
    const trigger=document.activeElement;
    let closeViewer=null;
    const allowed=()=>root.isConnected&&same(ctx,current())&&(!protectedView||!!accessToken());
    try{
      // An expired report must be reopened; profile/edit views may verify again.
      if(reportProtected&&!accessToken())throw Error('Sensitive access expired. Reopen Medical Reports.');
      if(r.privacy==='Sensitive')await ensureAccess(root);
      if(!allowed())return;
      status(root,'Opening attachment…');
      const res=await request('healthAttachment',{recordId:r.recordId,attachmentId:item.id},ctx);
      if(!allowed()){if(root.isConnected)status(root,'');return;}
      const blob=healthBlobFromResponse(res);
      const modal=document.createElement('div');
      modal.className='ofa-health-modal ofa-health-attachment-viewer';
      modal.innerHTML='<div class="ofa-health-dialog" role="dialog" aria-modal="true" aria-label="Attachment Preview">'+
        '<h3 style="text-align:center;overflow-wrap:anywhere"></h3>'+
        '<div class="ofa-health-view-body" style="text-align:center;min-height:80px;overflow:auto;flex:1;min-width:0"></div>'+
        '<div class="ofa-health-actions" data-pdf-nav hidden style="display:none">'+
        '<button type="button" class="ofa-health-btn" data-prev>Previous</button><span data-page style="align-self:center"></span>'+
        '<button type="button" class="ofa-health-btn" data-next>Next</button></div>'+
        '<div class="ofa-health-actions"><button type="button" class="ofa-health-btn" data-download>Download</button>'+
        '<button type="button" class="ofa-health-btn primary" data-close>Close</button></div></div>';
      const dialog=modal.firstElementChild,body=modal.querySelector('.ofa-health-view-body'),
        download=modal.querySelector('[data-download]'),close=modal.querySelector('[data-close]'),
        nav=modal.querySelector('[data-pdf-nav]'),prev=modal.querySelector('[data-prev]'),next=modal.querySelector('[data-next]'),
        pageLabel=modal.querySelector('[data-page]');
      Object.assign(dialog.style,{width:'min(900px,100%)',maxHeight:'calc(100vh - 32px)',display:'flex',flexDirection:'column',overflow:'hidden'});
      dialog.querySelector('h3').textContent=res.name||item.name||'Attachment Preview';
      body.textContent='Loading preview…';
      let url='',task=null,renderTask=null,canvas=null,closed=false,timer=null,pdf=null,pageNo=1,rendering=false;
      const alive=()=>!closed&&modal.isConnected&&allowed();
      const cleanup=()=>{
        if(closed)return;
        closed=true;clearInterval(timer);
        if(renderTask){try{renderTask.cancel();}catch(_){}}
        if(task){try{Promise.resolve(task.destroy()).catch(()=>{});}catch(_){}}
        if(canvas){canvas.width=0;canvas.height=0;}
        body.replaceChildren();modal.remove();
        if(url)URL.revokeObjectURL(url);
        if(root.isConnected&&trigger&&trigger.isConnected&&!trigger.disabled&&typeof trigger.focus==='function')trigger.focus({preventScroll:true});
      };
      closeViewer=cleanup;
      function failPreview(message){
        if(!alive())return;
        body.textContent='Preview unavailable. You can download this file.';
        nav.hidden=true;nav.style.display='none';
        status(root,message||'Unable to open preview.','error',download);
      }
      close.onclick=cleanup;
      download.onclick=()=>{
        if(!alive()){cleanup();return;}
        saveBlob(blob,res.name||item.name||'Health attachment');
      };
      modal.addEventListener('keydown',e=>{
        if(e.key==='Escape'){e.preventDefault();e.stopPropagation();cleanup();}
        if(e.key==='Tab'){
          const controls=Array.from(modal.querySelectorAll('button')).filter(b=>!b.disabled&&(b===download||b===close||!nav.hidden));
          if(controls.length){e.preventDefault();const i=controls.indexOf(document.activeElement);controls[(i+(e.shiftKey?-1:1)+controls.length)%controls.length].focus();}
        }
      });
      root.appendChild(modal);status(root,'');close.focus({preventScroll:true});
      timer=setInterval(()=>{if(!alive())cleanup();},500);
      if(blob.type!=='application/pdf'){
        const img=document.createElement('img');
        img.alt='Health attachment';Object.assign(img.style,{display:'block',maxWidth:'100%',height:'auto',margin:'0 auto'});
        img.onerror=()=>failPreview('Unable to display photo.');
        url=URL.createObjectURL(blob);img.src=url;body.replaceChildren(img);
        return;
      }
      // Use the existing PDF.js library for page-by-page PDF viewing, including iPhone Safari.
      try{
        const lib=await loadHealthPdfPreviewLibrary();
        if(!alive())return;
        const bytes=new Uint8Array(await blob.arrayBuffer());
        if(!alive())return;
        task=lib.getDocument({data:bytes,isEvalSupported:false,enableXfa:false,disableFontFace:true,useSystemFonts:true,stopAtErrors:true});
        pdf=await task.promise;
        if(!alive())return;
        async function renderPage(n){
          if(!alive()||rendering||n<1||n>pdf.numPages)return;
          rendering=true;prev.disabled=true;next.disabled=true;
          try{
            const page=await pdf.getPage(n);if(!alive())return;
            const original=page.getViewport({scale:1});
            const viewport=page.getViewport({scale:Math.min(2.5,2000/Math.max(original.width,original.height))});
            const target=document.createElement('canvas');
            target.width=Math.max(1,Math.ceil(viewport.width));target.height=Math.max(1,Math.ceil(viewport.height));
            Object.assign(target.style,{display:'block',maxWidth:'100%',height:'auto',margin:'0 auto'});
            renderTask=page.render({canvasContext:target.getContext('2d'),viewport,background:'rgb(255,255,255)'});
            await renderTask.promise;
            if(!alive()){target.width=0;target.height=0;return;}
            if(canvas){canvas.width=0;canvas.height=0;}
            canvas=target;body.replaceChildren(canvas);body.scrollTop=0;
            pageNo=n;pageLabel.textContent='Page '+pageNo+' / '+pdf.numPages;
          }catch(err){if(alive())failPreview(err.message);}
          finally{renderTask=null;rendering=false;if(alive()){prev.disabled=pageNo<=1;next.disabled=pageNo>=pdf.numPages;}}
        }
        prev.onclick=()=>renderPage(pageNo-1);next.onclick=()=>renderPage(pageNo+1);
        nav.hidden=false;nav.style.display='flex';
        await renderPage(1);
      }catch(err){if(alive())failPreview(err.message);}
    }catch(err){if(closeViewer)closeViewer();if(root.isConnected)status(root,err.message||'Unable to open attachment.','error');}
    finally{healthAttachmentOpening.delete(root);}
  }
  async function openProfile(){
    const ctx=current(),selected=selectedHealthMember(ctx);
    if(!selected){openMenu();return;}
    const root=page('Health Profile',healthLockedMember('healthProfileMember',selected),actions([button('healthBack','Back'),button('healthHome','Home')]));
    nav(root);
    try{
      const members=await loadMembers(root,ctx);
      if(!members.some(m=>m.memberId===selected.memberId)){rememberHealthMember(ctx,null);openMenu();return;}
      await ensureAccess(root);
      if(!root.isConnected||!same(ctx,current()))return;
      const finish=healthLoading(root,'Opening Profile...');
      try{
        const res=await request('healthList',{filters:JSON.stringify({profile:true,privacy:'Sensitive',memberId:selected.memberId})},ctx);
        if(!root.isConnected)return;
        if(res.records.length>1)throw Error('Duplicate profiles. Contact administrator.');
        openForm(res.records[0]||blank(selected.memberId,true),members,false,true);
      }finally{finish();}
    }catch(err){if(root.isConnected){await openMenu();const active=$('ofaHealthPage');if(active)status(active,err.message,'error');}}
  }
  function periodDates(period,anchor,from,to){
    const currentPeriods={'Today':'Date','This Week':'Week','This Month':'Month','This Year':'Year'};
    if(Object.prototype.hasOwnProperty.call(currentPeriods,period))return periodDates(currentPeriods[period],today(),'','');
    if(['All','Daily','Weekly','Monthly','Yearly'].includes(period))return {};
    if(period==='Between'){if(!from||!to||from>to)throw Error('Select valid From Date and To Date.');return {from,to};}
    if(!anchor)throw Error('Select a report date.');
    const d=new Date(anchor+'T12:00:00');if(!Number.isFinite(d.getTime()))throw Error('Select a report date.');
    let start=new Date(d),end=new Date(d);
    if(period==='Week'){start.setDate(start.getDate()-((start.getDay()+6)%7));end=new Date(start);end.setDate(end.getDate()+6);}
    if(period==='Month'){start=new Date(d.getFullYear(),d.getMonth(),1);end=new Date(d.getFullYear(),d.getMonth()+1,0);}
    if(period==='Year'){start=new Date(d.getFullYear(),0,1);end=new Date(d.getFullYear(),11,31);}
    return {from:day(start),to:day(end)};
  }
  const healthDisplayDate=formatHealthDate;
  const HEALTH_MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const HEALTH_ABSTRACT_PERIODS=['Today','This Week','This Month','This Year','All','Daily','Weekly','Monthly','Yearly','Between'];
  const HEALTH_DETAILED_PERIODS=['All','Date','Week','Month','Year','Between'];
  const HEALTH_ANCHORED_PERIODS=['Date','Week','Month','Year'];
  function healthReportPeriodChoices(type){return type==='Abstract'?HEALTH_ABSTRACT_PERIODS:HEALTH_DETAILED_PERIODS;}
  function healthReportPeriodMarkup(){
    return '<div class="ofa-health-field"><label for="healthReportPeriod">Report Period</label><div class="ofa-health-period-control" id="healthReportPeriodControl">'+
      '<select id="healthReportPeriod" required>'+options(HEALTH_ABSTRACT_PERIODS,null,'Today')+'</select>'+
      '<button type="button" id="healthReportPeriodDisplay" aria-haspopup="dialog" aria-expanded="false" class="ofa-health-period-display"></button>'+
      '<input type="hidden" id="healthReportAnchor" value="'+today()+'"></div></div>';
  }
  function bindHealthReportPeriod(root){
    const get=id=>root.querySelector('#'+id),period=get('healthReportPeriod'),control=get('healthReportPeriodControl'),display=get('healthReportPeriodDisplay'),anchor=get('healthReportAnchor'),from=get('healthReportFrom'),to=get('healthReportTo');
    function sync(){
      const kind=period.value,full=!HEALTH_ANCHORED_PERIODS.includes(kind);
      control.classList.toggle('is-full',full);display.hidden=full;from.disabled=kind!=='Between';to.disabled=kind!=='Between';
      from.max=today();to.max=today();
      if(kind!=='Between'){from.value='';to.value='';}
      syncHealthDates(root);
      if(full)return;
      const value=anchor.value||today();
      if(kind==='Date')display.textContent=healthDisplayDate(value);
      if(kind==='Week'){
        const range=periodDates(kind,value,'','');
        display.textContent=healthDisplayDate(range.from)+' to '+healthDisplayDate(range.to);
      }
      if(kind==='Month')display.textContent=HEALTH_MONTHS[Number(value.slice(5,7))-1].slice(0,3)+' '+value.slice(0,4);
      if(kind==='Year')display.textContent=value.slice(0,4);
      display.title=display.textContent;
    }
    function openPicker(){
      if(root.querySelector('.ofa-health-period-overlay')||display.hidden)return;
      const kind=period.value,popup=document.createElement('div');popup.className='ofa-health-modal ofa-health-period-overlay';
      const dialog=document.createElement('div');dialog.className='ofa-health-dialog ofa-health-period-dialog';dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-label','Choose '+kind);
      const heading=document.createElement('h3');heading.textContent='Select '+kind;dialog.appendChild(heading);
      const value=anchor.value||today(),now=today(),year=Number(value.slice(0,4)),month=Number(value.slice(5,7));
      let dateInput,monthInput,yearInput;
      function numericYear(){const el=document.createElement('input');el.type='number';el.min='1900';el.max=now.slice(0,4);el.step='1';el.value=String(year);el.setAttribute('aria-label','Year');return el;}
      if(kind==='Date'||kind==='Week'){
        dateInput=document.createElement('input');dateInput.type='date';dateInput.min='1900-01-01';dateInput.max=now;dateInput.value=value;dateInput.setAttribute('aria-label',kind==='Week'?'Choose any date in week':'Choose date');dialog.appendChild(dateInput);
        if(kind==='Week'){
          const range=document.createElement('div');range.className='ofa-health-period-preview';
          function update(){try{const d=periodDates('Week',dateInput.value,'','');range.textContent=healthDisplayDate(d.from)+' to '+healthDisplayDate(d.to);}catch(_){range.textContent='';}}
          dateInput.oninput=update;update();dialog.appendChild(range);
        }
      }else if(kind==='Month'){
        const row=document.createElement('div');row.className='ofa-health-period-month-year';monthInput=document.createElement('select');monthInput.setAttribute('aria-label','Month');
        HEALTH_MONTHS.forEach((name,i)=>{const opt=document.createElement('option');opt.value=String(i+1).padStart(2,'0');opt.textContent=name;monthInput.appendChild(opt);});monthInput.value=String(month).padStart(2,'0');yearInput=numericYear();row.append(monthInput,yearInput);dialog.appendChild(row);
      }else{yearInput=numericYear();dialog.appendChild(yearInput);}
      const invalidPeriod=(message,target)=>showHealthMessage(root,message,'error',target);
      const actionsBox=document.createElement('div');actionsBox.className='ofa-health-actions';actionsBox.innerHTML=button('healthPeriodToday','Today')+button('healthPeriodApply','Select',true)+button('healthPeriodClose','Close');dialog.appendChild(actionsBox);popup.appendChild(dialog);root.appendChild(popup);display.setAttribute('aria-expanded','true');
      const close=()=>{popup.remove();display.setAttribute('aria-expanded','false');if(display.isConnected)display.focus();};
      const accept=v=>{if(!v||v>today()||v<'1900-01-01'){invalidPeriod('Please select a valid date.',dateInput||yearInput);return;}anchor.value=v;sync();close();};
      popup.querySelector('#healthPeriodToday').onclick=()=>accept(today());
      popup.querySelector('#healthPeriodApply').onclick=()=>{
        if(dateInput){if(!dateInput.checkValidity()||!dateInput.value){invalidPeriod('Please select a valid date.',dateInput||yearInput);return;}accept(dateInput.value);return;}
        if(!yearInput.checkValidity()||!Number.isInteger(Number(yearInput.value))||Number(yearInput.value)<1900){invalidPeriod('Please select a valid year.',yearInput);return;}
        accept(String(Number(yearInput.value)).padStart(4,'0')+'-'+(kind==='Month'?monthInput.value:'01')+'-01');
      };
      popup.querySelector('#healthPeriodClose').onclick=close;
      popup.onclick=e=>{if(e.target===popup)close();};popup.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close();}});
      syncHealthDates(popup);(dateInput||monthInput||yearInput).focus();
    }
    function updateOptions(){
      const type=get('healthReportType').value,choices=healthReportPeriodChoices(type);
      const view=get('healthReportView');view.disabled=type!=='Detailed';view.value='Latest';
      const next=type==='Detailed'?'All':'Today';
      period.innerHTML=options(choices,null,next);period.value=next;
      sync();
    }
    period.onchange=sync;display.onclick=openPicker;
    get('healthReportType').addEventListener('change',updateOptions);
    get('healthReportView').addEventListener('change',()=>{period.value='All';sync();});
    updateOptions();
  }
  async function openReports(){
    access=null;
    const ctx=current(),selected=selectedHealthMember(ctx);
    if(!selected){openMenu();return;}
    const root=page('Medical Reports','<form id="healthReportForm"><div class="ofa-health-grid">'+
      healthLockedMember('healthReportMember',selected).replace('class="ofa-health-field"','class="ofa-health-field wide"')+
      select('healthReportPrivacy','Category Type',[{memberId:'Normal',name:'Normal Reports'},{memberId:'Sensitive',name:'Sensitive Reports'},{memberId:'All',name:'All Reports'}],'Normal',null,true)+
      select('healthReportRecordType','Record Type',HEALTH_V26_REPORT_TYPES,'','Any')+
      select('healthReportType','Report Type',['Abstract','Detailed'],'Abstract',null,true)+
      select('healthReportView','Record View',['Latest','History'],'Latest',null,false,true)+
      healthReportPeriodMarkup()+healthConditionSelectMarkup('healthReportCondition','Treatment / Condition','',true)+
      field('healthReportFrom','From Date','','date')+field('healthReportTo','To Date','','date')+
      select('healthReportDoctor','Doctor Name',[],'','Any')+select('healthReportFacility','Hospital / Clinic / Lab',[],'','Any')+
      select('healthReportFollow','Follow-up Date',[],'','Any')+select('healthReportTest','Test Type / Name',[],'','Any')+
      field('healthReportDescription','Description / Reason / Diagnosis')+field('healthReportVaccine','Vaccination')+
      '</div><div class="ofa-health-v27-lookup-action">'+button('healthReportLookup','Refresh Lists')+'</div></form>',actions([button('healthRunReport','Show Report',true),button('healthReportReset','Reset'),button('healthBack','Back'),button('healthHome','Home')]));
    nav(root);bind(root,'healthReportReset',openReports);
    const get=id=>root.querySelector('#'+id),form=get('healthReportForm');
    bindHealthReportPeriod(root);
    healthBindConditionSelect(root,ctx);
    function syncRecordFilters(){
      const type=get('healthReportRecordType').value,test=get('healthReportTest'),vaccine=get('healthReportVaccine'),condition=get('healthReportCondition');
      condition.disabled=!!type&&!['Prescription','Doctor Consultation'].includes(type);if(condition.disabled){condition.value='';condition.dataset.value='';}
      test.disabled=!!type&&type!=='Tests';
      vaccine.disabled=!!type&&type!=='Vaccination';
      if(test.disabled)test.value='';
      if(vaccine.disabled)vaccine.value='';
    }
    const lookupIds={doctor:'healthReportDoctor',facility:'healthReportFacility',followUpDate:'healthReportFollow',test:'healthReportTest'};
    let lookupRows=[],lookupSeq=0,lookupPrivacy='Normal',lookupLoading=false;
    function clearLookup(){lookupRows=[];for(const id of Object.values(lookupIds)){get(id).innerHTML=options([],'Any');get(id).value='';}}
    function syncLookup(){
      const selectedLookup={};for(const [k,id] of Object.entries(lookupIds))selectedLookup[k]=get(id).value;
      for(const [k,id] of Object.entries(lookupIds)){
        const el=get(id),values=healthLookupValues(lookupRows,k,selectedLookup);
        el.innerHTML=healthLookupOptions(values,k,'Any',selectedLookup[k]);el.value=values.includes(selectedLookup[k])?selectedLookup[k]:'';
      }
    }
    for(const id of Object.values(lookupIds))get(id).onchange=syncLookup;
    async function loadReportLookup(){
      if(root.querySelector('.ofa-health-modal'))return;
      const seq=++lookupSeq,privacy=get('healthReportPrivacy').value;
      lookupLoading=true;clearLookup();get('healthReportLookup').disabled=true;
      try{
        if(privacy!=='Normal')await ensureAccess(root);
        if(!root.isConnected||!same(ctx,current())||seq!==lookupSeq)return;
        const res=await healthTimedLookup({lookup:true,privacy,memberId:selected.memberId},ctx);
        if(!root.isConnected||!same(ctx,current())||seq!==lookupSeq||privacy!=='Normal'&&!accessToken())return;
        lookupRows=Array.isArray(res.lookup)?res.lookup:[];lookupPrivacy=privacy;syncLookup();
      }catch(err){if(root.isConnected&&seq===lookupSeq)status(root,err.message,'error');}
      finally{if(root.isConnected&&seq===lookupSeq){lookupLoading=false;get('healthReportLookup').disabled=false;}}
    }
    get('healthReportLookup').onclick=loadReportLookup;
    get('healthReportPrivacy').onchange=()=>{access=null;clearLookup();lookupPrivacy='Normal';loadReportLookup();};
    get('healthReportRecordType').onchange=()=>{syncRecordFilters();syncLookup();};
    const lookupTimer=setInterval(()=>{if(!root.isConnected||!same(ctx,current())){clearInterval(lookupTimer);return;}
      if(lookupPrivacy!=='Normal'&&!accessToken()&&!lookupLoading){clearLookup();lookupPrivacy='Normal';}
    },500);
    syncRecordFilters();loadReportLookup();
    bind(root,'healthRunReport',()=>{
      if(root.querySelector('.ofa-health-member-search-overlay,.ofa-health-period-overlay,.ofa-health-new-condition'))return;
      if(healthMemberRequired(root,'healthReportMember'))form.requestSubmit();
    });
    try{
      const members=await loadMembers(root,ctx);
      if(!members.some(m=>m.memberId===selected.memberId)){rememberHealthMember(ctx,null);openMenu();return;}
      form.onsubmit=async e=>{
        e.preventDefault();if(root.querySelector('.ofa-health-member-search-overlay,.ofa-health-period-overlay,.ofa-health-new-condition')||!healthMemberRequired(root,'healthReportMember'))return;
        const run=get('healthRunReport');if(run.disabled||root.querySelector('.ofa-health-modal'))return;run.disabled=true;
        try{
          const privacy=val(root,'healthReportPrivacy'),reportType=val(root,'healthReportType');
          const periodChoice=val(root,'healthReportPeriod'),recordView=reportType==='Detailed'?val(root,'healthReportView'):'History';
          const dates=periodDates(periodChoice,val(root,'healthReportAnchor'),val(root,'healthReportFrom'),val(root,'healthReportTo'));
          const filters=Object.assign({privacy,lookupExact:true,memberId:val(root,'healthReportMember'),recordType:val(root,'healthReportRecordType'),doctor:val(root,'healthReportDoctor'),facility:val(root,'healthReportFacility'),description:val(root,'healthReportDescription'),followUpDate:val(root,'healthReportFollow'),testType:val(root,'healthReportTest'),vaccination:val(root,'healthReportVaccine'),treatmentCondition:val(root,'healthReportCondition'),recordView},dates);
          if(privacy!=='Normal')await ensureAccess(root);
          if(!root.isConnected||!same(ctx,current()))return;
          const finish=healthLoading(root,'Opening Report...');
          try{
            const res=await request('healthList',{filters:JSON.stringify(filters)},ctx);
            if(root.isConnected)renderReport(res.records,members,reportType,ctx,privacy,periodChoice,recordView,filters.recordType,filters.treatmentCondition);
          }finally{finish();}
        }catch(err){if(root.isConnected)status(root,err.message,'error');}
        finally{run.disabled=false;}
      };
    }catch(err){get('healthRunReport').disabled=true;status(root,err.message,'error');}
  }
  function detailText(record,omitMedicine=false){
    const s=SCHEMA[record.recordType];if(!s)return '';
    const o=record.details||{},lines=[];
    s.fields.forEach(d=>{
      if(!o[d.key]||['hospitalised','procedureDone'].includes(d.key)&&o[d.key]!=='Yes')return;
      if(record.recordType==='Health Profile'&&['heightUnit','weightUnit'].includes(d.key))return;
      const unit=record.recordType==='Health Profile'&&['height','weight'].includes(d.key)?' '+(o[d.key+'Unit']||(d.key==='height'?'cm':'kg')):'';
      lines.push(d.label+': '+(d.type==='date'?formatHealthDate(o[d.key]):o[d.key])+unit);
    });
    if(s.rows&&!(omitMedicine&&s.rows.key==='medicines'))(o[s.rows.key]||[]).forEach((row,i)=>lines.push(s.rows.label+' '+(i+1)+': '+s.rows.fields.filter(d=>row[d.key]).map(d=>d.label+': '+(d.type==='date'?formatHealthDate(row[d.key]):row[d.key])).join('; ')));
    return lines.join('\n');
  }
  function healthDownloadMarkup(){
    return '<div class="ofa-health-download-wrap">'+
      '<button type="button" id="healthDownloadBtn" class="ofa-health-btn" aria-expanded="false" aria-controls="healthDownloadMenu">Download ▾</button>'+
      '<div id="healthDownloadMenu" class="ofa-health-download-menu" hidden>'+
button('healthWord','Word')+button('healthExcel','Excel')+button('healthPDF','PDF')+
       '</div></div>';
  }
  function bindHealthDownload(root){
    const trigger=root.querySelector('#healthDownloadBtn'),menu=root.querySelector('#healthDownloadMenu');
    const wrap=trigger.parentElement;
    function close(restoreFocus=false){
      menu.hidden=true;
      trigger.setAttribute('aria-expanded','false');
      document.removeEventListener('click',outside);
      document.removeEventListener('keydown',escape);
      if(restoreFocus&&trigger.isConnected&&!trigger.disabled)trigger.focus();
    }
    function outside(e){if(!root.isConnected||!wrap.contains(e.target))close();}
    function escape(e){if(e.key==='Escape'){e.preventDefault();close(true);}}
    trigger.onclick=()=>{
      if(trigger.disabled)return;
      if(!menu.hidden){close();return;}
      menu.hidden=false;
      trigger.setAttribute('aria-expanded','true');
      document.addEventListener('click',outside);
      document.addEventListener('keydown',escape);
    };
    menu.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>close(true),{capture:true}));
    return close;
  }
  function healthTestTypeText(record){
    const details=record.details||{};
    if(record.recordType==='Diagnostic Tests')return details.testType||record.subCategory||'';
    if(record.recordType==='Lab Tests'){
      const names=(Array.isArray(details.testResults)?details.testResults:[]).map(row=>row.name).filter(Boolean);
      return names.length?[...new Set(names)].join('; '):record.subCategory||record.category||'';
    }
    return '';
  }
  function healthVaccinationText(record){return record.recordType==='Vaccination'?(record.details||{}).vaccine||'':'';}
  function healthAbstractPeriod(record,period){
    const d=String(record.recordDate||'');
    if(period==='Daily')return {key:d,label:healthDisplayDate(d)};
    if(period==='Weekly'){
      const range=periodDates('Week',d,'','');
      return {key:range.from,label:healthDisplayDate(range.from)+' to '+healthDisplayDate(range.to)};
    }
    if(period==='Monthly')return {key:d.slice(0,7),label:HEALTH_MONTHS[Number(d.slice(5,7))-1]+' '+d.slice(0,4)};
    if(period==='Yearly')return {key:d.slice(0,4),label:d.slice(0,4)};
    return {key:'',label:''};
  }
  function healthAbstractData(records,names,period,reportKind=''){
    const grouped=['Daily','Weekly','Monthly','Yearly'].includes(period),groups=new Map();
    records.forEach(record=>{
      const date=healthAbstractPeriod(record,period),displayType=['Prescription','Hospitalisation','Surgery / Procedure'].includes(reportKind)?reportKind:healthDisplayType(record.recordType),key=JSON.stringify([date.key,record.memberId,displayType]);
      let item=groups.get(key);
      if(!item){item={date,name:names.get(record.memberId)||record.memberId,type:displayType,count:0};groups.set(key,item);}
      item.count++;
    });
    return Array.from(groups.values()).sort((a,b)=>b.date.key.localeCompare(a.date.key)||a.name.localeCompare(b.name)||a.type.localeCompare(b.type)).map((row,i)=>[i+1,...(grouped?[row.date.label]:[]),row.name,row.type,row.count]);
  }
  // Display-only projection. The full records remain untouched for Edit and medical history.
  function healthRecordMedicines(record){const list=(record.details||{}).medicines;return Array.isArray(list)?list:[];}
  function healthMedicineCondition(record,medicine){return String(medicine?.condition||(record.details||{}).treatmentCondition||'').trim();}
  function healthMedicineName(m){return [m?.name,m?.strength].filter(Boolean).join(' ');}
  function healthMedicineSchedule(m){const a=m?.dosage||'',b=m?.frequency||'';return [a,b&&b!==a?b:''].filter(Boolean).join(' / ');}
  function healthRecordIsPrescription(r){return r.recordType==='Prescription'||r.recordType==='Doctor Consultation'&&(healthRecordMedicines(r).length>0||(r.attachments||[]).some(a=>a.section==='Prescription'));}
  function healthReportMedicineRows(records,view,conditionFilter=''){
    const seen=new Set(),norm=v=>String(v||'').trim().replace(/\s+/g,' ').toLowerCase();
    // Server returns descending date/time order. Mark every explicit status as seen before deciding Active.
    return records.map(r=>healthRecordMedicines(r).filter((m,i)=>{
      const condition=norm(healthMedicineCondition(r,m)),name=norm(healthMedicineName(m));
      if(conditionFilter&&condition!==norm(conditionFilter))return false;
      if(view!=='Latest')return true;
      if(Array.isArray(r.activeMedicineIndexes))return r.activeMedicineIndexes.includes(i);
      if(!condition||!name)return false;
      const key=JSON.stringify([r.memberId,condition,name]);
      if(seen.has(key))return false;seen.add(key);
      return ['New','Continue','Active'].includes(m.medicineStatus);
    }));
  }
  function healthPrescriptionAttachments(r){return (r.attachments||[]).filter(a=>r.recordType==='Prescription'?a.section!=='Hospital':a.section==='Prescription');}
  function healthMedicineColumn(medicines,field){
    if(!medicines.length)return '';
    return medicines.map(m=>{
      let value=m[field]||'';
      if(field==='startDate'||field==='endDate')value=formatHealthDate(value);
      if(field==='medicineStatus'&&!value)value='Unknown';
      if(field==='name')return [m.name,m.strength].filter(Boolean).join(' ')||'—';
      return medicines.length>1?([m.name,m.strength].filter(Boolean).join(' ')||'Medicine')+': '+(value||'—'):(value||'—');
    }).join('\n');
  }
  function healthPrescriptionOtherDetails(r,m){
    const d=r.details||{},lines=[];
    const append=(label,value)=>{if(value)lines.push(label+': '+value);};
    append('Time',r.recordTime);append('Category',r.category);append('Sub Category',r.subCategory);
    append('Description',r.description);append('Prescription Notes',d.remarks);
    if(m){append('Food',m.food);append('Medicine Time',m.time);append('Instructions',m.notes);}
    append('Follow-up Date',formatHealthDate(r.followUpDate));
    if(r.reminder&&r.reminder.enabled)append('Reminder',window.ONEFAMILE_HEALTH_REMINDER.format(r.reminder));
    append('Privacy',r.privacy);
    return lines.join(' • ');
  }
  function healthDetailedReportData(records,names,view,reportKind='',conditionFilter=''){
    const medicineRows=healthReportMedicineRows(records,view,conditionFilter);
    const showMedicines=!['Hospitalisation','Surgery / Procedure'].includes(reportKind)&&(reportKind==='Prescription'||records.some(healthRecordIsPrescription));
    const prescriptionOnly=reportKind==='Prescription'||records.length>0&&records.every(r=>r.recordType==='Prescription');
    const medicineHeaders=['Treatment / Condition','Medicine','Dosage / Schedule','Status','Medicine Change','Replaces','Start Date','End Date'];
    const headers=prescriptionOnly?['S.No','Date','Member','Doctor','Hospital / Clinic / Lab',...medicineHeaders,'Other Details','Attachments']:
      ['S.No','Date','Member','Record Type','Doctor','Hospital / Clinic / Lab','Description','Test Type / Name','Vaccination',...(showMedicines?medicineHeaders:[]),'Details','Follow-up Date','Reminder','Privacy','Attachments'];
    const data=[],recordIndexes=[];
    records.forEach((r,i)=>{
      const isPrescription=healthRecordIsPrescription(r),meds=medicineRows[i];
      // In a Prescription report skip historical inactive rows in Latest; document-only entries
      // are retained without inventing a medication status.
      if(prescriptionOnly&&view==='Latest'&&healthRecordMedicines(r).length&&!meds.length)return;
      if(prescriptionOnly&&conditionFilter&&!meds.length)return;
      const list=showMedicines&&meds.length?meds:[null];
      for(const m of list){
        const attachmentNames=(prescriptionOnly?healthPrescriptionAttachments(r):r.attachments).map(a=>a.name).join('; ');
        const medCells=m?[healthMedicineCondition(r,m)||'Not entered',healthMedicineName(m),healthMedicineSchedule(m),m.medicineStatus||'Unknown',m.medicineChange||'',Array.isArray(m.replaces)?m.replaces.join(', '):'',formatHealthDate(m.startDate),formatHealthDate(m.endDate)]:Array(8).fill('');
        const common=[data.length+1,formatHealthDate(r.recordDate),names.get(r.memberId)||r.memberId];
        const detail=detailText(r,true),quick=healthPrescriptionOtherDetails(r,m);
        let row;
        if(prescriptionOnly)row=[...common,r.doctor||'',r.facility||'',...medCells,[quick,!m?'Prescription document; no medicine details entered.':''].filter(Boolean).join(' • '),attachmentNames];
        else row=[...common,['Hospitalisation','Surgery / Procedure'].includes(reportKind)?reportKind:healthDisplayType(r.recordType),r.doctor,r.facility,r.description,healthTestTypeText(r),healthVaccinationText(r),...(showMedicines?medCells:[]),[detail,m&&r.recordType==='Prescription'?quick:''].filter(Boolean).join('\n'),formatHealthDate(r.followUpDate),window.ONEFAMILE_HEALTH_REMINDER.format(r.reminder),r.privacy,attachmentNames];
        data.push(row);recordIndexes.push(i);
      }
    });
    return {headers,data,recordIndexes,prescriptionOnly};
  }
  function renderReport(records,members,type,ctx,privacy,period='All',recordView='History',reportKind='',conditionFilter=''){
    if(type!=='Detailed'&&recordView==='Latest'&&reportKind==='Prescription'){
      const meds=healthReportMedicineRows(records,recordView,conditionFilter);
      records=records.filter((r,i)=>meds[i].length||(!conditionFilter&&!healthRecordMedicines(r).length&&healthPrescriptionAttachments(r).length));
    }
    const names=new Map(members.map(m=>[m.memberId,m.name]));
    const grouped=['Daily','Weekly','Monthly','Yearly'].includes(period);
    const detailed=type==='Detailed'?healthDetailedReportData(records,names,recordView,reportKind,conditionFilter):null;
    const headers=detailed?detailed.headers:['S.No',...(grouped?[{Daily:'Date',Weekly:'Week',Monthly:'Month',Yearly:'Year'}[period]]:[]),'Member','Record Type','Total'];
    const data=detailed?detailed.data:healthAbstractData(records,names,period,reportKind);
    const pureTable='<table><thead><tr>'+headers.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+data.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
    const colClass=h=>h==='Details'?' class="ofa-health-details-col"':h==='Other Details'?' class="ofa-health-prescription-notes"':h==='Start Date'||h==='End Date'?' class="ofa-health-report-date-col"':'';
    const table='<table'+(detailed?.prescriptionOnly?' class="ofa-health-prescription-table"':'')+'><thead><tr>'+headers.map(h=>'<th'+colClass(h)+'>'+esc(h)+'</th>').join('')+(detailed?'<th>Edit</th>':'')+'</tr></thead><tbody>'+data.map((row,i)=>{
      const recordIndex=detailed?detailed.recordIndexes[i]:-1,record=detailed?records[recordIndex]:null;
      return '<tr>'+row.map((v,j)=>{
        if(detailed&&j===headers.length-1)return '<td>'+record.attachments.map((a,k)=>detailed.prescriptionOnly&&!healthPrescriptionAttachments(record).includes(a)?'':'<button class="ofa-health-link" data-attachment="'+recordIndex+':'+k+'" type="button">'+esc(a.name)+'</button>').join('')+'</td>';
        return '<td'+colClass(headers[j])+'>'+esc(v)+'</td>';
      }).join('')+(detailed?'<td><button type="button" class="ofa-health-link" data-edit="'+recordIndex+'">Edit</button></td>':'')+'</tr>';
    }).join('')+'</tbody></table>';
    const count=records.length+' record(s)'+(detailed&&detailed.data.length!==records.length?' • '+detailed.data.length+' rows':'');
    const root=page(type+' Medical Reports','<div class="ofa-health-count">'+(detailed?(recordView==='Latest'?'Latest recorded entries':'History')+' • ':'')+count+'</div>'+(detailed&&recordView==='Latest'?'<small>Latest recorded medicines. Explicitly replaced, stopped and completed medicines are excluded. Older entries without a recorded change retain their recorded status. Results reflect the selected privacy scope and period; not verified current use.</small>':'')+'<div class="ofa-health-table">'+(data.length?table:'No matching records.')+'</div>',actions([healthDownloadMarkup(),button('healthReportBack','Back'),button('healthHome','Home')]));
    const closeDownload=bindHealthDownload(root);
    bind(root,'healthReportBack',()=>{closeDownload();openReports();});
    bind(root,'healthHome',()=>{closeDownload();goHome();});
    async function confirmExport(fn){try{if(privacy!=='Normal')await ensureAccess(root);if(!same(ctx,current())||!root.isConnected)return;await fn();}catch(err){status(root,err.message,'error');}}
    const csvCell=v=>{let s=String(v==null?'':v);if(/^[\s]*[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
    bind(root,'healthExcel',()=>confirmExport(()=>saveBlob(new Blob(['\ufeff'+[headers,...data].map(row=>row.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'oneFaMiLe_Medical_Report.csv')));
    bind(root,'healthWord',()=>confirmExport(()=>saveBlob(new Blob(['<html><meta charset="utf-8"><h2>Medical Report</h2>'+pureTable+'</html>'],{type:'application/msword'}),'oneFaMiLe_Medical_Report.doc')));
    bind(root,'healthPDF',()=>confirmExport(async()=>{

    const downloadBtn = root.querySelector('#healthDownloadBtn');

    if(downloadBtn.disabled)return;

    downloadBtn.disabled = true;

    try {

        const loadPdfScript = src => new Promise((resolve,reject)=>{

            const script = document.createElement('script');

            script.src = src;
            script.onload = resolve;
            script.onerror = ()=>{
                script.remove();
                reject(new Error('PDF library loading failed.'));
            };

            document.head.appendChild(script);

        });

        if(!window.jspdf?.jsPDF){

            await loadPdfScript(
                'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js'
            );

        }

        const {jsPDF} = window.jspdf;

        if(typeof jsPDF.API.autoTable !== 'function'){

            await loadPdfScript(
                'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.4/jspdf.plugin.autotable.min.js'
            );

        }

        if(!root.isConnected || !same(ctx,current()) ||
           (privacy !== 'Normal' && !accessToken())){

            throw new Error('Report access expired. Please reopen the report.');

        }

        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a4'
        });

        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();

        doc.setFont('helvetica','bold');
        doc.setFontSize(15);
        doc.setTextColor(45,82,116);

        doc.text(
            type + ' Medical Report',
            pageWidth / 2,
            12,
            {align:'center'}
        );

        doc.autoTable({

            head: [headers],
            body: data,

            startY: 18,
            theme: 'grid',

            margin: {
                top: 10,
                bottom: 10,
                left: 8,
                right: 8
            },

            showHead: 'everyPage',

            horizontalPageBreak: true,
            horizontalPageBreakRepeat: 0,

            styles: {
                font: 'helvetica',
                fontSize: 7,
                cellPadding: 1.5,
                overflow: 'linebreak',
                valign: 'middle'
            },

            headStyles: {
                fillColor: [234,244,255],
                textColor: [45,82,116]
            }

        });

        const totalPages = doc.getNumberOfPages();

        for(let p=1;p<=totalPages;p++){

            doc.setPage(p);
            doc.setFontSize(8);
            doc.setTextColor(100);

            doc.text(
                p + ' / ' + totalPages,
                pageWidth / 2,
                pageHeight - 4,
                {align:'center'}
            );

        }

        if(!root.isConnected || !same(ctx,current()) ||
           (privacy !== 'Normal' && !accessToken())){

            throw new Error('Report access expired.');

        }

        doc.save('oneFaMiLe_Medical_Report.pdf');

    } finally {

        if(root.isConnected && same(ctx,current()) &&
           (privacy === 'Normal' || accessToken())){

            downloadBtn.disabled = false;

        }

    }

}));
    root.querySelectorAll('[data-edit]').forEach(el=>el.onclick=async()=>{
      const r=records[Number(el.dataset.edit)];
      try{if(r.privacy==='Sensitive')await ensureAccess(root);if(root.isConnected)openForm(r,members,true);}
      catch(err){status(root,err.message,'error');}
    });
    root.querySelectorAll('[data-attachment]').forEach(el=>el.onclick=()=>{const [i,j]=el.dataset.attachment.split(':').map(Number);openHealthAttachment(root,records[i],records[i].attachments[j],ctx,privacy!=='Normal');});
    // Do not leave sensitive results displayed after the temporary authorization expires.
    if(privacy!=='Normal'){
      const timer=setInterval(()=>{if(!root.isConnected){clearInterval(timer);return;}if(!accessToken()||!same(ctx,current())){clearInterval(timer);closeDownload();root.querySelector('.ofa-health-panel').textContent='Sensitive access expired. Reopen Medical Reports.';root.querySelectorAll('.ofa-health-actions button').forEach(b=>{if(!['healthReportBack','healthHome'].includes(b.id))b.disabled=true;});}},1000);
    }
  }
  function openAbout(){
    const root=page('About Health & Medical','<p>Record medical visits, measurements, tests, prescriptions, hospital stays, procedures and vaccinations for your registered Health Members.</p><p>Health Profile and sensitive records require your Sensitive Pass Code to view. Normal records are also restricted to the authenticated family owner.</p><p>Use Medical Reports to search and edit. Attachments are retrieved through the authorized app, not public Drive links.</p><p>Record medicines only as prescribed. Reminders are optional record-level notifications, not a substitute for clinical care.</p>',actions([button('healthBack','Back'),button('healthHome','Home')]));nav(root);
  }
  function install(){const b=$('healthBtn');if(!b){setTimeout(install,250);return;}b.onclick=openMenu;}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
