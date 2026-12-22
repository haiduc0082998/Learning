/* ================= KHO TỪ MỞ RỘNG (phần 1: A1 – B1) =================
 Mỗi dòng: "từ|IPA (giọng Anh)|loại từ|nghĩa|câu ví dụ|nghĩa câu ví dụ"
*/
var WORDBANK_EXTRA = [
 /* ---------- A1 ---------- */
 { id:"colors", level:"A1", title:"Màu sắc & tính từ cơ bản", icon:"🎨", words:`
red|red|adj|màu đỏ|I have a red bag.|Tôi có một cái túi màu đỏ.
blue|bluː|adj|màu xanh dương|The sky is blue today.|Hôm nay trời xanh.
green|ɡriːn|adj|màu xanh lá|I like green tea.|Tôi thích trà xanh.
yellow|ˈjeləʊ|adj|màu vàng|Bananas are yellow.|Chuối có màu vàng.
black|blæk|adj|màu đen|He has a black cat.|Anh ấy có một con mèo đen.
white|waɪt|adj|màu trắng|The wall is white.|Bức tường màu trắng.
big|bɪɡ|adj|to, lớn|They live in a big house.|Họ sống trong một ngôi nhà lớn.
small|smɔːl|adj|nhỏ|My room is small.|Phòng tôi nhỏ.
new|njuː|adj|mới|I have a new phone.|Tôi có điện thoại mới.
old|əʊld|adj|cũ, già|This is an old photo.|Đây là một tấm ảnh cũ.
hot|hɒt|adj|nóng|The soup is very hot.|Súp rất nóng.
cold|kəʊld|adj|lạnh|I want a cold drink.|Tôi muốn đồ uống lạnh.
good|ɡʊd|adj|tốt, giỏi|She's a good student.|Cô ấy là học sinh giỏi.
bad|bæd|adj|tệ, xấu|The weather is bad today.|Hôm nay thời tiết xấu.
happy|ˈhæpi|adj|vui vẻ|I'm happy to see you.|Rất vui được gặp bạn.
sad|sæd|adj|buồn|Why are you sad?|Sao bạn buồn vậy?
beautiful|ˈbjuːtɪfl|adj|đẹp|What a beautiful day!|Một ngày thật đẹp!
easy|ˈiːzi|adj|dễ|This exercise is easy.|Bài tập này dễ.
difficult|ˈdɪfɪkəlt|adj|khó|English grammar is difficult.|Ngữ pháp tiếng Anh khó.
long|lɒŋ|adj|dài|She has long hair.|Cô ấy có mái tóc dài.
short|ʃɔːt|adj|ngắn, thấp|It's a short film.|Đó là một bộ phim ngắn.
fast|fɑːst|adj|nhanh|This car is very fast.|Chiếc xe này rất nhanh.
slow|sləʊ|adj|chậm|The internet is slow today.|Hôm nay mạng chậm.
tired|ˈtaɪəd|adj|mệt|I'm tired after work.|Tôi mệt sau giờ làm.
hungry|ˈhʌŋɡri|adj|đói|Are you hungry?|Bạn có đói không?` },
 { id:"animals", level:"A1", title:"Con vật", icon:"🐶", words:`
dog|dɒɡ|n|con chó|My dog loves to run.|Con chó của tôi thích chạy.
cat|kæt|n|con mèo|The cat is sleeping on the sofa.|Con mèo đang ngủ trên ghế sô-pha.
bird|bɜːd|n|con chim|A bird is singing outside.|Một con chim đang hót bên ngoài.
fish|fɪʃ|n|con cá|We have three fish.|Chúng tôi có ba con cá.
horse|hɔːs|n|con ngựa|She can ride a horse.|Cô ấy biết cưỡi ngựa.
cow|kaʊ|n|con bò|Cows give us milk.|Bò cho chúng ta sữa.
pig|pɪɡ|n|con lợn|The pig is very fat.|Con lợn rất béo.
chicken|ˈtʃɪkɪn|n|con gà|The chickens are in the garden.|Đàn gà ở trong vườn.
duck|dʌk|n|con vịt|Ducks can swim.|Vịt biết bơi.
rabbit|ˈræbɪt|n|con thỏ|The rabbit eats carrots.|Con thỏ ăn cà rốt.
mouse|maʊs|n|con chuột|There's a mouse in the kitchen!|Có con chuột trong bếp!
elephant|ˈelɪfənt|n|con voi|Elephants are very big.|Voi rất to.
monkey|ˈmʌŋki|n|con khỉ|The monkey is eating a banana.|Con khỉ đang ăn chuối.
tiger|ˈtaɪɡə|n|con hổ|Tigers live in the forest.|Hổ sống trong rừng.
lion|ˈlaɪən|n|con sư tử|The lion is the king of animals.|Sư tử là chúa sơn lâm.
bear|beə|n|con gấu|Bears love honey.|Gấu thích mật ong.
snake|sneɪk|n|con rắn|I'm afraid of snakes.|Tôi sợ rắn.
frog|frɒɡ|n|con ếch|A frog jumped into the water.|Một con ếch nhảy xuống nước.
bee|biː|n|con ong|Bees make honey.|Ong làm ra mật.
butterfly|ˈbʌtəflaɪ|n|con bướm|Look at that butterfly!|Nhìn con bướm kia kìa!
pet|pet|n|thú cưng|Do you have a pet?|Bạn có nuôi thú cưng không?
zoo|zuː|n|sở thú|We went to the zoo on Sunday.|Chủ nhật chúng tôi đi sở thú.
tail|teɪl|n|cái đuôi|The dog is wagging its tail.|Con chó đang vẫy đuôi.
feed|fiːd|v|cho ăn|Don't forget to feed the cat.|Đừng quên cho mèo ăn.
wild|waɪld|adj|hoang dã|Wild animals need space.|Động vật hoang dã cần không gian.` },
 { id:"town", level:"A1", title:"Nơi chốn trong thành phố", icon:"🏙️", words:`
school|skuːl|n|trường học|My school is near my house.|Trường tôi gần nhà.
hospital|ˈhɒspɪtl|n|bệnh viện|She works at a hospital.|Cô ấy làm việc ở bệnh viện.
park|pɑːk|n|công viên|Let's go to the park.|Chúng ta ra công viên đi.
market|ˈmɑːkɪt|n|chợ|I buy fruit at the market.|Tôi mua hoa quả ở chợ.
supermarket|ˈsuːpəmɑːkɪt|n|siêu thị|The supermarket opens at 8.|Siêu thị mở cửa lúc 8 giờ.
restaurant|ˈrestrɒnt|n|nhà hàng|This restaurant is very good.|Nhà hàng này rất ngon.
cafe|ˈkæfeɪ|n|quán cà phê|We met at a small cafe.|Chúng tôi gặp nhau ở một quán cà phê nhỏ.
library|ˈlaɪbrəri|n|thư viện|I study at the library.|Tôi học ở thư viện.
post office|ˈpəʊst ɒfɪs|n|bưu điện|Where is the post office?|Bưu điện ở đâu?
station|ˈsteɪʃn|n|nhà ga, trạm|The train station is over there.|Ga tàu ở đằng kia.
airport|ˈeəpɔːt|n|sân bay|We arrived at the airport early.|Chúng tôi đến sân bay sớm.
hotel|həʊˈtel|n|khách sạn|Our hotel is near the beach.|Khách sạn của chúng tôi gần biển.
cinema|ˈsɪnəmə|n|rạp chiếu phim|Let's go to the cinema tonight.|Tối nay đi xem phim nhé.
museum|mjuˈziːəm|n|bảo tàng|The museum is free on Mondays.|Bảo tàng miễn phí vào thứ Hai.
street|striːt|n|đường phố|I live on a quiet street.|Tôi sống trên một con phố yên tĩnh.
bridge|brɪdʒ|n|cây cầu|Walk across the bridge.|Đi bộ qua cây cầu.
church|tʃɜːtʃ|n|nhà thờ|There's an old church in the town.|Có một nhà thờ cổ trong thị trấn.
pharmacy|ˈfɑːməsi|n|hiệu thuốc|Is there a pharmacy near here?|Gần đây có hiệu thuốc không?
city|ˈsɪti|n|thành phố|Ho Chi Minh City is very busy.|Thành phố Hồ Chí Minh rất nhộn nhịp.
village|ˈvɪlɪdʒ|n|làng|My grandparents live in a village.|Ông bà tôi sống ở làng.
near|nɪə|prep|gần|The bank is near the park.|Ngân hàng ở gần công viên.
next to|ˈnekst tə|prep|bên cạnh|The cafe is next to the cinema.|Quán cà phê ở cạnh rạp phim.
opposite|ˈɒpəzɪt|prep|đối diện|The school is opposite the hospital.|Trường học đối diện bệnh viện.
turn left|tɜːn ˈleft|phr|rẽ trái|Turn left at the traffic lights.|Rẽ trái ở đèn giao thông.
straight on|ˌstreɪt ˈɒn|phr|đi thẳng|Go straight on for 200 metres.|Đi thẳng 200 mét.` },
 { id:"verbs1", level:"A1", title:"Động từ thông dụng", icon:"🏃", words:`
go|ɡəʊ|v|đi|I go to work by bus.|Tôi đi làm bằng xe buýt.
come|kʌm|v|đến|Can you come to my party?|Bạn đến dự tiệc của tôi được không?
eat|iːt|v|ăn|We eat rice every day.|Chúng tôi ăn cơm mỗi ngày.
drink|drɪŋk|v|uống|Drink more water.|Hãy uống nhiều nước hơn.
see|siː|v|nhìn thấy|I can see the sea from here.|Từ đây tôi nhìn thấy biển.
look|lʊk|v|nhìn|Look at this photo!|Nhìn tấm ảnh này đi!
hear|hɪə|v|nghe thấy|Can you hear me?|Bạn có nghe thấy tôi không?
speak|spiːk|v|nói (ngôn ngữ)|Do you speak English?|Bạn có nói tiếng Anh không?
say|seɪ|v|nói|What did she say?|Cô ấy đã nói gì?
tell|tel|v|kể, bảo|Tell me about your family.|Kể cho tôi về gia đình bạn.
ask|ɑːsk|v|hỏi|Can I ask a question?|Tôi hỏi một câu được không?
answer|ˈɑːnsə|v|trả lời|Please answer the phone.|Vui lòng nghe điện thoại.
write|raɪt|v|viết|Write your name here.|Viết tên bạn vào đây.
open|ˈəʊpən|v|mở|Open the window, please.|Làm ơn mở cửa sổ.
close|kləʊz|v|đóng|Close the door, please.|Làm ơn đóng cửa.
buy|baɪ|v|mua|I want to buy a new bike.|Tôi muốn mua xe đạp mới.
sell|sel|v|bán|They sell fresh fruit.|Họ bán hoa quả tươi.
give|ɡɪv|v|đưa, cho|Give me your hand.|Đưa tay cho tôi.
take|teɪk|v|lấy, cầm, mang|Take an umbrella with you.|Mang theo ô nhé.
like|laɪk|v|thích|I like ice cream.|Tôi thích kem.
love|lʌv|v|yêu, rất thích|I love my family.|Tôi yêu gia đình mình.
want|wɒnt|v|muốn|I want a glass of water.|Tôi muốn một cốc nước.
need|niːd|v|cần|I need your help.|Tôi cần bạn giúp.
help|help|v|giúp đỡ|Can you help me?|Bạn giúp tôi được không?
play|pleɪ|v|chơi|The children play in the park.|Bọn trẻ chơi ở công viên.` },
 /* ---------- A2 ---------- */
 { id:"sports", level:"A2", title:"Thể thao & sở thích", icon:"⚽", words:`
football|ˈfʊtbɔːl|n|bóng đá|We play football every Saturday.|Thứ Bảy nào chúng tôi cũng đá bóng.
basketball|ˈbɑːskɪtbɔːl|n|bóng rổ|He's tall, so he's good at basketball.|Anh ấy cao nên chơi bóng rổ giỏi.
badminton|ˈbædmɪntən|n|cầu lông|Badminton is popular in Vietnam.|Cầu lông phổ biến ở Việt Nam.
swimming|ˈswɪmɪŋ|n|bơi lội|Swimming is good exercise.|Bơi là bài tập tốt.
running|ˈrʌnɪŋ|n|chạy bộ|I go running in the morning.|Tôi chạy bộ vào buổi sáng.
cycling|ˈsaɪklɪŋ|n|đạp xe|Cycling is cheap and healthy.|Đạp xe rẻ và tốt cho sức khỏe.
gym|dʒɪm|n|phòng tập thể dục|I go to the gym three times a week.|Tôi đi tập gym ba lần một tuần.
team|tiːm|n|đội|Which team do you support?|Bạn cổ vũ đội nào?
player|ˈpleɪə|n|cầu thủ, người chơi|He's the best player on the team.|Anh ấy là cầu thủ giỏi nhất đội.
match|mætʃ|n|trận đấu|Did you watch the match last night?|Tối qua bạn xem trận đấu không?
win|wɪn|v|thắng|Our team won 2–1.|Đội chúng tôi thắng 2–1.
lose|luːz|v|thua; làm mất|They lost the final.|Họ thua trận chung kết.
score|skɔː|v|ghi bàn|He scored two goals.|Anh ấy ghi hai bàn.
hobby|ˈhɒbi|n|sở thích|My hobby is painting.|Sở thích của tôi là vẽ.
guitar|ɡɪˈtɑː|n|đàn ghi-ta|I'm learning to play the guitar.|Tôi đang học chơi ghi-ta.
camera|ˈkæmərə|n|máy ảnh|She takes photos with an old camera.|Cô ấy chụp ảnh bằng máy ảnh cũ.
game|ɡeɪm|n|trò chơi, ván|Let's play a game.|Chơi một trò chơi đi.
draw|drɔː|v|vẽ (bằng bút)|My son loves to draw animals.|Con trai tôi thích vẽ con vật.
dance|dɑːns|v|nhảy, múa|Do you like to dance?|Bạn có thích nhảy không?
sing|sɪŋ|v|hát|She sings in a band.|Cô ấy hát trong một ban nhạc.
collect|kəˈlekt|v|sưu tầm|He collects old coins.|Anh ấy sưu tầm tiền xu cổ.
free time|ˌfriː ˈtaɪm|n|thời gian rảnh|What do you do in your free time?|Lúc rảnh bạn làm gì?
practise|ˈpræktɪs|v|luyện tập|I practise the piano every day.|Tôi luyện piano mỗi ngày.
coach|kəʊtʃ|n|huấn luyện viên|The coach is very strict.|Huấn luyện viên rất nghiêm.
fit|fɪt|adj|khỏe mạnh, cân đối|I want to get fit this year.|Năm nay tôi muốn khỏe mạnh hơn.` },
 { id:"transport", level:"A2", title:"Giao thông & đi lại", icon:"🚌", words:`
bus|bʌs|n|xe buýt|I take the bus to school.|Tôi đi xe buýt đến trường.
train|treɪn|n|tàu hỏa|The train leaves at nine.|Tàu khởi hành lúc chín giờ.
plane|pleɪn|n|máy bay|The plane landed safely.|Máy bay hạ cánh an toàn.
taxi|ˈtæksi|n|xe taxi|Let's take a taxi.|Mình đi taxi đi.
motorbike|ˈməʊtəbaɪk|n|xe máy|Most people ride motorbikes here.|Ở đây hầu hết mọi người đi xe máy.
bicycle|ˈbaɪsɪkl|n|xe đạp|I ride my bicycle to work.|Tôi đạp xe đi làm.
boat|bəʊt|n|thuyền|We took a boat to the island.|Chúng tôi đi thuyền ra đảo.
ticket|ˈtɪkɪt|n|vé|Two tickets to Hanoi, please.|Cho hai vé đi Hà Nội.
traffic|ˈtræfɪk|n|giao thông, xe cộ|The traffic is terrible today.|Hôm nay kẹt xe kinh khủng.
traffic jam|ˈtræfɪk dʒæm|n|tắc đường|I was stuck in a traffic jam.|Tôi bị kẹt xe.
helmet|ˈhelmɪt|n|mũ bảo hiểm|Always wear a helmet.|Luôn đội mũ bảo hiểm.
driver|ˈdraɪvə|n|tài xế|The driver was very friendly.|Tài xế rất thân thiện.
passenger|ˈpæsɪndʒə|n|hành khách|The bus has forty passengers.|Xe buýt có bốn mươi hành khách.
journey|ˈdʒɜːni|n|chuyến đi, hành trình|The journey takes two hours.|Chuyến đi mất hai tiếng.
arrive|əˈraɪv|v|đến nơi|What time does the train arrive?|Mấy giờ tàu đến?
leave|liːv|v|rời đi|The bus leaves in five minutes.|Năm phút nữa xe buýt chạy.
miss|mɪs|v|lỡ (chuyến); nhớ|Hurry, or we'll miss the train!|Nhanh lên, kẻo lỡ tàu!
park|pɑːk|v|đỗ xe|You can't park here.|Bạn không được đỗ xe ở đây.
cross|krɒs|v|băng qua|Be careful when you cross the road.|Cẩn thận khi băng qua đường.
crossroads|ˈkrɒsrəʊdz|n|ngã tư|Turn right at the crossroads.|Rẽ phải ở ngã tư.
petrol|ˈpetrəl|n|xăng|We need to buy petrol.|Chúng ta cần đổ xăng.
platform|ˈplætfɔːm|n|sân ga|The train leaves from platform 3.|Tàu chạy từ sân ga số 3.
delay|dɪˈleɪ|n|sự chậm trễ|There's a two-hour delay.|Bị trễ hai tiếng.
one-way|ˌwʌn ˈweɪ|adj|một chiều|This is a one-way street.|Đây là đường một chiều.
get off|ˌɡet ˈɒf|phr v|xuống (xe)|Get off at the next stop.|Xuống ở trạm tiếp theo.` },
 { id:"jobs", level:"A2", title:"Nghề nghiệp", icon:"👩‍⚕️", words:`
doctor|ˈdɒktə|n|bác sĩ|The doctor will see you now.|Bác sĩ sẽ khám cho bạn bây giờ.
nurse|nɜːs|n|y tá|My mother is a nurse.|Mẹ tôi là y tá.
teacher|ˈtiːtʃə|n|giáo viên|Our teacher is very kind.|Cô giáo chúng tôi rất hiền.
engineer|ˌendʒɪˈnɪə|n|kỹ sư|He's a software engineer.|Anh ấy là kỹ sư phần mềm.
farmer|ˈfɑːmə|n|nông dân|The farmer grows rice.|Người nông dân trồng lúa.
police officer|pəˈliːs ɒfɪsə|n|cảnh sát|Ask a police officer for help.|Hãy nhờ cảnh sát giúp.
chef|ʃef|n|đầu bếp|The chef makes amazing pho.|Đầu bếp nấu phở tuyệt vời.
waiter|ˈweɪtə|n|bồi bàn (nam)|The waiter brought our food.|Phục vụ mang đồ ăn ra.
shop assistant|ˈʃɒp əsɪstənt|n|nhân viên bán hàng|The shop assistant helped me.|Nhân viên bán hàng đã giúp tôi.
dentist|ˈdentɪst|n|nha sĩ|I go to the dentist twice a year.|Tôi đi nha sĩ hai lần một năm.
lawyer|ˈlɔːjə|n|luật sư|She wants to be a lawyer.|Cô ấy muốn làm luật sư.
pilot|ˈpaɪlət|n|phi công|The pilot spoke to the passengers.|Phi công nói chuyện với hành khách.
artist|ˈɑːtɪst|n|nghệ sĩ, họa sĩ|He's a famous artist.|Ông ấy là một họa sĩ nổi tiếng.
accountant|əˈkaʊntənt|n|kế toán|My sister is an accountant.|Chị tôi là kế toán.
mechanic|məˈkænɪk|n|thợ máy|The mechanic fixed my car.|Thợ máy đã sửa xe tôi.
receptionist|rɪˈsepʃənɪst|n|lễ tân|Ask the receptionist for a key.|Hỏi lễ tân lấy chìa khóa.
journalist|ˈdʒɜːnəlɪst|n|nhà báo|The journalist asked many questions.|Nhà báo hỏi rất nhiều câu.
job|dʒɒb|n|công việc|I love my job.|Tôi yêu công việc của mình.
office|ˈɒfɪs|n|văn phòng|Our office is on the fifth floor.|Văn phòng chúng tôi ở tầng năm.
boss|bɒs|n|sếp|My boss is on holiday.|Sếp tôi đang đi nghỉ.
uniform|ˈjuːnɪfɔːm|n|đồng phục|Nurses wear a uniform.|Y tá mặc đồng phục.
part-time|ˌpɑːt ˈtaɪm|adj|bán thời gian|I have a part-time job.|Tôi có việc làm bán thời gian.
full-time|ˌfʊl ˈtaɪm|adj|toàn thời gian|She works full-time.|Cô ấy làm toàn thời gian.
retire|rɪˈtaɪə|v|nghỉ hưu|My father retired last year.|Bố tôi nghỉ hưu năm ngoái.
hire|ˈhaɪə|v|thuê (người)|They hired two new staff.|Họ thuê hai nhân viên mới.` },
 { id:"verbs2", level:"A2", title:"Động từ & cụm từ thường dùng", icon:"🔁", words:`
begin|bɪˈɡɪn|v|bắt đầu|The class begins at eight.|Lớp học bắt đầu lúc tám giờ.
finish|ˈfɪnɪʃ|v|kết thúc, làm xong|I finish work at five.|Tôi tan làm lúc năm giờ.
try|traɪ|v|thử, cố gắng|Try this cake!|Thử cái bánh này đi!
choose|tʃuːz|v|chọn|Choose one colour.|Chọn một màu.
decide|dɪˈsaɪd|v|quyết định|I decided to stay home.|Tôi quyết định ở nhà.
hope|həʊp|v|hy vọng|I hope you feel better.|Mong bạn thấy khỏe hơn.
believe|bɪˈliːv|v|tin|I don't believe him.|Tôi không tin anh ta.
understand|ˌʌndəˈstænd|v|hiểu|Do you understand?|Bạn có hiểu không?
know|nəʊ|v|biết|I don't know the answer.|Tôi không biết câu trả lời.
think|θɪŋk|v|nghĩ|I think it's a good idea.|Tôi nghĩ đó là ý hay.
feel|fiːl|v|cảm thấy|I feel much better now.|Giờ tôi thấy khỏe hơn nhiều.
send|send|v|gửi|I'll send you an email.|Tôi sẽ gửi email cho bạn.
bring|brɪŋ|v|mang đến|Bring your passport.|Mang theo hộ chiếu.
carry|ˈkæri|v|mang, xách|Can you carry this bag?|Bạn xách túi này giúp được không?
change|tʃeɪndʒ|v|thay đổi|I want to change my plan.|Tôi muốn đổi kế hoạch.
build|bɪld|v|xây dựng|They're building a new bridge.|Họ đang xây một cây cầu mới.
break|breɪk|v|làm vỡ|Who broke the window?|Ai làm vỡ cửa sổ?
fix|fɪks|v|sửa|Can you fix my bike?|Bạn sửa xe đạp giúp tôi được không?
find|faɪnd|v|tìm thấy|I can't find my keys.|Tôi không tìm thấy chìa khóa.
lose|luːz|v|làm mất|I lost my wallet.|Tôi làm mất ví.
wait for|ˈweɪt fə|phr v|chờ đợi|Wait for me!|Đợi tôi với!
look for|ˈlʊk fə|phr v|tìm kiếm|I'm looking for my glasses.|Tôi đang tìm kính.
turn on|ˌtɜːn ˈɒn|phr v|bật|Turn on the light, please.|Làm ơn bật đèn.
turn off|ˌtɜːn ˈɒf|phr v|tắt|Turn off your phone.|Tắt điện thoại đi.
put on|ˌpʊt ˈɒn|phr v|mặc vào|Put on your coat.|Mặc áo khoác vào.` },
 /* ---------- B1 ---------- */
 { id:"cooking", level:"B1", title:"Nấu ăn & ẩm thực", icon:"🍳", words:`
recipe|ˈresəpi|n|công thức nấu ăn|Can you give me the recipe?|Bạn cho tôi công thức được không?
ingredient|ɪnˈɡriːdiənt|n|nguyên liệu|We need five ingredients.|Chúng ta cần năm nguyên liệu.
boil|bɔɪl|v|luộc, đun sôi|Boil the eggs for ten minutes.|Luộc trứng mười phút.
fry|fraɪ|v|chiên, rán|Fry the onions until brown.|Phi hành cho đến khi vàng.
bake|beɪk|v|nướng (lò)|She bakes bread every weekend.|Cuối tuần nào cô ấy cũng nướng bánh mì.
grill|ɡrɪl|v|nướng (vỉ)|We grilled fish on the beach.|Chúng tôi nướng cá trên bãi biển.
chop|tʃɒp|v|thái, băm|Chop the garlic finely.|Băm nhỏ tỏi.
mix|mɪks|v|trộn|Mix the flour and sugar.|Trộn bột và đường.
taste|teɪst|v|nếm; có vị|Taste the soup. Is it salty?|Nếm súp xem. Có mặn không?
flavour|ˈfleɪvə|n|hương vị|This dish has a rich flavour.|Món này có hương vị đậm đà.
spicy|ˈspaɪsi|adj|cay|I love spicy food.|Tôi thích đồ cay.
sweet|swiːt|adj|ngọt|This cake is too sweet.|Bánh này ngọt quá.
sour|ˈsaʊə|adj|chua|Lemons are sour.|Chanh có vị chua.
bitter|ˈbɪtə|adj|đắng|Black coffee is bitter.|Cà phê đen đắng.
salty|ˈsɔːlti|adj|mặn|The fish sauce is very salty.|Nước mắm rất mặn.
raw|rɔː|adj|sống (chưa nấu)|Don't eat raw chicken.|Đừng ăn thịt gà sống.
delicious|dɪˈlɪʃəs|adj|ngon|This pho is delicious!|Phở này ngon quá!
menu|ˈmenjuː|n|thực đơn|Can I see the menu?|Cho tôi xem thực đơn.
order|ˈɔːdə|v|gọi món, đặt hàng|Are you ready to order?|Bạn gọi món chưa?
vegetarian|ˌvedʒəˈteəriən|adj|ăn chay|I'm vegetarian.|Tôi ăn chay.
dessert|dɪˈzɜːt|n|món tráng miệng|What's for dessert?|Tráng miệng có gì?
portion|ˈpɔːʃn|n|khẩu phần|The portions here are huge.|Khẩu phần ở đây rất lớn.
leftovers|ˈleftəʊvəz|n|đồ ăn thừa|We had leftovers for lunch.|Trưa nay chúng tôi ăn đồ ăn thừa.
diet|ˈdaɪət|n|chế độ ăn|A healthy diet is important.|Chế độ ăn lành mạnh rất quan trọng.
fresh|freʃ|adj|tươi|Buy fresh vegetables.|Mua rau tươi.` },
 { id:"fitness", level:"B1", title:"Cơ thể & rèn luyện", icon:"💪", words:`
exercise|ˈeksəsaɪz|n|bài tập thể dục|Regular exercise keeps you healthy.|Tập thể dục đều đặn giúp bạn khỏe.
muscle|ˈmʌsl|n|cơ bắp|My muscles hurt after the gym.|Cơ tôi đau sau khi tập gym.
stretch|stretʃ|v|giãn cơ, duỗi|Stretch before you run.|Hãy giãn cơ trước khi chạy.
injury|ˈɪndʒəri|n|chấn thương|He has a knee injury.|Anh ấy bị chấn thương đầu gối.
pain|peɪn|n|cơn đau|I have a pain in my back.|Tôi bị đau lưng.
ache|eɪk|n|sự đau nhức|I have a stomach ache.|Tôi bị đau bụng.
fever|ˈfiːvə|n|sốt|She has a high fever.|Cô ấy sốt cao.
cough|kɒf|n|ho|I have a bad cough.|Tôi bị ho nặng.
medicine|ˈmedsn|n|thuốc|Take this medicine twice a day.|Uống thuốc này hai lần một ngày.
recover|rɪˈkʌvə|v|hồi phục|He recovered quickly.|Anh ấy hồi phục nhanh.
weight|weɪt|n|cân nặng|I want to lose weight.|Tôi muốn giảm cân.
healthy|ˈhelθi|adj|khỏe mạnh, lành mạnh|Eat healthy food.|Ăn đồ ăn lành mạnh.
unhealthy|ʌnˈhelθi|adj|không lành mạnh|Fast food is unhealthy.|Đồ ăn nhanh không tốt cho sức khỏe.
energy|ˈenədʒi|n|năng lượng|I have no energy today.|Hôm nay tôi không có sức.
breathe|briːð|v|thở|Breathe in slowly.|Hít vào chậm.
heart|hɑːt|n|tim|Running is good for your heart.|Chạy bộ tốt cho tim.
blood|blʌd|n|máu|He gives blood every year.|Năm nào anh ấy cũng hiến máu.
bone|bəʊn|n|xương|She broke a bone in her arm.|Cô ấy bị gãy xương tay.
skin|skɪn|n|da|Protect your skin from the sun.|Bảo vệ da khỏi ánh nắng.
stomach|ˈstʌmək|n|dạ dày, bụng|My stomach hurts.|Tôi đau bụng.
shoulder|ˈʃəʊldə|n|vai|My shoulder is sore.|Vai tôi bị nhức.
knee|niː|n|đầu gối|I hurt my knee playing football.|Tôi đau đầu gối khi đá bóng.
yoga|ˈjəʊɡə|n|yoga|Yoga helps me relax.|Yoga giúp tôi thư giãn.
appointment|əˈpɔɪntmənt|n|cuộc hẹn|I have a doctor's appointment.|Tôi có hẹn khám bác sĩ.
sleepy|ˈsliːpi|adj|buồn ngủ|I feel sleepy after lunch.|Tôi thấy buồn ngủ sau bữa trưa.` },
 { id:"communication", level:"B1", title:"Giao tiếp & liên lạc", icon:"📱", words:`
message|ˈmesɪdʒ|n|tin nhắn|Send me a message later.|Lát nhắn tin cho tôi nhé.
call|kɔːl|v|gọi điện|I'll call you tonight.|Tối nay tôi sẽ gọi bạn.
reply|rɪˈplaɪ|v|trả lời|She didn't reply to my email.|Cô ấy không trả lời email của tôi.
conversation|ˌkɒnvəˈseɪʃn|n|cuộc trò chuyện|We had a long conversation.|Chúng tôi trò chuyện rất lâu.
discuss|dɪˈskʌs|v|thảo luận|Let's discuss it tomorrow.|Mai thảo luận nhé.
mention|ˈmenʃn|v|nhắc đến|He didn't mention the price.|Anh ấy không nhắc đến giá.
suggest|səˈdʒest|v|gợi ý, đề xuất|I suggest we leave early.|Tôi đề nghị chúng ta đi sớm.
complain|kəmˈpleɪn|v|phàn nàn|She complained about the noise.|Cô ấy phàn nàn về tiếng ồn.
describe|dɪˈskraɪb|v|miêu tả|Can you describe the man?|Bạn miêu tả người đàn ông đó được không?
repeat|rɪˈpiːt|v|nhắc lại|Could you repeat that, please?|Bạn nhắc lại được không?
pronounce|prəˈnaʊns|v|phát âm|How do you pronounce this word?|Từ này phát âm thế nào?
translate|trænsˈleɪt|v|dịch|Can you translate this for me?|Bạn dịch giúp tôi cái này được không?
accent|ˈæksənt|n|giọng (vùng miền)|She has a British accent.|Cô ấy có giọng Anh.
language|ˈlæŋɡwɪdʒ|n|ngôn ngữ|How many languages do you speak?|Bạn nói được mấy ngôn ngữ?
fluent|ˈfluːənt|adj|lưu loát|He's fluent in French.|Anh ấy nói tiếng Pháp lưu loát.
polite|pəˈlaɪt|adj|lịch sự|It's polite to say thank you.|Nói cảm ơn là lịch sự.
rude|ruːd|adj|thô lỗ|Don't be rude to the waiter.|Đừng thô lỗ với phục vụ.
voice|vɔɪs|n|giọng nói|She has a beautiful voice.|Cô ấy có giọng hát hay.
whisper|ˈwɪspə|v|thì thầm|Why are you whispering?|Sao bạn thì thầm vậy?
shout|ʃaʊt|v|hét|Don't shout at me!|Đừng quát tôi!
promise|ˈprɒmɪs|v|hứa|I promise I'll be on time.|Tôi hứa sẽ đúng giờ.
advice|ədˈvaɪs|n|lời khuyên|Can I give you some advice?|Tôi khuyên bạn một chút nhé?
hang up|ˌhæŋ ˈʌp|phr v|cúp máy|Don't hang up!|Đừng cúp máy!
get through|ˌɡet ˈθruː|phr v|gọi được, liên lạc được|I couldn't get through to her.|Tôi không gọi được cho cô ấy.
misunderstand|ˌmɪsʌndəˈstænd|v|hiểu lầm|Sorry, I misunderstood you.|Xin lỗi, tôi hiểu lầm bạn.` },
 { id:"phrasal1", level:"B1", title:"Cụm động từ B1", icon:"🔗", words:`
give up|ˌɡɪv ˈʌp|phr v|bỏ cuộc, từ bỏ|Don't give up!|Đừng bỏ cuộc!
find out|ˌfaɪnd ˈaʊt|phr v|tìm ra, phát hiện|I found out the truth.|Tôi đã biết được sự thật.
look after|ˌlʊk ˈɑːftə|phr v|chăm sóc|Can you look after my dog?|Bạn trông chó giúp tôi được không?
grow up|ˌɡrəʊ ˈʌp|phr v|lớn lên|I grew up in Hue.|Tôi lớn lên ở Huế.
pick up|ˌpɪk ˈʌp|phr v|đón; nhặt lên|I'll pick you up at seven.|Bảy giờ tôi sẽ đón bạn.
take off|ˌteɪk ˈɒf|phr v|cất cánh; cởi ra|The plane took off on time.|Máy bay cất cánh đúng giờ.
fill in|ˌfɪl ˈɪn|phr v|điền vào|Please fill in this form.|Vui lòng điền vào mẫu này.
go on|ˌɡəʊ ˈɒn|phr v|tiếp tục; xảy ra|What's going on?|Chuyện gì đang xảy ra vậy?
look forward to|ˌlʊk ˈfɔːwəd tə|phr v|mong đợi|I look forward to seeing you.|Tôi mong được gặp bạn.
set off|ˌset ˈɒf|phr v|khởi hành|We set off at dawn.|Chúng tôi khởi hành lúc bình minh.
check in|ˌtʃek ˈɪn|phr v|làm thủ tục nhận phòng / lên máy bay|We checked in at the hotel.|Chúng tôi nhận phòng khách sạn.
check out|ˌtʃek ˈaʊt|phr v|trả phòng; xem thử|Check out this video!|Xem video này đi!
work out|ˌwɜːk ˈaʊt|phr v|tập thể dục; tìm ra cách|I work out every morning.|Sáng nào tôi cũng tập.
calm down|ˌkɑːm ˈdaʊn|phr v|bình tĩnh lại|Calm down and listen.|Bình tĩnh và nghe này.
cheer up|ˌtʃɪər ˈʌp|phr v|vui lên|Cheer up! It's not so bad.|Vui lên! Không tệ thế đâu.
show up|ˌʃəʊ ˈʌp|phr v|xuất hiện, đến|He didn't show up.|Anh ấy không đến.
break down|ˌbreɪk ˈdaʊn|phr v|hỏng (máy)|Our car broke down.|Xe chúng tôi bị hỏng.
take up|ˌteɪk ˈʌp|phr v|bắt đầu (sở thích)|I took up swimming.|Tôi bắt đầu học bơi.
make up|ˌmeɪk ˈʌp|phr v|bịa ra; làm lành|He made up an excuse.|Anh ta bịa ra một lý do.
get up|ˌɡet ˈʌp|phr v|thức dậy|I get up at six.|Tôi dậy lúc sáu giờ.
throw away|ˌθrəʊ əˈweɪ|phr v|vứt đi|Don't throw away that box.|Đừng vứt cái hộp đó.
try on|ˌtraɪ ˈɒn|phr v|mặc thử|Can I try on these shoes?|Tôi đi thử đôi giày này được không?
run into|ˌrʌn ˈɪntuː|phr v|tình cờ gặp|I ran into an old friend.|Tôi tình cờ gặp một người bạn cũ.
come back|ˌkʌm ˈbæk|phr v|quay lại|Come back soon!|Sớm quay lại nhé!
sort out|ˌsɔːt ˈaʊt|phr v|giải quyết, sắp xếp|Don't worry, I'll sort it out.|Đừng lo, tôi sẽ giải quyết.` }
];
