const $ = id => document.getElementById(id);
const messages = $("messages");
const welcome = $("welcome");
const KEY = "shree_demo_messages_v1";
let history = [];
try { history = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch {}
function draw() {
  messages.innerHTML = "";
  history.forEach(m => {
    const el = document.createElement("div");
    el.className = "bubble " + (m.role === "user" ? "user" : "shree");
    el.textContent = m.text;
    messages.appendChild(el);
  });
  welcome.hidden = history.length > 0;
  messages.scrollTop = messages.scrollHeight;
}
function save() {
  if ($("memoryToggle").checked) localStorage.setItem(KEY, JSON.stringify(history));
  else localStorage.removeItem(KEY);
}
function send(text) {
  const value = text.trim();
  if (!value) return;
  history.push({role:"user",text:value});
  history.push({role:"assistant",text:"मैंने तुम्हारी बात सुनी। ❤️ अभी मैं Demo Mode में हूँ, इसलिए असली AI जवाब देने के लिए हमें एक free AI model/service सुरक्षित तरीके से जोड़ना होगा।"});
  save(); draw();
}
$("chatForm").addEventListener("submit", e => {
  e.preventDefault(); send($("messageInput").value); $("messageInput").value = "";
});
document.querySelectorAll("[data-prompt]").forEach(b => b.addEventListener("click",()=>send(b.dataset.prompt)));
$("settingsBtn").addEventListener("click",()=>$("settings").showModal());
$("closeSettings").addEventListener("click",()=>$("settings").close());
$("memoryToggle").checked = localStorage.getItem("shree_memory_off") !== "1";
$("memoryToggle").addEventListener("change",e=>{
  localStorage.setItem("shree_memory_off", e.target.checked ? "0" : "1"); save();
});
$("clearChat").addEventListener("click",()=>{
  history=[];localStorage.removeItem(KEY);draw();$("settings").close();
});
if (localStorage.getItem("shree_memory_off")==="1") $("memoryToggle").checked=false;
draw();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
