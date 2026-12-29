
/* oneFaMiLe Activities module — report page structure follows expense.js */
(function(){
  'use strict';
const API = window.ONEFAMILE_CONFIG.apiUrl;
  const $ = id => document.getElementById(id);
  // Close the Activities download menu on any tap outside the menu wrapper.
  // Use capture-phase pointer/touch events for consistent iPhone Safari behavior.
  function installActivityDownloadMenuDismiss(){
    const key='__oneFaMiLeActivityDownloadOutsideHandler';
    const previous=window[key];
    if(previous){
      document.removeEventListener('pointerdown',previous,true);
      document.removeEventListener('touchstart',previous,true);
    }
    const handler=event=>{
      const target=event.target;
      if(target && typeof target.closest==='function' && target.closest('.expense-download-wrap')) return;
      const menu=$('activityDownloadMenu');
      if(menu) menu.classList.add('hidden');
    };
    window[key]=handler;
    document.addEventListener('pointerdown',handler,true);
    document.addEventListener('touchstart',handler,true);
  }
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const today = () => {const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
  const fmt = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const showDate = v => {const s=String(v||'').slice(0,10);const m=s.match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?`${m[3]}-${m[2]}-${m[1].slice(2)}`:s};
  function family(){try{return JSON.parse(localStorage.getItem('currentFamily')||'{}')}catch(_){return {}}}
  function token(){return sessionStorage.getItem('sessionToken')||''}
  function request(action,fields={}){const f=family();const body=new URLSearchParams({action,sessionToken:token(),familyId:String(f.familyId||''),...fields});return fetch(API,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body}).then(r=>r.json())}
  async function compressActivityPhoto(file){
    const dataUrl = await new Promise((resolve,reject)=>{
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result||''));
      reader.onerror = () => reject(new Error('Unable to read selected photo.'));
      reader.readAsDataURL(file);
    });
    const img = await new Promise((resolve,reject)=>{
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Invalid photo selected.'));
      image.src = dataUrl;
    });
    const maxDimension=1400;
    const scale=Math.min(1,maxDimension/Math.max(img.width,img.height));
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(img.width*scale));
    canvas.height=Math.max(1,Math.round(img.height*scale));
    const ctx=canvas.getContext('2d');
    if(!ctx)throw new Error('Unable to process selected photo.');
    ctx.drawImage(img,0,0,canvas.width,canvas.height);
    let quality=0.75;
    let result=canvas.toDataURL('image/jpeg',quality);
    while(result.length*0.75>250*1024&&quality>0.3){quality-=0.1;result=canvas.toDataURL('image/jpeg',quality)}
    if(result.length*0.75>700*1024)throw new Error('Photo is too large. Please choose a smaller photo.');
    return result;
  }
  const ACTIVITY_CONFIG = {
    'Daily Activity': {'Personal':['Morning Routine','Exercise','Reading','Shopping','Personal Work','Rest','Others'],'Family':['Family Time','Family Care','Family Discussion','Visiting Relatives','Others'],'Household':['Cooking','Cleaning','Groceries','Repairs','Home Maintenance','Others'],'Health':['Medicine','Walking','Yoga','Health Check-up','Diet','Others'],'Friends':['Phone Call','Meeting Friends','Visiting Friends','Get-together','Others'],'Office':['Office Work','Meeting','Field Visit','Official Call','Meet Officials','Others'],'Others':['General Work','Other Activity','Others']},
    'Task': {'Personal':['Personal Work','Shopping','Learning','Follow-up','Others'],'Family':['Family Work','Family Responsibilities','Relatives Work','Others'],'Household':['Cleaning','Repairs','Maintenance','Groceries','Others'],'Health':['Medicine','Health Check-up','Exercise','Follow-up','Others'],'Friends':['Contact Friend','Visit','Help Friend','Others'],'Office':['Office Work','File Work','Field Work','Meet Officials','Follow-up','Others'],'Education':['Study','Exam Preparation','Assignment','Application','Others'],'Official':['Official Work','Documentation','Inspection','Report Submission','Others'],'Social':['Social Service','Community Work','Function Arrangements','Others'],'Others':['General Task','Other Work','Others']},
    'Event': {'Personal':['Personal Function','Celebration','Others'],'Family':['Birthday','Marriage','Family Function','Anniversary','Others'],'Household':['Housewarming','Home Function','Others'],'Health':['Health Camp','Medical Camp','Others'],'Friends':['Get-together','Birthday Party','Marriage','Family Function','Reunion','Others'],'Office':['Office Function','Office Celebration','Conference','Meetings','Others'],'Education':['School Event','College Event','Seminar','Others'],'Official':['Official Function','Inauguration','Public Meeting','Others'],'Social':['Community Event','Cultural Programme','Festival','Others'],'Others':['General Event','Other Programme','Others']},
    'Reminder': {'Personal':['Personal Work','Important Date','Follow-up','Others'],'Family':['Family Reminder','Birthday','Anniversary','Others'],'Household':['Bill Payment','Maintenance','Groceries','Others'],'Health':['Medicine','Doctor Visit','Health Check-up','Others'],'Friends':['Birthday','Call Friend','Meeting','Others'],'Office':['Office Work','Meeting','Official Call','Deadline','Others'],'Education':['Exam Date','Assignment','Application Deadline','Others'],'Official':['Due Date','Document Submission','Application Follow-up','Others'],'Social':['Function','Festival','Community Event','Others'],'Others':['General Reminder','Other','Others']},
    'Meeting': {'Personal':['Personal Meeting','Discussion','Others'],'Family':['Family Discussion','Planning','Others'],'Household':['Home-related','Repairs','Purchase','Others'],'Friends':['Meeting','Get-together','Others'],'Office':['Office Meeting','Review Meeting','Conference','Team Meeting','Meet Officials','Others'],'Others':['General Meeting','Other Discussion','Others']},
    'Appointment': {'Personal':['Personal Work','Personal Visit','Follow-up'],'Family':['Family Visit','Family Consultation','Follow-up'],'Health':['Doctor Visit','Hospital Visit','Medical Test','Dental Visit','Follow-up'],'Friends':['Meet Friend','Personal Visit','Others'],'Office':['Office Visit','Meet Officials','Document Submission','Follow-up'],'Education':['School Visit','College Visit','Counselling','Admission'],'Official':['Office Visit','Application','Certificate','Verification'],'Others':['General Appointment','Other']}
 ,
    'Others': {'Others':['Others']}
  };
  // Report categories are derived directly from ACTIVITY_CONFIG.
  // Do not depend on the separate Expenses module or a global CATEGORIES variable.
  const reportCategoryKeys = () => [...new Set(Object.values(ACTIVITY_CONFIG).flatMap(group => Object.keys(group)))].sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base'}));
  const reportSubCategoryKeys = category => [...new Set(Object.values(ACTIVITY_CONFIG).flatMap(group => category ? (group[category] || []) : Object.values(group).flat()))].sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base'}));
  const statusOptions=['Pending','In Progress','On Hold','Completed','Cancelled','Not Necessary'];
  const priorityOptions=['Low','Normal','High','Urgent'];
  const repeatOptions=['Does not repeat','Daily','Weekly','Monthly','Yearly','Custom'];
  const categoryKeys = type => Object.keys(ACTIVITY_CONFIG[type] || {'Others':['Other']});
  const subCategoryKeys = (type,category) => (ACTIVITY_CONFIG[type] || {'Others':['Other']})[category] || [];
  const sensitiveFlag = value => value === true || ['true','yes','1','sensitive'].includes(String(value == null ? '' : value).trim().toLowerCase());
  const customChoice = '＋ Custom text…';
  function dropdown(items,placeholder,allowCustom=true){return `<option value="">${esc(placeholder)}</option>${items.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('')}${allowCustom?`<option value="__custom__">${esc(customChoice)}</option>`:''}`}
  function field(label,id,control,wide=false){return `<div class="expense-field${wide?' wide':''}" data-field="${esc(id)}"><label class="expense-label" for="${esc(id)}">${esc(label)}</label>${control}</div>`}
  function selectField(id,label,items,placeholder,required=false,wide=false,allowCustom=true){return field(label,id,`<select id="${id}" name="${id}"${required?' required':''}>${dropdown(items,placeholder,allowCustom)}</select>${allowCustom?`<input id="${id}Custom" class="activity-custom-input" type="text" placeholder="Type a custom value" aria-label="Custom ${esc(label)}" hidden>`:''}`,wide)}
  let cached=[], lastRows=[], dateAscending=true, activeAccess='normal', reportSettings=null, currentReportContext=null;
  function options(items,placeholder='Select',preserve=false){const list=preserve?items.slice():items.slice().sort((a,b)=>String(a).localeCompare(String(b),undefined,{sensitivity:'base'}));return `<option value="">${esc(placeholder)}</option>`+list.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('')}
  // Report Type and Report Period are mandatory selections, so do not show a blank placeholder option.
  function reportChoiceOptions(items,selected=''){return items.map(x=>`<option value="${esc(x)}"${x===selected?' selected':''}>${esc(x)}</option>`).join('')}
  function page(html){if(typeof window.showPage==='function')window.showPage(html);else{const el=$('homeContent')||$('pageContent')||$('mainContent');if(el)el.innerHTML=html}}
  function title(text){return typeof window.pageTitle==='function'?window.pageTitle(text,'images/colorbtns/Activities1.png'):`<h2 class="page-title">${esc(text)}</h2>`}
  function shell(text,inner,inside=false){return `<div class="expense-page activity-page"><h2 class="expense-title">${esc(text)}</h2>${inner}${inside?'':'<div class="expense-actions"><button type="button" class="expense-secondary" id="activityModuleBack">← Back</button></div>'}</div>`}
  function backToMenu(){try{openMenu();return}catch(e){console.warn('Activities menu navigation failed',e)}const b=$('activitiesBtn');if(b)b.click();else if(typeof window.showHome==='function')window.showHome()}
  function bindBack(){const b=$('activityModuleBack');if(b)b.onclick=backToMenu}
  function status(message,type=''){const el=$('activityStatus');if(el){el.textContent=message||'';el.className='expense-status '+type}}
  // Fixed toast for Add Activity save/validation messages. It overlays the page
  // instead of taking layout space, so the Save / Reset / Back buttons do not move.
  function activityToast(message,type='info',duration=3200){
    let el=$('activityToast');
    if(!el){el=document.createElement('div');el.id='activityToast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.appendChild(el);}
    clearTimeout(window.activityToastTimer);
    clearTimeout(window.activityToastHideTimer);
    const bg=type==='success'?'#218838':type==='error'?'#b42318':type==='warning'?'#9a6700':'#2d5274';
    el.textContent=message||'';
    el.style.cssText=`position:fixed;top:calc(env(safe-area-inset-top, 0px) + 16px);left:50%;transform:translateX(-50%);z-index:2147483647;max-width:calc(100vw - 28px);width:max-content;box-sizing:border-box;padding:11px 17px;border-radius:10px;background:${bg};color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.22);font-size:14px;font-weight:600;text-align:center;line-height:1.35;white-space:normal;opacity:1;display:block;pointer-events:none;transition:opacity .25s ease`;
         window.activityToastTimer=setTimeout(()=>{
       if(el){
         el.style.opacity='0';
         window.activityToastHideTimer=setTimeout(()=>{if(el.style.opacity==='0')el.style.display='none'},260);
       }
     },duration);
  }
  function styleOnce(){if($('activityReportStyles'))return;const st=document.createElement('style');st.id='activityReportStyles';st.textContent=`
    .activity-page{max-width:1100px;margin:0 auto}.activity-page .expense-panel{padding:12px;background:#f0f7ff;border:1px solid #c4d4ff;border-radius:14px;box-sizing:border-box}
.activity-page .expense-filter-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));row-gap:5px;column-gap:8px;align-items:start}
.activity-page .activity-fields-grid{
    display:grid!important;
    grid-template-columns:repeat(2,minmax(0,1fr))!important;
    row-gap:5px!important;
    column-gap:8px!important;
    align-items:start;
}
.activity-page .activity-fields-grid>[data-field="activityType"]{grid-column:auto!important}
    .activity-page .activity-fields-grid>[data-field="activityPhotos"]{grid-column:1/-1!important;min-width:0;width:100%;box-sizing:border-box}
    .activity-page .activity-photo-picker{display:flex;align-items:center;gap:7px;flex-wrap:nowrap;width:100%;min-width:0;box-sizing:border-box}
    .activity-page .activity-photo-picker button{height:40px;min-height:40px;max-height:40px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:0 8px;border:1px solid #9bb9d4;border-radius:8px;background:#fff;color:#2477c8;font-weight:600;flex:0 0 auto}
    .activity-page .activity-photo-picker #activityPhotoChooseBtn{width:72px;min-width:72px}
    .activity-page .activity-photo-picker .activity-photo-slot{width:46px;min-width:46px;height:40px;min-height:40px;max-height:40px}
    .activity-page .activity-photo-picker .activity-photo-slot.has-photo{background:#d9f2df;border-color:#218838;color:#218838}
    .activity-page .activity-photo-count{display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1 1 76px;min-width:76px;max-width:100%;margin:0 0 0 auto;color:#526b80;font-size:clamp(9px,2.7vw,12px);line-height:1.15;text-align:center;white-space:normal;overflow-wrap:normal;box-sizing:border-box}
    .activity-page .activity-fields-grid>[data-field="reminderFields"]{display:contents!important;grid-column:1/-1!important;width:100%;min-width:0}.activity-page .activity-fields-grid>[data-field="reminderFields"][hidden]{display:none!important}
    .activity-page .activity-fields-grid>[data-field="reminderFields"] .activity-reminder-grid{margin:0!important}
    .activity-page .activity-fields-grid>.expense-field{min-width:0;width:100%;max-width:100%;box-sizing:border-box}
    .activity-page .activity-fields-grid>.expense-field input,.activity-page .activity-fields-grid>.expense-field select,.activity-page .activity-fields-grid>.expense-field textarea{width:100%;min-width:0;max-width:100%;box-sizing:border-box}

    .activity-page .activity-description-date-row{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-items:start;width:100%;min-width:0;box-sizing:border-box;margin-top:10px}.activity-page .activity-description-date-row>.expense-field{min-width:0;width:100%;max-width:100%;box-sizing:border-box}.activity-page .activity-description-date-row textarea{min-height:40px}.activity-page .activity-schedule-date-row{grid-column:auto;width:100%;margin-top:0}.activity-page .activity-schedule-date-row .expense-field{max-width:100%}.activity-page .activity-id-line{display:flex!important;flex-direction:row!important;align-items:center!important;gap:5px!important;white-space:nowrap!important;overflow:visible;grid-column:1 / -1!important;justify-self:start!important;align-self:start!important;width:100%;min-height:28px;color:#888!important;font-weight:500!important;text-align:left!important;line-height:28px}.activity-page .activity-reminder-toggle-wrap{display:block;min-width:0;width:100%;box-sizing:border-box}
    .activity-page .activity-reminder-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;grid-column:1/-1;width:100%;min-width:0;box-sizing:border-box}.activity-page .activity-reminder-grid>.expense-field{grid-column:auto!important;min-width:0!important;width:100%!important;max-width:100%!important;box-sizing:border-box}.activity-page .activity-reminder-grid input,.activity-page .activity-reminder-grid select{width:100%!important;min-width:0!important;max-width:100%!important;box-sizing:border-box}.activity-page .activity-section-title{font-size:16px;color:#2477c8;border-bottom:1px solid #c4d4ff;padding:8px 0 5px;margin:12px 0 8px}.activity-page .activity-custom-input{margin-top:5px}.activity-page [hidden],.activity-page .expense-field.hidden{display:none!important}
   .activity-page .expense-field{min-width:0;display:flex;flex-direction:column;gap:2px}
.activity-page .expense-label{font-size:12px;font-weight:600;color:#2d5274;display:block;white-space:normal;line-height:1.15;margin:0;padding:0}
    .activity-page .expense-field input,.activity-page .expense-field select,.activity-page .expense-field textarea{width:100%;min-width:0;max-width:100%;box-sizing:border-box;min-height:40px;padding:8px 10px;border:1px solid #9bb9d4;border-radius:8px;background:#fff;color:#222;font:inherit}
    .activity-page .expense-filter-grid>.expense-field{min-width:0;width:100%;max-width:100%;box-sizing:border-box}
   .activity-page .expense-filter-grid>.expense-field input,
.activity-page .expense-filter-grid>.expense-field select{
    display:block;
    width:100%;
    min-width:0;
    max-width:100%;
    height:30px;
    min-height:30px;
    max-height:30px;
    padding:3px 8px;
    font-size:13px;
    box-sizing:border-box;
}
    .activity-page .expense-filter-grid>.expense-field textarea{width:100%;min-width:0;max-width:100%;min-height:40px;box-sizing:border-box}
    .activity-page #actFromDate,
.activity-page #actToDate {
    margin: 0 !important;
    -webkit-appearance: none !important;
    appearance: none !important;
}


.activity-page .expense-filter-grid input:disabled,
.activity-page .expense-filter-grid select:disabled {
    background: #eaf4ff !important;
    opacity: 1 !important;
    cursor: default !important;
}
    .activity-page .expense-filter-grid>.expense-field input[type="time"]{-webkit-appearance:none;appearance:none;height:40px!important;min-height:40px!important;max-height:40px!important;line-height:22px;box-sizing:border-box;padding:8px 10px}

    .activity-page .expense-report-inline{display:flex;flex-direction:column;gap:5px}.activity-page .expense-report-actions{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:nowrap;margin:12px 0}
    .activity-page .expense-report-actions>button,.activity-page .expense-download-wrap>button{white-space:nowrap}.activity-page .expense-download-wrap{position:relative}
    .activity-page .expense-download-menu{position:absolute;right:0;top:100%;z-index:9999;display:flex;flex-direction:column;min-width:100px;background:#fff;border:1px solid #9ab;border-radius:8px;box-shadow:0 4px 12px #0002}
    .activity-page .expense-download-menu.hidden{display:none}.activity-page .expense-download-menu button{background:#fff;border:0;padding:9px 14px;text-align:left;color:#222}
    .activity-page .expense-results{width:100%;max-width:100%;overflow-x:auto;overflow-y:visible;margin-top:8px;-webkit-overflow-scrolling:touch}.activity-page .expense-results table{width:max-content;min-width:100%;table-layout:auto;border-collapse:collapse;background:#fff;font-size:13px}.activity-page .expense-results th,.activity-page .expense-results td{border:1px solid #c4d4ff;padding:7px 8px;text-align:left;vertical-align:top;white-space:normal;word-break:normal;overflow-wrap:break-word;min-width:95px;max-width:220px}.activity-page .expense-results th{white-space:normal}.activity-page .expense-results th:nth-child(7),.activity-page .expense-results td:nth-child(7){min-width:150px;max-width:300px}
    .activity-page .expense-results th.report-center,.activity-page .expense-results td.report-center{text-align:center!important;vertical-align:middle!important;width:1%;min-width:58px;max-width:108px;padding:6px 4px;white-space:normal;overflow-wrap:anywhere}
    .activity-page .expense-results th.report-center:nth-child(4),.activity-page .expense-results td.report-center:nth-child(4),.activity-page .expense-results th.report-center:nth-child(11),.activity-page .expense-results td.report-center:nth-child(11){min-width:76px;max-width:92px}
    .activity-page .expense-results th.report-center:nth-child(5),.activity-page .expense-results td.report-center:nth-child(5),.activity-page .expense-results th.report-center:nth-child(12),.activity-page .expense-results td.report-center:nth-child(12){min-width:62px;max-width:78px}
    .activity-page .expense-results th{background:#dce7ff;color:#2d5274;position:sticky;top:0}.activity-page .expense-report-subheading th{background:#fff!important;text-align:left;border-top:1px solid #c4d4ff;border-bottom:1px solid #c4d4ff;color:#2d5274}
    .activity-page .expense-report-year th{font-size:22px!important;font-weight:700;padding:10px 8px;background:#fff!important;color:#218838!important}.activity-page .expense-report-month th{font-size:16px!important;font-weight:700;padding:8px;background:#fff!important;color:#e67e22!important}
    .activity-page .expense-report-total td{font-weight:700;background:#fff!important;border-top:1px solid #c4d4ff}.activity-page .expense-abstract-title{font-size:23px;text-align:center;color:#3477b7;margin:10px 0 8px;font-weight:700}
    .activity-page .expense-abstract-heading{font-size:18px;font-weight:700;color:#e67e22;margin:8px 0;padding:8px;border-bottom:1px solid #c4d4ff}
    .activity-page .expense-summary{display:flex;align-items:center;gap:8px;width:100%;margin:10px 0 14px;box-sizing:border-box;flex-wrap:nowrap}.activity-page .expense-summary-card{display:flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap;min-width:0;min-height:44px;box-sizing:border-box;padding:9px 8px;border:1px solid #c4d4ff;border-radius:8px;flex:1 1 50%;width:50%;line-height:1.2}.activity-page .expense-summary-card small,.activity-page .expense-summary-card strong{display:inline-flex;align-items:center;line-height:1.2}.activity-page .expense-summary-card small{font-size:clamp(9px,2.6vw,12px)}.activity-page .expense-summary-card strong{font-size:clamp(10px,2.9vw,14px)}
    .activity-page .activity-date-sort-field .expense-date-sort{display:flex;align-items:center;justify-content:center;width:100%;min-width:0;max-width:100%;height:40px;min-height:40px;max-height:40px;box-sizing:border-box;padding:8px 10px;border:1px solid #9bb9d4;border-radius:8px;background:#fff;color:#222;font:inherit;white-space:nowrap;box-shadow:none}
    .activity-page #activityDownloadBtn,.activity-page #activityReportBack,.activity-page #activityModuleBack{background:transparent!important;background-color:transparent!important;color:#2477c8!important;border:1.5px solid #2477c8!important;box-shadow:none!important}
.activity-page .expense-panel:has(#activityDownloadBtn) .expense-report-actions{display:flex!important;align-items:stretch!important;gap:8px!important;width:100%!important;box-sizing:border-box!important}
.activity-page .expense-panel:has(#activityDownloadBtn) .expense-report-actions>.expense-download-wrap,.activity-page .expense-panel:has(#activityDownloadBtn) .expense-report-actions>button{flex:1 1 0!important;width:0!important;min-width:0!important;max-width:none!important;box-sizing:border-box!important}
.activity-page .expense-panel:has(#activityDownloadBtn) .expense-report-actions>.expense-download-wrap>button{display:block!important;width:100%!important;min-width:0!important;box-sizing:border-box!important}.activity-page .expense-status{margin:8px 0;white-space:pre-wrap}.activity-page .expense-panel .expense-actions:has(#activityVerifyPass){display:flex!important;justify-content:center!important;align-items:center!important;gap:16px!important;width:100%!important;text-align:center!important}.activity-page #activityVerifyPass,.activity-page #activityModuleBack{flex:0 0 140px!important;min-width:140px!important;max-width:140px!important}
    @media(max-width:600px){.activity-page .expense-filter-grid{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:8px;row-gap:5px}.activity-page .expense-filter-grid>.expense-field{grid-column:auto;min-width:0}.activity-page .expense-filter-grid .wide{grid-column:1/-1}.activity-page .expense-report-actions{gap:6px}.activity-page .expense-report-actions button{min-width:0;flex:1 1 0;padding:8px 4px;font-size:12px}.activity-page .expense-summary-card{padding:8px 5px;gap:3px}}

    /* Activity form alignment and spacing fixes */
    .activity-page .activity-description-date-row .expense-label,
    .activity-page .activity-description-date-row label{
      text-align:left!important;align-self:stretch!important;width:100%!important;
      margin-left:0!important;margin-right:0!important;justify-self:start!important;
    }
    .activity-page .activity-description-date-row>.expense-field{
      align-items:stretch!important;gap:5px!important;
    }
    .activity-page .activity-reminder-grid{
      row-gap:16px!important;column-gap:10px!important;margin-top:14px!important;
    }
    .activity-page .activity-reminder-grid .expense-label{
      text-align:left!important;align-self:stretch!important;width:100%!important;
      margin:0 0 5px 0!important;justify-self:start!important;
    }
    .activity-page .activity-reminder-grid .expense-field{gap:5px!important;align-items:stretch!important}
   
    @media(max-width:600px){
      .activity-page .activity-description-date-row .expense-label,
      .activity-page .activity-reminder-grid .expense-label{text-align:left!important}
      .activity-page .activity-reminder-grid{row-gap:16px!important;margin-top:14px!important}
    }


    .activity-page .activity-reminder-grid [data-field="reminderTime"] input[type="time"]{
      display:block!important;-webkit-appearance:none!important;appearance:none!important;
      width:100%!important;min-width:0!important;max-width:100%!important;
      height:40px!important;min-height:40px!important;max-height:40px!important;
      line-height:22px!important;padding:8px 10px!important;margin:0!important;
      box-sizing:border-box!important;border:1px solid #9bb9d4!important;
      border-radius:8px!important;background:#fff!important;font:inherit!important;
    }
    .activity-page .activity-reminder-grid{row-gap:10px!important;column-gap:10px!important;margin-top:0!important;align-items:start!important}
    .activity-page .activity-reminder-grid>.expense-field{margin:0!important}
    .activity-page .activity-reminder-grid .expense-label{white-space:normal!important}
    .activity-page .activity-fields-grid>[data-field="reminderFields"]{margin-top:0!important;align-items:start!important}

    /* Report refinements: fixed scroll viewport, centered two-line headers, and report-page date sort */
    .activity-page .expense-results{max-height:55vh!important;overflow:auto!important;overscroll-behavior:contain}
    /* Detailed Activities: remove the real gap above the table; do not overlap margins. */
    .activity-page.activity-report-detailed .expense-results{margin-top:0!important;overflow-x:auto!important;overflow-y:auto!important;position:relative!important;isolation:isolate!important}
    .activity-page.activity-report-detailed #actReportOutput>.expense-summary{margin-bottom:0!important;padding-bottom:0!important}
    .activity-page.activity-report-detailed #actReportOutput>.expense-results{margin-top:0!important;padding-top:0!important}
    .activity-page.activity-report-detailed #actReportOutput>.expense-results table{margin:0!important;border-spacing:0!important}
    .activity-page.activity-report-detailed #actReportOutput>.expense-results table thead th{position:sticky!important;top:0!important;z-index:100!important;background:#dce7ff!important;background-color:#dce7ff!important;background-clip:border-box!important}
    .activity-page .expense-results table th{height:58px;box-sizing:border-box;vertical-align:middle!important;text-align:center!important;line-height:1.15;overflow-wrap:normal;word-break:normal;min-width:76px;max-width:112px;padding:6px 5px}.activity-page .expense-results table th:nth-child(11){min-width:92px;max-width:96px}.activity-page .expense-results table th:nth-child(12),.activity-page .expense-results table th:nth-child(13){min-width:82px;max-width:92px}
    .activity-page .expense-results th.report-center,.activity-page .expense-results td.report-center{vertical-align:middle!important}
    .activity-page .expense-results td.report-vcenter{vertical-align:middle!important}
    .activity-page .expense-results .activity-abstract-center{text-align:center!important;vertical-align:middle!important}
    /* Abstract date-grouped reports: compact S.No, Year, Month and No columns. */
    .activity-page.activity-report-abstract .expense-results th.activity-abstract-col-sno,.activity-page.activity-report-abstract .expense-results td.activity-abstract-col-sno{width:1%!important;min-width:42px!important;max-width:50px!important;padding-left:4px!important;padding-right:4px!important;white-space:nowrap!important}
    .activity-page.activity-report-abstract .expense-results th.activity-abstract-col-year,.activity-page.activity-report-abstract .expense-results td.activity-abstract-col-year{width:1%!important;min-width:56px!important;max-width:66px!important;padding-left:5px!important;padding-right:5px!important;white-space:nowrap!important}
    .activity-page.activity-report-abstract .expense-results th.activity-abstract-col-month,.activity-page.activity-report-abstract .expense-results td.activity-abstract-col-month{width:1%!important;min-width:78px!important;max-width:100px!important;padding-left:5px!important;padding-right:5px!important;white-space:nowrap!important}
    .activity-page.activity-report-abstract .expense-results th.activity-abstract-col-no,.activity-page.activity-report-abstract .expense-results td.activity-abstract-col-no{width:68px!important;min-width:68px!important;max-width:72px!important;padding:4px 3px!important;white-space:normal!important;line-height:1.08!important;overflow-wrap:normal!important}
    .activity-page.activity-report-abstract .expense-results th.activity-abstract-col-week-no,.activity-page.activity-report-abstract .expense-results td.activity-abstract-col-week-no{width:58px!important;min-width:58px!important;max-width:62px!important;padding:4px 3px!important;white-space:normal!important}
    .activity-page.activity-report-abstract .expense-results th.activity-abstract-col-due-2days,.activity-page.activity-report-abstract .expense-results td.activity-abstract-col-due-2days{width:62px!important;min-width:62px!important;max-width:66px!important;padding:4px 2px!important;white-space:normal!important;line-height:1.08!important}
    .activity-page.activity-report-abstract .expense-results th.activity-abstract-col-due-tomorrow,.activity-page.activity-report-abstract .expense-results td.activity-abstract-col-due-tomorrow{width:66px!important;min-width:66px!important;max-width:70px!important;padding:4px 2px!important;white-space:normal!important;line-height:1.08!important}
    .activity-page.activity-report-abstract .expense-results th.activity-abstract-col-due-today,.activity-page.activity-report-abstract .expense-results td.activity-abstract-col-due-today{width:62px!important;min-width:62px!important;max-width:66px!important;padding:4px 2px!important;white-space:normal!important;line-height:1.08!important}
    /* Detailed report column widths: compact S.No/Edit, readable Status and two-line Scheduled Time. */
    .activity-page .expense-results th.report-sno,.activity-page .expense-results td.report-sno{width:36px!important;min-width:36px!important;max-width:36px!important;padding:4px 2px!important;white-space:nowrap!important;text-align:center!important;overflow-wrap:normal!important}
    .activity-page .expense-results th.report-status,.activity-page .expense-results td.report-status{width:96px!important;min-width:96px!important;max-width:108px!important;white-space:nowrap!important;text-align:center!important;overflow-wrap:normal!important}
    .activity-page .expense-results th.report-scheduled-date,.activity-page .expense-results td.report-scheduled-date{width:76px!important;min-width:76px!important;max-width:84px!important;text-align:center!important}
    .activity-page .expense-results th.report-scheduled-time,.activity-page .expense-results td.report-scheduled-time{width:82px!important;min-width:82px!important;max-width:88px!important;text-align:center!important;white-space:nowrap!important}
    .activity-page .expense-results th.report-edit-cell,.activity-page .expense-results td.report-edit-cell{width:48px!important;min-width:48px!important;max-width:48px!important;padding:4px 2px!important;text-align:center!important;vertical-align:middle!important;white-space:nowrap!important}
    .activity-page .expense-results .activity-edit-text{display:inline-block!important;width:100%!important;min-width:0!important;padding:2px 0!important;margin:0!important;border:0!important;border-radius:0!important;background:transparent!important;color:#2477c8!important;box-shadow:none!important;font:inherit!important;font-weight:600!important;text-align:center!important;text-decoration:none!important;white-space:nowrap!important;cursor:pointer!important}
    .activity-page .expense-results table thead th{height:48px!important;min-height:48px!important;padding:4px 5px!important;line-height:1.05!important;vertical-align:middle!important}
    .activity-page .expense-summary-card{justify-content:center!important;gap:4px!important;white-space:nowrap!important}
    .activity-page .expense-summary-card small,.activity-page .expense-summary-card strong{white-space:nowrap!important}
    .activity-page .activity-date-sort-field{display:none!important}
    .activity-page #activityReportDateSort{width:100%;margin:0 0 10px;padding:8px 10px;border:1.5px solid #2477c8;border-radius:8px;background:transparent;color:#2477c8;font-weight:700}
    .activity-page.activity-report-abstract #activityReportDateSort{display:none!important}

    /* Report page only: reduce the large gap before the single report title. */
    .activity-page.activity-report-view>.expense-title{margin-top:-70px!important;margin-bottom:12px!important;padding-top:0!important}
    /* Download, Date Order, and Back remain in one row with equal widths. */
    .activity-page .expense-panel:has(#activityReportDateSort) .expense-report-actions{display:flex!important;align-items:stretch!important;justify-content:space-between!important;gap:8px!important;flex-wrap:nowrap!important;width:100%!important;box-sizing:border-box!important}
    .activity-page .expense-panel:has(#activityReportDateSort) .expense-report-actions>.expense-download-wrap,
    .activity-page .expense-panel:has(#activityReportDateSort) .expense-report-actions>button{flex:1 1 0!important;width:0!important;min-width:0!important;max-width:none!important;box-sizing:border-box!important}
    .activity-page .expense-panel:has(#activityReportDateSort) .expense-report-actions>.expense-download-wrap>button{display:block!important;width:100%!important;min-width:0!important;box-sizing:border-box!important}
    .activity-page #activityReportDateSort{margin:0!important;min-width:0!important;max-width:none!important;box-sizing:border-box!important;white-space:nowrap!important;padding:8px 4px!important;font-size:12px!important;flex:1 1 0!important}
   /* Reports Filter Page - Fixed Bottom Actions */
   .activity-page:has(.activity-filter-actions) > .expense-title{
    margin-top:-55px!important;
    margin-bottom:5px!important;
    padding-top:0!important;
    padding-bottom:0!important;
    position:relative!important;
    z-index:1!important;
}
.activity-page .expense-panel:has(.activity-filter-actions){
    padding:14px 8px 8px!important;
    min-height:0!important;
height:var(--activity-filter-height,60vh)!important;
overflow-y:auto!important;
    overflow-x:hidden!important;
    overscroll-behavior-y:contain;
    box-sizing:border-box!important;
}
.activity-page .expense-panel > .expense-report-actions.activity-filter-actions{
position:fixed!important;
    left:50%!important;
    bottom:calc(env(safe-area-inset-bottom, 0px) + 8px)!important;
    transform:translateX(-50%)!important;
    display:grid!important;
    grid-template-columns:repeat(4,minmax(0,1fr))!important;
    gap:6px!important;
    width:calc(100% - 24px)!important;
    max-width:1076px!important;
    margin:0!important;
    padding:8px!important;
    background:rgba(240,247,255,.97)!important;
    border:1px solid #c4d4ff!important;
    border-radius:14px!important;
    box-sizing:border-box!important;
    z-index:99999!important;
}

.activity-page .activity-filter-actions>button{
    width:100%!important;
    min-width:0!important;
    max-width:none!important;
height:32px!important;
min-height:32px!important;
max-height:32px!important;
margin:0!important;
padding:0 2px!important;
font-size:clamp(11px,3vw,14px)!important;
    white-space:nowrap!important;
    box-sizing:border-box!important;
}

.activity-page .activity-filter-actions>button.expense-secondary{
    background:transparent!important;
    color:#2477c8!important;
    border:1.5px solid #2477c8!important;
    box-shadow:none!important;
}
    /* Add Activity: keep Save, Reset and Back equal-width inside the form panel. */
    .activity-page #activityForm{width:100%!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important}
    .activity-page #activityForm .expense-actions{display:grid!important;
grid-template-columns:repeat(4,minmax(0,1fr))!important;
align-items:stretch!important;justify-content:stretch!important;gap:8px!important;width:100%!important;min-width:0!important;max-width:100%!important;margin:12px 0 0!important;padding:0!important;position:static!important;box-sizing:border-box!important}
.activity-page #activityForm .expense-actions>button{
    display:flex!important;
    align-items:center!important;
    justify-content:center!important;
    flex:initial!important;
    width:100%!important;
    min-width:0!important;
    max-width:100%!important;
    height:32px!important;
    min-height:32px!important;
    max-height:32px!important;
    margin:0!important;
    padding:0 2px!important;
    white-space:nowrap!important;
    box-sizing:border-box!important;
    font-size:clamp(11px,3vw,14px)!important;
}
/* Compact the three report summary cards and remove excess top gap. */
    .activity-page .expense-summary{margin:2px 0 9px!important;gap:6px!important}
    .activity-page #actReportOutput>.expense-summary{margin-top:0!important}
    .activity-page .expense-summary-card{height:auto!important;min-height:38px!important;padding:5px 4px!important;gap:3px!important;line-height:1.1!important}
    .activity-page .expense-summary-card small{font-size:clamp(11px,3vw,14px)!important;white-space:nowrap!important}
    .activity-page .expense-summary-card strong{font-size:clamp(13px,3.6vw,17px)!important;white-space:nowrap!important}
    /* Reset remains transparent with a blue outline, matching the secondary action style. */
.activity-page #activityResetBtn,
.activity-page #activityFormHome{
    background:transparent!important;
    background-color:transparent!important;
    color:#2477c8!important;
    border:1.5px solid #2477c8!important;
    box-shadow:none!important;
}  .activity-page #activityForm .activity-fields-grid input:disabled,
.activity-page #activityForm .activity-fields-grid select:disabled,
.activity-page #activityForm .activity-fields-grid textarea:disabled {
    background: #eaf4ff !important;
    opacity: 1 !important;
    cursor: default !important;
}
.activity-page .activity-fields-grid>[data-field="completedDate"] {
    grid-column:auto!important;
}
.activity-page .activity-fields-grid>[data-field="reminderEnabled"] {
    grid-column:1/-1!important;
    width:100%!important;
    min-width:0!important;
    box-sizing:border-box!important;
}
    /* Add Activity title: place it just below the fixed oneFaMiLe header. */
    .activity-page.activity-form-view>.expense-title{
      /* Reduce the excessive top gap without moving the title behind the fixed header. */
margin-top:-55px!important;
margin-bottom:5px!important;
padding-top:0!important;
position:relative!important;z-index:1!important;
    }
    /* Keep Add Activity actions fixed at the bottom of the visible screen. */
    .activity-page.activity-form-view #activityForm{
      padding-bottom:78px!important;
    }
    .activity-page.activity-form-view #activityForm .expense-actions{
      position:fixed!important;left:50%!important;bottom:calc(env(safe-area-inset-bottom, 0px) + 8px)!important;
      transform:translateX(-50%)!important;width:calc(100% - 24px)!important;
      max-width:1076px!important;margin:0!important;padding:8px!important;
      background:rgba(240,247,255,.97)!important;border:1px solid #c4d4ff!important;
      border-radius:14px!important;box-shadow:0 -3px 12px rgba(45,82,116,.12)!important;
      z-index:99999!important;
    }
    /* Reduce form control heights by about 10 percent (40px to 36px). */
    .activity-page.activity-form-view #activityForm .activity-fields-grid input:not([type="hidden"]):not([type="checkbox"]),
    .activity-page.activity-form-view #activityForm .activity-fields-grid select,
    .activity-page.activity-form-view #activityForm .activity-fields-grid textarea,
    .activity-page.activity-form-view #activityForm .activity-reminder-grid input,
    .activity-page.activity-form-view #activityForm .activity-reminder-grid select{
      height:30px!important;min-height:30px!important;max-height:30px!important;
padding:3px 8px!important;box-sizing:border-box!important;
    }
    .activity-page.activity-form-view #activityForm .activity-photo-picker button,
.activity-page.activity-form-view #activityForm .activity-photo-picker .activity-photo-slot{
    height:30px!important;
    min-height:30px!important;
    max-height:30px!important;
}
    /* Reduce vertical space between each field label and its input box. */
    .activity-page.activity-form-view #activityForm .expense-field{
      gap:2px!important;
    }
    .activity-page.activity-form-view #activityForm .expense-label{
      margin:0!important;padding:0!important;line-height:1.15!important;
    }
   
/* Add Activity - Single Row Reminder Layout */

.activity-page.activity-form-view
.activity-fields-grid>[data-field="reminderFields"]{
    display:grid!important;
    grid-column:1/-1!important;
    grid-template-columns:minmax(0,1fr)!important;
    row-gap:0!important;
    column-gap:4px!important;
    margin:0!important;
    padding:0!important;
    width:100%!important;
    min-width:0!important;
    align-items:start!important;
    box-sizing:border-box!important;
}

.activity-page.activity-form-view
.activity-fields-grid>[data-field="reminderFields"].reminder-active{
grid-template-columns:20% 30% 30% 20%!important;
column-gap:0!important;
}
.activity-page.activity-form-view #activityForm
[data-field="reminderFields"].reminder-active
.expense-field>input,

.activity-page.activity-form-view #activityForm
[data-field="reminderFields"].reminder-active
.expense-field>select{
    border:1px solid #9bb9d4!important;
    border-radius:0!important;
    border-right:0!important;
    margin:0!important;
    box-shadow:none!important;
}

.activity-page.activity-form-view #activityForm
[data-field="reminderFields"].reminder-active
#reminderEnabled{
    border-radius:8px 0 0 8px!important;
}

.activity-page.activity-form-view #activityForm
[data-field="reminderFields"].reminder-active
#reminderTime{
    border-right:1px solid #9bb9d4!important;
    border-radius:0 8px 8px 0!important;
}
.activity-page.activity-form-view
.activity-fields-grid>[data-field="reminderFields"]
.expense-label{
    min-height:26px!important;
    display:flex!important;
    align-items:flex-end!important;
    font-size:11px!important;
    line-height:1.15!important;
}

.activity-page.activity-form-view
.activity-fields-grid>[data-field="reminderFields"].reminder-active
input,
.activity-page.activity-form-view
.activity-fields-grid>[data-field="reminderFields"].reminder-active
select{
    font-size:11px!important;
    padding:3px 2px!important;
}
.activity-page.activity-form-view #activityForm
[data-field="reminderFields"] input[type="date"],
.activity-page.activity-form-view #activityForm
[data-field="reminderFields"] input[type="time"]{
    padding:0 2px!important;
    line-height:normal!important;
    align-items:center!important;
}

.activity-page.activity-form-view #activityForm
[data-field="reminderFields"] input::-webkit-date-and-time-value{
    margin:0!important;
    min-height:0!important;
}

.activity-page.activity-form-view #activityForm
[data-field="reminderFields"] input::-webkit-datetime-edit{
    padding:0!important;
}
/* Yearly Reminder - Single Calendar Button */

.activity-page.activity-form-view #activityForm
.activity-yearly-date{
    display:block!important;
    width:100%!important;
    min-width:0!important;
    box-sizing:border-box!important;
}

.activity-page.activity-form-view #activityForm
.activity-yearly-date select[hidden]{
    display:none!important;
}

.activity-page.activity-form-view #activityForm
#reminderMonthPicker,
.activity-page.activity-form-view #activityForm
#reminderYearPicker{
    display:flex!important;
    align-items:center!important;
    justify-content:center!important;
    width:100%!important;
    min-width:0!important;
    height:30px!important;
    min-height:30px!important;
    max-height:30px!important;
    border:1px solid #9bb9d4!important;
    border-right:0!important;
    border-radius:0!important;
    background:#fff!important;
    color:#222!important;
    padding:0 2px!important;
    margin:0!important;
    font-size:11px!important;
    font-weight:400!important;
    box-shadow:none!important;
    box-sizing:border-box!important;
    cursor:pointer!important;
}
/* Yearly Reminder - Calendar Popup */

.activity-page #activityYearCalendar{
    position:fixed!important;
    inset:0!important;
    z-index:200000!important;
    display:flex;
    align-items:center;
    justify-content:center;
    padding:12px;
    background:rgba(0,0,0,.35);
    box-sizing:border-box;
}

.activity-page #activityYearCalendar[hidden]{
    display:none!important;
}

.activity-page .activity-year-calendar-panel{
    width:100%;
    max-width:340px;
    max-height:85vh;
    overflow-y:auto;
    padding:14px;
    background:#fff;
    border:1px solid #9bb9d4;
    border-radius:14px;
    box-shadow:0 5px 20px rgba(0,0,0,.2);
    box-sizing:border-box;
}

.activity-page .activity-year-calendar-title{
    font-size:16px;
    font-weight:700;
    color:#2d5274;
    text-align:center;
    margin-bottom:12px;
}

.activity-page .activity-year-calendar-months{
    display:grid;
    grid-template-columns:repeat(6,minmax(0,1fr));
    gap:4px;
}

.activity-page .activity-year-calendar-month-name{
    text-align:center;
    font-size:15px;
    font-weight:600;
    color:#2d5274;
    border-top:1px solid #c4d4ff;
    margin-top:12px;
    padding:10px 0;
}

.activity-page .activity-year-calendar-days{
    display:grid;
    grid-template-columns:repeat(7,minmax(0,1fr));
    gap:4px;
}

.activity-page #activityYearCalendarMonths button,
.activity-page #activityYearCalendarDays button{
    width:100%!important;
    min-width:0!important;
    height:34px!important;
    min-height:34px!important;
    padding:0!important;
    margin:0!important;
    border:1px solid #c4d4ff!important;
    border-radius:6px!important;
    background:#eaf4ff!important;
    color:#2d5274!important;
    font-size:12px!important;
    font-weight:500!important;
    box-shadow:none!important;
    cursor:pointer;
}

.activity-page #activityYearCalendarMonths button.selected,
.activity-page #activityYearCalendarDays button.selected{
    background:#2477c8!important;
    border-color:#2477c8!important;
    color:#fff!important;
    font-weight:600!important;
}

.activity-page #activityYearCalendarCancel,
.activity-page #activityYearCalendarToday{
width:100%!important;
    height:32px!important;
    margin:12px 0 0!important;
    padding:0!important;
    border:1.5px solid #2477c8!important;
    border-radius:8px!important;
    background:transparent!important;
    color:#2477c8!important;
    font-size:13px!important;
    box-shadow:none!important;
}
  `;document.head.appendChild(st)}
  function openMenu(){const btn=$('activitiesBtn');if(!btn)return;if(typeof window.updateMenuIcon==='function')window.updateMenuIcon();if(typeof window.setActiveButton==='function')window.setActiveButton(btn);page(title('Activities')+`<div class="grid-3x2">
    <button class="grid-btn" id="activityAddBtn"><img src="images/colorbtns/Add1.png" class="btn-icon"><span>Add Activity</span></button>
    <button class="grid-btn" id="activityReportsBtn"><img src="images/colorbtns/Reports1.png" class="btn-icon"><span>Reports</span></button>
    <button class="grid-btn" id="activityAboutBtn"><img src="images/colorbtns/About1.png" class="btn-icon"><span>About</span></button></div><div style="text-align:center"><button class="back-btn" id="activityHomeBack">← Back</button></div>`);
    $('activityAddBtn').onclick=()=>openForm(null);
$('activityReportsBtn').onclick=()=>{
    reportSettings=null;
    dateAscending=true;
    renderReports('normal',false);
};                      $('activityAboutBtn').onclick=openAbout;$('activityHomeBack').onclick=()=>{const b=$('homeBtn');if(b)b.click();else if(typeof window.showHome==='function')window.showHome()};}
  function openForm(editRecord=null){
    styleOnce();
    const typeItems=Object.keys(ACTIVITY_CONFIG).filter(x=>x!=='Reminder');
    const inner=`<div class="expense-panel"><form id="activityForm" class="expense-form" autocomplete="off">
      <div class="expense-filter-grid activity-fields-grid" id="activityFieldsGrid">
      ${selectField('activityType','Activity Type',typeItems,'Select Type',true,false,false)}
      ${selectField('category','Category',[],'Select Activity Type first',true,false,false)}
      ${selectField('subCategory','Sub Category',[],'Select Category first',true,false,false)}
      ${field('Scheduled Date *','startDate','<input id="startDate" name="startDate" type="date" value="'+today()+'" required>')}
      ${field('Schedule Time','startTime','<input id="startTime" name="startTime" type="time">')}
      ${field('Photos','activityPhotos',`<div class="activity-photo-picker"><button type="button" id="activityPhotoChooseBtn" class="expense-secondary">Photo</button><button type="button" class="activity-photo-slot" id="activityPhotoSlot1" aria-label="Choose photo 1">1</button><button type="button" class="activity-photo-slot" id="activityPhotoSlot2" aria-label="Choose photo 2">2</button><button type="button" class="activity-photo-slot" id="activityPhotoSlot3" aria-label="Choose photo 3">3</button><small id="activityPhotoCount" class="activity-photo-count"><span>0 photos selected</span><span>(Maximum 3)</span></small><input id="activityPhotosFile" type="file" accept="image/*" multiple hidden></div>`,true)}
      ${field('Description','description','<textarea id="description" name="description" rows="2" maxlength="2000" placeholder="Enter details"></textarea>')}
      ${field('Status','status','<select id="status" name="status"><option value="Pending">Pending</option><option value="In Progress">In Progress</option><option value="On Hold">On Hold</option><option value="Completed">Completed</option><option value="Cancelled">Cancelled</option><option value="Not Necessary">Not Necessary</option></select>')}
      <div class="expense-filter-grid activity-reminder-grid" data-field="reminderFields">
${field('Reminder','reminderEnabled','<select id="reminderEnabled" name="reminderEnabled"><option value="false" selected>No</option><option value="true">Yes</option></select>')}
      ${field('Repeat','reminderRepeat','<select id="reminderRepeat" name="reminderRepeat"><option value="Once" selected>Once</option><option value="Daily">Daily</option><option value="Weekly">Weekly</option><option value="Monthly">Monthly</option><option value="Yearly">Yearly</option></select>')}
      ${field('Reminder Date','reminderDate','<input id="reminderDate" name="reminderDate" type="date">')}
    ${field('Reminder Date','reminderMonthDay',
    '<div class="activity-yearly-date">'+

    '<button type="button" id="reminderMonthPicker" '+
    'aria-label="Select Date" aria-haspopup="dialog">'+
    'Date</button>'+

    '<select id="reminderMonthDay" name="reminderMonthDay" hidden disabled>'+
    '<option value="">Date</option>'+
    Array.from({length:31},(_,i)=>
        '<option value="'+(i+1)+'">'+(i+1)+'</option>'
    ).join('')+
    '</select>'+

    '</div>'
)}
${field('Reminder Date','reminderYearly',
'<div class="activity-yearly-date">'+

'<button type="button" id="reminderYearPicker" '+
'aria-label="Select Month and Date" '+
'aria-haspopup="dialog">'+
'DD-MMM'+
'</button>'+
'<select id="reminderYearDay" name="reminderYearDay" aria-label="Day" hidden disabled>'+
        '<option value="">DD</option>'+
    Array.from({length:31},(_,i)=>
        '<option value="'+(i+1)+'">'+(i+1)+'</option>'
    ).join('')+
    '</select>'+

'<select id="reminderYearMonth" name="reminderYearMonth" aria-label="Month" hidden disabled>'+
        '<option value="">MM</option>'+
    ['Jan','Feb','Mar','Apr','May','Jun',
     'Jul','Aug','Sep','Oct','Nov','Dec'].map((m,i)=>
        '<option value="'+(i+1)+'">'+m+'</option>'
    ).join('')+
    '</select>'+

    '</div>'
)}
      ${field('Reminder Week','reminderWeek','<select id="reminderWeek" name="reminderWeek"><option value="">Select Weekday</option><option value="Monday">Monday</option><option value="Tuesday">Tuesday</option><option value="Wednesday">Wednesday</option><option value="Thursday">Thursday</option><option value="Friday">Friday</option><option value="Saturday">Saturday</option><option value="Sunday">Sunday</option></select>')}
      ${field('Reminder Time *','reminderTime','<input id="reminderTime" name="reminderTime" type="time">')}</div>
      ${field('Venue','venue','<input id="venue" name="venue" placeholder="Venue">')}
      ${field('Location / Link','locationLink','<input id="locationLink" name="locationLink" placeholder="Address or meeting link">')}
      ${field('Contact Person','appointmentPerson','<input id="appointmentPerson" name="appointmentPerson" placeholder="Enter contact name">')}
      ${field('Follow-up Date','followUpDate','<input id="followUpDate" name="followUpDate" type="date">')}
      ${field('Assigned To','assignedTo','<input id="assignedTo" name="assignedTo" placeholder="Family member / Self">')}
      ${selectField('priority','Priority',priorityOptions,'Select Priority')}
      ${field('Visible To','visibleTo','<select id="visibleTo" name="visibleTo"><option value="Normal" selected>Normal</option><option value="Sensitive">Sensitive</option></select>')}
${field('Completed Date','completedDate','<input id="completedDate" name="completedDate" type="date">',true)}
<input type="hidden" id="title" name="title" value="">
      </div>
      <div id="activityStatus" class="expense-status" role="status" aria-live="polite"></div><div class="expense-actions"><button type="submit" id="activitySaveBtn" class="expense-primary">Save</button><button type="reset" id="activityResetBtn" class="expense-secondary">Reset</button>
      <button type="button" id="activityModuleBack" class="expense-secondary">← Back</button>
      <button type="button" id="activityFormHome" class="expense-secondary">Home</button>
      </div>
</form></div>

<div id="activityYearCalendar" hidden>

    <div class="activity-year-calendar-panel"
         role="dialog"
         aria-modal="true"
         aria-labelledby="activityYearCalendarTitle">

        <div id="activityYearCalendarTitle"
             class="activity-year-calendar-title">
            Select Month & Date
        </div>

        <div id="activityYearCalendarMonths"
             class="activity-year-calendar-months">
        </div>

        <div id="activityYearCalendarMonthName"
             class="activity-year-calendar-month-name">
        </div>

        <div id="activityYearCalendarDays"
             class="activity-year-calendar-days">
        </div>

       <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">

    <button type="button" id="activityYearCalendarCancel">
        Close
    </button>

    <button type="button" id="activityYearCalendarToday">
        Today
    </button>

</div>

    </div>

</div>`;
    page(shell(editRecord?'Edit Activity':'Add Activity',inner,true));
    document.querySelector('.activity-page')?.classList.add('activity-form-view');
    bindBack();
    $('activityFormHome').onclick = () => {
    const b = $('homeBtn');

    if (b) {
        b.click();
    } else if (typeof window.showHome === 'function') {
        window.showHome();
    }
};
    // When Edit Activity was opened from a report, Back returns directly to
    // that same report output instead of navigating to the Activities menu.
    if(editRecord){
      const editBack=$('activityModuleBack');
      if(editBack)editBack.onclick=event=>{
        event.preventDefault();
        event.stopPropagation();
        const context=currentReportContext;
        if(context){
          renderReportPage(context.rows,context.type,context.kind,context.custom,context.period);
        }else{
          backToMenu();
        }
      };
    }
    if($('activitySaveBtn'))$('activitySaveBtn').textContent=editRecord?'Update':'Save';
    const form=$('activityForm'),type=$('activityType'),cat=$('category'),sub=$('subCategory');
    const activityPhotoInput=$('activityPhotosFile');
    let selectedActivityPhotos=[null,null,null];
    let activeActivityPhotoSlot=0;
    function updateActivityPhotoSlots(){
      let count=0;
      selectedActivityPhotos.forEach((file,index)=>{
        const slot=$('activityPhotoSlot'+(index+1));
        if(!slot)return;
        if(file){count++;slot.textContent='✓';slot.title=file.name;slot.classList.add('has-photo')}
        else{slot.textContent=String(index+1);slot.title='Choose photo '+(index+1);slot.classList.remove('has-photo')}
      });
      const countLabel=$('activityPhotoCount');
      if(countLabel)countLabel.innerHTML='<span>'+count+' photo(s) selected</span><span>(Maximum 3)</span>';
    }
    function openActivityPhotoPicker(slotIndex){
      activeActivityPhotoSlot=slotIndex;
      if(activityPhotoInput){activityPhotoInput.value='';activityPhotoInput.click()}
    }
    $('activityPhotoChooseBtn').onclick=()=>{
      const nextSlot=selectedActivityPhotos.findIndex(file=>!file);
      if(nextSlot<0){activityToast('Maximum 3 photos can be selected.','warning');return}
      openActivityPhotoPicker(nextSlot);
    };
    [1,2,3].forEach(number=>{
      const slot=$('activityPhotoSlot'+number);
      if(slot)slot.onclick=()=>openActivityPhotoPicker(number-1);
    });
    if(activityPhotoInput){
      activityPhotoInput.addEventListener('change',()=>{
        const files=Array.from(activityPhotoInput.files||[]);
        if(!files.length)return;
        if(files.some(file=>!file.type||!file.type.startsWith('image/'))){activityToast('Please select image files only.','error');activityPhotoInput.value='';return}
        if(files.length>3-activeActivityPhotoSlot){activityToast('You can select up to 3 photos.','warning');activityPhotoInput.value='';return}
        files.forEach((file,index)=>{selectedActivityPhotos[activeActivityPhotoSlot+index]=file});
        updateActivityPhotoSlots();activityPhotoInput.value='';
      });
    }
    updateActivityPhotoSlots();
    function val(id){const el=$(id);if(!el)return '';if(el.value==='__custom__')return ($(`${id}Custom`)?.value||'').trim();return el.value}
    function customToggle(id){const sel=$(id),inp=$(id+'Custom');if(!sel||!inp)return;const sync=()=>{inp.hidden=sel.value!=='__custom__';inp.required=sel.value==='__custom__';if(!inp.hidden)inp.focus()};sel.addEventListener('change',sync);sync()}
    function updateSub(){const old=val('subCategory');const custom=$('subCategoryCustom');if(custom){custom.value='';custom.hidden=true;custom.required=false}sub.innerHTML=dropdown(subCategoryKeys(val('activityType'),val('category')),'Select Sub Category',false);if(subCategoryKeys(val('activityType'),val('category')).includes(old))sub.value=old;}
    function updateCat(){const old=val('category');const custom=$('categoryCustom');if(custom){custom.value='';custom.hidden=true;custom.required=false}cat.innerHTML=dropdown(categoryKeys(val('activityType')),'Select Category',false);if(categoryKeys(val('activityType')).includes(old))cat.value=old;updateSub()}
    function show(id,yes){const el=document.querySelector(`[data-field="${id}"]`);if(el)el.hidden=!yes}
    // Reorder direct form fields safely. This helper was missing, which caused
    // updateVisibility() to throw before the Save handler could be attached.
    function arrangeActivityFields(order){
      const grid=$('activityFieldsGrid');
      if(!grid)return;
      const children=Array.from(grid.children);
      const fields=children.filter(el=>el.hasAttribute('data-field'));
      const byName=new Map(fields.map(el=>[el.getAttribute('data-field'),el]));
      order.forEach(name=>{
        const el=byName.get(name);
        if(el){grid.appendChild(el);byName.delete(name);}
      });
      // Keep any additional fields in their original order after the requested ones.
      fields.forEach(el=>{if(byName.has(el.getAttribute('data-field'))){grid.appendChild(el);byName.delete(el.getAttribute('data-field'));}});
    }
    function updateVisibility(){
    const t = val('activityType');

const isAssigned = ['Daily Activity','Task','Event','Meeting','Others'].includes(t);
      const isVenue = t !== 'Appointment';
      const isAppointment = t === 'Appointment';
    const reminderOn = val('reminderEnabled') === 'true';
    const isCompleted = val('status') === 'Completed';

    const enableField = (id, enabled) => {
        const el = $(id);
        if (!el) return;

        el.disabled = !enabled;

        if (!enabled) el.value = '';
    };

    show('assignedTo',true);
    show('priority',true);
    show('followUpDate',true);
    show('appointmentPerson',true);
    show('visibleTo',true);

    show('venue',isVenue);
    show('locationLink',!isVenue);

    enableField('assignedTo',isAssigned);
    enableField('venue',isVenue);
    enableField('locationLink',isAppointment);
enableField('followUpDate',['Task','Event','Meeting','Appointment'].includes(t));
      enableField('appointmentPerson',isAppointment);

show('completedDate',true);
enableField('completedDate',isCompleted);
show('reminderFields',true);

const reminderRow = document.querySelector(
    '[data-field="reminderFields"]'
);

if(reminderRow){
    reminderRow.classList.toggle(
        'reminder-active',
        reminderOn
    );
}

show('reminderRepeat',reminderOn);
show('reminderTime',reminderOn);
      syncReminderRequired();
   arrangeActivityFields([
    'activityType','description',
    'category','subCategory',
    'startDate','startTime',
    'status','completedDate',
    'reminderEnabled','reminderFields',
    'assignedTo','priority',
    'followUpDate','appointmentPerson',
    'venue','locationLink','visibleTo',
    'activityPhotos'
]);

    if($('title')){
        $('title').value =
            val('subCategory') || val('category') || t || 'Activity';
    }
}
    [type,cat,sub,$('priority'),$('status')].forEach(el=>{if(el)customToggle(el.id)});
    // Cascade refresh: changing a parent selection clears every field after it,
    // while preserving the parent selections that the user just made.
const cascadeOrder=[
    'activityType',
    'category',
    'subCategory',
    'startDate',
    'startTime',
    'description',
    'status',
    'reminderEnabled',
    'reminderRepeat',
    'reminderDate',
    'reminderWeek',
    'reminderMonthDay',
    'reminderYearDay',
    'reminderYearMonth',
    'reminderTime',
    'venue',
    'locationLink',
    'appointmentPerson',
    'followUpDate',
    'assignedTo',
    'priority',
    'completedDate'
];
    function clearFieldValue(id){
      const el=$(id);if(!el)return;
      if(el.type==='checkbox'||el.type==='radio')el.checked=false;
      else if(el.tagName==='SELECT'){
        el.value='';
        const custom=$(id+'Custom');if(custom){custom.value='';custom.hidden=true;custom.required=false}
      }else if(id==='startDate')el.value=today();
      else el.value='';
    }
    function refreshFieldsAfter(id){
      const index=cascadeOrder.indexOf(id);if(index<0)return;
      cascadeOrder.slice(index+1).forEach(clearFieldValue);
      // Restore the form's normal default values after clearing dependent fields.
      if($('status'))$('status').value='Pending';
      if($('reminderEnabled'))$('reminderEnabled').value='false';
      if($('reminderRepeat'))$('reminderRepeat').value='Once';if($('reminderWeek'))$('reminderWeek').value='';
      if($('priority'))$('priority').value='Normal';
      if($('startDate')&&!$('startDate').value)$('startDate').value=today();
      if($('visibleTo'))$('visibleTo').value='Normal';
    }
    
    type.addEventListener('change',()=>{refreshFieldsAfter('activityType');updateCat();updateVisibility()});
    cat.addEventListener('change',()=>{refreshFieldsAfter('category');updateSub();updateVisibility()});
    sub.addEventListener('change',()=>{refreshFieldsAfter('subCategory');updateVisibility()});
    $('reminderEnabled').addEventListener('change',()=>{
      // Switching Reminder from Yes to No must remove the old date and time.
      if($('reminderEnabled').value!=='true'){
        if(reminderDateInput)reminderDateInput.value='';
        if(reminderTimeInput)reminderTimeInput.value='';
        if($('reminderWeek'))$('reminderWeek').value='';
      }
      updateVisibility();
    });$('status').addEventListener('change',updateVisibility);
    const reminderDateInput=$('reminderDate'),reminderTimeInput=$('reminderTime');
    function syncReminderConstraints(){

const istNow = new Date(
    Date.now() + 330 * 60000
).toISOString();

const todayValue = istNow.slice(0,10);
    const unchangedOnce =
        editRecord &&
        sensitiveFlag(editRecord.reminderEnabled) &&
        String(editRecord.reminderRepeat || "").toLowerCase() === "once" &&
        $('reminderEnabled').value === "true" &&
        $('reminderRepeat').value === "Once" &&
        reminderDateInput?.value ===
            String(editRecord.reminderDate || "") &&
        reminderTimeInput?.value ===
            String(editRecord.reminderTime || "");

    if(reminderDateInput){

        if(unchangedOnce){
            reminderDateInput.removeAttribute('min');
        }else{
            reminderDateInput.min = todayValue;
        }
    }

    if(reminderTimeInput){

        if(!unchangedOnce &&
           reminderDateInput?.value === todayValue &&
           $('reminderRepeat').value === "Once"){

           reminderTimeInput.min = istNow.slice(11,16);

        }else{
            reminderTimeInput.removeAttribute('min');
        }
    }
}
    const yearlyMonthsShort = [
    'Jan','Feb','Mar','Apr','May','Jun',
    'Jul','Aug','Sep','Oct','Nov','Dec'
];

const yearlyMonthsFull = [
    'January','February','March','April',
    'May','June','July','August',
    'September','October','November','December'
];

const yearlyMonthDays = [
    31,29,31,30,31,30,
    31,31,30,31,30,31
];

let yearlyCalendarMonth = 1;
let calendarMode = 'yearly';

function updateYearlyPickerText(){

    const day = Number($('reminderYearDay').value);
    const month = Number($('reminderYearMonth').value);

    $('reminderYearPicker').textContent =
        day >= 1 && month >= 1 && month <= 12 &&
        day <= yearlyMonthDays[month-1]
        ? String(day).padStart(2,'0') +
          '-' + yearlyMonthsShort[month-1]
        : 'DD-MMM';
}

function updateMonthlyPickerText(){

    const picker = $('reminderMonthPicker');
    if(!picker) return;

    const day = Number($('reminderMonthDay').value);

    picker.textContent =
        day >= 1 && day <= 31
        ? String(day).padStart(2,'0')
        : 'Date';
}

function renderYearlyCalendar(){

    const monthly = calendarMode === 'monthly';

    const savedMonth =
        Number($('reminderYearMonth').value);

    const savedDay = monthly
        ? Number($('reminderMonthDay').value)
        : Number($('reminderYearDay').value);

    $('activityYearCalendarTitle').textContent =
        monthly ? 'Select Date' : 'Select Month & Date';

    $('activityYearCalendarMonths').style.display =
        monthly ? 'none' : '';

    $('activityYearCalendarMonthName').style.display =
        monthly ? 'none' : '';

    $('activityYearCalendarMonths').innerHTML =
        yearlyMonthsShort.map((month,index)=>
            '<button type="button" data-month="'+
            (index+1)+'" class="'+
            (yearlyCalendarMonth === index+1
                ? 'selected' : '')+'">'+
            month+'</button>'
        ).join('');

    $('activityYearCalendarMonthName').textContent =
        yearlyMonthsFull[yearlyCalendarMonth-1];

    $('activityYearCalendarDays').innerHTML =
        Array.from({
            length: monthly
                ? 31
                : yearlyMonthDays[yearlyCalendarMonth-1]
        },(_,index)=>{

            const day = index+1;

            const selected =
                (monthly || savedMonth === yearlyCalendarMonth)
                && savedDay === day;

            return '<button type="button" data-day="'+
                day+'" class="'+
                (selected ? 'selected' : '')+'">'+
                day+'</button>';

        }).join('');
}

function openYearlyCalendar(){

    calendarMode = 'yearly';

    const now = new Date(Date.now()+330*60000);

    yearlyCalendarMonth =
        Number($('reminderYearMonth').value) ||
        now.getUTCMonth()+1;

    renderYearlyCalendar();

    $('activityYearCalendar').hidden = false;

    $('reminderYearPicker')
        .setAttribute('aria-expanded','true');
}

function openMonthlyCalendar(){

    calendarMode = 'monthly';

    renderYearlyCalendar();

    $('activityYearCalendar').hidden = false;

    $('reminderMonthPicker')
        .setAttribute('aria-expanded','true');
}

function closeYearlyCalendar(){

    $('activityYearCalendar').hidden = true;

    const picker = calendarMode === 'monthly'
        ? $('reminderMonthPicker')
        : $('reminderYearPicker');

    picker?.setAttribute('aria-expanded','false');
    picker?.focus();
}

function selectCalendarDate(day,month){

    if(calendarMode === 'monthly'){

        $('reminderMonthDay').value = String(day);

        updateMonthlyPickerText();

    }else{

        $('reminderYearMonth').value = String(month);

        syncYearlyReminderDays();

        $('reminderYearDay').value = String(day);

        updateYearlyPickerText();
    }

    closeYearlyCalendar();
}

$('reminderYearPicker').addEventListener(
    'click',openYearlyCalendar
);

$('reminderMonthPicker')?.addEventListener(
    'click',openMonthlyCalendar
);

$('activityYearCalendarMonths').addEventListener(
    'click',event=>{

        const button =
            event.target.closest('button[data-month]');

        if(!button) return;

        yearlyCalendarMonth =
            Number(button.dataset.month);

        renderYearlyCalendar();
    }
);

$('activityYearCalendarDays').addEventListener(
    'click',event=>{

        const button =
            event.target.closest('button[data-day]');

        if(!button) return;

        selectCalendarDate(
            Number(button.dataset.day),
            yearlyCalendarMonth
        );
    }
);

$('activityYearCalendarCancel').addEventListener(
    'click',closeYearlyCalendar
);

$('activityYearCalendarToday').addEventListener(
    'click',()=>{

        const now = new Date(Date.now()+330*60000);

        selectCalendarDate(
            now.getUTCDate(),
            now.getUTCMonth()+1
        );
    }
);

$('activityYearCalendar').addEventListener(
    'click',event=>{

        if(event.target === $('activityYearCalendar')){
            closeYearlyCalendar();
        }
    }
);
    function syncYearlyReminderDays(){

    const monthSelect = $('reminderYearMonth');
    const daySelect = $('reminderYearDay');

    if(!monthSelect || !daySelect) return;

    const month = Number(monthSelect.value);
    const oldDay = daySelect.value;

    const daysInMonth = [
        31,29,31,30,31,30,
        31,31,30,31,30,31
    ];

    const maxDays = month
        ? daysInMonth[month-1]
        : 31;

    daySelect.innerHTML =
        '<option value="">DD</option>' +
        Array.from({length:maxDays},(_,i)=>
            '<option value="'+(i+1)+'">'+
            (i+1)+'</option>'
        ).join('');

    daySelect.value =
        oldDay && Number(oldDay)<=maxDays
        ? oldDay
        : '';
      updateYearlyPickerText();
}

$('reminderYearMonth').addEventListener(
    'change',
    syncYearlyReminderDays
);
    function syncReminderRequired(){

    const enabled = $('reminderEnabled').value === 'true';
    const repeat = String(
        $('reminderRepeat').value || 'Once'
    ).toLowerCase();

    const once = repeat === 'once';
    const daily = repeat === 'daily';
    const weekly = repeat === 'weekly';
    const monthly = repeat === 'monthly';
    const yearly = repeat === 'yearly';

    show('reminderDate', enabled && (once || daily));
    show('reminderWeek', enabled && weekly);
    show('reminderMonthDay', enabled && monthly);
    show('reminderYearly', enabled && yearly);

    const setReminderControl = (id, active, required) => {
        const el = $(id);
        if(!el) return;

        el.disabled = !active;
        el.required = active && required;

        if(!active) el.value = '';
    };

    setReminderControl('reminderDate', enabled && once, true);
    setReminderControl('reminderWeek', enabled && weekly, true);
setReminderControl('reminderMonthDay', enabled && monthly, false);

$('reminderMonthPicker').disabled = !(enabled && monthly);

updateMonthlyPickerText();
      setReminderControl('reminderYearDay', enabled && yearly, false);
setReminderControl('reminderYearMonth', enabled && yearly, false);

$('reminderYearPicker').disabled = !(enabled && yearly);
    setReminderControl('reminderTime', enabled, true);

    const dateLabel = document.querySelector(
        '[data-field="reminderDate"] .expense-label'
    );

    const weekLabel = document.querySelector(
        '[data-field="reminderWeek"] .expense-label'
    );

    const monthLabel = document.querySelector(
        '[data-field="reminderMonthDay"] .expense-label'
    );

    const yearLabel = document.querySelector(
        '[data-field="reminderYearly"] .expense-label'
    );

    const timeLabel = document.querySelector(
        '[data-field="reminderTime"] .expense-label'
    );

    if(dateLabel)
    dateLabel.textContent = once ? 'Date *' : 'Date';

if(weekLabel)
    weekLabel.textContent = 'Week *';

if(monthLabel)
    monthLabel.textContent = 'Date *';

if(yearLabel)
    yearLabel.textContent = 'Date *';

if(timeLabel)
    timeLabel.textContent = enabled ? 'Time *' : 'Time';

syncYearlyReminderDays();
syncReminderConstraints();}
    if(reminderDateInput){reminderDateInput.addEventListener('input',syncReminderConstraints);reminderDateInput.addEventListener('change',syncReminderConstraints)}
    if(reminderTimeInput){reminderTimeInput.addEventListener('input',syncReminderConstraints);reminderTimeInput.addEventListener('change',syncReminderConstraints)}
    if($('reminderRepeat'))$('reminderRepeat').addEventListener('change',()=>{const repeat=$('reminderRepeat').value;if(repeat!=='Once'&&reminderDateInput)reminderDateInput.value='';
                                                                              if(repeat!=='Weekly'&&$('reminderWeek'))$('reminderWeek').value='';syncReminderRequired()});
    updateCat();$('reminderEnabled').value='false';$('status').value='Pending';$('priority').value='Normal';updateVisibility();
    function resetForm(){form.reset();selectedActivityPhotos=[null,null,null];if(activityPhotoInput)activityPhotoInput.value='';
                         updateActivityPhotoSlots();$('startDate').value=today();$('status').value='Pending';$('priority').value='Normal';$('reminderEnabled').value='false';
                         if($('reminderWeek'))$('reminderWeek').value='';document.querySelectorAll('.activity-custom-input').forEach(e=>{e.value='';e.hidden=true;e.required=false});updateCat();updateVisibility();status('')}
    if(editRecord){
      const put=(id,value)=>{const el=$(id);if(!el)return;const text=String(value==null?'':value);if(el.tagName==='SELECT'&&text&&!Array.from(el.options).some(o=>o.value===text))el.add(new Option(text,text));el.value=text;};
      put('activityType',editRecord.activityType||'General');updateCat();
      put('category',editRecord.category||'Others');updateSub();put('subCategory',editRecord.subCategory||'Others');
      ['startDate','startTime','description','status','reminderRepeat','reminderDate','reminderWeek','reminderTime','venue','locationLink','appointmentPerson','followUpDate','assignedTo','priority','completedDate'].forEach(id=>put(id,editRecord[id]||''));
put('reminderEnabled',sensitiveFlag(editRecord.reminderEnabled)?'true':'false');
     const oldScheduledDate = String(
    editRecord.startDate || ''
).slice(0,10).split('-');

const oldReminderDay = Number(oldScheduledDate[2]) || '';
const oldReminderMonth = Number(oldScheduledDate[1]) || '';

put('reminderMonthDay',
    editRecord.reminderMonthDay || oldReminderDay
);

put('reminderYearMonth',
    editRecord.reminderYearMonth || oldReminderMonth
);

syncYearlyReminderDays();

put('reminderYearDay',
    editRecord.reminderYearDay || oldReminderDay
);
      updateYearlyPickerText();
      $('visibleTo').value =
    sensitiveFlag(editRecord.isSensitive) ? 'Sensitive' : 'Normal';
      // Keep the original photo selection counter wording while editing.
      updateActivityPhotoSlots();
      updateVisibility();
    }
    form.onsubmit=async ev=>{ev.preventDefault();if(!family().familyId){activityToast('Current family was not found. Please open your family and try again.','error');return}if(!token()){activityToast('Login session expired. Please login again.','error');return}
      const activityType=val('activityType'),category=val('category'),subCategory=val('subCategory');if(!activityType||!category||!subCategory){activityToast('Activity Type, Category and Sub Category are required.','error');return}if(!$('startDate').value){activityToast('Scheduled Date is required.','error');$('startDate').focus();return}
      if($('reminderEnabled').value==='true'){
        const repeat=String($('reminderRepeat').value||'Once').toLowerCase();
        const reminderDateValue=reminderDateInput?.value||'',reminderTimeValue=reminderTimeInput?.value||'',reminderWeekValue=$('reminderWeek')?.value||'';
        if(!reminderTimeValue){activityToast('Reminder Time is required when Reminder is Yes.','error');reminderTimeInput?.focus();return}
        if(repeat==='once'){
         if(!reminderDateValue){
    activityToast(
        'Reminder Date is required for Once reminder.',
        'error'
    );
    reminderDateInput?.focus();
    return;
}

const unchangedOnce =
    editRecord &&
    sensitiveFlag(editRecord.reminderEnabled) &&
    String(editRecord.reminderRepeat || "")
        .trim().toLowerCase() === "once" &&
    reminderDateValue ===
        String(editRecord.reminderDate || "") &&
    reminderTimeValue ===
        String(editRecord.reminderTime || "");

const reminderDateTime = new Date(
    reminderDateValue + 'T' +
    reminderTimeValue + ':00+05:30'
);

if(!Number.isFinite(reminderDateTime.getTime()) ||
   (!unchangedOnce &&
    reminderDateTime.getTime() <= Date.now())){

    activityToast(
        'Reminder time must be in the future. Please select a later date or time.',
        'error'
    );

    reminderTimeInput?.focus();
    return;
}
        }else if(repeat==='weekly'&&!reminderWeekValue){

    activityToast('Please select Reminder Weekday.','error');
    $('reminderWeek')?.focus();
    return;

}else if(repeat==='monthly'){

    const day = Number($('reminderMonthDay')?.value || '');

    if(!Number.isInteger(day) || day < 1 || day > 31){

        activityToast('Please select Reminder Date.','error');
$('reminderMonthPicker')?.focus();
      return;
    }

}else if(repeat==='yearly'){

    const day = Number($('reminderYearDay')?.value || '');
    const month = Number($('reminderYearMonth')?.value || '');

    if(!Number.isInteger(month) || month < 1 || month > 12){

        activityToast('Please select Reminder Month.','error');
$('reminderYearPicker')?.focus();
      return;
    }

    const daysInMonth = [
        31,29,31,30,31,30,31,31,30,31,30,31
    ];

    if(!Number.isInteger(day) ||
       day < 1 || day > daysInMonth[month-1]){

        activityToast('Please select a valid Reminder Date.','error');
$('reminderYearPicker')?.focus();
      return;
    }
}      }
      if($('title'))$('title').value=val('subCategory')||val('category')||activityType||'Activity';
        const fd=new FormData(form),fields={};for(const [k,v] of fd.entries())fields[k]=String(v);

                             const btn = $('activitySaveBtn');

// Activity Form లోని అన్ని interactive fields తీసుకోవాలి
const formControls = Array.from(
form.querySelectorAll('button, input:not([type="hidden"]), select, textarea'));

// ప్రతి control యొక్క పాత disabled status గుర్తుంచుకోవాలి
const previousControlStates = formControls.map(control => ({
  control: control,
  disabled: control.disabled
}));

// Save ప్రారంభమైనప్పుడు అన్ని controls Disable చేయాలి
formControls.forEach(control => {
  control.disabled = true;
});

// Save button text మార్చాలి
btn.textContent = 'Saving…';

try {

    ['activityType','category','subCategory',
     'status','priority','reminderRepeat',
     'reminderEnabled','reminderWeek'].forEach(id=>{
        if($(id)) fields[id]=val(id);
    });

    if(fields.reminderEnabled !== 'true'){

        fields.reminderDate = '';
        fields.reminderTime = '';
        fields.reminderWeek = '';
        fields.reminderMonthDay = '';
        fields.reminderYearDay = '';
        fields.reminderYearMonth = '';
        fields.reminderRepeat = 'Once';

    }else{

        if(fields.reminderRepeat !== 'Once')
            fields.reminderDate = '';

        if(fields.reminderRepeat !== 'Weekly')
            fields.reminderWeek = '';

        if(fields.reminderRepeat !== 'Monthly')
            fields.reminderMonthDay = '';

        if(fields.reminderRepeat !== 'Yearly'){
            fields.reminderYearDay = '';
            fields.reminderYearMonth = '';
        }
    }
fields.activityType=activityType;
fields.category=category;
fields.subCategory=subCategory;
fields.isSensitive=$('visibleTo').value==='Sensitive'?'true':'false';
 ['assignedTo','venue','locationLink','appointmentPerson','followUpDate'].forEach(id=>{
    fields[id] = fields[id] || '';
});
  for(let i=0;i<3;i++)fields['photo'+(i+1)+'Data']=selectedActivityPhotos[i]?await compressActivityPhoto(selectedActivityPhotos[i]):'';
        if(editRecord)fields.activityId=String(editRecord.activityId||'');
        const res=await request(editRecord?'updateActivity':'saveActivity',fields);if(res.status!=='success')throw new Error(res.message||'Unable to save activity.');
        if(editRecord){
          const updatedId=String(res.activityId||editRecord.activityId||'');
          // Keep the local report data in sync so the updated record is shown
          // immediately when returning to the same report page.
          const updatedValues={...fields};
          delete updatedValues.photo1Data;delete updatedValues.photo2Data;delete updatedValues.photo3Data;
          const updateRecordInList=list=>{
            if(!Array.isArray(list))return;
            const existing=list.find(item=>String(item.activityId||'')===updatedId);
            if(existing)Object.assign(existing,updatedValues);
          };
          updateRecordInList(cached);
          updateRecordInList(lastRows);
          if(currentReportContext)updateRecordInList(currentReportContext.rows);
          if(currentReportContext){
            const context=currentReportContext;
            renderReportPage(context.rows,context.type,context.kind,context.custom,context.period);
          }
          activityToast('Activity updated successfully. Activity ID: '+updatedId,'success',2600);
          return;
        }
        activityToast('Activity saved successfully. Activity ID: '+(res.activityId||''),'success',2600);cached=[];resetForm();
      } catch(e) {
        activityToast(e.message||'Unable to save activity.','error',5000);
      } finally {
// Save పూర్తయిన తర్వాత అన్ని controls పాత స్థితికి రావాలి
previousControlStates.forEach(item => {
  if (item.control.isConnected) {
    item.control.disabled = item.disabled;
  }
});

  if (form.isConnected) updateVisibility();
        // Save button text తిరిగి మార్చాలి
        if (btn.isConnected) {
          btn.textContent = editRecord ? 'Update' : 'Save';
        }

      }
    };    $('activityResetBtn').onclick=()=>setTimeout(resetForm,0);
  }
  function sensitiveGate(kind,onVerified=null){styleOnce();const label=kind==='sensitive'?'Sensitive Activities - Report':'All Activities - Report';const inner=`<div class="expense-panel"><div class="expense-field"><label class="expense-label" for="activityPassCode">Pass Code</label><input id="activityPassCode" type="password" inputmode="numeric" autocomplete="current-password" placeholder="Enter Pass Code"></div><div id="activityStatus" class="expense-status" role="status"></div><div class="expense-actions" style="display:flex;align-items:center;justify-content:center;align-items:center;gap:16px;margin-top:32px;flex-wrap:nowrap;width:100%"><button type="button" id="activityVerifyPass" class="expense-primary" style="margin:0">Verify</button><button type="button" id="activityModuleBack" class="expense-secondary" style="margin:0">← Back</button></div></div>`;
page(shell(label,inner,true));
bindBack();

if (typeof onVerified === 'function') {
    $('activityModuleBack').onclick = () => {
        renderReports(kind, false);
    };
}
                                               $('activityVerifyPass').onclick=async()=>{const pass=$('activityPassCode').value.trim();if(!pass){status('Enter Pass Code.','error');return}const btn=$('activityVerifyPass');btn.disabled=true;status('Verifying…');
                                                                                         try{const res=await request('getActivities',{includeSensitive:'true',passCode:pass});
                                                                                             if ($('activityVerifyPass') !== btn) return;
                                                                                             if(res.status!=='success')throw new Error(res.message||'Pass Code verification failed.');cached=res.activities||[];activeAccess=kind;if (typeof onVerified === 'function') {
    onVerified(cached);
} else {
    renderReports(kind,false,cached);
}}catch(e){status(e.message||'Verification failed.','error');btn.disabled=false}}}
  function reportControls(custom){return `<style>.activity-page .expense-filter-grid .expense-field.hidden{display:none!important}
  .activity-page .expense-report-inline{display:flex;flex-direction:column;gap:2px!important;min-width:0}
  .activity-page .activity-report-filter-grid{row-gap:5px!important;align-content:start!important}
  .activity-page .activity-report-filter-grid>.expense-field{margin:0!important}.activity-page .expense-report-inline .expense-label{white-space:nowrap;width:100%;margin:0!important}
  .activity-page .expense-report-inline select{display:block;width:100%;min-width:0;box-sizing:border-box}.activity-page .activity-period-controls{display:grid;grid-template-columns:minmax(0,45fr) minmax(0,55fr);align-items:center;gap:0;width:100%;min-width:0;box-sizing:border-box}.activity-page .activity-period-controls.is-full{grid-template-columns:minmax(0,1fr)}.activity-page .activity-period-controls>#actReportPeriod{display:block;width:100%!important;min-width:0!important;max-width:100%;height:30px;min-height:30px;box-sizing:border-box;font-size:inherit!important;padding:0 1px!important;line-height:1.15!important;-webkit-appearance:none!important;appearance:none!important;background-image:none!important;text-align:center!important;text-align-last:center!important}.activity-page .activity-period-controls.has-value>#actReportPeriod{border-radius:8px 0 0 8px!important;border-right:0!important}
  .activity-page .activity-period-controls.has-value .activity-period-trigger,.activity-page .activity-period-controls.has-value #actPeriodYear{border-radius:0 8px 8px 0!important;border-left:1px solid #9bb9d4!important}
.activity-page .activity-period-controls.has-value>#actReportPeriod,.activity-page .activity-period-controls.has-value .activity-period-value input,.activity-page .activity-period-controls.has-value .activity-month-picker{font-size:13px!important}  .activity-page .activity-period-controls.is-full>#actReportPeriod{font-size:inherit!important;padding:0 10px!important;text-align:left!important;text-align-last:left!important;line-height:normal!important}.activity-page .activity-period-value{display:flex;align-items:center;justify-content:center;min-width:0;width:100%;height:30px;min-height:30px;box-sizing:border-box}.activity-page .activity-period-value[hidden]{display:none!important}.activity-page .activity-period-value input{display:block;align-self:center;width:100%;min-width:0;max-width:100%;height:30px;min-height:30px;margin:0;padding:0 2px;box-sizing:border-box;font-size:13px!important;line-height:40px!important;vertical-align:middle;text-align:center!important;text-align-last:center!important}.activity-page .activity-period-value input[hidden]{display:none!important}.activity-page .activity-period-value input[type="date"],.activity-page .activity-period-value input[type="number"]{-webkit-appearance:none;appearance:none}.activity-page .activity-period-value input[type="number"]{text-align:center!important}
  .activity-page .activity-month-picker{position:relative;display:flex;align-items:center;justify-content:center;gap:5px;width:100%;min-width:0;height:30px;min-height:30px;padding:0 8px;box-sizing:border-box;border:1px solid #9bb9d4;border-radius:8px;background:#fff;color:#222;font-size:16px;line-height:40px;white-space:nowrap;overflow:hidden;text-align:center}
  .activity-page .activity-month-picker[hidden]{display:none!important}.activity-page 
  .activity-page .activity-month-picker-label{
display:block;flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:clip;white-space:nowrap;text-align:center;line-height:30px}
  .activity-page .activity-month-picker-arrow{position:absolute;right:8px;top:50%;transform:translateY(-50%);color:#526b80;font-size:12px;line-height:1}
  .activity-page .activity-month-picker input[type="month"]{position:absolute!important;inset:0!important;z-index:2!important;display:block!important;width:100%!important;min-width:0!important;max-width:100%!important;height:100%!important;min-height:100%!important;margin:0!important;padding:0!important;border:0!important;border-radius:8px!important;opacity:0!important;pointer-events:none!important;cursor:pointer!important;box-sizing:border-box!important}.activity-page .activity-period-label-row{display:grid;grid-template-columns:minmax(0,45fr) minmax(0,55fr);gap:0;align-items:center;width:100%;min-width:0}.activity-page .activity-period-label-row .expense-label{display:block;min-width:0;margin:0!important;white-space:nowrap}.activity-page .activity-period-context-label{text-align:right!important;justify-self:end!important}.activity-page .activity-period-value{position:relative;z-index:5}
  .activity-page .activity-period-trigger{display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;min-width:0!important;max-width:100%!important;height:30px!important;min-height:30px!important;margin:0!important;padding:0 4px!important;box-sizing:border-box!important;border:1px solid #9bb9d4!important;border-radius:8px!important;background:#fff!important;color:#222!important;font:inherit!important;font-size:13px!important;font-weight:400!important;line-height:1!important;white-space:nowrap!important;box-shadow:none!important;cursor:pointer!important}.activity-page .activity-period-trigger[hidden]{display:none!important}
  .activity-page #actPeriodYear{width:100%;min-width:0;height:30px;min-height:30px;box-sizing:border-box;padding:0 4px;text-align:center;font-size:13px!important}.activity-page .activity-period-picker{position:absolute;top:calc(100% + 6px);right:0;z-index:100000;width:290px;max-width:calc(100vw - 32px);padding:10px;box-sizing:border-box;border:1px solid #9bb9d4;border-radius:9px;background:#fff;color:#222;box-shadow:0 5px 18px rgba(0,0,0,.22);font-size:14px;text-align:center}.activity-page .activity-period-picker[hidden]{display:none!important}.activity-page .activity-picker-header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}.activity-page .activity-picker-header strong{flex:1;text-align:center;font-size:15px}.activity-page .activity-picker-nav{width:32px;height:30px;padding:0;border:1px solid #c4d4ff;border-radius:6px;background:#f0f7ff;color:#2d5274;font-size:18px;line-height:1;box-shadow:none}.activity-page .activity-calendar-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px}.activity-page .activity-calendar-weekday{padding:5px 0;color:#526b80;font-weight:700;font-size:12px}.activity-page .activity-calendar-day{min-width:0;height:31px;padding:0;border:0;border-radius:5px;background:#fff;color:#222;font-size:13px;box-shadow:none}.activity-page .activity-calendar-day.outside-month{color:#a4acb5}.activity-page .activity-calendar-day.today{outline:1px solid #2477c8}.activity-page .activity-calendar-day.selected{background:#2477c8;color:#fff;font-weight:700}.activity-page .activity-picker-footer{display:flex;align-items:center;justify-content:space-between;gap:4px;margin-top:9px;padding-top:7px;border-top:1px solid #e2e8f0}.activity-page .activity-picker-action{flex:1 1 0;min-width:0;padding:5px 2px;border:0;border-radius:5px;background:transparent;color:#2477c8;font-size:12px;font-weight:600;white-space:nowrap;box-shadow:none}.activity-page .activity-month-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.activity-page .activity-month-choice{height:34px;padding:0 4px;border:1px solid #e2e8f0;border-radius:6px;background:#fff;color:#222;font-size:13px;box-shadow:none}.activity-page .activity-month-choice.selected{background:#2477c8;border-color:#2477c8;color:#fff;font-weight:700}.activity-page .activity-picker-close{margin-top:8px;text-align:right}.activity-page .activity-period-controls{align-items:end!important}
  .activity-page .activity-period-controls>#actReportPeriod{align-self:end}
  .activity-page .activity-period-value input[type="hidden"]{display:none!important}@media(max-width:600px){.activity-page .activity-period-picker{width:290px;max-width:calc(100vw - 28px);right:0;padding:9px}
  .activity-page .activity-calendar-day{height:34px}.activity-page .activity-period-label-row{gap:0}}
 .activity-page .activity-report-period-field {
    position: relative;
    z-index: 6;
}

.activity-page .activity-report-period-field
.activity-period-value {
    position: static;
}

.activity-page .activity-report-period-field
.activity-period-picker {
    left: 0;
    right: auto;
}

.activity-page .activity-period-label-row {
    display: flex !important;
    justify-content: space-between;
    gap: 2px !important;
}

.activity-page .activity-period-label-row
.expense-label {
    width: auto !important;
}

.activity-page .activity-week-range {
    white-space: pre-line !important;
    font-size: 11px !important;
    line-height: 12px !important;
}

@media (min-width: 601px) {

    .activity-page .activity-week-range {
        white-space: normal !important;
        font-size: 12px !important;
    }

}
  .activity-page:not(.activity-report-view) .expense-panel>.expense-report-actions>button{display:block!important;width:100%!important;min-width:0!important;max-width:100%!important;flex:none!important;box-sizing:border-box!important}</style><div class="expense-panel">
<div class="expense-filter-grid activity-report-filter-grid">
<div class="expense-field expense-report-inline">
    <label class="expense-label" for="actReportCategoryType">Category Type</label>
    <select id="actReportCategoryType">
        <option value="normal">Normal Reports</option>
        <option value="sensitive">Sensitive Reports</option>
        <option value="all">All Reports</option>
    </select>
</div>
    <div class="expense-field expense-report-inline"><label class="expense-label" for="actReportType">Report Type</label><select id="actReportType">${reportChoiceOptions(['Abstract','Detailed'],'Abstract')}</select></div>

<div class="expense-field expense-report-inline activity-report-period-field"><div class="activity-period-label-row">
<label class="expense-label" for="actReportPeriod">Report Period</label><label class="expense-label activity-period-context-label" id="actPeriodContextLabel" for="actPeriodDisplay">Today</label></div><div class="activity-period-controls" id="activityPeriodControls"><select id="actReportPeriod">${reportChoiceOptions(['Date','Week','Month','Year','All'],'Date')}</select><div class="activity-period-value" id="activityPeriodValue"><button type="button" class="activity-period-trigger" id="actPeriodDisplay" aria-haspopup="dialog" aria-expanded="false">01-11-2026</button><input id="actPeriodDate" type="hidden" value="${today()}" aria-label="Selected report date"><input id="actPeriodWeek" type="hidden" value="${today()}" aria-label="Selected report week date"><input id="actPeriodMonth" type="hidden" value="${today().slice(0,7)}" aria-label="Selected report month"><input id="actPeriodYear" type="number" min="1900" max="2100" step="1" value="${new Date().getFullYear()}" aria-label="Select report year" title="Select report year" hidden><div class="activity-period-picker" id="actPeriodPicker" role="dialog" aria-label="Choose report period" hidden></div></div></div></div>
 <div class="expense-field expense-report-inline">
    <label class="expense-label" for="actSearchText">Description</label>
    <input id="actSearchText" type="text" placeholder="Enter text">
</div>
   <div class="expense-field" id="actFromDateField">
    <label class="expense-label" for="actFromDate">From Date</label>
    <input id="actFromDate" type="date" disabled>
</div>

<div class="expense-field" id="actToDateField">
    <label class="expense-label" for="actToDate">To Date</label>
    <input id="actToDate" type="date" disabled>
</div>
       <div class="expense-field">
    <label class="expense-label" for="actFilterCategory">Category</label>
    <select id="actFilterCategory">${options(reportCategoryKeys(),'All')}</select>
</div>

<div class="expense-field">
    <label class="expense-label" for="actFilterSub">Sub Category</label>
    <select id="actFilterSub">${options(reportSubCategoryKeys(''),'All')}</select>
</div>

<div class="expense-field">
    <label class="expense-label" for="actFilterActivityType">Activity Type</label>
    <select id="actFilterActivityType">${options(Object.keys(ACTIVITY_CONFIG),'All',true)}</select>
</div>
    <div class="expense-field"><label class="expense-label" for="actFilterStatus">Status</label><select id="actFilterStatus">${options(statusOptions,'All',true)}</select></div>
    <div class="expense-field" id="actReminderField">
    <label class="expense-label" for="actFilterReminder">Reminder</label>
    <select id="actFilterReminder">
        <option value="">Any</option>
        <option value="yes">Yes</option>
        <option value="no">No</option>
    </select>
</div>

    <div class="expense-field activity-date-sort-field">
    <label class="expense-label" for="actDateSortBtn">Date order</label><button type="button" id="actDateSortBtn" class="expense-date-sort" aria-label="Sort date ascending" title="Sort date ascending">↑ Date Ascending</button></div>
    <div class="expense-field" id="actReportAssignedField">
    <label class="expense-label" for="actReportAssigned">Assigned To</label>
    <input id="actReportAssigned" type="text" placeholder="Any">
</div>

<div class="expense-field" id="actReportVenueField">
    <label class="expense-label" for="actReportVenue">Venue</label>
    <input id="actReportVenue" type="text" placeholder="Any">
</div>

<div class="expense-field" id="actReportLocationField">
    <label class="expense-label" for="actReportLocation">Location / Link</label>
    <input id="actReportLocation" type="text" placeholder="Any">
</div>

<div class="expense-field" id="actReportContactField">
    <label class="expense-label" for="actReportContact">Contact Person</label>
    <input id="actReportContact" type="text" placeholder="Any">
</div>

<div class="expense-field" id="actReportFollowupField">
    <label class="expense-label" for="actReportFollowup">Follow-up Date</label>
    <input id="actReportFollowup" type="date">
</div>
<div class="expense-field"><label class="expense-label" for="actFilterPriority">Priority</label><select id="actFilterPriority">${options(priorityOptions,'All',true)}</select></div>

<div class="expense-field" id="actShowColumnsField">
<label class="expense-label" for="actShowColumns">Show Columns</label><select id="actShowColumns"><option value="limited" selected>Limited</option><option value="all">All</option></select></div>

    </div>
<div class="expense-report-actions activity-filter-actions">
    <button type="button" id="actRunReport" class="expense-primary">Show Report</button>
    <button type="button" id="actReportReset" class="expense-secondary">Reset</button>
    <button type="button" id="activityReportBack" class="expense-secondary">Back</button>
    <button type="button" id="actReportHome" class="expense-secondary">Home</button>
</div>
<div id="activityStatus" class="expense-status" role="status" aria-live="polite"></div></div>`}
  function renderReports(kind='normal',custom=false,prefetched=null){
    styleOnce();
    activeAccess=kind;
    cached=prefetched||[];

    const label=kind==='sensitive'
        ?'Sensitive Activities Reports'
        :kind==='all'
        ?'All Activities Reports'
        :custom
        ?'Activities — Custom Search'
        :'Activities Reports';

    page(shell(label,reportControls(custom),true));

    bindBack();
    setupReportControls(kind,custom);

    const panel=document.querySelector(
        '.activity-page .expense-panel:has(.activity-filter-actions)'
    );

    const actions=panel?.querySelector(
        '.activity-filter-actions'
    );

    if(window.activityFilterResize){
        window.removeEventListener(
            'resize',window.activityFilterResize
        );
    }

    const fitContainer=()=>{
        if(!panel?.isConnected || !actions) return;

        const availableHeight=
            actions.getBoundingClientRect().top -
            panel.getBoundingClientRect().top - 5;

        panel.style.setProperty(
            '--activity-filter-height',
            Math.max(0,Math.floor(availableHeight))+'px'
        );
    };

    window.activityFilterResize=fitContainer;

    window.addEventListener('resize',fitContainer);

    requestAnimationFrame(fitContainer);
}
  function setupReportControls(kind,custom){
    const categoryType = $('actReportCategoryType');

categoryType.value = custom ? 'custom' : kind;

categoryType.addEventListener('change', () => {

    const selected = categoryType.value;

    reportSettings = null;
    dateAscending = true;

   if (selected === 'sensitive' || selected === 'all') {
    renderReports(selected, false);
    return;
}

    if (selected === 'custom') {
        renderReports('normal', true);
        return;
    }

    renderReports('normal', false);
});
    const type=$('actReportType'),period=$('actReportPeriod'),cat=$('actFilterCategory'),sub=$('actFilterSub'),run=$('actRunReport');
    const abstractPeriods=[
    'Date','Week','Month','Year','All',
    'Daily','Weekly','Monthly','Yearly','Between'
];

const detailedPeriods=[
    'Date','Week','Month','Year','All','Between'
];
    const syncPeriodOptions=()=>{
      const previous=period.value;
      const choices=type.value==='Abstract'?abstractPeriods:detailedPeriods;
      const selected=choices.includes(previous)?previous:'Date';
      period.innerHTML=reportChoiceOptions(choices,selected);
      period.value=selected;
    };
    const periodPicker=$('actPeriodPicker');
    const periodDisplay=$('actPeriodDisplay');
    const periodContextLabel=$('actPeriodContextLabel');
    let pickerMonth=new Date();
    const parseLocalDate=value=>{
      const match=String(value||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);
      return match?new Date(Number(match[1]),Number(match[2])-1,Number(match[3])):new Date();
    };
    const toIsoDate=date=>`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
    const displayDate=value=>{
      const match=String(value||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);
      return match?`${match[3]}-${match[2]}-${match[1]}`:'';
    };
    const weekStart=value=>{
      const date=parseLocalDate(value);
      date.setDate(date.getDate()-((date.getDay()+6)%7));
      date.setHours(0,0,0,0);
      return date;
    };
    const dayOrdinal=value=>{
      const date=parseLocalDate(value);
      return Math.round(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);
    };
    const closePeriodPicker=()=>{
      if(periodPicker)periodPicker.hidden=true;
      if(periodDisplay)periodDisplay.setAttribute('aria-expanded','false');
    };
    const resetPeriodSelectionToCurrent=()=>{
      const p=period.value;
      const current=today();
      const currentDate=new Date();
      if(p==='Date'){
        const input=$('actPeriodDate');
        if(input)input.value=current;
      }else if(p==='Week'){
        const input=$('actPeriodWeek');
        if(input)input.value=current;
        pickerMonth=parseLocalDate(current);
      }else if(p==='Month'){
        const input=$('actPeriodMonth');
        if(input)input.value=current.slice(0,7);
        if(periodPicker)periodPicker.dataset.year=String(currentDate.getFullYear());
      }else if(p==='Year'){
        const input=$('actPeriodYear');
        if(input)input.value=String(currentDate.getFullYear());
      }
    };
    const updatePeriodDisplay=()=>{
      const p=period.value;
      const periodColumns = p === 'Week'
    ? 'minmax(0,28fr) minmax(0,72fr)'
    : '';

const periodControls = period.closest('.activity-period-controls');

if(periodControls){
    periodControls.style.gridTemplateColumns = periodColumns;
}
      const now=today();
      const currentDate=new Date();
      let text='',caption='';
      if(p==='Date'){
        const value=$('actPeriodDate')?.value||now;
        text=displayDate(value);
        const offset=dayOrdinal(value)-dayOrdinal(now);
        caption=offset===0?'Today':offset===-1?'Yesterday':offset===1?'Tomorrow':'';
      }else if(p==='Week'){
        const value=$('actPeriodWeek')?.value||now;
const start = weekStart(value);
const end = new Date(start);

end.setDate(end.getDate() + 6);

const fullDate = d =>
    toIsoDate(d).split('-').reverse().join('-');

text = `${fullDate(start)} to ${fullDate(end)}`;
        const selectedWeek=dayOrdinal(toIsoDate(weekStart(value)));
        const currentWeek=dayOrdinal(toIsoDate(weekStart(now)));
        const offset=Math.round((selectedWeek-currentWeek)/7);
        caption=offset===0?'This Week':offset===-1?'Last Week':offset===1?'Next Week':'';
      }else if(p==='Month'){
        const value=$('actPeriodMonth')?.value||now.slice(0,7);
        const match=value.match(/^(\d{4})-(\d{2})$/);
        text=match?`${new Date(Number(match[1]),Number(match[2])-1,1).toLocaleString('en-US',{month:'short'})} ${match[1]}`:value;
        if(match){
          const selectedMonth=Number(match[1])*12+Number(match[2])-1;
          const currentMonth=currentDate.getFullYear()*12+currentDate.getMonth();
          const offset=selectedMonth-currentMonth;
          caption=offset===0?'This Month':offset===-1?'Last Month':offset===1?'Next Month':'';
        }
      }else if(p==='Year'){
        const value=$('actPeriodYear')?.value||String(currentDate.getFullYear());
        text=value;
        const offset=Number(value)-currentDate.getFullYear();
        caption=offset===0?'This Year':offset===-1?'Last Year':offset===1?'Next Year':'';
      }
if (periodDisplay) {

    periodDisplay.classList.toggle(
        'activity-week-range',
        p === 'Week'
    );

    periodDisplay.textContent =
        p === 'Week'
        ? text.replace(' to ', '\nto ')
        : text;
}
      if(periodContextLabel){
        periodContextLabel.textContent=caption;
        periodContextLabel.hidden=!caption;
      }
    };
    const renderPeriodPicker=()=>{
      if(!periodPicker)return;
      const p=period.value;
      if(p==='Month'){
        const current=$('actPeriodMonth')?.value||today().slice(0,7);
        const match=current.match(/^(\d{4})-(\d{2})$/);
        const year=match?Number(match[1]):new Date().getFullYear();
        const selectedMonth=match?Number(match[2])-1:new Date().getMonth();
        const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
        periodPicker.innerHTML=`<div class="activity-picker-header"><button type="button" class="activity-picker-nav" data-month-year="-1" aria-label="Previous year">‹</button><strong>${year}</strong><button type="button" class="activity-picker-nav" data-month-year="1" aria-label="Next year">›</button></div><div class="activity-month-grid">${months.map((name,index)=>`<button type="button" class="activity-month-choice${index===selectedMonth?' selected':''}" data-pick-month="${String(index+1).padStart(2,'0')}">${name}</button>`).join('')}</div><div class="activity-picker-footer"><button type="button" class="activity-picker-action" data-period-action data-period-unit="month" data-period-offset="-1">Last Month</button><button type="button" class="activity-picker-action" data-period-action data-period-unit="month" data-period-offset="0">This Month</button><button type="button" class="activity-picker-action" data-period-action data-period-unit="month" data-period-offset="1">Next Month</button></div>`;
        periodPicker.dataset.year=String(year);
        return;
      }
      const value=p==='Week'?($('actPeriodWeek')?.value||today()):($('actPeriodDate')?.value||today());
      const selected=parseLocalDate(value);
      const year=pickerMonth.getFullYear(),month=pickerMonth.getMonth();
      const first=new Date(year,month,1);
      const start=new Date(year,month,1-((first.getDay()+6)%7));
      const monthName=pickerMonth.toLocaleString('en-US',{month:'long'});
      const weekdays=['Mo','Tu','We','Th','Fr','Sa','Su'];
      const selectedWeekStart=toIsoDate(weekStart(value));
      const nowDate=today();
      const days=Array.from({length:42},(_,i)=>{
        const date=new Date(start);date.setDate(start.getDate()+i);
        const iso=toIsoDate(date);
        const classes=['activity-calendar-day'];
        if(date.getMonth()!==month)classes.push('outside-month');
        if(iso===nowDate)classes.push('today');
        if(p==='Week'&&toIsoDate(weekStart(iso))===selectedWeekStart)classes.push('selected');
        else if(p==='Date'&&iso===value)classes.push('selected');
        return `<button type="button" class="${classes.join(' ')}" data-pick-date="${iso}" aria-label="${iso}">${date.getDate()}</button>`;
      });
      const quickActions=p==='Week'
        ?[{label:'Last Week',unit:'week',offset:-1},{label:'This Week',unit:'week',offset:0},{label:'Next Week',unit:'week',offset:1}]
        :[{label:'Yesterday',unit:'day',offset:-1},{label:'Today',unit:'day',offset:0},{label:'Tomorrow',unit:'day',offset:1}];
      periodPicker.innerHTML=`<div class="activity-picker-header"><button type="button" class="activity-picker-nav" data-calendar-month="-1" aria-label="Previous month">‹</button><strong>${monthName} ${year}</strong><button type="button" class="activity-picker-nav" data-calendar-month="1" aria-label="Next month">›</button></div><div class="activity-calendar-grid">${weekdays.map(day=>`<span class="activity-calendar-weekday">${day}</span>`).join('')}${days.join('')}</div><div class="activity-picker-footer">${quickActions.map(action=>`<button type="button" class="activity-picker-action" data-period-action data-period-unit="${action.unit}" data-period-offset="${action.offset}">${action.label}</button>`).join('')}</div>`;
    };
    const openPeriodPicker=()=>{
      if(!periodPicker||!['Date','Week','Month'].includes(period.value))return;
      const p=period.value;
      if(p==='Month'){
        const value=$('actPeriodMonth')?.value||today().slice(0,7);
        const match=value.match(/^(\d{4})-(\d{2})$/);
        periodPicker.dataset.year=match?match[1]:String(new Date().getFullYear());
      }else{
        const value=p==='Week'?($('actPeriodWeek')?.value||today()):($('actPeriodDate')?.value||today());
        pickerMonth=parseLocalDate(value);
      }
      renderPeriodPicker();
      periodPicker.hidden=false;
      if(periodDisplay)periodDisplay.setAttribute('aria-expanded','true');
    };
    if(periodDisplay){
      periodDisplay.addEventListener('click',event=>{
        event.preventDefault();
        if(periodPicker?.hidden)openPeriodPicker();else closePeriodPicker();
      });
    }
    if(periodPicker){
      periodPicker.addEventListener('click',event=>{
        // Keep calendar navigation clicks inside the picker; do not trigger the document outside-click closer.
        event.stopPropagation();
        const button=event.target.closest('button');
        if(!button)return;
        if(button.hasAttribute('data-period-action')){
          const unit=button.dataset.periodUnit||'';
          const offset=Number(button.dataset.periodOffset||0);
          if(unit==='day'||unit==='week'){
            const selectedDate=parseLocalDate(today());
            selectedDate.setDate(selectedDate.getDate()+offset*(unit==='week'?7:1));
            const target=unit==='week'?'actPeriodWeek':'actPeriodDate';
            $(target).value=toIsoDate(selectedDate);
            if(unit==='week')pickerMonth=new Date(selectedDate.getFullYear(),selectedDate.getMonth(),1);
          }else if(unit==='month'){
            const selectedMonth=new Date();
            selectedMonth.setDate(1);
            selectedMonth.setMonth(selectedMonth.getMonth()+offset);
            $('actPeriodMonth').value=`${selectedMonth.getFullYear()}-${String(selectedMonth.getMonth()+1).padStart(2,'0')}`;
            periodPicker.dataset.year=String(selectedMonth.getFullYear());
          }
          updatePeriodDisplay();closePeriodPicker();return;
        }
        if(button.hasAttribute('data-picker-close')){closePeriodPicker();return;}
        if(button.hasAttribute('data-calendar-month')){
          pickerMonth.setMonth(pickerMonth.getMonth()+Number(button.dataset.calendarMonth));
          renderPeriodPicker();return;
        }
        if(button.hasAttribute('data-month-year')){
          const year=Number(periodPicker.dataset.year||new Date().getFullYear())+Number(button.dataset.monthYear);
          periodPicker.dataset.year=String(year);
          const current=$('actPeriodMonth')?.value||today().slice(0,7);
          const selected=Number(current.slice(5,7))-1;
          const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
          periodPicker.innerHTML=`<div class="activity-picker-header"><button type="button" class="activity-picker-nav" data-month-year="-1" aria-label="Previous year">‹</button><strong>${year}</strong><button type="button" class="activity-picker-nav" data-month-year="1" aria-label="Next year">›</button></div><div class="activity-month-grid">${months.map((name,index)=>`<button type="button" class="activity-month-choice${index===selected?' selected':''}" data-pick-month="${String(index+1).padStart(2,'0')}">${name}</button>`).join('')}</div><div class="activity-picker-footer"><button type="button" class="activity-picker-action" data-period-action data-period-unit="month" data-period-offset="-1">Last Month</button><button type="button" class="activity-picker-action" data-period-action data-period-unit="month" data-period-offset="0">This Month</button><button type="button" class="activity-picker-action" data-period-action data-period-unit="month" data-period-offset="1">Next Month</button></div>`;
          return;
        }
        if(button.hasAttribute('data-pick-date')){
          const target=period.value==='Week'?'actPeriodWeek':'actPeriodDate';
          $(target).value=button.dataset.pickDate;
          updatePeriodDisplay();closePeriodPicker();return;
        }
        if(button.hasAttribute('data-pick-month')){
          const year=periodPicker.dataset.year||String(new Date().getFullYear());
          $('actPeriodMonth').value=`${year}-${button.dataset.pickMonth}`;
          updatePeriodDisplay();closePeriodPicker();return;
        }
      });
      periodPicker.addEventListener('keydown',event=>{
        if(event.key==='Escape'){event.preventDefault();closePeriodPicker();periodDisplay?.focus();}
      });
    }
    // Close the open calendar whenever the user taps/clicks anywhere outside it.
    // Replace the previous page handler so repeated report openings do not stack listeners.
    if(window.activityPeriodOutsideHandler){
      document.removeEventListener('click',window.activityPeriodOutsideHandler);
    }
    window.activityPeriodOutsideHandler=event=>{
      if(!periodPicker||periodPicker.hidden)return;
      const target=event.target;
      if(target&&typeof target.closest==='function'&&target.closest('#activityPeriodValue'))return;
      closePeriodPicker();
    };
    document.addEventListener('click',window.activityPeriodOutsideHandler);
    const yearInput=$('actPeriodYear');
    if(yearInput)yearInput.addEventListener('input',updatePeriodDisplay);
    const syncPeriodPickers=()=>{
      const p=period.value;
      const isBetween = p === 'Between';

const fromInput = $('actFromDate');
const toInput = $('actToDate');

[fromInput, toInput].forEach(input => {
    if (!input) return;

    input.disabled = !isBetween;

    input.style.setProperty(
        'background-color',
        isBetween ? '#ffffff' : '#eaf4ff',
        'important'
    );

    input.style.setProperty(
        'opacity', '1', 'important'
    );

    if (!isBetween) {
        input.value = '';
    }
});
      const showValue=['Date','Week','Month','Year'].includes(p);
const controls=$('activityPeriodControls');
if(controls){
    controls.classList.toggle('is-full',!showValue);
    controls.classList.toggle('has-value',showValue);
}
      const valueWrap=$('activityPeriodValue');
      if(valueWrap)valueWrap.hidden=!showValue;
      if(periodContextLabel)periodContextLabel.hidden=!showValue;
      const display=$('actPeriodDisplay');
      if(display)display.hidden=p==='Year';
      const year=$('actPeriodYear');
      if(year)year.hidden=p!=='Year';
      closePeriodPicker();
      updatePeriodDisplay();
    };
    const syncDateSortVisibility=()=>{
      const p=period.value,isAbstract=type.value==='Abstract';
      const hide=isAbstract&&['All','Date','Week','Month','Year'].includes(p);
      const sortField=$('actDateSortBtn')?.closest('.expense-field');
      if(sortField)sortField.classList.toggle('hidden',hide);
    };
const syncShowColumnsVisibility = () => {
    $('actShowColumns').disabled = type.value !== 'Detailed';
};
    const syncActivityReportFields = () => {
    const t = $('actFilterActivityType').value;
    const isAny = !t;
    const isAppointment = t === 'Appointment';

    const enableField = (id, enabled) => {
        const el = $(id);
        el.disabled = !enabled;
        if (!enabled) el.value = '';
    };

    enableField('actReportAssigned',
        isAny || ['Daily Activity','Task','Event','Meeting','Others'].includes(t));

    enableField('actReportVenue',
        !isAppointment);

    enableField('actReportLocation',
        isAny || isAppointment);

    enableField('actReportContact',
        isAny || isAppointment);

    enableField('actReportFollowup',
        isAny || ['Task','Event','Meeting','Appointment'].includes(t));
};
    $('actFilterActivityType').addEventListener(    'change',    syncActivityReportFields);
syncActivityReportFields();    type.onchange=()=>{      syncPeriodOptions();      resetPeriodSelectionToCurrent();      syncPeriodPickers();      syncDateSortVisibility();      syncShowColumnsVisibility();    };
    period.onchange=()=>{      resetPeriodSelectionToCurrent();      syncPeriodPickers();      syncDateSortVisibility();    };
    type.value='Abstract';syncPeriodOptions();period.value='Date';resetPeriodSelectionToCurrent();syncPeriodPickers();syncDateSortVisibility();syncShowColumnsVisibility();
    const syncSub=(preserveSelection=false)=>{      const previous=preserveSelection?sub.value:'';      const relatedSubCategories=cat.value?reportSubCategoryKeys(cat.value):[];      sub.innerHTML=options(relatedSubCategories,'All');
      if(previous&&relatedSubCategories.includes(previous))sub.value=previous;else sub.value='';    };
    cat.onchange=()=>syncSub(false);syncSub(false);    const back=$('activityReportBack');if(back)back.onclick=event=>{event.preventDefault();event.stopPropagation();backToMenu()};    $('actReportReset').onclick = () => {
    reportSettings = null;    dateAscending = true;    renderReports(kind, custom);};
$('actReportHome').onclick = () => {    reportSettings = null;    dateAscending = true;    const home = $('homeBtn');    if (home) home.click();    else if (typeof window.showHome === 'function') {        window.showHome();
    }};    const dateSortBtn=$('actDateSortBtn');    if(dateSortBtn)dateSortBtn.onclick=()=>{      dateAscending=!dateAscending;      dateSortBtn.textContent=dateAscending?'↑ Date Ascending':'↓ Date Descending';
      dateSortBtn.setAttribute('aria-label',dateAscending?'Sort date ascending':'Sort date descending');      dateSortBtn.title=dateAscending?'Sort date ascending':'Sort date descending';    };
    run.onclick=async()=>{      if (period.value === 'Between') {    const fromDate = $('actFromDate').value;
    const toDate = $('actToDate').value;

    if (!fromDate || !toDate) {
        activityToast(
            'Please select From Date and To Date.',
            'warning'
        );
        return;
    }

    if (fromDate > toDate) {
        activityToast(
            'From Date cannot be later than To Date.',
            'warning'
        );
        return;
    }
}
       reportSettings={
          type:type.value,period:period.value,activityType:$('actFilterActivityType')?.value||'',category:cat.value,subCategory:sub.value,
          status:$('actFilterStatus').value,priority:$('actFilterPriority').value,
          showColumns:$('actShowColumns')?.value||'limited',dateAscending,
          from:$('actFromDate')?.value||'',to:$('actToDate')?.value||'',
          periodDate:$('actPeriodDate')?.value||today(),
          periodWeek:$('actPeriodWeek')?.value||today(),
          periodMonth:$('actPeriodMonth')?.value||today().slice(0,7),
          periodYear:$('actPeriodYear')?.value||String(new Date().getFullYear()),
search:$('actSearchText')?.value||'',
reminder:$('actFilterReminder')?.value||'',
assignedTo:$('actReportAssigned')?.value||'',
venue:$('actReportVenue')?.value||'',
location:$('actReportLocation')?.value||'',
         contact:$('actReportContact')?.value||'',
followup:$('actReportFollowup')?.value||''        };
      if (kind === 'sensitive' || kind === 'all') {
    sensitiveGate(kind, verifiedRows => {

        renderReports(kind, false, verifiedRows);

        const filtered = filterRows(verifiedRows, false, kind);
        lastRows = filtered.slice();

        renderReportPage(
            filtered,
            $('actReportType').value,
            kind,
            false,
            $('actReportPeriod').value
        );
    });
    return;
}
      run.disabled=true;status('Loading activities…');
      try{
        let rows=cached;
        if(!rows.length){
         const res=await request('getActivities');
          if(res.status!=='success')throw new Error(res.message||'Unable to load activities.');
          rows=res.activities||[];cached=rows;
        }
        const filtered=filterRows(rows,custom,kind);lastRows=filtered.slice();
       
        renderReportPage(filtered,type.value,kind,custom,period.value);
      }catch(e){status(e.message||'Unable to load activities.','error')}
      finally{run.disabled=false;}
    };
    if(reportSettings){
      type.value=reportSettings.type;syncPeriodOptions();period.value=reportSettings.period;
      if($('actFilterActivityType'))$('actFilterActivityType').value=reportSettings.activityType||'';
      cat.value=reportSettings.category;syncSub(true);
      if(Array.from(sub.options).some(option=>option.value===reportSettings.subCategory))sub.value=reportSettings.subCategory;
      $('actFilterStatus').value=reportSettings.status;$('actFilterPriority').value=reportSettings.priority;
      if($('actShowColumns'))$('actShowColumns').value=reportSettings.showColumns;
      if($('actFromDate'))$('actFromDate').value=reportSettings.from;
      if($('actToDate'))$('actToDate').value=reportSettings.to;
      if($('actPeriodDate'))$('actPeriodDate').value=reportSettings.periodDate||today();
      if($('actPeriodWeek'))$('actPeriodWeek').value=reportSettings.periodWeek||today();
      if($('actPeriodMonth'))$('actPeriodMonth').value=reportSettings.periodMonth||today().slice(0,7);
      if($('actPeriodYear'))$('actPeriodYear').value=reportSettings.periodYear||String(new Date().getFullYear());
      if($('actSearchText'))$('actSearchText').value=reportSettings.search;
      syncActivityReportFields();

$('actFilterReminder').value=reportSettings.reminder||'';
$('actReportAssigned').value=reportSettings.assignedTo||'';
$('actReportVenue').value=reportSettings.venue||'';
$('actReportLocation').value=reportSettings.location||'';
      $('actReportContact').value=reportSettings.contact||'';
$('actReportFollowup').value=reportSettings.followup||'';
      dateAscending=reportSettings.dateAscending;
syncPeriodPickers();
syncDateSortVisibility();
syncShowColumnsVisibility();    }
  }
  function reportPeriodDetails(period,settings=reportSettings){
    const current=today();
    const readValue=(settingName,elementId,fallback)=>settings?.[settingName]||$(elementId)?.value||fallback;
    if(period==='Date'){
      const date=readValue('periodDate','actPeriodDate',current);
      return {from:date,to:date,label:`Date : ${showDate(date)}`};
    }
    if(period==='Week'){
      const reference=readValue('periodWeek','actPeriodWeek',current);
      const start=new Date(reference+'T12:00:00');
      start.setDate(start.getDate()-((start.getDay()+6)%7));
      const end=new Date(start);end.setDate(end.getDate()+6);
      const from=fmt(start),to=fmt(end);
      return {from,to,label:`Week : ${showDate(from)} to ${showDate(to)}`};
    }
    if(period==='Month'){
      let month=readValue('periodMonth','actPeriodMonth',current.slice(0,7));
      if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month))month=current.slice(0,7);
      const [year,monthNumber]=month.split('-').map(Number);
      const from=`${month}-01`,to=fmt(new Date(year,monthNumber,0));
      const labelDate=new Date(year,monthNumber-1,1);
      return {from,to,label:`Month : ${labelDate.toLocaleString('en-US',{month:'long',year:'numeric'})}`};
    }
    if(period==='Year'){
      let year=readValue('periodYear','actPeriodYear',String(new Date().getFullYear()));
      if(!/^\d{4}$/.test(String(year))||Number(year)<1900||Number(year)>2100)year=String(new Date().getFullYear());
      return {from:`${year}-01-01`,to:`${year}-12-31`,label:`Year : ${year}`};
    }
  if(period==='Between'){
    const from=readValue('from','actFromDate','');
    const to=readValue('to','actToDate','');

    return {
        from,
        to,
        label:`Between : ${showDate(from)} to ${showDate(to)}`
    };
}
    return {from:'',to:'',label:period==='All'?'All Records':String(period||'All')};
  }
  function reportTitlePeriodSuffix(period){
    const current = today();

    const readValue = (settingName, elementId, fallback) =>
      reportSettings?.[settingName] ||
      $(elementId)?.value ||
      fallback;

    // Date formatting: DD-MM-YYYY
    const fullDate = value => {
      const m = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
      return m ? `${m[3]}-${m[2]}-${m[1]}` : value;
    };

    // Date comparison
    const shiftDate = (value, days) => {
      const d = new Date(value + 'T12:00:00');
      d.setDate(d.getDate() + days);
      return fmt(d);
    };

    // DATE
    if(period === 'Date'){
      const selected = readValue('periodDate','actPeriodDate',current);

      if(selected === current)
        return '- Today';

      if(selected === shiftDate(current,-1))
        return '- Yesterday';

      if(selected === shiftDate(current,1))
        return '- Tomorrow';

      return `on ${fullDate(selected)}`;
    }

    // WEEK
    if(period === 'Week'){
      const selected = readValue('periodWeek','actPeriodWeek',current);

      const getWeekStart = value => {
        const d = new Date(value + 'T12:00:00');
        d.setDate(d.getDate() - ((d.getDay()+6)%7));
        return fmt(d);
      };

      const selectedWeek = getWeekStart(selected);
      const currentWeek = getWeekStart(current);

      if(selectedWeek === currentWeek)
        return '- This Week';

      if(selectedWeek === shiftDate(currentWeek,-7))
        return '- Last Week';

      if(selectedWeek === shiftDate(currentWeek,7))
        return '- Next Week';

      // ISO week number for other selected weeks
      const d = new Date(selected + 'T12:00:00');
      const utc = new Date(Date.UTC(
        d.getFullYear(),d.getMonth(),d.getDate()
      ));

      utc.setUTCDate(
        utc.getUTCDate()+3-((utc.getUTCDay()+6)%7)
      );

      const year = utc.getUTCFullYear();
      const jan4 = new Date(Date.UTC(year,0,4));
      const firstThursday = new Date(jan4);

      firstThursday.setUTCDate(
        firstThursday.getUTCDate()+3-((firstThursday.getUTCDay()+6)%7)
      );

      const week = 1+Math.round(
        (utc-firstThursday)/604800000
      );

      const suffix =
        week%10===1&&week%100!==11?'st':
        week%10===2&&week%100!==12?'nd':
        week%10===3&&week%100!==13?'rd':'th';

      return `on ${week}${suffix} Week of ${year}`;
    }

    // MONTH
    if(period === 'Month'){
      const selected = readValue(
        'periodMonth','actPeriodMonth',current.slice(0,7)
      );

      const match = String(selected).match(
        /^(\d{4})-(0[1-9]|1[0-2])$/
      );

      if(!match) return '';

      const selectedIndex =
        Number(match[1])*12 + Number(match[2])-1;

      const now = new Date();
      const currentIndex =
        now.getFullYear()*12 + now.getMonth();

      if(selectedIndex === currentIndex)
        return '- This Month';

      if(selectedIndex === currentIndex-1)
        return '- Last Month';

      if(selectedIndex === currentIndex+1)
        return '- Next Month';

      const monthName = new Date(
        Number(match[1]),Number(match[2])-1,1
      ).toLocaleString('en-US',{month:'short'});

      return `on ${monthName} ${match[1]}`;
    }

    // YEAR
    if(period === 'Year'){
      const selectedYear=Number(readValue(
        'periodYear',
        'actPeriodYear',
        String(new Date().getFullYear())
      ));
      const currentYear=new Date().getFullYear();

      if(selectedYear===currentYear)
        return '- This year';
      if(selectedYear===currentYear-1)
        return '- Last year';
      if(selectedYear===currentYear+1)
        return '- Next year';

      return `on ${selectedYear}`;
    }

if(period === 'Between'){
    const {from, to} = reportPeriodDetails(period);
    return `- ${fullDate(from)} to ${fullDate(to)}`;
}

return '- All Records';  }


  function reportPageTitle(type,kind,custom,period='All'){

    const detail = type === 'Detailed';

    const reportName = detail ? 'Detailed' : 'Abstract';

    const suffix = reportTitlePeriodSuffix(period);

    let baseTitle = 'Activities';

    if(kind === 'sensitive'){
      baseTitle = 'Sensitive Activities';
    }
    else if(kind === 'all'){
      baseTitle = 'All Activities';
    }
    else if(custom){
      baseTitle = 'Activities Custom Search';
    }

    return `${baseTitle} ${reportName} ${suffix}`;
  }

  function renderReportPage(rows,type,kind,custom,periodOverride=null){
    styleOnce();
    const selectedPeriod=periodOverride||$('actReportPeriod')?.value||reportSettings?.period||'All';
    currentReportContext={rows:rows.slice(),type,kind,custom,period:selectedPeriod};
    const label=reportPageTitle(type,kind,custom,selectedPeriod);
    // Detailed report uses normal block flow: summary cards occupy their own
    // fixed-height row, and the report scroll viewport starts immediately below.
    // Separate table borders avoid Chrome's collapsed-border bleed-through on sticky TH cells.
    const detailedReportStyles=type==='Detailed'?`<style id="activityDetailedReportOverrides">
      .activity-page.activity-report-detailed #actReportOutput{
        display:block!important;position:relative!important;overflow:visible!important;
        margin:0!important;padding:0!important;line-height:normal!important;
      }
      .activity-page.activity-report-detailed #actReportOutput>.expense-summary{
        display:flex!important;position:relative!important;z-index:5!important;
        width:100%!important;height:40px!important;min-height:40px!important;
        margin:0!important;padding:0!important;border:0!important;
        box-sizing:border-box!important;background:#f0f7ff!important;
        opacity:1!important;isolation:isolate!important;
      }
      .activity-page.activity-report-detailed #actReportOutput>.expense-summary>.expense-summary-card{
        position:relative!important;z-index:6!important;flex:1 1 0!important;
        height:40px!important;min-height:40px!important;margin:0!important;
        box-sizing:border-box!important;background:#f0f7ff!important;
        background-color:#f0f7ff!important;opacity:1!important;
      }
      .activity-page.activity-report-detailed #actReportOutput>.expense-results{
        display:block!important;position:relative!important;z-index:1!important;
        clear:both!important;float:none!important;top:auto!important;
        width:100%!important;height:55vh!important;min-height:55vh!important;max-height:55vh!important;
        margin:0!important;padding:0!important;border:0!important;
        overflow:auto!important;overscroll-behavior:contain!important;
        -webkit-overflow-scrolling:touch!important;background:#fff!important;
      }
      .activity-page.activity-report-detailed #actReportOutput>.expense-results table{
        display:table!important;width:max-content!important;min-width:100%!important;
        margin:0!important;padding:0!important;border-spacing:0!important;
        border-collapse:separate!important;background:#fff!important;
      }
      .activity-page.activity-report-detailed #actReportOutput>.expense-results table>thead>tr>th{
        position:sticky!important;top:0!important;z-index:20!important;
        background:#dce7ff!important;background-color:#dce7ff!important;
        background-image:none!important;background-clip:padding-box!important;
        opacity:1!important;border:1px solid #aebfe0!important;
      }
      .activity-page.activity-report-detailed #actReportOutput>.expense-results table>tbody>tr>td{
        border-right:1px solid #c4d4ff!important;border-bottom:1px solid #c4d4ff!important;
      }
      .activity-page.activity-report-detailed #actReportOutput>.expense-results table>tbody>tr>td:first-child{
        border-left:1px solid #c4d4ff!important;
      }
      .activity-page.activity-report-detailed #actReportOutput>.expense-results table>tbody>tr.expense-report-month{
        height:26px!important;min-height:26px!important;
      }
      .activity-page.activity-report-detailed #actReportOutput>.expense-results table>tbody>tr.expense-report-month>th{
        position:static!important;top:auto!important;z-index:auto!important;display:table-cell!important;
        height:26px!important;min-height:26px!important;max-height:26px!important;
        padding:2px 9px!important;line-height:1.1!important;vertical-align:middle!important;
        text-align:left!important;white-space:nowrap!important;font-size:14px!important;font-weight:700!important;
        color:#e67e22!important;background:#fff1d9!important;background-color:#fff1d9!important;
        border:1px solid #e8cda6!important;
      }
      /* Deadline indication: force bold text colors on every cell and its contents.
         This higher-specificity rule also overrides colors set on inner buttons/spans. */
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-2days>td,
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-2days>td *{
        color:#6a1b9a!important;font-weight:700!important;
      }
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-1day>td,
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-1day>td *{
        color:#1b5e20!important;font-weight:700!important;
      }
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-today>td,
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-today>td *{
        color:#b71c1c!important;font-weight:700!important;
      }
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-overdue>td{
        background:#d32f2f!important;background-color:#d32f2f!important;
        color:#fff!important;font-weight:700!important;
      }
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-overdue>td *{
        color:#fff!important;font-weight:700!important;
      }
      /* Deadline message strip uses the same deadline color as its source row.
         Message text remains normal-weight for easy reading. */
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-message-row>td{
        padding:0 4px 2px!important;
        background:transparent!important;
        border:0!important;
        text-align:left!important;
      }
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-message-row .activity-deadline-inline-message{
        display:inline-block!important;
        width:auto!important;
        max-width:calc(100vw - 48px)!important;
        box-sizing:border-box!important;
        padding:5px 9px!important;
        margin:0!important;
        border:1px solid transparent!important;
        border-radius:5px!important;
        font-size:12px!important;
        font-weight:400!important;
        font-style:normal!important;
        line-height:1.25!important;
        white-space:normal!important;
        overflow-wrap:anywhere!important;
      }
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-message-2days .activity-deadline-inline-message{
        background:#6a1b9a!important;background-color:#6a1b9a!important;border-color:#6a1b9a!important;color:#fff!important;
      }
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-message-1day .activity-deadline-inline-message{
        background:#1b5e20!important;background-color:#1b5e20!important;border-color:#1b5e20!important;color:#fff!important;
      }
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-message-today .activity-deadline-inline-message{
        background:#b71c1c!important;background-color:#b71c1c!important;border-color:#b71c1c!important;color:#fff!important;
      }
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-message-overdue .activity-deadline-inline-message{
        background:#d32f2f!important;background-color:#d32f2f!important;border-color:#d32f2f!important;color:#fff!important;
      }
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-message-row .activity-deadline-inline-message *{
        color:inherit!important;
        font-weight:400!important;
        font-style:normal!important;
      }
      /* Floating deadline message overlays the table; it never inserts a row or shifts data. */
      .activity-page.activity-report-detailed #actReportOutput .activity-deadline-floating-message{
        position:absolute!important;z-index:500!important;display:block!important;width:max-content!important;
        max-width:min(340px,calc(100vw - 48px))!important;box-sizing:border-box!important;
        padding:6px 10px!important;margin:0!important;border:1px solid transparent!important;
        border-radius:6px!important;box-shadow:0 2px 8px rgba(0,0,0,.22)!important;
        color:#fff!important;font-size:12px!important;font-weight:400!important;line-height:1.25!important;
        white-space:normal!important;overflow-wrap:anywhere!important;pointer-events:none!important;
      }
      .activity-page.activity-report-detailed #actReportOutput .activity-deadline-floating-message-2days{background:#6a1b9a!important;border-color:#6a1b9a!important}
      .activity-page.activity-report-detailed #actReportOutput .activity-deadline-floating-message-1day{background:#1b5e20!important;border-color:#1b5e20!important}
      .activity-page.activity-report-detailed #actReportOutput .activity-deadline-floating-message-today{background:#b71c1c!important;border-color:#b71c1c!important}
      .activity-page.activity-report-detailed #actReportOutput .activity-deadline-floating-message-overdue{background:#d32f2f!important;border-color:#d32f2f!important}
      .activity-page.activity-report-detailed #actReportOutput .activity-deadline-floating-message *{color:#fff!important;font-weight:400!important}
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-row{
        cursor:pointer!important;
      }
      .activity-page.activity-report-detailed #actReportOutput .expense-results table tbody tr.activity-deadline-row:active>td{
        filter:brightness(.96);
      }
      .activity-page.activity-report-detailed #actReportOutput .expense-results th.report-priority,
      .activity-page.activity-report-detailed #actReportOutput .expense-results td.report-priority{min-width:72px!important;max-width:82px!important;text-align:center!important;vertical-align:middle!important}
      .activity-page.activity-report-detailed #actReportOutput .expense-results th.report-days-left,
      .activity-page.activity-report-detailed #actReportOutput .expense-results td.report-days-left{min-width:64px!important;max-width:76px!important;text-align:center!important;vertical-align:middle!important;white-space:normal!important}
      .activity-page.activity-report-detailed .activity-month-heading-content{
        display:grid!important;
        grid-template-columns:minmax(160px,1.25fr) minmax(145px,1fr) minmax(115px,1fr)!important;
        grid-auto-flow:row!important;justify-content:start!important;align-items:center!important;
        width:100%!important;min-width:0!important;height:20px!important;
        box-sizing:border-box!important;white-space:nowrap!important;
      }
      .activity-page.activity-report-detailed .activity-month-name{
        display:block!important;min-width:0!important;text-align:left!important;
        color:#e67e22!important;font-weight:700!important;
      }
      .activity-page.activity-report-detailed .activity-month-records,
      .activity-page.activity-report-detailed .activity-month-completed{
        display:block!important;min-width:0!important;text-align:left!important;
        color:#9a5b12!important;font-weight:700!important;
      }
      .activity-page.activity-report-detailed #actReportOutput>.expense-results table>tbody>tr.expense-report-month>th{
        background:#fff1d9!important;background-color:#fff1d9!important;
        background-image:none!important;color:#e67e22!important;
        border-color:#e8cda6!important;
      }
      /* Detailed report: green period totals and month-wise totals. */
      .activity-page.activity-report-detailed #actReportOutput>.expense-results table>tbody>tr.activity-report-summary-row>th{
        position:static!important;top:auto!important;z-index:auto!important;display:table-cell!important;
        height:32px!important;min-height:32px!important;padding:4px 9px!important;
        line-height:1.1!important;vertical-align:middle!important;text-align:left!important;
        white-space:nowrap!important;font-size:13px!important;font-weight:700!important;
        color:#2e6b43!important;background:#e8f5e9!important;background-color:#e8f5e9!important;
        border:1px solid #b7d8bd!important;
      }
      .activity-page.activity-report-detailed .activity-report-summary-content{
        display:block!important;width:100%!important;min-width:0!important;
        min-height:22px!important;box-sizing:border-box!important;white-space:nowrap!important;
      }
      .activity-page.activity-report-detailed .activity-report-summary-content>span{
        display:block!important;min-width:0!important;text-align:left!important;
        color:#2e6b43!important;font-size:13px!important;font-weight:700!important;
      }
      .activity-page.activity-report-detailed .activity-period-heading-content{
        grid-template-columns:minmax(0,1fr)!important;
      }
      @media(max-width:600px){
        .activity-page.activity-report-detailed #actReportOutput>.expense-results table>tbody>tr.activity-report-summary-row>th{
          font-size:12px!important;padding-left:6px!important;padding-right:6px!important;
        }
        .activity-page.activity-report-detailed .activity-report-summary-content>span{font-size:12px!important}
      }
    </style>`:'';
    const inner=`${detailedReportStyles}<div class="expense-panel"><div id="actReportOutput"></div><div class="expense-report-actions"><div class="expense-download-wrap"><button type="button" id="activityDownloadBtn" class="expense-secondary">Download ▾</button><div id="activityDownloadMenu" class="expense-download-menu hidden"><button type="button" data-export="pdf">PDF</button><button type="button" data-export="word">Word</button><button type="button" data-export="excel">Excel</button></div></div><button type="button" id="activityReportDateSort" class="expense-date-sort">${dateAscending?'↑ Date Ascending':'↓ Date Descending'}</button><button type="button" id="activityReportBack" class="expense-secondary">← Back</button></div></div>`;
    page(shell(label,inner,true));const reportPage=document.querySelector('.activity-page');if(reportPage){reportPage.classList.add('activity-report-view');if(type==='Detailed')reportPage.classList.add('activity-report-detailed');else reportPage.classList.add('activity-report-abstract');}renderReportResults(rows,type,selectedPeriod);const reportSort=$('activityReportDateSort');if(reportSort)reportSort.onclick=()=>{dateAscending=!dateAscending;reportSort.textContent=dateAscending?'↑ Date Ascending':'↓ Date Descending';reportSort.setAttribute('aria-label',dateAscending?'Sort date ascending':'Sort date descending');reportSort.title=dateAscending?'Sort date ascending':'Sort date descending';renderReportResults(lastRows,type,selectedPeriod)};const dl=$('activityDownloadBtn'),menu=$('activityDownloadMenu');if(dl&&menu){installActivityDownloadMenuDismiss();dl.onclick=()=>menu.classList.toggle('hidden');menu.querySelectorAll('[data-export]').forEach(b=>b.onclick=()=>{menu.classList.add('hidden');exportReport(b.dataset.export)});}
const back=$('activityReportBack');if(back)back.onclick=()=>renderReports(kind,custom);
  }
  function filterRows(rows,custom,kind){
const p = $('actReportPeriod').value;
const {from, to} = reportPeriodDetails(p, null);
    const start=from?new Date(from+'T00:00:00').getTime():null;
    const end=to?new Date(to+'T23:59:59').getTime():null;
    const at=$('actFilterActivityType')?.value||'',c=$('actFilterCategory').value,s=$('actFilterSub').value,st=$('actFilterStatus').value,pr=$('actFilterPriority').value;
    const reminderFilter =
    $('actFilterReminder')?.value || '';
const assignedFilter =
    ($('actReportAssigned')?.value || '')
    .trim().toLowerCase();

const venueFilter =
    ($('actReportVenue')?.value || '')
    .trim().toLowerCase();

const locationFilter =
    ($('actReportLocation')?.value || '')
    .trim().toLowerCase();

const contactFilter =
    ($('actReportContact')?.value || '')
    .trim().toLowerCase();

const followupFilter =
    $('actReportFollowup')?.value || '';
const q = ($('actSearchText')?.value || '')
    .trim()
    .toLowerCase();
    return rows.filter(r=>{
      const date=String(r.startDate||r.dueDate||r.createdAt||'').slice(0,10);
      const time=date?new Date(date+'T12:00:00').getTime():0;
      if(start!==null&&time<start)return false;
      if(end!==null&&time>end)return false;
      if(at&&String(r.activityType||'')!==at)return false;
      if(c&&String(r.category||'')!==c)return false;
      if(s&&String(r.subCategory||'')!==s)return false;
      if(st&&String(r.status||'')!==st)return false;
      if(pr&&String(r.priority||'')!==pr)return false;
      // Reminder filter
const hasReminder = sensitiveFlag(r.reminderEnabled);

if (reminderFilter === 'yes' && !hasReminder)
    return false;

if (reminderFilter === 'no' && hasReminder)
    return false;

// Sensitive filter

             // Fixed activity field filters
const fieldFilters = [
    [assignedFilter, r.assignedTo],
    [venueFilter, r.venue],
    [locationFilter, r.locationLink]
];

if (fieldFilters.some(([filter, value]) =>
    filter && !String(value || '')
        .toLowerCase().includes(filter)
)) return false;
   // Contact Person and Follow-up Date filters
if (contactFilter &&
    !String(r.appointmentPerson || '')
        .toLowerCase().includes(contactFilter)
) return false;

if (followupFilter &&
    String(r.followUpDate || '')
        .slice(0, 10) !== followupFilter
) return false;
      
if (q &&
    !String(r.description || '')
        .toLowerCase()
        .includes(q)
) return false;
      if(kind==='normal'&&sensitiveFlag(r.isSensitive))return false;
      if(kind==='sensitive'&&!sensitiveFlag(r.isSensitive))return false;
      return true;
    });
  }
  function renderReportResults(rows,type,periodOverride=null){
    const typeOrder=Object.keys(ACTIVITY_CONFIG).filter(name=>name!=='Reminder');
    const typeRank=new Map(typeOrder.map((name,index)=>[name,index]));
    const dateKey=row=>String(row.startDate||row.dueDate||row.createdAt||'').slice(0,10);
    const isoWeekInfo=dateValue=>{
      const match=String(dateValue||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if(!match)return {year:'—',week:'—'};
      const thursday=new Date(Date.UTC(Number(match[1]),Number(match[2])-1,Number(match[3])));
      thursday.setUTCDate(thursday.getUTCDate()+3-((thursday.getUTCDay()+6)%7));
      const year=thursday.getUTCFullYear();
      const jan4=new Date(Date.UTC(year,0,4));
      const firstThursday=new Date(jan4);
      firstThursday.setUTCDate(firstThursday.getUTCDate()+3-((firstThursday.getUTCDay()+6)%7));
      return {year,week:1+Math.round((thursday-firstThursday)/604800000)};
    };
    const timeKey=row=>{
      const raw=String(row.startTime||row.scheduledTime||row.scheduleTime||row.time||'').trim();
      if(!raw)return '';
      const match=raw.match(/(?:T|\s)(\d{1,2}:\d{2})/)||raw.match(/^(\d{1,2}:\d{2})/);
      if(!match)return '';
      const time=match[1]||match[0];
      const parts=time.split(':');
      return String(parts[0]).padStart(2,'0')+':'+parts[1];
    };
    rows=rows.slice().sort((a,b)=>{
      const da=dateKey(a),db=dateKey(b),dateDiff=da.localeCompare(db);
      if(dateDiff)return dateAscending?dateDiff:-dateDiff;
      const ta=timeKey(a),tb=timeKey(b);
      // For the same date, scheduled-time rows are ordered by time. Rows without
      // a time follow those rows and are arranged in the Activity Type menu order.
      if(ta&&tb){const timeDiff=ta.localeCompare(tb);if(timeDiff)return dateAscending?timeDiff:-timeDiff;}
      else if(ta&&!tb)return -1;
      else if(!ta&&tb)return 1;
      const ra=typeRank.has(String(a.activityType||''))?typeRank.get(String(a.activityType||'')):typeOrder.length;
      const rb=typeRank.has(String(b.activityType||''))?typeRank.get(String(b.activityType||'')):typeOrder.length;
      if(ra!==rb)return ra-rb;
      return String(a.activityType||'').localeCompare(String(b.activityType||''),undefined,{sensitivity:'base'});
    });
    const total=rows.length,completed=rows.filter(r=>String(r.status).toLowerCase()==='completed').length,pending=rows.filter(r=>String(r.status).toLowerCase()==='pending').length;let table='';const p=periodOverride||$('actReportPeriod')?.value||reportSettings?.period||'All';
    const abstractExtraColumns=[
      ['dueIn2Days','Due in 2 Days'],['dueTomorrow','Due Tomorrow'],['dueToday','Due Today'],
      ['overdue','Overdue'],['cancelled','Cancelled'],['notNecessary','Not Necessary']
    ];
    const newAbstractCounts=()=>({dueIn2Days:0,dueTomorrow:0,dueToday:0,overdue:0,cancelled:0,notNecessary:0});
    const addAbstractCounts=(counts,record)=>{
      const state=String(record.status||'').trim().toLowerCase();
      if(state==='cancelled'){counts.cancelled++;return;}
      if(state==='not necessary'){counts.notNecessary++;return;}
      if(!['pending','in progress','on hold'].includes(state))return;
      const scheduled=String(record.startDate||record.createdAt||'').slice(0,10);
      const parts=scheduled.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if(!parts)return;
      const scheduledDay=Date.UTC(Number(parts[1]),Number(parts[2])-1,Number(parts[3]));
      const todayParts=today().split('-').map(Number);
      const todayDay=Date.UTC(todayParts[0],todayParts[1]-1,todayParts[2]);
      const daysLeft=Math.round((scheduledDay-todayDay)/86400000);
      if(daysLeft===2)counts.dueIn2Days++;
      else if(daysLeft===1)counts.dueTomorrow++;
      else if(daysLeft===0)counts.dueToday++;
      else if(daysLeft<0)counts.overdue++;
    };
    const abstractCountColumnClass=key=>({
      dueIn2Days:'activity-abstract-col-due-2days',
      dueTomorrow:'activity-abstract-col-due-tomorrow',
      dueToday:'activity-abstract-col-due-today'
    }[key]||'');
    const abstractCountHeaderLabel=key=>({
      dueIn2Days:'Due in<br>2 Days',
      dueTomorrow:'Due<br>Tomorrow',
      dueToday:'Due<br>Today'
    }[key]||abstractExtraColumns.find(column=>column[0]===key)?.[1]||'');
    const abstractCountHeaders=abstractExtraColumns.map(([key])=>`<th class="activity-abstract-center ${abstractCountColumnClass(key)}">${abstractCountHeaderLabel(key)}</th>`).join('');
    const abstractCountCells=counts=>abstractExtraColumns.map(([key])=>`<td class="activity-abstract-center ${abstractCountColumnClass(key)}">${counts[key]||0}</td>`).join('');
    const addRecordToAbstractGroup=(group,record)=>{
      group.count++;if(String(record.status||'').trim().toLowerCase()==='completed')group.completed++;
      addAbstractCounts(group,record);
    };
    if(type==='Abstract'){
      if(['Daily','Weekly','Monthly','Yearly'].includes(p)){
        // Date-grouped Abstract reports preserve the existing aggregation views.
        const groups={};
        rows.forEach(record=>{
          const ds=dateKey(record);
          const parts=ds.match(/^(\d{4})-(\d{2})-(\d{2})$/);
          let key='Unknown';
          if(parts){
            const year=parts[1],month=parts[2];
            if(p==='Daily')key=`${year}-${month}-${parts[3]}`;
            else if(p==='Weekly'){
              const weekStart=new Date(ds+'T12:00:00');
              weekStart.setDate(weekStart.getDate()-((weekStart.getDay()+6)%7));
              key=fmt(weekStart);
            }else if(p==='Monthly')key=`${year}-${month}`;
            else key=year;
          }
          if(!groups[key])groups[key]={year:'—',month:'—',date:'—',week:'—',count:0,completed:0,...newAbstractCounts()};
          if(parts){
            groups[key].year=parts[1];
            groups[key].month=new Date(Number(parts[1]),Number(parts[2])-1,1).toLocaleString('en-US',{month:'long'});
            groups[key].date=showDate(ds);
          }
          if(p==='Weekly'&&key!=='Unknown'){
            const weekStart=new Date(key+'T12:00:00');
            const weekEnd=new Date(weekStart);weekEnd.setDate(weekEnd.getDate()+6);
            groups[key].week=`${showDate(fmt(weekStart))}\u00a0to\u00a0${showDate(fmt(weekEnd))}`;
          }
          addRecordToAbstractGroup(groups[key],record);
        });
        const keys=Object.keys(groups).sort((a,b)=>dateAscending?a.localeCompare(b):b.localeCompare(a));
        const abstractColumnClass=name=>(
          {'S.No':'activity-abstract-col-sno','Year':'activity-abstract-col-year','Month':'activity-abstract-col-month','Week No':'activity-abstract-col-week-no','Total Activities':'activity-abstract-col-no'}[name]||''
        );
        const centeredHeader=label=>`<th class="activity-abstract-center ${abstractColumnClass(label)}">${label==='Total Activities'?'Total<br>Activities':label}</th>`;
        const td=(value,column='')=>`<td class="activity-abstract-center ${abstractColumnClass(column)}">${value}</td>`;
        let baseHeaders=[],baseCells=()=>'';
        if(p==='Daily'){
          baseHeaders=['S.No','Year','Month','Date'].map(centeredHeader);
          baseCells=(key,g,i)=>`${td(i+1,'S.No')}${td(esc(g.year),'Year')}${td(esc(g.month),'Month')}${td(esc(g.date),'Date')}`;
        }else if(p==='Weekly'){
          baseHeaders=['S.No','Year','Week No','Week'].map(centeredHeader);
          baseCells=(key,g,i)=>{
            let weekYear='—',weekNo='—';
            if(key!=='Unknown'){
              const info=isoWeekInfo(key);
              weekYear=String(info.year);
              weekNo=String(info.week);
            }
            return `${td(i+1,'S.No')}${td(esc(weekYear),'Year')}${td(esc(weekNo),'Week No')}${td(esc(g.week),'Week')}`;
          };
        }else if(p==='Monthly'){
          baseHeaders=['S.No','Year','Month'].map(centeredHeader);
          baseCells=(key,g,i)=>`${td(i+1,'S.No')}${td(esc(g.year),'Year')}${td(esc(g.month),'Month')}`;
        }else{
          baseHeaders=['S.No','Year'].map(centeredHeader);
          baseCells=(key,g,i)=>`${td(i+1,'S.No')}${td(esc(g.year),'Year')}`;
        }
        const headers=[...baseHeaders,centeredHeader('Total Activities'),centeredHeader('Completed'),abstractCountHeaders].join('');
        const colspan=baseHeaders.length+8;
        const groupedPeriodHeading=p==='Daily'?'Daily Records':p==='Weekly'?'Weekly Records':p==='Monthly'?'Monthly Records':'Yearly Records';
        table=`<div class="expense-abstract-heading activity-abstract-period-subheading">${groupedPeriodHeading}</div><div class="expense-results"><table><thead><tr>${headers}</tr></thead><tbody>${keys.map((key,i)=>{const g=groups[key];return `<tr>${baseCells(key,g,i)}${td(g.count,'Total Activities')}${td(g.completed,'Completed')}${abstractCountCells(g)}</tr>`}).join('')||`<tr><td class="activity-abstract-center" colspan="${colspan}">No records found.</td></tr>`}</tbody></table></div>`;
      }else if(['Date','Week','Month','Year'].includes(p)){
        // Selected-period Abstract: Activity Type -> Category -> Sub Category.
        const periodInfo=reportPeriodDetails(p);
        const groups={};
        rows.forEach(record=>{
          const activityType=String(record.activityType||'Other');
          const category=String(record.category||'Other');
          const subCategory=String(record.subCategory||'Other');
          if(!groups[activityType])groups[activityType]={count:0,completed:0,...newAbstractCounts(),categories:{}};
          const typeGroup=groups[activityType];
          if(!typeGroup.categories[category])typeGroup.categories[category]={count:0,completed:0,...newAbstractCounts(),subs:{}};
          if(!typeGroup.categories[category].subs[subCategory])typeGroup.categories[category].subs[subCategory]={count:0,completed:0,...newAbstractCounts()};
          addRecordToAbstractGroup(typeGroup,record);
          addRecordToAbstractGroup(typeGroup.categories[category],record);
          addRecordToAbstractGroup(typeGroup.categories[category].subs[subCategory],record);
        });
        let typeIndex=0;
        const typeRows=Object.keys(groups).sort((a,b)=>{
          const ra=typeRank.has(a)?typeRank.get(a):typeOrder.length;
          const rb=typeRank.has(b)?typeRank.get(b):typeOrder.length;
          return ra-rb||a.localeCompare(b,undefined,{sensitivity:'base'});
        }).map(activityType=>{
          const currentTypeIndex=typeIndex++,typeGroup=groups[activityType];
          let categoryIndex=0;
          const categoryRows=Object.keys(typeGroup.categories).sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base'})).map(category=>{
            const currentCategoryIndex=categoryIndex++,categoryGroup=typeGroup.categories[category];
            const parentKey=`${currentTypeIndex}-${currentCategoryIndex}`;
            const subRows=Object.keys(categoryGroup.subs).sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base'})).map(subCategory=>{
              const detail=categoryGroup.subs[subCategory];
              return `<tr class="activity-abstract-subrow" data-parent="${parentKey}" hidden><td style="padding-left:48px">↳ ${esc(subCategory)}</td><td class="activity-abstract-center">${detail.count}</td><td class="activity-abstract-center">${detail.completed}</td>${abstractCountCells(detail)}</tr>`;
            }).join('');
            return `<tr class="activity-abstract-parent" data-type-parent="${currentTypeIndex}" data-index="${parentKey}" tabindex="0" role="button" aria-expanded="false" style="cursor:pointer"><td style="padding-left:28px"><span class="activity-toggle">＋</span> ${esc(category)}</td><td class="activity-abstract-center">${categoryGroup.count}</td><td class="activity-abstract-center">${categoryGroup.completed}</td>${abstractCountCells(categoryGroup)}</tr>${subRows}`;
          }).join('');
          return `<tr class="activity-abstract-type-parent" data-type-index="${currentTypeIndex}" tabindex="0" role="button" aria-expanded="false" style="cursor:pointer"><td><span class="activity-toggle">＋</span> <strong>${esc(activityType)}</strong></td><td class="activity-abstract-center">${typeGroup.count}</td><td class="activity-abstract-center">${typeGroup.completed}</td>${abstractCountCells(typeGroup)}</tr>${categoryRows}`;
        }).join('');
        table=`<div class="expense-abstract-heading activity-abstract-period-subheading">${esc(periodInfo.label)}</div><div class="expense-results"><table><thead><tr><th>Activity Type / Category</th><th class="activity-abstract-center activity-abstract-col-no">Total<br>Activities</th><th class="activity-abstract-center">Completed</th>${abstractCountHeaders}</tr></thead><tbody>${typeRows||'<tr><td colspan="9">No records found.</td></tr>'}</tbody></table></div>`;
      }else{
        // All Abstract: Activity Type -> Category -> Sub Category, with the same expandable behaviour.
        const groups={};
        rows.forEach(record=>{
          const activityType=String(record.activityType||'Other');
          const category=String(record.category||'Other');
          const subCategory=String(record.subCategory||'Other');
          if(!groups[activityType])groups[activityType]={count:0,completed:0,...newAbstractCounts(),categories:{}};
          const typeGroup=groups[activityType];
          if(!typeGroup.categories[category])typeGroup.categories[category]={count:0,completed:0,...newAbstractCounts(),subs:{}};
          if(!typeGroup.categories[category].subs[subCategory])typeGroup.categories[category].subs[subCategory]={count:0,completed:0,...newAbstractCounts()};
          addRecordToAbstractGroup(typeGroup,record);
          addRecordToAbstractGroup(typeGroup.categories[category],record);
          addRecordToAbstractGroup(typeGroup.categories[category].subs[subCategory],record);
        });
        let typeIndex=0;
        const body=Object.keys(groups).sort((a,b)=>{
          const ra=typeRank.has(a)?typeRank.get(a):typeOrder.length;
          const rb=typeRank.has(b)?typeRank.get(b):typeOrder.length;
          return ra-rb||a.localeCompare(b,undefined,{sensitivity:'base'});
        }).map(activityType=>{
          const currentTypeIndex=typeIndex++,typeGroup=groups[activityType];
          let categoryIndex=0;
          const categoryRows=Object.keys(typeGroup.categories).sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base'})).map(category=>{
            const currentCategoryIndex=categoryIndex++,categoryGroup=typeGroup.categories[category];
            const parentKey=`${currentTypeIndex}-${currentCategoryIndex}`;
            const subRows=Object.keys(categoryGroup.subs).sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base'})).map(subCategory=>{
              const detail=categoryGroup.subs[subCategory];
              return `<tr class="activity-abstract-subrow" data-parent="${parentKey}" hidden><td style="padding-left:48px">↳ ${esc(subCategory)}</td><td class="activity-abstract-center">${detail.count}</td><td class="activity-abstract-center">${detail.completed}</td>${abstractCountCells(detail)}</tr>`;
            }).join('');
            return `<tr class="activity-abstract-parent" data-type-parent="${currentTypeIndex}" data-index="${parentKey}" tabindex="0" role="button" aria-expanded="false" style="cursor:pointer"><td style="padding-left:28px"><span class="activity-toggle">＋</span> ${esc(category)}</td><td class="activity-abstract-center">${categoryGroup.count}</td><td class="activity-abstract-center">${categoryGroup.completed}</td>${abstractCountCells(categoryGroup)}</tr>${subRows}`;
          }).join('');
          return `<tr class="activity-abstract-type-parent" data-type-index="${currentTypeIndex}" tabindex="0" role="button" aria-expanded="false" style="cursor:pointer"><td><span class="activity-toggle">＋</span> <strong>${esc(activityType)}</strong></td><td class="activity-abstract-center">${typeGroup.count}</td><td class="activity-abstract-center">${typeGroup.completed}</td>${abstractCountCells(typeGroup)}</tr>${categoryRows}`;
        }).join('');
        table=`<div class="expense-abstract-heading activity-abstract-period-subheading">All Records</div><div class="expense-results"><table><thead><tr><th>Activity Type / Category</th><th class="activity-abstract-center activity-abstract-col-no">Total<br>Activities</th><th class="activity-abstract-center">Completed</th>${abstractCountHeaders}</tr></thead><tbody>${body||'<tr><td colspan="9">No records found.</td></tr>'}</tbody></table></div>`;
      }
    }
    else{
      const yesNo=v=>v===true||['true','yes','1','on'].includes(String(v==null?'':v).trim().toLowerCase())?'Yes':'No';
      const timeOnly=v=>{const x=String(v==null?'':v).trim();if(!x)return '';const m=x.match(/(?:T|\s)(\d{1,2}:\d{2})(?::\d{2})?/);if(m)return m[1].padStart(5,'0');const n=x.match(/^(\d{1,2}:\d{2})(?::\d{2})?$/);return n?n[1].padStart(5,'0'):x};
      const photoValues=r=>[1,2,3].map(n=>{
        const candidates=[r['photo'+n+'Url'],r['photo'+n+'URL'],r['photo'+n],r['photo'+n+'Link'],r['photo'+n+'url']];
        return candidates.find(v=>typeof v==='string'&&v.trim()&&/^(https?:|data:image\/)/i.test(v.trim()))||'';
      }).filter(Boolean);
      const photoThumbUrl=url=>{
        const raw=String(url||'');
        const match=raw.match(/[?&]id=([^&]+)/i)||raw.match(/\/d\/([^/?]+)/i);
        return /drive\.google\.com/i.test(raw)&&match?`https://drive.google.com/thumbnail?id=${match[1]}&sz=w180`:raw;
      };
      const photoHtml=r=>{
        const photos=photoValues(r);
        return photos.length?photos.map((url,i)=>`<button type="button" class="activity-photo-preview-btn" data-activity-photo="${esc(url)}" title="View photo ${i+1}" aria-label="View photo ${i+1}" style="display:inline-flex;flex:0 0 28px;width:28px;height:28px;align-items:center;justify-content:center;padding:0;border:0;background:transparent;cursor:pointer"><img src="${esc(photoThumbUrl(url))}" alt="Photo ${i+1}" loading="lazy" style="display:block;width:26px;height:26px;object-fit:cover;border:1px solid #c4d4ff;border-radius:4px" onerror="this.style.display='none';this.parentElement.textContent='Open'"></button>`).join(''):'—';
      };
      const activeDeadlineStatuses=['pending','in progress','on hold'];
      const getDaysLeft=record=>{
        if(!activeDeadlineStatuses.includes(String(record.status||'').trim().toLowerCase()))return null;
        const scheduledDate=String(record.startDate||record.createdAt||'').slice(0,10);
        const match=scheduledDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if(!match)return null;
        const scheduledDay=Date.UTC(Number(match[1]),Number(match[2])-1,Number(match[3]));
        const todayParts=today().split('-').map(Number);
        const todayDay=Date.UTC(todayParts[0],todayParts[1]-1,todayParts[2]);
        return Math.round((scheduledDay-todayDay)/86400000);
      };
      const daysLeftText=record=>{
        const days=getDaysLeft(record);
        if(days===null)return '';
        return days<0?`Overdue ${Math.abs(days)}`:String(days);
      };
      const centerNames=['Scheduled Date','Scheduled Time','Status','Sensitive','Reminder','Reminder Repeat','Reminder Date','Reminder Time','Priority','Days Left','No of photos'];
      const allColumns=[
        ['Activity Type',r=>r.activityType||''],['Category',r=>r.category||''],['Sub Category',r=>r.subCategory||''],
        ['Scheduled Date',r=>showDate(r.startDate||r.createdAt)],['Scheduled Time',r=>timeOnly(r.startTime)],
        ['Status',r=>r.status||''],['Sensitive',r=>yesNo(r.isSensitive)],['Description',r=>r.description||''],
        ['Reminder',r=>yesNo(r.reminderEnabled)],['Reminder Repeat',r=>r.reminderRepeat||''],
['Reminder Date',r=>{

    if(!sensitiveFlag(r.reminderEnabled)) return '';

    const repeat = String(
        r.reminderRepeat || 'Once'
    ).toLowerCase();

    if(repeat === 'once'){
        return showDate(r.reminderDate);
    }

    if(repeat === 'daily'){
        return '';
    }

    if(repeat === 'weekly'){
        return r.reminderWeek || '';
    }

    if(repeat === 'monthly'){
return String(
    r.reminderMonthDay ||
    Number(String(r.startDate || '').slice(0,10).split('-')[2]) ||
    ''
);    }

    if(repeat === 'yearly'){

        const months = [
            'Jan','Feb','Mar','Apr','May','Jun',
            'Jul','Aug','Sep','Oct','Nov','Dec'
        ];

        const sp = String(r.startDate || '')
    .slice(0,10).split('-');

const day = Number(r.reminderYearDay || sp[2]);
const month = Number(r.reminderYearMonth || sp[1]);

        if(day >= 1 && day <= 31 &&
           month >= 1 && month <= 12){

            return String(day).padStart(2,'0') +
                   '-' + months[month-1];
        }
    }

    return '';

}],
['Reminder Time',r=>timeOnly(r.reminderTime)],
        ['Venue',r=>r.venue||''],['Location / Link',r=>r.locationLink||''],['Contact Person',r=>r.appointmentPerson||''],
        ['Follow-up Date',r=>showDate(r.followUpDate)],['Assigned To',r=>r.assignedTo||''],['Priority',r=>r.priority||''],
        ['Completed Date',r=>showDate(r.completedDate)],['No of photos',r=>String(photoValues(r).length)],['Photos',photoHtml],
        ['Edit',r=>`<button type="button" class="activity-edit-text" data-edit-activity="${esc(r.activityId||'')}" aria-label="Edit activity">Edit</button>`]
      ];
      // Limited view replaces Sensitive / Reminder with Priority / Days Left.
      const limitedNames=['Activity Type','Category','Sub Category','Scheduled Date','Status','Priority','Days Left','Venue','No of photos','Photos','Edit'];
      const selectedMode=$('actShowColumns')?.value||reportSettings?.showColumns||'limited';
      const columns=selectedMode==='limited'?limitedNames.map(name=>name==='Days Left'?['Days Left',r=>daysLeftText(r)]:allColumns.find(column=>column[0]===name)).filter(Boolean):allColumns;
      const reportColClass={
        'Activity Type':'report-vcenter',
        'Category':'report-vcenter',
        'Sub Category':'report-vcenter',
        'Scheduled Date':'report-scheduled-date',
        'Scheduled Time':'report-scheduled-time',
        'Status':'report-status',
        'Priority':'report-priority',
        'Days Left':'report-days-left',
        'Edit':'report-edit-cell'
      };
      const reportPeriod=periodOverride||$('actReportPeriod')?.value||reportSettings?.period||'All';
      const reportColCount=columns.length+1;
      let grouped='';
      // All and Year use a green heading row. Date, Week and Month use an orange period heading row.
      const summaryRow = label =>
        `<tr class="expense-report-subheading activity-report-summary-row"><th colspan="${reportColCount}"><div class="activity-report-summary-content"><span class="activity-report-period-label">${esc(label)}</span></div></th></tr>`;
      const orangePeriodRow = label =>
        `<tr class="expense-report-month activity-report-period-row"><th colspan="${reportColCount}"><div class="activity-month-heading-content activity-period-heading-content"><span class="activity-month-name">${esc(label)}</span></div></th></tr>`;
      // All and Year retain month-wise rows, highlighted in light orange.
      // Month-level counts are intentionally kept in these breakdown rows.
      const monthSummaryRow = (label, recordCount, completedCount) =>
        `<tr class="expense-report-month activity-report-month-row"><th colspan="${reportColCount}"><div class="activity-month-heading-content"><span class="activity-month-name">${esc(label)}</span><span class="activity-month-records">Total Records : ${recordCount}</span><span class="activity-month-completed">Completed : ${completedCount}</span></div></th></tr>`;
      const periodDetails=reportPeriodDetails(reportPeriod);
      const periodLabel=periodDetails.label;

      const monthStats=new Map();
      if(reportPeriod==='Year'||reportPeriod==='All'){
        rows.forEach(record=>{
          const ds=dateKey(record);
          const monthKey=/^\d{4}-\d{2}-\d{2}$/.test(ds)?ds.slice(0,7):'Unknown';
          if(!monthStats.has(monthKey))monthStats.set(monthKey,{count:0,completed:0});
          const stats=monthStats.get(monthKey);
          stats.count++;
          if(String(record.status||'').toLowerCase()==='completed')stats.completed++;
        });
      }
      if(reportPeriod==='All'){
        grouped+=summaryRow('All Records');
      }else if(reportPeriod==='Year'){
        grouped+=summaryRow(periodLabel);
      }else if(['Date','Week','Month'].includes(reportPeriod)){
        grouped+=orangePeriodRow(periodLabel);
      }

      const appendDetailedActivityRow=(record,rowIndex)=>{
        const cells=columns.map(c=>{
          const value=c[1](record);
          const cls=reportColClass[c[0]]||'';
          return `<td class="${centerNames.includes(c[0])?'report-center ':''}${cls}">${(c[0]==='Photos'||c[0]==='Edit')?value:esc(value)}</td>`;
        }).join('');

        // Highlight approaching / overdue scheduled dates only for active work.
        const daysLeft=getDaysLeft(record);
        let deadlineClass='',deadlineMessage='';
        if(daysLeft!==null){
          if(daysLeft===2){
            deadlineClass='activity-deadline-2days';deadlineMessage='Only 2 days left to complete task';
          }else if(daysLeft===1){
            deadlineClass='activity-deadline-1day';deadlineMessage='Only 1 day left to complete task';
          }else if(daysLeft===0){
            deadlineClass='activity-deadline-today';deadlineMessage='Today is the last day to complete task';
          }else if(daysLeft<0){
            deadlineClass='activity-deadline-overdue';deadlineMessage='Scheduled date over to complete task';
          }
        }
        const rowClass=deadlineClass?`activity-deadline-row ${deadlineClass}`:'';
        const messageAttr=deadlineMessage?` data-deadline-message="${esc(deadlineMessage)}" title="Tap for task deadline status"`:'';
        grouped+=`<tr class="${rowClass}"${messageAttr}><td class="report-center report-sno">${rowIndex+1}</td>${cells}</tr>`;
      };

      if(reportPeriod==='Year'||reportPeriod==='All'){
        let currentMonthKey=null;
        rows.forEach((record,rowIndex)=>{
          const ds=dateKey(record);
          const monthKey=/^\d{4}-\d{2}-\d{2}$/.test(ds)?ds.slice(0,7):'Unknown';
          if(monthKey!==currentMonthKey){
            currentMonthKey=monthKey;
            const stats=monthStats.get(monthKey)||{count:0,completed:0};
            let monthLabel='Unknown Date';
            if(monthKey!=='Unknown'){
              const [year,month]=monthKey.split('-').map(Number);
              const monthName=new Date(year,month-1,1).toLocaleString('en-US',{month:'long'});
              monthLabel=reportPeriod==='All'?`${monthName} - ${year}`:monthName;
            }
            grouped+=monthSummaryRow(monthLabel,stats.count,stats.completed);
          }
          appendDetailedActivityRow(record,rowIndex);
        });
      }else{
        rows.forEach(appendDetailedActivityRow);
      }
      if(!rows.length){
        grouped+=`<tr class="activity-report-empty"><td colspan="${reportColCount}">No records found.</td></tr>`;
      }
      table=`<div class="expense-results"><table><thead><tr><th class="report-center report-sno">S.No</th>${columns.map(c=>{const cls=reportColClass[c[0]]||'';const label=c[0]==='Scheduled Time'?'Scheduled<br>Time':esc(c[0]);return `<th class="${centerNames.includes(c[0])?'report-center ':''}${cls}">${label}</th>`}).join('')}</tr></thead><tbody>${grouped||`<tr><td colspan="${reportColCount}">No records found.</td></tr>`}</tbody></table></div>`;
    }
    $('actReportOutput').innerHTML=`<div class="expense-summary"><div class="expense-summary-card"><small>Total Records :</small><strong>${total}</strong></div><div class="expense-summary-card"><small>Completed :</small><strong>${completed}</strong></div></div>${table}`;
    // If an older renderer escaped the Edit HTML into visible text, convert only that
    // specific cell back into a real button. This is safe for normal rendered buttons too.
    $('actReportOutput').querySelectorAll('td').forEach(td=>{
      const shown=td.textContent||'';
      if(shown.includes('<button') && shown.includes('data-edit-activity')){
        const holder=document.createElement('div');holder.innerHTML=shown;
        const parsed=holder.querySelector('button[data-edit-activity]');
        if(parsed)td.replaceChildren(parsed);
      }
    });
    // Show a temporary message above the exact cell clicked, without inserting a table row.
    // The overlay is positioned inside the scroll viewport, so no report rows move.
    let deadlineMessageTimer=null;
    let activeDeadlineMessage=null;
    const deadlineReportOutput=$('actReportOutput');
    deadlineReportOutput.querySelectorAll('tr.activity-deadline-row').forEach(deadlineRow=>{
      deadlineRow.addEventListener('click',event=>{
        if(event.target.closest('button,a,input,select,textarea'))return;
        const message=deadlineRow.getAttribute('data-deadline-message')||'';
        if(!message)return;
        clearTimeout(deadlineMessageTimer);
        if(activeDeadlineMessage){activeDeadlineMessage.remove();activeDeadlineMessage=null;}

        const clickedCell=event.target.closest('td')||deadlineRow.cells[0];
        const resultsBox=deadlineRow.closest('.expense-results');
        if(!clickedCell||!resultsBox)return;
        const deadlineType=['2days','1day','today','overdue'].find(type=>deadlineRow.classList.contains('activity-deadline-'+type));
        const messageBox=document.createElement('div');
        messageBox.className='activity-deadline-floating-message'+(deadlineType?' activity-deadline-floating-message-'+deadlineType:'');
        messageBox.textContent=message;
        messageBox.setAttribute('role','status');
        resultsBox.appendChild(messageBox);
        activeDeadlineMessage=messageBox;

        const containerRect=resultsBox.getBoundingClientRect();
        const cellRect=clickedCell.getBoundingClientRect();
        const boxRect=messageBox.getBoundingClientRect();
        const visibleLeft=resultsBox.scrollLeft+6;
        const visibleRight=resultsBox.scrollLeft+resultsBox.clientWidth-boxRect.width-6;
        let left=cellRect.left-containerRect.left+resultsBox.scrollLeft;
        left=Math.max(visibleLeft,Math.min(left,Math.max(visibleLeft,visibleRight)));
        const cellTop=cellRect.top-containerRect.top+resultsBox.scrollTop;
        let top=cellTop-boxRect.height-4;
        if(top<resultsBox.scrollTop+2)top=resultsBox.scrollTop+2;
        messageBox.style.left=left+'px';
        messageBox.style.top=top+'px';

        deadlineMessageTimer=setTimeout(()=>{
          if(activeDeadlineMessage===messageBox){messageBox.remove();activeDeadlineMessage=null;}
          deadlineMessageTimer=null;
        },2000);
      });
    });
    // Clickable photo thumbnails use the same Drive-preview pattern as Expenses reports.
    $('actReportOutput').querySelectorAll('.activity-photo-preview-btn').forEach(photoBtn=>photoBtn.addEventListener('click',()=>{
      const rawUrl=photoBtn.getAttribute('data-activity-photo')||'';
      const match=rawUrl.match(/[?&]id=([^&]+)/i)||rawUrl.match(/\/d\/([^/?]+)/i);
      const displayUrl=/drive\.google\.com/i.test(rawUrl)&&match?`https://drive.google.com/thumbnail?id=${match[1]}&sz=w1000`:rawUrl;
      let modal=document.getElementById('activityPhotoPreviewModal');
      if(!modal){modal=document.createElement('div');modal.id='activityPhotoPreviewModal';modal.style.cssText='position:fixed;inset:0;z-index:1000000;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;';modal.innerHTML='<button type="button" aria-label="Close photo preview" style="position:absolute;top:12px;right:16px;width:42px;height:42px;border:0;border-radius:50%;background:#fff;color:#222;font-size:30px;line-height:1;cursor:pointer;z-index:1">×</button><img alt="Activity photo preview" style="display:block;max-width:100%;max-height:88vh;object-fit:contain;border-radius:6px;box-shadow:0 4px 20px #0008">';document.body.appendChild(modal);const close=()=>modal.style.display='none';modal.querySelector('button').addEventListener('click',close);modal.addEventListener('click',ev=>{if(ev.target===modal)close()});document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&modal.style.display!=='none')close()});}
      modal.querySelector('img').src=displayUrl;modal.style.display='flex';
    }));
    $('actReportOutput').querySelectorAll('.activity-abstract-type-parent').forEach(row=>{const toggle=()=>{const idx=row.dataset.typeIndex,opening=row.getAttribute('aria-expanded')!=='true';$('actReportOutput').querySelectorAll(`.activity-abstract-parent[data-type-parent="${idx}"]`).forEach(r=>{r.hidden=!opening;if(!opening){r.setAttribute('aria-expanded','false');const categoryMark=r.querySelector('.activity-toggle');if(categoryMark)categoryMark.textContent='＋';}});$('actReportOutput').querySelectorAll(`.activity-abstract-subrow[data-parent^="${idx}-"]`).forEach(r=>r.hidden=true);row.setAttribute('aria-expanded',String(opening));const mark=row.querySelector('.activity-toggle');if(mark)mark.textContent=opening?'－':'＋'};row.onclick=toggle;row.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}}});
    $('actReportOutput').querySelectorAll('.activity-abstract-parent').forEach(row=>{const toggle=()=>{const idx=row.dataset.index,opening=row.getAttribute('aria-expanded')!=='true';$('actReportOutput').querySelectorAll(`.activity-abstract-subrow[data-parent="${idx}"]`).forEach(r=>r.hidden=!opening);row.setAttribute('aria-expanded',String(opening));const mark=row.querySelector('.activity-toggle');if(mark)mark.textContent=opening?'－':'＋'};row.onclick=toggle;row.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}}});
    $('actReportOutput').querySelectorAll('[data-edit-activity]').forEach(editBtn=>editBtn.addEventListener('click',event=>{
      event.preventDefault();event.stopPropagation();
      const id=editBtn.getAttribute('data-edit-activity')||'';
      const record=rows.find(item=>String(item.activityId||'')===id)||cached.find(item=>String(item.activityId||'')===id);
      if(record)openForm(record);else activityToast('This activity record could not be found. Please run the report again.','error',5000);
    }));}
  function exportReport(format){const output=$('actReportOutput');if(!output||!output.innerHTML.trim()){status('Press Show Report first.','error');return}const heading=document.querySelector('.activity-page .expense-title')?.textContent||'oneFaMiLe Activities Report';const html=`<!doctype html><html><head><meta charset="utf-8"><title>${esc(heading)}</title><style>body{font-family:Arial,sans-serif;padding:20px;color:#222}table{border-collapse:collapse;width:100%}th,td{border:1px solid #888;padding:6px;text-align:left}.expense-summary{display:flex;gap:12px;margin-bottom:16px}.expense-summary-card{border:1px solid #aaa;padding:10px}</style></head><body><h2>${esc(heading)}</h2>${output.innerHTML}</body></html>`;if(format==='pdf'){const w=window.open('','_blank');if(!w){status('Popup blocked. Allow popups to print/save PDF.','error');return}w.document.open();w.document.write(html);w.document.close();w.focus();setTimeout(()=>w.print(),300);return}const word=format==='word',blob=new Blob([html],{type:(word?'application/msword':'application/vnd.ms-excel')+';charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='oneFaMiLe_Activities_Report.'+(word?'doc':'xls');document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
  function openAbout(){styleOnce();const html=`<div class="expense-panel"><h3 style="margin-top:0;color:#2477c8">About oneFaMiLe Activities</h3><h4>1. Add Activity</h4><p>Record activities with Activity Date, Activity Type, Title, Category, SubCategory, Description, status, priority, due date and optional tags.</p><h4>2. Reports</h4><p>Abstract reports summarize records by Category and SubCategory or by Daily, Weekly, Monthly and Yearly periods. Detailed reports list each activity and its dates, status and priority.</p><h4>3. Custom Search</h4><p>Filter activities by date range, category, subcategory, status, priority, assigned person and search text. Reports can be printed/saved as PDF or downloaded in Word/Excel-compatible format.</p><h4>4. Sensitive Activities</h4><p>Sensitive Reports and All Reports require the Sensitive Pass Code. Ordinary Activities Reports exclude sensitive records.</p><h4>5. Family data</h4><p>Activity records are associated with the selected family and current login session. Check the activity details before saving.</p></div>`;page(shell('About Activities',html));bindBack()}
  function install(){const b=$('activitiesBtn');if(!b){setTimeout(install,250);return}b.onclick=openMenu}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
})();
