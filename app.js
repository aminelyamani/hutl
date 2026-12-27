const $=s=>document.querySelector(s);
$("#year").textContent=new Date().getFullYear();

// Connection inspector: browser-provided estimates only, not a speed test.
function inspectConnection(){
 const c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
 $("#net-status").textContent=navigator.onLine?"ONLINE":"OFFLINE";
 $("#net-type").textContent=c?.effectiveType?.toUpperCase()||"N/D";
 $("#net-rtt").textContent=Number.isFinite(c?.rtt)?c.rtt+" ms":"N/D";
 $("#net-down").textContent=Number.isFinite(c?.downlink)?c.downlink+" Mbps":"N/D";
 $("#net-note").textContent=c?"Valores estimados por el navegador; pueden no estar disponibles en todos los dispositivos.":"Este navegador no expone la API Network Information. Estado online/offline disponible.";
}
$("#refresh-network").addEventListener("click",inspectConnection);
window.addEventListener("online",inspectConnection);window.addEventListener("offline",inspectConnection);
if(navigator.connection)navigator.connection.addEventListener?.("change",inspectConnection);
inspectConnection();

// IPv4 subnet calculator.
function ipv4ToInt(value){
 const parts=value.trim().split(".");
 if(parts.length!==4||parts.some(p=>!/^\d{1,3}$/.test(p)||Number(p)>255))return null;
 return parts.reduce((n,p)=>((n*256)+Number(p))>>>0,0)>>>0;
}
function intToIPv4(n){return [n>>>24,(n>>>16)&255,(n>>>8)&255,n&255].join(".");}
function calculateSubnet(){
 const ip=ipv4ToInt($("#ip-input").value),prefix=Number($("#cidr-input").value),err=$("#subnet-error"),out=$("#subnet-result");
 err.textContent="";
 if(ip===null||$("#ip-input").value.trim().split(".").length!==4){err.textContent="Introduce una dirección IPv4 válida (por ejemplo, 192.168.1.10).";return;}
 if(!Number.isInteger(prefix)||prefix<0||prefix>32){err.textContent="El prefijo CIDR debe estar entre 0 y 32.";return;}
 const mask=prefix===0?0:(0xffffffff<<(32-prefix))>>>0;
 const network=(ip&mask)>>>0,broadcast=(network|(~mask>>>0))>>>0;
 const total=2**(32-prefix),usable=prefix>=31?total:Math.max(0,total-2);
 const vals=[intToIPv4(network),intToIPv4(broadcast),intToIPv4(mask),usable.toLocaleString("es-ES")];
 out.querySelectorAll("strong").forEach((el,i)=>el.textContent=vals[i]);
}
$("#calc-subnet").addEventListener("click",calculateSubnet);
$("#ip-input").addEventListener("keydown",e=>{if(e.key==="Enter")calculateSubnet()});
$("#cidr-input").addEventListener("keydown",e=>{if(e.key==="Enter")calculateSubnet()});
calculateSubnet();

// Cryptographically secure password generation stays in this browser.
const alphabet="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
const symbols="!#$%&()*+,-./:;=?@[]^_{|}~";
function randomIndex(max){const limit=Math.floor(0x100000000/max)*max;const a=new Uint32Array(1);do{crypto.getRandomValues(a)}while(a[0]>=limit);return a[0]%max;}
function makePassword(){
 if(!window.crypto?.getRandomValues){$("#password-output").textContent="API criptográfica no disponible";return;}
 const len=Number($("#length").value),pool=alphabet+($("#symbols").checked?symbols:"");
 let password="";for(let i=0;i<len;i++)password+=pool[randomIndex(pool.length)];
 $("#password-output").textContent=password;$("#copy-status").textContent="Generada localmente. No se envía a ningún servidor.";
}
$("#length").addEventListener("input",()=>{$("#length-value").value=$("#length").value;$("#length-value").textContent=$("#length").value});
$("#generate-password").addEventListener("click",makePassword);
$("#copy-password").addEventListener("click",async()=>{
 const value=$("#password-output").textContent;
 if(!value||value==="Pulsa generar"||value.startsWith("API "))return;
 try{await navigator.clipboard.writeText(value);$("#copy-status").textContent="Contraseña copiada al portapapeles.";}
 catch{$("#copy-status").textContent="No se pudo copiar. Selecciona el texto manualmente.";}
});
makePassword();

const menu=$("#nav"),toggle=$(".menu");
toggle.addEventListener("click",()=>{const open=menu.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰";});
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";}));
