(function(){const {N,prompts}=JSON.parse(document.getElementById("finance-config").textContent);
const el=id=>document.getElementById(id),fmt=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:2}),tl=n=>fmt(n)+' TL',bar=(title,x,max)=>title+'<div class="track"><i style="width:'+Math.min(100,Math.abs(x)/(max||1)*100)+'%;background:'+(x<0?'#ff9583':'#eee')+'"></i></div>',big=(t,x)=>'<small>'+t+'</small><strong>'+x+'</strong>',btn=(id,t)=>'<button class="btn secondary" id="'+id+'">'+t+'</button>';
document.querySelectorAll('.quiz button').forEach(b=>b.onclick=()=>{let o=b.parentElement.querySelector('output');o.textContent=(+b.dataset.ok?'Doğru. ':'Tekrar düşünün. ')+o.dataset.why})
function graph(series,xlabel){
 let high=Math.max(1,...series.flatMap(s=>s[1])),lo=Math.min(0,...series.flatMap(s=>s[1])),y=v=>170-155*(v-lo)/(high-lo)
 return '<svg viewBox="0 0 400 190" role="img" aria-label="'+series.map(s=>s[0]).join(', ')+'">'+[0,1,2,3,4].map(i=>'<path stroke="#393939" d="M5 '+(15+i*38.75)+'H395"/>').join('')+series.map(([s,d,c],i)=>'<polyline fill="none" stroke="'+c+'" stroke-width="3" stroke-dasharray="'+['none','8 4','3 4'][i]+'" points="'+d.map((v,j)=>(5+390*j/(d.length-1))+','+y(v)).join(' ')+'"/>').join('')+'</svg><small>0 → '+xlabel+' · Üst sınır '+tl(high)+'</small>'+series.map(([s,d,c])=>'<p style="color:'+c+'">'+s+' · '+tl(d.at(-1))+'</p>').join('')
}
let memory={},disk=true
try{memory=JSON.parse(localStorage.getItem('compassFinanceV1')||'{}')}catch{disk=false}
function save(){try{localStorage.setItem('compassFinanceV1',JSON.stringify(memory))}catch{disk=false}}
function lab(i,fields,fn){
 let container=el('in'+i),out=el('out'+i)
 container.innerHTML=fields.map(([label,v,max,min=0,step=1],j)=>'<label>'+label+' <span id="v'+i+j+'"></span><input type="'+(max?'range':'number')+'" min="'+min+'" max="'+(max||1000000000)+'" step="'+step+'" value="'+v+'"></label>').join('')
 let inputs=[...container.querySelectorAll('input')]
 function run(){let args=inputs.map((a,j)=>{let x=Math.min(+a.max,Math.max(+a.min,+a.value||0));if(a.type==='range')el('v'+i+j).textContent='· '+fmt(x);return x})
 out.innerHTML=inputs.some(a=>!a.value||!a.validity.valid)?'Kontrol edin. Her alana izin verilen aralıkta bir sayı girin.':fn(...args)}
 container.oninput=run;run();return run
}
let model=memory.model||[120,70,5000,130,10000,80],summary=''
if(N===1){
 lab(1,[['Başlangıç (TL)',1000,10000,100,100],['Yıllık getiri (%)',20,100],['Yıllık enflasyon (%)',25,100],['Yıl',5,12,1]],(p,r,e,n)=>{
 let years=Array.from({length:n+1},(_,i)=>i),b=years.map(i=>p*(1+r/100)**i),real=b.map((x,i)=>x/(1+e/100)**i)
 return big('Başlangıç fiyatlarıyla alım gücü',tl(real[n]))+graph([['Bileşik',b,'white'],['Basit',years.map(i=>p*(1+r*i/100)),'#92bdff'],['Reel bileşik',real,'#88dfbf']],n+' yıl')+'<small>Yılda bir bileşikleşme · Sabit oranlar · Ek ödeme yok</small>'})
 // November year-on-year percentages: CPI, real gross deposits, USD, gold, BIST 100, bulletin.
 const history=[
  [21.31,-7.72,10.35,8.06,9.77,37377],
  [84.39,-38.11,-5.59,-10.42,46.71,45580],
  [61.98,-29.19,-4.99,10.19,6.40,49509],
  [47.09,-8.59,-18.30,12.11,-19.72,53736],
  [31.07,7.66,-6.36,43.44,-10.71,54173],
  [30.08,2.14,-8.43,-15.74,-19.70,58226]
 ]
 const names=['Nakit','Mevduat (brüt)','ABD doları','Külçe altın','BIST 100']
 const options=(min,max)=>Array.from({length:max-min+1},(_,i)=>'<option value="'+(i+min)+'">Kasım '+(i+min)+'</option>').join('')
 el('rates').innerHTML='<thead><tr>'+['Kasım','TÜFE',...names.slice(1)].map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+history.map((row,i)=>'<tr><th scope="row"><a style="text-decoration:underline" target="_blank" rel="noopener" href="https://veriportali.tuik.gov.tr/tr/press/'+row[5]+'">'+(2021+i)+' ↗</a></th>'+row.slice(0,5).map(v=>'<td>%'+fmt(v)+'</td>').join('')+'</tr>').join('')+'</tbody>'
 el('in2').innerHTML='<h3>Tarihsel karşılaştırma</h3><label>Başlangıç tutarı (TL)<input type="number" id="amount" min="0.01" max="100000000" step="0.01" value="1000"></label><label>Başlangıç<select id="fromYear">'+options(2020,2025)+'</select></label><label>Bitiş<select id="toYear">'+options(2021,2026)+'</select></label>'+btn('restore','İlk döneme dön')+'<p id="basket"></p><small>TÜİK ve TCMB · Kasım 2020 – Kasım 2026</small>'
 let result=''
 function compare(){
  const start=+el('fromYear').value,end=+el('toYear').value,p=el('amount').valueAsNumber
  if(!el('amount').checkValidity()||!Number.isFinite(p)){result='';el('basket').textContent='';el('out2').textContent='0,01 ile 100.000.000 TL arasında bir tutar girin.';return}
  const factors=history.slice(start-2020,end-2020).reduce((acc,row)=>acc.map((x,i)=>x*(1+row[i]/100)),[1,1,1,1,1])
  const inflation=factors[0]
  factors[0]=1/inflation
  const largest=Math.max(1,...factors)
  el('basket').innerHTML=big('Aynı sepetin Kasım '+end+' maliyeti',tl(p*inflation))+'<small>Dönemin toplam enflasyonu %'+fmt(100*(inflation-1))+'</small>'
  const period='Kasım '+start+' → Kasım '+end
  result=period+' · '+tl(p)+'\nNominal / Reel ('+start+' fiyatlarıyla) / Reel değişim'
  el('out2').innerHTML='<h3>'+period+'</h3><p>Nominal → '+start+' fiyatlarıyla reel</p>'+factors.map((x,i)=>{
   const line=names[i]+' · '+tl(i?p*x*inflation:p)+' → '+tl(p*x)+' ('+(x>=1?'+':'−')+'%'+fmt(Math.abs(x-1)*100)+')'
   result+='\n'+line
   return bar(line,x,largest)
  }).join('')+'<small>Çubuklar alım gücünü, yüzdeler başlangıca göre reel değişimi gösterir.</small>'
 }
 function resetHistory(){el('amount').value=1000;el('fromYear').value=2020;el('toYear').innerHTML=options(2021,2026);el('toYear').value=2026;compare()}
 el('fromYear').onchange=()=>{let end=+el('toYear').value,min=+el('fromYear').value+1;el('toYear').innerHTML=options(min,2026);el('toYear').value=Math.max(min,end);compare()}
 el('toYear').onchange=el('amount').oninput=compare
 el('restore').onclick=resetHistory
 window.metrics=()=>result
 resetHistory()

}
if(N===2){
 lab(3,[['Birinci varlığın payı (%)',50,100],['Birinci varlık getirisi (%)',-30,100,-100],['İkinci varlık getirisi (%)',10,100,-100]],(p,a,b)=>big('10.000 TL’nin dönem sonu değeri',tl(10000+p*a+(100-p)*b))+bar('Birinci varlık · %'+p,p,100)+bar('İkinci varlık · %'+(100-p),100-p,100)+'Toplam getiri %'+fmt((p*a+(100-p)*b)/100)+'<p>İki getiriyi de eksiye çekin. Çeşitlendirme kaybı her koşulda engeller mi?</p>')
 let rounds=[[5000,3500,'Bir grup haftalık %20 garanti veriyor.','Garantiye güven','Yetkiyi bağımsız doğrula',1,1250,5,'Telefon onarımı','Garantili yüksek getiri vaadi bir uyarıdır.'],[5200,3900,'Bir arkadaşın komisyonla hesabını kullanmak istiyor.','Reddet','Bir kez izin ver',0,800,-18,'Ulaşım zammı','Hesap kontrolünü başkasına vermeyin.'],[5500,4000,'Üç üye getirirsen ilk ödemen iki kat olacak.','Katıl','Gelirin kaynağını sorgula',1,2400,7,'Bilgisayar tamiri','Yeni üyelerin parasıyla ödeme sürdürülemez.'],[6000,4200,'Mesajla yasa dışı bahis bonusu geldi.','Engelle ve bildir','Linke gir',0,1100,12,'Ders malzemesi','Bağlantıyı açmadan teklifi reddedin.']]
 let i,cash,fund,log,score
 function reset(){i=score=fund=0;cash=2000;log='';turn()}
 function turn(){let a=el('in4'),o=el('out4'),r=rounds[i]
 o.innerHTML=big('Net varlık',tl(cash+fund))+'<p>Likidite bakiyesi '+tl(cash)+' · Yatırım '+tl(fund)+'</p>'+log
 if(!r){a.innerHTML=big('Yıl sonu · Güvenli seçim',score+' / 4')+btn('again','Yeniden oyna');el('again').onclick=reset;return}
 let [income,cost,t,x,y,ok,shock,ret,event,why]=r
 a.innerHTML='<h3>'+ (i+1)+'. çeyrek</h3><p>Aylık gelir '+tl(income)+' · İhtiyaç '+tl(cost)+'</p><label>Aylık istekler (TL)<input id="spend" type="number" min="0" max="10000" value="600"></label><label>Yatırıma ayrılacak pay (%)<input id="pct" type="number" min="0" max="100" value="40"></label><p id="plan"></p><label>'+t+'<select id="choice"><option value="">Karar verin</option><option value="0">'+x+'</option><option value="1">'+y+'</option></select></label>'+btn('lock','Kararı kilitle')+'<p id="warn"></p><small>Yatırım yıl boyunca kilitli. Eksi nakit, karşılanmamış ödeme açığıdır. Güvenlik puanı bütçeden ayrı tutulur.</small>'
 function surplus(){return 3*(income-cost-Number(el('spend').value))}
 a.oninput=()=>el('plan').textContent='Üç aylık fark '+tl(surplus())+' · Yatırım '+tl(Math.max(0,surplus())*el('pct').value/100);a.oninput()
 el('lock').onclick=()=>{if([...a.querySelectorAll('input,select')].some(v=>!v.value||!v.checkValidity())){el('warn').textContent='Tutarı, 0–100 arası payı ve kararınızı kontrol edin.';return}
 let good=+el('choice').value===ok,s=surplus(),v=Math.max(0,s)*el('pct').value/100
 score+=+good;fund=(fund+v)*(1+ret/100);cash+=s-v-shock;i++
 log='<div class="note">'+i+'. çeyrek · '+event+' −'+tl(shock)+' · Getiri %'+ret+'<p>'+(good?'Güvenli seçim. ':'Riskli seçim. ')+why+'</p>'+bar('Nakit '+tl(cash),cash,Math.abs(cash)+fund)+bar('Yatırım '+tl(fund),fund,Math.abs(cash)+fund)+'</div>'+log;turn()}
 }reset()
}
if(N===3){
 let updateCash
 lab(5,['Birim satış fiyatı (TL)','Birim değişken gider (TL)','Aylık sabit gider (TL)','Aylık satış adedi'].map((t,i)=>[t,model[i],0,0,i===3?1:0.01]),(p,c,f,q)=>{
 model.splice(0,4,p,c,f,q);memory.model=model;save();updateCash?.()
 let d=Math.round(p*100)-Math.round(c*100),fixed=Math.round(f*100),profit=(q*d-fixed)/100,b=d>0?fixed/d:0,last=Math.ceil(Math.max(10,q,b*1.2))
 return big('Aylık faaliyet sonucu',tl(profit))+'<p>Birim katkı '+tl(d/100)+' · Tam birim maliyet '+(q?tl(c+f/q):'—')+' · Kâr marjı '+(p*q?'%'+fmt(profit/(p*q)*100):'—')+'</p>'+graph([['Gelir',[0,p*last],'white'],['Toplam gider',[f,f+c*last],'#92bdff']],fmt(last)+' adet')+'<small>Grafik sağ uçtaki satış hacmini gösterir. Seçilen hacim '+fmt(q)+' adet · Gelir '+tl(p*q)+' · Gider '+tl(f+c*q)+'</small><p>'+(d>0?'Başabaş ≈ '+fmt(b)+' adet · İlk kârlı satış '+fmt(Math.floor(fixed/d)+1)+'. adet':(!fixed&&!d?'Her satış hacminde sonuç sıfır.':'Pozitif kâr mümkün değil. Birim katkıyı artırın.'))+'</p>'})
 updateCash=lab(6,[['Başlangıç nakdi (TL)',model[4]],['Bu ay tahsil edilen (%)',model[5],100]],(cash,r)=>{
 model.splice(4,2,cash,r);memory.model=model;save()
 let [p,c,f,q]=model,inc=p*q*r/100,cost=f+c*q,m=Math.max(inc,cost)
 return big('Ay sonu kasası',tl(cash+inc-cost))+bar('Tahsilat '+tl(inc),inc,m)+bar('Ödeme '+tl(cost),cost,m)+'<p>Alacak '+tl(p*q-inc)+' · Kâr '+tl(p*q-cost)+'</p>'+(cash+inc<cost?'Ödeme açığı var. Peşinatı yükseltmeyi deneyin.':'Bu ayın ödemeleri karşılanıyor.')})
}
if(N===4){
 let [p,c,f,q,cash,r]=model,update,inv=0,ownership='',economics=''
 lab(7,[['Yatırım öncesi değer (TL)',800000,0,1],['Yeni yatırım (TL)',200000]],(v,a)=>{
 inv=a;let x=100*a/(v+a);ownership='Yatırım '+tl(a)+' · Yatırımcı %'+fmt(x);update?.()
 return big('Yatırım sonrası değer',tl(v+a))+bar('Yeni yatırımcı %'+fmt(x),x,100)+bar('Mevcut ortaklar %'+fmt(100-x),100-x,100)+'İki eşit kurucunun her biri %'+fmt((100-x)/2)})
 update=lab(8,[['Mevcut kasa (TL)',cash],['Aylık tahsilat (TL)',+(p*q*r/100).toFixed(2),0,0,.01],['Aylık ödeme (TL)',+(f+c*q).toFixed(2),0,0,.01],['Tahsilat düşüşü (%)',0,100],['Hedef süre (ay)',12,36,1]],(k,a,b,s,h)=>{
 let burn=b-a*(1-s/100),life=x=>burn>0?fmt(x/burn)+' ay':'Nakit azalmıyor',gap=Math.max(0,h*burn-k)
 summary='Kasa '+tl(k)+' · Net tüketim '+tl(burn)+' / ay · Süre '+life(k)+' · '+h+' aylık açık '+tl(gap)
 return '<p>'+(memory.model?'Finans 03’ten aktarıldı':'Örnek girişim')+' · '+fmt(q)+' × '+tl(p)+' · Birim gider '+tl(c)+' · Sabit '+tl(f)+'</p>'+big('Mevcut nakit ömrü',life(k))+bar('Tahsilat '+tl(a*(1-s/100)),a*(1-s/100),Math.max(a,b))+bar('Ödeme '+tl(b),b,Math.max(a,b))+'Net tüketim '+tl(burn)+' / ay<p>Hedef için gereken ek kaynak '+tl(gap)+'</p><p>Yatırım kapanırsa '+life(k+inv)+' · Kalan açık '+tl(Math.max(0,gap-inv))+'</p>'})
 lab(9,[['Edinim gideri (TL)',6000],['Yeni müşteri',40],['Aylık birim katkı (TL)',Math.max(0,Math.round(p-c))],['Ortalama ömür (ay)',8,60,1]],(a,b,c,d)=>{
 let v=c*d,x=b?a/b:0;economics='CAC '+(b?tl(x):'tanımsız')+' · LTV '+tl(v)
 return big('LTV / CAC',x?fmt(v/x)+' ×':'Tanımsız')+bar('CAC '+(b?tl(x):'—'),x,Math.max(v,x))+bar('LTV '+tl(v),v,Math.max(v,x))+'Katkıyla geri ödeme süresi '+(b&&c?fmt(x/c)+' ay':'hesaplanamıyor')})
 el('pitch').textContent='Panel özeti için beş yanıtınızı aşağıda tamamlayın.'
 window.metrics=()=>[ownership,summary,economics].join('\n')
}
let team=el('team'),key='notes'+N,notes=memory[key]||[]
team.innerHTML='<h3>Takım çalışma kâğıdı</h3>'+prompts.map((p,i)=>'<label>'+(i+1)+'. '+p+'<textarea></textarea></label>').join('')+btn('download','Notları indir')+(N===4?btn('show','Panel sunumu oluştur'):'')+'<p id="status"></p><div id="paper" style="white-space:pre-wrap"></div>'
function status(){el('status').textContent=disk?'Bu tarayıcıda otomatik kaydedilir.':'Yerel kayıt kapalı. Notları indirin.'}
save();status()
team.querySelectorAll('textarea').forEach((t,i)=>{t.value=notes[i]||'';t.oninput=()=>{notes[i]=t.value;memory[key]=notes;save();status();el('paper').textContent=''}})
function report(){return ['Vertex Compass · Finans 0'+N,N===4?memory.notes3?.[0]||'Girişim':'',N===3?'Fiyat, değişken gider, sabit gider, adet, kasa, tahsilat (%) · '+model.map(fmt).join(' / '):'',window.metrics?.()||'',...prompts.map((p,i)=>p+'\n'+(notes[i]||'—'))].filter(Boolean).join('\n\n')}
if(N===4){el('show').onclick=()=>{el('paper').textContent=report();el('paper').scrollIntoView({block:'center'})};document.addEventListener('input',()=>el('paper').textContent='')}
el('download').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([report()],{type:'text/plain;charset=utf-8'}));a.download='Compass-Finans-0'+N+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
})();