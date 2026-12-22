/* ================= KHO TỪ VỰNG THEO CẤP A1 → C2 =================
 Mỗi cấp 6 chủ đề; mỗi lộ trình của cấp học 2 chủ đề (lộ trình 1: chủ đề 1–2, lộ trình 2: 3–4, lộ trình 3: 5–6).
 Mỗi dòng: "từ|IPA (giọng Anh)|loại từ|nghĩa|câu ví dụ|nghĩa câu ví dụ"
*/
var VOCAB_LEVEL = { family:"A1", food:"A1", home:"A1", work:"A2", travel:"A2", shopping:"A2", health:"A2", feelings:"A2" };
var WORDBANK = [
 /* ---------- A1 ---------- */
 { id:"time", level:"A1", title:"Số, giờ & ngày tháng", icon:"🕐", words:`
today|təˈdeɪ|adv|hôm nay|Today is Monday.|Hôm nay là thứ Hai.
tomorrow|təˈmɒrəʊ|adv|ngày mai|See you tomorrow!|Hẹn gặp ngày mai!
yesterday|ˈjestədeɪ|adv|hôm qua|I was at home yesterday.|Hôm qua tôi ở nhà.
week|wiːk|n|tuần|I go swimming twice a week.|Tôi đi bơi hai lần một tuần.
month|mʌnθ|n|tháng|My birthday is next month.|Sinh nhật tôi vào tháng sau.
year|jɪə|n|năm|I am twenty years old.|Tôi hai mươi tuổi.
morning|ˈmɔːnɪŋ|n|buổi sáng|I drink coffee every morning.|Sáng nào tôi cũng uống cà phê.
afternoon|ˌɑːftəˈnuːn|n|buổi chiều|The shop closes in the afternoon.|Cửa hàng đóng cửa vào buổi chiều.
evening|ˈiːvnɪŋ|n|buổi tối|We watch TV in the evening.|Buổi tối chúng tôi xem tivi.
hour|ˈaʊə|n|giờ, tiếng đồng hồ|The film is two hours long.|Bộ phim dài hai tiếng.
minute|ˈmɪnɪt|n|phút|Wait a minute, please.|Vui lòng đợi một phút.
weekend|ˌwiːkˈend|n|cuối tuần|What do you do at the weekend?|Cuối tuần bạn làm gì?
early|ˈɜːli|adj|sớm|I get up early.|Tôi dậy sớm.
late|leɪt|adj|muộn, trễ|Sorry, I'm late.|Xin lỗi, tôi đến muộn.
number|ˈnʌmbə|n|số|What's your phone number?|Số điện thoại của bạn là gì?` },
 { id:"body", level:"A1", title:"Cơ thể & quần áo", icon:"👕", words:`
head|hed|n|đầu|My head hurts.|Tôi bị đau đầu.
hand|hænd|n|bàn tay|Wash your hands before lunch.|Rửa tay trước bữa trưa nhé.
eye|aɪ|n|mắt|She has brown eyes.|Cô ấy có đôi mắt nâu.
mouth|maʊθ|n|miệng|Open your mouth, please.|Vui lòng há miệng ra.
leg|leɡ|n|chân (cả cẳng)|I broke my leg last year.|Năm ngoái tôi bị gãy chân.
foot|fʊt|n|bàn chân|My left foot is cold.|Bàn chân trái của tôi lạnh.
hair|heə|n|tóc|He has short black hair.|Anh ấy có tóc đen ngắn.
shirt|ʃɜːt|n|áo sơ mi|I need a white shirt for work.|Tôi cần một chiếc sơ mi trắng để đi làm.
trousers|ˈtraʊzəz|n|quần dài|These trousers are too long.|Cái quần này dài quá.
shoes|ʃuːz|n|giày|Take off your shoes, please.|Vui lòng cởi giày ra.
dress|dres|n|váy liền|She's wearing a red dress.|Cô ấy đang mặc váy đỏ.
jacket|ˈdʒækɪt|n|áo khoác|Take a jacket. It's cold.|Mang áo khoác đi. Trời lạnh.
hat|hæt|n|mũ|I like your hat!|Mình thích cái mũ của bạn!
wear|weə|v|mặc, đội, đeo|I wear glasses.|Tôi đeo kính.
clothes|kləʊðz|n|quần áo|I buy new clothes every summer.|Mùa hè nào tôi cũng mua quần áo mới.` },
 { id:"daily", level:"A1", title:"Sinh hoạt hằng ngày", icon:"⏰", words:`
wake up|weɪk ʌp|phr v|thức dậy|I wake up at six.|Tôi thức dậy lúc sáu giờ.
get up|ɡet ʌp|phr v|ra khỏi giường|I get up at half past six.|Sáu rưỡi tôi ra khỏi giường.
brush|brʌʃ|v|chải, đánh (răng)|Brush your teeth twice a day.|Đánh răng hai lần một ngày.
shower|ˈʃaʊə|n|vòi sen, tắm|I have a shower every morning.|Sáng nào tôi cũng tắm.
cook|kʊk|v|nấu ăn|My dad cooks on Sundays.|Bố tôi nấu ăn vào Chủ nhật.
clean|kliːn|v|lau dọn|I clean my room on Saturday.|Tôi dọn phòng vào thứ Bảy.
study|ˈstʌdi|v|học|I study English every day.|Tôi học tiếng Anh mỗi ngày.
work|wɜːk|v|làm việc|She works in a bank.|Cô ấy làm việc ở ngân hàng.
sleep|sliːp|v|ngủ|I sleep eight hours a night.|Mỗi đêm tôi ngủ tám tiếng.
walk|wɔːk|v|đi bộ|I walk to school.|Tôi đi bộ đến trường.
drive|draɪv|v|lái xe|Can you drive?|Bạn biết lái xe không?
read|riːd|v|đọc|I read before bed.|Tôi đọc sách trước khi ngủ.
listen|ˈlɪsn|v|nghe|I listen to music on the bus.|Tôi nghe nhạc trên xe buýt.
usually|ˈjuːʒuəli|adv|thường thường|I usually eat at home.|Tôi thường ăn ở nhà.
never|ˈnevə|adv|không bao giờ|I never drink coffee at night.|Tôi không bao giờ uống cà phê buổi tối.` },
 /* ---------- A2 ---------- */
 { id:"weather", level:"A2", title:"Thời tiết & thiên nhiên", icon:"🌦️", words:`
weather|ˈweðə|n|thời tiết|What's the weather like today?|Hôm nay thời tiết thế nào?
sunny|ˈsʌni|adj|nắng|It's sunny and warm.|Trời nắng và ấm.
cloudy|ˈklaʊdi|adj|nhiều mây|It's cloudy this morning.|Sáng nay trời nhiều mây.
windy|ˈwɪndi|adj|có gió|It's too windy for a picnic.|Gió quá, không đi dã ngoại được.
storm|stɔːm|n|cơn bão|There was a big storm last night.|Đêm qua có một cơn bão lớn.
temperature|ˈtemprətʃə|n|nhiệt độ|The temperature is 35 degrees.|Nhiệt độ là 35 độ.
season|ˈsiːzn|n|mùa|Summer is my favourite season.|Mùa hè là mùa tôi thích nhất.
forest|ˈfɒrɪst|n|rừng|We walked through the forest.|Chúng tôi đi bộ xuyên qua khu rừng.
river|ˈrɪvə|n|sông|The river is very long.|Con sông rất dài.
mountain|ˈmaʊntən|n|núi|We climbed a mountain in Sa Pa.|Chúng tôi leo núi ở Sa Pa.
beach|biːtʃ|n|bãi biển|Let's go to the beach!|Đi biển thôi!
island|ˈaɪlənd|n|hòn đảo|Phu Quoc is a beautiful island.|Phú Quốc là một hòn đảo đẹp.
wet|wet|adj|ướt|My shoes are wet.|Giày của tôi bị ướt.
dry|draɪ|adj|khô|The dry season starts in November.|Mùa khô bắt đầu vào tháng Mười Một.
umbrella|ʌmˈbrelə|n|cái ô|Don't forget your umbrella.|Đừng quên mang ô nhé.` },
 /* ---------- B1 ---------- */
 { id:"education", level:"B1", title:"Giáo dục", icon:"🎓", words:`
subject|ˈsʌbdʒɪkt|n|môn học|Maths is my favourite subject.|Toán là môn tôi thích nhất.
exam|ɪɡˈzæm|n|kỳ thi|I passed the exam!|Tôi đã đỗ kỳ thi!
degree|dɪˈɡriː|n|bằng đại học|She has a degree in law.|Cô ấy có bằng luật.
knowledge|ˈnɒlɪdʒ|n|kiến thức|Reading improves your knowledge.|Đọc sách làm tăng kiến thức.
improve|ɪmˈpruːv|v|cải thiện|I want to improve my speaking.|Tôi muốn cải thiện kỹ năng nói.
practise|ˈpræktɪs|v|luyện tập|Practise a little every day.|Mỗi ngày luyện một chút.
mistake|mɪˈsteɪk|n|lỗi sai|Everyone makes mistakes.|Ai cũng mắc lỗi.
explain|ɪkˈspleɪn|v|giải thích|Can you explain this word?|Bạn giải thích từ này được không?
remember|rɪˈmembə|v|nhớ|I can't remember his name.|Tôi không nhớ tên anh ấy.
forget|fəˈɡet|v|quên|Don't forget your homework.|Đừng quên bài tập về nhà.
course|kɔːs|n|khóa học|I'm taking an online course.|Tôi đang học một khóa trực tuyến.
skill|skɪl|n|kỹ năng|Listening is an important skill.|Nghe là một kỹ năng quan trọng.
fail|feɪl|v|trượt, thất bại|He failed his driving test.|Anh ấy trượt bài thi lái xe.
pass|pɑːs|v|đỗ, vượt qua|I hope I pass.|Tôi hy vọng sẽ đỗ.
scholarship|ˈskɒləʃɪp|n|học bổng|She won a scholarship to study abroad.|Cô ấy giành học bổng du học.` },
 { id:"technology", level:"B1", title:"Công nghệ", icon:"💻", words:`
device|dɪˈvaɪs|n|thiết bị|Turn off all devices, please.|Vui lòng tắt mọi thiết bị.
download|ˌdaʊnˈləʊd|v|tải xuống|Download the app for free.|Tải ứng dụng miễn phí.
password|ˈpɑːswɜːd|n|mật khẩu|I forgot my password again.|Tôi lại quên mật khẩu rồi.
screen|skriːn|n|màn hình|My phone screen is broken.|Màn hình điện thoại tôi bị vỡ.
battery|ˈbætri|n|pin|My battery is almost dead.|Pin của tôi sắp hết.
charge|tʃɑːdʒ|v|sạc|I need to charge my phone.|Tôi cần sạc điện thoại.
website|ˈwebsaɪt|n|trang web|Check our website for details.|Xem chi tiết trên trang web của chúng tôi.
online|ˌɒnˈlaɪn|adj|trực tuyến|I buy most things online.|Tôi mua hầu hết đồ trên mạng.
update|ˌʌpˈdeɪt|v|cập nhật|Please update your software.|Vui lòng cập nhật phần mềm.
search|sɜːtʃ|v|tìm kiếm|Search for it on Google.|Tìm nó trên Google.
upload|ˌʌpˈləʊd|v|tải lên|I uploaded the photos last night.|Tối qua tôi đã tải ảnh lên.
account|əˈkaʊnt|n|tài khoản|Create a free account.|Tạo một tài khoản miễn phí.
connect|kəˈnekt|v|kết nối|I can't connect to the Wi-Fi.|Tôi không kết nối được Wi-Fi.
invent|ɪnˈvent|v|phát minh|Who invented the telephone?|Ai đã phát minh ra điện thoại?
robot|ˈrəʊbɒt|n|người máy|Robots can do dangerous jobs.|Người máy có thể làm việc nguy hiểm.` },
 { id:"environment", level:"B1", title:"Môi trường", icon:"🌱", words:`
environment|ɪnˈvaɪrənmənt|n|môi trường|We must protect the environment.|Chúng ta phải bảo vệ môi trường.
pollution|pəˈluːʃn|n|ô nhiễm|Air pollution is a big problem.|Ô nhiễm không khí là vấn đề lớn.
recycle|ˌriːˈsaɪkl|v|tái chế|We recycle paper and plastic.|Chúng tôi tái chế giấy và nhựa.
waste|weɪst|n|rác thải, sự lãng phí|Don't waste water.|Đừng lãng phí nước.
plastic|ˈplæstɪk|n|nhựa|Say no to plastic bags.|Hãy nói không với túi nhựa.
climate|ˈklaɪmət|n|khí hậu|The climate is changing fast.|Khí hậu đang thay đổi nhanh.
energy|ˈenədʒi|n|năng lượng|Solar energy is clean.|Năng lượng mặt trời là năng lượng sạch.
save|seɪv|v|tiết kiệm, cứu|Turn off the lights to save energy.|Tắt đèn để tiết kiệm điện.
protect|prəˈtekt|v|bảo vệ|Trees protect us from floods.|Cây xanh bảo vệ ta khỏi lũ lụt.
flood|flʌd|n|lũ lụt|The flood destroyed many houses.|Trận lũ phá hủy nhiều ngôi nhà.
rubbish|ˈrʌbɪʃ|n|rác|Put your rubbish in the bin.|Bỏ rác vào thùng.
wildlife|ˈwaɪldlaɪf|n|động vật hoang dã|The park is full of wildlife.|Công viên đầy động vật hoang dã.
global warming|ˌɡləʊbl ˈwɔːmɪŋ|n|sự nóng lên toàn cầu|Global warming melts the ice.|Trái đất nóng lên làm tan băng.
reduce|rɪˈdjuːs|v|giảm|We should reduce our waste.|Chúng ta nên giảm rác thải.
natural|ˈnætʃrəl|adj|tự nhiên|We use natural products.|Chúng tôi dùng sản phẩm tự nhiên.` },
 { id:"media", level:"B1", title:"Truyền thông & giải trí", icon:"📺", words:`
news|njuːz|n|tin tức|I read the news every morning.|Sáng nào tôi cũng đọc tin tức.
article|ˈɑːtɪkl|n|bài báo|I read an interesting article.|Tôi đã đọc một bài báo thú vị.
advertisement|ədˈvɜːtɪsmənt|n|quảng cáo|There are too many advertisements.|Có quá nhiều quảng cáo.
channel|ˈtʃænl|n|kênh|Which channel is the match on?|Trận đấu chiếu trên kênh nào?
series|ˈsɪəriːz|n|loạt phim|I'm watching a new series.|Tôi đang xem một loạt phim mới.
audience|ˈɔːdiəns|n|khán giả|The audience loved the show.|Khán giả rất thích chương trình.
journalist|ˈdʒɜːnəlɪst|n|nhà báo|She works as a journalist.|Cô ấy làm nhà báo.
interview|ˈɪntəvjuː|n|cuộc phỏng vấn|I watched an interview with the singer.|Tôi xem cuộc phỏng vấn ca sĩ đó.
famous|ˈfeɪməs|adj|nổi tiếng|He's a famous actor.|Anh ấy là diễn viên nổi tiếng.
post|pəʊst|v|đăng (lên mạng)|She posts photos every day.|Cô ấy đăng ảnh mỗi ngày.
share|ʃeə|v|chia sẻ|Please share this video.|Hãy chia sẻ video này.
comment|ˈkɒment|n|bình luận|Leave a comment below.|Để lại bình luận bên dưới.
headline|ˈhedlaɪn|n|tiêu đề báo|Did you see today's headlines?|Bạn xem tiêu đề báo hôm nay chưa?
entertainment|ˌentəˈteɪnmənt|n|giải trí|TV is my main entertainment.|Tivi là thú giải trí chính của tôi.
fan|fæn|n|người hâm mộ|I'm a big fan of this band.|Tôi rất hâm mộ ban nhạc này.` },
 { id:"money", level:"B1", title:"Tiền bạc", icon:"💰", words:`
salary|ˈsæləri|n|lương|She earns a good salary.|Cô ấy được lương cao.
earn|ɜːn|v|kiếm (tiền)|How much do you earn?|Bạn kiếm được bao nhiêu?
spend|spend|v|tiêu (tiền), dành (thời gian)|I spend too much on coffee.|Tôi tiêu quá nhiều tiền vào cà phê.
afford|əˈfɔːd|v|đủ khả năng chi trả|I can't afford a new car.|Tôi không đủ tiền mua xe mới.
borrow|ˈbɒrəʊ|v|vay, mượn|Can I borrow some money?|Tôi mượn ít tiền được không?
lend|lend|v|cho vay, cho mượn|I can lend you 100,000 dong.|Tôi có thể cho bạn mượn 100.000 đồng.
budget|ˈbʌdʒɪt|n|ngân sách|We're on a tight budget.|Chúng tôi đang eo hẹp ngân sách.
cash|kæʃ|n|tiền mặt|Do you accept cash?|Bạn có nhận tiền mặt không?
bill|bɪl|n|hóa đơn|Can we have the bill, please?|Cho chúng tôi xin hóa đơn.
discount|ˈdɪskaʊnt|n|giảm giá|Students get a 10% discount.|Sinh viên được giảm 10%.
expensive|ɪkˈspensɪv|adj|đắt|This phone is too expensive.|Chiếc điện thoại này đắt quá.
cheap|tʃiːp|adj|rẻ|Street food is cheap and tasty.|Đồ ăn đường phố rẻ và ngon.
bank|bæŋk|n|ngân hàng|I need to go to the bank.|Tôi cần ra ngân hàng.
debt|det|n|món nợ|He finally paid off his debt.|Cuối cùng anh ấy cũng trả hết nợ.
tip|tɪp|n|tiền boa|We left a tip for the waiter.|Chúng tôi để lại tiền boa cho phục vụ.` },
 { id:"relationships", level:"B1", title:"Các mối quan hệ", icon:"🤝", words:`
relationship|rɪˈleɪʃnʃɪp|n|mối quan hệ|They have a good relationship.|Họ có mối quan hệ tốt.
neighbour|ˈneɪbə|n|hàng xóm|Our neighbours are very kind.|Hàng xóm của chúng tôi rất tốt.
colleague|ˈkɒliːɡ|n|đồng nghiệp|I had lunch with a colleague.|Tôi ăn trưa với một đồng nghiệp.
get on with|ɡet ˈɒn wɪð|phr v|hòa hợp với|I get on well with my sister.|Tôi rất hợp với chị gái.
argue|ˈɑːɡjuː|v|cãi nhau|They often argue about money.|Họ hay cãi nhau về tiền bạc.
trust|trʌst|v|tin tưởng|I trust my best friend completely.|Tôi hoàn toàn tin bạn thân của mình.
support|səˈpɔːt|v|ủng hộ, hỗ trợ|My family always supports me.|Gia đình luôn ủng hộ tôi.
apologise|əˈpɒlədʒaɪz|v|xin lỗi|He apologised for being late.|Anh ấy xin lỗi vì đến muộn.
marry|ˈmæri|v|kết hôn|They married last spring.|Họ kết hôn vào mùa xuân năm ngoái.
divorce|dɪˈvɔːs|n|ly hôn|Their divorce was difficult.|Cuộc ly hôn của họ rất khó khăn.
date|deɪt|v|hẹn hò|They've been dating for a year.|Họ đã hẹn hò được một năm.
respect|rɪˈspekt|n|sự tôn trọng|Show respect to older people.|Hãy tôn trọng người lớn tuổi.
generous|ˈdʒenərəs|adj|hào phóng|She's generous with her time.|Cô ấy rất hào phóng thời gian của mình.
jealous|ˈdʒeləs|adj|ghen tị|Don't be jealous of others.|Đừng ghen tị với người khác.
keep in touch|kiːp ɪn ˈtʌtʃ|phr|giữ liên lạc|Let's keep in touch!|Mình giữ liên lạc nhé!` },
 /* ---------- B2 ---------- */
 { id:"career", level:"B2", title:"Sự nghiệp & kinh doanh", icon:"💼", words:`
career|kəˈrɪə|n|sự nghiệp|She wants a career in finance.|Cô ấy muốn theo nghề tài chính.
promotion|prəˈməʊʃn|n|sự thăng chức|He got a promotion last month.|Tháng trước anh ấy được thăng chức.
negotiate|nɪˈɡəʊʃieɪt|v|đàm phán|We need to negotiate a better price.|Ta cần đàm phán giá tốt hơn.
deadline|ˈdedlaɪn|n|hạn chót|The deadline is Friday.|Hạn chót là thứ Sáu.
responsibility|rɪˌspɒnsəˈbɪləti|n|trách nhiệm|It's my responsibility to check the data.|Kiểm tra dữ liệu là trách nhiệm của tôi.
resign|rɪˈzaɪn|v|từ chức, nghỉ việc|She resigned to start her own company.|Cô ấy nghỉ việc để mở công ty riêng.
recruit|rɪˈkruːt|v|tuyển dụng|We're recruiting new engineers.|Chúng tôi đang tuyển kỹ sư mới.
profit|ˈprɒfɪt|n|lợi nhuận|The company made a huge profit.|Công ty thu lợi nhuận khổng lồ.
competitor|kəmˈpetɪtə|n|đối thủ cạnh tranh|Our main competitor lowered its prices.|Đối thủ chính đã hạ giá.
launch|lɔːntʃ|v|ra mắt|They will launch the product in May.|Họ sẽ ra mắt sản phẩm vào tháng Năm.
customer|ˈkʌstəmə|n|khách hàng|The customer is always right.|Khách hàng luôn đúng.
strategy|ˈstrætədʒi|n|chiến lược|We need a new marketing strategy.|Chúng ta cần chiến lược marketing mới.
efficient|ɪˈfɪʃnt|adj|hiệu quả|This system is more efficient.|Hệ thống này hiệu quả hơn.
qualification|ˌkwɒlɪfɪˈkeɪʃn|n|bằng cấp, trình độ|What qualifications do you have?|Bạn có bằng cấp gì?
experienced|ɪkˈspɪəriənst|adj|có kinh nghiệm|We're looking for an experienced manager.|Chúng tôi tìm quản lý có kinh nghiệm.` },
 { id:"society", level:"B2", title:"Xã hội", icon:"🏙️", words:`
community|kəˈmjuːnəti|n|cộng đồng|The local community helped a lot.|Cộng đồng địa phương đã giúp rất nhiều.
population|ˌpɒpjuˈleɪʃn|n|dân số|The population is growing fast.|Dân số đang tăng nhanh.
poverty|ˈpɒvəti|n|sự nghèo đói|Millions still live in poverty.|Hàng triệu người vẫn sống trong nghèo đói.
equality|iˈkwɒləti|n|sự bình đẳng|We believe in gender equality.|Chúng tôi tin vào bình đẳng giới.
homeless|ˈhəʊmləs|adj|vô gia cư|The charity helps homeless people.|Tổ chức từ thiện giúp người vô gia cư.
volunteer|ˌvɒlənˈtɪə|n|tình nguyện viên|She works as a volunteer at weekends.|Cuối tuần cô ấy làm tình nguyện viên.
charity|ˈtʃærəti|n|tổ chức từ thiện|They gave money to charity.|Họ quyên tiền cho từ thiện.
unemployment|ˌʌnɪmˈplɔɪmənt|n|thất nghiệp|Unemployment fell last year.|Năm ngoái tỷ lệ thất nghiệp giảm.
tradition|trəˈdɪʃn|n|truyền thống|It's a family tradition.|Đó là truyền thống gia đình.
generation|ˌdʒenəˈreɪʃn|n|thế hệ|The younger generation uses social media more.|Thế hệ trẻ dùng mạng xã hội nhiều hơn.
urban|ˈɜːbən|adj|thuộc đô thị|Urban areas are becoming crowded.|Các khu đô thị ngày càng đông đúc.
rural|ˈrʊərəl|adj|thuộc nông thôn|Many people leave rural areas.|Nhiều người rời khỏi nông thôn.
discrimination|dɪˌskrɪmɪˈneɪʃn|n|sự phân biệt đối xử|Discrimination at work is illegal.|Phân biệt đối xử nơi làm việc là phạm luật.
welfare|ˈwelfeə|n|phúc lợi|The government spends a lot on welfare.|Chính phủ chi nhiều cho phúc lợi.
diverse|daɪˈvɜːs|adj|đa dạng|London is a very diverse city.|London là một thành phố rất đa dạng.` },
 { id:"science", level:"B2", title:"Khoa học & sức khỏe", icon:"🔬", words:`
research|rɪˈsɜːtʃ|n|nghiên cứu|New research shows coffee is healthy.|Nghiên cứu mới cho thấy cà phê tốt cho sức khỏe.
experiment|ɪkˈsperɪmənt|n|thí nghiệm|They did an experiment on mice.|Họ làm thí nghiệm trên chuột.
evidence|ˈevɪdəns|n|bằng chứng|There's no evidence for that claim.|Không có bằng chứng cho khẳng định đó.
theory|ˈθɪəri|n|lý thuyết|In theory, it should work.|Về lý thuyết thì nó sẽ hoạt động.
discover|dɪˈskʌvə|v|khám phá|Scientists discovered a new planet.|Các nhà khoa học phát hiện một hành tinh mới.
disease|dɪˈziːz|n|bệnh tật|Heart disease is very common.|Bệnh tim rất phổ biến.
treatment|ˈtriːtmənt|n|sự điều trị|The treatment was successful.|Việc điều trị đã thành công.
symptom|ˈsɪmptəm|n|triệu chứng|Fever is a common symptom.|Sốt là triệu chứng thường gặp.
prevent|prɪˈvent|v|ngăn ngừa|Exercise helps prevent illness.|Tập thể dục giúp ngăn ngừa bệnh.
nutrition|njuˈtrɪʃn|n|dinh dưỡng|Good nutrition is important for children.|Dinh dưỡng tốt rất quan trọng với trẻ em.
mental health|ˌmentl ˈhelθ|n|sức khỏe tinh thần|Talk about your mental health.|Hãy nói về sức khỏe tinh thần của bạn.
vaccine|ˈvæksiːn|n|vắc-xin|The vaccine is free for children.|Vắc-xin miễn phí cho trẻ em.
data|ˈdeɪtə|n|dữ liệu|We collected data from 500 people.|Chúng tôi thu thập dữ liệu từ 500 người.
conclusion|kənˈkluːʒn|n|kết luận|What's your conclusion?|Kết luận của bạn là gì?
species|ˈspiːʃiːz|n|loài|This species is in danger.|Loài này đang gặp nguy hiểm.` },
 { id:"law", level:"B2", title:"Tội phạm & pháp luật", icon:"⚖️", words:`
crime|kraɪm|n|tội phạm|Crime has fallen in the city.|Tội phạm trong thành phố đã giảm.
arrest|əˈrest|v|bắt giữ|Police arrested two men.|Cảnh sát bắt giữ hai người đàn ông.
guilty|ˈɡɪlti|adj|có tội|The court found him guilty.|Tòa tuyên anh ta có tội.
innocent|ˈɪnəsnt|adj|vô tội|She says she is innocent.|Cô ấy nói mình vô tội.
witness|ˈwɪtnəs|n|nhân chứng|A witness saw the accident.|Một nhân chứng đã thấy vụ tai nạn.
judge|dʒʌdʒ|n|thẩm phán|The judge gave him five years.|Thẩm phán tuyên anh ta năm năm tù.
prison|ˈprɪzn|n|nhà tù|He spent ten years in prison.|Anh ta ngồi tù mười năm.
steal|stiːl|v|ăn trộm|Someone stole my bike.|Ai đó đã trộm xe đạp của tôi.
fine|faɪn|n|tiền phạt|I got a fine for speeding.|Tôi bị phạt vì chạy quá tốc độ.
illegal|ɪˈliːɡl|adj|bất hợp pháp|It's illegal to park here.|Đỗ xe ở đây là phạm luật.
victim|ˈvɪktɪm|n|nạn nhân|The victim was taken to hospital.|Nạn nhân được đưa đến bệnh viện.
investigate|ɪnˈvestɪɡeɪt|v|điều tra|Police are investigating the case.|Cảnh sát đang điều tra vụ án.
punishment|ˈpʌnɪʃmənt|n|hình phạt|The punishment was too harsh.|Hình phạt quá nặng.
lawyer|ˈlɔːjə|n|luật sư|You should talk to a lawyer.|Bạn nên nói chuyện với luật sư.
fraud|frɔːd|n|gian lận, lừa đảo|Online fraud is increasing.|Lừa đảo trực tuyến ngày càng tăng.` },
 { id:"arts", level:"B2", title:"Nghệ thuật & văn hóa", icon:"🎨", words:`
exhibition|ˌeksɪˈbɪʃn|n|triển lãm|We went to a photo exhibition.|Chúng tôi đi xem triển lãm ảnh.
performance|pəˈfɔːməns|n|buổi biểu diễn|Her performance was amazing.|Màn biểu diễn của cô ấy thật tuyệt.
masterpiece|ˈmɑːstəpiːs|n|kiệt tác|This painting is a masterpiece.|Bức tranh này là một kiệt tác.
novel|ˈnɒvl|n|tiểu thuyết|I'm reading a novel by a Vietnamese author.|Tôi đang đọc tiểu thuyết của một tác giả Việt.
author|ˈɔːθə|n|tác giả|Who is the author of this book?|Ai là tác giả cuốn sách này?
plot|plɒt|n|cốt truyện|The plot was hard to follow.|Cốt truyện khó theo dõi.
character|ˈkærəktə|n|nhân vật|The main character is a young doctor.|Nhân vật chính là một bác sĩ trẻ.
review|rɪˈvjuː|n|bài đánh giá|The film got great reviews.|Bộ phim nhận đánh giá rất tốt.
heritage|ˈherɪtɪdʒ|n|di sản|Hoi An is a World Heritage Site.|Hội An là Di sản Thế giới.
festival|ˈfestɪvl|n|lễ hội|The music festival lasts three days.|Lễ hội âm nhạc kéo dài ba ngày.
creative|kriˈeɪtɪv|adj|sáng tạo|She's very creative.|Cô ấy rất sáng tạo.
inspire|ɪnˈspaɪə|v|truyền cảm hứng|His story inspired me.|Câu chuyện của anh ấy truyền cảm hứng cho tôi.
audience|ˈɔːdiəns|n|khán giả|The audience stood and clapped.|Khán giả đứng dậy vỗ tay.
gallery|ˈɡæləri|n|phòng trưng bày|The gallery is free on Sundays.|Phòng tranh miễn phí vào Chủ nhật.
classical|ˈklæsɪkl|adj|cổ điển|I love classical music.|Tôi yêu nhạc cổ điển.` },
 { id:"opinion", level:"B2", title:"Bày tỏ ý kiến & nối ý", icon:"🗣️", words:`
however|haʊˈevə|adv|tuy nhiên|It's cheap. However, it's slow.|Nó rẻ. Tuy nhiên, nó chậm.
although|ɔːlˈðəʊ|conj|mặc dù|Although it rained, we went out.|Mặc dù trời mưa, chúng tôi vẫn ra ngoài.
therefore|ˈðeəfɔː|adv|vì vậy|He was ill; therefore, he stayed home.|Anh ấy ốm, vì vậy ở nhà.
moreover|mɔːrˈəʊvə|adv|hơn nữa|It's fast. Moreover, it's free.|Nó nhanh. Hơn nữa, nó miễn phí.
in my opinion|ɪn maɪ əˈpɪnjən|phr|theo ý tôi|In my opinion, it's too expensive.|Theo tôi, nó quá đắt.
on the other hand|ɒn ði ˈʌðə hænd|phr|mặt khác|On the other hand, it saves time.|Mặt khác, nó tiết kiệm thời gian.
agree|əˈɡriː|v|đồng ý|I totally agree with you.|Tôi hoàn toàn đồng ý với bạn.
disagree|ˌdɪsəˈɡriː|v|không đồng ý|I'm afraid I disagree.|E là tôi không đồng ý.
point of view|ˌpɔɪnt əv ˈvjuː|n|quan điểm|I understand your point of view.|Tôi hiểu quan điểm của bạn.
advantage|ədˈvɑːntɪdʒ|n|ưu điểm|The main advantage is the price.|Ưu điểm chính là giá cả.
disadvantage|ˌdɪsədˈvɑːntɪdʒ|n|nhược điểm|One disadvantage is the noise.|Một nhược điểm là tiếng ồn.
convince|kənˈvɪns|v|thuyết phục|She convinced me to try it.|Cô ấy thuyết phục tôi thử.
claim|kleɪm|v|khẳng định|He claims he saw a ghost.|Anh ta khẳng định đã thấy ma.
whereas|weərˈæz|conj|trong khi (đối lập)|I like tea, whereas she likes coffee.|Tôi thích trà, trong khi cô ấy thích cà phê.
as a result|æz ə rɪˈzʌlt|phr|kết quả là|He trained hard. As a result, he won.|Anh ấy tập chăm. Kết quả là đã thắng.` },
 /* ---------- C1 ---------- */
 { id:"academic", level:"C1", title:"Ngôn ngữ học thuật", icon:"📚", words:`
hypothesis|haɪˈpɒθəsɪs|n|giả thuyết|The data supports our hypothesis.|Dữ liệu ủng hộ giả thuyết của chúng tôi.
analyse|ˈænəlaɪz|v|phân tích|We analysed the results carefully.|Chúng tôi phân tích kết quả cẩn thận.
significant|sɪɡˈnɪfɪkənt|adj|đáng kể|There was a significant increase in sales.|Doanh số tăng đáng kể.
indicate|ˈɪndɪkeɪt|v|cho thấy|The results indicate a clear trend.|Kết quả cho thấy xu hướng rõ ràng.
assumption|əˈsʌmpʃn|n|giả định|That's a dangerous assumption.|Đó là một giả định nguy hiểm.
framework|ˈfreɪmwɜːk|n|khung (lý thuyết)|We need a clear framework.|Chúng ta cần một khung rõ ràng.
methodology|ˌmeθəˈdɒlədʒi|n|phương pháp luận|The methodology was criticised.|Phương pháp luận đã bị phê bình.
furthermore|ˌfɜːðəˈmɔː|adv|hơn nữa|Furthermore, the costs are lower.|Hơn nữa, chi phí thấp hơn.
consequently|ˈkɒnsɪkwəntli|adv|do đó|Consequently, prices rose.|Do đó, giá tăng.
substantial|səbˈstænʃl|adj|lớn, đáng kể|They invested a substantial amount.|Họ đầu tư một khoản đáng kể.
comprehensive|ˌkɒmprɪˈhensɪv|adj|toàn diện|It's a comprehensive guide.|Đó là một hướng dẫn toàn diện.
derive|dɪˈraɪv|v|bắt nguồn, rút ra|Many English words derive from Latin.|Nhiều từ tiếng Anh bắt nguồn từ tiếng Latinh.
interpret|ɪnˈtɜːprɪt|v|diễn giải|How do you interpret this data?|Bạn diễn giải dữ liệu này thế nào?
underlying|ˌʌndəˈlaɪɪŋ|adj|cơ bản, ẩn bên dưới|What's the underlying cause?|Nguyên nhân sâu xa là gì?
validity|vəˈlɪdəti|n|tính hợp lệ|Some question the validity of the test.|Một số người nghi ngờ tính hợp lệ của bài kiểm tra.` },
 { id:"politics", level:"C1", title:"Chính trị & chính sách", icon:"🏛️", words:`
legislation|ˌledʒɪsˈleɪʃn|n|luật pháp, sự lập pháp|New legislation protects workers.|Luật mới bảo vệ người lao động.
policy|ˈpɒləsi|n|chính sách|The government changed its policy.|Chính phủ đã thay đổi chính sách.
campaign|kæmˈpeɪn|n|chiến dịch|The election campaign starts today.|Chiến dịch bầu cử bắt đầu hôm nay.
reform|rɪˈfɔːm|n|cải cách|Education reform is long overdue.|Cải cách giáo dục lẽ ra phải làm từ lâu.
debate|dɪˈbeɪt|n|cuộc tranh luận|There's a heated debate about taxes.|Có cuộc tranh luận gay gắt về thuế.
authority|ɔːˈθɒrəti|n|chính quyền, thẩm quyền|Local authorities closed the road.|Chính quyền địa phương đã đóng con đường.
controversial|ˌkɒntrəˈvɜːʃl|adj|gây tranh cãi|It's a controversial decision.|Đó là một quyết định gây tranh cãi.
implement|ˈɪmplɪment|v|thực thi|The plan will be implemented next year.|Kế hoạch sẽ được thực thi năm tới.
regulation|ˌreɡjuˈleɪʃn|n|quy định|Safety regulations are strict.|Quy định an toàn rất nghiêm ngặt.
vote|vəʊt|v|bỏ phiếu|Citizens over 18 can vote.|Công dân trên 18 tuổi được bỏ phiếu.
sovereignty|ˈsɒvrənti|n|chủ quyền|The country defended its sovereignty.|Đất nước đã bảo vệ chủ quyền của mình.
diplomacy|dɪˈpləʊməsi|n|ngoại giao|The crisis was solved through diplomacy.|Khủng hoảng được giải quyết qua ngoại giao.
transparency|trænsˈpærənsi|n|sự minh bạch|People demand more transparency.|Người dân đòi hỏi minh bạch hơn.
accountable|əˈkaʊntəbl|adj|chịu trách nhiệm|Leaders must be held accountable.|Lãnh đạo phải chịu trách nhiệm.
consensus|kənˈsensəs|n|sự đồng thuận|They finally reached a consensus.|Cuối cùng họ đạt được đồng thuận.` },
 { id:"economy", level:"C1", title:"Kinh tế", icon:"📈", words:`
inflation|ɪnˈfleɪʃn|n|lạm phát|Inflation hit 5% last year.|Lạm phát lên tới 5% năm ngoái.
recession|rɪˈseʃn|n|suy thoái|The country fell into recession.|Đất nước rơi vào suy thoái.
investment|ɪnˈvestmənt|n|khoản đầu tư|Education is a good investment.|Giáo dục là một khoản đầu tư tốt.
revenue|ˈrevənjuː|n|doanh thu|Revenue rose by 20%.|Doanh thu tăng 20%.
fluctuate|ˈflʌktʃueɪt|v|dao động|Prices fluctuate every week.|Giá dao động mỗi tuần.
decline|dɪˈklaɪn|n|sự suy giảm|There's been a decline in exports.|Xuất khẩu đã suy giảm.
sustainable|səˈsteɪnəbl|adj|bền vững|We need sustainable growth.|Chúng ta cần tăng trưởng bền vững.
incentive|ɪnˈsentɪv|n|ưu đãi, động lực|Tax incentives attract investors.|Ưu đãi thuế thu hút nhà đầu tư.
consumer|kənˈsjuːmə|n|người tiêu dùng|Consumers are spending less.|Người tiêu dùng đang chi tiêu ít hơn.
supply|səˈplaɪ|n|nguồn cung|Supply can't meet demand.|Nguồn cung không đáp ứng được cầu.
demand|dɪˈmɑːnd|n|nhu cầu|Demand for electric cars is rising.|Nhu cầu xe điện đang tăng.
stake|steɪk|n|cổ phần|They bought a 30% stake in the firm.|Họ mua 30% cổ phần công ty.
volatile|ˈvɒlətaɪl|adj|biến động mạnh|The market is very volatile.|Thị trường biến động rất mạnh.
forecast|ˈfɔːkɑːst|n|dự báo|The forecast for next year is positive.|Dự báo cho năm sau là tích cực.
merger|ˈmɜːdʒə|n|sự sáp nhập|The merger created a giant company.|Vụ sáp nhập tạo nên một công ty khổng lồ.` },
 { id:"psychology", level:"C1", title:"Tâm lý & hành vi", icon:"🧠", words:`
motivation|ˌməʊtɪˈveɪʃn|n|động lực|I've lost my motivation.|Tôi mất động lực rồi.
perception|pəˈsepʃn|n|nhận thức, cách nhìn|Our perception of time changes with age.|Cảm nhận về thời gian thay đổi theo tuổi.
anxiety|æŋˈzaɪəti|n|sự lo âu|Exams cause a lot of anxiety.|Thi cử gây nhiều lo âu.
resilient|rɪˈzɪliənt|adj|kiên cường, mau phục hồi|Children are surprisingly resilient.|Trẻ em kiên cường đến bất ngờ.
cope with|ˈkəʊp wɪð|phr v|đương đầu với|How do you cope with stress?|Bạn đối phó với căng thẳng thế nào?
self-esteem|ˌself ɪˈstiːm|n|lòng tự trọng|Praise can boost self-esteem.|Lời khen có thể nâng lòng tự trọng.
bias|ˈbaɪəs|n|thiên kiến|We all have unconscious biases.|Ai cũng có những thiên kiến vô thức.
cognitive|ˈkɒɡnətɪv|adj|thuộc nhận thức|Sleep affects cognitive performance.|Giấc ngủ ảnh hưởng đến khả năng nhận thức.
impulsive|ɪmˈpʌlsɪv|adj|bốc đồng|Don't make impulsive decisions.|Đừng ra quyết định bốc đồng.
empathy|ˈempəθi|n|sự thấu cảm|Good doctors show empathy.|Bác sĩ giỏi biết thấu cảm.
reluctant|rɪˈlʌktənt|adj|miễn cưỡng|He was reluctant to talk about it.|Anh ấy ngại nói về chuyện đó.
overwhelmed|ˌəʊvəˈwelmd|adj|choáng ngợp, quá tải|I feel overwhelmed by work.|Tôi thấy quá tải vì công việc.
habit|ˈhæbɪt|n|thói quen|It takes time to break a habit.|Bỏ một thói quen cần thời gian.
procrastinate|prəˈkræstɪneɪt|v|trì hoãn|I always procrastinate before exams.|Trước kỳ thi tôi luôn trì hoãn.
willpower|ˈwɪlpaʊə|n|ý chí|It takes willpower to quit sugar.|Bỏ đường cần có ý chí.` },
 { id:"describe", level:"C1", title:"Tính từ miêu tả nâng cao", icon:"✨", words:`
remarkable|rɪˈmɑːkəbl|adj|đáng chú ý, phi thường|She made a remarkable recovery.|Cô ấy hồi phục một cách phi thường.
inevitable|ɪnˈevɪtəbl|adj|không thể tránh khỏi|Change is inevitable.|Thay đổi là không thể tránh khỏi.
vague|veɪɡ|adj|mơ hồ|His answer was rather vague.|Câu trả lời của anh ấy khá mơ hồ.
obsolete|ˈɒbsəliːt|adj|lỗi thời|This technology is now obsolete.|Công nghệ này giờ đã lỗi thời.
genuine|ˈdʒenjuɪn|adj|thật, chân thành|She showed genuine interest.|Cô ấy tỏ ra quan tâm thật sự.
thorough|ˈθʌrə|adj|kỹ lưỡng|We did a thorough check.|Chúng tôi kiểm tra kỹ lưỡng.
reliable|rɪˈlaɪəbl|adj|đáng tin cậy|Is this source reliable?|Nguồn này có đáng tin không?
tedious|ˈtiːdiəs|adj|tẻ nhạt|Filling in forms is tedious.|Điền đơn thật tẻ nhạt.
ambiguous|æmˈbɪɡjuəs|adj|mập mờ, đa nghĩa|The sentence is ambiguous.|Câu này mập mờ.
crucial|ˈkruːʃl|adj|then chốt|Sleep is crucial for learning.|Giấc ngủ là then chốt cho việc học.
feasible|ˈfiːzəbl|adj|khả thi|Is the plan feasible?|Kế hoạch có khả thi không?
profound|prəˈfaʊnd|adj|sâu sắc|The book had a profound effect on me.|Cuốn sách ảnh hưởng sâu sắc đến tôi.
outstanding|aʊtˈstændɪŋ|adj|xuất sắc|It was an outstanding performance.|Đó là màn trình diễn xuất sắc.
prevalent|ˈprevələnt|adj|phổ biến, thịnh hành|This disease is prevalent in the tropics.|Bệnh này phổ biến ở vùng nhiệt đới.
meticulous|məˈtɪkjələs|adj|tỉ mỉ|He's meticulous about details.|Anh ấy tỉ mỉ từng chi tiết.` },
 { id:"phrasal", level:"C1", title:"Cụm động từ & thành ngữ", icon:"🧩", words:`
come up with|kʌm ˈʌp wɪð|phr v|nghĩ ra|She came up with a great idea.|Cô ấy nghĩ ra một ý tưởng tuyệt vời.
put off|pʊt ˈɒf|phr v|hoãn lại|Don't put off your homework.|Đừng trì hoãn bài tập.
figure out|ˌfɪɡər ˈaʊt|phr v|tìm ra, hiểu ra|I can't figure out this problem.|Tôi không tìm ra cách giải bài này.
bring up|brɪŋ ˈʌp|phr v|nêu ra; nuôi nấng|Don't bring up politics at dinner.|Đừng nhắc chuyện chính trị trong bữa tối.
look into|lʊk ˈɪntuː|phr v|xem xét, điều tra|We'll look into the problem.|Chúng tôi sẽ xem xét vấn đề.
run out of|rʌn ˈaʊt əv|phr v|hết, cạn|We've run out of milk.|Chúng ta hết sữa rồi.
turn down|tɜːn ˈdaʊn|phr v|từ chối|She turned down the job offer.|Cô ấy từ chối lời mời làm việc.
carry out|ˌkæri ˈaʊt|phr v|tiến hành|They carried out a survey.|Họ đã tiến hành một khảo sát.
set up|set ˈʌp|phr v|thành lập|He set up his own business.|Anh ấy thành lập doanh nghiệp riêng.
break the ice|breɪk ði ˈaɪs|idiom|phá vỡ bầu không khí ngại ngùng|A joke helps break the ice.|Một câu đùa giúp phá băng.
hit the nail on the head|hɪt ðə ˈneɪl ɒn ðə hed|idiom|nói trúng phóc|You've hit the nail on the head.|Bạn nói trúng phóc rồi.
a piece of cake|ə piːs əv ˈkeɪk|idiom|dễ như ăn bánh|The test was a piece of cake.|Bài kiểm tra dễ như ăn bánh.
once in a blue moon|wʌns ɪn ə bluː ˈmuːn|idiom|hiếm khi|I eat fast food once in a blue moon.|Lâu lâu tôi mới ăn đồ ăn nhanh.
under the weather|ˌʌndə ðə ˈweðə|idiom|không khỏe|I'm feeling a bit under the weather.|Tôi thấy hơi mệt.
cut corners|kʌt ˈkɔːnəz|idiom|làm ẩu, đi tắt|Don't cut corners on safety.|Đừng làm ẩu khi liên quan đến an toàn.` },
 /* ---------- C2 ---------- */
 { id:"nuance", level:"C2", title:"Động từ tinh tế", icon:"🎯", words:`
undermine|ˌʌndəˈmaɪn|v|làm suy yếu (ngấm ngầm)|The scandal undermined public trust.|Vụ bê bối làm suy giảm niềm tin công chúng.
exacerbate|ɪɡˈzæsəbeɪt|v|làm trầm trọng thêm|Stress can exacerbate the pain.|Căng thẳng có thể làm cơn đau tệ hơn.
alleviate|əˈliːvieɪt|v|làm dịu, giảm nhẹ|The drug alleviates symptoms.|Thuốc làm giảm nhẹ triệu chứng.
scrutinise|ˈskruːtənaɪz|v|xem xét kỹ lưỡng|Every word was scrutinised.|Từng chữ đều được soi xét kỹ.
circumvent|ˌsɜːkəmˈvent|v|lách, né tránh|They found a way to circumvent the rules.|Họ tìm ra cách lách luật.
reconcile|ˈrekənsaɪl|v|hòa giải; dung hòa|It's hard to reconcile work and family.|Thật khó dung hòa công việc và gia đình.
discern|dɪˈsɜːn|v|nhận ra, phân biệt|It's hard to discern the truth.|Thật khó nhận ra sự thật.
relinquish|rɪˈlɪŋkwɪʃ|v|từ bỏ (quyền)|He refused to relinquish control.|Ông ta không chịu buông quyền kiểm soát.
embody|ɪmˈbɒdi|v|hiện thân cho|She embodies the spirit of the team.|Cô ấy là hiện thân tinh thần của đội.
corroborate|kəˈrɒbəreɪt|v|chứng thực|Two witnesses corroborated his story.|Hai nhân chứng xác nhận câu chuyện của anh ta.
mitigate|ˈmɪtɪɡeɪt|v|giảm thiểu|We must mitigate the risks.|Chúng ta phải giảm thiểu rủi ro.
perpetuate|pəˈpetʃueɪt|v|duy trì, kéo dài (điều xấu)|Such films perpetuate stereotypes.|Những bộ phim như vậy kéo dài định kiến.
substantiate|səbˈstænʃieɪt|v|chứng minh|Can you substantiate that claim?|Bạn chứng minh được khẳng định đó không?
juxtapose|ˌdʒʌkstəˈpəʊz|v|đặt cạnh nhau (để so sánh)|The artist juxtaposes old and new.|Nghệ sĩ đặt cái cũ cạnh cái mới.
galvanise|ˈɡælvənaɪz|v|thúc đẩy, khích lệ mạnh|The speech galvanised the crowd.|Bài phát biểu khích lệ mạnh mẽ đám đông.` },
 { id:"formal", level:"C2", title:"Ngôn ngữ trang trọng", icon:"🎩", words:`
notwithstanding|ˌnɒtwɪθˈstændɪŋ|prep|bất chấp|Notwithstanding the cost, we went ahead.|Bất chấp chi phí, chúng tôi vẫn tiến hành.
henceforth|ˌhensˈfɔːθ|adv|từ nay về sau|Henceforth, all meetings will be online.|Từ nay mọi cuộc họp sẽ diễn ra trực tuyến.
albeit|ˌɔːlˈbiːɪt|conj|mặc dù|It worked, albeit slowly.|Nó hoạt động, dù chậm.
hitherto|ˌhɪðəˈtuː|adv|cho đến nay|a hitherto unknown species|một loài cho đến nay chưa ai biết
whereby|weəˈbaɪ|adv|nhờ đó, theo đó|a system whereby users vote online|một hệ thống mà nhờ đó người dùng bỏ phiếu trực tuyến
pertinent|ˈpɜːtɪnənt|adj|thích đáng, liên quan|She asked a pertinent question.|Cô ấy đặt một câu hỏi xác đáng.
commence|kəˈmens|v|bắt đầu (trang trọng)|The ceremony will commence at noon.|Buổi lễ sẽ bắt đầu lúc giữa trưa.
endeavour|ɪnˈdevə|n|nỗ lực|We wish you luck in your future endeavours.|Chúc bạn may mắn trong những nỗ lực sắp tới.
expedite|ˈekspədaɪt|v|xúc tiến, đẩy nhanh|We'll expedite your order.|Chúng tôi sẽ đẩy nhanh đơn hàng của bạn.
adhere to|ədˈhɪə tuː|phr v|tuân thủ|All staff must adhere to the rules.|Mọi nhân viên phải tuân thủ quy định.
in lieu of|ɪn ˈljuː əv|phr|thay cho|Flowers in lieu of a gift|Hoa thay cho quà
heretofore|ˌhɪətuˈfɔː|adv|trước đây|a heretofore secret plan|một kế hoạch trước đây vẫn bí mật
pursuant to|pəˈsjuːənt tuː|phr|theo (quy định)|pursuant to Article 5|theo Điều 5
salient|ˈseɪliənt|adj|nổi bật, chủ yếu|Here are the salient points.|Đây là những điểm chính.
ostensibly|ɒˈstensəbli|adv|bề ngoài là, tưởng là|He left, ostensibly to rest.|Anh ấy đi, bề ngoài là để nghỉ ngơi.` },
 { id:"idioms2", level:"C2", title:"Thành ngữ nâng cao", icon:"🦉", words:`
the elephant in the room|ði ˈelɪfənt ɪn ðə ruːm|idiom|vấn đề ai cũng biết nhưng né tránh|Let's address the elephant in the room.|Hãy nói thẳng vấn đề mà ai cũng né.
a double-edged sword|ə ˌdʌbl edʒd ˈsɔːd|idiom|con dao hai lưỡi|Fame is a double-edged sword.|Danh tiếng là con dao hai lưỡi.
burn the midnight oil|bɜːn ðə ˌmɪdnaɪt ˈɔɪl|idiom|thức khuya làm việc|She burned the midnight oil before the exam.|Cô ấy thức trắng trước kỳ thi.
by the skin of your teeth|baɪ ðə skɪn əv jə ˈtiːθ|idiom|suýt soát, sát nút|He passed by the skin of his teeth.|Anh ấy đỗ sát nút.
the tip of the iceberg|ðə tɪp əv ði ˈaɪsbɜːɡ|idiom|phần nổi của tảng băng|These cases are just the tip of the iceberg.|Những vụ này chỉ là phần nổi của tảng băng.
a blessing in disguise|ə ˌblesɪŋ ɪn dɪsˈɡaɪz|idiom|trong cái rủi có cái may|Losing that job was a blessing in disguise.|Mất việc hóa ra lại là may.
bite the bullet|baɪt ðə ˈbʊlɪt|idiom|cắn răng chịu đựng|I bit the bullet and went to the dentist.|Tôi cắn răng đi nha sĩ.
get the ball rolling|ɡet ðə bɔːl ˈrəʊlɪŋ|idiom|khởi động việc gì|Let's get the ball rolling.|Hãy bắt đầu thôi.
read between the lines|riːd bɪˌtwiːn ðə ˈlaɪnz|idiom|hiểu ý ngầm|You have to read between the lines.|Bạn phải hiểu ý ngầm.
let the cat out of the bag|let ðə kæt aʊt əv ðə ˈbæɡ|idiom|lỡ để lộ bí mật|Who let the cat out of the bag?|Ai đã để lộ bí mật?
a storm in a teacup|ə stɔːm ɪn ə ˈtiːkʌp|idiom|chuyện bé xé ra to|The argument was a storm in a teacup.|Cuộc cãi vã chỉ là chuyện bé xé ra to.
on thin ice|ɒn θɪn ˈaɪs|idiom|ở thế nguy hiểm|You're on thin ice with the boss.|Bạn đang ở thế nguy với sếp đấy.
go the extra mile|ɡəʊ ði ˌekstrə ˈmaɪl|idiom|nỗ lực hơn mức cần|She always goes the extra mile.|Cô ấy luôn cố gắng hơn mức cần.
take something with a pinch of salt|teɪk ... wɪð ə pɪntʃ əv ˈsɔːlt|idiom|nghe nhưng đừng tin hẳn|Take his advice with a pinch of salt.|Lời khuyên của anh ta nghe thôi, đừng tin hẳn.
hit the ground running|hɪt ðə ɡraʊnd ˈrʌnɪŋ|idiom|bắt tay vào việc ngay hiệu quả|New staff must hit the ground running.|Nhân viên mới phải bắt tay làm ngay.` },
 { id:"adjectives2", level:"C2", title:"Tính từ tinh tế", icon:"💎", words:`
ubiquitous|juːˈbɪkwɪtəs|adj|có mặt khắp nơi|Smartphones are ubiquitous.|Điện thoại thông minh có mặt khắp nơi.
meticulous|məˈtɪkjələs|adj|tỉ mỉ|Her research is meticulous.|Nghiên cứu của cô ấy rất tỉ mỉ.
pragmatic|præɡˈmætɪk|adj|thực dụng, thực tế|We need a pragmatic solution.|Chúng ta cần một giải pháp thực tế.
eloquent|ˈeləkwənt|adj|hùng hồn, lưu loát|She gave an eloquent speech.|Cô ấy có bài phát biểu hùng hồn.
candid|ˈkændɪd|adj|thẳng thắn|Thanks for your candid feedback.|Cảm ơn góp ý thẳng thắn của bạn.
complacent|kəmˈpleɪsnt|adj|tự mãn|We can't afford to be complacent.|Chúng ta không được tự mãn.
ephemeral|ɪˈfemərəl|adj|phù du, chóng tàn|Fame on social media is ephemeral.|Danh tiếng trên mạng xã hội rất chóng tàn.
intricate|ˈɪntrɪkət|adj|phức tạp, rắc rối|The plot is intricate.|Cốt truyện rất phức tạp.
inherent|ɪnˈhɪərənt|adj|vốn có|Every job has inherent risks.|Công việc nào cũng có rủi ro vốn có.
arbitrary|ˈɑːbɪtrəri|adj|tùy tiện|The decision seemed arbitrary.|Quyết định có vẻ tùy tiện.
benevolent|bəˈnevələnt|adj|nhân từ|a benevolent leader|một nhà lãnh đạo nhân từ
conspicuous|kənˈspɪkjuəs|adj|dễ thấy, lộ liễu|He felt conspicuous in his suit.|Anh ấy thấy mình nổi bật lạc lõng trong bộ vest.
tenacious|təˈneɪʃəs|adj|bền bỉ, ngoan cường|She's a tenacious negotiator.|Cô ấy là người đàm phán rất bền bỉ.
superfluous|suːˈpɜːfluəs|adj|thừa thãi|Remove any superfluous words.|Bỏ những từ thừa đi.
unprecedented|ʌnˈpresɪdentɪd|adj|chưa từng có|The crisis was unprecedented.|Cuộc khủng hoảng chưa từng có tiền lệ.` },
 { id:"ethics", level:"C2", title:"Triết học & đạo đức", icon:"⚖️", words:`
dilemma|dɪˈlemə|n|tình thế khó xử|It's a moral dilemma.|Đó là một tình thế khó xử về đạo đức.
integrity|ɪnˈteɡrəti|n|sự chính trực|He's a man of integrity.|Ông ấy là người chính trực.
paradox|ˈpærədɒks|n|nghịch lý|It's a paradox: the more choice, the less happy.|Thật nghịch lý: càng nhiều lựa chọn càng kém hạnh phúc.
autonomy|ɔːˈtɒnəmi|n|quyền tự chủ|Teachers want more autonomy.|Giáo viên muốn có thêm quyền tự chủ.
justify|ˈdʒʌstɪfaɪ|v|biện minh|Nothing can justify violence.|Không gì có thể biện minh cho bạo lực.
virtue|ˈvɜːtʃuː|n|đức tính|Patience is a virtue.|Kiên nhẫn là một đức tính.
ethical|ˈeθɪkl|adj|có đạo đức|Is it ethical to test on animals?|Thử nghiệm trên động vật có đạo đức không?
conscience|ˈkɒnʃəns|n|lương tâm|My conscience is clear.|Lương tâm tôi trong sạch.
premise|ˈpremɪs|n|tiền đề|The argument rests on a false premise.|Lập luận dựa trên một tiền đề sai.
fallacy|ˈfæləsi|n|ngụy biện, quan niệm sai|That's a common fallacy.|Đó là một ngụy biện phổ biến.
inherently|ɪnˈhɪərəntli|adv|vốn dĩ|Humans are not inherently bad.|Con người vốn dĩ không xấu.
utilitarian|ˌjuːtɪlɪˈteəriən|adj|vị lợi, thực dụng|a utilitarian approach to ethics|cách tiếp cận đạo đức theo chủ nghĩa vị lợi
altruism|ˈæltruɪzəm|n|lòng vị tha|Is pure altruism possible?|Có tồn tại lòng vị tha thuần túy không?
moral|ˈmɒrəl|adj|thuộc đạo đức|We have a moral duty to help.|Chúng ta có nghĩa vụ đạo đức phải giúp đỡ.
nuance|ˈnjuːɑːns|n|sắc thái|The translation lost some nuance.|Bản dịch mất đi một số sắc thái.` },
 { id:"discourse", level:"C2", title:"Lập luận & diễn ngôn", icon:"🎤", words:`
assert|əˈsɜːt|v|quả quyết|She asserted that the data was wrong.|Cô ấy quả quyết rằng dữ liệu sai.
concede|kənˈsiːd|v|thừa nhận (miễn cưỡng)|He conceded that he had made a mistake.|Anh ta thừa nhận mình đã sai.
refute|rɪˈfjuːt|v|bác bỏ|The study refutes this theory.|Nghiên cứu bác bỏ lý thuyết này.
allude to|əˈluːd tuː|phr v|ám chỉ|She alluded to problems at home.|Cô ấy ám chỉ những vấn đề ở nhà.
contend|kənˈtend|v|cho rằng, khẳng định|Critics contend that the law is unfair.|Giới phê bình cho rằng luật này bất công.
caveat|ˈkæviæt|n|lời cảnh báo, điều kiện kèm|One caveat: the sample was small.|Một lưu ý: mẫu khảo sát nhỏ.
rhetoric|ˈretərɪk|n|lời lẽ hoa mỹ, thuật hùng biện|It's just political rhetoric.|Đó chỉ là lời lẽ chính trị.
coherent|kəʊˈhɪərənt|adj|mạch lạc|Give a coherent argument.|Hãy đưa ra lập luận mạch lạc.
compelling|kəmˈpelɪŋ|adj|thuyết phục, hấp dẫn|There is compelling evidence.|Có bằng chứng đầy thuyết phục.
tenuous|ˈtenjuəs|adj|mong manh, yếu ớt|The link is tenuous at best.|Mối liên hệ này rất mong manh.
counterargument|ˈkaʊntərɑːɡjumənt|n|lập luận phản bác|Consider the counterarguments.|Hãy xét các lập luận phản bác.
implication|ˌɪmplɪˈkeɪʃn|n|hàm ý, hệ quả|What are the implications of this?|Điều này có hệ quả gì?
digress|daɪˈɡres|v|lạc đề|Sorry, I digress.|Xin lỗi, tôi lạc đề.
reiterate|riˈɪtəreɪt|v|nhắc lại, nhấn mạnh lại|Let me reiterate the main point.|Cho tôi nhắc lại ý chính.
by the same token|baɪ ðə seɪm ˈtəʊkən|phr|tương tự như vậy|By the same token, we must also act.|Tương tự, chúng ta cũng phải hành động.` }
];
(function(){
  VOCAB.forEach(t => { t.level = VOCAB_LEVEL[t.id] || "A1"; });
  const seen = new Set(VOCAB_ALL.map(v => v.w.toLowerCase()));
  const EXTRA = typeof WORDBANK_EXTRA !== "undefined" ? WORDBANK_EXTRA : [];
  EXTRA.forEach(t => t.extra = true);
  WORDBANK.concat(EXTRA).forEach(t => {
    t.list = t.words.trim().split("\n").map(line => {
      const [w, ipa, pos, vi, ex, exVi] = line.split("|");
      return { topic:t.id, level:t.level, w, ipa:"/" + ipa + "/", pos, vi, ex, exVi };
    }).filter(v => !seen.has(v.w.toLowerCase()) && seen.add(v.w.toLowerCase()));
    VOCAB.push(t);
  });
  VOCAB_ALL = VOCAB.flatMap(t => t.list);
  VOCAB_ALL.forEach(v => { if (!v.level) v.level = VOCAB_LEVEL[v.topic] || "A1"; });
  // Chủ đề theo cấp: lộ trình n học các chủ đề (2n-2, 2n-1) của cấp
  window.levelTopics = L => VOCAB.filter(t => t.level === L);
  // lộ trình n bắt buộc 2 chủ đề cốt lõi; chủ đề mở rộng (extra) học thêm trong buổi học mỗi ngày & kho từ điển
  window.stageTopics = (L, n) => levelTopics(L).filter(t => !t.extra).slice((n - 1) * 2, n * 2);
})();
