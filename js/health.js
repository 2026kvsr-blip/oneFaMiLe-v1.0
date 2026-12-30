/* oneFaMiLe - Health & Medical. Load AFTER common.js and app.js. */
(function () {
  'use strict';
  const SCHEMA = {"Doctor Consultation":{"categories":{"General Medicine":["General Consultation","Follow-up","Health Checkup"],"Specialist":["Cardiology","Orthopaedics","Neurology","Dermatology","ENT","Eye","Dental","Gynaecology","Paediatrics","Other Specialist"],"Others":["Other"]},"fields":[{"key":"reason","label":"Reason for Consultation","type":"textarea","wide":true},{"key":"symptoms","label":"Symptoms","type":"textarea","wide":true},{"key":"diagnosis","label":"Diagnosis","type":"textarea","wide":true},{"key":"advice","label":"Doctor’s Advice","type":"textarea","wide":true},{"key":"suggestedTests","label":"Suggested Tests","type":"textarea","wide":true},{"key":"prescribedMedicines","label":"Prescribed Medicines","type":"textarea","wide":true}]},"Health Measurements":{"categories":{"Vitals":["Blood Pressure","Pulse","Temperature","Oxygen Saturation"],"Blood Sugar":["Fasting","Post Meal","Random"],"Body Measurements":["Weight","Height"],"Others":["Other"]},"fields":[{"key":"remarks","label":"Remarks","type":"textarea","wide":true}],"rows":{"label":"Measurement","key":"measurements","fields":[{"key":"measurement","label":"Measurement","type":"select","choices":["Systolic BP (mmHg)","Diastolic BP (mmHg)","Pulse (bpm)","Blood Sugar (mg/dL)","Weight (kg)","Height (cm)","Temperature (°F)","Temperature (°C)","SpO₂ (%)","Other"],"required":true},{"key":"value","label":"Value","type":"text","required":true},{"key":"context","label":"Measurement context","type":"select","choices":["Not specified","Fasting","Post Meal","Random","Before Medicine","After Medicine","Other"]},{"key":"unit","label":"Other unit / notes","type":"text"}]}},"Lab Tests":{"categories":{"Blood":["Blood Count","Blood Sugar","Lipid Profile","Kidney Function","Liver Function","Thyroid","Other"],"Urine":["Routine","Culture","Other"],"Others":["Other"]},"fields":[{"key":"remarks","label":"Remarks","type":"textarea","wide":true}],"rows":{"label":"Test Result","key":"testResults","fields":[{"key":"name","label":"Test Name","type":"text","required":true},{"key":"value","label":"Result Value","type":"text"},{"key":"unit","label":"Unit","type":"text"},{"key":"reference","label":"Reference Range","type":"text"},{"key":"remarks","label":"Remarks","type":"text"}]}},"Diagnostic Tests":{"categories":{"Imaging":["X-Ray","MRI","CT Scan","Ultrasound","Other"],"Cardiac":["ECG","Echo","Other"],"Others":["Other"]},"fields":[{"key":"testType","label":"Test Type","type":"select","choices":["ECG","Echo","X-Ray","Ultrasound","CT Scan","MRI","Other"]},{"key":"bodyPart","label":"Body Part","type":"text"},{"key":"findings","label":"Findings","type":"textarea","wide":true},{"key":"impression","label":"Impression","type":"textarea","wide":true},{"key":"remarks","label":"Doctor’s Remarks","type":"textarea","wide":true}]},"Prescription":{"categories":{"Prescription":["New Prescription","Repeat Prescription","Medication Change"],"Others":["Other"]},"fields":[{"key":"remarks","label":"Prescription Notes","type":"textarea","wide":true}],"rows":{"label":"Medicine","key":"medicines","fields":[{"key":"name","label":"Medicine Name","type":"text","required":true},{"key":"strength","label":"Strength","type":"text"},{"key":"dosage","label":"Dosage (as prescribed)","type":"text"},{"key":"frequency","label":"Frequency (as prescribed)","type":"text"},{"key":"food","label":"Food Instruction","type":"select","choices":["Not specified","Before Food","After Food","With Food","Other"]},{"key":"startDate","label":"Start Date","type":"date"},{"key":"endDate","label":"End Date","type":"date"},{"key":"time","label":"Reminder / medicine time (as recorded)","type":"time"},{"key":"notes","label":"Additional instructions","type":"textarea","wide":true}]}},"Hospitalisation":{"categories":{"Hospitalisation":["Inpatient","Day Care","Emergency","Other"]},"fields":[{"key":"admission","label":"Admission Date","type":"date"},{"key":"discharge","label":"Discharge Date","type":"date"},{"key":"reason","label":"Reason for Admission","type":"textarea","wide":true},{"key":"diagnosis","label":"Diagnosis","type":"textarea","wide":true},{"key":"treatment","label":"Treatment Details","type":"textarea","wide":true},{"key":"summary","label":"Discharge Summary","type":"textarea","wide":true}]},"Surgery / Procedure":{"categories":{"Surgery":["Major Surgery","Minor Surgery","Other"],"Procedure":["Diagnostic Procedure","Treatment Procedure","Other"]},"fields":[{"key":"name","label":"Surgery / Procedure Name","type":"text","required":true},{"key":"surgeon","label":"Surgeon Name","type":"text"},{"key":"reason","label":"Reason","type":"textarea","wide":true},{"key":"procedure","label":"Procedure Details","type":"textarea","wide":true},{"key":"instructions","label":"Post-operative Instructions","type":"textarea","wide":true}]},"Vaccination":{"categories":{"Vaccination":["Routine","Booster","Travel","Other"]},"fields":[{"key":"vaccine","label":"Vaccine Name","type":"text","required":true},{"key":"dose","label":"Dose Number","type":"text"},{"key":"batch","label":"Batch Number","type":"text"},{"key":"nextDose","label":"Next Dose Date","type":"date"},{"key":"remarks","label":"Remarks","type":"textarea","wide":true}]},"Others":{"categories":{"Others":["Other"]},"fields":[{"key":"title","label":"Title","type":"text","required":true},{"key":"remarks","label":"Remarks","type":"textarea","wide":true}]},"Health Profile":{"categories":{},"fields":[{"key":"bloodGroup","label":"Blood Group","type":"select","choices":["Unknown","A+","A-","B+","B-","AB+","AB-","O+","O-"]},{"key":"height","label":"Height (cm)","type":"text"},{"key":"weight","label":"Weight (kg)","type":"text"},{"key":"familyDoctor","label":"Family Doctor","type":"text"},{"key":"conditions","label":"Existing Health Conditions","type":"textarea","wide":true},{"key":"allergies","label":"Allergies","type":"textarea","wide":true},{"key":"medicines","label":"Regular Medicines (recorded)","type":"textarea","wide":true},{"key":"surgeries","label":"Previous Surgeries","type":"textarea","wide":true},{"key":"insurance","label":"Health Insurance Details","type":"textarea","wide":true}]}};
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
  const same=(a,b)=>a.familyId===b.familyId&&a.sessionToken===b.sessionToken;
  const accessToken=()=>{
    if(!access||access.expires<=Date.now()||!same(access.context,current())){access=null;return '';}
    return access.token;
  };
  const unique=()=> 'HLT-'+(crypto.randomUUID?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),(b,i)=>[4,6,8,10].includes(i)?'-'+b.toString(16).padStart(2,'0'):b.toString(16).padStart(2,'0')).join(''));
  async function request(action,fields={},ctx=current()){
    const api=window.ONEFAMILE_CONFIG&&window.ONEFAMILE_CONFIG.apiUrl;
    if(!api)throw Error('Health requires js/config.js. API URL not configured.');
    if(!ctx.sessionToken||!ctx.familyId)throw Error('Please login and open your own family first.');
    if(!same(ctx,current()))throw Error('Family or login changed. Please reopen Health.');
    const body=new URLSearchParams(Object.assign({action:action,familyId:ctx.familyId,sessionToken:ctx.sessionToken,healthAccessToken:accessToken()},fields));
    const result=await fetch(api,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body}).then(r=>r.json());
    if(!same(ctx,current()))throw Error('Family or login changed. Please reopen Health.');
    if(result.status!=='success')throw Error(result.message||'Health request failed.');
    return result;
  }
  function button(id,label,primary=false){return '<button type="button" class="ofa-health-btn'+(primary?' primary':'')+'" id="'+id+'">'+esc(label)+'</button>';}
  function goHome(){access=null;const b=$('homeBtn');if(b)b.click();else if(typeof window.showHome==='function')window.showHome();}
  function page(title,body,actions=''){
    if(typeof window.showPage!=='function')throw Error('oneFaMiLe page navigation unavailable.');
    window.showPage('<section class="ofa-health" id="ofaHealthPage"><h2>'+esc(title)+'</h2><div class="ofa-health-panel">'+body+'</div><div class="ofa-health-status" role="status" aria-live="polite" id="ofaHealthStatus"></div>'+actions+'</section>');
    return $('ofaHealthPage');
  }
  function actions(items){return '<div class="ofa-health-actions">'+items.join('')+'</div>';}
  function status(root,msg,type=''){const s=root.querySelector('#ofaHealthStatus');if(s){s.textContent=msg;s.className='ofa-health-status '+type;}}
  function bind(root,id,fn){const e=root.querySelector('#'+id);if(e)e.onclick=fn;}
  function nav(root){bind(root,'healthBack',openMenu);bind(root,'healthHome',goHome);}
  function openMenu(){
    access=null;
    const b=$('healthBtn');if(typeof window.updateMenuIcon==='function')window.updateMenuIcon();if(b&&typeof window.setActiveButton==='function')window.setActiveButton(b);
    const items=[['healthProfile','Health Profile','Health1.png'],['healthAdd','Add Health','Add1.png'],['healthReports','Medical Reports','Reports1.png'],['healthAbout','About','About1.png']];
    const root=page('Health & Medical','<div class="ofa-health-menu">'+items.map(x=>'<button class="grid-btn" id="'+x[0]+'"><img class="btn-icon" src="images/colorbtns/'+x[2]+'" alt=""><span>'+x[1]+'</span></button>').join('')+'</div>',actions([button('healthHome','Back')]));
bind(root,'healthProfile',()=>openProfile());
    bind(root,'healthAdd',()=>openForm());bind(root,'healthReports',openReports);bind(root,'healthAbout',openAbout);nav(root);
  }
  function options(items,placeholder='Select',selected=''){
    return (placeholder===null?'':'<option value="">'+esc(placeholder)+'</option>')+items.map(x=>{
      const value=typeof x==='string'?x:x.memberId,label=typeof x==='string'?x:x.name;
      return '<option value="'+esc(value)+'"'+(value===selected?' selected':'')+'>'+esc(label)+'</option>';
    }).join('');
  }
  function select(id,label,items,value='',placeholder='Select',required=false,disabled=false){
    return '<div class="ofa-health-field"><label for="'+id+'">'+esc(label)+(required?' *':'')+'</label><select id="'+id+'"'+(required?' required':'')+(disabled?' disabled':'')+'>'+options(items,placeholder,value)+'</select></div>';
  }
  function field(id,label,value='',type='text',required=false,wide=false){
    const tag=type==='textarea'?'<textarea id="'+id+'" maxlength="2000" rows="2"'+(required?' required':'')+'>'+esc(value)+'</textarea>':'<input id="'+id+'" type="'+type+'"'+(type==='text'?' maxlength="250"':'')+' value="'+esc(value)+'"'+(required?' required':'')+'>';
    return '<div class="ofa-health-field'+(wide?' wide':'')+'"><label for="'+id+'">'+esc(label)+(required?' *':'')+'</label>'+tag+'</div>';
  }
  function val(root,id){const e=root.querySelector('#'+id);return e?e.value.trim():'';}
  function dynamicField(def,id,value){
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
        }catch(err){pin.value='';if(modal.isConnected)pinStatus.textContent=err.message;submit.disabled=false;}
      };
      pin.focus();
    });
  }
  async function loadMembers(root,ctx=current()){
    const res=await request('healthMembers',{},ctx);
    if(!root.isConnected)throw Error('Page closed.');
    if(!res.members.length)throw Error('Add family members before creating a Health record.');
    return res.members;
  }
  const blank=(memberId='',profile=false)=>({recordId:unique(),version:0,memberId:memberId,recordType:profile?'Health Profile':'',recordDate:today(),recordTime:'',category:'',subCategory:'',doctor:'',facility:'',description:'',followUpDate:'',privacy:'Sensitive',details:{},reminder:{enabled:false,repeat:'Once',date:'',time:''},attachments:[]});
  async function openForm(existing=null,members=null,fromReports=false,profile=false){
    const ctx=current(),r=existing||blank('',profile);
    profile=r.recordType==='Health Profile'||profile;
    const root=page(profile?'Health Profile':r.version?'Edit Health Record':'Add Health','<p>Loading family members…</p>',actions([button('healthBack','Back'),button('healthHome','Home')]));
    nav(root);
    try{
      members=members||await loadMembers(root,ctx);
      if(!root.isConnected||!same(ctx,current()))return;
      root.querySelector('.ofa-health-panel').innerHTML='<form id="ofaHealthForm" autocomplete="off"><div class="ofa-health-grid">'+
        select('healthMember','Family Member',members,r.memberId,'Select Member',true,profile)+
        select('healthType','Record Type',profile?['Health Profile']:TYPES,r.recordType,'Select Type',true,profile||!!r.version)+
        field('healthDate','Record Date',r.recordDate,'date',true)+field('healthTime','Record Time',r.recordTime,'time')+
        (profile?'':select('healthCategory','Category',[],r.category,'Select Type first')+select('healthSub','Sub Category',[],r.subCategory,'Select Category first')+field('healthDoctor','Doctor Name',r.doctor)+field('healthFacility','Hospital / Clinic / Lab',r.facility))+
        field('healthDescription','Description',r.description,'textarea',false,true)+
        '<div id="healthDetails" class="wide"></div>'+
        (profile?'':field('healthFollow','Follow-up Date',r.followUpDate,'date')+select('healthPrivacy','Privacy',['Normal','Sensitive'],r.privacy,null,true)+
        '<div class="ofa-health-reminder wide">'+select('healthReminder','Reminder',[{memberId:'false',name:'No'},{memberId:'true',name:'Yes'}],r.reminder.enabled?'true':'false',null,true)+select('healthRepeat','Repeat',['Once','Daily','Weekly','Monthly','Yearly'],r.reminder.repeat||'Once',null)+field('healthRemDate','Date',r.reminder.date,'date')+field('healthRemTime','Time',r.reminder.time,'time')+'</div>')+
'<div class="wide ofa-health-field">'+
'<label>Attachments (PDF / Photos)</label>'+
'<div class="ofa-health-file-picker">'+
'<button type="button" id="healthChooseFiles">Choose File</button>'+
'<span id="healthFileCount">0 files selected</span>'+
'</div>'+
'<input id="healthFiles" type="file" accept="application/pdf,image/jpeg,image/png,image/webp" multiple hidden>'+
'<small>Maximum 5 files • 2 MB each • 5 MB total</small>'+
'<div id="healthAttachments"></div>'+
'</div></div></form>';
      root.querySelector('.ofa-health-actions').outerHTML=actions([button('healthSave','Save',true),button('healthReset','Reset'),button('healthBack','Back'),button('healthHome','Home')]);
      nav(root);if(profile)root.querySelector('#healthBack').onclick=e=>{e.stopImmediatePropagation();openProfile();};
      else if(fromReports)root.querySelector('#healthBack').onclick=e=>{e.stopImmediatePropagation();openReports();};
      const form=root.querySelector('#ofaHealthForm'),type=root.querySelector('#healthType'),details=root.querySelector('#healthDetails');
      const cat=root.querySelector('#healthCategory'),sub=root.querySelector('#healthSub');
      let rowCounter=0,kept=(r.attachments||[]).slice(),pending=[],busy=false;
      function syncSub(selected=''){if(!sub)return;const s=SCHEMA[type.value];sub.innerHTML=options(s&&cat.value?s.categories[cat.value]||[]:[],'Select Sub Category',selected);sub.disabled=!cat.value;}
      function addDetailRow(cfg,data={}){
        const list=details.querySelector('#healthDetailRows');
        if(list.children.length>=20){status(root,'Maximum 20 rows.','error');return;}
        const i=++rowCounter,block=document.createElement('div');block.className='ofa-health-detail-row';block.dataset.row=String(i);
        block.innerHTML='<div class="ofa-health-detail-head"><strong>'+esc(cfg.label)+'</strong><button type="button" class="ofa-health-remove" aria-label="Remove '+esc(cfg.label)+'">Remove</button></div><div class="ofa-health-grid">'+cfg.fields.map(d=>dynamicField(d,'healthRow'+i+'_'+d.key,data[d.key]||'')).join('')+'</div>';
        block.querySelector('button').onclick=()=>{block.remove();};list.appendChild(block);
      }
      function syncType(data={},category='',subCategory=''){
        const s=SCHEMA[type.value];
        if(cat){cat.innerHTML=options(s?Object.keys(s.categories):[],'Select Category',category);cat.disabled=!s;syncSub(subCategory);}
        if(!s){details.innerHTML='';return;}
        details.innerHTML='<div class="ofa-health-section"><h3>'+esc(type.value)+'</h3><div class="ofa-health-grid">'+s.fields.map(d=>dynamicField(d,'healthDetail_'+d.key,data[d.key]||'')).join('')+'</div>'+
        (s.rows?'<div id="healthDetailRows"></div>'+button('healthAddRow','+ Add '+s.rows.label):'')+'</div>';
        if(s.rows){
          const rows=data[s.rows.key];(Array.isArray(rows)&&rows.length?rows:[{}]).forEach(row=>addDetailRow(s.rows,row));
          details.querySelector('#healthAddRow').onclick=()=>addDetailRow(s.rows);
        }
      }
      if(cat)cat.onchange=()=>syncSub();
      type.onchange=()=>syncType();
      syncType(r.details||{},r.category,r.subCategory);
      function syncReminder(){
        if(profile)return;
        const yes=val(root,'healthReminder')==='true';
        ['healthRepeat','healthRemDate','healthRemTime'].forEach(id=>{const el=root.querySelector('#'+id);el.disabled=!yes;el.required=yes;});
        if(!yes){root.querySelector('#healthRepeat').value='Once';root.querySelector('#healthRemDate').value='';root.querySelector('#healthRemTime').value='';}
        else if(!val(root,'healthRemDate'))root.querySelector('#healthRemDate').value=val(root,'healthFollow')||today();
      }
      if(!profile){root.querySelector('#healthReminder').onchange=syncReminder;syncReminder();}
      function renderFiles(){
        root.querySelector('#healthFileCount').textContent =
    (kept.length + pending.length) + ' files selected';
        const list=root.querySelector('#healthAttachments');list.innerHTML='';
        kept.forEach(item=>{
          const row=document.createElement('div');row.className='ofa-health-file';
          const name=document.createElement('button');name.type='button';name.className='ofa-health-link';name.textContent=item.name;name.onclick=()=>downloadAttachment(root,r,item,ctx);
          const remove=document.createElement('button');remove.type='button';remove.className='ofa-health-remove';remove.textContent='Remove';remove.onclick=()=>{kept=kept.filter(a=>a.id!==item.id);renderFiles();};
          row.append(name,remove);list.appendChild(row);
        });
        pending.forEach((file,i)=>{
          const row=document.createElement('div');row.className='ofa-health-file';const span=document.createElement('span');span.textContent=file.name;
          const remove=document.createElement('button');remove.type='button';remove.className='ofa-health-remove';remove.textContent='Remove';remove.onclick=()=>{pending.splice(i,1);renderFiles();};
          row.append(span,remove);list.appendChild(row);
        });
      }
      root.querySelector('#healthChooseFiles').onclick=()=>{

    root.querySelector('#healthFiles').click();

};
      root.querySelector('#healthFiles').onchange=e=>{
        const files=Array.from(e.target.files||[]);e.target.value='';
        const allowed=['application/pdf','image/jpeg','image/png','image/webp'];
        if(files.some(f=>!allowed.includes(f.type)||!f.size||f.size>2*1024*1024)){status(root,'Only PDF, JPEG, PNG or WebP up to 2 MB each.','error');return;}
        const all=pending.concat(files);
        if(kept.length+all.length>5||all.reduce((n,f)=>n+f.size,0)+kept.reduce((n,f)=>n+Number(f.size||0),0)>5*1024*1024){status(root,'Maximum 5 files and 5 MB total.','error');return;}
        pending=all;renderFiles();status(root,'');
      };
      renderFiles();
bind(root,'healthReset',()=>{

    if(!busy){

        openForm(
            existing,
            members,
            fromReports,
            profile
        );

    }

});
      bind(root,'healthSave',()=>form.requestSubmit());
      form.onsubmit=async e=>{
        e.preventDefault();if(busy||!form.reportValidity())return;
        const t=type.value,s=SCHEMA[t];if(!s){status(root,'Select Record Type.','error');return;}
        const extra={};s.fields.forEach(d=>extra[d.key]=val(root,'healthDetail_'+d.key));
        if(s.rows){
          extra[s.rows.key]=Array.from(details.querySelectorAll('[data-row]')).map(row=>{
            const record={};s.rows.fields.forEach(d=>record[d.key]=val(row,'healthRow'+row.dataset.row+'_'+d.key));return record;
          });
          if(!extra[s.rows.key].length){status(root,'Add at least one '+s.rows.label+'.','error');return;}
        }
        const payload={recordId:r.recordId,version:r.version||0,memberId:val(root,'healthMember'),recordType:t,recordDate:val(root,'healthDate'),recordTime:val(root,'healthTime'),category:val(root,'healthCategory'),subCategory:val(root,'healthSub'),doctor:val(root,'healthDoctor'),facility:val(root,'healthFacility'),description:val(root,'healthDescription'),followUpDate:val(root,'healthFollow'),privacy:profile?'Sensitive':val(root,'healthPrivacy'),details:extra,reminder:{enabled:!profile&&val(root,'healthReminder')==='true',repeat:val(root,'healthRepeat'),date:val(root,'healthRemDate'),time:val(root,'healthRemTime')},retainAttachments:kept.map(x=>x.id)};
        busy=true;const controls=Array.from(root.querySelectorAll('button,input,select,textarea'));const disabled=controls.map(x=>x.disabled);controls.forEach(x=>x.disabled=true);
        status(root,'Saving health record…');
        try{
          if(profile||(r.version&&r.privacy==='Sensitive'))await ensureAccess(root);
          const files=await Promise.all(pending.map(async file=>({name:file.name,mime:file.type,data:await readFile(file)})));
          const result=await request('healthSave',{payload:JSON.stringify(payload),files:JSON.stringify(files)},ctx);
          if(!root.isConnected)return;
          if(profile){await openProfile('Profile saved successfully.');}
          else {if(fromReports)await openReports();else await openForm(null,members,false,false);const active=$('ofaHealthPage');if(active)status(active,result.alreadySaved?'Record was already saved.':'Health record saved successfully.','success');}
        }catch(err){if(root.isConnected)status(root,err.message,'error');}
        finally{busy=false;controls.forEach((x,i)=>x.disabled=disabled[i]);}
      };
    }catch(err){if(root.isConnected){root.querySelector('.ofa-health-panel').textContent='Unable to open Health form.';status(root,err.message,'error');}}
  }
  function readFile(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=()=>reject(Error('Unable to read '+file.name));reader.readAsDataURL(file);});}
  function saveBlob(blob,filename){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
  async function downloadAttachment(root,r,item,ctx=current()){
    try{
      if(r.privacy==='Sensitive')await ensureAccess(root);
      status(root,'Opening attachment…');
      const res=await request('healthAttachment',{recordId:r.recordId,attachmentId:item.id},ctx);
      if(!root.isConnected)return;
      const raw=atob(res.data),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));
      saveBlob(new Blob([bytes],{type:res.mime}),res.name);
      status(root,'Attachment ready.','success');
    }catch(err){if(root.isConnected)status(root,err.message,'error');}
  }
  async function openProfile(message=''){
    const ctx=current(),root=page('Health Profile','<div class="ofa-health-grid">'+select('healthProfileMember','Family Member',[],'','Loading members',true)+'</div>'+button('healthOpenProfile','Open Profile',true),actions([button('healthBack','Back'),button('healthHome','Home')]));
    nav(root);if(message)status(root,message,'success');
    try{
      const members=await loadMembers(root,ctx);
      root.querySelector('#healthProfileMember').innerHTML=options(members,'Select Member');
      bind(root,'healthOpenProfile',async()=>{
        const memberId=val(root,'healthProfileMember');if(!memberId){status(root,'Select Family Member.','error');return;}
        try{
          await ensureAccess(root);const res=await request('healthList',{filters:JSON.stringify({profile:true,privacy:'Sensitive',memberId})},ctx);
          if(!root.isConnected)return;
          const r=res.records[0]||blank(memberId,true);
          if(res.records.length>1)throw Error('Duplicate profiles. Contact administrator.');
          openForm(r,members,false,true);
        }catch(err){if(root.isConnected)status(root,err.message,'error');}
      });
    }catch(err){if(root.isConnected)status(root,err.message,'error');}
  }
  function periodDates(period,anchor,from,to){
    if(period==='All')return {};
    if(period==='Between'){if(!from||!to||from>to)throw Error('Select valid From Date and To Date.');return {from,to};}
    if(!anchor)throw Error('Select a report date.');
    const d=new Date(anchor+'T12:00:00');if(!Number.isFinite(d.getTime()))throw Error('Select a report date.');
    let start=new Date(d),end=new Date(d);
    if(period==='Week'){start.setDate(start.getDate()-((start.getDay()+6)%7));end=new Date(start);end.setDate(end.getDate()+6);}
    if(period==='Month'){start=new Date(d.getFullYear(),d.getMonth(),1);end=new Date(d.getFullYear(),d.getMonth()+1,0);}
    if(period==='Year'){start=new Date(d.getFullYear(),0,1);end=new Date(d.getFullYear(),11,31);}
    return {from:day(start),to:day(end)};
  }
  async function openReports(){
    access=null;
    const ctx=current(),root=page('Medical Reports','<form id="healthReportForm"><div class="ofa-health-grid">'+
      select('healthReportPrivacy','Category Type',[{memberId:'Normal',name:'Normal Reports'},{memberId:'Sensitive',name:'Sensitive Reports'},{memberId:'All',name:'All Reports'}],'Normal',null,true)+
      select('healthReportType','Report Type',['Abstract','Detailed'],'Abstract',null,true)+
      select('healthReportPeriod','Report Period',['Date','Week','Month','Year','All','Between'],'Date',null,true)+
      field('healthReportDescription','Description')+field('healthReportAnchor','Select date',today(),'date')+
      '<div class="ofa-health-field"><label>Date Range</label><div class="ofa-health-date-range" id="healthReportRange"></div></div>'+
      field('healthReportFrom','From Date','','date')+field('healthReportTo','To Date','','date')+
      select('healthReportCategory','Category',[],'','Any')+select('healthReportSub','Sub Category',[],'','Any')+
      select('healthReportMember','Family Member',[],'','Any')+select('healthReportRecordType','Record Type',TYPES,'','Any')+
      field('healthReportDoctor','Doctor Name')+field('healthReportFacility','Hospital / Clinic / Lab')+'</div></form>',actions([button('healthRunReport','Show Report',true),button('healthReportReset','Reset'),button('healthBack','Back'),button('healthHome','Home')]));
    nav(root);bind(root,'healthReportReset',openReports);
    const get=id=>root.querySelector('#'+id),form=get('healthReportForm');
    const syncCategory=()=>{const t=get('healthReportRecordType').value,all=t?Object.keys(SCHEMA[t].categories):[...new Set(TYPES.flatMap(t=>Object.keys(SCHEMA[t].categories)))];get('healthReportCategory').innerHTML=options(all,'Any');syncSub();};
    const syncSub=()=>{const cat=get('healthReportCategory').value,t=get('healthReportRecordType').value;const list=t?(SCHEMA[t].categories[cat]||[]):[...new Set(TYPES.flatMap(t=>SCHEMA[t].categories[cat]||[]))];get('healthReportSub').innerHTML=options(list,'Any');get('healthReportSub').disabled=!cat;};
    function syncPeriod(){
      const p=val(root,'healthReportPeriod');get('healthReportFrom').disabled=p!=='Between';get('healthReportTo').disabled=p!=='Between';get('healthReportAnchor').disabled=['All','Between'].includes(p);
      let range='';try{const d=periodDates(p,val(root,'healthReportAnchor'),val(root,'healthReportFrom'),val(root,'healthReportTo'));if(d.from)range=d.from+' to '+d.to;}catch(_){}
      get('healthReportRange').textContent=range||'—';
    }
    ['healthReportPeriod','healthReportAnchor','healthReportFrom','healthReportTo'].forEach(id=>get(id).onchange=syncPeriod);
    get('healthReportRecordType').onchange=syncCategory;get('healthReportCategory').onchange=syncSub;
    get('healthReportPrivacy').onchange=()=>{access=null;};
    syncCategory();syncPeriod();
    bind(root,'healthRunReport',()=>form.requestSubmit());
    try{
      const members=await loadMembers(root,ctx);get('healthReportMember').innerHTML=options(members,'Any');
      form.onsubmit=async e=>{
        e.preventDefault();const run=get('healthRunReport');run.disabled=true;
        try{
          const privacy=val(root,'healthReportPrivacy'),reportType=val(root,'healthReportType');
          const dates=periodDates(val(root,'healthReportPeriod'),val(root,'healthReportAnchor'),val(root,'healthReportFrom'),val(root,'healthReportTo'));
          const filters=Object.assign({privacy,memberId:val(root,'healthReportMember'),recordType:val(root,'healthReportRecordType'),category:val(root,'healthReportCategory'),subCategory:val(root,'healthReportSub'),doctor:val(root,'healthReportDoctor'),facility:val(root,'healthReportFacility'),description:val(root,'healthReportDescription')},dates);
          if(privacy!=='Normal')await ensureAccess(root);
          status(root,'Loading report…');const res=await request('healthList',{filters:JSON.stringify(filters)},ctx);
          if(root.isConnected)renderReport(res.records,members,reportType,ctx,privacy);
        }catch(err){if(root.isConnected)status(root,err.message,'error');}
        finally{run.disabled=false;}
      };
    }catch(err){get('healthRunReport').disabled=true;status(root,err.message,'error');}
  }
  function detailText(record){
    const s=SCHEMA[record.recordType];if(!s)return '';
    const o=record.details||{},lines=[];
    s.fields.forEach(d=>{if(o[d.key])lines.push(d.label+': '+o[d.key]);});
    if(s.rows)(o[s.rows.key]||[]).forEach((row,i)=>lines.push(s.rows.label+' '+(i+1)+': '+s.rows.fields.filter(d=>row[d.key]).map(d=>d.label+': '+row[d.key]).join('; ')));
    return lines.join('\n');
  }
  function renderReport(records,members,type,ctx,privacy){
    const names=new Map(members.map(m=>[m.memberId,m.name]));
    const headers=type==='Abstract'?['S.No','Family Member','Record Type','Total']:['S.No','Date','Time','Family Member','Record Type','Category','Sub Category','Doctor','Hospital / Clinic / Lab','Description','Details','Follow-up Date','Reminder','Privacy','Attachments'];
    let data=[];
    if(type==='Abstract'){
      const groups=new Map();records.forEach(r=>{const key=JSON.stringify([r.memberId,r.recordType]);const item=groups.get(key)||[names.get(r.memberId)||r.memberId,r.recordType,0];item[2]++;groups.set(key,item);});
      data=Array.from(groups.values()).map((r,i)=>[i+1,...r]);
    }else data=records.map((r,i)=>[i+1,r.recordDate,r.recordTime,names.get(r.memberId)||r.memberId,r.recordType,r.category,r.subCategory,r.doctor,r.facility,r.description,detailText(r),r.followUpDate,r.reminder.enabled?[r.reminder.repeat,r.reminder.date,r.reminder.time].join(' '):'No',r.privacy,r.attachments.map(a=>a.name).join('; ')]);
    const pureTable='<table><thead><tr>'+headers.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+data.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
    const table='<table><thead><tr>'+headers.map(h=>'<th>'+esc(h)+'</th>').join('')+(type==='Detailed'?'<th>Edit / Files</th>':'')+'</tr></thead><tbody>'+data.map((row,i)=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+(type==='Detailed'?'<td><button type="button" class="ofa-health-link" data-edit="'+i+'">Edit</button>'+records[i].attachments.map((a,j)=>'<button class="ofa-health-link" data-attachment="'+i+':'+j+'" type="button">'+esc(a.name)+'</button>').join('')+'</td>':'')+'</tr>').join('')+'</tbody></table>';
    const root=page(type+' Medical Reports','<div class="ofa-health-count">'+records.length+' record(s)</div><div class="ofa-health-table">'+(data.length?table:'No matching records.')+'</div>',actions([button('healthExcel','Excel CSV'),button('healthWord','Word'),button('healthPDF','Print / PDF'),button('healthReportBack','Back'),button('healthHome','Home')]));
    bind(root,'healthReportBack',openReports);bind(root,'healthHome',goHome);
    async function confirmExport(fn){try{if(privacy!=='Normal')await ensureAccess(root);if(!same(ctx,current())||!root.isConnected)return;fn();}catch(err){status(root,err.message,'error');}}
    const csvCell=v=>{let s=String(v==null?'':v);if(/^[\s]*[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
    bind(root,'healthExcel',()=>confirmExport(()=>saveBlob(new Blob(['\ufeff'+[headers,...data].map(row=>row.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'oneFaMiLe_Medical_Report.csv')));
    bind(root,'healthWord',()=>confirmExport(()=>saveBlob(new Blob(['<html><meta charset="utf-8"><h2>Medical Report</h2>'+pureTable+'</html>'],{type:'application/msword'}),'oneFaMiLe_Medical_Report.doc')));
    bind(root,'healthPDF',()=>confirmExport(()=>{
      const w=window.open('','_blank');if(!w){status(root,'Allow popup windows to print.','error');return;}
      w.opener=null;w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Medical Report</title><style>body{font:13px Arial}table{width:100%;border-collapse:collapse}td,th{border:1px solid #aaa;padding:5px;white-space:pre-wrap;overflow-wrap:anywhere}th{background:#eaf4ff}@page{size:landscape}</style></head><body><h2>Medical Report</h2>'+pureTable+'</body></html>');w.document.close();w.focus();w.print();
    }));
    root.querySelectorAll('[data-edit]').forEach(el=>el.onclick=async()=>{
      const r=records[Number(el.dataset.edit)];
      try{if(r.privacy==='Sensitive')await ensureAccess(root);if(root.isConnected)openForm(r,members,true);}
      catch(err){status(root,err.message,'error');}
    });
    root.querySelectorAll('[data-attachment]').forEach(el=>el.onclick=()=>{const [i,j]=el.dataset.attachment.split(':').map(Number);downloadAttachment(root,records[i],records[i].attachments[j],ctx);});
    // Do not leave sensitive results displayed after the temporary authorization expires.
    if(privacy!=='Normal'){
      const timer=setInterval(()=>{if(!root.isConnected){clearInterval(timer);return;}if(!accessToken()||!same(ctx,current())){clearInterval(timer);root.querySelector('.ofa-health-panel').textContent='Sensitive access expired. Reopen Medical Reports.';root.querySelectorAll('.ofa-health-actions button').forEach(b=>{if(!['healthReportBack','healthHome'].includes(b.id))b.disabled=true;});}},1000);
    }
  }
  function openAbout(){
    const root=page('About Health & Medical','<p>Record family medical visits, measurements, tests, prescriptions, hospital stays, procedures and vaccinations.</p><p>Health Profile and sensitive records require your Sensitive Pass Code to view. Normal records are also restricted to the authenticated family owner.</p><p>Use Medical Reports to search and edit. Attachments are retrieved through the authorized app, not public Drive links.</p><p>Record medicines only as prescribed. Reminders are optional record-level notifications, not a substitute for clinical care.</p>',actions([button('healthBack','Back'),button('healthHome','Home')]));nav(root);
  }
  function install(){const b=$('healthBtn');if(!b){setTimeout(install,250);return;}b.onclick=openMenu;}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
