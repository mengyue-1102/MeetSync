const activities=[
{id:"hike",title:"Weekend Hiking",category:"Outdoor",emoji:"⛰️",scene:"scene-hike",cost:1800,distance:4.2,energy:2,hours:5,date:"Sat, Oct 11",time:"9:00 AM – 2:00 PM",attendees:"6 / 8",rating:"4.9",description:"A relaxed trail walk with campus friends, fresh air, and a picnic stop along the way.",location:"Green Valley Trail",organizer:"Mia Chen"},
{id:"dinner",title:"Group Dinner",category:"Food",emoji:"🍲",scene:"scene-dinner",cost:2600,distance:2.1,energy:2,hours:2,date:"Fri, Oct 10",time:"6:30 PM – 8:30 PM",attendees:"5 / 6",rating:"4.8",description:"Share a table, try a few dishes, and meet some new people over a cosy dinner.",location:"Sunshine Restaurant",organizer:"Alex Wong"},
{id:"movie",title:"Outdoor Movie Night",category:"Casual",emoji:"🎬",scene:"scene-movie",cost:500,distance:1.2,energy:1,hours:2,date:"Thu, Oct 9",time:"7:00 PM – 9:00 PM",attendees:"12 / 20",rating:"4.7",description:"Bring a blanket and enjoy a feel-good movie under the evening sky. Come as you are.",location:"Campus Green",organizer:"Jamie Lin"},
{id:"pottery",title:"Pottery Workshop",category:"Creative",emoji:"🏺",scene:"scene-pottery",cost:4200,distance:3.8,energy:2,hours:3,date:"Sun, Oct 12",time:"2:00 PM – 5:00 PM",attendees:"4 / 8",rating:"4.9",description:"Get hands-on with clay in a beginner-friendly studio session. Materials are included.",location:"Little Clay Studio",organizer:"Sophie Liu"},
{id:"concert",title:"Live Music Evening",category:"Creative",emoji:"🎸",scene:"scene-concert",cost:7800,distance:7.5,energy:3,hours:4,date:"Sat, Oct 18",time:"7:30 PM – 11:30 PM",attendees:"9 / 15",rating:"4.8",description:"Discover local bands and enjoy a lively night of music with a friendly group.",location:"Riverside Hall",organizer:"Noah Zhang"},
{id:"sports",title:"Friendly Basketball",category:"Outdoor",emoji:"🏀",scene:"scene-sports",cost:0,distance:1.5,energy:3,hours:2,date:"Wed, Oct 15",time:"4:00 PM – 6:00 PM",attendees:"8 / 10",rating:"4.6",description:"A casual pick-up game. All skill levels are welcome — just bring water and energy.",location:"University Sports Court",organizer:"Ethan Wu"}
];
let saved=new Set(JSON.parse(localStorage.getItem("meetsync-saved")||"[]"));
let joined = new Set(
  JSON.parse(localStorage.getItem("meetsync-joined") || '["dinner"]')
);
let currentFilter="All";let activityTab="joined";let selectedStatuses={};
const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
function toast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2300)}
function navigate(page){$$(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("#crumb").textContent=({home:"Home",explore:"Explore activities",participant:"My availability",activities:"My activities",messages:"Messages",profile:"Profile"})[page]||"Home";window.scrollTo({top:0,behavior:"smooth"})}
document.addEventListener("click",e=>{const nav=e.target.closest("[data-page]");if(nav){e.preventDefault();navigate(nav.dataset.page)}});
function card(a){const isSaved=saved.has(a.id);return `<article class="activity-card"><div class="activity-image ${a.scene}"><span class="illustration">${a.emoji}</span></div><div class="activity-body"><div class="activity-meta"><span class="tag">${a.category}</span><button class="save-button ${isSaved?"saved":""}" data-save="${a.id}" aria-label="${isSaved?"Unsave":"Save"} ${a.title}">${isSaved?"♥":"♡"}</button></div><h3>${a.title}</h3><div class="activity-details"><span>◷ ${a.date}</span><span>¥${a.cost.toLocaleString()}</span></div><div class="activity-bottom"><span class="attendees">◎ ${a.attendees} joined</span><button data-detail="${a.id}">View details →</button></div></div></article>`}
function renderHome(){$("#home-activities").innerHTML=activities.slice(0,3).map(card).join("")}
function renderExplore(){const budget=+$(" #budget-range".trim()).value,dist=+$("#distance-range").value,energy=+$("#social-range").value,hours=+$("#time-range").value;let list=activities.filter(a=>(currentFilter==="All"||a.category===currentFilter)&&a.cost<=budget&&a.distance<=dist&&a.hours<=hours&&(energy===2||a.energy===energy));const sort=$("#sort-select").value;if(sort==="cost")list.sort((a,b)=>a.cost-b.cost);if(sort==="distance")list.sort((a,b)=>a.distance-b.distance);$("#explore-activities").innerHTML=list.length?list.map(card).join(""):`<div class="empty-state"><strong>No activities match just yet.</strong><p>Try widening your budget, distance, or social energy filters.</p></div>`;$("#budget-value").textContent=`Up to ¥${budget.toLocaleString()}`;$("#distance-value").textContent=`Within ${dist} km`;$("#social-value").textContent=energy===2?"Any vibe":energy===1?"Low-key":"High-energy";$("#time-value").textContent=hours===6?"Any duration":`Up to ${hours} hours`;$("#saved-count").textContent=saved.size}
function renderMine(){const list=activityTab==="saved"?activities.filter(a=>saved.has(a.id)):activities.filter(a=>joined.has(a.id));$("#my-activities").innerHTML=list.length?list.map(card).join(""):`<div class="empty-state"><strong>${activityTab==="saved"?"No saved ideas yet.":"No joined activities yet."}</strong><p>Explore activities and save the ones that catch your eye.</p><button class="text-button" data-page="explore">Explore activities →</button></div>`;$("#saved-count").textContent=saved.size;$("#saved-tab-count").textContent=saved.size}
function renderAll(){renderHome();renderExplore();renderMine()}
function save(id){if(saved.has(id))saved.delete(id);else saved.add(id);localStorage.setItem("meetsync-saved",JSON.stringify([...saved]));renderAll();toast(saved.has(id)?"Added to your saved ideas":"Removed from saved ideas")}
function openDetail(id){const a=activities.find(x=>x.id===id);if(!a)return;$("#modal-content").innerHTML=`<div class="modal-content-image ${a.scene}">${a.emoji}</div><div class="modal-body"><span class="tag">${a.category}</span><h2 style="margin-top:10px">${a.title}</h2><p>${a.description}</p><div class="modal-stats"><span>◷ ${a.date} · ${a.time}</span><span>¥${a.cost.toLocaleString()}</span></div><p style="margin-top:14px">⌖ ${a.location}<br>◎ ${a.attendees} participants · Hosted by ${a.organizer}<br>★ ${a.rating} participant rating</p><div class="modal-actions"><button class="outline-button" data-save="${a.id}">${saved.has(a.id)?"♥ Saved":"♡ Save idea"}</button><button class="${joined.has(a.id) ? "leave-button" : "primary-button"}" data-join="${a.id}">
  ${joined.has(a.id) ? "Leave activity" : "Join activity →"}
</button></div></div>`;$("#modal").classList.add("open")}
document.addEventListener("click",e=>{const s=e.target.closest("[data-save]");if(s){e.stopPropagation();save(s.dataset.save);if($("#modal").classList.contains("open"))openDetail(s.dataset.save)}const d=e.target.closest("[data-detail]");if(d)openDetail(d.dataset.detail);const j=e.target.closest("[data-join]");
if(j){
  const activityId = j.dataset.join;

  if(joined.has(activityId)){
    joined.delete(activityId);
    localStorage.setItem("meetsync-joined", JSON.stringify([...joined]));
    $("#modal").classList.remove("open");
    renderAll();
    toast("You have left this activity.");
  } else {
    joined.add(activityId);
    localStorage.setItem("meetsync-joined", JSON.stringify([...joined]));
    $("#modal").classList.remove("open");
    renderAll();
    toast("You have successfully joined this activity!");
  }
}const p=e.target.closest("[data-category]");if(p){currentFilter=p.dataset.category;setFilterButtons();navigate("explore");renderExplore()}const point=e.target.closest("[data-activity]");if(point){$$(".plot-point").forEach(x=>x.classList.remove("selected"));point.classList.add("selected");openDetail(point.dataset.activity)}});
$("#modal-close").onclick=()=>$("#modal").classList.remove("open");$("#modal").addEventListener("click",e=>{if(e.target===$("#modal"))$("#modal").classList.remove("open")});
function setFilterButtons(){$$("#category-filters .filter-chip").forEach(b=>b.classList.toggle("selected",b.dataset.filter===currentFilter))}
$("#category-filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;currentFilter=b.dataset.filter;setFilterButtons();renderExplore()});
["budget-range","distance-range","social-range","time-range","sort-select"].forEach(id=>$("#"+id).addEventListener("input",renderExplore));
$("#reset-filters").onclick=()=>{$("#budget-range").value=5000;$("#distance-range").value=5;$("#social-range").value=2;$("#time-range").value=6;$("#sort-select").value="popular";currentFilter="All";setFilterButtons();renderExplore()};
$$("[data-activity-tab]").forEach(b=>b.onclick=()=>{activityTab=b.dataset.activityTab;$$("[data-activity-tab]").forEach(x=>x.classList.toggle("active",x===b));renderMine()});
const statusCycle=["unset","available","maybe","unavailable"];function updateCell(cell,status){cell.classList.remove(...statusCycle);if(status!=="unset")cell.classList.add(status);cell.textContent=({unset:"—",available:"✓",maybe:"?",unavailable:"×"})[status];selectedStatuses[cell.dataset.day+"-"+cell.dataset.slot]=status}
$$(".availability-cell").forEach(cell=>cell.onclick=()=>{const key=cell.dataset.day+"-"+cell.dataset.slot;const current=selectedStatuses[key]||"unset";updateCell(cell,statusCycle[(statusCycle.indexOf(current)+1)%statusCycle.length])});
$("#clear-week").onclick=()=>{$$(".availability-cell").forEach(c=>updateCell(c,"unset"));toast("Availability cleared")};
$("#save-availability").onclick=()=>{localStorage.setItem("meetsync-availability",JSON.stringify(selectedStatuses));toast("Your availability has been saved privately")};
const savedStatuses=JSON.parse(localStorage.getItem("meetsync-availability")||"{}");Object.entries(savedStatuses).forEach(([key,value])=>{const [day,slot]=key.split("-");const cell=$(`.availability-cell[data-day="${day}"][data-slot="${slot}"]`);if(cell)updateCell(cell,value)});
function updatePrivacy(){const o=$("#organizer-visibility").value,p=$("#participant-visibility").value;$("#organizer-preview").textContent=({status:"Status only",broad:"Broad time period",exact:"Exact time details",none:"Nothing"})[o];$("#participant-preview").textContent=({status:"Status only",broad:"Broad time period",none:"Nothing"})[p];localStorage.setItem("meetsync-privacy",JSON.stringify({o,p}))}
["organizer-visibility","participant-visibility","profile-visibility"].forEach(id=>$("#"+id).addEventListener("change",()=>{updatePrivacy();toast("Privacy preferences updated")}));
const privacy=JSON.parse(localStorage.getItem("meetsync-privacy")||"{}");if(privacy.o)$("#organizer-visibility").value=privacy.o;if(privacy.p)$("#participant-visibility").value=privacy.p;updatePrivacy();
$("#notification-setting").addEventListener("change",()=>toast("Notification preference updated"));
renderAll();
