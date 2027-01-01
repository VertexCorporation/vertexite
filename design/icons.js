// The same interior strokes become transparent cutouts in the solid style.
(()=>{
 const icons=window.vertexIcons;
 const svg=body=>'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
 const path=d=>d?'<path d="'+d+'"/>':'';
 function add(key,tr,en,group,aliases,shape,detail='',accent=''){
  const body=path(shape),lines=path(detail),extra=path(accent);
  const mask=lines?'<defs><mask id="cut"><rect width="24" height="24" fill="white" stroke="none"/>'+lines+'</mask></defs>':'';
  const on=svg(mask+'<g fill="#000" stroke-width="1"'+(lines?' mask="url(#cut)"':'')+'>'+body+'</g>'+extra);
  icons.push({key,tr,en,group,aliases,on,off:svg(body+lines+extra)});
 }
 Object.assign(icons.find(i=>i.key==='make'),{off:svg(path('M8 20H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4v1M3 15l5-5 3 3M15 9a1.25 1.25 0 1 1 0-2.5A1.25 1.25 0 0 1 15 9ZM11.5 21l.5-3.5 6-6a2.12 2.12 0 0 1 3 3l-6 6Z')),on:svg(path('M8 20H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4v1M3 15l5-5 3 3M15 9a1.25 1.25 0 1 1 0-2.5A1.25 1.25 0 0 1 15 9ZM11.5 21l.5-3.5 6-6a2.12 2.12 0 0 1 3 3l-6 6Z')).replace('stroke-width="1.7"','stroke-width="2.35"')});
 Object.assign(icons.find(i=>i.key==='video'),{off:svg(path('M11 20H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4v3M3 8h17M8 8l2-5m4 5 2-5M15 18h7m-3.5-3.5v7')),on:svg(path('M11 20H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4v3M3 8h17M8 8l2-5m4 5 2-5M15 18h7m-3.5-3.5v7')).replace('stroke-width="1.7"','stroke-width="2.35"')});
 Object.assign(icons.find(i=>i.key==='music'),{off:svg(path('M9 16V5l11-2v7M9 10l11-2M9 16a3.25 3.25 0 1 1-6.5 0A3.25 3.25 0 0 1 9 16ZM15 18h7m-3.5-3.5v7')),on:svg(path('M9 16V5l11-2v7M9 10l11-2M9 16a3.25 3.25 0 1 1-6.5 0A3.25 3.25 0 0 1 9 16ZM15 18h7m-3.5-3.5v7')).replace('stroke-width="1.7"','stroke-width="2.35"')});
 icons.find(i=>i.key==='storage').off=svg('<ellipse cx="12" cy="6" rx="9" ry="3.6"/>'+path('M3 6v12a9 3.6 0 0 0 18 0V6M3 12a9 3.6 0 0 0 18 0'));

 const panel='M7 4h10q4 0 4 4v8q0 4-4 4H7q-4 0-4-4V8q0-4 4-4Z';
 const bubble='M12 3C6 3 2.5 6.6 2.5 11.5q0 3.7 3 6L4.6 21l5.1-1.4Q21.5 21 21.5 11.5C21.5 6.6 18 3 12 3Z';
 const disc='M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 1 1 0-19Z';
 const play='M10 9 14.7 12 10 15Z';
 add('filter','Filtre','Filter',3,'süz filtrele funnel','M4 4h16q2 0 1 2l-6.8 7.5V19L10 21v-7.5L3 6Q2 4 4 4Z');
 add('memory','Hafıza','Memory',9,'bellek anılar hatırla remember memories ai','M6 3h12q2 0 2 2v10q0 2-2 2H6q-2 0-2-2V5q0-2 2-2Z','M12 6v8M8 10h8M9.2 7.2l5.6 5.6M9.2 12.8l5.6-5.6','M6 20q6 2 12 0');
 add('chat','Sohbet','Chat',7,'konuşma mesaj dialogue conversation message',bubble,'M8 11.5h.2M12 11.5h.2M15.8 11.5h.2');
 add('send','Gönder','Send',7,'yolla submit paper plane','M3 10 19.5 3Q22 2 21 5L15 20Q14 22 13 20L10 14 3 11.8Q1 11 3 10Z','M10 14l6-6');
 add('reply','Yanıtla','Reply',7,'cevap answer','M10 4 2 11l8 7v-4c5 0 8 1 11.5 6Q22 9 10 8Z');
 add('history','Geçmiş','History',2,'recent son kullanılanlar', 'M13 6a7.5 7.5 0 1 1-7.5 7.5 7.5 7.5 0 0 1 7.5-7.5Z','M13 10v3.5l3 2','M2 7V3m0 4h4M2 7Q6 1 14 2');
 add('document','Belge','Document',3,'dosya metin file pdf text','M8 2.5h6l6 6v10q0 3-3 3H8q-4 0-4-4v-11q0-4 4-4Z','M13.5 2.5V7q0 2 2 2H20M8 13h8M8 17h5');
 add('image','Görsel','Image',3,'fotoğraf resim picture photo',panel,'M3 16l5-5q1-1 2 0l4 4 3-3q1-1 2 0l2 2M15 8h.2');
 add('film','Film','Movie',3,'video medya clip media oynat',panel,play+'M6.5 4v16m11-16v16M3 9h3.5M3 15h3.5M17.5 9H21m-3.5 6H21');
 add('audio','Ses','Audio',3,'waveform dalga kayıt sound speech','M3 10h1v4H3ZM7.3 7h1v10h-1ZM11.5 3h1v18h-1ZM15.7 6h1v12h-1ZM20 10h1v4h-1Z');
 add('pause','Duraklat','Pause',4,'beklet playback',disc,'M10 8.5v7m4-7v7');
 add('record','Kaydet','Record',4,'kayıt recording ses video',disc,'M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z');
 add('drive','Disk','Drive',9,'depolama storage ssd hard disk','M3 14 5 6q.5-2 3-2h8q2.5 0 3 2l2 8v3q0 3-3 3H6q-3 0-3-3Z','M3 13h18M7 16.5h.2m3 0h.2');
 add('server','Sunucu','Server',9,'depolama database hosting','M5 3h14q2 0 2 2v3q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM5 14h14q2 0 2 2v3q0 2-2 2H5q-2 0-2-2v-3q0-2 2-2Z','M7 6.5h.2m6 0H17M7 17.5h.2m6 0H17');
 add('model','Model','Model',9,'ai yapay zeka llm cube küp','M12 2 21 7v10l-9 5-9-5V7Z','M3 7l9 5 9-5M12 12v10');
 add('layers','Katmanlar','Layers',9,'stack yığın','M12 2 22 7 12 12 2 7Z','','M2 12l10 5 10-5M2 17l10 5 10-5');
 add('agent','Ajan','Agent',9,'asistan robot bot assistant ai yapay zeka','M7 7h10q4 0 4 4v5q0 4-4 4H7q-4 0-4-4v-5q0-4 4-4Z','M9 12v3m6-3v3','M12 7V3m-1 0h2');
 add('focus','Odak','Focus',3,'hedef target','M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8Z','','M3 8V6q0-3 3-3h2m8 0h2q3 0 3 3v2m0 8v2q0 3-3 3h-2m-8 0H6q-3 0-3-3v-2');
 icons.push({"key": "tune", "tr": "Ayarlama", "en": "Adjust", "group": 5, "aliases": "filtre sliders ayarlar filter controls", "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 7H5.5M10.5 7H21.5M2.5 17H13.5M18.5 17H21.5\"/><g fill=\"#000\"><circle cx=\"8\" cy=\"7\" r=\"2.5\"/><circle cx=\"16\" cy=\"17\" r=\"2.5\"/></g></svg>", "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 7H5.5M10.5 7H21.5M2.5 17H13.5M18.5 17H21.5\"/><g fill=\"none\"><circle cx=\"8\" cy=\"7\" r=\"2.5\"/><circle cx=\"16\" cy=\"17\" r=\"2.5\"/></g></svg>"});
 add('sort','Sırala','Sort',4,'order sıralama','M3 5h11v1H3ZM3 11h8v1H3ZM3 17h5v1H3Z','','M18 5v15m-4-4 4 4 4-4');
 add('help','Yardım','Help',5,'destek soru support question',disc,'M9 9a3 3 0 1 1 4.5 2.6Q12 12.4 12 14m0 3v.2');
 add('info','Bilgi','Info',5,'about hakkında information',disc,'M12 11v6m0-10v.2');
 add('tag','Etiket','Tag',3,'label fiyat','M3 5q0-2 2-2h7l9 9q1 1 0 2l-7 7q-1 1-2 0l-9-9Z','M8 6.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 1 1 0-3Z');
 add('notes','Notlar','Notes',3,'not defteri notebook memo','M7 3h11q2 0 2 2v14q0 2-2 2H7q-2 0-2-2V5q0-2 2-2Z','M10 8h6m-6 4h4','M3 7h2m-2 5h2m-2 5h2');

 // Feedback and navigation
 add('heart','Kalp','Heart',8,'favorite favori sev beğeni','M12 21C10 19 2 14 2 8.5A5.5 5.5 0 0 1 12 5.5 5.5 5.5 0 0 1 22 8.5C22 14 14 19 12 21Z');
 add('like','Beğen','Like',7,'thumbs up olumlu faydalı','M7 10Q10 8 11 3Q11 1.5 13 2.5Q15 3.5 14 9H19Q22 9 21 13L19.5 18Q19 21 16 21H7ZM3 10H4V21H3Z');
 add('dislike','Beğenme','Dislike',7,'thumbs down olumsuz beğenmedim','M17 14Q14 16 13 21Q13 22.5 11 21.5Q9 20.5 10 15H5Q2 15 3 11L4.5 6Q5 3 8 3H17ZM21 14H20V3H21Z');
 add('more','Diğer','More',2,'options dots ellipsis seçenekler üç nokta', [5,12,19].map(x=>'M'+x+' 10.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 1 1 0-3Z').join(''));
 add('menu','Menü','Menu',2,'hamburger gezinme navigation','M3 5h18v1H3ZM3 11.5h18v1H3ZM3 18h13v1H3Z');
 add('sidebar','Yan panel','Sidebar',2,'drawer side panel kenar çubuğu',panel,'M9 4v16');
 add('grid','Izgara','Grid',2,'apps görünüm uygulamalar', [4,11,18].flatMap(y=>[4,11,18].map(x=>'M'+x+' '+y+'h2v2h-2Z')).join(''));
 add('list','Liste','List',2,'rows satır maddeler',[5,12,19].map(y=>'M3 '+y+'h1v1H3ZM9 '+y+'h12v1H9Z').join(''));
 add('logout','Çıkış','Sign out',5,'oturumu kapat exit log out','M12 3H6Q3 3 3 6V18Q3 21 6 21H12V16H10a4 4 0 0 1 0-8h2Z','','M10 12h12m-4-4 4 4-4 4');
 add('profile','Profil','Profile',8,'user account hesap kişi kullanıcı','M12 2.5a4 4 0 1 1 0 8 4 4 0 1 1 0-8ZM4 19C4 11 20 11 20 19Q20 21 18 21H6Q4 21 4 19Z');
 add('badge','Doğrulama','Verification',8,'verified onay rozet doğrulanmış','M10 3Q12 1 14 3L16 4Q20 4 20 8L21 10Q23 12 21 14L20 16Q20 20 16 20L14 21Q12 23 10 21L8 20Q4 20 4 16L3 14Q1 12 3 10L4 8Q4 4 8 4Z','M8 12l3 3 5-6');
 add('crown','Taç','Crown',8,'premium pro plus ultra abonelik','M5 17 2.5 6 8 10 12 3 16 10 21.5 6 19 17Z','','M6 20.5h12');

 // Creation and productivity
 add('scan','Tara','Scan',3,'scanner tarama belge ocr','M7 7h10v10H7Z','M7 12h10','M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3');
 add('crop','Kırp','Crop',4,'kes boyutlandır resize','M6 2h1v15h15v1H6ZM2 6h3v1H2ZM10 6h8v8h-1V7h-7ZM17 19h1v3h-1Z');
 add('brush','Fırça','Brush',3,'paint çizim boya','M9 12 18 3Q22 1 21 5L13 15ZM3 21Q5 20 5 17A3.5 3.5 0 1 1 12 18Q11 22 3 21Z');
 add('palette','Palet','Palette',3,'renk color colour paint','M12 2.5C25 2.5 24 17 16 15Q12 14 14 18Q16 22 10 21C0 19-1 3 12 2.5Z','M7 10h.4M11 6.8h.4M16 8h.4M7 15h.4');
 add('wand','Sihirli değnek','Magic wand',3,'magic yapay zeka ai düzenle','M3 18 15 6 18 9 6 21Z','M12 9l3 3','M7 3v5M4.5 5.5h5M19 14v5m-2.5-2.5h5M20 3v1');
 add('location','Konum','Location',6,'gps yer adres harita marker','M12 22Q4 15 4 10a8 8 0 1 1 16 0Q20 15 12 22Z','M12 7a3 3 0 1 1 0 6 3 3 0 1 1 0-6Z');
 add('timer','Zamanlayıcı','Timer',6,'süre kronometre stopwatch','M12 5.5a8 8 0 1 1 0 16 8 8 0 1 1 0-16Z','M12 13.5l3-3.5','M10 2h4M19 7l1.5-1.5');
 add('calculator','Hesap makinesi','Calculator',3,'matematik math','M7 2.5h10q3 0 3 3v13q0 3-3 3H7q-3 0-3-3v-13q0-3 3-3Z','M8 7h8M8 12h.2M12 12h.2M16 12h.2M8 17h.2M12 17h.2M16 17h.2');
 add('book','Kitap','Book',6,'okuma reading kaynak','M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6Z','M12 6v15');
 add('education','Eğitim','Education',6,'graduation school akademi okul mezuniyet','M2 8 12 3 22 8 12 13ZM6 13.5l6 3 6-3V18Q12 23 6 18Z','','M22 8v7');
 add('pushpin','Sabitle','Pin',1,'pin unpin thumbtack attach sabitle iğne raptiye sohbet','M12.8 3.1q1-1 2 0l6.1 6.1q1 1 0 2t-2 .1l-.6-.5-4.1 4.1q.6 2.3-.6 4.5-.5.9-1.3.1L4.5 11.7q-.8-.8.1-1.3 2.2-1.2 4.5-.6l4.1-4.1-.5-.6q-.9-1 .1-2Z','','M8.4 15.6 2.8 21.2');
 add('trophy','Kupa','Trophy',8,'winner başarı ödül award','M6 3h12v6a6 6 0 1 1-12 0Z','','M6 5H2Q2 12 7 12M18 5h4q0 7-5 7M12 15v5m-4 1h8');
 // Shared Cortex activity symbols. Preserve the existing solid terminal
 // and the general-purpose calculator and memory icons.
 icons.find(i=>i.key==='terminal').off='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill-rule="evenodd"><path d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 10l3 3-3 3m6 0h4"/></svg>';
 icons.push({
  key:'memory-update',tr:'Hafıza güncellendi',en:'Memory updated',group:9,
  aliases:'memory update notebook edit remember not defter kalem bellek',
  on:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#000" stroke="none" stroke-width="0" stroke-linecap="round" stroke-linejoin="round" fill-rule="evenodd"><path d="M6 2H5a3 3 0 0 0-3 3v13a3 3 0 0 0 3 3h1ZM7.6 2H17a2 2 0 0 1 2 2v7.1a3.9 3.9 0 0 0-3.2 1.2l-5.1 5.1q-.6.6-.8 1.6L9.5 21H7.6ZM11.6 21.6l.5-2.5q.05-.3.4-.65l5.3-5.3a2.2 2.2 0 0 1 3.1 3.1l-5.3 5.3q-.3.3-.7.36l-2.6.5q-.9.1-.7-.81Z"/></svg>',
  off:svg(path('M7 3v17M10 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12q2 0 2 2v5M12 21l.6-3 5.6-5.6a2 2 0 0 1 2.8 2.8L15.4 21l-3.4.5Z'))
 });
 icons.push({
  key:'calculation',tr:'Hesaplama',en:'Calculation',group:3,
  aliases:'hesap makinesi dört işlem math calculator arithmetic calculate',
  on:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#000" stroke="none" stroke-width="0" stroke-linecap="round" stroke-linejoin="round" fill-rule="evenodd"><path d="M6.2 2h11.6A4.2 4.2 0 0 1 22 6.2v11.6a4.2 4.2 0 0 1-4.2 4.2H6.2A4.2 4.2 0 0 1 2 17.8V6.2A4.2 4.2 0 0 1 6.2 2ZM7.5 4.7q.8 0 .8.8v1.3h1.4q.8 0 .8.8t-.8.8H8.3v1.3q0 .8-.8.8t-.8-.8V8.4H5.3q-.8 0-.8-.8t.8-.8h1.4V5.5q0-.8.8-.8ZM14.4 5.4q.56-.56 1.13 0l1.02 1.02 1.02-1.02q.56-.56 1.13 0t0 1.13l-1.02 1.02 1.02 1.02q.56.56 0 1.13t-1.13 0l-1.02-1.02-1.02 1.02q-.56.56-1.13 0t0-1.13l1.02-1.02-1.02-1.02q-.56-.56 0-1.13ZM5.3 15.9h4.4a.8.8 0 0 1 0 1.6H5.3a.8.8 0 0 1 0-1.6ZM14.5 14.4h4.4a.8.8 0 0 1 0 1.6H14.5a.8.8 0 0 1 0-1.6ZM14.5 17.5h4.4a.8.8 0 0 1 0 1.6H14.5a.8.8 0 0 1 0-1.6Z"/></svg>',
  off:svg(path('M6.2 2h11.6A4.2 4.2 0 0 1 22 6.2v11.6a4.2 4.2 0 0 1-4.2 4.2H6.2A4.2 4.2 0 0 1 2 17.8V6.2A4.2 4.2 0 0 1 6.2 2ZM5.3 7.6h4.4M7.5 5.4v4.4M15 6l3.1 3.1M18.1 6 15 9.1M5.3 16.7h4.4M14.5 15.2h4.4M14.5 18.3h4.4'))
 });
})();
