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
 add('tune','Ayarlama','Adjust',5,'filtre sliders ayarlar filter controls','M8 4a3 3 0 1 1 0 6 3 3 0 1 1 0-6ZM16 14a3 3 0 1 1 0 6 3 3 0 1 1 0-6Z','','M2 7h3m6 0h11M2 17h11m6 0h3');
 add('sort','Sırala','Sort',4,'order sıralama','M3 5h11v1H3ZM3 11h8v1H3ZM3 17h5v1H3Z','','M18 5v15m-4-4 4 4 4-4');
 add('help','Yardım','Help',5,'destek soru support question',disc,'M9 9a3 3 0 1 1 4.5 2.6Q12 12.4 12 14m0 3v.2');
 add('info','Bilgi','Info',5,'about hakkında information',disc,'M12 11v6m0-10v.2');
 add('tag','Etiket','Tag',3,'label fiyat','M3 5q0-2 2-2h7l9 9q1 1 0 2l-7 7q-1 1-2 0l-9-9Z','M8 6.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 1 1 0-3Z');
 add('notes','Notlar','Notes',3,'not defteri notebook memo','M7 3h11q2 0 2 2v14q0 2-2 2H7q-2 0-2-2V5q0-2 2-2Z','M10 8h6m-6 4h4','M3 7h2m-2 5h2m-2 5h2');
})();
