const formatters=new Map<string,Intl.DateTimeFormat>();
function parts(ms:number,zone:string){
 let formatter=formatters.get(zone);
 if(!formatter){formatter=new Intl.DateTimeFormat('en-US',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});formatters.set(zone,formatter);}
 const values=Object.fromEntries(formatter.formatToParts(ms).filter(p=>p.type!=='literal').map(p=>[p.type,Number(p.value)]));
 return {year:values.year!,month:values.month!,day:values.day!,hour:values.hour!,minute:values.minute!,second:values.second!};
}
const pad=(n:number)=>String(n).padStart(2,'0');
export function localDate(now:string,zone:string){const p=parts(Date.parse(now),zone);return `${p.year}-${pad(p.month)}-${pad(p.day)}`;}
function offset(ms:number,zone:string){const p=parts(ms,zone);return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-Math.floor(ms/1000)*1000;}
/** Compatible DST disambiguation: earliest duplicate; shift a skipped time forward. */
export function atLocal(day:string,time:string,zone:string){
 const target=Date.parse(`${day}T${time}:00Z`);
 const offsets=[...new Set([offset(target-86400_000,zone),offset(target,zone),offset(target+86400_000,zone)])];
 const candidates=offsets.map(o=>target-o);
 const exact=candidates.filter(ms=>{const p=parts(ms,zone);return `${p.year}-${pad(p.month)}-${pad(p.day)}`===day&&`${pad(p.hour)}:${pad(p.minute)}`===time;});
 return new Date(exact.length?Math.min(...exact):Math.max(...candidates)).toISOString();
}
export function shiftDay(day:string,days:number){const date=new Date(`${day}T12:00:00Z`);date.setUTCDate(date.getUTCDate()+days);return date.toISOString().slice(0,10);}
export function quiet(now:string,zone:string,start='21:00',end='08:00'){const {hour,minute}=parts(Date.parse(now),zone);const minutes=hour*60+minute;const parse=(value:string)=>Number(value.slice(0,2))*60+Number(value.slice(3));const from=parse(start),until=parse(end);return from>until?minutes>=from||minutes<until:minutes>=from&&minutes<until;}
export function nextPeriodEnd(day:string,weekday:number){let offset=4;while((new Date(`${shiftDay(day,offset)}T12:00:00Z`).getUTCDay()+6)%7!==weekday)offset++;return shiftDay(day,offset);}

export function suggestedSlot(profile:import('./index.ts').Profile,now:string){
 const times={early_morning:'06:30',nap_time:'13:00',after_bedtime:'20:30',weekend:'10:00',varies:'14:00'};
 const start=localDate(now,profile.timezone);
 for(let days=0;days<=7;days++){
  const day=shiftDay(start,days);
  if((new Date(day+'T12:00:00Z').getUTCDay()+6)%7!==profile.window.weekday)continue;
  const slot=atLocal(day,times[profile.window.part_of_day],profile.timezone);
  if(Date.parse(slot)>Date.parse(now))return slot;
 }
 return new Date(Date.parse(now)+3600_000).toISOString();
}
