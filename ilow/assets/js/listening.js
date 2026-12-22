/* ================= LUYỆN NGHE =================
 lines: [người nói (số thứ tự trong speakers, hoặc null), câu tiếng Anh, nghĩa]
 q: câu hỏi [câu hỏi, [lựa chọn], đáp án, giải thích]
 words: "từ|IPA|loại|nghĩa|ví dụ|nghĩa ví dụ"
*/
var LISTENING = [
 { id:"a1-1", level:"A1", title:"Gia đình của Anna", kind:"Giới thiệu", icon:"👧", speakers:null,
   lines:[[null,"Hi, I'm Anna. I'm eight years old.","Chào, mình là Anna. Mình tám tuổi."],
          [null,"I live in a small house with my family.","Mình sống trong một ngôi nhà nhỏ cùng gia đình."],
          [null,"My dad is a doctor and my mum is a teacher.","Bố mình là bác sĩ còn mẹ là giáo viên."],
          [null,"I have one brother. His name is Tom.","Mình có một anh trai. Anh ấy tên là Tom."],
          [null,"We have a cat. She is black and white.","Nhà mình có một con mèo. Nó màu đen trắng."]],
   q:[["What is Anna's dad's job?",["a teacher","a doctor","a driver"],1,"“My dad is a doctor.”"],
      ["How many brothers does Anna have?",["one","two","none"],0,"“I have one brother.”"],
      ["What colour is the cat?",["black and white","brown","orange"],0,"“She is black and white.”"]],
   words:`house|haʊs|n|ngôi nhà|I live in a small house.|Tôi sống trong một ngôi nhà nhỏ.
family|ˈfæməli|n|gia đình|I love my family.|Tôi yêu gia đình mình.
doctor|ˈdɒktə|n|bác sĩ|My dad is a doctor.|Bố tôi là bác sĩ.
teacher|ˈtiːtʃə|n|giáo viên|My mum is a teacher.|Mẹ tôi là giáo viên.
name|neɪm|n|tên|What's your name?|Bạn tên là gì?
small|smɔːl|adj|nhỏ|It's a small cat.|Đó là một con mèo nhỏ.` },
 { id:"a1-2", level:"A1", title:"Ở quán cà phê", kind:"Hội thoại", icon:"☕", speakers:["Staff","Customer"],
   lines:[[0,"Hello! What would you like?","Xin chào! Bạn muốn dùng gì?"],
          [1,"A cup of tea, please.","Cho tôi một tách trà."],
          [0,"Milk and sugar?","Có sữa và đường không?"],
          [1,"Just milk, please.","Chỉ sữa thôi."],
          [0,"Anything to eat?","Bạn có ăn gì không?"],
          [1,"Yes, a chocolate cake, please.","Có, cho tôi một bánh sô-cô-la."],
          [0,"That's four pounds fifty.","Của bạn bốn bảng năm mươi."],
          [1,"Here you are. Thank you!","Đây ạ. Cảm ơn!"]],
   q:[["What drink does the customer order?",["coffee","tea","juice"],1,"“A cup of tea, please.”"],
      ["Does the customer want sugar?",["Yes","No","Two spoons"],1,"“Just milk, please.” – chỉ sữa, không đường."],
      ["How much is it?",["£4.50","£5.40","£4.15"],0,"“four pounds fifty” = £4.50"]],
   words:`tea|tiː|n|trà|A cup of tea, please.|Cho tôi một tách trà.
milk|mɪlk|n|sữa|Just milk, please.|Chỉ sữa thôi.
sugar|ˈʃʊɡə|n|đường|No sugar, thanks.|Không đường, cảm ơn.
cake|keɪk|n|bánh ngọt|This cake is delicious.|Bánh này ngon quá.
pound|paʊnd|n|bảng Anh|It's five pounds.|Nó giá năm bảng.
anything|ˈeniθɪŋ|pron|bất cứ thứ gì|Anything else?|Còn gì nữa không?` },
 { id:"a1-3", level:"A1", title:"Một ngày của Minh", kind:"Kể chuyện", icon:"🚲", speakers:null,
   lines:[[null,"Minh gets up at six o'clock every morning.","Minh dậy lúc sáu giờ mỗi sáng."],
          [null,"He has rice and eggs for breakfast.","Cậu ấy ăn sáng bằng cơm và trứng."],
          [null,"He goes to school by bike.","Cậu ấy đi học bằng xe đạp."],
          [null,"His favourite subject is English.","Môn học yêu thích của cậu ấy là tiếng Anh."],
          [null,"After school, he plays football with his friends.","Sau giờ học, cậu ấy đá bóng với bạn bè."],
          [null,"In the evening, he does his homework and watches TV.","Buổi tối, cậu ấy làm bài tập và xem tivi."],
          [null,"He goes to bed at ten.","Cậu ấy đi ngủ lúc mười giờ."]],
   q:[["How does Minh go to school?",["by bus","by bike","on foot"],1,"“He goes to school by bike.”"],
      ["What is his favourite subject?",["Maths","English","Music"],1,"“His favourite subject is English.”"],
      ["What time does he go to bed?",["at nine","at ten","at eleven"],1,"“He goes to bed at ten.”"]],
   words:`get up|ɡet ˈʌp|phr v|thức dậy|I get up at six.|Tôi dậy lúc sáu giờ.
breakfast|ˈbrekfəst|n|bữa sáng|What's for breakfast?|Bữa sáng có gì?
subject|ˈsʌbdʒɪkt|n|môn học|Maths is my favourite subject.|Toán là môn tôi thích nhất.
favourite|ˈfeɪvərɪt|adj|yêu thích|Blue is my favourite colour.|Xanh là màu tôi thích nhất.
homework|ˈhəʊmwɜːk|n|bài tập về nhà|I do my homework after dinner.|Tôi làm bài tập sau bữa tối.
evening|ˈiːvnɪŋ|n|buổi tối|See you this evening!|Hẹn gặp tối nay nhé!` },

 { id:"a2-1", level:"A2", title:"Kỳ nghỉ ở Đà Nẵng", kind:"Kể chuyện", icon:"🏖️", speakers:null,
   lines:[[null,"Last summer, my family went to Da Nang for a week.","Hè năm ngoái, gia đình tôi đi Đà Nẵng một tuần."],
          [null,"We stayed in a hotel near the beach.","Chúng tôi ở một khách sạn gần biển."],
          [null,"Every morning, we swam in the sea.","Sáng nào chúng tôi cũng bơi ở biển."],
          [null,"One day, we visited the Marble Mountains and took lots of photos.","Một hôm, chúng tôi thăm Ngũ Hành Sơn và chụp rất nhiều ảnh."],
          [null,"The food was delicious, especially the seafood.","Đồ ăn rất ngon, đặc biệt là hải sản."],
          [null,"On the last day, it rained, so we went shopping.","Ngày cuối trời mưa nên chúng tôi đi mua sắm."],
          [null,"It was the best holiday ever!","Đó là kỳ nghỉ tuyệt nhất từ trước tới nay!"]],
   q:[["How long did they stay in Da Nang?",["a weekend","a week","a month"],1,"“for a week”"],
      ["Where did they stay?",["with friends","in a hotel near the beach","in the city centre"],1,"“We stayed in a hotel near the beach.”"],
      ["What happened on the last day?",["it rained","they swam all day","they flew home early"],0,"“On the last day, it rained, so we went shopping.”"]],
   words:`stay|steɪ|v|ở, lưu trú|We stayed in a hotel.|Chúng tôi ở khách sạn.
beach|biːtʃ|n|bãi biển|Let's go to the beach.|Đi biển đi.
visit|ˈvɪzɪt|v|thăm|We visited my grandparents.|Chúng tôi thăm ông bà.
seafood|ˈsiːfuːd|n|hải sản|I love seafood.|Tôi rất thích hải sản.
especially|ɪˈspeʃəli|adv|đặc biệt là|I like fruit, especially mango.|Tôi thích trái cây, đặc biệt là xoài.
holiday|ˈhɒlədeɪ|n|kỳ nghỉ|Have a nice holiday!|Chúc kỳ nghỉ vui vẻ!` },
 { id:"a2-2", level:"A2", title:"Gọi điện đặt bàn", kind:"Hội thoại", icon:"📞", speakers:["Restaurant","Lan"],
   lines:[[0,"Good afternoon, Luna Restaurant. How can I help you?","Chào buổi chiều, nhà hàng Luna xin nghe. Tôi giúp gì được ạ?"],
          [1,"Hi, I'd like to book a table for Saturday evening, please.","Chào bạn, tôi muốn đặt bàn tối thứ Bảy."],
          [0,"Of course. For how many people?","Vâng. Cho bao nhiêu người ạ?"],
          [1,"Four people, at seven o'clock.","Bốn người, lúc bảy giờ."],
          [0,"Let me check. Sorry, seven o'clock is full. Is half past seven OK?","Để tôi kiểm tra. Xin lỗi, bảy giờ đã kín chỗ. Bảy rưỡi được không ạ?"],
          [1,"Yes, that's fine.","Vâng, được."],
          [0,"Can I have your name and phone number?","Cho tôi xin tên và số điện thoại?"],
          [1,"It's Lan Tran, and my number is oh nine one two, three four five, six seven eight.","Tôi là Lan Trần, số của tôi là 0912 345 678."],
          [0,"Great. See you on Saturday!","Tuyệt. Hẹn gặp bạn thứ Bảy!"]],
   q:[["Which day is the booking for?",["Friday","Saturday","Sunday"],1,"“Saturday evening”"],
      ["How many people?",["two","four","six"],1,"“Four people”"],
      ["What time is the table booked for?",["7:00","7:30","8:00"],1,"Bảy giờ kín chỗ nên đổi sang “half past seven” = 7:30."]],
   words:`book|bʊk|v|đặt (chỗ)|I'd like to book a table.|Tôi muốn đặt bàn.
check|tʃek|v|kiểm tra|Let me check.|Để tôi kiểm tra.
full|fʊl|adj|kín chỗ, đầy|Sorry, we're full tonight.|Xin lỗi, tối nay hết chỗ.
half past|ˌhɑːf ˈpɑːst|phr|rưỡi (giờ)|It's half past seven.|Bây giờ là bảy rưỡi.
number|ˈnʌmbə|n|số|What's your phone number?|Số điện thoại của bạn là gì?
evening|ˈiːvnɪŋ|n|buổi tối|on Saturday evening|vào tối thứ Bảy` },
 { id:"a2-3", level:"A2", title:"Thông báo ở nhà ga", kind:"Thông báo", icon:"🚉", speakers:null,
   lines:[[null,"Good morning, passengers.","Xin chào quý hành khách."],
          [null,"The nine fifteen train to Manchester is delayed by twenty minutes.","Chuyến tàu 9 giờ 15 đi Manchester bị trễ hai mươi phút."],
          [null,"We are sorry for any inconvenience.","Chúng tôi xin lỗi vì sự bất tiện này."],
          [null,"The train will now leave from platform four, not platform two.","Tàu sẽ khởi hành từ sân ga số bốn, không phải số hai."],
          [null,"Passengers for Liverpool, please change at Crewe.","Hành khách đi Liverpool vui lòng đổi tàu ở Crewe."],
          [null,"Please keep your bags with you at all times. Thank you.","Vui lòng luôn giữ hành lý bên mình. Xin cảm ơn."]],
   q:[["How late is the train?",["15 minutes","20 minutes","2 hours"],1,"“delayed by twenty minutes”"],
      ["Which platform will the train leave from?",["two","four","nine"],1,"“platform four, not platform two”"],
      ["What should passengers for Liverpool do?",["stay on the train","change at Crewe","take a bus"],1,"“please change at Crewe”"]],
   words:`passenger|ˈpæsɪndʒə|n|hành khách|All passengers, please board now.|Mời hành khách lên tàu.
delayed|dɪˈleɪd|adj|bị trễ|My flight is delayed.|Chuyến bay của tôi bị trễ.
platform|ˈplætfɔːm|n|sân ga|The train leaves from platform 4.|Tàu chạy từ sân ga 4.
inconvenience|ˌɪnkənˈviːniəns|n|sự bất tiện|Sorry for the inconvenience.|Xin lỗi vì sự bất tiện.
change|tʃeɪndʒ|v|đổi (tàu, xe)|Change at the next station.|Đổi tàu ở ga tới.
at all times|ət ˌɔːl ˈtaɪmz|phr|lúc nào cũng|Keep your ticket with you at all times.|Luôn giữ vé bên mình.` },

 { id:"b1-1", level:"B1", title:"Làm việc ở nhà: lợi và hại", kind:"Ý kiến", icon:"💻", speakers:null,
   lines:[[null,"Since the pandemic, many people have started working from home.","Từ sau đại dịch, nhiều người bắt đầu làm việc ở nhà."],
          [null,"I've been doing it for three years now, and I have mixed feelings about it.","Tôi đã làm vậy được ba năm, và tôi có cảm xúc lẫn lộn."],
          [null,"On the one hand, I don't have to commute, so I save about two hours a day.","Một mặt, tôi không phải đi lại, nên tiết kiệm khoảng hai tiếng mỗi ngày."],
          [null,"I can also organise my time more flexibly.","Tôi cũng sắp xếp thời gian linh hoạt hơn."],
          [null,"On the other hand, I sometimes feel lonely, and it's hard to separate work from my private life.","Mặt khác, đôi khi tôi thấy cô đơn và khó tách công việc khỏi đời sống riêng."],
          [null,"My solution is to go to a co-working space twice a week.","Giải pháp của tôi là đến không gian làm việc chung hai lần một tuần."],
          [null,"That way, I get the best of both worlds.","Bằng cách đó, tôi được cả đôi đường."]],
   q:[["How long has the speaker worked from home?",["two years","three years","since last month"],1,"“for three years now”"],
      ["What is the main advantage mentioned first?",["a higher salary","no commuting","more meetings"],1,"“I don't have to commute, so I save about two hours a day.”"],
      ["What is the speaker's solution to loneliness?",["moving to a new city","going to a co-working space twice a week","getting a pet"],1,"“go to a co-working space twice a week”"]],
   words:`commute|kəˈmjuːt|v|đi lại (đi làm)|I commute by bus every day.|Ngày nào tôi cũng đi làm bằng xe buýt.
flexibly|ˈfleksəbli|adv|một cách linh hoạt|We can work flexibly.|Chúng tôi có thể làm việc linh hoạt.
lonely|ˈləʊnli|adj|cô đơn|She felt lonely in the new city.|Cô ấy thấy cô đơn ở thành phố mới.
separate|ˈsepəreɪt|v|tách biệt|Separate work from your private life.|Hãy tách công việc khỏi đời tư.
solution|səˈluːʃn|n|giải pháp|We need a better solution.|Chúng ta cần giải pháp tốt hơn.
the best of both worlds|ðə ˌbest əv ˌbəʊθ ˈwɜːldz|idiom|được cả đôi đường|Part-time study gives you the best of both worlds.|Học bán thời gian giúp bạn được cả đôi đường.` },
 { id:"b1-2", level:"B1", title:"Mất ngủ – ở phòng khám", kind:"Hội thoại", icon:"😴", speakers:["Doctor","Patient"],
   lines:[[0,"So, what brings you here today?","Hôm nay bạn đến khám vì việc gì?"],
          [1,"I've been having trouble sleeping for about a month.","Tôi bị khó ngủ khoảng một tháng nay."],
          [0,"I see. Do you drink coffee in the afternoon?","Tôi hiểu. Bạn có uống cà phê buổi chiều không?"],
          [1,"Well, I usually have two or three cups after lunch.","À, tôi thường uống hai ba tách sau bữa trưa."],
          [0,"That might be part of the problem. Caffeine can stay in your body for up to eight hours.","Đó có thể là một phần nguyên nhân. Caffeine có thể ở trong cơ thể tới tám tiếng."],
          [1,"Really? I had no idea.","Thật ạ? Tôi không hề biết."],
          [0,"I'd suggest cutting down and avoiding screens for an hour before bed. If things don't improve in two weeks, come back and see me.","Tôi khuyên bạn uống ít lại và tránh màn hình một tiếng trước khi ngủ. Nếu hai tuần không đỡ thì quay lại gặp tôi."]],
   q:[["What is the patient's problem?",["headaches","trouble sleeping","a stomach ache"],1,"“I've been having trouble sleeping”"],
      ["How long can caffeine stay in the body?",["up to two hours","up to five hours","up to eight hours"],2,"“for up to eight hours”"],
      ["What does the doctor advise?",["taking sleeping pills","drinking less coffee and avoiding screens before bed","exercising at night"],1,"“cutting down and avoiding screens for an hour before bed”"]],
   words:`trouble|ˈtrʌbl|n|khó khăn, rắc rối|I have trouble sleeping.|Tôi bị khó ngủ.
caffeine|ˈkæfiːn|n|cafein|Tea also contains caffeine.|Trà cũng có cafein.
suggest|səˈdʒest|v|đề nghị, khuyên|I suggest taking a break.|Tôi đề nghị nghỉ một chút.
cut down|ˌkʌt ˈdaʊn|phr v|cắt giảm|Try to cut down on sugar.|Hãy cố giảm đường.
avoid|əˈvɔɪd|v|tránh|Avoid screens before bed.|Tránh màn hình trước khi ngủ.
improve|ɪmˈpruːv|v|cải thiện|Your English will improve.|Tiếng Anh của bạn sẽ tiến bộ.` },
 { id:"b1-3", level:"B1", title:"Tin ngắn: công viên mới", kind:"Tin tức", icon:"🌳", speakers:null,
   lines:[[null,"The city council has announced plans to turn an old car park into a green space.","Hội đồng thành phố công bố kế hoạch biến một bãi đỗ xe cũ thành không gian xanh."],
          [null,"The new park, which will open next spring, will include a children's playground, a small lake and over three hundred trees.","Công viên mới, mở cửa vào mùa xuân năm sau, sẽ có sân chơi trẻ em, một hồ nhỏ và hơn ba trăm cây xanh."],
          [null,"Local residents have welcomed the news, saying the area badly needs more nature.","Người dân địa phương hoan nghênh tin này, cho rằng khu vực rất cần thêm thiên nhiên."],
          [null,"However, some shop owners are worried about losing parking spaces for their customers.","Tuy nhiên, một số chủ cửa hàng lo mất chỗ đỗ xe cho khách."],
          [null,"The council says a new car park will be built nearby.","Hội đồng cho biết một bãi đỗ xe mới sẽ được xây gần đó."]],
   q:[["What will the park replace?",["an old car park","a shopping centre","a school"],0,"“turn an old car park into a green space”"],
      ["When will the park open?",["this summer","next spring","in two years"],1,"“which will open next spring”"],
      ["Why are some shop owners worried?",["noise","losing parking spaces","higher rent"],1,"“worried about losing parking spaces”"]],
   words:`council|ˈkaʊnsl|n|hội đồng (thành phố)|The council built a new library.|Hội đồng xây thư viện mới.
announce|əˈnaʊns|v|thông báo, công bố|They announced the results.|Họ công bố kết quả.
resident|ˈrezɪdənt|n|cư dân|Local residents are happy.|Cư dân địa phương rất vui.
welcome|ˈwelkəm|v|hoan nghênh|We welcome your ideas.|Chúng tôi hoan nghênh ý kiến của bạn.
badly|ˈbædli|adv|rất (cần)|The house badly needs painting.|Ngôi nhà rất cần sơn lại.
nearby|ˌnɪəˈbaɪ|adv|gần đó|Is there a bank nearby?|Gần đây có ngân hàng không?` },

 { id:"b2-1", level:"B2", title:"Podcast: xây dựng thói quen", kind:"Podcast", icon:"🎙️", speakers:null,
   lines:[[null,"Most of us believe that motivation is what drives change, but research suggests otherwise.","Hầu hết chúng ta tin động lực tạo ra thay đổi, nhưng nghiên cứu cho thấy điều ngược lại."],
          [null,"Motivation tends to fluctuate, so relying on it is a recipe for disappointment.","Động lực thường lên xuống thất thường, nên dựa vào nó dễ dẫn tới thất vọng."],
          [null,"Instead, psychologists recommend designing your environment so that good habits require less effort.","Thay vào đó, các nhà tâm lý khuyên hãy thiết kế môi trường để thói quen tốt cần ít nỗ lực hơn."],
          [null,"If you want to read more, for example, leave a book on your pillow rather than on a shelf.","Ví dụ muốn đọc nhiều hơn, hãy để sách trên gối thay vì trên kệ."],
          [null,"Small, consistent actions, repeated until they become automatic, are far more powerful than occasional bursts of enthusiasm.","Những hành động nhỏ, đều đặn, lặp lại tới khi thành tự động, mạnh hơn nhiều so với những lúc hăng hái nhất thời."]],
   q:[["What is the main idea?",["Motivation is all you need.","Design your environment to make good habits easier.","Habits cannot really change."],1,"Nói rằng nên “designing your environment so that good habits require less effort”."],
      ["What is the book example?",["Buy more books.","Leave a book on your pillow.","Only read at weekends."],1,"“leave a book on your pillow rather than on a shelf”"],
      ["According to the speaker, occasional bursts of enthusiasm are…",["less powerful than small consistent actions","the key to success","recommended by psychologists"],0,"“far more powerful than occasional bursts of enthusiasm” – hành động nhỏ đều đặn mạnh hơn."]],
   words:`fluctuate|ˈflʌktʃueɪt|v|dao động, lên xuống|Prices fluctuate every week.|Giá cả lên xuống hằng tuần.
rely on|rɪˈlaɪ ɒn|phr v|dựa vào|Don't rely on luck.|Đừng dựa vào may mắn.
a recipe for disaster|ə ˈresəpi fə dɪˈzɑːstə|idiom|công thức dẫn tới thảm họa|No plan is a recipe for disaster.|Không có kế hoạch là dễ hỏng việc.
consistent|kənˈsɪstənt|adj|đều đặn, nhất quán|Be consistent with your practice.|Hãy luyện tập đều đặn.
automatic|ˌɔːtəˈmætɪk|adj|tự động|Driving becomes automatic.|Lái xe dần trở thành phản xạ.
burst|bɜːst|n|cơn, đợt bùng lên|a burst of energy|một đợt năng lượng bùng lên` },
 { id:"b2-2", level:"B2", title:"Phỏng vấn: du lịch có trách nhiệm", kind:"Phỏng vấn", icon:"🌍", speakers:["Host","Expert"],
   lines:[[0,"Overtourism has become a real problem in many cities. What can travellers do about it?","Quá tải du lịch đã thành vấn đề ở nhiều thành phố. Du khách có thể làm gì?"],
          [1,"Well, one simple step is to travel outside peak season. Prices are lower, and you're not adding to the crowds.","Một bước đơn giản là đi ngoài mùa cao điểm. Giá rẻ hơn và bạn không làm đông thêm."],
          [0,"Some people argue that tourism brings much-needed money to local communities.","Có người cho rằng du lịch mang lại nguồn tiền rất cần cho cộng đồng địa phương."],
          [1,"That's true, but only if the money actually stays there. Staying in locally owned guesthouses and eating at family-run restaurants makes a big difference.","Đúng, nhưng chỉ khi tiền thật sự ở lại đó. Ở nhà nghỉ của người địa phương và ăn ở quán gia đình tạo khác biệt lớn."],
          [0,"So it's not about travelling less, but travelling better?","Vậy vấn đề không phải đi ít hơn, mà là đi tốt hơn?"],
          [1,"Exactly. Being a responsible traveller doesn't mean giving up holidays.","Chính xác. Làm du khách có trách nhiệm không có nghĩa là bỏ đi du lịch."]],
   q:[["What is the expert's first tip?",["Stay at home.","Travel outside peak season.","Only visit big cities."],1,"“travel outside peak season”"],
      ["Tourism money helps local people only if…",["prices are high","it stays in the community","tourists spend more"],1,"“only if the money actually stays there”"],
      ["What is the expert's overall view?",["Travel less.","Travel better.","Stop flying."],1,"“not about travelling less, but travelling better” – “Exactly.”"]],
   words:`overtourism|ˌəʊvəˈtʊərɪzəm|n|quá tải du lịch|Venice suffers from overtourism.|Venice chịu cảnh quá tải du lịch.
peak season|ˈpiːk ˌsiːzn|n|mùa cao điểm|Hotels are expensive in peak season.|Mùa cao điểm khách sạn đắt.
community|kəˈmjuːnəti|n|cộng đồng|The local community is very friendly.|Cộng đồng địa phương rất thân thiện.
locally owned|ˌləʊkəli ˈəʊnd|adj|do người địa phương sở hữu|a locally owned café|một quán cà phê của người địa phương
family-run|ˌfæməli ˈrʌn|adj|do gia đình điều hành|a family-run restaurant|một nhà hàng gia đình
responsible|rɪˈspɒnsəbl|adj|có trách nhiệm|Be a responsible traveller.|Hãy là du khách có trách nhiệm.` },
 { id:"b2-3", level:"B2", title:"Bài giảng: vì sao ta hay quên", kind:"Bài giảng", icon:"🧠", speakers:null,
   lines:[[null,"Why do we forget things so quickly?","Vì sao chúng ta quên nhanh đến vậy?"],
          [null,"In the 1880s, the psychologist Hermann Ebbinghaus tested his own memory and discovered what is now called the forgetting curve.","Vào thập niên 1880, nhà tâm lý học Hermann Ebbinghaus tự kiểm tra trí nhớ của mình và phát hiện ra cái nay gọi là đường cong lãng quên."],
          [null,"He found that we lose a large part of new information within the first day unless we review it.","Ông thấy rằng ta mất phần lớn thông tin mới ngay trong ngày đầu nếu không ôn lại."],
          [null,"The good news is that each time we revisit the material, the curve becomes less steep.","Tin tốt là mỗi lần ôn lại, đường cong trở nên thoải hơn."],
          [null,"This is the principle behind spaced repetition, the method used by many language learning apps, including the flashcards you've been using here.","Đây là nguyên lý của lặp lại ngắt quãng, phương pháp nhiều ứng dụng học ngôn ngữ dùng, kể cả thẻ từ bạn đang dùng ở đây."]],
   q:[["Who discovered the forgetting curve?",["a language teacher","the psychologist Hermann Ebbinghaus","an app developer"],1,"“the psychologist Hermann Ebbinghaus”"],
      ["When do we lose most new information?",["within the first day","after a year","never"],0,"“within the first day unless we review it”"],
      ["Why does spaced repetition work?",["Reviewing makes us forget more slowly.","You study for many hours at once.","You never need to review."],0,"“each time we revisit the material, the curve becomes less steep”"]],
   words:`forgetting curve|fəˈɡetɪŋ kɜːv|n|đường cong lãng quên|Review to beat the forgetting curve.|Ôn tập để thắng đường cong lãng quên.
discover|dɪˈskʌvə|v|khám phá, phát hiện|Scientists discovered a new planet.|Các nhà khoa học phát hiện một hành tinh mới.
review|rɪˈvjuː|v|ôn lại|Review your notes every day.|Ôn lại ghi chép mỗi ngày.
steep|stiːp|adj|dốc|The hill is very steep.|Ngọn đồi rất dốc.
principle|ˈprɪnsəpl|n|nguyên lý, nguyên tắc|the basic principle|nguyên lý cơ bản
spaced repetition|ˌspeɪst ˌrepəˈtɪʃn|n|lặp lại ngắt quãng|Spaced repetition helps you remember words.|Lặp lại ngắt quãng giúp nhớ từ.` },

 { id:"c1-1", level:"C1", title:"Tranh luận: AI trong giáo dục", kind:"Tranh luận", icon:"🤖", speakers:null,
   lines:[[null,"Proponents of artificial intelligence in education argue that it can offer every student a personal tutor, adapting to their pace and pinpointing gaps in their understanding.","Người ủng hộ AI trong giáo dục cho rằng nó có thể cho mỗi học sinh một gia sư riêng, theo nhịp độ của các em và chỉ ra chính xác chỗ hổng kiến thức."],
          [null,"Critics, however, caution that over-reliance on such tools may erode the very skills education is meant to develop: perseverance, critical thinking and the ability to tolerate not knowing the answer straight away.","Tuy nhiên, người phản đối cảnh báo việc lệ thuộc quá mức có thể bào mòn chính những kỹ năng giáo dục cần phát triển: sự kiên trì, tư duy phản biện và khả năng chấp nhận chưa biết ngay đáp án."],
          [null,"Perhaps the most compelling position lies somewhere in between: treating AI as a scaffold that is gradually removed as learners become more independent, rather than as a permanent crutch.","Có lẽ quan điểm thuyết phục nhất nằm ở giữa: coi AI như giàn giáo được tháo dần khi người học tự lập hơn, chứ không phải chiếc nạng dùng mãi."]],
   q:[["What do proponents say AI can do?",["replace schools","act as a personal tutor","make exams easier"],1,"“offer every student a personal tutor”"],
      ["What are critics worried about?",["the cost","weakening skills such as perseverance","AI being too slow"],1,"“erode the very skills … perseverance, critical thinking…”"],
      ["What position does the speaker find most convincing?",["Ban AI.","Use AI as temporary support.","Rely on AI completely."],1,"“a scaffold that is gradually removed … rather than as a permanent crutch”"]],
   words:`proponent|prəˈpəʊnənt|n|người ủng hộ|a proponent of online learning|người ủng hộ học trực tuyến
pinpoint|ˈpɪnpɔɪnt|v|xác định chính xác|We pinpointed the problem.|Chúng tôi xác định chính xác vấn đề.
erode|ɪˈrəʊd|v|bào mòn|Lies erode trust.|Dối trá bào mòn niềm tin.
perseverance|ˌpɜːsɪˈvɪərəns|n|sự kiên trì|Learning a language takes perseverance.|Học ngoại ngữ cần kiên trì.
compelling|kəmˈpelɪŋ|adj|thuyết phục, hấp dẫn|a compelling argument|một lập luận thuyết phục
crutch|krʌtʃ|n|cái nạng; chỗ dựa (nghĩa bóng)|Don't use your phone as a crutch.|Đừng dựa dẫm vào điện thoại.` },
 { id:"c1-2", level:"C1", title:"Kể chuyện: những tuần đầu ở Edinburgh", kind:"Kể chuyện", icon:"🏴", speakers:null,
   lines:[[null,"When I first moved to Edinburgh, I was completely out of my depth.","Khi mới chuyển đến Edinburgh, tôi hoàn toàn bị choáng ngợp."],
          [null,"Everyone seemed to speak at a hundred miles an hour, and the accent threw me off.","Ai cũng như nói nhanh như gió, và giọng địa phương làm tôi lúng túng."],
          [null,"For the first few weeks I kept my head down and barely said a word in seminars.","Mấy tuần đầu tôi cứ lặng lẽ và hầu như không nói câu nào trong các buổi thảo luận."],
          [null,"The turning point came when a classmate invited me to a ceilidh, a traditional Scottish dance.","Bước ngoặt đến khi một bạn cùng lớp mời tôi đến ceilidh, một buổi khiêu vũ truyền thống Scotland."],
          [null,"I had two left feet, but nobody cared; they just laughed with me.","Tôi nhảy vụng về, nhưng chẳng ai bận tâm, họ chỉ cười cùng tôi."],
          [null,"By the end of the night I'd made more friends than in the whole previous month.","Hết buổi tối tôi đã có nhiều bạn hơn cả tháng trước cộng lại."],
          [null,"Looking back, it taught me that fluency comes from being willing to make a fool of yourself.","Nhìn lại, điều đó dạy tôi rằng sự trôi chảy đến từ việc dám làm mình trông ngốc nghếch."]],
   q:[["How did the speaker feel at first?",["confident","out of her depth","bored"],1,"“I was completely out of my depth.”"],
      ["What was the turning point?",["an exam","a traditional dance party","a job interview"],1,"“a ceilidh, a traditional Scottish dance”"],
      ["What lesson did the speaker learn?",["Study more grammar.","Being willing to make mistakes builds fluency.","Avoid seminars."],1,"“fluency comes from being willing to make a fool of yourself”"]],
   words:`out of one's depth|ˌaʊt əv wʌnz ˈdepθ|idiom|quá sức, bị choáng ngợp|I felt out of my depth at the meeting.|Tôi thấy quá sức trong cuộc họp.
throw someone off|ˌθrəʊ ˈsʌmwʌn ɒf|phr v|làm ai bối rối|The question threw me off.|Câu hỏi làm tôi bối rối.
keep one's head down|ˌkiːp wʌnz ˌhed ˈdaʊn|idiom|lặng lẽ, tránh chú ý|He kept his head down and worked.|Anh ấy lặng lẽ làm việc.
turning point|ˈtɜːnɪŋ pɔɪnt|n|bước ngoặt|That trip was a turning point.|Chuyến đi đó là một bước ngoặt.
have two left feet|hæv ˌtuː ˌleft ˈfiːt|idiom|vụng về (khi nhảy)|I can't dance – I've got two left feet.|Tôi không biết nhảy, vụng lắm.
make a fool of oneself|ˌmeɪk ə ˈfuːl əv wʌnˈself|idiom|làm trò cười, trông ngốc|Don't be afraid to make a fool of yourself.|Đừng sợ trông ngốc nghếch.` },
 { id:"c1-3", level:"C1", title:"Bản tin kinh tế", kind:"Tin tức", icon:"📈", speakers:null,
   lines:[[null,"Inflation eased for the third consecutive month in October, falling to 3.1 percent, according to figures released this morning.","Theo số liệu công bố sáng nay, lạm phát tháng Mười giảm tháng thứ ba liên tiếp, xuống 3,1%."],
          [null,"The decline was largely driven by lower energy prices, although food costs remained stubbornly high.","Mức giảm chủ yếu nhờ giá năng lượng thấp hơn, dù giá thực phẩm vẫn cao dai dẳng."],
          [null,"Analysts say the data strengthens the case for the central bank to hold interest rates steady at its next meeting, rather than raising them further.","Giới phân tích cho rằng số liệu này củng cố khả năng ngân hàng trung ương giữ nguyên lãi suất ở cuộc họp tới, thay vì tăng thêm."],
          [null,"Nevertheless, they warn that household budgets are still under considerable strain, as wages have only recently begun to catch up with rising prices.","Tuy vậy, họ cảnh báo ngân sách gia đình vẫn chịu áp lực lớn, vì lương mới chỉ bắt đầu theo kịp giá cả."]],
   q:[["What happened to inflation in October?",["It rose to 3.1%.","It fell to 3.1%.","It stayed at 3%."],1,"“eased … falling to 3.1 percent”"],
      ["What mainly caused the fall?",["lower energy prices","higher wages","cheaper food"],0,"“largely driven by lower energy prices”"],
      ["What do analysts expect the central bank to do?",["raise interest rates","keep interest rates the same","cut rates sharply"],1,"“hold interest rates steady”"]],
   words:`consecutive|kənˈsekjətɪv|adj|liên tiếp|for the third consecutive year|năm thứ ba liên tiếp
decline|dɪˈklaɪn|n|sự sụt giảm|a sharp decline in sales|doanh số sụt mạnh
stubbornly|ˈstʌbənli|adv|dai dẳng, cứng đầu|Prices remain stubbornly high.|Giá vẫn cao dai dẳng.
interest rate|ˈɪntrəst reɪt|n|lãi suất|The bank raised interest rates.|Ngân hàng tăng lãi suất.
under strain|ˌʌndə ˈstreɪn|phr|chịu áp lực|Hospitals are under strain.|Bệnh viện đang quá tải.
catch up with|ˌkætʃ ˈʌp wɪð|phr v|theo kịp|I need to catch up with my work.|Tôi cần theo kịp công việc.` },

 { id:"c2-1", level:"C2", title:"Tiểu luận: ý nghĩa của im lặng", kind:"Tiểu luận", icon:"🤫", speakers:null,
   lines:[[null,"We tend to regard silence as an absence, a gap waiting to be filled.","Ta thường xem im lặng là sự vắng mặt, một khoảng trống chờ được lấp đầy."],
          [null,"Yet in many cultures, silence is anything but empty.","Thế nhưng ở nhiều nền văn hóa, im lặng hoàn toàn không trống rỗng."],
          [null,"In Finland or Japan, a pause in conversation may signal respect or careful thought, whereas in more talkative cultures the same pause might be read as awkwardness or even hostility.","Ở Phần Lan hay Nhật, một quãng lặng trong hội thoại có thể thể hiện sự tôn trọng hoặc suy nghĩ kỹ, trong khi ở những nền văn hóa nói nhiều, cùng quãng lặng đó có thể bị hiểu là ngượng ngùng, thậm chí thù địch."],
          [null,"It is not so much that some people value silence more; rather, they interpret it through an entirely different lens.","Không hẳn là một số người coi trọng im lặng hơn, mà là họ nhìn nó qua một lăng kính hoàn toàn khác."],
          [null,"Misreading these cues can quietly undermine relationships, which is why intercultural competence involves learning to listen not only to words, but to the spaces between them.","Hiểu sai những tín hiệu này có thể âm thầm làm xói mòn các mối quan hệ, vì vậy năng lực liên văn hóa bao gồm việc học lắng nghe không chỉ lời nói mà cả những khoảng lặng giữa chúng."]],
   q:[["In Finland or Japan, a pause may signal…",["anger","respect or careful thought","boredom"],1,"“may signal respect or careful thought”"],
      ["What is the key point about silence?",["Some cultures dislike talking.","Cultures interpret silence differently.","Silence is always awkward."],1,"“they interpret it through an entirely different lens”"],
      ["Intercultural competence involves…",["speaking more","listening to pauses as well as words","avoiding silence"],1,"“listen not only to words, but to the spaces between them”"]],
   words:`absence|ˈæbsəns|n|sự vắng mặt|in the absence of evidence|khi không có bằng chứng
anything but|ˈeniθɪŋ bʌt|phr|hoàn toàn không|The test was anything but easy.|Bài kiểm tra chẳng dễ chút nào.
hostility|hɒˈstɪləti|n|sự thù địch|He spoke without hostility.|Anh ấy nói không chút thù địch.
lens|lenz|n|lăng kính (cách nhìn)|through a historical lens|qua lăng kính lịch sử
cue|kjuː|n|tín hiệu, gợi ý|She missed the social cues.|Cô ấy bỏ lỡ các tín hiệu giao tiếp.
undermine|ˌʌndəˈmaɪn|v|làm suy yếu, xói mòn|Rumours can undermine trust.|Tin đồn có thể làm xói mòn niềm tin.` },
 { id:"c2-2", level:"C2", title:"Phỏng vấn nhà khoa học thần kinh", kind:"Phỏng vấn", icon:"🔬", speakers:["Host","Scientist"],
   lines:[[0,"Your latest paper challenges some long-held assumptions. Could you unpack that for our listeners?","Bài báo mới nhất của bà thách thức một số giả định lâu đời. Bà có thể giải thích rõ cho thính giả không?"],
          [1,"Certainly. For decades, it was taken for granted that the adult brain couldn't produce new neurons. Our findings, along with a growing body of research, suggest that's an oversimplification.","Tất nhiên. Hàng chục năm, người ta mặc định não người trưởng thành không tạo được nơ-ron mới. Kết quả của chúng tôi, cùng ngày càng nhiều nghiên cứu, cho thấy đó là cách nhìn quá đơn giản."],
          [0,"Does that mean we can grow new brain cells at any age?","Vậy có nghĩa là ta có thể tạo tế bào não mới ở mọi lứa tuổi?"],
          [1,"I'd be wary of overstating it. The evidence points to limited regeneration in specific regions, and it's heavily influenced by factors like sleep and exercise.","Tôi sẽ thận trọng không phóng đại. Bằng chứng cho thấy sự tái tạo có giới hạn ở một số vùng nhất định, và chịu ảnh hưởng lớn từ giấc ngủ, vận động."],
          [0,"So the headline would be…?","Vậy tiêu đề sẽ là…?"],
          [1,"Not 'miracle cure', I'm afraid, but 'lifestyle matters more than we thought'.","E rằng không phải “thần dược”, mà là “lối sống quan trọng hơn ta tưởng”."]],
   q:[["What was the long-held assumption?",["The adult brain cannot make new neurons.","The brain stops working at 30.","Sleep is unimportant."],0,"“the adult brain couldn't produce new neurons”"],
      ["What is the scientist's attitude to the findings?",["cautious about overstating them","excited about a miracle cure","unsure about everything"],0,"“I'd be wary of overstating it.”"],
      ["What is her key message?",["Buy supplements.","Lifestyle matters more than we thought.","Nothing can be done."],1,"“lifestyle matters more than we thought”"]],
   words:`unpack|ʌnˈpæk|v|giải thích cặn kẽ|Let's unpack this idea.|Hãy phân tích kỹ ý này.
take for granted|ˌteɪk fə ˈɡrɑːntɪd|phr|mặc định, coi là đương nhiên|Don't take your health for granted.|Đừng coi sức khỏe là điều đương nhiên.
a growing body of|ə ˌɡrəʊɪŋ ˈbɒdi əv|phr|ngày càng nhiều (nghiên cứu, bằng chứng)|a growing body of evidence|ngày càng nhiều bằng chứng
oversimplification|ˌəʊvəˌsɪmplɪfɪˈkeɪʃn|n|sự đơn giản hóa quá mức|That's an oversimplification.|Đó là cách nói quá đơn giản.
wary|ˈweəri|adj|thận trọng, dè chừng|Be wary of easy answers.|Hãy dè chừng những câu trả lời dễ dãi.
overstate|ˌəʊvəˈsteɪt|v|nói quá, phóng đại|Don't overstate the risks.|Đừng phóng đại rủi ro.` },
 { id:"c2-3", level:"C2", title:"Bàn về dịch thuật", kind:"Tiểu luận", icon:"📚", speakers:null,
   lines:[[null,"Every translator faces the same impossible choice: to be faithful to the letter or to the spirit of a text.","Mọi dịch giả đều đối mặt cùng một lựa chọn bất khả: trung thành với câu chữ hay với tinh thần của văn bản."],
          [null,"A word-for-word rendering may preserve the surface meaning while stripping away the humour, rhythm and cultural resonance that made the original worth reading.","Bản dịch từng chữ có thể giữ nghĩa bề mặt nhưng tước đi sự hài hước, nhịp điệu và âm hưởng văn hóa khiến bản gốc đáng đọc."],
          [null,"Conversely, a free translation risks substituting the translator's voice for the author's.","Ngược lại, bản dịch thoát ý có nguy cơ lấy giọng dịch giả thay cho giọng tác giả."],
          [null,"The finest translators, arguably, do not resolve this tension so much as negotiate it sentence by sentence, accepting that something will inevitably be lost, and occasionally, something unexpectedly gained.","Có thể nói, những dịch giả giỏi nhất không giải quyết dứt điểm mâu thuẫn này mà thương lượng với nó từng câu, chấp nhận rằng chắc chắn sẽ mất đi điều gì đó, và đôi khi, bất ngờ được thêm điều gì đó."]],
   q:[["What is the translator's dilemma?",["speed versus cost","faithfulness to the letter versus the spirit","old words versus new words"],1,"“faithful to the letter or to the spirit of a text”"],
      ["What is the risk of a free translation?",["It is too literal.","It replaces the author's voice with the translator's.","It is too short."],1,"“substituting the translator's voice for the author's”"],
      ["What do the best translators do?",["eliminate all loss","negotiate the tension sentence by sentence","always translate word for word"],1,"“negotiate it sentence by sentence”"]],
   words:`faithful|ˈfeɪθfl|adj|trung thành, sát (bản gốc)|a faithful translation|một bản dịch sát nghĩa
rendering|ˈrendərɪŋ|n|bản dịch, cách thể hiện|a beautiful rendering of the poem|bản dịch hay của bài thơ
resonance|ˈrezənəns|n|âm hưởng, sự gợi cảm xúc|The story has a deep emotional resonance.|Câu chuyện có âm hưởng cảm xúc sâu sắc.
conversely|ˈkɒnvɜːsli|adv|ngược lại|Conversely, prices may fall.|Ngược lại, giá có thể giảm.
arguably|ˈɑːɡjuəbli|adv|có thể nói là|She is arguably the best player.|Có thể nói cô ấy là cầu thủ giỏi nhất.
inevitably|ɪnˈevɪtəbli|adv|chắc chắn, không tránh khỏi|Mistakes will inevitably happen.|Sai sót chắc chắn sẽ xảy ra.` }
];
LISTENING.forEach(p => {
  p.wordList = p.words.trim().split("\n").map(l => { const [w, ipa, pos, vi, ex, exVi] = l.split("|"); return { w, ipa:"/" + ipa + "/", pos, vi, ex, exVi, topic:"listen-" + p.id }; });
  // câu chép chính tả: chọn câu ngắn vừa phải
  const sorted = p.lines.map(l => l[1]).filter(s => s.split(" ").length >= 4).sort((a, b) => a.length - b.length);
  p.dictation = sorted.slice(0, 2);
});
var LISTEN_WORDS = LISTENING.flatMap(p => p.wordList);
var CEFR = ["A1","A2","B1","B2","C1","C2"];

var LISTEN_METHODS = {
  listenLevel: "A1",
  render_listen(){
    if (this.lsOpen) { this.renderListenView(); return; }
    const lv = this.listenLevel;
    document.getElementById("listen-view").innerHTML = `
      <div class="filters">${CEFR.map(L => `<button class="chip ${lv === L ? "active" : ""}" onclick="app.listenLevel='${L}';app.render_listen()">${L} <small>(${LISTENING.filter(p => p.level === L).length})</small></button>`).join("")}</div>
      <div class="grid">${LISTENING.filter(p => p.level === lv).map(p => {
        const best = this.progress["lis:" + p.id], shd = this.shadowCount(p), dic = this.progress["dic:" + p.id];
        return `<div class="card listen-card" onclick="app.openListen('${p.id}')"><div class="lc-ico">${p.icon}</div>
          <div><span class="tag">${p.level}</span><span class="tag">${esc(p.kind)}</span>${p.speakers ? `<span class="tag">2 giọng</span>` : ""}</div>
          <h3>${esc(p.title)}</h3><p>${p.lines.length} câu · ${p.wordList.length} từ mới</p>
          <div class="lc-stat"><span class="${best >= 67 ? "ok" : ""}">🎧 ${best != null ? best + "%" : "–"}</span><span class="${dic ? "ok" : ""}">✍️ ${dic ? "✓" : "–"}</span><span class="${shd >= 3 ? "ok" : ""}">🗣️ ${shd}/${p.lines.length}</span></div></div>`;
      }).join("")}</div>`;
  },
  shadowCount(p){ return p.lines.filter(l => (this.progress["score:shadow:" + l[1]] || 0) >= 70).length; },
  openListen(id, tab){
    this.lsOpen = { p: LISTENING.find(x => x.id === id), tab: tab || "quiz", answers: {}, showText: false, rate: 1, revealed: {} };
    if (document.getElementById("listen-section").classList.contains("hidden")) this.show("listen"); else this.renderListenView();
    window.scrollTo(0, 0);
  },
  renderListenView(){
    const L = this.lsOpen, p = L.p, tab = L.tab;
    const tabs = [["quiz","🎧 Nghe & trả lời"],["dict","✍️ Chép chính tả"],["shadow","🗣️ Nhại lại"],["words","🃏 Từ vựng"],["text","📄 Lời thoại"]];
    let body = "";
    if (tab === "quiz") {
      const done = Object.keys(L.answers).length === p.q.length;
      body = `<div class="info">Nghe cả bài (có thể nghe nhiều lần, đổi tốc độ), rồi trả lời ${p.q.length} câu hỏi. Đúng ≥ 2/3 là qua bài.</div>` +
        p.q.map(([q, opts, a, why], k) => { const sel = L.answers[k];
          return `<div class="quiz-card"><div class="quiz-question"><b>${k + 1}.</b> ${esc(q)}</div><div class="options">${opts.map((o, j) =>
            `<div class="option ${sel != null ? "locked" : ""} ${sel != null && j === a ? "correct" : ""} ${sel === j && j !== a ? "wrong" : ""}" onclick="app.answerListen(${k},${j})">${esc(o)}</div>`).join("")}</div>
            ${sel != null ? `<div class="quiz-feedback ${sel === a ? "correct" : "wrong"}">${sel === a ? "✅ Đúng!" : "❌ Chưa đúng."} ${esc(why)}</div>` : ""}</div>`; }).join("") +
        (done ? `<div class="quiz-card"><b>Kết quả: ${Object.entries(L.answers).filter(([k, v]) => p.q[k][2] === v).length}/${p.q.length}</b>
          <button class="btn small outline" style="margin-left:8px" onclick="app.lsOpen.answers={};app.renderListenView()">Làm lại</button>
          <button class="btn small" onclick="app.lsOpen.tab='text';app.renderListenView()">📄 Xem lời thoại</button></div>` : "");
    } else if (tab === "dict") {
      body = `<div class="info">Nghe từng câu rồi gõ lại chính xác. Viết tắt (I'm, don't…) hay viết đầy đủ đều được. Bỏ qua dấu câu.</div>` +
        p.dictation.map((s, k) => { const st = (L.dict || {})[k] || {};
          return `<div class="quiz-card"><div style="margin-bottom:8px"><b>Câu ${k + 1}</b> <button class="btn small" onclick="speakAsync(app.lsOpen.p.dictation[${k}], ${this.speakerOf(p, s)}, app.lsOpen.rate)">🔊 Nghe</button><button class="btn small outline" onclick="speakAsync(app.lsOpen.p.dictation[${k}], ${this.speakerOf(p, s)}, 0.7)">🐢 Chậm</button></div>
            <div class="g-input"><input id="dc-${k}" value="${esc(st.v || "")}" ${st.ok ? "disabled" : ""} placeholder="Gõ câu bạn nghe được…" autocomplete="off" onkeydown="if(event.key==='Enter')app.checkListenDict(${k})"><button class="btn small" ${st.ok ? "disabled" : ""} onclick="app.checkListenDict(${k})">Kiểm tra</button></div>
            ${st.res ? `<div class="quiz-feedback ${st.ok ? "correct" : "wrong"}" style="margin-top:8px">${st.res}</div>` : ""}</div>`; }).join("");
    } else if (tab === "shadow") {
      body = `<div class="info">“Nhại lại” (shadowing): nghe một câu rồi nói lại y hệt, cố bắt chước tốc độ và ngữ điệu. Đạt ≥ 70 điểm ở 3 câu là qua bài.</div>` + this.micNotice() +
        p.lines.map(([sp, en, vi], k) => { const best = this.progress["score:shadow:" + en];
          return `<div class="word-row" style="align-items:flex-start"><div style="flex:1">${sp != null ? `<span class="tag">${esc(p.speakers[sp])}</span> ` : ""}<span class="${L.revealed[k] ? "" : "blurred"}" onclick="app.lsOpen.revealed[${k}]=true;app.renderListenView()" title="Bấm để hiện chữ">${esc(en)}</span>
              ${best != null ? `<span class="tag">Cao nhất: ${best}</span>` : ""}<div class="sent-vi">${esc(vi)}</div></div>
            <div class="actions"><button class="btn outline small" onclick="speakAsync(${esc(JSON.stringify(en))}, ${sp || 0}, app.lsOpen.rate)">🔊</button>
              <button class="btn small" id="mic-sh${k}" onclick="app.shadowMic(${k})">🎙 Nói lại</button></div>
            <div class="live" id="live-sh${k}"></div><div class="result" id="res-sh${k}"></div></div>`; }).join("") +
        (!micOK() ? `<button class="btn" onclick="app.progress['shd-manual:${p.id}']=true;saveProgress(app.progress);toast('Đã ghi nhận! Nhớ luyện nói to theo từng câu nhé.');app.renderListenView()">✓ Tôi đã nghe và nói theo từng câu</button>` : "");
    } else if (tab === "words") {
      const learned = p.wordList.filter(w => this.srs(w.w)).length;
      body = `<div class="info">Từ vựng quan trọng trong bài. Bấm <b>Học bằng thẻ</b> để đưa các từ vào lịch ôn tập ngắt quãng (đã học ${learned}/${p.wordList.length}).</div>
        <button class="btn" onclick="app.flashWords('${p.id}')">🃏 Học bằng thẻ</button>` +
        p.wordList.map(v => `<div class="word-row" style="align-items:flex-start"><div style="flex:1"><b style="font-size:17px">${esc(v.w)}</b> <span class="ipa-inline muted">${esc(v.ipa)}</span> <span class="tag">${esc(v.pos)}</span>${this.srs(v.w) ? `<span class="tag" style="background:var(--success-bg);color:var(--success)">Đã học</span>` : ""}
          <div>${esc(v.vi)}</div><div class="sent-vi"><i>${esc(v.ex)}</i> – ${esc(v.exVi)}</div></div>
          <div class="actions"><button class="btn outline small" onclick="speak(${esc(JSON.stringify(v.w))})">🔊</button><button class="btn outline small" onclick="app.openDict(${esc(JSON.stringify(v.w))})">📖</button></div></div>`).join("");
    } else {
      body = `<div class="dl-chat">${p.lines.map(([sp, en, vi], k) => `<div class="dl-line side${sp === 1 ? 1 : 0} ${L.playing === k ? "playing" : ""}">${sp != null ? `<div class="dl-who">${esc(p.speakers[sp])}</div>` : ""}
          <div class="dl-en">${clickWords(en)} <button class="mini" onclick="speakAsync(${esc(JSON.stringify(en))}, ${sp || 0}, app.lsOpen.rate)">🔊</button></div><div class="dl-vi">${esc(vi)}</div></div>`).join("")}</div>`;
    }
    document.getElementById("listen-view").innerHTML = `
      <button class="btn outline small" onclick="app.stopListen();app.lsOpen=null;app.render_listen()">← Tất cả bài nghe</button>
      <div class="ls-head"><div class="lc-ico">${p.icon}</div><div><h2>${esc(p.title)}</h2><div class="lesson-meta"><span>${p.level}</span><span>${esc(p.kind)}</span><span>${p.lines.length} câu</span></div></div></div>
      <div class="player">
        <button class="btn" onclick="app.playListen()">▶ Nghe cả bài</button><button class="btn outline" onclick="app.stopListen()">⏹</button>
        <span class="muted" style="margin-left:6px">Tốc độ:</span>${[0.75, 1, 1.15].map(r => `<button class="chip ${L.rate === r ? "active" : ""}" onclick="app.lsOpen.rate=${r};app.renderListenView()">${r === 1 ? "1×" : r + "×"}</button>`).join("")}
        <div class="ls-progress">${p.lines.map((_, k) => `<i class="${L.playing === k ? "on" : L.playing != null && k < L.playing ? "done" : ""}"></i>`).join("")}</div>
      </div>
      <div class="filters" style="margin-top:12px">${tabs.map(([k, l]) => `<button class="chip ${tab === k ? "active" : ""}" onclick="app.lsOpen.tab='${k}';app.renderListenView()">${l}</button>`).join("")}</div>
      ${body}`;
  },
  speakerOf(p, s){ const l = p.lines.find(x => x[1] === s); return l && l[0] ? l[0] : 0; },
  async playListen(){
    this.stopListen(); const tok = this.lsTok = {}; const L = this.lsOpen;
    for (let k = 0; k < L.p.lines.length; k++) {
      if (this.lsTok !== tok) return;
      L.playing = k; this.renderListenView();
      const [sp, en] = L.p.lines[k];
      await speakAsync(en, sp || 0, L.rate);
      await new Promise(r => setTimeout(r, 300));
    }
    if (this.lsTok === tok) { L.playing = null; this.renderListenView(); }
  },
  stopListen(){ this.lsTok = null; try { if (caps.tts) caps.tts.stop(); } catch(e) {} try { window.speechSynthesis && speechSynthesis.cancel(); } catch(e) {} if (this.lsOpen) this.lsOpen.playing = null; },
  answerListen(k, j){
    const L = this.lsOpen; if (L.answers[k] != null) return;
    L.answers[k] = j; if (j === L.p.q[k][2]) this.addXP(2);
    if (Object.keys(L.answers).length === L.p.q.length) {
      const pct = Math.round(Object.entries(L.answers).filter(([kk, v]) => L.p.q[kk][2] === v).length / L.p.q.length * 100), key = "lis:" + L.p.id;
      if (pct > (this.progress[key] || 0)) { this.progress[key] = pct; saveProgress(this.progress); }
      if (pct >= 67) { toast("🎉 Qua bài nghe!"); this.addXP(5); }
    }
    this.renderListenView();
  },
  checkListenDict(k){
    const L = this.lsOpen, s = L.p.dictation[k], el = document.getElementById("dc-" + k), v = (el.value || "").trim();
    if (!v) { toast("Hãy gõ câu bạn nghe được."); return; }
    L.dict = L.dict || {}; const st = L.dict[k] = L.dict[k] || { tries: 0 };
    st.v = v; st.tries++;
    const norm = x => expandSpeech(x).replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
    const a = norm(s).split(" "), b = norm(v).split(" "), hit = alignWords(a, b), okN = hit.filter(Boolean).length;
    st.ok = norm(s) === norm(v);
    const shown = s.split(" ").map((w, i) => hit[i] ? esc(w) : `<u style="color:var(--danger)">${esc(w)}</u>`).join(" ");
    st.res = st.ok ? `✅ Chính xác! ${esc(s)}` : st.tries >= 2 ? `Đúng ${okN}/${a.length} từ. Đáp án: ${shown}` : `Đúng ${okN}/${a.length} từ. Nghe lại và thử lần nữa nhé!`;
    if (st.ok) { this.addXP(3); this.progress["dic:" + L.p.id] = true; saveProgress(this.progress); }
    this.renderListenView();
  },
  shadowMic(k){ const [sp, en] = this.lsOpen.p.lines[k]; startRecording({ id:"sh" + k, word:en, keys:[], sym:null, course:"shadow", kind:"shadow", sentence:true, expand:true, ms: Math.min(14000, 3000 + en.split(" ").length * 450) }); },
  flashWords(id){
    const p = LISTENING.find(x => x.id === id);
    const q = [...p.wordList.filter(w => !this.srs(w.w)), ...p.wordList.filter(w => this.srs(w.w))];
    this.fc = { title:`🎧 Từ vựng: ${p.title}`, queue:q, total:q.length, done:0, known:0, flipped:false };
    this.renderFlash();
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, LISTEN_METHODS);
