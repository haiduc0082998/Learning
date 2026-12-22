/* ================= TỪ VỰNG LUYỆN THI CAMBRIDGE =================
 Danh sách do ILOW biên soạn theo chủ đề & độ khó của từng kỳ thi (tham khảo, không phải danh sách chính thức).
 Starters / Movers / Flyers: "từ|IPA|emoji|nghĩa"
 A2 Key / B1 Preliminary:   "từ|IPA|loại từ|nghĩa|định nghĩa tiếng Anh|câu ví dụ|nghĩa câu ví dụ"
*/
var EXAM_DATA = {
 starters: `
apple|ˈæpl|🍎|quả táo
banana|bəˈnɑːnə|🍌|quả chuối
orange|ˈɒrɪndʒ|🍊|quả cam
cake|keɪk|🎂|bánh ngọt
ice cream|ˌaɪs ˈkriːm|🍦|kem
milk|mɪlk|🥛|sữa
egg|eɡ|🥚|quả trứng
bread|bred|🍞|bánh mì
carrot|ˈkærət|🥕|cà rốt
burger|ˈbɜːɡə|🍔|bánh mì kẹp
cat|kæt|🐱|con mèo
dog|dɒɡ|🐶|con chó
fish|fɪʃ|🐟|con cá
bird|bɜːd|🐦|con chim
horse|hɔːs|🐴|con ngựa
cow|kaʊ|🐮|con bò
duck|dʌk|🦆|con vịt
frog|frɒɡ|🐸|con ếch
spider|ˈspaɪdə|🕷️|con nhện
snake|sneɪk|🐍|con rắn
giraffe|dʒəˈrɑːf|🦒|hươu cao cổ
hippo|ˈhɪpəʊ|🦛|hà mã
crocodile|ˈkrɒkədaɪl|🐊|cá sấu
monkey|ˈmʌŋki|🐵|con khỉ
elephant|ˈelɪfənt|🐘|con voi
goat|ɡəʊt|🐐|con dê
sheep|ʃiːp|🐑|con cừu
mouse|maʊs|🐭|con chuột
ball|bɔːl|⚽|quả bóng
doll|dɒl|🪆|búp bê
kite|kaɪt|🪁|cái diều
robot|ˈrəʊbɒt|🤖|người máy
train|treɪn|🚂|tàu hỏa
car|kɑː|🚗|xe hơi
bike|baɪk|🚲|xe đạp
boat|bəʊt|⛵|con thuyền
plane|pleɪn|✈️|máy bay
book|bʊk|📖|quyển sách
pen|pen|🖊️|bút mực
pencil|ˈpensl|✏️|bút chì
ruler|ˈruːlə|📏|thước kẻ
bag|bæɡ|🎒|cặp sách
computer|kəmˈpjuːtə|💻|máy tính
clock|klɒk|🕐|đồng hồ
door|dɔː|🚪|cửa ra vào
bed|bed|🛏️|giường
chair|tʃeə|🪑|ghế
table|ˈteɪbl|🍽️|bàn
house|haʊs|🏠|ngôi nhà
flower|ˈflaʊə|🌸|bông hoa
tree|triː|🌳|cái cây
sun|sʌn|☀️|mặt trời
hat|hæt|👒|mũ
shoe|ʃuː|👟|chiếc giày
sock|sɒk|🧦|chiếc tất
T-shirt|ˈtiː ʃɜːt|👕|áo phông
dress|dres|👗|váy
glasses|ˈɡlɑːsɪz|👓|kính
eye|aɪ|👁️|mắt
ear|ɪə|👂|tai
nose|nəʊz|👃|mũi
hand|hænd|✋|bàn tay
foot|fʊt|🦶|bàn chân
baby|ˈbeɪbi|👶|em bé
boy|bɔɪ|👦|cậu bé
girl|ɡɜːl|👧|cô bé
happy|ˈhæpi|😀|vui vẻ
sad|sæd|😢|buồn
red|red|🟥|màu đỏ
blue|bluː|🟦|màu xanh dương`,
 movers: `
bat|bæt|🦇|con dơi
bear|beə|🐻|con gấu
dolphin|ˈdɒlfɪn|🐬|cá heo
kangaroo|ˌkæŋɡəˈruː|🦘|chuột túi
lion|ˈlaɪən|🦁|sư tử
panda|ˈpændə|🐼|gấu trúc
penguin|ˈpeŋɡwɪn|🐧|chim cánh cụt
rabbit|ˈræbɪt|🐰|con thỏ
whale|weɪl|🐋|cá voi
shark|ʃɑːk|🦈|cá mập
parrot|ˈpærət|🦜|con vẹt
cheese|tʃiːz|🧀|phô mai
pizza|ˈpiːtsə|🍕|bánh pizza
sandwich|ˈsænwɪtʃ|🥪|bánh mì kẹp
soup|suːp|🍲|súp
pancake|ˈpænkeɪk|🥞|bánh kếp
noodles|ˈnuːdlz|🍜|mì
watermelon|ˈwɔːtəmelən|🍉|dưa hấu
grapes|ɡreɪps|🍇|quả nho
lemonade|ˌleməˈneɪd|🍋|nước chanh
bus stop|ˈbʌs stɒp|🚏|trạm xe buýt
hospital|ˈhɒspɪtl|🏥|bệnh viện
library|ˈlaɪbrəri|📚|thư viện
market|ˈmɑːkɪt|🛒|chợ
park|pɑːk|🏞️|công viên
cinema|ˈsɪnəmə|🎬|rạp chiếu phim
swimming pool|ˈswɪmɪŋ puːl|🏊|bể bơi
zoo|zuː|🦓|sở thú
farm|fɑːm|🚜|nông trại
city|ˈsɪti|🏙️|thành phố
doctor|ˈdɒktə|🧑‍⚕️|bác sĩ
nurse|nɜːs|👩‍⚕️|y tá
farmer|ˈfɑːmə|🧑‍🌾|nông dân
pirate|ˈpaɪrət|🏴‍☠️|cướp biển
clown|klaʊn|🤡|chú hề
teacher|ˈtiːtʃə|🧑‍🏫|giáo viên
cold|kəʊld|🥶|lạnh; bị cảm
cough|kɒf|😷|ho
headache|ˈhedeɪk|🤕|đau đầu
toothache|ˈtuːθeɪk|🦷|đau răng
temperature|ˈtemprətʃə|🌡️|nhiệt độ; sốt
rain|reɪn|🌧️|mưa
snow|snəʊ|❄️|tuyết
wind|wɪnd|🌬️|gió
cloud|klaʊd|☁️|đám mây
rainbow|ˈreɪnbəʊ|🌈|cầu vồng
moon|muːn|🌙|mặt trăng
star|stɑː|⭐|ngôi sao
mountain|ˈmaʊntən|⛰️|ngọn núi
river|ˈrɪvə|🏞️|con sông
island|ˈaɪlənd|🏝️|hòn đảo
jacket|ˈdʒækɪt|🧥|áo khoác
scarf|skɑːf|🧣|khăn quàng
glove|ɡlʌv|🧤|găng tay
helmet|ˈhelmɪt|⛑️|mũ bảo hiểm
present|ˈpreznt|🎁|món quà
balloon|bəˈluːn|🎈|bóng bay
camera|ˈkæmərə|📷|máy ảnh
ticket|ˈtɪkɪt|🎫|vé
map|mæp|🗺️|bản đồ
dance|dɑːns|💃|nhảy múa
swim|swɪm|🏊|bơi
climb|klaɪm|🧗|leo trèo
skate|skeɪt|⛸️|trượt băng
sleep|sliːp|😴|ngủ
laugh|lɑːf|😂|cười lớn
cry|kraɪ|😭|khóc
angry|ˈæŋɡri|😠|tức giận
hungry|ˈhʌŋɡri|🤤|đói
thirsty|ˈθɜːsti|🥤|khát
tired|ˈtaɪəd|🥱|mệt
quiet|ˈkwaɪət|🤫|yên lặng`,
 flyers: `
airport|ˈeəpɔːt|🛫|sân bay
passenger|ˈpæsɪndʒə|🧳|hành khách
suitcase|ˈsuːtkeɪs|🧳|vali
passport|ˈpɑːspɔːt|🛂|hộ chiếu
tent|tent|⛺|cái lều
torch|tɔːtʃ|🔦|đèn pin
compass|ˈkʌmpəs|🧭|la bàn
envelope|ˈenvələʊp|✉️|phong bì
stamp|stæmp|📮|con tem
newspaper|ˈnjuːzpeɪpə|📰|tờ báo
magazine|ˌmæɡəˈziːn|📖|tạp chí
calendar|ˈkælɪndə|📅|lịch
diary|ˈdaɪəri|📔|nhật ký
dictionary|ˈdɪkʃənri|📕|từ điển
scissors|ˈsɪzəz|✂️|cái kéo
glue|ɡluː|🧴|keo dán
rucksack|ˈrʌksæk|🎒|ba lô
umbrella|ʌmˈbrelə|☂️|cái ô
wallet|ˈwɒlɪt|👛|ví tiền
necklace|ˈnekləs|📿|vòng cổ
ring|rɪŋ|💍|nhẫn
crown|kraʊn|👑|vương miện
castle|ˈkɑːsl|🏰|lâu đài
museum|mjuˈziːəm|🏛️|bảo tàng
factory|ˈfæktri|🏭|nhà máy
bridge|brɪdʒ|🌉|cây cầu
police station|pəˈliːs steɪʃn|🚓|đồn cảnh sát
fire station|ˈfaɪə steɪʃn|🚒|trạm cứu hỏa
hotel|həʊˈtel|🏨|khách sạn
restaurant|ˈrestrɒnt|🍽️|nhà hàng
astronaut|ˈæstrənɔːt|🧑‍🚀|phi hành gia
dentist|ˈdentɪst|🦷|nha sĩ
engineer|ˌendʒɪˈnɪə|👷|kỹ sư
journalist|ˈdʒɜːnəlɪst|🎙️|nhà báo
mechanic|məˈkænɪk|🔧|thợ máy
photographer|fəˈtɒɡrəfə|📸|nhiếp ảnh gia
police officer|pəˈliːs ɒfɪsə|👮|cảnh sát
waiter|ˈweɪtə|🤵|bồi bàn
king|kɪŋ|🤴|nhà vua
queen|kwiːn|👸|nữ hoàng
planet|ˈplænɪt|🪐|hành tinh
rocket|ˈrɒkɪt|🚀|tên lửa
space|speɪs|🌌|vũ trụ
desert|ˈdezət|🏜️|sa mạc
volcano|vɒlˈkeɪnəʊ|🌋|núi lửa
storm|stɔːm|⛈️|cơn bão
fog|fɒɡ|🌫️|sương mù
ice|aɪs|🧊|băng, đá
insect|ˈɪnsekt|🐞|côn trùng
butterfly|ˈbʌtəflaɪ|🦋|con bướm
eagle|ˈiːɡl|🦅|đại bàng
octopus|ˈɒktəpəs|🐙|bạch tuộc
tortoise|ˈtɔːtəs|🐢|con rùa
wolf|wʊlf|🐺|chó sói
dinosaur|ˈdaɪnəsɔː|🦕|khủng long
violin|ˌvaɪəˈlɪn|🎻|đàn vi-ô-lông
drum|drʌm|🥁|cái trống
trumpet|ˈtrʌmpɪt|🎺|kèn trumpet
guitar|ɡɪˈtɑː|🎸|đàn ghi-ta
medal|ˈmedl|🏅|huy chương
prize|praɪz|🏆|giải thưởng
competition|ˌkɒmpəˈtɪʃn|🥇|cuộc thi
festival|ˈfestɪvl|🎉|lễ hội
surprised|səˈpraɪzd|😲|ngạc nhiên
worried|ˈwʌrid|😟|lo lắng
bored|bɔːd|😑|chán
brave|breɪv|🦸|dũng cảm
famous|ˈfeɪməs|🌟|nổi tiếng
dangerous|ˈdeɪndʒərəs|⚠️|nguy hiểm
fast|fɑːst|💨|nhanh`,
 ket: `
appointment|əˈpɔɪntmənt|n|cuộc hẹn|a time you have arranged to meet someone, e.g. a doctor|I have a dentist appointment at three.|Tôi có hẹn nha sĩ lúc ba giờ.
borrow|ˈbɒrəʊ|v|mượn|to take something that you will give back later|Can I borrow your pen?|Tôi mượn bút của bạn được không?
lend|lend|v|cho mượn|to give something to someone for a short time|Could you lend me ten pounds?|Bạn cho tôi mượn mười bảng được không?
cancel|ˈkænsl|v|hủy|to say that something planned will not happen|They cancelled the concert because of the rain.|Họ hủy buổi hòa nhạc vì trời mưa.
reserve|rɪˈzɜːv|v|đặt trước|to arrange to have a table, room or seat later|I'd like to reserve a table for two.|Tôi muốn đặt bàn cho hai người.
receipt|rɪˈsiːt|n|biên lai|a piece of paper that shows you paid for something|Keep the receipt in case you need to return it.|Giữ biên lai phòng khi cần đổi trả.
change|tʃeɪndʒ|n|tiền thối lại|the money you get back when you pay too much|Here's your change.|Đây là tiền thừa của bạn.
price|praɪs|n|giá|the amount of money you pay for something|The price of bread has gone up.|Giá bánh mì đã tăng.
sale|seɪl|n|đợt giảm giá|a time when shops sell things cheaply|I bought this jacket in the sale.|Tôi mua áo khoác này hồi giảm giá.
size|saɪz|n|kích cỡ|how big or small something is|What size shoes do you wear?|Bạn đi giày cỡ bao nhiêu?
customer|ˈkʌstəmə|n|khách hàng|a person who buys things from a shop|The shop was full of customers.|Cửa hàng đông khách.
guest|ɡest|n|khách mời|a person you invite to your home or party|We had twenty guests at the wedding.|Đám cưới có hai mươi khách.
invite|ɪnˈvaɪt|v|mời|to ask someone to come to an event|She invited me to her birthday party.|Cô ấy mời tôi dự sinh nhật.
celebrate|ˈselɪbreɪt|v|ăn mừng|to do something fun on a special day|We celebrated with a big dinner.|Chúng tôi ăn mừng bằng bữa tối thịnh soạn.
journey|ˈdʒɜːni|n|chuyến đi|travelling from one place to another|The journey took six hours.|Chuyến đi mất sáu tiếng.
platform|ˈplætfɔːm|n|sân ga|the place in a station where you get on a train|The train leaves from platform 2.|Tàu chạy từ sân ga số 2.
timetable|ˈtaɪmteɪbl|n|thời gian biểu|a list of times when buses, trains or classes happen|Check the bus timetable online.|Xem lịch xe buýt trên mạng.
luggage|ˈlʌɡɪdʒ|n|hành lý|the bags you take when you travel|How much luggage can I take?|Tôi được mang bao nhiêu hành lý?
delay|dɪˈleɪ|n|sự chậm trễ|when something happens later than planned|There was a long delay at the airport.|Ở sân bay bị trễ lâu.
abroad|əˈbrɔːd|adv|ở nước ngoài|in or to another country|My sister works abroad.|Chị tôi làm việc ở nước ngoài.
sightseeing|ˈsaɪtsiːɪŋ|n|tham quan|visiting famous places as a tourist|We went sightseeing in Hue.|Chúng tôi đi tham quan ở Huế.
guidebook|ˈɡaɪdbʊk|n|sách hướng dẫn du lịch|a book with information for tourists|The guidebook recommends this café.|Sách hướng dẫn giới thiệu quán này.
neighbour|ˈneɪbə|n|hàng xóm|a person who lives next to you|Our neighbour has a big dog.|Hàng xóm có một con chó to.
flat|flæt|n|căn hộ|a home on one floor of a building|They live in a small flat.|Họ sống trong một căn hộ nhỏ.
furniture|ˈfɜːnɪtʃə|n|đồ nội thất|things like beds, chairs and tables|We bought new furniture for the living room.|Chúng tôi mua đồ nội thất mới cho phòng khách.
rent|rent|n|tiền thuê nhà|money you pay to live in someone's home|The rent is due on Monday.|Tiền thuê nhà đến hạn vào thứ Hai.
downstairs|ˌdaʊnˈsteəz|adv|ở tầng dưới|on a lower floor of a building|The kitchen is downstairs.|Nhà bếp ở tầng dưới.
recipe|ˈresəpi|n|công thức nấu ăn|instructions for cooking something|This is my grandmother's recipe.|Đây là công thức của bà tôi.
snack|snæk|n|bữa ăn nhẹ|a small amount of food between meals|I usually have a snack at four.|Tôi thường ăn nhẹ lúc bốn giờ.
vegetarian|ˌvedʒəˈteəriən|adj|ăn chay|not eating meat or fish|Is there a vegetarian dish?|Có món chay không?
homework|ˈhəʊmwɜːk|n|bài tập về nhà|school work you do at home|I finished my homework early.|Tôi làm xong bài tập sớm.
subject|ˈsʌbdʒɪkt|n|môn học|something you study at school, like maths|History is my favourite subject.|Lịch sử là môn tôi thích nhất.
exam|ɪɡˈzæm|n|kỳ thi|an important test at school|She passed all her exams.|Cô ấy đỗ tất cả kỳ thi.
uniform|ˈjuːnɪfɔːm|n|đồng phục|special clothes that people at a school wear|We wear a blue uniform.|Chúng tôi mặc đồng phục xanh.
timetable|ˈtaɪmteɪbl|n|thời khóa biểu|a list of times when classes happen|Look at your school timetable.|Xem thời khóa biểu của bạn.
career|kəˈrɪə|n|sự nghiệp|the jobs you do in your life|He wants a career in music.|Anh ấy muốn theo nghề âm nhạc.
earn|ɜːn|v|kiếm (tiền)|to get money for working|She earns a lot as a pilot.|Cô ấy kiếm nhiều tiền khi làm phi công.
interview|ˈɪntəvjuː|n|phỏng vấn|a meeting where someone asks you questions for a job|I have a job interview tomorrow.|Mai tôi có phỏng vấn xin việc.
manager|ˈmænɪdʒə|n|quản lý|a person who controls a shop or team|Can I speak to the manager?|Tôi nói chuyện với quản lý được không?
member|ˈmembə|n|thành viên|a person who belongs to a club or group|I'm a member of the tennis club.|Tôi là thành viên câu lạc bộ quần vợt.
team|tiːm|n|đội|a group of people who play or work together|Our team won the match.|Đội chúng tôi thắng trận.
competition|ˌkɒmpəˈtɪʃn|n|cuộc thi|an event where people try to win|She entered a photo competition.|Cô ấy tham gia cuộc thi ảnh.
equipment|ɪˈkwɪpmənt|n|dụng cụ, thiết bị|the things you need to do an activity|Bring your sports equipment.|Mang dụng cụ thể thao theo.
hobby|ˈhɒbi|n|sở thích|something you enjoy doing in your free time|Painting is my hobby.|Vẽ là sở thích của tôi.
exhibition|ˌeksɪˈbɪʃn|n|triển lãm|a show of art or objects that people go to see|There's a new exhibition at the museum.|Bảo tàng có triển lãm mới.
weather forecast|ˈweðə fɔːkɑːst|n|dự báo thời tiết|information about what the weather will be like|The weather forecast says it will rain.|Dự báo thời tiết nói trời sẽ mưa.
cloudy|ˈklaʊdi|adj|nhiều mây|with a lot of clouds in the sky|It's cloudy but warm.|Trời nhiều mây nhưng ấm.
temperature|ˈtemprətʃə|n|nhiệt độ|how hot or cold something is|The temperature is 30 degrees.|Nhiệt độ là 30 độ.
medicine|ˈmedsn|n|thuốc|something you take when you are ill|Take this medicine after meals.|Uống thuốc này sau bữa ăn.
ill|ɪl|adj|ốm|not feeling well|I was ill last week.|Tuần trước tôi bị ốm.
healthy|ˈhelθi|adj|khỏe mạnh|good for your body; not ill|Fruit is healthy.|Hoa quả tốt cho sức khỏe.
message|ˈmesɪdʒ|n|tin nhắn|a short piece of writing you send to someone|I sent you a message.|Tôi đã nhắn tin cho bạn.
website|ˈwebsaɪt|n|trang web|a place on the internet with information|Book tickets on our website.|Đặt vé trên trang web của chúng tôi.
download|ˌdaʊnˈləʊd|v|tải xuống|to copy something from the internet to a computer|Download the free app.|Tải ứng dụng miễn phí.
expensive|ɪkˈspensɪv|adj|đắt|costing a lot of money|This hotel is too expensive.|Khách sạn này đắt quá.
cheap|tʃiːp|adj|rẻ|not costing much money|Buses are cheap here.|Xe buýt ở đây rẻ.
crowded|ˈkraʊdɪd|adj|đông đúc|full of people|The beach was very crowded.|Bãi biển rất đông.
dangerous|ˈdeɪndʒərəs|adj|nguy hiểm|likely to hurt you|It's dangerous to swim here.|Bơi ở đây nguy hiểm.
friendly|ˈfrendli|adj|thân thiện|kind and nice to other people|The staff were very friendly.|Nhân viên rất thân thiện.
excited|ɪkˈsaɪtɪd|adj|háo hức|very happy about something that will happen|I'm excited about the trip.|Tôi háo hức về chuyến đi.
boring|ˈbɔːrɪŋ|adj|nhàm chán|not interesting|The film was boring.|Bộ phim chán.
favourite|ˈfeɪvərɪt|adj|yêu thích nhất|liked more than all the others|What's your favourite food?|Món bạn thích nhất là gì?
possible|ˈpɒsəbl|adj|có thể|able to happen or be done|Is it possible to change my ticket?|Có thể đổi vé không?
arrive|əˈraɪv|v|đến nơi|to get to a place|We arrived at midnight.|Chúng tôi đến lúc nửa đêm.
forget|fəˈɡet|v|quên|to not remember something|Don't forget your keys.|Đừng quên chìa khóa.
prefer|prɪˈfɜː|v|thích hơn|to like one thing more than another|I prefer tea to coffee.|Tôi thích trà hơn cà phê.
explain|ɪkˈspleɪn|v|giải thích|to make something clear and easy to understand|Can you explain the rules?|Bạn giải thích luật được không?
decide|dɪˈsaɪd|v|quyết định|to choose to do something after thinking|We decided to go by train.|Chúng tôi quyết định đi tàu.
improve|ɪmˈpruːv|v|cải thiện|to become better or make something better|My English is improving.|Tiếng Anh của tôi đang khá lên.
spend|spend|v|tiêu; dành|to use money or time|I spend a lot on books.|Tôi chi nhiều tiền cho sách.
visit|ˈvɪzɪt|v|thăm|to go and see a person or place|We visited my aunt in Hanoi.|Chúng tôi thăm dì ở Hà Nội.`,
 pet: `
accommodation|əˌkɒməˈdeɪʃn|n|chỗ ở|a place to live or stay, e.g. a hotel room|The price includes flights and accommodation.|Giá đã gồm vé máy bay và chỗ ở.
achieve|əˈtʃiːv|v|đạt được|to succeed in doing something after trying hard|She achieved her dream of becoming a doctor.|Cô ấy đạt được ước mơ làm bác sĩ.
advertisement|ədˈvɜːtɪsmənt|n|quảng cáo|a picture, film or text that tries to sell something|I saw an advertisement for a new phone.|Tôi thấy quảng cáo một điện thoại mới.
apply|əˈplaɪ|v|nộp đơn|to ask officially for a job or a place at a school|He applied for a job at the bank.|Anh ấy nộp đơn xin việc ở ngân hàng.
argument|ˈɑːɡjumənt|n|cuộc cãi vã; lập luận|an angry talk between people who disagree|They had an argument about money.|Họ cãi nhau về tiền.
attract|əˈtrækt|v|thu hút|to make people want to come or look|The festival attracts thousands of tourists.|Lễ hội thu hút hàng nghìn du khách.
available|əˈveɪləbl|adj|có sẵn; rảnh|able to be used or got; free to meet|Are there any rooms available?|Còn phòng trống không?
avoid|əˈvɔɪd|v|tránh|to stay away from something or not do it|Try to avoid sugary drinks.|Cố tránh đồ uống nhiều đường.
behave|bɪˈheɪv|v|cư xử|to act in a particular way|The children behaved very well.|Bọn trẻ cư xử rất ngoan.
brilliant|ˈbrɪliənt|adj|xuất sắc, tuyệt vời|extremely good or clever|That's a brilliant idea!|Ý tưởng tuyệt vời!
challenge|ˈtʃælɪndʒ|n|thử thách|something difficult that tests your ability|Climbing the mountain was a real challenge.|Leo núi là một thử thách thực sự.
complain|kəmˈpleɪn|v|phàn nàn|to say you are not happy about something|She complained about the cold food.|Cô ấy phàn nàn về đồ ăn nguội.
confident|ˈkɒnfɪdənt|adj|tự tin|sure about your own ability|He felt confident before the exam.|Anh ấy thấy tự tin trước kỳ thi.
contact|ˈkɒntækt|v|liên lạc|to call, write or email someone|Please contact us for more information.|Vui lòng liên hệ để biết thêm thông tin.
convenient|kənˈviːniənt|adj|thuận tiện|easy and useful for your plans|Is Monday convenient for you?|Thứ Hai có tiện cho bạn không?
create|kriˈeɪt|v|tạo ra|to make something new|She created a website for her shop.|Cô ấy lập một trang web cho cửa hàng.
culture|ˈkʌltʃə|n|văn hóa|the way of life, ideas and art of a group of people|I love learning about Japanese culture.|Tôi thích tìm hiểu văn hóa Nhật.
deliver|dɪˈlɪvə|v|giao hàng|to take goods or letters to a place|They deliver pizza until midnight.|Họ giao pizza đến nửa đêm.
departure|dɪˈpɑːtʃə|n|sự khởi hành|the act of leaving a place|Check the departure time of your flight.|Kiểm tra giờ khởi hành chuyến bay.
disappointed|ˌdɪsəˈpɔɪntɪd|adj|thất vọng|unhappy because something was not as good as you hoped|I was disappointed with my result.|Tôi thất vọng với kết quả của mình.
education|ˌedʒuˈkeɪʃn|n|giáo dục|the process of teaching and learning|Education is free in many countries.|Giáo dục miễn phí ở nhiều nước.
encourage|ɪnˈkʌrɪdʒ|v|khuyến khích|to give someone confidence to do something|My teacher encouraged me to try again.|Cô giáo khuyến khích tôi thử lại.
environment|ɪnˈvaɪrənmənt|n|môi trường|the air, water and land around us|We must protect the environment.|Chúng ta phải bảo vệ môi trường.
experience|ɪkˈspɪəriəns|n|kinh nghiệm; trải nghiệm|knowledge you get from doing something|Do you have any work experience?|Bạn có kinh nghiệm làm việc không?
fashionable|ˈfæʃnəbl|adj|hợp thời trang|popular at a particular time|Those boots are very fashionable.|Đôi bốt đó rất hợp mốt.
gym|dʒɪm|n|phòng tập|a place where you do exercise|I go to the gym after work.|Tôi đi tập gym sau giờ làm.
historic|hɪˈstɒrɪk|adj|có tính lịch sử|important in history|Hoi An is a historic town.|Hội An là một phố cổ lịch sử.
improve|ɪmˈpruːv|v|cải thiện|to get better or make better|Reading helps improve your vocabulary.|Đọc giúp cải thiện vốn từ.
include|ɪnˈkluːd|v|bao gồm|to have something as one part of the whole|Breakfast is included in the price.|Bữa sáng đã bao gồm trong giá.
information|ˌɪnfəˈmeɪʃn|n|thông tin|facts about something|For more information, visit our website.|Để biết thêm thông tin, hãy vào trang web.
instructions|ɪnˈstrʌkʃnz|n|hướng dẫn|information that tells you how to do something|Read the instructions carefully.|Đọc kỹ hướng dẫn.
journalist|ˈdʒɜːnəlɪst|n|nhà báo|a person who writes news stories|She works as a journalist for a magazine.|Cô ấy là nhà báo cho một tạp chí.
knowledge|ˈnɒlɪdʒ|n|kiến thức|the information you have learned|He has a good knowledge of history.|Anh ấy hiểu biết nhiều về lịch sử.
local|ˈləʊkl|adj|địa phương|from the area near you|We bought fruit from the local market.|Chúng tôi mua trái cây ở chợ địa phương.
memory|ˈmeməri|n|ký ức; trí nhớ|something you remember from the past|I have happy memories of that holiday.|Tôi có những kỷ niệm vui về kỳ nghỉ đó.
nervous|ˈnɜːvəs|adj|lo lắng, hồi hộp|worried and a little afraid|I always get nervous before tests.|Tôi luôn hồi hộp trước kiểm tra.
opinion|əˈpɪnjən|n|ý kiến|what you think about something|In my opinion, the book is better than the film.|Theo tôi, sách hay hơn phim.
organise|ˈɔːɡənaɪz|v|tổ chức|to plan and arrange an event|We organised a party for her.|Chúng tôi tổ chức tiệc cho cô ấy.
pollution|pəˈluːʃn|n|ô nhiễm|dirty air, water or land caused by people|Traffic causes a lot of pollution.|Giao thông gây nhiều ô nhiễm.
popular|ˈpɒpjələ|adj|phổ biến, được ưa thích|liked by many people|Football is popular all over the world.|Bóng đá phổ biến khắp thế giới.
practise|ˈpræktɪs|v|luyện tập|to do something many times to get better|Practise speaking every day.|Luyện nói mỗi ngày.
prepare|prɪˈpeə|v|chuẩn bị|to get ready for something|I'm preparing for my exam.|Tôi đang chuẩn bị cho kỳ thi.
protect|prəˈtekt|v|bảo vệ|to keep someone or something safe|Sunglasses protect your eyes.|Kính râm bảo vệ mắt bạn.
purpose|ˈpɜːpəs|n|mục đích|the reason why you do something|What's the purpose of your visit?|Mục đích chuyến thăm của bạn là gì?
recommend|ˌrekəˈmend|v|giới thiệu, khuyên|to say that something is good|Can you recommend a good restaurant?|Bạn giới thiệu nhà hàng ngon được không?
relax|rɪˈlæks|v|thư giãn|to rest and become calm|I relax by listening to music.|Tôi thư giãn bằng cách nghe nhạc.
reply|rɪˈplaɪ|v|trả lời|to answer a message or letter|Please reply by Friday.|Vui lòng trả lời trước thứ Sáu.
responsible|rɪˈspɒnsəbl|adj|có trách nhiệm|having the job of looking after something|Who is responsible for this project?|Ai chịu trách nhiệm dự án này?
review|rɪˈvjuː|n|bài đánh giá|an article that gives an opinion about a film, book, etc.|The film got great reviews.|Bộ phim được đánh giá rất cao.
scenery|ˈsiːnəri|n|phong cảnh|the natural things you see, like hills and rivers|The scenery in Sa Pa is amazing.|Phong cảnh Sa Pa tuyệt đẹp.
skill|skɪl|n|kỹ năng|the ability to do something well|Writing is an important skill.|Viết là một kỹ năng quan trọng.
solution|səˈluːʃn|n|giải pháp|a way to solve a problem|We need to find a solution quickly.|Chúng ta cần tìm giải pháp nhanh.
stressed|strest|adj|căng thẳng|worried and unable to relax|She feels stressed about work.|Cô ấy thấy căng thẳng vì công việc.
succeed|səkˈsiːd|v|thành công|to do what you tried to do|He succeeded in passing the test.|Anh ấy đã thi đỗ.
suggestion|səˈdʒestʃən|n|lời đề nghị|an idea you give someone to think about|Do you have any suggestions?|Bạn có đề xuất gì không?
technology|tekˈnɒlədʒi|n|công nghệ|machines and computers that help us do things|Technology changes very quickly.|Công nghệ thay đổi rất nhanh.
traditional|trəˈdɪʃənl|adj|truyền thống|following old customs|We wore traditional clothes at Tet.|Chúng tôi mặc trang phục truyền thống ngày Tết.
unusual|ʌnˈjuːʒuəl|adj|khác thường|different from what is normal|What an unusual name!|Cái tên thật lạ!
volunteer|ˌvɒlənˈtɪə|n|tình nguyện viên|a person who works without being paid|She works as a volunteer at the hospital.|Cô ấy làm tình nguyện ở bệnh viện.
wildlife|ˈwaɪldlaɪf|n|động vật hoang dã|animals and plants that live in nature|The park is full of wildlife.|Công viên đầy động vật hoang dã.
worth|wɜːθ|adj|đáng giá|good or useful enough to do|The museum is worth visiting.|Bảo tàng đáng để tham quan.`
};
