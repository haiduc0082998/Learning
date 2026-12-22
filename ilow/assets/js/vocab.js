/* ================= TỪ VỰNG THEO CHỦ ĐỀ =================
 Mỗi dòng: "từ|IPA (giọng Anh)|loại từ|nghĩa|câu ví dụ|nghĩa câu ví dụ"
*/
var VOCAB = [
 { id:"family", title:"Gia đình", icon:"👨‍👩‍👧", words:`
mother|ˈmʌðə|n|mẹ|My mother is a nurse.|Mẹ tôi là y tá.
father|ˈfɑːðə|n|bố|My father cooks dinner every day.|Bố tôi nấu bữa tối mỗi ngày.
parents|ˈpeərənts|n|bố mẹ|I live with my parents.|Tôi sống cùng bố mẹ.
brother|ˈbrʌðə|n|anh / em trai|I have one younger brother.|Tôi có một em trai.
sister|ˈsɪstə|n|chị / em gái|My sister is older than me.|Chị tôi lớn tuổi hơn tôi.
grandmother|ˈɡrænmʌðə|n|bà|My grandmother tells great stories.|Bà tôi kể chuyện rất hay.
grandfather|ˈɡrænfɑːðə|n|ông|My grandfather was a teacher.|Ông tôi từng là giáo viên.
uncle|ˈʌŋkl|n|chú, bác, cậu|My uncle lives in Da Lat.|Chú tôi sống ở Đà Lạt.
aunt|ɑːnt|n|cô, dì, thím|My aunt makes the best spring rolls.|Dì tôi làm nem ngon nhất.
cousin|ˈkʌzn|n|anh chị em họ|My cousin is studying in Australia.|Anh họ tôi đang du học Úc.
husband|ˈhʌzbənd|n|chồng|Her husband is very kind.|Chồng cô ấy rất tốt bụng.
wife|waɪf|n|vợ|He met his wife at university.|Anh ấy gặp vợ ở trường đại học.` },
 { id:"food", title:"Đồ ăn & uống", icon:"🍜", words:`
breakfast|ˈbrekfəst|n|bữa sáng|I have breakfast at seven.|Tôi ăn sáng lúc bảy giờ.
lunch|lʌntʃ|n|bữa trưa|Let's have lunch together.|Cùng ăn trưa nhé.
dinner|ˈdɪnə|n|bữa tối|What's for dinner?|Tối nay ăn gì?
vegetable|ˈvedʒtəbl|n|rau củ|You should eat more vegetables.|Bạn nên ăn nhiều rau hơn.
fruit|fruːt|n|trái cây|Mango is my favourite fruit.|Xoài là trái cây tôi thích nhất.
chicken|ˈtʃɪkɪn|n|thịt gà, con gà|I'd like chicken and rice.|Cho tôi cơm gà.
beef|biːf|n|thịt bò|Pho with beef, please.|Cho một phở bò.
delicious|dɪˈlɪʃəs|adj|ngon|This soup is delicious!|Món súp này ngon quá!
spicy|ˈspaɪsi|adj|cay|Is it very spicy?|Món này có cay lắm không?
hungry|ˈhʌŋɡri|adj|đói|I'm so hungry.|Mình đói quá.
menu|ˈmenjuː|n|thực đơn|Can I see the menu, please?|Cho tôi xem thực đơn nhé.
bill|bɪl|n|hóa đơn (nhà hàng)|Could we have the bill, please?|Cho chúng tôi tính tiền nhé.` },
 { id:"home", title:"Nhà cửa", icon:"🏠", words:`
kitchen|ˈkɪtʃɪn|n|nhà bếp|Mum is in the kitchen.|Mẹ đang ở trong bếp.
bedroom|ˈbedruːm|n|phòng ngủ|My bedroom is small but cosy.|Phòng ngủ của tôi nhỏ nhưng ấm cúng.
bathroom|ˈbɑːθruːm|n|phòng tắm|Where is the bathroom?|Phòng tắm ở đâu?
living room|ˈlɪvɪŋ ruːm|n|phòng khách|We watch TV in the living room.|Chúng tôi xem tivi ở phòng khách.
window|ˈwɪndəʊ|n|cửa sổ|Can you open the window?|Bạn mở cửa sổ giúp nhé?
door|dɔː|n|cửa ra vào|Please close the door.|Làm ơn đóng cửa.
furniture|ˈfɜːnɪtʃə|n|đồ nội thất|We need some new furniture.|Chúng tôi cần ít đồ nội thất mới.
fridge|frɪdʒ|n|tủ lạnh|There's milk in the fridge.|Có sữa trong tủ lạnh.
neighbour|ˈneɪbə|n|hàng xóm|Our neighbours are friendly.|Hàng xóm của chúng tôi thân thiện.
rent|rent|n, v|tiền thuê; thuê|The rent is too high.|Tiền thuê nhà cao quá.
tidy|ˈtaɪdi|adj, v|gọn gàng; dọn dẹp|Please tidy your room.|Dọn phòng của con đi.
messy|ˈmesi|adj|bừa bộn|His desk is always messy.|Bàn của anh ấy lúc nào cũng bừa bộn.` },
 { id:"work", title:"Công việc & văn phòng", icon:"💼", words:`
colleague|ˈkɒliːɡ|n|đồng nghiệp|My colleagues are very helpful.|Đồng nghiệp của tôi rất nhiệt tình.
manager|ˈmænɪdʒə|n|quản lý|I need to talk to my manager.|Tôi cần nói chuyện với quản lý.
meeting|ˈmiːtɪŋ|n|cuộc họp|The meeting starts at nine.|Cuộc họp bắt đầu lúc chín giờ.
deadline|ˈdedlaɪn|n|hạn chót|The deadline is on Friday.|Hạn chót là thứ Sáu.
salary|ˈsæləri|n|lương|She got a higher salary.|Cô ấy được tăng lương.
interview|ˈɪntəvjuː|n|phỏng vấn|I have a job interview tomorrow.|Ngày mai tôi có buổi phỏng vấn xin việc.
experience|ɪkˈspɪəriəns|n|kinh nghiệm|Do you have any experience?|Bạn có kinh nghiệm không?
schedule|ˈʃedjuːl|n|lịch trình|My schedule is very busy.|Lịch của tôi rất kín.
project|ˈprɒdʒekt|n|dự án|We're working on a new project.|Chúng tôi đang làm một dự án mới.
report|rɪˈpɔːt|n|báo cáo|Please send me the report.|Hãy gửi tôi bản báo cáo.
customer|ˈkʌstəmə|n|khách hàng|The customer is always right.|Khách hàng luôn đúng.
email|ˈiːmeɪl|n, v|thư điện tử; gửi email|I'll email you later.|Tôi sẽ gửi email cho bạn sau.` },
 { id:"travel", title:"Du lịch", icon:"✈️", words:`
airport|ˈeəpɔːt|n|sân bay|We arrived at the airport early.|Chúng tôi đến sân bay sớm.
passport|ˈpɑːspɔːt|n|hộ chiếu|Don't forget your passport.|Đừng quên hộ chiếu.
ticket|ˈtɪkɪt|n|vé|I bought a return ticket.|Tôi mua vé khứ hồi.
luggage|ˈlʌɡɪdʒ|n|hành lý|How much luggage do you have?|Bạn có bao nhiêu hành lý?
flight|flaɪt|n|chuyến bay|My flight was delayed.|Chuyến bay của tôi bị hoãn.
hotel|həʊˈtel|n|khách sạn|The hotel is near the beach.|Khách sạn gần bãi biển.
reservation|ˌrezəˈveɪʃn|n|sự đặt chỗ|I have a reservation for two nights.|Tôi đã đặt phòng hai đêm.
map|mæp|n|bản đồ|Can you show me on the map?|Bạn chỉ trên bản đồ giúp tôi nhé?
sightseeing|ˈsaɪtsiːɪŋ|n|tham quan|We went sightseeing in Hoi An.|Chúng tôi đi tham quan Hội An.
souvenir|ˌsuːvəˈnɪə|n|quà lưu niệm|I bought some souvenirs for my friends.|Tôi mua ít quà lưu niệm cho bạn bè.
abroad|əˈbrɔːd|adv|ở nước ngoài|Have you ever travelled abroad?|Bạn đã từng đi nước ngoài chưa?
journey|ˈdʒɜːni|n|chuyến đi, hành trình|The journey took five hours.|Chuyến đi mất năm tiếng.` },
 { id:"shopping", title:"Mua sắm", icon:"🛍️", words:`
price|praɪs|n|giá|What's the price of this bag?|Cái túi này giá bao nhiêu?
cheap|tʃiːp|adj|rẻ|This market is very cheap.|Chợ này rất rẻ.
expensive|ɪkˈspensɪv|adj|đắt|It's too expensive for me.|Nó đắt quá với tôi.
discount|ˈdɪskaʊnt|n|giảm giá|Is there a discount?|Có giảm giá không?
size|saɪz|n|cỡ|Do you have this in a smaller size?|Cái này có cỡ nhỏ hơn không?
try on|traɪ ˈɒn|phr v|mặc thử|Can I try it on?|Tôi mặc thử được không?
receipt|rɪˈsiːt|n|biên lai|Can I have a receipt, please?|Cho tôi xin biên lai nhé.
cash|kæʃ|n|tiền mặt|Do you accept cash?|Bạn có nhận tiền mặt không?
change|tʃeɪndʒ|n|tiền thối lại|Here's your change.|Tiền thối của bạn đây.
customer service|ˌkʌstəmə ˈsɜːvɪs|n|chăm sóc khách hàng|Please call customer service.|Vui lòng gọi chăm sóc khách hàng.
refund|ˈriːfʌnd|n|hoàn tiền|I'd like a refund.|Tôi muốn được hoàn tiền.
sale|seɪl|n|đợt giảm giá|Everything is on sale today.|Hôm nay mọi thứ đều giảm giá.` },
 { id:"health", title:"Sức khỏe", icon:"🩺", words:`
headache|ˈhedeɪk|n|đau đầu|I have a terrible headache.|Tôi đau đầu kinh khủng.
fever|ˈfiːvə|n|sốt|She's got a high fever.|Cô ấy sốt cao.
cough|kɒf|n, v|ho|I can't stop coughing.|Tôi ho không dứt.
medicine|ˈmedsn|n|thuốc|Take this medicine twice a day.|Uống thuốc này ngày hai lần.
pharmacy|ˈfɑːməsi|n|hiệu thuốc|Is there a pharmacy nearby?|Gần đây có hiệu thuốc không?
appointment|əˈpɔɪntmənt|n|cuộc hẹn|I have a doctor's appointment.|Tôi có hẹn với bác sĩ.
exercise|ˈeksəsaɪz|n, v|tập thể dục|I exercise three times a week.|Tôi tập thể dục ba lần một tuần.
healthy|ˈhelθi|adj|khỏe mạnh, lành mạnh|Eating fruit is healthy.|Ăn trái cây tốt cho sức khỏe.
tired|ˈtaɪəd|adj|mệt|You look tired.|Trông bạn mệt quá.
sore throat|ˌsɔː ˈθrəʊt|n|đau họng|I've got a sore throat.|Tôi bị đau họng.
hospital|ˈhɒspɪtl|n|bệnh viện|He's in hospital.|Anh ấy đang nằm viện.
recover|rɪˈkʌvə|v|hồi phục|I hope you recover soon.|Mong bạn sớm khỏe lại.` },
 { id:"feelings", title:"Cảm xúc & tính cách", icon:"😊", words:`
happy|ˈhæpi|adj|vui vẻ|I'm really happy for you!|Mình thật sự mừng cho bạn!
sad|sæd|adj|buồn|Why are you so sad?|Sao bạn buồn thế?
angry|ˈæŋɡri|adj|tức giận|Don't be angry with me.|Đừng giận mình nhé.
worried|ˈwʌrid|adj|lo lắng|I'm worried about the exam.|Mình lo về kỳ thi.
excited|ɪkˈsaɪtɪd|adj|háo hức|We're excited about the trip.|Chúng tôi háo hức về chuyến đi.
bored|bɔːd|adj|chán|I'm bored. Let's go out.|Chán quá. Ra ngoài đi.
friendly|ˈfrendli|adj|thân thiện|The people here are so friendly.|Người ở đây thân thiện quá.
shy|ʃaɪ|adj|nhút nhát|He's a bit shy at first.|Lúc đầu anh ấy hơi ngại.
patient|ˈpeɪʃnt|adj|kiên nhẫn|Thank you for being patient.|Cảm ơn bạn đã kiên nhẫn.
honest|ˈɒnɪst|adj|trung thực|To be honest, I don't like it.|Nói thật, mình không thích nó.
lazy|ˈleɪzi|adj|lười|I feel lazy on Sundays.|Chủ nhật mình thấy lười.
confident|ˈkɒnfɪdənt|adj|tự tin|Be confident when you speak English!|Hãy tự tin khi nói tiếng Anh!` }
];
VOCAB.forEach(t => {
  t.list = t.words.trim().split("\n").map(line => {
    const [w, ipa, pos, vi, ex, exVi] = line.split("|");
    return { topic:t.id, w, ipa:"/" + ipa + "/", pos, vi, ex, exVi };
  });
});
var VOCAB_ALL = VOCAB.flatMap(t => t.list);
// Hộp Leitner: số ngày chờ trước lần ôn tiếp theo
var SRS_DAYS = [0, 1, 2, 4, 7, 15];
