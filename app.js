const $ = id => document.getElementById(id);
const chat = $("chat"), statusLine = $("status");
function add(text, who="bot"){const p=document.createElement("p");p.className=who;p.textContent=(who==="bot"?"JARVIS: ":"VOCÊ: ")+text;chat.appendChild(p);chat.scrollTop=chat.scrollHeight;}
function speak(text){if(!("speechSynthesis" in window))return; speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="pt-BR";u.rate=1;u.pitch=.92;speechSynthesis.speak(u);}
function reply(raw){const q=raw.trim();if(!q)return;add(q,"user");const s=q.toLowerCase();let answer;
 if(/^(oi|olá|ola|bom dia|boa tarde|boa noite)/.test(s)) answer="Olá. JARVIS está online. Como posso ajudar?";
 else if(s.includes("hora")) answer="Posso consultar a hora exibida no seu celular. Confira também o relógio do Android para o horário exato.";
 else if(s.includes("quem é você")||s.includes("quem e voce")) answer="Sou JARVIS, seu protótipo de assistente pessoal. Esta versão já conversa por texto e voz, mas ainda não está conectada a um modelo de inteligência artificial.";
 else if(s.includes("comandos")) answer="Você pode dizer olá, perguntar quem sou ou pedir para eu parar a voz. A conexão com IA será adicionada na próxima etapa.";
 else answer="Recebi seu comando. Meu módulo de inteligência artificial ainda precisa ser conectado. Na próxima etapa vamos configurar um servidor seguro para isso.";
 add(answer);speak(answer);}
$("form").addEventListener("submit",e=>{e.preventDefault();reply($("message").value);$("message").value="";});
$("listen").addEventListener("click",()=>{
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){add("Seu navegador não oferece reconhecimento de voz. Tente abrir pelo Google Chrome atualizado.");return;}
 const rec=new SR();rec.lang="pt-BR";rec.interimResults=false;rec.maxAlternatives=1;
 statusLine.textContent="ESCUTANDO...";
 rec.onresult=e=>{const t=e.results[0][0].transcript;reply(t);statusLine.textContent="SISTEMA ONLINE · AGUARDANDO COMANDO";};
 rec.onerror=()=>{statusLine.textContent="NÃO FOI POSSÍVEL OUVIR · TENTE NOVAMENTE";};
 rec.onend=()=>{if(statusLine.textContent==="ESCUTANDO...")statusLine.textContent="SISTEMA ONLINE · AGUARDANDO COMANDO";};
 rec.start();
});
$("stop").addEventListener("click",()=>{if("speechSynthesis"in window)speechSynthesis.cancel();statusLine.textContent="VOZ INTERROMPIDA";});
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
