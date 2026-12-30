/* oneFaMiLe - Health & Medical module. All access is checked on the server. */
const OFA_HEALTH_SCHEMA = {"Doctor Consultation":{"categories":{"General Medicine":["General Consultation","Follow-up","Health Checkup"],"Specialist":["Cardiology","Orthopaedics","Neurology","Dermatology","ENT","Eye","Dental","Gynaecology","Paediatrics","Other Specialist"],"Others":["Other"]},"fields":[{"key":"reason","label":"Reason for Consultation","type":"textarea","wide":true},{"key":"symptoms","label":"Symptoms","type":"textarea","wide":true},{"key":"diagnosis","label":"Diagnosis","type":"textarea","wide":true},{"key":"advice","label":"Doctor’s Advice","type":"textarea","wide":true},{"key":"suggestedTests","label":"Suggested Tests","type":"textarea","wide":true},{"key":"prescribedMedicines","label":"Prescribed Medicines","type":"textarea","wide":true}]},"Health Measurements":{"categories":{"Vitals":["Blood Pressure","Pulse","Temperature","Oxygen Saturation"],"Blood Sugar":["Fasting","Post Meal","Random"],"Body Measurements":["Weight","Height"],"Others":["Other"]},"fields":[{"key":"remarks","label":"Remarks","type":"textarea","wide":true}],"rows":{"label":"Measurement","key":"measurements","fields":[{"key":"measurement","label":"Measurement","type":"select","choices":["Systolic BP (mmHg)","Diastolic BP (mmHg)","Pulse (bpm)","Blood Sugar (mg/dL)","Weight (kg)","Height (cm)","Temperature (°F)","Temperature (°C)","SpO₂ (%)","Other"],"required":true},{"key":"value","label":"Value","type":"text","required":true},{"key":"context","label":"Measurement context","type":"select","choices":["Not specified","Fasting","Post Meal","Random","Before Medicine","After Medicine","Other"]},{"key":"unit","label":"Other unit / notes","type":"text"}]}},"Lab Tests":{"categories":{"Blood":["Blood Count","Blood Sugar","Lipid Profile","Kidney Function","Liver Function","Thyroid","Other"],"Urine":["Routine","Culture","Other"],"Others":["Other"]},"fields":[{"key":"remarks","label":"Remarks","type":"textarea","wide":true}],"rows":{"label":"Test Result","key":"testResults","fields":[{"key":"name","label":"Test Name","type":"text","required":true},{"key":"value","label":"Result Value","type":"text"},{"key":"unit","label":"Unit","type":"text"},{"key":"reference","label":"Reference Range","type":"text"},{"key":"remarks","label":"Remarks","type":"text"}]}},"Diagnostic Tests":{"categories":{"Imaging":["X-Ray","MRI","CT Scan","Ultrasound","Other"],"Cardiac":["ECG","Echo","Other"],"Others":["Other"]},"fields":[{"key":"testType","label":"Test Type","type":"select","choices":["ECG","Echo","X-Ray","Ultrasound","CT Scan","MRI","Other"]},{"key":"bodyPart","label":"Body Part","type":"text"},{"key":"findings","label":"Findings","type":"textarea","wide":true},{"key":"impression","label":"Impression","type":"textarea","wide":true},{"key":"remarks","label":"Doctor’s Remarks","type":"textarea","wide":true}]},"Prescription":{"categories":{"Prescription":["New Prescription","Repeat Prescription","Medication Change"],"Others":["Other"]},"fields":[{"key":"remarks","label":"Prescription Notes","type":"textarea","wide":true}],"rows":{"label":"Medicine","key":"medicines","fields":[{"key":"name","label":"Medicine Name","type":"text","required":true},{"key":"strength","label":"Strength","type":"text"},{"key":"dosage","label":"Dosage (as prescribed)","type":"text"},{"key":"frequency","label":"Frequency (as prescribed)","type":"text"},{"key":"food","label":"Food Instruction","type":"select","choices":["Not specified","Before Food","After Food","With Food","Other"]},{"key":"startDate","label":"Start Date","type":"date"},{"key":"endDate","label":"End Date","type":"date"},{"key":"time","label":"Reminder / medicine time (as recorded)","type":"time"},{"key":"notes","label":"Additional instructions","type":"textarea","wide":true}]}},"Hospitalisation":{"categories":{"Hospitalisation":["Inpatient","Day Care","Emergency","Other"]},"fields":[{"key":"admission","label":"Admission Date","type":"date"},{"key":"discharge","label":"Discharge Date","type":"date"},{"key":"reason","label":"Reason for Admission","type":"textarea","wide":true},{"key":"diagnosis","label":"Diagnosis","type":"textarea","wide":true},{"key":"treatment","label":"Treatment Details","type":"textarea","wide":true},{"key":"summary","label":"Discharge Summary","type":"textarea","wide":true}]},"Surgery / Procedure":{"categories":{"Surgery":["Major Surgery","Minor Surgery","Other"],"Procedure":["Diagnostic Procedure","Treatment Procedure","Other"]},"fields":[{"key":"name","label":"Surgery / Procedure Name","type":"text","required":true},{"key":"surgeon","label":"Surgeon Name","type":"text"},{"key":"reason","label":"Reason","type":"textarea","wide":true},{"key":"procedure","label":"Procedure Details","type":"textarea","wide":true},{"key":"instructions","label":"Post-operative Instructions","type":"textarea","wide":true}]},"Vaccination":{"categories":{"Vaccination":["Routine","Booster","Travel","Other"]},"fields":[{"key":"vaccine","label":"Vaccine Name","type":"text","required":true},{"key":"dose","label":"Dose Number","type":"text"},{"key":"batch","label":"Batch Number","type":"text"},{"key":"nextDose","label":"Next Dose Date","type":"date"},{"key":"remarks","label":"Remarks","type":"textarea","wide":true}]},"Others":{"categories":{"Others":["Other"]},"fields":[{"key":"title","label":"Title","type":"text","required":true},{"key":"remarks","label":"Remarks","type":"textarea","wide":true}]},"Health Profile":{"categories":{},"fields":[{"key":"bloodGroup","label":"Blood Group","type":"select","choices":["Unknown","A+","A-","B+","B-","AB+","AB-","O+","O-"]},{"key":"height","label":"Height (cm)","type":"text"},{"key":"weight","label":"Weight (kg)","type":"text"},{"key":"familyDoctor","label":"Family Doctor","type":"text"},{"key":"conditions","label":"Existing Health Conditions","type":"textarea","wide":true},{"key":"allergies","label":"Allergies","type":"textarea","wide":true},{"key":"medicines","label":"Regular Medicines (recorded)","type":"textarea","wide":true},{"key":"surgeries","label":"Previous Surgeries","type":"textarea","wide":true},{"key":"insurance","label":"Health Insurance Details","type":"textarea","wide":true}]}};
const OFA_HEALTH_HEADERS = [
  'HealthRecordID','FamilyID','OwnerUserID','MemberID','RecordType','RecordDate','RecordTime',
  'Category','SubCategory','DoctorName','Facility','Description','FollowUpDate','Privacy',
  'DetailsJSON','ReminderJSON','AttachmentsJSON','CreatedAt','UpdatedAt','RecordVersion','LastReminderKey'
];
const OFA_HEALTH_SHEET = 'Health Records';
const OFA_HEALTH_MAX_FILE = 2 * 1024 * 1024;
const OFA_HEALTH_MAX_TOTAL = 5 * 1024 * 1024;
function healthError_(message) { throw new Error(message); }
function healthText_(value, max) {
  if(value == null) return '';
  if(typeof value !== 'string') healthError_('Invalid text value.');
  const text=value.trim();
  if(text.length>max || text.startsWith('=')) healthError_('Invalid or too long input.');
  return text;
}
function healthDate_(value,required) {
  const s=healthText_(value,10);
  if(!s && !required) return '';
  if(!/^\d{4}-\d{2}-\d{2}$/.test(s) || Number(s.slice(0,4))<1900 || Number(s.slice(0,4))>2100) healthError_('Select a valid date.');
  const d=new Date(s+'T00:00:00Z');
  if(!Number.isFinite(d.getTime()) || d.toISOString().slice(0,10)!==s) healthError_('Select a valid date.');
  return s;
}
function healthTime_(value,required) {
  const s=healthText_(value,5);
  if(!s && !required) return '';
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(s)) healthError_('Select a valid time.');
  return s;
}
function healthJson_(raw, max) {
  if(typeof raw!=='string' || raw.length>max) healthError_('Invalid request size.');
  try { return JSON.parse(raw); } catch(err) { healthError_('Invalid request data.'); }
}
function healthObject_(obj) { if(!obj || typeof obj!=='object' || Array.isArray(obj)) healthError_('Invalid record.'); return obj; }
function healthSheet_(create) {
  const ss=oneFaMiLeSpreadsheet_();
  let sh=ss.getSheetByName(OFA_HEALTH_SHEET);
  if(!sh && create) {
    sh=ss.insertSheet(OFA_HEALTH_SHEET);
    sh.getRange(1,1,1,OFA_HEALTH_HEADERS.length).setValues([OFA_HEALTH_HEADERS]);
    sh.setFrozenRows(1);
  }
  if(!sh) healthError_('Health storage is not installed. Please run setupOneFaMiLeHealth.');
  const headers=sh.getRange(1,1,1,OFA_HEALTH_HEADERS.length).getDisplayValues()[0];
  if(headers.some((v,i)=>v!==OFA_HEALTH_HEADERS[i])) healthError_('Health Records headers do not match. Contact the administrator.');
  return sh;
}
function healthIsPrivate_(item) {
  if(item.getSharingAccess()!==DriveApp.Access.PRIVATE) return false;
  // Drive may include the owner in a permission listing; permit only that owner.
  const owner=item.getOwner(), ownerEmail=owner?String(owner.getEmail()||'').toLowerCase():'';
  return item.getEditors().concat(item.getViewers()).every(u=>ownerEmail&&String(u.getEmail()||'').toLowerCase()===ownerEmail);
}
function healthFolder_(create) {
  const props=PropertiesService.getScriptProperties();
  const key='OFA_HEALTH_PRIVATE_FOLDER_ID';
  const id=props.getProperty(key);
  let folder;
  if(id) folder=DriveApp.getFolderById(id);
  else if(create) {
    folder=DriveApp.createFolder('oneFaMiLe Private Health Documents');
    folder.setSharing(DriveApp.Access.PRIVATE,DriveApp.Permission.NONE);
    props.setProperty(key,folder.getId());
  } else healthError_('Health document storage is not installed.');
  if(folder.isTrashed() || !healthIsPrivate_(folder)) healthError_('Health document folder must be private and unshared.');
  return folder;
}
// Run once from Apps Script editor. It creates only the new sheet and private folder.
function setupOneFaMiLeHealth() {
  const lock=LockService.getScriptLock(); lock.waitLock(30000);
  try { healthSheet_(true); healthFolder_(true); SpreadsheetApp.flush(); Logger.log('HEALTH STORAGE READY. No existing records changed.'); }
  finally { lock.releaseLock(); }
}
function healthAuth_(e) {
  const a=activityAuthorizedFamily_(e);
  if(!a.ok) healthError_('Select a family that you own and log in again if required.');
  return {familyId:a.familyId, userId:String(a.session.userId).trim(),session:a.session,sessionToken:String(e.parameter.sessionToken||'')};
}
/* Other Members belong to the Health module only, never to the Family Tree. */
const OFA_HEALTH_MEMBERS_SHEET = 'Health Members';
const OFA_HEALTH_MEMBERS_HEADERS = [
  'HealthMemberID','FamilyID','OwnerUserID','MemberName','Gender',
  'DateOfBirth','Relationship','CreatedAt','UpdatedAt'
];
function healthOtherMembersSheet_(create) {
  const ss=oneFaMiLeSpreadsheet_();
  let sh=ss.getSheetByName(OFA_HEALTH_MEMBERS_SHEET);
  if(!sh&&create){
    sh=ss.insertSheet(OFA_HEALTH_MEMBERS_SHEET);
    sh.getRange(1,1,1,OFA_HEALTH_MEMBERS_HEADERS.length)
      .setValues([OFA_HEALTH_MEMBERS_HEADERS]);
    sh.setFrozenRows(1);
  }
  if(!sh)return null;
  const headers=sh.getRange(1,1,1,OFA_HEALTH_MEMBERS_HEADERS.length).getDisplayValues()[0];
  if(headers.some((v,i)=>v!==OFA_HEALTH_MEMBERS_HEADERS[i]))
    healthError_('Health Members headers do not match. Contact the administrator.');
  return sh;
}
// Run once in Apps Script. This will not change the member, familyTree or Health Records sheets.
function setupOneFaMiLeHealthMembers(){
  const lock=LockService.getScriptLock();lock.waitLock(30000);
  try{
    healthOtherMembersSheet_(true);
    SpreadsheetApp.flush();
    Logger.log('HEALTH MEMBERS STORAGE READY. No existing records changed.');
  }finally{lock.releaseLock();}
}
function healthOtherMemberRows_(sh){
  if(!sh||sh.getLastRow()<2)return [];
  return sh.getRange(2,1,sh.getLastRow()-1,OFA_HEALTH_MEMBERS_HEADERS.length)
    .getDisplayValues().filter(r=>String(r[0]).trim());
}
function healthOtherMembers_(a){
  const rows=healthOtherMemberRows_(healthOtherMembersSheet_(false));
  const counts=new Map();
  rows.forEach(r=>counts.set(r[0],(counts.get(r[0])||0)+1));
  return rows.filter(r=>r[1]===a.familyId&&r[2]===a.userId&&r[3].trim()&&counts.get(r[0])===1)
    .map(r=>({memberId:r[0],name:r[3],source:'Other'}))
    .sort((x,y)=>x.name.localeCompare(y.name));
}
function healthMembers_(a) {
  const sh=oneFaMiLeSheet_('member');
  if(!sh) healthError_('Member sheet not found.');
  const rows=sh.getDataRange().getDisplayValues().slice(1).filter(r=>String(r[0]).trim()===a.familyId);
  const count=new Map();
  rows.forEach(r=>{const id=String(r[2]).trim();if(id)count.set(id,(count.get(id)||0)+1);});
  const family=rows.filter(r=>String(r[3]).trim()&&count.get(String(r[2]).trim())===1)
    .map(r=>({memberId:String(r[2]).trim(),name:String(r[3]).trim(),source:'Family'}))
    .sort((x,y)=>x.name.localeCompare(y.name));
  const other=healthOtherMembers_(a);
  const ids=new Set(family.map(m=>m.memberId));
  return family.concat(other.filter(m=>!ids.has(m.memberId)));
}
function healthAddOtherMember_(e,a){
  const p=healthObject_(healthJson_(e.parameter.member,4000));
  const name=healthText_(p.name,150).replace(/\s+/g,' ');
  const gender=healthText_(p.gender,30);
  const dob=healthDate_(p.dob,false);
  const relationship=healthText_(p.relationship,100).replace(/\s+/g,' ');
  if(!name)healthError_('Please enter Member Name.');
  if(gender&&!['Male','Female','Other','Prefer not to say'].includes(gender))
    healthError_('Invalid Gender.');
  if(dob&&dob>new Date(Date.now()+330*60000).toISOString().slice(0,10))
    healthError_('Date of Birth cannot be in the future.');
  const lock=LockService.getScriptLock();lock.waitLock(30000);
  try{
    // Recheck the authorized session inside the write lock.
    const verified=healthAuth_(e);
    if(verified.userId!==a.userId||verified.familyId!==a.familyId)
      healthError_('Invalid family access.');
    const sh=healthOtherMembersSheet_(false);
    if(!sh)healthError_('Health Members storage is not installed. Please run setupOneFaMiLeHealthMembers.');
    const rows=healthOtherMemberRows_(sh);
    const normalized=x=>String(x||'').trim().replace(/\s+/g,' ').toLowerCase();
    const existing=rows.filter(r=>r[1]===a.familyId&&r[2]===a.userId&&
      normalized(r[3])===normalized(name)&&r[4]===gender&&r[5]===dob&&normalized(r[6])===normalized(relationship));
    if(existing.length>1)healthError_('Duplicate Health Members. Contact the administrator.');
    if(existing.length===1)
      return {member:{memberId:existing[0][0],name:existing[0][3],source:'Other'},alreadyExists:true};
    const known=new Set(rows.map(r=>r[0]));
    healthMembers_(a).forEach(m=>known.add(m.memberId));
    let id;
    do{id='HLM-'+Utilities.getUuid();}while(known.has(id));
    const stamp=new Date().toISOString();
    const values=[id,a.familyId,a.userId,name,gender,dob,relationship,stamp,stamp];
    const row=sh.getLastRow()+1;
    if(row>sh.getMaxRows())sh.insertRowsAfter(sh.getMaxRows(),100);
    const range=sh.getRange(row,1,1,values.length);
    range.setNumberFormat('@');
    range.setValues([values.map(v=>String(v).startsWith("'")?"'"+v:v)]);
    SpreadsheetApp.flush();
    return {member:{memberId:id,name:name,source:'Other'},alreadyExists:false};
  }finally{lock.releaseLock();}
}
function healthVersion_(a) { return PropertiesService.getScriptProperties().getProperty('SENSITIVE_VERSION_'+a.userId)||'initial'; }
function healthAccess_(e,a) {
  const token=String(e.parameter.healthAccessToken||'');
  if(!/^[a-f0-9-]{73}$/i.test(token)) healthError_('Sensitive Pass Code required.');
  const raw=CacheService.getScriptCache().get('OFA_HEALTH_ACCESS_'+token);
  if(!raw) healthError_('Sensitive access expired. Verify your Pass Code again.');
  const saved=JSON.parse(raw);
  if(saved.userId!==a.userId || saved.familyId!==a.familyId || saved.sessionToken!==a.sessionToken || saved.version!==healthVersion_(a) || saved.expires<=Date.now()) healthError_('Sensitive access expired. Verify your Pass Code again.');
}
function healthVerify_(e,a) {
  const lock=LockService.getScriptLock(); lock.waitLock(10000);
  try {
    if(!verifyMemorySensitivePassCode_(e,a.session)) healthError_('Incorrect Pass Code or temporarily locked.');
    const token=Utilities.getUuid()+'-'+Utilities.getUuid(), ttl=300;
    CacheService.getScriptCache().put('OFA_HEALTH_ACCESS_'+token,JSON.stringify({userId:a.userId,familyId:a.familyId,sessionToken:a.sessionToken,version:healthVersion_(a),expires:Date.now()+ttl*1000}),ttl);
    return {healthAccessToken:token,expiresIn:ttl};
  } finally {lock.releaseLock();}
}
function healthFields_(defs,obj) {
  healthObject_(obj);
  const result={};
  defs.forEach(d=>{
    const v=d.type==='date'?healthDate_(obj[d.key],false):d.type==='time'?healthTime_(obj[d.key],false):healthText_(obj[d.key],d.type==='textarea'?2000:250);
    if(d.required&&!v) healthError_('Please enter '+d.label+'.');
    if(d.choices&&v&&!d.choices.includes(v)) healthError_('Invalid '+d.label+'.');
    result[d.key]=v;
  });
  return result;
}
function healthValidate_(p,a) {
  healthObject_(p);
  const memberId=healthText_(p.memberId,120);
  if(!healthMembers_(a).some(m=>m.memberId===memberId)) healthError_('Select a valid Health member.');
  const type=healthText_(p.recordType,50);
  if(!Object.prototype.hasOwnProperty.call(OFA_HEALTH_SCHEMA,type)) healthError_('Select a valid Record Type.');
  const schema=OFA_HEALTH_SCHEMA[type], profile=type==='Health Profile';
  const category=healthText_(p.category,80), sub=healthText_(p.subCategory,80);
  if(category&&!Object.prototype.hasOwnProperty.call(schema.categories,category)) healthError_('Invalid Category.');
  if(sub&&(!category||!schema.categories[category].includes(sub))) healthError_('Invalid Sub Category.');
  const raw=healthObject_(p.details||{});
  const details=healthFields_(schema.fields,raw);
  if(schema.rows) {
    const list=raw[schema.rows.key]||[];
    if(!Array.isArray(list)||list.length>20) healthError_('Maximum 20 detail rows.');
    details[schema.rows.key]=list.map(o=>healthFields_(schema.rows.fields,o));
    if(!details[schema.rows.key].length) healthError_('Add at least one '+schema.rows.label+'.');
    if(type==='Prescription' && details.medicines.some(m=>m.startDate&&m.endDate&&m.endDate<m.startDate)) healthError_('Medicine End Date cannot precede Start Date.');
  }
  if(type==='Hospitalisation' && details.admission&&details.discharge&&details.discharge<details.admission) healthError_('Discharge Date cannot precede Admission Date.');
  const privacy=profile?'Sensitive':healthText_(p.privacy,12);
  if(!['Normal','Sensitive'].includes(privacy)) healthError_('Select a valid Privacy.');
  const rem=healthObject_(p.reminder||{}), enabled=!profile&&rem.enabled===true;
  const reminder={enabled:enabled,repeat:'Once',date:'',time:''};
  if(enabled) {
    reminder.repeat=healthText_(rem.repeat,10);
    if(!['Once','Daily','Weekly','Monthly','Yearly'].includes(reminder.repeat)) healthError_('Invalid Reminder Repeat.');
    reminder.date=healthDate_(rem.date,true); reminder.time=healthTime_(rem.time,true);
  }
  const record={memberId:memberId,recordType:type,recordDate:healthDate_(p.recordDate,true),recordTime:healthTime_(p.recordTime,false),category:category,subCategory:sub,doctor:healthText_(p.doctor,250),facility:healthText_(p.facility,250),description:healthText_(p.description,2000),followUpDate:healthDate_(p.followUpDate,false),privacy:privacy,details:details,reminder:reminder};
  if(JSON.stringify(details).length>42000) healthError_('Record details are too long. Split into separate records.');
  return record;
}
function healthRead_(row,index) {
  return {row:index,recordId:String(row[0]),familyId:String(row[1]),ownerUserId:String(row[2]),memberId:String(row[3]),recordType:String(row[4]),recordDate:String(row[5]),recordTime:String(row[6]),category:String(row[7]),subCategory:String(row[8]),doctor:String(row[9]),facility:String(row[10]),description:String(row[11]),followUpDate:String(row[12]),privacy:String(row[13]),details:JSON.parse(row[14]||'{}'),reminder:JSON.parse(row[15]||'{}'),attachments:JSON.parse(row[16]||'[]'),createdAt:String(row[17]),updatedAt:String(row[18]),version:Number(row[19]),lastReminderKey:String(row[20]||'')};
}
function healthRows_(a) {
  const sh=healthSheet_(false);
  if(sh.getLastRow()<2) return [];
  const rows=sh.getRange(2,1,sh.getLastRow()-1,OFA_HEALTH_HEADERS.length).getDisplayValues();
  const result=[];
  rows.forEach((row,i)=>{
    if(row[0] && (!a || row[1]===a.familyId&&row[2]===a.userId)) result.push(healthRead_(row,i+2));
  });
  return result;
}
function healthPublic_(r) {
  const copy=Object.assign({},r);
  delete copy.row;delete copy.familyId;delete copy.ownerUserId;delete copy.lastReminderKey;
  copy.attachments=r.attachments.map(a=>({id:a.id,name:a.name,mime:a.mime,size:a.size}));
  return copy;
}
function healthSniff_(mime,bytes) {
  const b=i=>bytes[i]&255, t=(start,s)=>s.split('').every((v,i)=>b(start+i)===v.charCodeAt(0));
  return (mime==='application/pdf'&&t(0,'%PDF-')) || (mime==='image/jpeg'&&b(0)===255&&b(1)===216&&b(2)===255) || (mime==='image/png'&&[137,80,78,71,13,10,26,10].every((v,i)=>b(i)===v)) || (mime==='image/webp'&&t(0,'RIFF')&&t(8,'WEBP'));
}
function healthUpload_(folder,files,created) {
  if(!Array.isArray(files)||files.length>5) healthError_('Maximum 5 attachments.');
  let total=0;
  return files.map(file=>{
    healthObject_(file);
    const name=healthText_(file.name,180).replace(/[\x00-\x1f\/\\]/g,'_')||'document';
    const mime=healthText_(file.mime,80), data=file.data;
    if(typeof data!=='string'||data.length>Math.ceil(OFA_HEALTH_MAX_FILE/3)*4+4||!(/^[A-Za-z0-9+/]+={0,2}$/.test(data))) healthError_('Invalid or oversize attachment.');
    const bytes=Utilities.base64Decode(data); total+=bytes.length;
    if(!bytes.length||bytes.length>OFA_HEALTH_MAX_FILE||total>OFA_HEALTH_MAX_TOTAL||!healthSniff_(mime,bytes)) healthError_('Only PDF, JPEG, PNG, WebP; up to 2 MB each, 5 MB total.');
    const id=Utilities.getUuid(), ext={'application/pdf':'.pdf','image/jpeg':'.jpg','image/png':'.png','image/webp':'.webp'}[mime];
    const f=folder.createFile(Utilities.newBlob(bytes,mime,'Health_'+id+ext));
    created.push(f); f.setSharing(DriveApp.Access.PRIVATE,DriveApp.Permission.NONE);
    if(!healthIsPrivate_(f)) healthError_('Unable to secure attachment.');
    return {id:id,fileId:f.getId(),name:name,mime:mime,size:bytes.length};
  });
}
function healthSave_(e,a) {
  const p=healthObject_(healthJson_(e.parameter.payload,80000)), record=healthValidate_(p,a);
  const id=healthText_(p.recordId,60);
  if(!/^HLT-[a-f0-9-]{36}$/i.test(id)) healthError_('Invalid Record ID.');
  const version=Number(p.version||0);
  if(!Number.isInteger(version)||version<0) healthError_('Invalid Record Version.');
  if(record.recordType==='Health Profile') healthAccess_(e,a);
  const newFiles=healthJson_(e.parameter.files||'[]',7600000);
  const retain=Array.isArray(p.retainAttachments)?p.retainAttachments:[];
  if(retain.length>5 || new Set(retain).size!==retain.length || !Array.isArray(newFiles) || retain.length+newFiles.length>5) healthError_('Maximum 5 attachments.');
  const lock=LockService.getScriptLock(); lock.waitLock(30000);
  const created=[]; let committed=false;
  try {
    const rows=healthRows_(a), existing=rows.filter(r=>r.recordId===id);
    if(existing.length>1) healthError_('Duplicate Health Record ID.');
    const old=existing[0];
    const allSheet=healthSheet_(false);
    if(!old&&allSheet.getLastRow()>1&&allSheet.getRange(2,1,allSheet.getLastRow()-1,1).getDisplayValues().some(x=>x[0]===id)) healthError_('Invalid Record ID. Reopen the form.');
    if(version===0&&old) {
      if(old.privacy==='Sensitive') healthAccess_(e,a);
      if(old.recordType===record.recordType&&old.memberId===record.memberId) return {recordId:old.recordId,version:old.version,alreadySaved:true};
      healthError_('Record already exists.');
    }
    if(version>0 && (!old || old.version!==version)) healthError_('Record has changed. Reopen it from Reports.');
    if(old&&old.privacy==='Sensitive') healthAccess_(e,a);
    if(old&&(old.recordType==='Health Profile')!==(record.recordType==='Health Profile')) healthError_('Profile and medical records cannot be converted.');
    if(record.recordType==='Health Profile'&&rows.some(r=>r.recordType==='Health Profile'&&r.memberId===record.memberId&&r.recordId!==id)) healthError_('Profile already exists. Reopen the member profile.');
    const kept=retain.map(x=>{const oldFile=old&&old.attachments.find(f=>f.id===x);if(!oldFile) healthError_('Invalid existing attachment.');return oldFile;});
    const items=kept.concat(newFiles.length?healthUpload_(healthFolder_(false),newFiles,created):[]);
    if(items.reduce((n,f)=>n+Number(f.size||0),0)>OFA_HEALTH_MAX_TOTAL) healthError_('Attachments must total 5 MB or less.');
    const stamp=new Date().toISOString(), reminderJSON=JSON.stringify(record.reminder);
    const last=old&&JSON.stringify(old.reminder)===reminderJSON?old.lastReminderKey:'';
    const values=[id,a.familyId,a.userId,record.memberId,record.recordType,record.recordDate,record.recordTime,record.category,record.subCategory,record.doctor,record.facility,record.description,record.followUpDate,record.privacy,JSON.stringify(record.details),reminderJSON,JSON.stringify(items),old?old.createdAt:stamp,stamp,String(version+1),last];
    const sh=healthSheet_(false), row=old?old.row:sh.getLastRow()+1;
    if(row>sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(),100);
    const range=sh.getRange(row,1,1,values.length);
    range.setNumberFormat('@');
    // Prefix literal leading apostrophes so display values round-trip accurately.
    range.setValues([values.map(v=>String(v).startsWith("'")?"'"+v:v)]);
    SpreadsheetApp.flush(); committed=true;
    return {recordId:id,version:version+1};
  } finally {
    if(!committed) created.forEach(f=>{try{f.setTrashed(true);}catch(_){}});
    lock.releaseLock();
  }
}
function healthList_(e,a) {
  const f=healthObject_(healthJson_(e.parameter.filters||'{}',10000));
  const privacy=healthText_(f.privacy||'Normal',20);
  if(!['Normal','Sensitive','All'].includes(privacy)) healthError_('Invalid Category Type.');
  if(privacy!=='Normal'||f.profile===true) healthAccess_(e,a);
  const from=healthDate_(f.from,false),to=healthDate_(f.to,false);
  if(from&&to&&from>to) healthError_('From Date cannot be later than To Date.');
  const member=healthText_(f.memberId,120),type=healthText_(f.recordType,50),category=healthText_(f.category,80),sub=healthText_(f.subCategory,80);
  const doctor=healthText_(f.doctor,250).toLowerCase(),facility=healthText_(f.facility,250).toLowerCase(),q=healthText_(f.description,2000).toLowerCase();
  const rows=healthRows_(a).filter(r=>{
    if(f.profile===true) return r.recordType==='Health Profile'&&r.memberId===member&&r.privacy==='Sensitive';
    if(r.recordType==='Health Profile') return false;
    if(privacy==='Normal'&&r.privacy!=='Normal'||privacy==='Sensitive'&&r.privacy!=='Sensitive'||!['Normal','Sensitive'].includes(r.privacy)) return false;
    return (!member||member===r.memberId)&&(!type||type===r.recordType)&&(!category||category===r.category)&&(!sub||sub===r.subCategory)&&(!from||r.recordDate>=from)&&(!to||r.recordDate<=to)&&(!doctor||r.doctor.toLowerCase().includes(doctor))&&(!facility||r.facility.toLowerCase().includes(facility))&&(!q||r.description.toLowerCase().includes(q));
  }).sort((a,b)=>b.recordDate.localeCompare(a.recordDate)||b.recordTime.localeCompare(a.recordTime));
  if(rows.length>500) healthError_('More than 500 records. Select a shorter Report Period.');
  return {records:rows.map(healthPublic_)};
}
function healthAttachment_(e,a) {
  const recordId=healthText_(e.parameter.recordId,60), attachmentId=healthText_(e.parameter.attachmentId,60);
  const rows=healthRows_(a).filter(r=>r.recordId===recordId);
  if(rows.length!==1) healthError_('Record not found.');
  const r=rows[0]; if(r.privacy!=='Normal') healthAccess_(e,a);
  const item=r.attachments.find(f=>f.id===attachmentId);
  if(!item) healthError_('Attachment not found.');
  const folder=healthFolder_(false),file=DriveApp.getFileById(item.fileId);
  if(file.isTrashed()||!healthIsPrivate_(file)) healthError_('Attachment is unavailable or is not private.');
  const parents=file.getParents(); let inside=false;while(parents.hasNext()) if(parents.next().getId()===folder.getId()) inside=true;
  if(!inside||file.getSize()>OFA_HEALTH_MAX_FILE) healthError_('Attachment is unavailable.');
  const bytes=file.getBlob().getBytes();
  if(!healthSniff_(item.mime,bytes)) healthError_('Invalid attachment.');
  return {name:item.name,mime:item.mime,data:Utilities.base64Encode(bytes)};
}
// Add ONLY the Health case labels shown in INSTALL.md to the existing doPost switch.
function oneFaMiLeHealthApi_(e) {
  try {
    const a=healthAuth_(e);
    let result;
    switch(String(e.parameter.action||'')) {
      case 'healthMembers': result={members:healthMembers_(a)};break;
      case 'healthAddMember': result=healthAddOtherMember_(e,a);break;
      case 'healthVerify': result=healthVerify_(e,a);break;
      case 'healthSave': result=healthSave_(e,a);break;
      case 'healthList': result=healthList_(e,a);break;
      case 'healthAttachment': result=healthAttachment_(e,a);break;
      default: healthError_('Invalid Health action.');
    }
    return jsonResponse(Object.assign({status:'success'},result));
  } catch(err) {
    // Do not log patient records, passcodes, attachments or request contents.
    return jsonResponse({status:'error',message:err.message&&/^(Select|Invalid|Please|Record|Profile|Duplicate|Maximum|Health|Sensitive|Incorrect|Only|Unable|Attachment|More|Medicine|Discharge|Member|Date of Birth)/.test(err.message)?err.message:'Health request failed. Please try again.'});
  }
}
function healthReminderDue_(r,date,time) {
  const m=r.reminder;
  if(!m.enabled||!m.date||!m.time||date<m.date||!['Once','Daily','Weekly','Monthly','Yearly'].includes(m.repeat)) return '';
  if(m.repeat==='Once') return (date>m.date||time>=m.time)?'ONCE:'+m.date+':'+m.time:'';
  if(time<m.time) return '';
  const target=new Date(m.date+'T00:00:00Z'), now=new Date(date+'T00:00:00Z');
  if(m.repeat==='Weekly'&&target.getUTCDay()!==now.getUTCDay()) return '';
  if(m.repeat==='Monthly'&&target.getUTCDate()!==now.getUTCDate()) return '';
  if(m.repeat==='Yearly'&&(target.getUTCDate()!==now.getUTCDate()||target.getUTCMonth()!==now.getUTCMonth())) return '';
  return date+':'+m.repeat+':'+m.time;
}
// Runnable trigger function; no patient details or document links go into email.
function sendOneFaMiLeHealthReminders() {
  const lock=LockService.getScriptLock(); if(!lock.tryLock(1000))return;
  try {
    const sh=healthSheet_(false), rows=healthRows_(), users=usersSheet().getDataRange().getDisplayValues().slice(1), families=oneFaMiLeSheet_('familyTree').getDataRange().getDisplayValues().slice(1);
    const now=new Date(), date=Utilities.formatDate(now,'Asia/Kolkata','yyyy-MM-dd'),time=Utilities.formatDate(now,'Asia/Kolkata','HH:mm');
    for(const r of rows) {
      if(r.recordType==='Health Profile')continue;
      const key=healthReminderDue_(r,date,time);
      if(!key||r.lastReminderKey===key)continue;
      const owners=families.filter(x=>x[0]===r.familyId);
      const matches=users.filter(x=>x[0]===r.ownerUserId&&x[13]==='Active');
      if(owners.length!==1||owners[0][19]!==r.ownerUserId||matches.length!==1)continue;
      const email=String(matches[0][7]||'').trim();
      if(!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email)||MailApp.getRemainingDailyQuota()<1)continue;
      // Mark first to avoid duplicate private reminders on ambiguous mail-send errors.
      sh.getRange(r.row,21).setValue(key);SpreadsheetApp.flush();
      try{MailApp.sendEmail(email,'oneFaMiLe – Health Reminder','You have a Health & Medical reminder. Please sign in to oneFaMiLe to view the record.');}
      catch(_){Logger.log('Health reminder delivery failed. Review mail quota / settings.');}
    }
  }finally{lock.releaseLock();}
}
// Run only after testing with a fictitious record. Does not alter Activity triggers.
function installOneFaMiLeHealthReminderTrigger() {
  healthSheet_(false);
  const lock=LockService.getScriptLock();lock.waitLock(30000);
  try {
    ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='sendOneFaMiLeHealthReminders').forEach(t=>ScriptApp.deleteTrigger(t));
    ScriptApp.newTrigger('sendOneFaMiLeHealthReminders').timeBased().everyMinutes(5).create();
    Logger.log('HEALTH REMINDER TRIGGER INSTALLED (approximately every 5 minutes).');
  }finally{lock.releaseLock();}
}
