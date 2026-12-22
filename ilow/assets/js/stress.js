/* ================= TRỌNG ÂM & NGỮ ĐIỆU ================= */
// Trọng âm từ: "từ|âm-tiết-cách-nhau-bằng-dấu-·|vị trí nhấn (0 = âm tiết đầu)|IPA|ghi chú"
var STRESS_RULES = [
 { title:"Danh từ & tính từ 2 âm tiết: thường nhấn âm đầu", ex:"TA·ble, HAP·py, MO·ther, PRE·sent (món quà)" },
 { title:"Động từ 2 âm tiết: thường nhấn âm sau", ex:"be·GIN, re·LAX, de·CIDE, pre·SENT (trình bày)" },
 { title:"Từ đuôi -tion, -sion, -ic, -ical: nhấn ngay trước đuôi", ex:"in·for·MA·tion, de·CI·sion, e·co·NOM·ic" },
 { title:"Từ đuôi -ity, -ify, -graphy, -logy: nhấn âm thứ 3 tính từ cuối", ex:"u·ni·VER·si·ty, pho·TOG·ra·phy, bi·OL·o·gy" },
 { title:"Danh từ ghép: thường nhấn từ đầu", ex:"BED·room, AIR·port, FOOT·ball" },
 { title:"Đuôi -ee, -eer, -ese, -oo: nhấn ngay đuôi", ex:"em·ploy·EE, vol·un·TEER, Vi·et·nam·ESE, bam·BOO" }
];
var STRESS_WORDS = `
photograph|pho·to·graph|0|/ˈfəʊtəɡrɑːf/|Danh từ 3 âm tiết, nhấn âm đầu.
photographer|pho·tog·ra·pher|1|/fəˈtɒɡrəfə/|Thêm -er, trọng âm dời sang âm 2.
photographic|pho·to·graph·ic|2|/ˌfəʊtəˈɡræfɪk/|Đuôi -ic: nhấn ngay trước đuôi.
record (n)|rec·ord|0|/ˈrekɔːd/|Danh từ: nhấn âm đầu.
record (v)|re·cord|1|/rɪˈkɔːd/|Động từ: nhấn âm sau.
present (n)|pres·ent|0|/ˈpreznt/|Danh từ (món quà): nhấn âm đầu.
present (v)|pre·sent|1|/prɪˈzent/|Động từ (trình bày): nhấn âm sau.
information|in·for·ma·tion|2|/ˌɪnfəˈmeɪʃn/|Đuôi -tion: nhấn ngay trước đuôi.
education|ed·u·ca·tion|2|/ˌedʒuˈkeɪʃn/|Đuôi -tion.
economic|e·co·nom·ic|2|/ˌiːkəˈnɒmɪk/|Đuôi -ic.
university|u·ni·ver·si·ty|2|/ˌjuːnɪˈvɜːsəti/|Đuôi -ity: âm thứ 3 tính từ cuối.
biology|bi·ol·o·gy|1|/baɪˈɒlədʒi/|Đuôi -logy.
banana|ba·na·na|1|/bəˈnɑːnə/|Hay đọc sai thành BA·na·na.
hotel|ho·tel|1|/həʊˈtel/|Ngoại lệ: danh từ nhưng nhấn âm sau.
computer|com·pu·ter|1|/kəmˈpjuːtə/|Nhấn âm giữa.
comfortable|com·fort·a·ble|0|/ˈkʌmftəbl/|Nhấn âm đầu, đọc nhanh chỉ còn 3 âm: KUMF·tə·bl.
vegetable|veg·e·ta·ble|0|/ˈvedʒtəbl/|Nhấn âm đầu, đọc như VEJ·tə·bl.
interesting|in·ter·est·ing|0|/ˈɪntrəstɪŋ/|Nhấn âm đầu, không phải in·ter·EST·ing.
develop|de·vel·op|1|/dɪˈveləp/|Nhấn âm 2.
important|im·por·tant|1|/ɪmˈpɔːtnt/|Nhấn âm 2.
Vietnamese|Vi·et·nam·ese|3|/ˌvjetnəˈmiːz/|Đuôi -ese: nhấn ngay đuôi.
employee|em·ploy·ee|2|/ɪmˌplɔɪˈiː/|Đuôi -ee: nhấn ngay đuôi.
begin|be·gin|1|/bɪˈɡɪn/|Động từ 2 âm tiết: nhấn âm sau.
happy|hap·py|0|/ˈhæpi/|Tính từ 2 âm tiết: nhấn âm đầu.
airport|air·port|0|/ˈeəpɔːt/|Danh từ ghép: nhấn từ đầu.
decide|de·cide|1|/dɪˈsaɪd/|Động từ: nhấn âm sau.
television|tel·e·vi·sion|0|/ˈtelɪvɪʒn/|Kiểu Anh nhấn âm đầu: TEL·e·vi·sion.
hamburger|ham·bur·ger|0|/ˈhæmbɜːɡə/|Nhấn âm đầu.
`.trim().split("\n").map(l => { const [w, syl, s, ipa, note] = l.split("|"); return { w, syl: syl.split("·"), s: +s, ipa, note }; });

// Trọng âm câu: từ VIẾT HOA là từ được nhấn (từ mang nghĩa); từ nhỏ đọc lướt
var SENT_STRESS = [
 ["I WANT to GO to the BEACH.","Tôi muốn đi biển."],
 ["SHE'S been WORKING since MORNING.","Cô ấy làm việc từ sáng."],
 ["Can you HELP me with my BAG?","Bạn giúp mình mang túi nhé?"],
 ["WHERE did you BUY it?","Bạn mua nó ở đâu?"],
 ["I'd LIKE a CUP of TEA, PLEASE.","Cho mình một tách trà nhé."],
 ["We're MEETING at the CAFÉ at SIX.","Chúng mình gặp ở quán cà phê lúc sáu giờ."]
];

// Ngữ điệu: up = lên giọng ↗, down = xuống giọng ↘
var INTONATION_RULES = [
 { type:"down", title:"Câu kể: xuống giọng ↘", ex:"I live in Hanoi. ↘", why:"Kết thúc ý, nói chắc chắn." },
 { type:"down", title:"Câu hỏi Wh-: xuống giọng ↘", ex:"Where do you live? ↘", why:"Người Việt hay lên giọng ở câu này, nghe như đang ngạc nhiên." },
 { type:"up", title:"Câu hỏi Yes/No: lên giọng ↗", ex:"Do you like coffee? ↗", why:"Hỏi để nhận câu trả lời có/không." },
 { type:"down", title:"Câu mệnh lệnh: xuống giọng ↘", ex:"Close the door, please. ↘", why:"" },
 { type:"mix", title:"Liệt kê: lên ↗ … lên ↗ … xuống ↘ ở mục cuối", ex:"I bought apples ↗, bananas ↗ and oranges. ↘", why:"Lên giọng báo hiệu “còn nữa”, xuống giọng báo hiệu “hết rồi”." },
 { type:"mix", title:"Câu hỏi đuôi: xuống ↘ khi chắc chắn, lên ↗ khi thật sự hỏi", ex:"It's cold, isn't it? ↘ (đồng ý) / You're coming, aren't you? ↗ (không chắc)", why:"" },
 { type:"up", title:"Hỏi lại vì ngạc nhiên: lên giọng mạnh ↗", ex:"You quit your job? ↗", why:"Câu kể nhưng lên giọng thành câu hỏi." }
];
var INTONATION_QUIZ = [
 ["Where are you from?","down","Câu hỏi Wh- → xuống giọng ↘."],
 ["Are you hungry?","up","Câu hỏi Yes/No → lên giọng ↗."],
 ["I'm a student.","down","Câu kể → xuống giọng ↘."],
 ["What time is it?","down","Câu hỏi Wh- → xuống giọng ↘."],
 ["Can you swim?","up","Câu hỏi Yes/No → lên giọng ↗."],
 ["Open your books, please.","down","Câu mệnh lệnh → xuống giọng ↘."],
 ["Did you finish your homework?","up","Câu hỏi Yes/No → lên giọng ↗."],
 ["How much is this?","down","Câu hỏi Wh- → xuống giọng ↘."],
 ["You're moving to London?","up","Hỏi lại vì ngạc nhiên → lên giọng ↗."],
 ["Is this seat free?","up","Câu hỏi Yes/No → lên giọng ↗."]
];
