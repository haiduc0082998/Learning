/* ================= NÓI NHANH (Connected speech) =================
 [câu đầy đủ, cách nói nhanh (viết theo âm), IPA chậm, IPA nhanh, nghĩa, giải thích, câu cho giọng đọc nhanh (null = đọc câu đầy đủ với tốc độ nhanh)]
*/
var FAST = [
 { id:"reduce", title:"Rút gọn", en:"Reductions", icon:"✂️",
   intro:"Hai, ba từ hay đi cùng nhau bị nói gộp thành một: going to → gonna, want to → wanna, got to → gotta. Rất phổ biến khi nói và nhắn tin thân mật, nhưng không dùng trong bài viết trang trọng.",
   items:[
  ["I've got to go.","I gotta go.","/aɪv ˈɡɒt tə ˈɡəʊ/","/aɪ ˈɡɒtə ˈɡəʊ/","Mình phải đi rồi.","got to → gotta; “I've” gần như biến mất.","I gotta go."],
  ["I'm going to call you.","I'm gonna call you.","/aɪm ˈɡəʊɪŋ tə ˈkɔːl juː/","/aɪm ˈɡʌnə ˈkɔːl jə/","Mình sẽ gọi cho bạn.","going to + động từ → gonna. Nhưng “I'm going to Hanoi” (đi tới nơi nào đó) thì KHÔNG nói gonna.","I'm gonna call you."],
  ["Do you want to come?","D'you wanna come?","/də juː ˈwɒnt tə ˈkʌm/","/djə ˈwɒnə ˈkʌm/","Bạn có muốn đến không?","want to → wanna; do you → d'you /djə/.","Do you wanna come?"],
  ["Let me see.","Lemme see.","/ˈlet mi ˈsiː/","/ˈlemi ˈsiː/","Để mình xem.","let me → lemme: /t/ bị nuốt.","Lemme see."],
  ["Give me a minute.","Gimme a minute.","/ˈɡɪv mi ə ˈmɪnɪt/","/ˈɡɪmi ə ˈmɪnɪt/","Cho mình một phút.","give me → gimme: /v/ bị nuốt.","Gimme a minute."],
  ["I don't know.","I dunno.","/aɪ ˈdəʊnt ˈnəʊ/","/aɪ dəˈnəʊ/","Mình không biết.","don't know → dunno. Rất thân mật.","I dunno."],
  ["It's kind of cold.","It's kinda cold.","/ɪts ˈkaɪnd əv ˈkəʊld/","/ɪts ˈkaɪndə ˈkəʊld/","Trời hơi lạnh.","kind of → kinda (= hơi hơi, kiểu như).","It's kinda cold."],
  ["I should have known.","I shoulda known.","/aɪ ˈʃʊd həv ˈnəʊn/","/aɪ ˈʃʊdə ˈnəʊn/","Lẽ ra mình phải biết.","should have → shoulda /ˈʃʊdə/. Tương tự: could have → coulda, would have → woulda. Đừng viết “should of”!","I shoulda known."]
 ]},
 { id:"assim", title:"Biến âm với “you”", en:"Assimilation", icon:"🔀",
   intro:"Khi /d/ hoặc /t/ đứng trước “you” /j/, hai âm hòa vào nhau: /d/ + /j/ → /dʒ/ (như “gi”), /t/ + /j/ → /tʃ/ (như “ch”). Did you → “didja”, meet you → “meetcha”.",
   items:[
  ["Did you eat?","Didja eat?","/dɪd juː ˈiːt/","/ˈdɪdʒə ˈiːt/","Bạn ăn chưa?","/d/ + /j/ → /dʒ/: did you → “didja”.",null],
  ["Would you like some tea?","Wouldja like some tea?","/wʊd juː ˈlaɪk sʌm ˈtiː/","/ˈwʊdʒə ˈlaɪk səm ˈtiː/","Bạn uống chút trà nhé?","would you → /ˈwʊdʒə/; “some” đọc yếu /səm/.",null],
  ["Could you help me?","Couldja help me?","/kʊd juː ˈhelp miː/","/ˈkʊdʒə ˈhelp mi/","Bạn giúp mình được không?","could you → /ˈkʊdʒə/.",null],
  ["Nice to meet you.","Nice to meetcha.","/ˈnaɪs tuː ˈmiːt juː/","/ˈnaɪs tə ˈmiːtʃə/","Rất vui được gặp bạn.","/t/ + /j/ → /tʃ/: meet you → “meetcha”; “to” đọc yếu /tə/.",null],
  ["Don't you know?","Dontcha know?","/ˈdəʊnt juː ˈnəʊ/","/ˈdəʊntʃə ˈnəʊ/","Bạn không biết à?","don't you → “dontcha”.",null],
  ["What are you doing?","Whatcha doing?","/ˈwɒt ɑː juː ˈduːɪŋ/","/ˈwɒtʃə ˈduːɪn/","Bạn đang làm gì đấy?","what are you → “whatcha”; -ing cuối thường nghe như /ɪn/.",null]
 ]},
 { id:"weak", title:"Âm yếu & bỏ /h/", en:"Weak forms & h-dropping", icon:"🌫️",
   intro:"Từ chức năng (he, him, her, them, can, and, of, to…) không mang trọng âm nên đọc rất nhẹ, nguyên âm thành /ə/, âm /h/ ở đầu he, him, her thường bị bỏ khi nói nhanh.",
   items:[
  ["Where did he go?","Where'd he go?","/ˈweə dɪd hiː ˈɡəʊ/","/ˈweədi ˈɡəʊ/","Anh ấy đi đâu rồi?","where did → where'd; did he → /dɪdi/ (bỏ /h/), nghe như “where-đi gâu”.",null],
  ["Tell him I'm busy.","Tell 'im I'm busy.","/ˈtel hɪm aɪm ˈbɪzi/","/ˈtelɪm aɪm ˈbɪzi/","Bảo anh ấy là mình bận.","him → 'im /ɪm/, nối liền với tell: “te-lim”.",null],
  ["What's her name?","What's 'er name?","/ˈwɒts hɜː ˈneɪm/","/ˈwɒtsə ˈneɪm/","Cô ấy tên gì?","her → /ə/, gần như mất hẳn.",null],
  ["Give it to them.","Give it to 'em.","/ˈɡɪv ɪt tuː ðem/","/ˈɡɪvɪt tu əm/","Đưa nó cho họ.","them → 'em /əm/.",null],
  ["I can do it.","I c'n do it.","/aɪ ˈkæn ˈduː ɪt/","/aɪ kən ˈduːɪt/","Mình làm được.","can trong câu khẳng định đọc yếu /kən/. Còn can't luôn đọc mạnh /kɑːnt/. Nghe kỹ để phân biệt!",null],
  ["Fish and chips","Fish 'n' chips","/ˈfɪʃ ænd ˈtʃɪps/","/ˌfɪʃ n ˈtʃɪps/","Cá và khoai tây chiên","and → /n/; cũng vậy: rock 'n' roll, salt 'n' pepper.",null],
  ["A cup of tea, please.","A cuppa tea, please.","/ə ˈkʌp əv ˈtiː pliːz/","/ə ˈkʌpə ˈtiː pliːz/","Cho một tách trà nhé.","of → /ə/: cup of → “cuppa”, rất kiểu Anh.",null]
 ]},
 { id:"link", title:"Nối âm", en:"Linking", icon:"🔗",
   intro:"Phụ âm cuối từ trước nối sang nguyên âm đầu từ sau, nghe như một từ. Giữa hai nguyên âm còn chen âm /w/ hoặc /j/. Người Việt hay đọc tách từng từ nên nghe “cứng”.",
   items:[
  ["Pick it up.","Pi-ki-tup.","/ˈpɪk ɪt ˈʌp/","/ˈpɪkɪˈtʌp/","Nhặt nó lên.","/k/ nối sang it, /t/ nối sang up.",null],
  ["Turn it off.","Tur-ni-toff.","/ˈtɜːn ɪt ˈɒf/","/ˈtɜːnɪˈtɒf/","Tắt nó đi.","/n/ nối sang it, /t/ nối sang off.",null],
  ["Check it out!","Che-ki-tout!","/ˈtʃek ɪt ˈaʊt/","/ˈtʃekɪˈtaʊt/","Xem cái này đi!","Ba từ nối thành một chuỗi.",null],
  ["Not at all.","No-ta-tall.","/ˈnɒt æt ˈɔːl/","/ˈnɒtəˈtɔːl/","Không có gì đâu.","not‿at‿all: “at” đọc yếu /ət/.",null],
  ["Go away!","Go-(w)away!","/ˈɡəʊ əˈweɪ/","/ˈɡəʊ wəˈweɪ/","Đi chỗ khác!","Giữa /əʊ/ và /ə/ chen âm /w/.",null],
  ["I agree.","I-(y)agree.","/ˈaɪ əˈɡriː/","/ˈaɪ jəˈɡriː/","Mình đồng ý.","Giữa /aɪ/ và /ə/ chen âm /j/.",null]
 ]},
 { id:"elide", title:"Nuốt âm", en:"Elision", icon:"🫥",
   intro:"Âm /t/, /d/ kẹp giữa hai phụ âm thường bị nuốt mất: next week → “nex week”, last night → “las night”.",
   items:[
  ["See you next week.","See you nex' week.","/ˈsiː juː ˈnekst ˈwiːk/","/ˈsiː jə ˈneks ˈwiːk/","Hẹn gặp tuần sau.","/t/ trong next bị nuốt vì kẹp giữa /s/ và /w/.",null],
  ["I went out last night.","I went out las' night.","/aɪ ˈwent ˈaʊt ˈlɑːst ˈnaɪt/","/aɪ ˈwen ˈtaʊt ˈlɑːs ˈnaɪt/","Tối qua mình đi chơi.","last night → /lɑːs naɪt/; went‿out nối âm.",null],
  ["Just a moment.","Jus' a moment.","/ˈdʒʌst ə ˈməʊmənt/","/ˈdʒʌs tə ˈməʊmənt/","Chờ một chút.","/t/ của just chuyển sang nối với a: “jus-ta”.",null],
  ["I don't like it.","I don' like it.","/aɪ ˈdəʊnt ˈlaɪk ɪt/","/aɪ ˈdəʊn ˈlaɪkɪt/","Mình không thích nó.","/t/ trong don't bị nuốt trước phụ âm; like‿it nối âm.",null],
  ["Can't you see?","Can' you see?","/ˈkɑːnt juː ˈsiː/","/ˈkɑːntʃə ˈsiː/","Bạn không thấy à?","t + you → /tʃə/ (biến âm) hoặc /t/ bị nuốt.",null]
 ]},
 { id:"real", title:"Câu nói nhanh thực tế", en:"Real fast speech", icon:"⚡",
   intro:"Kết hợp tất cả hiện tượng trên. Đây là cách bạn sẽ nghe trong phim, podcast hay khi nói chuyện với người bản xứ.",
   items:[
  ["What do you want to do?","Whaddaya wanna do?","/ˈwɒt duː juː ˈwɒnt tə ˈduː/","/ˈwɒdəjə ˈwɒnə ˈduː/","Bạn muốn làm gì?","what do you → “whaddaya”; want to → wanna.",null],
  ["Where are you going?","Where ya going?","/ˈweər ɑː juː ˈɡəʊɪŋ/","/ˈweə jə ˈɡəʊɪn/","Bạn đi đâu đấy?","are gần như mất; you → ya /jə/.",null],
  ["How did it go?","How'd it go?","/ˈhaʊ dɪd ɪt ˈɡəʊ/","/ˈhaʊdɪt ˈɡəʊ/","Mọi việc thế nào rồi?","how did → how'd; nối với it: “hao-đit gâu”.",null],
  ["I'm going to have to go.","I'm gonna hafta go.","/aɪm ˈɡəʊɪŋ tə ˈhæv tə ˈɡəʊ/","/aɪm ˈɡʌnə ˈhæftə ˈɡəʊ/","Chắc mình phải đi đây.","going to → gonna; have to → /ˈhæftə/ (v → f).","I'm gonna have to go."],
  ["Are you going to eat that?","You gonna eat that?","/ɑː juː ˈɡəʊɪŋ tə ˈiːt ðæt/","/jə ˈɡʌnə ˈiːt ðæt/","Bạn có định ăn cái đó không?","“Are” bị bỏ hẳn ở đầu câu hỏi thân mật.","You gonna eat that?"],
  ["Did you get it?","Didja get it?","/dɪd juː ˈɡet ɪt/","/ˈdɪdʒə ˈɡetɪt/","Bạn hiểu chưa? / Bạn lấy được chưa?","did you → didja; get‿it nối âm.",null]
 ]}
];
var FAST_ITEMS = FAST.flatMap(g => g.items.map(([full, fast, ipaSlow, ipaFast, vi, note, say]) => ({ group:g.id, full, fast, ipaSlow, ipaFast, vi, note, say })));

// Đưa dạng nói nhanh / viết tắt về dạng đầy đủ để chấm
var SLANG = [[/\bgonna\b/gi,"going to"],[/\bwanna\b/gi,"want to"],[/\bgotta\b/gi,"got to"],[/\bhafta\b/gi,"have to"],[/\blemme\b/gi,"let me"],
 [/\bgimme\b/gi,"give me"],[/\bdunno\b/gi,"do not know"],[/\bkinda\b/gi,"kind of"],[/\bsorta\b/gi,"sort of"],[/\boutta\b/gi,"out of"],
 [/\bwhatcha\b/gi,"what are you"],[/\bwhaddaya\b/gi,"what do you"],[/\bdidja\b/gi,"did you"],[/\bwouldja\b/gi,"would you"],[/\bcouldja\b/gi,"could you"],
 [/\bdontcha\b/gi,"do not you"],[/\bmeetcha\b/gi,"meet you"],[/\bshoulda\b/gi,"should have"],[/\bcoulda\b/gi,"could have"],[/\bwoulda\b/gi,"would have"],
 [/\bcuppa\b/gi,"cup of"],[/\bya\b/gi,"you"],[/\bd'you\b/gi,"do you"],[/'em\b/gi,"them"],[/\b'im\b/gi,"him"],[/\bwhere'd\b/gi,"where did"],[/\bhow'd\b/gi,"how did"],
 [/ 'n' /gi," and "],[/\bn'\b/gi,"and"]];
function expandSpeech(s){
  s = String(s).replace(/[’‘`]/g, "'");
  SLANG.forEach(([r, v]) => s = s.replace(r, v));
  s = s.toLowerCase();
  [[/\bwon't\b/g,"will not"],[/\bcan't\b/g,"can not"],[/\bcannot\b/g,"can not"],[/n't\b/g," not"],[/'m\b/g," am"],[/'re\b/g," are"],[/'ll\b/g," will"],[/'ve\b/g," have"],
   [/\b(it|he|she|that|there|what|where|who|how)'s\b/g,"$1 is"]].forEach(([r, v]) => s = s.replace(r, v));
  return s.replace(/\bdo not you\b/g, "do not you");
}
