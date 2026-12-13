(function(){
qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
var tr=function(k){return (window.QR_I18N&&window.QR_I18N[k])||k};
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
$('#yr').textContent=new Date().getFullYear();
var F=function(id,l,t,p,v,o,w){return {id:id,l:l,t:t,p:p||'',v:v||'',o:o,w:w}};
var esc=function(s){return String(s||'').replace(/([\\;,:"])/g,'\\$1')};
var dt=function(s){return s?s.replace(/[-:]/g,'')+'00':''};
var T={
url:{n:'URL',i:'🔗',f:[F('u','Your URL','url','https://example.com','https://example.com')],b:function(v){return v.u}},
text:{n:'Text',i:'📝',f:[F('t','Your text','textarea')],b:function(v){return v.t}},
email:{n:'Email',i:'✉️',f:[F('to','Your email','email','name@example.com'),F('s','Subject','text'),F('m','Message','textarea')],b:function(v){return v.to?'mailto:'+v.to+'?subject='+encodeURIComponent(v.s)+'&body='+encodeURIComponent(v.m):''}},
phone:{n:'Phone',i:'📞',f:[F('p','Your phone number','tel','+919876543210')],b:function(v){return v.p?'tel:'+v.p.replace(/\s/g,''):''}},
sms:{n:'SMS',i:'💬',f:[F('p','Phone number','tel','+919876543210'),F('m','Your message','textarea')],b:function(v){return v.p?'SMSTO:'+v.p.replace(/\s/g,'')+':'+v.m:''}},
whatsapp:{n:'WhatsApp',i:'🟢',f:[F('p','WhatsApp number with country code','tel','919876543210'),F('m','Pre-filled message (optional)','textarea')],b:function(v){var d=v.p.replace(/\D/g,'');return d?'https://wa.me/'+d+(v.m?'?text='+encodeURIComponent(v.m):''):''}},
upi:{n:'UPI',i:'💳',f:[F('v','UPI ID','text','name@bank'),F('n','Payee name','text'),F('a','Amount (optional)','text','100'),F('t','Note (optional)','text')],b:function(v){return v.v?'upi://pay?pa='+v.v.trim()+(v.n?'&pn='+encodeURIComponent(v.n):'')+(v.a?'&am='+v.a:'')+'&cu=INR'+(v.t?'&tn='+encodeURIComponent(v.t):''):''}},
vcard:{n:'vCard',i:'👤',f:[F('fn','First name','text'),F('ln','Last name','text'),F('o','Organization','text'),F('pos','Position','text'),F('tw','Phone (work)','tel'),F('tm','Phone (mobile)','tel'),F('e','Email','email'),F('w','Website','url'),F('st','Street','text'),F('zip','Zipcode','text'),F('ci','City','text'),F('sa','State','text'),F('co','Country','text')],
 b:function(v){if(!v.fn&&!v.ln)return '';var L=['BEGIN:VCARD','VERSION:3.0','N:'+v.ln+';'+v.fn+';;;','FN:'+(v.fn+' '+v.ln).trim()];
  if(v.o)L.push('ORG:'+v.o);if(v.pos)L.push('TITLE:'+v.pos);if(v.tw)L.push('TEL;TYPE=WORK,VOICE:'+v.tw);if(v.tm)L.push('TEL;TYPE=CELL:'+v.tm);if(v.e)L.push('EMAIL:'+v.e);if(v.w)L.push('URL:'+v.w);
  if(v.st||v.ci||v.co)L.push('ADR;TYPE=WORK:;;'+[v.st,v.ci,v.sa,v.zip,v.co].join(';'));L.push('END:VCARD');return L.join('\n')}},
mecard:{n:'MeCard',i:'📇',f:[F('fn','First name','text'),F('ln','Last name','text'),F('p1','Phone 1','tel'),F('p2','Phone 2','tel'),F('e','Email','email'),F('w','Website','url'),F('bd','Birthday','text','YYYYMMDD'),F('ad','Address','text'),F('n','Notes','textarea')],
 b:function(v){return (v.fn||v.ln)?'MECARD:N:'+esc(v.ln)+','+esc(v.fn)+';'+(v.p1?'TEL:'+esc(v.p1)+';':'')+(v.p2?'TEL:'+esc(v.p2)+';':'')+(v.e?'EMAIL:'+esc(v.e)+';':'')+(v.w?'URL:'+esc(v.w)+';':'')+(v.bd?'BDAY:'+v.bd+';':'')+(v.ad?'ADR:'+esc(v.ad)+';':'')+(v.n?'NOTE:'+esc(v.n)+';':'')+';':''}},
maps:{n:'Location',i:'📍',f:[F('la','Latitude','text','48.8584'),F('lo','Longitude','text','2.2945')],b:function(v){return v.la&&v.lo?'geo:'+v.la.trim()+','+v.lo.trim():''}},
facebook:{n:'Facebook',i:'👍',f:[F('a','Action','select','','p',[['p','Open my Facebook page'],['s','Share a URL on Facebook']]),F('u','Facebook URL','url','https://facebook.com/yourpage','', null,['a','p']),F('x','URL to share','url','https://example.com','',null,['a','s'])],
 b:function(v){return v.a==='s'?(v.x?'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(v.x):''):v.u}},
twitter:{n:'Twitter',i:'🐦',f:[F('a','Action','select','','p',[['p','Open my profile'],['t','Compose a tweet']]),F('u','Twitter URL','url','https://twitter.com/yourname','',null,['a','p']),F('x','Your tweet','textarea','','',null,['a','t'])],
 b:function(v){return v.a==='t'?(v.x?'https://twitter.com/intent/tweet?text='+encodeURIComponent(v.x):''):v.u}},
youtube:{n:'YouTube',i:'▶️',f:[F('u','Your YouTube URL','url','https://youtube.com/watch?v=...')],b:function(v){return v.u}},
wifi:{n:'WiFi',i:'📶',f:[F('s','Wireless SSID','text'),F('p','Password','text'),F('e','Encryption','select','','WPA',[['nopass','No encryption'],['WEP','WEP'],['WPA','WPA/WPA2']])],
 b:function(v){return v.s?'WIFI:T:'+v.e+';S:'+esc(v.s)+';'+(v.e==='nopass'?'':'P:'+esc(v.p)+';')+';':''}},
event:{n:'Event',i:'📅',f:[F('t','Event title','text'),F('l','Event location','text'),F('a','Start time','datetime-local'),F('z','End time','datetime-local')],
 b:function(v){return v.t&&v.a?'BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:'+v.t+'\nLOCATION:'+v.l+'\nDTSTART:'+dt(v.a)+'\nDTEND:'+dt(v.z||v.a)+'\nEND:VEVENT\nEND:VCALENDAR':''}},
bitcoin:{n:'Bitcoin',i:'₿',f:[F('c','Cryptocurrency','select','','bitcoin',[['bitcoin','Bitcoin'],['bitcoincash','Bitcoin Cash'],['ethereum','Ethereum'],['litecoin','Litecoin'],['dash','Dash']]),F('a','Address','text'),F('m','Amount','text')],
 b:function(v){return v.a?v.c+':'+v.a+(v.m?'?amount='+v.m:''):''}}
};
var S={type:'url',body:'square',frame:'square',ball:'square',cmode:'single',logo:null,data:'',svg:''};

/* type tabs */
Object.keys(T).forEach(function(k){if((window.QR_HIDE||[]).indexOf(k)>-1)return;var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.dataset.k=k;b.innerHTML='<i>'+T[k].i+'</i>'+tr(T[k].n);b.setAttribute('aria-selected',k==='url');
 b.onclick=function(){S.type=k;$$('#types button').forEach(function(x){x.setAttribute('aria-selected',x===b)});fields();update()};$('#types').appendChild(b)});
var INFO={
url:'Turns any web address into a scannable code. Use it for your website, online menu, Google Form, app store page, Instagram profile or a PDF hosted online. Paste the full link including https://.',
text:'Stores plain text, such as a note, serial number, coupon code or short message. Scanning shows the text; it does not open a website.',
email:'Opens a new email with the address, subject and message already filled in. Handy for feedback, support and booking requests on flyers and packaging.',
phone:'Starts a phone call when scanned. Enter the number with country code, for example +91 98765 43210, so it works from any country.',
sms:'Opens the messaging app with your number and a ready-to-send message. Good for offers, polls and quick sign-ups.',
whatsapp:'Opens a WhatsApp chat with your number and an optional first message, without the person saving your contact first. Enter the number with country code. Useful for orders, support and bookings.',
upi:'Creates a UPI payment code for your UPI ID, with an optional amount and note. Customers can scan it with their UPI app. Always test with a small payment such as 1 rupee before printing.',
vcard:'Saves your contact details (name, company, phone, email, address, website) to the phone with one scan. Best for business cards, resumes and email signatures.',
mecard:'A shorter contact format used by some older scanners. If you are unsure, choose vCard, which more phones understand.',
maps:'Opens a map at the latitude and longitude you enter. In Google Maps on a computer, right-click a place and click the coordinates to copy them. Good for shops, venues and event invitations.',
facebook:'Sends people to your Facebook page, or lets them share a link on Facebook with one scan.',
twitter:'Opens your Twitter profile, or starts a ready-made tweet when scanned.',
youtube:'Opens a YouTube video, channel or playlist. Paste the full link from the Share button. Works well on packaging, posters and presentations.',
wifi:'Lets guests join your WiFi without typing the password. Enter the exact network name and password (they are case-sensitive) and pick the security type, usually WPA/WPA2.',
event:'Adds an event with title, place, start and end time. Most phones offer to save it to the calendar. Useful for invitations and posters.',
bitcoin:'Creates a payment link for a crypto address with an optional amount. Double-check the address, because crypto payments cannot be reversed.'};
var LAND={wifi:'wifi-qr-code-generator/',whatsapp:'whatsapp-qr-code-generator/',upi:'upi-qr-code-generator/',vcard:'vcard-qr-code-generator/',url:'url-to-qr-code/',youtube:'youtube-qr-code-generator/',maps:'location-qr-code-generator/',email:'email-qr-code-generator/',sms:'sms-qr-code-generator/'};
function infoHtml(){var en=(document.documentElement.lang||'').slice(0,2)==='en';var t=en&&INFO[S.type];if(!t)return '';var l=LAND[S.type];var a=(l&&location.pathname.indexOf(l)<0)?' <a href="'+(window.QR_ROOT||'')+l+'">Learn more</a>':'';return '<p class="tabinfo">'+t+a+'</p>'}
function fields(){
 $('#fields').innerHTML=infoHtml()+T[S.type].f.map(function(f){var id='f_'+f.id,h='<div data-w="'+(f.w?f.w.join(':'):'')+'"><label for="'+id+'">'+tr(f.l)+'</label>';
  if(f.t==='textarea')h+='<textarea id="'+id+'" placeholder="'+f.p+'"></textarea>';
  else if(f.t==='select')h+='<select id="'+id+'">'+f.o.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===f.v?' selected':'')+'>'+tr(o[1])+'</option>'}).join('')+'</select>';
  else h+='<input type="'+f.t+'" id="'+id+'" placeholder="'+f.p+'" value="'+f.v+'" autocomplete="off">';
  return h+'</div>'}).join('');
 $$('#fields input,#fields textarea,#fields select').forEach(function(e){e.addEventListener('input',update)});
}
function vals(){var v={};T[S.type].f.forEach(function(f){var e=$('#f_'+f.id);v[f.id]=e?e.value:''});return v}
function showIf(v){$$('#fields [data-w]').forEach(function(d){var w=d.dataset.w;d.style.display=(!w||v[w.split(':')[0]]===w.split(':')[1])?'':'none'})}

/* shapes */
function rp(x,y,w,h,r){var a=r[0],b=r[1],c=r[2],d=r[3];
 return 'M'+(x+a)+' '+y+'H'+(x+w-b)+(b?'A'+b+' '+b+' 0 0 1 '+(x+w)+' '+(y+b):'')+'V'+(y+h-c)+(c?'A'+c+' '+c+' 0 0 1 '+(x+w-c)+' '+(y+h):'')+'H'+(x+d)+(d?'A'+d+' '+d+' 0 0 1 '+x+' '+(y+h-d):'')+'V'+(y+a)+(a?'A'+a+' '+a+' 0 0 1 '+(x+a)+' '+y:'')+'Z'}
function mp(s,x,y){
 if(s==='dots')return 'M'+(x+.05)+' '+(y+.5)+'a.45 .45 0 1 0 .9 0a.45 .45 0 1 0 -.9 0Z';
 if(s==='rounded')return rp(x,y,1,1,[.35,.35,.35,.35]);
 if(s==='diamond')return 'M'+(x+.5)+' '+y+'L'+(x+1)+' '+(y+.5)+'L'+(x+.5)+' '+(y+1)+'L'+x+' '+(y+.5)+'Z';
 if(s==='small')return 'M'+(x+.1)+' '+(y+.1)+'h.8v.8h-.8Z';
 return 'M'+x+' '+y+'h1.02v1.02h-1.02Z'}
function rad(s,z){return {square:[0,0,0,0],rounded:[z*.3,z*.3,z*.3,z*.3],circle:[z/2,z/2,z/2,z/2],leaf:[z/2,0,z/2,0]}[s]}
function frame(s,x,y){return rp(x,y,7,7,rad(s,7))+rp(x+1,y+1,5,5,rad(s,5))}
function ball(s,x,y){return rp(x+2,y+2,3,3,rad(s,3))}
var BODY=[['square','Square'],['small','Small square'],['rounded','Rounded'],['dots','Dots'],['diamond','Diamond']],EYE=[['square','Square'],['rounded','Rounded'],['circle','Circle'],['leaf','Leaf']];
function picker(id,list,key,icon){var box=$(id);list.forEach(function(o){var b=document.createElement('button');b.type='button';b.title=o[1];b.setAttribute('aria-label',o[1]);b.setAttribute('aria-pressed',S[key]===o[0]);b.innerHTML=icon(o[0]);
 b.onclick=function(){S[key]=o[0];$$(id+' button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});update()};box.appendChild(b)})}
picker('#pb',BODY,'body',function(s){var d='';[[0,0],[1,0],[2,0],[0,1],[2,1],[1,2],[2,2]].forEach(function(c){d+=mp(s,c[0],c[1])});return '<svg viewBox="-.3 -.3 3.6 3.6"><path d="'+d+'" fill="#111"/></svg>'});
picker('#pf',EYE,'frame',function(s){return '<svg viewBox="-.5 -.5 8 8"><path fill-rule="evenodd" d="'+frame(s,0,0)+'" fill="#111"/></svg>'});
picker('#pe',EYE,'ball',function(s){return '<svg viewBox="1.5 1.5 4 4"><path d="'+ball(s,0,0)+'" fill="#111"/></svg>'});

/* render */
function build(){
 var v=vals();showIf(v);var data=T[S.type].b(v);if(!data)return null;
 var q;try{q=qrcode(0,S.logo?'H':'M');q.addData(data);q.make()}catch(e){return 'err'}return q}
function svg(q,px){
 var n=q.getModuleCount(),Q=4,t=n+Q*2,bg=$('#bg').value,c1=$('#c1').value,c2=$('#c2').value,grad=S.cmode==='grad',fill=grad?'url(#g)':c1;
 var ef=$('#eyeOn').checked?$('#ef').value:fill,eb=$('#eyeOn').checked?$('#eb').value:fill;
 var lw=t*$('#ls').value/100,lx=(t-lw)/2,hole=S.logo&&$('#lbg').checked;
 var d='',r,c;
 for(r=0;r<n;r++)for(c=0;c<n;c++){
  if(!q.isDark(r,c))continue;
  if((r<7&&c<7)||(r<7&&c>=n-7)||(r>=n-7&&c<7))continue;
  var x=c+Q,y=r+Q;
  if(hole&&x+.5>lx-.3&&x+.5<lx+lw+.3&&y+.5>lx-.3&&y+.5<lx+lw+.3)continue;
  d+=mp(S.body,x,y)}
 var pos=[[Q,Q],[n-7+Q,Q],[Q,n-7+Q]],fr='',bl='';
 pos.forEach(function(p){fr+=frame(S.frame,p[0],p[1]);bl+=ball(S.ball,p[0],p[1])});
 var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+t+' '+t+'" width="'+px+'" height="'+px+'">';
 if(grad)s+='<defs>'+($('#gt').value==='rad'?'<radialGradient id="g" gradientUnits="userSpaceOnUse" cx="'+t/2+'" cy="'+t/2+'" r="'+t*.7+'">':'<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="'+t+'" y2="'+t+'">')+'<stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/>'+($('#gt').value==='rad'?'</radialGradient>':'</linearGradient>')+'</defs>';
 if(!$('#tr').checked)s+='<rect width="'+t+'" height="'+t+'" fill="'+bg+'"/>';
 s+='<path d="'+d+'" fill="'+fill+'"/><path fill-rule="evenodd" d="'+fr+'" fill="'+ef+'"/><path d="'+bl+'" fill="'+eb+'"/>';
 if(S.logo){var ar=S.logo.width/S.logo.height,w=lw,h=lw;if(ar>1)h=lw/ar;else w=lw*ar;
  s+='<image href="'+S.data+'" x="'+(lx+(lw-w)/2)+'" y="'+(lx+(lw-h)/2)+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid meet"/>'}
 return s+'</svg>'}
function lum(h){var a=[1,3,5].map(function(i){var v=parseInt(h.substr(i,2),16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}
function ratio(a,b){var x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function say(t,e){var m=$('#msg');m.className=e?'err':'ok';m.textContent=t||''}
function update(){
 var q=build();S.svg='';say('');
 if(q==='err'){$('#box').innerHTML='';say(tr('Too much content for one QR code. Please shorten it.'),1);return}
 if(!q){$('#box').innerHTML='<span class="hint">'+tr('Fill in the content to see your QR code')+'</span>';return}
 S.q=q;S.svg=svg(q,300);$('#box').innerHTML=S.svg;
 if(!$('#tr').checked&&ratio($('#c1').value,$('#bg').value)<3)say(tr('Low contrast: this code may not scan. Use a darker foreground.'),1)}
function need(){if(!S.svg){say(tr('Enter your content first.'),1);return false}return true}
function save(blob,name){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);say(tr('Downloaded ')+name)}
function raster(mime,ext){if(!need())return;var px=+$('#px').value,im=new Image();
 im.onload=function(){var c=document.createElement('canvas');c.width=c.height=px;var x=c.getContext('2d');if(mime==='image/jpeg'){x.fillStyle=$('#bg').value;x.fillRect(0,0,px,px)}x.drawImage(im,0,0,px,px);c.toBlob(function(b){save(b,'qr-code.'+ext)},mime,.95)};
 im.onerror=function(){say(tr('Could not create the image. Try removing the logo.'),1)};
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(S.q,px))}
$('#dpng').onclick=function(){raster('image/png','png')};
$('#djpg').onclick=function(){raster('image/jpeg','jpg')};
$('#dsvg').onclick=function(){if(need())save(new Blob([svg(S.q,$('#px').value)],{type:'image/svg+xml'}),'qr-code.svg')};
$('#create').onclick=function(){update();if(S.svg&&window.innerWidth<900)$('#box').scrollIntoView({behavior:'smooth',block:'center'})};
$('#dprint').onclick=function(){if(!need())return;$('#printWrap').innerHTML=svg(S.q,600).replace(/id="g"/g,'id="gp"').replace(/url\(#g\)/g,'url(#gp)');window.print()};
$('#px').oninput=function(){$('#pxv').textContent=this.value};

/* controls */
$$('#cmode button').forEach(function(b){b.onclick=function(){S.cmode=b.dataset.v;$$('#cmode button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});var g=S.cmode==='grad';$('#c2').style.display=g?'':'none';$('#gtype').style.display=g?'':'none';update()}});
$('#eyeOn').onchange=function(){$('#eyeBox').style.display=this.checked?'':'none';update()};
['c1','c2','gt','ef','eb','bg','tr','ls','lbg'].forEach(function(id){$('#'+id).addEventListener('input',update)});
$('#logo').onchange=function(){var f=this.files[0];if(!f)return;if(f.size>2*1048576){say(tr('Logo is too big. Max 2 MB.'),1);this.value='';return}
 var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){S.logo=im;S.data=r.result;$('#rl').style.display='inline-block';update()};im.src=r.result};r.readAsDataURL(f)};
$('#rl').onclick=function(){S.logo=null;S.data='';$('#logo').value='';this.style.display='none';update()};
fields();update();
function go(k){var b=$('#types button[data-k="'+k+'"]');if(b)b.click()}
$$('[data-go]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();go(a.dataset.go);window.scrollTo({top:0,behavior:'smooth'})})});
if(window.QR_TYPE)go(window.QR_TYPE);
if(window.QR_PRESET){Object.keys(window.QR_PRESET).forEach(function(id){var el=$('#'+id);if(el)el.value=window.QR_PRESET[id]});update()}
if(T[location.hash.slice(1)])go(location.hash.slice(1));
$$('details.step').forEach(function(d,i){d.open=i<2});
})();
