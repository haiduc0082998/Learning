/* ================= IPA DATA ================= */
// [symbol, group, cách đọc, 3 từ mẫu BBC, "word|ipa,...", âm dễ nhầm, "từ âm này/từ âm dễ nhầm,..."]
const RAW = [
 ["ɪ","sv","'i' ngắn, nhanh, hơi lai 'ê'. Miệng thả lỏng, không bẹt môi, không kéo dài.",["kit","bid","him"],"kit|kɪt,bid|bɪd,him|hɪm,sit|sɪt,fish|fɪʃ","iː","ship/sheep,sit/seat,live/leave,fill/feel"],
 ["e","sv","Như 'e' tiếng Việt nhưng ngắn. Miệng mở vừa, lưỡi ở giữa.",["dress","head","bed"],"dress|dres,head|hed,bed|bed,pen|pen,red|red","æ","bed/bad,pen/pan,men/man,said/sad"],
 ["æ","sv","Giữa 'a' và 'e'. Há miệng rộng, kéo môi sang hai bên, hạ hàm dưới.",["trap","stamp","back"],"trap|træp,stamp|stæmp,back|bæk,cat|kæt,hand|hænd","ʌ","cat/cut,bag/bug,cap/cup,hat/hut"],
 ["ʌ","sv","Như 'ă' tiếng Việt, ngắn và dứt khoát. Miệng mở vừa, thả lỏng.",["strut","mud","love"],"strut|strʌt,mud|mʌd,love|lʌv,cup|kʌp,sun|sʌn","ɑː","cut/cart,hut/heart,much/march,bun/barn"],
 ["ɒ","sv","'o' ngắn, môi hơi tròn, miệng mở khá rộng (giọng Anh).",["lot","odd","wash"],"lot|lɒt,odd|ɒd,wash|wɒʃ,hot|hɒt,dog|dɒɡ","ɔː","cot/caught,pot/port,spot/sport,shot/short"],
 ["ʊ","sv","'u' ngắn, môi hơi tròn nhưng thả lỏng, không chu mạnh.",["foot","put","good"],"foot|fʊt,put|pʊt,good|ɡʊd,book|bʊk,look|lʊk","uː","full/fool,pull/pool,look/Luke,soot/suit"],
 ["ə","sc","Âm 'ơ' rất nhẹ, lướt nhanh, không nhấn. Đây là âm hay gặp nhất trong tiếng Anh, luôn nằm ở âm tiết không trọng âm.",["the","of","butter"],"butter|ˈbʌtə,about|əˈbaʊt,banana|bəˈnɑːnə,teacher|ˈtiːtʃə,sofa|ˈsəʊfə","",""],
 ["iː","lv","'i' kéo dài. Kéo môi sang hai bên như đang cười, lưỡi đẩy cao.",["fleece","sea","machine"],"fleece|fliːs,sea|siː,machine|məˈʃiːn,green|ɡriːn,eat|iːt","ɪ","sheep/ship,seat/sit,leave/live,feel/fill"],
 ["ɑː","lv","'a' kéo dài, há miệng to, lưỡi hạ thấp ra sau. Giọng Anh không đọc chữ r.",["father","start","hard"],"father|ˈfɑːðə,start|stɑːt,hard|hɑːd,car|kɑː,park|pɑːk","ʌ","cart/cut,heart/hut,march/much,barn/bun"],
 ["ɜː","lv","'ơ' kéo dài, môi thả lỏng. Giọng Anh không cong lưỡi đọc r.",["nurse","stir","learn"],"nurse|nɜːs,stir|stɜː,learn|lɜːn,bird|bɜːd,work|wɜːk","ɔː","work/walk,bird/board,firm/form,shirt/short"],
 ["uː","lv","'u' kéo dài, chu môi tròn ra trước, lưỡi lùi về sau.",["blue","two","goose"],"blue|bluː,two|tuː,goose|ɡuːs,food|fuːd,moon|muːn","ʊ","fool/full,pool/pull,Luke/look,suit/soot"],
 ["ɔː","lv","'o' kéo dài, môi tròn, miệng mở vừa.",["law","north","war"],"law|lɔː,north|nɔːθ,war|wɔː,door|dɔː,talk|tɔːk","ɒ","caught/cot,port/pot,sport/spot,short/shot"],
 ["eɪ","di","Bắt đầu từ 'ê' rồi trượt nhẹ sang 'i', như 'ây'.",["face","day","break"],"face|feɪs,day|deɪ,break|breɪk,name|neɪm,rain|reɪn","e","late/let,wait/wet,pain/pen,sale/sell"],
 ["aɪ","di","Bắt đầu từ 'a' rồi trượt sang 'i', như 'ai'.",["price","high","try"],"price|praɪs,high|haɪ,try|traɪ,time|taɪm,light|laɪt","eɪ","buy/bay,line/lane,like/lake,white/wait"],
 ["ɔɪ","di","Bắt đầu từ 'o' rồi trượt sang 'i', như 'oi'.",["choice","noise","boy"],"choice|tʃɔɪs,noise|nɔɪz,boy|bɔɪ,coin|kɔɪn,oil|ɔɪl","aɪ","boy/buy,toy/tie,foil/file,toil/tile"],
 ["aʊ","di","Bắt đầu từ 'a' rồi trượt sang 'u', như 'ao'.",["mouth","now","fowl"],"mouth|maʊθ,now|naʊ,fowl|faʊl,house|haʊs,town|taʊn","əʊ","now/know,town/tone,loud/load,found/phoned"],
 ["əʊ","di","Bắt đầu từ 'ơ' rồi trượt sang 'u', như 'âu'. Không đọc thành 'ô' đơn.",["boat","show","know"],"boat|bəʊt,show|ʃəʊ,know|nəʊ,home|həʊm,phone|fəʊn","ɔː","coat/caught,boat/bought,low/law,so/saw"],
 ["ɪə","di","Bắt đầu từ 'i' rồi trượt sang 'ơ', như 'ia'.",["near","hear","weary"],"near|nɪə,hear|hɪə,weary|ˈwɪəri,beer|bɪə,ear|ɪə","eə","beer/bear,here/hair,ear/air,fear/fair"],
 ["eə","di","Bắt đầu từ 'e' rồi trượt sang 'ơ', như 'e-ơ'.",["square","fair","pair"],"square|skweə,fair|feə,pair|peə,hair|heə,chair|tʃeə","ɪə","bear/beer,hair/here,air/ear,fair/fear"],
 ["ʊə","di","Bắt đầu từ 'u' rồi trượt sang 'ơ', như 'ua'. Nhiều người Anh trẻ đọc gần thành /ɔː/.",["tour","pure","cure"],"tour|tʊə,pure|pjʊə,cure|kjʊə,poor|pʊə,jury|ˈdʒʊəri","ɔː","tour/tore,poor/pour,moor/more,lure/law"],
 ["p","vl","Mím chặt hai môi rồi bật mạnh ra, có luồng hơi phụt. Cổ không rung. Đặt tờ giấy trước miệng thì giấy phải bay.",["pack","pan","pop"],"pack|pæk,pan|pæn,pop|pɒp,pen|pen,happy|ˈhæpi","b","pack/back,pen/Ben,pea/bee,cap/cab"],
 ["b","vd","Mím môi rồi bật ra như 'b' tiếng Việt, cổ rung. Ở cuối từ (job) vẫn phải bật nhẹ, đừng nuốt.",["back","baby","job"],"back|bæk,baby|ˈbeɪbi,job|dʒɒb,big|bɪɡ,bus|bʌs","p","back/pack,bear/pear,big/pig,cab/cap"],
 ["t","vl","Đầu lưỡi chạm nướu sau răng trên rồi bật hơi, giống 'th' tiếng Việt. Cổ không rung. Cuối từ phải có âm /t/.",["tin","button","get"],"tin|tɪn,button|ˈbʌtn,get|ɡet,ten|ten,water|ˈwɔːtə","d","tin/din,ten/den,write/ride,bat/bad"],
 ["d","vd","Đầu lưỡi chạm nướu sau răng trên, cổ rung, như 'đ'. Cuối từ đọc nhẹ nhưng không bỏ.",["odd","did","ladder"],"odd|ɒd,did|dɪd,ladder|ˈlædə,dog|dɒɡ,red|red","t","den/ten,do/two,ride/write,bad/bat"],
 ["k","vl","Cuống lưỡi chạm vòm mềm rồi bật hơi mạnh, cổ không rung. Cuối từ (sick) phải bật /k/ rõ.",["came","lucky","sick"],"came|keɪm,lucky|ˈlʌki,sick|sɪk,cat|kæt,book|bʊk","ɡ","coat/goat,cold/gold,back/bag,came/game"],
 ["ɡ","vd","Cuống lưỡi chạm vòm mềm như /k/ nhưng cổ rung, như 'g' tiếng Việt.",["get","giggle","ghost"],"get|ɡet,giggle|ˈɡɪɡl,ghost|ɡəʊst,go|ɡəʊ,bag|bæɡ","k","goat/coat,gold/cold,bag/back,game/came"],
 ["f","vl","Răng trên chạm nhẹ môi dưới, thổi hơi ra, như 'ph'. Cổ không rung.",["fat","coffee","fluff"],"fat|fæt,coffee|ˈkɒfi,fluff|flʌf,fish|fɪʃ,phone|fəʊn","v","fan/van,fine/vine,few/view,leaf/leave"],
 ["v","vd","Răng trên chạm môi dưới như /f/ nhưng cổ rung, như 'v'. Không được tròn môi thành /w/.",["view","heavy","move"],"view|vjuː,heavy|ˈhevi,move|muːv,very|ˈveri,love|lʌv","w","vet/wet,vine/wine,vest/west,veil/whale"],
 ["θ","vl","Đặt đầu lưỡi giữa hai hàm răng, thổi hơi qua. Cổ không rung. Không đọc thành 'th' hay 's' tiếng Việt.",["thin","throw","thumb"],"thin|θɪn,throw|θrəʊ,thumb|θʌm,think|θɪŋk,mouth|maʊθ","s","think/sink,thin/sin,mouth/mouse,thick/sick"],
 ["ð","vd","Đặt đầu lưỡi giữa hai hàm răng như /θ/ nhưng cổ rung. Không đọc thành 'đ' hay 'd'.",["this","other","smooth"],"this|ðɪs,other|ˈʌðə,smooth|smuːð,they|ðeɪ,mother|ˈmʌðə","d","they/day,those/doze,then/den,breathe/breed"],
 ["s","vl","Như 'x' tiếng Việt: lưỡi gần nướu răng trên, xì hơi. Cuối từ (bus, hiss) phải có tiếng xì.",["soon","mister","hiss"],"soon|suːn,mister|ˈmɪstə,hiss|hɪs,sun|sʌn,bus|bʌs","ʃ","sea/she,sip/ship,save/shave,mass/mash"],
 ["z","vd","Đặt lưỡi như /s/ nhưng cổ rung, như tiếng ong 'zzz'. Người Việt hay đọc thành /s/ ở cuối từ.",["zero","music","roses"],"zero|ˈzɪərəʊ,music|ˈmjuːzɪk,roses|ˈrəʊzɪz,zoo|zuː,easy|ˈiːzi","s","zoo/Sue,eyes/ice,prize/price,rise/rice"],
 ["ʃ","vl","Chu môi ra, lưỡi lùi hơn /s/, xì hơi như khi nói 'suỵt'. Cổ không rung.",["ship","sure","national"],"ship|ʃɪp,sure|ʃɔː,national|ˈnæʃnəl,shoe|ʃuː,fish|fɪʃ","s","she/sea,ship/sip,shave/save,mash/mass"],
 ["ʒ","vd","Chu môi như /ʃ/ nhưng cổ rung. Âm này ít gặp, thường ở giữa từ.",["pleasure","leisure","vision"],"pleasure|ˈpleʒə,leisure|ˈleʒə,vision|ˈvɪʒn,usual|ˈjuːʒuəl,television|ˈtelɪvɪʒn","",""],
 ["tʃ","vl","Bắt đầu như /t/ rồi bật thành /ʃ/, môi chu ra, như 'ch' bật mạnh. Cổ không rung.",["teacher","match","church"],"teacher|ˈtiːtʃə,match|mætʃ,church|tʃɜːtʃ,chair|tʃeə,cheese|tʃiːz","ʃ","chip/ship,cheap/sheep,watch/wash,chair/share"],
 ["dʒ","vd","Như /tʃ/ nhưng cổ rung, gần 'giơ' bật mạnh. Ở cuối từ (age) đừng bỏ âm.",["judge","age","soldier"],"judge|dʒʌdʒ,age|eɪdʒ,soldier|ˈsəʊldʒə,job|dʒɒb,juice|dʒuːs","tʃ","jeep/cheap,joke/choke,ridge/rich,badge/batch"],
 ["m","co","Mím hai môi, hơi ra đằng mũi, như 'm'.",["hammer","mime","more"],"hammer|ˈhæmə,mime|maɪm,more|mɔː,man|mæn,home|həʊm","n","map/nap,mice/nice,me/knee,some/sun"],
 ["n","co","Đầu lưỡi chạm nướu răng trên, hơi ra đằng mũi, như 'n'.",["nice","funny","son"],"nice|naɪs,funny|ˈfʌni,son|sʌn,no|nəʊ,ten|ten","ŋ","sin/sing,thin/thing,win/wing,ran/rang"],
 ["ŋ","co","Cuống lưỡi chạm vòm mềm, hơi ra đằng mũi, như 'ng'. Giọng Anh chuẩn không bật thêm /ɡ/ ở cuối (sing).",["rung","anger","thanks"],"rung|rʌŋ,anger|ˈæŋɡə,thanks|θæŋks,sing|sɪŋ,long|lɒŋ","n","sing/sin,thing/thin,wing/win,rang/ran"],
 ["h","vl","Chỉ là hơi thở nhẹ từ cổ họng, như 'h'. Không đọc thành 'kh'.",["hot","whole","ahead"],"hot|hɒt,whole|həʊl,ahead|əˈhed,house|haʊs,happy|ˈhæpi","","hat/at,heat/eat,hair/air,hold/old"],
 ["l","co","Đầu lưỡi chạm nướu răng trên, như 'l'. Ở cuối từ (feel) lưỡi vẫn chạm nướu, đọc tối và dày hơn.",["light","valley","feel"],"light|laɪt,valley|ˈvæli,feel|fiːl,love|lʌv,ball|bɔːl","r","light/right,long/wrong,lead/read,glass/grass"],
 ["r","co","Cong nhẹ đầu lưỡi lên nhưng không chạm vòm miệng, môi hơi tròn. Không rung lưỡi như 'r' tiếng Việt.",["right","wrong","sorry"],"right|raɪt,wrong|rɒŋ,sorry|ˈsɒri,red|red,very|ˈveri","l","right/light,wrong/long,read/lead,grass/glass"],
 ["w","co","Chu tròn môi như sắp nói 'u' rồi mở nhanh ra, như 'qu' / 'oa'. Răng không chạm môi.",["wet","one","when"],"wet|wet,one|wʌn,when|wen,water|ˈwɔːtə,window|ˈwɪndəʊ","v","wet/vet,wine/vine,west/vest,whale/veil"],
 ["j","co","Lưỡi nâng cao về phía vòm cứng như 'i' rồi lướt sang nguyên âm sau, như 'd' giọng Nam / 'y'.",["yet","use","beauty"],"yet|jet,use|juːz,beauty|ˈbjuːti,yes|jes,you|juː","dʒ","yet/jet,yes/Jess,year/jeer,yam/jam"]
];
const GROUPS = {
  sv:{vi:"Nguyên âm ngắn", en:"Short Vowel"}, lv:{vi:"Nguyên âm dài", en:"Long Vowel"},
  sc:{vi:"Âm schwa", en:"The Schwa"}, di:{vi:"Nguyên âm đôi", en:"Diphthong"},
  vl:{vi:"Phụ âm vô thanh", en:"Voiceless Consonant"}, vd:{vi:"Phụ âm hữu thanh", en:"Voiced Consonant"},
  co:{vi:"Phụ âm khác", en:"Consonant"}
};
const GROUP_NOTE = {
  vl:"Phụ âm vô thanh: dây thanh không rung. Đặt tay lên cổ khi đọc, bạn sẽ không thấy rung.",
  vd:"Phụ âm hữu thanh: dây thanh rung. Đặt tay lên cổ khi đọc, bạn sẽ thấy rung.",
  lv:"Nguyên âm dài: dấu ː nghĩa là kéo dài âm. Đọc ngắn có thể thành từ khác.",
  sv:"Nguyên âm ngắn: đọc nhanh, gọn, không kéo dài.",
  di:"Nguyên âm đôi: gồm 2 âm, trượt từ âm đầu sang âm sau trong một hơi.",
  sc:"Schwa: âm yếu, không bao giờ mang trọng âm.",
  co:"Phụ âm: có âm mũi (m, n, ŋ) và các âm lướt (l, r, w, j)."
};
// Mẫu câu luyện âm: dấu * đánh dấu từ chứa âm đang học. [câu tiếng Anh, nghĩa tiếng Việt]
const SENTENCES = {
 "ɪ":[["*Bill *will *sit *in the *big *ship.","Bill sẽ ngồi trong con tàu lớn."],["*This *fish *is *quick *in *this *river.","Con cá này bơi nhanh ở dòng sông này."]],
 "e":[["*Ted *said the *red *pen is on the *bed.","Ted nói cây bút đỏ ở trên giường."],["*Ben *sent *ten *letters *yesterday.","Hôm qua Ben đã gửi mười lá thư."]],
 "æ":[["The *black *cat *sat on the *mat.","Con mèo đen ngồi trên tấm thảm."],["*Sam *has a *bag in his *hand.","Sam cầm một cái túi trong tay."]],
 "ʌ":[["My *mother *loves *sunny *Sundays.","Mẹ tôi thích những ngày Chủ nhật đầy nắng."],["*Come and *run with *us in the *mud.","Đến chạy cùng chúng tôi trong bùn nào."]],
 "ɒ":[["The *hot *dog is *on the *top *box.","Cái bánh mì xúc xích ở trên hộp trên cùng."],["*Tom *got a *lot of *socks.","Tom có rất nhiều tất."]],
 "ʊ":[["*Look at this *good *book.","Hãy nhìn cuốn sách hay này."],["You *should *put the *cookies here.","Bạn nên để bánh quy ở đây."]],
 "ə":[["*The *banana is *about *a *dollar.","Quả chuối giá khoảng một đô la."],["*A *teacher bought *a *pizza *for *supper.","Một giáo viên mua bánh pizza cho bữa tối."]],
 "iː":[["*Please *eat the *green *beans.","Làm ơn ăn đậu xanh đi."],["*We *need *three *sheep *each *week.","Chúng tôi cần ba con cừu mỗi tuần."]],
 "ɑː":[["My *father *parked the *car in the *dark.","Bố tôi đỗ xe trong bóng tối."],["*Start the *party in the *garden.","Bắt đầu bữa tiệc trong vườn nhé."]],
 "ɜː":[["The *nurse *heard the *birds at *work.","Cô y tá nghe tiếng chim ở chỗ làm."],["*Her *first *word was *early.","Từ đầu tiên của cô ấy là \"sớm\"."]],
 "uː":[["*Sue *threw the *blue *shoe into the *pool.","Sue ném chiếc giày xanh xuống hồ bơi."],["*Two *students ate *food at *noon.","Hai sinh viên ăn trưa lúc giữa trưa."]],
 "ɔː":[["*Paul *saw *four *horses by the *door.","Paul thấy bốn con ngựa cạnh cửa."],["*Walk *or *talk, it's your *call.","Đi bộ hay nói chuyện, tùy bạn quyết định."]],
 "eɪ":[["*Kate *came *late *today.","Hôm nay Kate đến muộn."],["*They *play in the *rain every *day.","Ngày nào họ cũng chơi dưới mưa."]],
 "aɪ":[["*I *like to *ride my *bike at *night.","Tôi thích đạp xe vào ban đêm."],["*Mike's *white *kite *flies *high.","Con diều trắng của Mike bay cao."]],
 "ɔɪ":[["The *boy *enjoys his *toy.","Cậu bé thích món đồ chơi của mình."],["*Roy *avoids *noise and *oil.","Roy tránh tiếng ồn và dầu mỡ."]],
 "aʊ":[["*How *now, *brown *cow?","Thế nào rồi, con bò nâu?"],["There's a *mouse in our *house *downtown.","Có một con chuột trong nhà chúng tôi ở trung tâm."]],
 "əʊ":[["*Don't *go *home *alone.","Đừng về nhà một mình."],["*Joe *wrote a *note on his *phone.","Joe viết một ghi chú trên điện thoại."]],
 "ɪə":[["*Here is the *beer, my *dear.","Bia đây, bạn thân mến."],["*Clear *tears *appeared *near her *ears.","Những giọt nước mắt trong xuất hiện gần tai cô ấy."]],
 "eə":[["*Where is the *chair?","Cái ghế ở đâu?"],["*There's a *bear on the *stairs.","Có một con gấu trên cầu thang."]],
 "ʊə":[["The *tourist found a *cure that is *pure.","Du khách tìm được một phương thuốc tinh khiết."],["The *jury went on a *tour.","Ban giám khảo đi tham quan."]],
 "p":[["*Peter *Piper *picked a *peck of *pickled *peppers.","Peter Piper hái một đấu ớt ngâm. (câu nói lẹo lưỡi)"],["*Please *pass the *paper, *Paul.","Làm ơn đưa tờ giấy, Paul."]],
 "b":[["*Bob *bought a *big *blue *bag.","Bob mua một cái túi to màu xanh."],["*Ben's *baby *brother *bites *biscuits.","Em trai nhỏ của Ben cắn bánh quy."]],
 "t":[["*Tom *took *two *tickets to *Italy.","Tom lấy hai vé đi Ý."],["*Tea *time is at *ten *to *eight.","Giờ uống trà là tám giờ kém mười."]],
 "d":[["*Dad *did a *good *deed *today.","Hôm nay bố đã làm một việc tốt."],["*David *drove the *red car *downtown.","David lái chiếc xe đỏ vào trung tâm."]],
 "k":[["*Kate *keeps a *black *cat in the *kitchen.","Kate nuôi một con mèo đen trong bếp."],["*Can you *cook *cakes *quickly?","Bạn có nấu bánh nhanh được không?"]],
 "ɡ":[["*Greg *got a *great *gift.","Greg nhận được một món quà tuyệt vời."],["The *big *dog *dug in the *garden.","Con chó to đào bới trong vườn."]],
 "f":[["*Five *funny *frogs *found *food.","Năm con ếch vui nhộn tìm thấy thức ăn."],["*Phil *fixed the *fan *before *breakfast.","Phil sửa cái quạt trước bữa sáng."]],
 "v":[["*Vicky *loves *very *vivid *videos.","Vicky rất thích những video sống động."],["*Victor *drove a *van to the *village.","Victor lái xe tải nhỏ về làng."]],
 "θ":[["*Thank you for *three *thick *things.","Cảm ơn bạn vì ba thứ dày cộm này."],["*Think about *both *maths and *health.","Hãy nghĩ về cả môn toán và sức khỏe."]],
 "ð":[["*This is *the *mother of *their *brother.","Đây là mẹ của anh trai họ."],["*They *gather *together *there.","Họ tụ tập cùng nhau ở đó."]],
 "s":[["*Sam *sells *seven *sweet *snacks.","Sam bán bảy món ăn vặt ngọt."],["*Sit *still and *sing a *simple *song.","Ngồi yên và hát một bài hát đơn giản."]],
 "z":[["*Zoe *visits the *zoo on *Tuesdays.","Zoe đi sở thú vào các ngày thứ Ba."],["*His *dogs *always *lose their *toys.","Mấy con chó của anh ấy luôn làm mất đồ chơi."]],
 "ʃ":[["*Shut the *shop and *wash the *dishes.","Đóng cửa hàng và rửa bát đĩa."],["*She *should *share the *fish.","Cô ấy nên chia sẻ con cá."]],
 "ʒ":[["*Usually I *measure the *treasure at *leisure.","Tôi thường đo kho báu lúc rảnh rỗi."],["*Television is *usually my *pleasure.","Xem tivi thường là niềm vui của tôi."]],
 "tʃ":[["*Charles *chose a *cheap *chair.","Charles chọn một cái ghế rẻ."],["*Watch the *children *catch the *chicken.","Xem bọn trẻ bắt con gà kìa."]],
 "dʒ":[["*John *enjoys *orange *juice.","John thích nước cam."],["The *judge *changed the *large *page.","Thẩm phán thay trang giấy lớn."]],
 "m":[["*My *mum *makes *milk tea in the *morning.","Mẹ tôi pha trà sữa vào buổi sáng."],["*Mike *meets *Mary *most *Mondays.","Mike gặp Mary hầu hết các thứ Hai."]],
 "n":[["*Nine *nice *nurses *need *new *notebooks.","Chín cô y tá dễ thương cần sổ tay mới."],["*Nancy *knows *nothing *new.","Nancy không biết điều gì mới."]],
 "ŋ":[["The *king is *singing a *long *song.","Nhà vua đang hát một bài hát dài."],["*Bring the *ring in the *morning.","Mang chiếc nhẫn đến vào buổi sáng."]],
 "h":[["*Harry *has a *house on the *hill.","Harry có một ngôi nhà trên đồi."],["*Hello, *how are you, *Helen?","Xin chào, bạn khỏe không, Helen?"]],
 "l":[["*Lucy *likes *lemon *jelly.","Lucy thích thạch chanh."],["*Look at the *little *yellow *ball.","Nhìn quả bóng nhỏ màu vàng kìa."]],
 "r":[["*Red *roses *grow *really fast.","Hoa hồng đỏ mọc rất nhanh."],["*Ryan *ran *around the *rock *very quickly.","Ryan chạy vòng quanh tảng đá rất nhanh."]],
 "w":[["*We *went for a *walk in the *woods.","Chúng tôi đi dạo trong rừng."],["*What *will the *weather be on *Wednesday?","Thời tiết thứ Tư sẽ thế nào?"]],
 "j":[["*Yes, *you can *use *your *computer.","Vâng, bạn có thể dùng máy tính của bạn."],["*Young *Yuki *yawns every *year.","Bé Yuki năm nào cũng ngáp."]]
};
// Câu xã giao: [câu, IPA đọc tự nhiên (giọng Anh), nghĩa, mức độ, [[câu đáp, nghĩa], ...], ghi chú]
// mức độ: "tt" = thân mật (bạn bè), "tn" = trung tính, "ls" = lịch sự
const SOCIAL = [
 { id:"greet", title:"Chào hỏi", icon:"👋", items:[
  ["Hey, what's up?","/heɪ wɒts ˈʌp/","Ê, có gì mới không? / Dạo này sao rồi?","tt",[["Not much, you?","Cũng không có gì, còn bạn?"],["Nothing much.","Chẳng có gì đặc biệt."],["Not a lot, just chilling.","Không có gì, đang thư giãn thôi."]],"“What's up?” chỉ là câu chào, không cần kể chuyện dài. Đáp “Not much, you?” là tự nhiên nhất."],
  ["Hi, how are you?","/haɪ ˈhaʊ ə ˈjuː/","Chào, bạn khỏe không?","tn",[["I'm good, thanks. And you?","Mình khỏe, cảm ơn. Còn bạn?"],["Fine, thanks!","Khỏe, cảm ơn!"],["Not bad, thanks.","Cũng ổn, cảm ơn."]],"Người bản xứ ít khi nói “I'm fine, thank you, and you?” đầy đủ như sách. “Good, thanks!” nghe tự nhiên hơn."],
  ["How's it going?","/ˈhaʊz ɪt ˈɡəʊɪŋ/","Dạo này thế nào?","tt",[["Pretty good, thanks!","Khá ổn, cảm ơn!"],["Not too bad.","Cũng không tệ."],["Good, you?","Ổn, còn bạn?"]],"Nối âm: how's‿it đọc liền thành /haʊzɪt/."],
  ["How are you doing?","/ˈhaʊ ə jə ˈduːɪŋ/","Bạn dạo này sao rồi?","tn",[["I'm doing well, thanks.","Mình ổn, cảm ơn."],["Great, thanks for asking!","Tuyệt, cảm ơn đã hỏi!"]],"“are you” đọc lướt thành /ə jə/, nhấn vào how và doing."],
  ["Good morning!","/ɡʊd ˈmɔːnɪŋ/","Chào buổi sáng!","ls",[["Morning!","Chào buổi sáng!"],["Good morning! How are you?","Chào buổi sáng! Bạn khỏe không?"]],"Bạn bè hay nói gọn “Morning!”."],
  ["Nice to meet you.","/ˈnaɪs tə ˈmiːt juː/","Rất vui được gặp bạn.","ls",[["Nice to meet you too.","Mình cũng rất vui được gặp bạn."],["Likewise.","Mình cũng vậy."]],"Dùng khi gặp lần đầu. Gặp lại người quen thì nói “Nice to see you”."],
  ["Long time no see!","/ˈlɒŋ taɪm nəʊ ˈsiː/","Lâu quá không gặp!","tt",[["I know, it's been ages!","Đúng vậy, lâu lắm rồi!"],["Yeah! How have you been?","Ừ! Dạo này bạn thế nào?"]],"Câu này không đúng ngữ pháp nhưng rất phổ biến."],
  ["How have you been?","/ˈhaʊ əv jə ˈbiːn/","Dạo này bạn thế nào? (lâu rồi chưa gặp)","tn",[["I've been great, thanks!","Mình vẫn rất ổn, cảm ơn!"],["Busy, but good.","Bận, nhưng ổn."]],"Dùng khi đã lâu không gặp, hỏi về cả khoảng thời gian vừa qua."],
  ["What's new?","/wɒts ˈnjuː/","Có gì mới không?","tt",[["Not much. What about you?","Không có gì nhiều. Còn bạn?"],["I just started a new job!","Mình vừa bắt đầu công việc mới!"]],""],
  ["Alright?","/ɔːlˈraɪt/","Khỏe không? (kiểu Anh)","tt",[["Yeah, alright. You?","Ừ, ổn. Còn bạn?"],["Not bad, mate.","Không tệ, bạn ạ."]],"Rất phổ biến ở Anh, nghĩa như “How are you?”. Người Mỹ ít dùng."]
 ]},
 { id:"small", title:"Bắt chuyện", icon:"☕", items:[
  ["What are you up to?","/ˈwɒt ə jə ˈʌp tuː/","Bạn đang làm gì đấy?","tt",[["Not much, just relaxing.","Không có gì, đang thư giãn thôi."],["Just finishing some work.","Đang làm nốt chút việc."]],"Có thể hỏi về bây giờ hoặc về kế hoạch sắp tới."],
  ["How was your weekend?","/ˈhaʊ wəz jə ˌwiːkˈend/","Cuối tuần của bạn thế nào?","tn",[["It was great, thanks!","Tuyệt lắm, cảm ơn!"],["Pretty relaxing. How about yours?","Khá thư giãn. Còn của bạn?"]],"Câu bắt chuyện quen thuộc vào sáng thứ Hai ở chỗ làm."],
  ["Any plans for the weekend?","/ˈeni ˈplænz fə ðə ˌwiːkˈend/","Cuối tuần có kế hoạch gì không?","tn",[["Not yet. You?","Chưa có. Còn bạn?"],["I'm going to visit my family.","Mình sẽ về thăm gia đình."]],""],
  ["What do you do?","/ˈwɒt də jə ˈduː/","Bạn làm nghề gì?","tn",[["I'm a student.","Mình là sinh viên."],["I work in marketing.","Mình làm marketing."]],"Hỏi về nghề nghiệp, không phải “bạn đang làm gì”."],
  ["Where are you from?","/ˈweər ə jə ˈfrɒm/","Bạn đến từ đâu?","tn",[["I'm from Vietnam.","Mình đến từ Việt Nam."],["I'm from Ho Chi Minh City.","Mình đến từ TP. Hồ Chí Minh."]],""],
  ["Lovely weather today, isn't it?","/ˈlʌvli ˈweðə təˈdeɪ ˈɪznt ɪt/","Hôm nay trời đẹp quá nhỉ?","ls",[["Yes, it's beautiful!","Vâng, đẹp thật!"],["It is! Finally some sun.","Đúng vậy! Cuối cùng cũng có nắng."]],"Người Anh rất hay mở đầu câu chuyện bằng thời tiết."],
  ["Are you busy?","/ə jə ˈbɪzi/","Bạn có bận không?","tn",[["Not really, what's up?","Không bận lắm, có chuyện gì thế?"],["A bit. Can we talk later?","Hơi bận. Lát nữa nói chuyện được không?"]],""]
 ]},
 { id:"react", title:"Đáp lại & phản ứng", icon:"😄", items:[
  ["Not much, you?","/ˈnɒt ˈmʌtʃ juː/","Không có gì, còn bạn?","tt",[["Same old, same old.","Vẫn như cũ thôi."]],"Câu đáp chuẩn cho “What's up?”."],
  ["Sounds good!","/saʊndz ˈɡʊd/","Nghe hay đấy! / Được đó!","tt",[["Great, see you then!","Tuyệt, hẹn gặp lúc đó!"]],"Dùng để đồng ý một kế hoạch."],
  ["No worries.","/nəʊ ˈwʌriz/","Không sao đâu.","tt",[],"Đáp lại lời cảm ơn hoặc xin lỗi."],
  ["Fair enough.","/ˈfeər ɪˈnʌf/","Cũng hợp lý.","tt",[],"Chấp nhận lý do của người khác. Nối âm: fair‿enough đọc liền thành /feərɪˈnʌf/."],
  ["Really? No way!","/ˈrɪəli nəʊ ˈweɪ/","Thật á? Không thể nào!","tt",[["Yes, really!","Thật mà!"]],"Thể hiện ngạc nhiên. Lên giọng ở “Really?”."],
  ["That's awesome!","/ðæts ˈɔːsəm/","Tuyệt quá!","tt",[["Thanks! I'm really happy.","Cảm ơn! Mình vui lắm."]],""],
  ["Same here.","/ˈseɪm ˈhɪə/","Mình cũng vậy.","tt",[],"Giống “Me too”."],
  ["I see.","/aɪ ˈsiː/","À, ra vậy. / Mình hiểu rồi.","tn",[],""]
 ]},
 { id:"thanks", title:"Cảm ơn & xin lỗi", icon:"🙏", items:[
  ["Thanks a lot!","/ˈθæŋks ə ˈlɒt/","Cảm ơn nhiều!","tn",[["You're welcome.","Không có gì."],["No problem!","Không thành vấn đề!"]],"Đọc rõ /θ/ ở thanks: đầu lưỡi giữa hai hàm răng."],
  ["Cheers!","/tʃɪəz/","Cảm ơn! / Cạn ly!","tt",[["Cheers!","Cảm ơn! / Dô!"]],"Ở Anh, “Cheers” thường dùng thay “Thanks”."],
  ["I really appreciate it.","/aɪ ˈrɪəli əˈpriːʃieɪt ɪt/","Mình thực sự cảm kích.","ls",[["Happy to help.","Rất vui được giúp."],["Anytime!","Lúc nào cũng được!"]],""],
  ["Sorry, I'm late.","/ˈsɒri aɪm ˈleɪt/","Xin lỗi, mình đến muộn.","tn",[["No worries.","Không sao đâu."],["That's okay.","Không sao."]],""],
  ["Excuse me.","/ɪkˈskjuːz miː/","Xin lỗi / Cho tôi hỏi / Cho tôi qua.","ls",[["Yes?","Vâng?"],["Sure, go ahead.","Được, bạn cứ qua đi."]],"Dùng trước khi làm phiền ai đó, khác với “Sorry” (xin lỗi sau khi đã làm sai)."],
  ["My bad.","/maɪ ˈbæd/","Lỗi của mình.","tt",[["It's okay.","Không sao."]],"Rất thân mật, chỉ dùng với bạn bè."]
 ]},
 { id:"bye", title:"Tạm biệt", icon:"👋", items:[
  ["See you later!","/ˈsiː jə ˈleɪtə/","Hẹn gặp lại!","tt",[["See you!","Gặp lại nhé!"],["Bye!","Tạm biệt!"]],"Dùng cả khi không chắc lúc nào gặp lại."],
  ["Catch you later!","/ˈkætʃ jə ˈleɪtə/","Gặp lại sau nhé!","tt",[["Later!","Gặp sau!"]],""],
  ["Take care!","/teɪk ˈkeə/","Giữ gìn sức khỏe nhé!","tn",[["You too!","Bạn cũng vậy!"]],""],
  ["Have a nice day!","/hæv ə ˈnaɪs ˈdeɪ/","Chúc một ngày tốt lành!","ls",[["Thanks, you too!","Cảm ơn, bạn cũng vậy!"]],"Hay nghe ở cửa hàng, quán cà phê."],
  ["I've got to go.","/aɪv ˈɡɒt tə ˈɡəʊ/","Mình phải đi rồi.","tn",[["Okay, see you soon!","Ừ, sớm gặp lại nhé!"]],"Nói nhanh thường thành “I gotta go” /aɪ ˈɡɒtə ɡəʊ/."],
  ["Talk to you soon.","/ˈtɔːk tə jə ˈsuːn/","Sớm nói chuyện tiếp nhé.","tn",[["Sure, talk soon!","Ừ, nói chuyện sau!"]],"Dùng khi kết thúc cuộc gọi hoặc tin nhắn."]
 ]}
];
const SOCIAL_LEVEL = { tt:"Thân mật", tn:"Trung tính", ls:"Lịch sự" };
const SOCIAL_ITEMS = SOCIAL.flatMap(g => g.items.map(([en, ipa, vi, lv, replies, note]) => ({ topic:g.id, en, ipa, vi, lv, replies, note })));
// YouTube video IDs – BBC Learning English "English Pronunciation Tips" (44 sounds)
const BBC_VIDEO = {
 "ɪ":"TNFKG0yvDx4","e":"hLN1cdSTDo8","æ":"qVhaIHk88a8","ʌ":"PZwKFFp7V50","ɒ":"MAk-XtHsyzM","ʊ":"eJ7dM_LU9t4","ə":"wg0P0oYkniE",
 "iː":"RZmGzSb-6OM","ɑː":"uDHMuMQdBNw","ɜː":"zSJJWHymEPw","uː":"mnKEGLuEzV4","ɔː":"KHllC40_u1Q",
 "eɪ":"5FMPlqlFt9g","aɪ":"Hb8COxAtl14","ɔɪ":"lFRrEI85IcM","aʊ":"9WDnVMQIaTs","əʊ":"r1BRCG0P9C8","ɪə":"vC0h4S0YPJc","eə":"0J7-5maJJIk","ʊə":"nHSqluHrD-U",
 "p":"AZRREr7DqqM","b":"yP7aCKO6bTE","t":"0T1QYByMxrs","d":"qA5ZYC89oso","k":"d1jyIpAmLe8","ɡ":"9eAqj9EfeK0","f":"vE12RFyH-hY","v":"mO04G0v5a_c",
 "θ":"b4Aj3k65HSo","ð":"tu1t3Fn5Lw8","s":"QtH3vRXmvvo","z":"o1ZvmX80t7Q","ʃ":"NF92RdZC6wE","ʒ":"bTxeAiBF61I","tʃ":"PykxZ5kkrjs","dʒ":"0IeQmGdo7gQ",
 "m":"0Te4Us8Tsv8","n":"qkgucMjv4T0","ŋ":"rgWse3tloTw","h":"DM_gN6imoC8","l":"CwWLgmMk0Z0","r":"Lxuo14hjP_8","w":"HzhPB1hXG-o","j":"_Fi9E6Yw-qg"
};
const BBC_PLAYLIST = "https://www.youtube.com/playlist?list=PLD6B222E02447DC07";
const BBC_INTRO = "https://www.youtube.com/watch?v=fdRmGvmeY1U";
// Inside a Claude artifact, embedded YouTube players are blocked; on your own website they work.
const CAN_EMBED = !(window.claude && claude.use);
const SYMBOLS = RAW.map(r => r[0]);
const SYM_SORTED = [...SYMBOLS].sort((a,b) => b.length - a.length);
function norm(s){ return s.replace(/g/g,"ɡ"); }
function tokenize(ipa){
  ipa = norm(ipa); const out = []; let i = 0;
  while (i < ipa.length) {
    let hit = null;
    for (const s of SYM_SORTED) if (ipa.startsWith(s, i)) { hit = s; break; }
    if (hit) { out.push({t:hit, s:true}); i += hit.length; }
    else { out.push({t:ipa[i], s:false}); i++; }
  }
  return out;
}
function hasSound(ipa, sym){ return tokenize(ipa).some(x => x.s && x.t === sym); }
function markIPA(ipa, sym){
  return "/" + tokenize(ipa).map(x => (x.s && x.t === sym) ? `<mark>${x.t}</mark>` : x.t).join("") + "/";
}

const IPA = RAW.map((r, idx) => {
  const [sym, g, how, bbc, words, contrast, pairs] = r;
  const ws = words.split(",").map(x => { const [w,i] = x.split("|"); return {w, ipa:i}; });
  const ps = pairs ? pairs.split(",").map(x => { const [a,b] = x.split("/"); return {a, b}; }) : [];
  const title = `English Pronunciation – ${GROUPS[g].en} - /${sym}/ - ` + bbc.map(w => `'${w}'`).join(", ");
  const id = BBC_VIDEO[sym];
  const sents = (SENTENCES[sym] || []).map(([raw, vi]) => ({
    raw, vi, text: raw.replace(/\*/g, ""),
    keys: (raw.match(/\*([A-Za-z']+)/g) || []).map(k => k.slice(1).toLowerCase().replace(/'/g, ""))
  }));
  return { key:"ipa" + idx, idx, sym, group:g, how, bbc, words:ws, contrast, pairs:ps, sents,
    video:{ title, id, url:"https://www.youtube.com/watch?v=" + id, embed:"https://www.youtube-nocookie.com/embed/" + id + "?rel=0" } };
});

/* ================= ORIGINAL ILOW COURSES ================= */
const COURSES = [
  { id:"english-basic", title:"English Basics", desc:"Alphabet, greetings, numbers, and simple sentences.", tags:["English","Beginner"], icon:"🌐", lessons:[
    { id:"en-1", title:"Alphabet & Pronunciation", content:"<p>The English alphabet has 26 letters. Learning correct pronunciation is the first step to speaking clearly.</p><h4>Vowels</h4><ul><li>A, E, I, O, U</li><li>Sometimes Y acts as a vowel</li></ul><p>👉 Học từng âm chi tiết trong mục <b>Khóa IPA</b>.</p>", example:"A - Apple /ˈæpl/\nB - Ball /bɔːl/\nC - Cat /kæt/" },
    { id:"en-2", title:"Greetings & Introductions", content:"<p>Learn how to say hello, introduce yourself, and ask simple questions in English.</p><h4>Common Phrases</h4><ul><li>Hello / Hi / Hey</li><li>Good morning / Good afternoon / Good evening</li><li>My name is...</li><li>Nice to meet you</li></ul>", example:"A: Hello, what's your name?\nB: I'm Anna. Nice to meet you." },
    { id:"en-3", title:"Numbers & Counting", content:"<p>Learn to count from 1 to 100 and use numbers in daily life.</p><h4>Basic Numbers</h4><ul><li>1 - one</li><li>2 - two</li><li>10 - ten</li><li>20 - twenty</li><li>100 - one hundred</li></ul>", example:"I have two brothers.\nShe is twenty years old." },
    { id:"en-4", title:"Simple Sentences", content:"<p>Build simple sentences using Subject + Verb + Object.</p><h4>Structure</h4><ul><li>I like apples.</li><li>She reads a book.</li><li>They play football.</li></ul>", example:"Subject + Verb + Object\nHe drinks coffee." }
  ]},
  { id:"grammar", title:"English Grammar", desc:"Tenses, articles, prepositions, and sentence structure.", tags:["Grammar","Intermediate"], icon:"📝", lessons:[
    { id:"gr-1", title:"Present Simple", content:"<p>Used for habits, facts, and routine actions.</p><h4>Formula</h4><p>Subject + verb (s/es for he/she/it)</p>", example:"I wake up at 7 AM.\nShe works in an office." },
    { id:"gr-2", title:"Present Continuous", content:"<p>Used for actions happening right now.</p><h4>Formula</h4><p>Subject + am/is/are + verb-ing</p>", example:"I am studying English.\nThey are playing football." },
    { id:"gr-3", title:"Past Simple", content:"<p>Used for finished actions in the past.</p><h4>Formula</h4><p>Subject + verb-ed (or irregular past form)</p>", example:"I visited London last year.\nShe bought a new car." },
    { id:"gr-4", title:"Articles: A, An, The", content:"<p>A/An for non-specific items, The for specific items.</p><h4>Rules</h4><ul><li>A before consonant sound</li><li>An before vowel sound</li><li>The for specific nouns</li></ul>", example:"I saw a cat.\nThe cat is black." }
  ]},
  { id:"vocab", title:"Vocabulary", desc:"Words by topic: food, travel, family, work, and more.", tags:["Vocabulary","All levels"], icon:"📚", lessons:[
    { id:"vo-1", title:"Food & Drink", content:"<p>Common words for food and beverages.</p><h4>Words</h4><ul><li>Apple, banana, bread</li><li>Water, coffee, tea</li><li>Rice, chicken, fish</li></ul>", example:"I eat an apple every day.\nShe drinks coffee in the morning." },
    { id:"vo-2", title:"Family", content:"<p>Words for family members and relationships.</p><h4>Words</h4><ul><li>Mother, father, sister, brother</li><li>Grandmother, grandfather</li><li>Uncle, aunt, cousin</li></ul>", example:"I have one sister and two brothers." },
    { id:"vo-3", title:"Travel", content:"<p>Useful words for traveling and holidays.</p><h4>Words</h4><ul><li>Airport, plane, ticket</li><li>Hotel, passport, suitcase</li><li>Map, beach, city</li></ul>", example:"I booked a hotel room.\nDon't forget your passport." },
    { id:"vo-4", title:"Work & Office", content:"<p>Vocabulary for workplace and business English.</p><h4>Words</h4><ul><li>Meeting, email, colleague</li><li>Manager, project, deadline</li><li>Computer, phone, desk</li></ul>", example:"I have a meeting at 3 PM.\nPlease send me an email." }
  ]},
  { id:"listening", title:"Listening & Speaking", desc:"Practice understanding and speaking English.", tags:["Listening","Speaking"], icon:"🎧", lessons:[
    { id:"ls-1", title:"Everyday Conversations", content:"<p>Listen to short dialogues and practice speaking aloud.</p><h4>Dialogue</h4><p>A: Where are you from?<br>B: I'm from Vietnam.<br>A: Nice to meet you!</p>", example:"Practice reading the dialogue out loud." },
    { id:"ls-2", title:"Ordering Food", content:"<p>Common phrases when ordering at a restaurant or cafe.</p><h4>Phrases</h4><ul><li>Can I see the menu, please?</li><li>I'd like to order...</li><li>Check, please.</li></ul>", example:"Waiter: Are you ready to order?\nCustomer: Yes, I'd like a sandwich, please." },
    { id:"ls-3", title:"Asking for Directions", content:"<p>How to ask and give directions in English.</p><h4>Phrases</h4><ul><li>Excuse me, where is...?</li><li>Turn left / Turn right</li><li>Go straight ahead</li></ul>", example:"A: Excuse me, where is the bank?\nB: Go straight, then turn left." },
    { id:"ls-4", title:"Phone Conversations", content:"<p>Common expressions for talking on the phone.</p><h4>Phrases</h4><ul><li>Hello, may I speak to...?</li><li>This is... speaking</li><li>Can I call you back?</li></ul>", example:"A: Hello, may I speak to John?\nB: This is John speaking." }
  ]}
];
const QUIZZES = [
  { id:"q1", title:"English Basics Quiz", questions:[
    { q:"How do you say hello in English?", options:["Goodbye","Hello","Thank you","Sorry"], answer:1 },
    { q:"Which is a vowel letter?", options:["B","A","Z","X"], answer:1 },
    { q:"What is 10 in English?", options:["ten","tenn","tin","ton"], answer:0 } ]},
  { id:"q2", title:"Grammar Quiz", questions:[
    { q:"Which sentence is correct?", options:["She go to school.","She goes to school.","She going school.","She to school."], answer:1 },
    { q:"Which is present continuous?", options:["I eat apple.","I am eating an apple.","I ate an apple.","I will eat."], answer:1 },
    { q:"Which article is correct?", options:["a apple","an apple","the apple","apple"], answer:1 } ]},
  { id:"q3", title:"Vocabulary Quiz", questions:[
    { q:"What does 'mother' mean?", options:["Father","Mom","Sister","Brother"], answer:1 },
    { q:"Which word is a drink?", options:["Bread","Coffee","Chicken","Rice"], answer:1 },
    { q:"What do you use at an airport?", options:["Passport","Spoon","Bed","Book"], answer:0 } ]},
  { id:"q4", title:"Listening Quiz", questions:[
    { q:"Where is she from? (Dialogue: I'm from Japan.)", options:["China","Japan","Korea","USA"], answer:1 },
    { q:"What phrase means asking for the menu?", options:["Check, please.","Can I see the menu, please?","I'd like to order.","Turn left."], answer:1 } ]}
];
const IPA_LESSONS = [
  { n:1, type:"intro",  title:"Cách phát âm" },
  { n:2, type:"video",  title:"Video mẫu BBC" },
  { n:3, type:"speak",  title:"Luyện nói – chấm điểm" },
  { n:4, type:"pairs",  title:"Cặp từ dễ nhầm" },
  { n:6, type:"sent",   title:"Mẫu câu" },
  { n:5, type:"test",   title:"Bài kiểm tra" }
];

