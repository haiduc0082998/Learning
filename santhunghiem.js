/* =====================================================================
   SÂN THỬ NGHIỆM – làm đủ trò với các chất đã tìm ra (đốt, ném, thả nước…)
   - Hiện tượng của các chất quen thuộc do Sổ ôn tập soạn theo SGK; mọi phương trình
     được kiểm tra cân bằng tự động (xem window.SANTN.check).
   - Chất lạ (từ PubChem) chỉ có “dự đoán theo loại chất”, ghi rõ là dự đoán.
   - Chất nổ chỉ dùng được ở Chế độ thử nghiệm và chỉ có hiệu ứng minh họa,
     không có bất kì hướng dẫn điều chế/sử dụng nào. Chất độc chiến tranh bị chặn.
   ===================================================================== */
(function(){
'use strict';
const H=window.HOACHAT;if(!H||!document.querySelector('#tc-panels'))return;
const {esc,fold,fH,fDisp,atomsBalls,MAU,ink,byId,LOCAL,MIX,hazard,blocked,parseF,mass}=H;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- hành động ---------- */
const ACT=[['dot','🔥','Đốt'],['dun','♨️','Đun nóng'],['lanh','🧊','Làm lạnh'],['nuoc','💧','Thả vào nước'],['nem','🤾','Ném / đập'],['quy','🟣','Quỳ tím'],['axit','🧪','Nhỏ HCl'],['co2','🫧','Sục CO₂'],['dien','⚡','Điện phân'],['dan','💡','Thử dẫn điện'],['cham','🧲','Nam châm']];

const SBT=[['tay','✋','Cầm / ném'],['dot','🔥','Đốt'],['dun','♨️','Đun'],['lanh','🧊','Làm lạnh'],['as','☀️','Chiếu sáng'],['dien','⚡','Điện phân'],['cham','🧲','Nam châm'],['quy','🟣','Quỳ tím'],['xoa','🧹','Xóa']];
/* ---------- dữ liệu soạn sẵn: id → {st, a:{hành động:[hiệu ứng, lời, phương trình?]}} ----------
   hiệu ứng: fire boom splash bubble steam frost spark glow float sink shatter dissolve color:#hex none magnet melt */
const D={
 hydrogen:{st:'k',a:{dot:['fire','Cháy với ngọn lửa xanh nhạt, sinh ra nước. Hỗn hợp H₂ và O₂ gặp lửa sẽ nổ mạnh (hỗn hợp nổ).','2H2 + O2 → 2H2O'],nem:['float','Khí nhẹ nhất – bay vụt lên cao.'],lanh:['frost','Chỉ hóa lỏng ở khoảng −253 °C.'],dan:['none','Khí không dẫn điện.']}},
 oxygen:{st:'k',a:{dot:['glow','Oxygen không tự cháy nhưng duy trì sự cháy: que đóm còn tàn đỏ cho vào sẽ bùng cháy.'],lanh:['frost','Hóa lỏng ở khoảng −183 °C, oxygen lỏng có màu xanh nhạt.'],nuoc:['dissolve','Tan rất ít trong nước – đủ cho cá hô hấp.']}},
 ozone:{st:'k',a:{dot:['glow','Không cháy; là chất oxi hóa rất mạnh.'],dun:['none','Dễ phân hủy thành oxygen.','2O3 → 3O2']}},
 nitrogen:{st:'k',a:{dot:['none','Không cháy, không duy trì sự cháy – ngọn lửa tắt.'],lanh:['frost','Nitrogen lỏng ở −196 °C, dùng bảo quản mẫu sinh học, làm kem “khói”.'],nem:['float','Hơi nhẹ hơn không khí một chút, khuếch tán khắp nơi.']}},
 chlorine:{st:'k',a:{quy:['color:#f1f1f1','Quỳ tím ẩm hóa đỏ rồi mất màu, vì Cl₂ tác dụng với nước tạo HClO có tính tẩy màu.','Cl2 + H2O → HCl + HClO'],nuoc:['dissolve','Tan một phần, tạo nước chlorine màu vàng nhạt dùng khử trùng.','Cl2 + H2O → HCl + HClO'],nem:['sink','Nặng hơn không khí (M = 71), lan sát mặt đất – rất độc.'],dot:['none','Không cháy trong không khí.']}},
 bromine:{st:'l',a:{nuoc:['dissolve','Tan một phần tạo nước bromine màu vàng nâu.'],dun:['steam','Bay hơi rất nhanh, hơi màu nâu đỏ – độc.']}},
 iodine:{st:'r',a:{dun:['color:#7b3fa0','Thăng hoa: tinh thể chuyển thẳng thành hơi màu tím.'],nuoc:['none','Tan rất ít trong nước (tan tốt trong cồn – cồn iodine).']}},
 fluorine:{st:'k',a:{nuoc:['fire','Phản ứng mãnh liệt với nước.','2F2 + 2H2O → 4HF + O2']}},
 carbon:{st:'r',a:{dot:['glow','Than cháy nóng đỏ, sinh khí carbon dioxide.','C + O2 → CO2'],dan:['spark','Than chì dẫn điện (lõi bút chì); kim cương thì không.'],nem:['shatter','Than vỡ vụn; kim cương rất cứng nhưng giòn.'],nuoc:['float','Than củi nổi, không tan.']}},
 sulfur:{st:'r',a:{dot:['fire','Cháy với ngọn lửa xanh nhạt, sinh khí SO₂ mùi hắc.','S + O2 → SO2'],nuoc:['float','Không tan, bột lưu huỳnh nổi trên mặt nước.'],dun:['melt','Nóng chảy thành chất lỏng màu vàng, đun tiếp chuyển nâu đỏ quánh.'],nem:['shatter','Giòn, vỡ vụn.']}},
 phosphorus:{st:'r',a:{dot:['fire','Cháy sáng, tạo khói trắng dày (diphosphorus pentoxide).','4P + 5O2 → 2P2O5'],nuoc:['none','Phosphorus trắng được bảo quản ngâm trong nước để không tự bốc cháy.']}},
 silicon:{st:'r',a:{dan:['spark','Chất bán dẫn: dẫn điện kém, dẫn tốt hơn khi nóng – nền tảng của chip máy tính.'],nem:['shatter','Cứng, giòn.']}},
 sodium:{st:'r',a:{nem:['shatter','Rất mềm – cắt được bằng dao; mặt cắt sáng bạc rồi mờ nhanh vì tác dụng với không khí.'],nuoc:['boom','Viên natri chạy tròn trên mặt nước, xèo xèo, có thể bốc cháy ngọn lửa vàng; dung dịch làm quỳ hóa xanh.','2Na + 2H2O → 2NaOH + H2'],dot:['color:#ffcc00','Cháy với ngọn lửa màu vàng.','4Na + O2 → 2Na2O'],axit:['boom','Phản ứng rất mãnh liệt, nguy hiểm.','2Na + 2HCl → 2NaCl + H2'],dan:['spark','Kim loại – dẫn điện tốt.']}},
 potassium:{st:'r',a:{nuoc:['boom','Phản ứng mãnh liệt hơn natri, khí hydrogen bốc cháy với ngọn lửa tím.','2K + 2H2O → 2KOH + H2'],dot:['color:#a070ff','Cháy với ngọn lửa màu tím.','4K + O2 → 2K2O'],nem:['shatter','Mềm, cắt được bằng dao.'],dan:['spark','Kim loại – dẫn điện tốt.']}},
 lithium:{st:'r',a:{nuoc:['bubble','Phản ứng êm hơn natri, sủi bọt khí hydrogen.','2Li + 2H2O → 2LiOH + H2'],dot:['color:#e0303a','Cháy với ngọn lửa màu đỏ thẫm.','4Li + O2 → 2Li2O'],dan:['spark','Kim loại – dẫn điện tốt.']}},
 magnesium:{st:'r',a:{dot:['color:#ffffff','Cháy với ngọn lửa trắng chói (đừng nhìn thẳng), để lại bột trắng MgO.','2Mg + O2 → 2MgO'],axit:['bubble','Tan nhanh, sủi nhiều bọt khí hydrogen.','Mg + 2HCl → MgCl2 + H2'],nuoc:['bubble','Nước lạnh phản ứng rất chậm; nước nóng nhanh hơn.','Mg + 2H2O → Mg(OH)2 + H2'],dan:['spark','Kim loại – dẫn điện tốt.']}},
 calcium:{st:'r',a:{nuoc:['bubble','Phản ứng với nước, sủi bọt khí; dung dịch đục trắng.','Ca + 2H2O → Ca(OH)2 + H2'],dot:['color:#ff7a2f','Cháy với ngọn lửa đỏ cam.','2Ca + O2 → 2CaO'],axit:['bubble','Sủi bọt khí hydrogen.','Ca + 2HCl → CaCl2 + H2'],dan:['spark','Kim loại – dẫn điện tốt.']}},
 barium:{st:'r',a:{nuoc:['bubble','Phản ứng với nước, sủi bọt khí.','Ba + 2H2O → Ba(OH)2 + H2'],dot:['color:#9be26a','Cháy với ngọn lửa màu lục vàng.','2Ba + O2 → 2BaO']}},
 aluminium:{st:'r',a:{axit:['bubble','Tan dần, sủi bọt khí hydrogen.','2Al + 6HCl → 2AlCl3 + 3H2'],dot:['glow','Lá nhôm khó cháy nhờ lớp Al₂O₃ bảo vệ; bột nhôm rắc vào lửa cháy sáng lấp lánh.','4Al + 3O2 → 2Al2O3'],nuoc:['none','Không phản ứng vì có lớp oxide bảo vệ.'],nem:['shatter','Dẻo – bị móp chứ không vỡ.'],dan:['spark','Dẫn điện tốt, dùng làm dây cáp điện.']}},
 iron:{st:'r',a:{cham:['magnet','Bị nam châm hút mạnh.'],dot:['spark','Dây sắt nung đỏ cho vào bình oxygen cháy sáng, tóe hoa lửa.','3Fe + 2O2 → Fe3O4'],axit:['bubble','Sủi bọt khí, dung dịch lục nhạt (FeCl₂).','Fe + 2HCl → FeCl2 + H2'],nuoc:['color:#b5562b','Không phản ứng ngay; để lâu trong nước và không khí sẽ bị gỉ (gỉ sắt có thành phần chính là Fe₂O₃).'],nem:['shatter','Cứng, dẻo – bị móp, không vỡ.'],dan:['spark','Kim loại – dẫn điện.']}},
 copper:{st:'r',a:{dot:['color:#2fd17a','Không bốc cháy; nung nóng thì bề mặt hóa đen. (Muối đồng cho ngọn lửa xanh lục.)','2Cu + O2 → 2CuO'],dun:['color:#222222','Bề mặt hóa đen do tạo CuO.','2Cu + O2 → 2CuO'],axit:['none','Không phản ứng với HCl (đồng đứng sau hydrogen).'],dan:['spark','Dẫn điện rất tốt – làm lõi dây điện.'],nem:['shatter','Dẻo, dát mỏng được.']}},
 zinc:{st:'r',a:{axit:['bubble','Sủi bọt khí hydrogen – thí nghiệm điều chế H₂ trong phòng thí nghiệm.','Zn + 2HCl → ZnCl2 + H2'],dot:['glow','Nung trong không khí tạo bột trắng ZnO.','2Zn + O2 → 2ZnO'],dan:['spark','Kim loại – dẫn điện.']}},
 silver:{st:'r',a:{axit:['none','Không phản ứng với HCl.'],dan:['spark','Dẫn điện tốt nhất trong các kim loại.'],dot:['none','Không cháy.']}},
 gold:{st:'r',a:{axit:['none','Không phản ứng – vàng rất kém hoạt động.'],dot:['none','Không cháy, không gỉ.'],nem:['shatter','Rất dẻo: dát được thành lá vàng mỏng.'],dan:['spark','Dẫn điện tốt, dùng ở chân tiếp xúc linh kiện.']}},
 platinum:{st:'r',a:{axit:['none','Không phản ứng.'],dot:['none','Không cháy.'],dan:['spark','Dẫn điện.']}},
 tin:{st:'r',a:{axit:['bubble','Phản ứng chậm, sủi bọt khí.','Sn + 2HCl → SnCl2 + H2'],dan:['spark','Kim loại – dẫn điện.']}},
 lead:{st:'r',a:{axit:['bubble','Phản ứng rất chậm.'],nem:['shatter','Rất mềm, nặng.'],dan:['spark','Kim loại – dẫn điện.']}},
 mercury:{st:'l',a:{nem:['splash','Vỡ thành nhiều hạt tròn nhỏ lăn khắp nơi – hơi thủy ngân rất độc.'],dun:['steam','Bay hơi, hơi thủy ngân rất độc.'],lanh:['frost','Đông đặc ở khoảng −39 °C.'],dan:['spark','Kim loại lỏng – dẫn điện.'],nuoc:['sink','Rất nặng, chìm xuống đáy.']}},
 nickel:{st:'r',a:{cham:['magnet','Bị nam châm hút.'],axit:['bubble','Phản ứng chậm, sủi bọt khí.','Ni + 2HCl → NiCl2 + H2'],dan:['spark','Kim loại – dẫn điện.']}},
 chromium:{st:'r',a:{axit:['bubble','Phản ứng, sủi bọt khí.','Cr + 2HCl → CrCl2 + H2'],dan:['spark','Kim loại – dẫn điện.']}},
 manganese:{st:'r',a:{axit:['bubble','Phản ứng, sủi bọt khí.','Mn + 2HCl → MnCl2 + H2'],dan:['spark','Kim loại – dẫn điện.']}},
 helium:{st:'k',a:{nem:['float','Nhẹ hơn không khí rất nhiều – bóng bay bơm helium bay lên.'],dot:['none','Không cháy – an toàn hơn hydrogen khi bơm bóng.'],dien:['color:#ffd9a0','Phóng điện qua ống khí helium phát sáng màu vàng hồng.']}},
 neon:{st:'k',a:{dien:['color:#ff4b2b','Phóng điện qua ống khí neon phát sáng đỏ cam – đèn quảng cáo.'],dot:['none','Không cháy.']}},
 argon:{st:'k',a:{dien:['color:#b07cff','Phóng điện phát sáng màu tím nhạt.'],dot:['none','Không cháy; dùng bơm vào bóng đèn sợi đốt.']}},
 water:{st:'l',a:{dun:['steam','Sôi ở 100 °C (ở áp suất thường), chuyển thành hơi nước.'],lanh:['frost','Đông đặc ở 0 °C thành nước đá; nước đá nhẹ hơn nên nổi.'],dien:['bubble','Sinh khí hydrogen ở cực âm, oxygen ở cực dương; thể tích H₂ gấp đôi O₂ (cần thêm chút chất điện li).','2H2O → 2H2 + O2'],dot:['none','Không cháy – dùng để dập lửa (trừ đám cháy xăng dầu, điện).'],quy:['color:#8a4fd1','Quỳ tím không đổi màu – nước trung tính.'],dan:['none','Nước tinh khiết dẫn điện rất kém; nước máy có ion hòa tan nên dẫn điện được.'],nem:['splash','Văng tung tóe.'],co2:['bubble','CO₂ tan một phần tạo carbonic acid – nước có ga.','CO2 + H2O → H2CO3']}},
 'hydrogen-peroxide':{st:'l',a:{dun:['bubble','Phân hủy, sủi bọt oxygen (nhanh hơn khi có xúc tác MnO₂).','2H2O2 → 2H2O + O2'],quy:['color:#8a4fd1','Gần như không đổi màu.']}},
 'carbon-dioxide':{st:'k',a:{dot:['none','Không cháy, không duy trì sự cháy – dùng dập lửa (bình CO₂).'],nuoc:['bubble','Tan một phần tạo carbonic acid – nước có ga.','CO2 + H2O → H2CO3'],quy:['color:#e8a0c0','Quỳ tím ẩm hóa hồng nhạt (acid yếu).'],lanh:['frost','Ở −78,5 °C thành “đá khô”, đá khô thăng hoa không qua thể lỏng.'],nem:['sink','Nặng hơn không khí (M = 44) – chìm xuống, có thể “rót” từ cốc này sang cốc khác.']}},
 'carbon-monoxide':{st:'k',a:{dot:['fire','Cháy với ngọn lửa màu xanh. Khí rất độc!','2CO + O2 → 2CO2'],nem:['float','Nhẹ hơn không khí một chút, không màu, không mùi – rất nguy hiểm.']}},
 'sulfur-dioxide':{st:'k',a:{nuoc:['dissolve','Tan trong nước tạo sulfurous acid – nguyên nhân mưa acid.','SO2 + H2O → H2SO3'],quy:['color:#e0303a','Quỳ ẩm hóa đỏ.'],nem:['sink','Nặng hơn không khí, mùi hắc.']}},
 'sulfur-trioxide':{st:'l',a:{nuoc:['steam','Tác dụng mạnh với nước tạo sulfuric acid.','SO3 + H2O → H2SO4'],quy:['color:#e0303a','Quỳ ẩm hóa đỏ.']}},
 'nitrogen-dioxide':{st:'k',a:{nuoc:['dissolve','Có oxygen và nước tạo nitric acid – góp phần gây mưa acid.','4NO2 + O2 + 2H2O → 4HNO3'],quy:['color:#e0303a','Quỳ ẩm hóa đỏ.']}},
 'nitric-oxide':{st:'k',a:{nem:['color:#a0522d','Gặp không khí hóa nâu đỏ (thành NO₂).','2NO + O2 → 2NO2']}},
 'phosphorus-pentoxide':{st:'r',a:{nuoc:['steam','Tác dụng mạnh với nước tạo phosphoric acid (viết theo công thức đơn giản P₂O₅).','P2O5 + 3H2O → 2H3PO4'],quy:['color:#e0303a','Dung dịch làm quỳ hóa đỏ.']}},
 'silicon-dioxide':{st:'r',a:{dot:['none','Không cháy, chịu nhiệt tốt.'],nuoc:['sink','Không tan, cát chìm xuống đáy.'],nem:['shatter','Thủy tinh, thạch anh vỡ thành mảnh sắc.'],axit:['none','Không tác dụng với HCl.']}},
 'calcium-oxide':{st:'r',a:{nuoc:['steam','Tỏa rất nhiều nhiệt, nước sôi lên – phản ứng tôi vôi.','CaO + H2O → Ca(OH)2'],axit:['dissolve','Tan, tạo dung dịch trong suốt.','CaO + 2HCl → CaCl2 + H2O']}},
 'magnesium-oxide':{st:'r',a:{axit:['dissolve','Tan dần.','MgO + 2HCl → MgCl2 + H2O']}},
 'sodium-oxide':{st:'r',a:{nuoc:['dissolve','Tan tạo dung dịch kiềm.','Na2O + H2O → 2NaOH'],quy:['color:#2f6fd8','Dung dịch làm quỳ hóa xanh.']}},
 'copper-ii-oxide':{st:'r',a:{axit:['color:#2a9df4','Chất rắn đen tan dần, dung dịch hóa xanh lam.','CuO + 2HCl → CuCl2 + H2O'],nuoc:['sink','Không tan.']}},
 'zinc-oxide':{st:'r',a:{axit:['dissolve','Tan dần.','ZnO + 2HCl → ZnCl2 + H2O']}},
 'aluminium-oxide':{st:'r',a:{axit:['dissolve','Tan dần (oxide lưỡng tính).','Al2O3 + 6HCl → 2AlCl3 + 3H2O'],dien:['spark','Điện phân nóng chảy (có criolit) để sản xuất nhôm.','2Al2O3 → 4Al + 3O2']}},
 'iron-iii-oxide':{st:'r',a:{axit:['color:#d4a017','Tan dần, dung dịch màu vàng nâu.','Fe2O3 + 6HCl → 2FeCl3 + 3H2O']}},
 'iron-ii-iii-oxide':{st:'r',a:{cham:['magnet','Bị nam châm hút (oxide sắt từ).'],axit:['dissolve','Tan dần.','Fe3O4 + 8HCl → FeCl2 + 2FeCl3 + 4H2O']}},
 ammonia:{st:'k',a:{quy:['color:#2f6fd8','Quỳ ẩm hóa xanh.'],nuoc:['dissolve','Tan rất nhiều trong nước (thí nghiệm “phun nước”).'],axit:['steam','Gặp HCl tạo “khói trắng” ammonium chloride.','NH3 + HCl → NH4Cl'],dot:['fire','Cháy được trong oxygen.','4NH3 + 3O2 → 2N2 + 6H2O'],nem:['float','Nhẹ hơn không khí, mùi khai.']}},
 'hydrogen-sulfide':{st:'k',a:{dot:['fire','Cháy với ngọn lửa xanh nhạt. Khí rất độc!','2H2S + 3O2 → 2SO2 + 2H2O'],nem:['sink','Hơi nặng hơn không khí, mùi trứng thối.']}},
 'hydrogen-chloride':{st:'k',a:{quy:['color:#e0303a','Quỳ ẩm hóa đỏ.'],nuoc:['dissolve','Tan rất nhiều tạo hydrochloric acid.'],nem:['sink','Nặng hơn không khí.']}},
 'hydrochloric-acid':{st:'l',a:{quy:['color:#e0303a','Quỳ tím hóa đỏ.'],dan:['spark','Dung dịch dẫn điện.'],nuoc:['dissolve','Pha loãng được.'],dot:['none','Không cháy.']}},
 'sulfuric-acid':{st:'l',a:{nuoc:['steam','Tỏa rất nhiều nhiệt. Quy tắc: rót từ từ acid vào nước, KHÔNG làm ngược lại.'],quy:['color:#e0303a','Quỳ tím hóa đỏ.'],dan:['spark','Dung dịch dẫn điện.'],dot:['none','Không cháy.']}},
 'nitric-acid':{st:'l',a:{quy:['color:#e0303a','Quỳ tím hóa đỏ.'],dan:['spark','Dung dịch dẫn điện.']}},
 'phosphoric-acid':{st:'l',a:{quy:['color:#e0303a','Quỳ tím hóa đỏ.']}},
 'carbonic-acid':{st:'l',a:{dun:['bubble','Kém bền, phân hủy ngay thành CO₂ và nước – nước ngọt có ga để lâu mất ga.','H2CO3 → CO2 + H2O'],quy:['color:#e8a0c0','Quỳ hóa hồng nhạt (acid yếu).']}},
 'sulfurous-acid':{st:'l',a:{quy:['color:#e0303a','Quỳ hóa đỏ.']}},
 'sodium-hydroxide':{st:'r',a:{quy:['color:#2f6fd8','Dung dịch làm quỳ tím hóa xanh.'],axit:['dissolve','Phản ứng trung hòa, tỏa nhiệt.','NaOH + HCl → NaCl + H2O'],nuoc:['steam','Tan nhiều, tỏa nhiệt.'],co2:['dissolve','Hấp thụ CO₂.','CO2 + 2NaOH → Na2CO3 + H2O'],dan:['spark','Dung dịch hoặc nóng chảy thì dẫn điện.']}},
 'potassium-hydroxide':{st:'r',a:{quy:['color:#2f6fd8','Quỳ tím hóa xanh.'],axit:['dissolve','Phản ứng trung hòa.','KOH + HCl → KCl + H2O'],nuoc:['steam','Tan nhiều, tỏa nhiệt.']}},
 'calcium-hydroxide':{st:'r',a:{quy:['color:#2f6fd8','Quỳ tím hóa xanh.'],axit:['dissolve','Phản ứng trung hòa.','Ca(OH)2 + 2HCl → CaCl2 + 2H2O'],co2:['color:#f4f4f4','Dung dịch bị vẩn đục trắng – cách nhận biết khí CO₂.','CO2 + Ca(OH)2 → CaCO3 + H2O'],nuoc:['dissolve','Tan ít, tạo nước vôi trong.']}},
 'copper-ii-hydroxide':{st:'r',a:{dun:['color:#222222','Hóa đen (thành CuO) và có hơi nước.','Cu(OH)2 → CuO + H2O'],axit:['color:#2a9df4','Kết tủa xanh tan, dung dịch xanh lam.','Cu(OH)2 + 2HCl → CuCl2 + 2H2O'],quy:['color:#8a4fd1','Không tan nên quỳ không đổi màu.'],nuoc:['sink','Không tan – kết tủa xanh lam.']}},
 'iron-iii-hydroxide':{st:'r',a:{dun:['color:#8b2f1a','Thành chất rắn nâu đỏ Fe₂O₃ và hơi nước.','2Fe(OH)3 → Fe2O3 + 3H2O'],axit:['color:#d4a017','Tan, dung dịch vàng nâu.','Fe(OH)3 + 3HCl → FeCl3 + 3H2O'],nuoc:['sink','Không tan – kết tủa nâu đỏ.']}},
 'aluminium-hydroxide':{st:'r',a:{dun:['steam','Phân hủy thành Al₂O₃ và hơi nước.','2Al(OH)3 → Al2O3 + 3H2O'],axit:['dissolve','Tan (hydroxide lưỡng tính).','Al(OH)3 + 3HCl → AlCl3 + 3H2O'],nuoc:['sink','Không tan – kết tủa keo trắng.']}},
 'sodium-chloride':{st:'r',a:{dot:['color:#ffcc00','Rắc vào lửa: ngọn lửa màu vàng (của natri).'],nuoc:['dissolve','Tan nhiều tạo nước muối.'],dan:['spark','Tinh thể rắn không dẫn điện; dung dịch hoặc nóng chảy thì dẫn điện.'],dien:['spark','Điện phân nóng chảy tạo natri và chlorine.','2NaCl → 2Na + Cl2'],nem:['shatter','Tinh thể giòn, vỡ vụn.'],quy:['color:#8a4fd1','Dung dịch trung tính – quỳ không đổi màu.']}},
 'potassium-chloride':{st:'r',a:{dot:['color:#a070ff','Ngọn lửa màu tím (của kali).'],nuoc:['dissolve','Tan nhiều.']}},
 'calcium-carbonate':{st:'r',a:{dun:['glow','Nung ở nhiệt độ cao tạo vôi sống – lò nung vôi.','CaCO3 → CaO + CO2'],axit:['bubble','Sủi bọt khí CO₂ – cách nhận biết đá vôi.','CaCO3 + 2HCl → CaCl2 + CO2 + H2O'],nuoc:['sink','Không tan.'],nem:['shatter','Đá vỡ thành mảnh.']}},
 'sodium-carbonate':{st:'r',a:{axit:['bubble','Sủi bọt khí CO₂.','Na2CO3 + 2HCl → 2NaCl + CO2 + H2O'],quy:['color:#2f6fd8','Dung dịch làm quỳ hóa xanh.'],dot:['color:#ffcc00','Ngọn lửa màu vàng.'],nuoc:['dissolve','Tan nhiều.']}},
 'sodium-bicarbonate':{st:'r',a:{dun:['bubble','Phân hủy sinh khí CO₂ làm bánh nở xốp.','2NaHCO3 → Na2CO3 + CO2 + H2O'],axit:['bubble','Sủi bọt mạnh – cách thuốc dạ dày giảm acid.','NaHCO3 + HCl → NaCl + CO2 + H2O'],quy:['color:#5c86e0','Quỳ hóa xanh nhạt.'],nuoc:['dissolve','Tan.']}},
 'copper-ii-sulfate':{st:'r',a:{nuoc:['color:#2a9df4','Tan, dung dịch màu xanh lam.'],dot:['color:#2fd17a','Ngọn lửa màu xanh lục (của đồng).'],dien:['spark','Điện phân dung dịch: đồng bám vào cực âm.','2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4']}},
 'iron-ii-sulfate':{st:'r',a:{nuoc:['color:#b8e0a8','Tan, dung dịch lục nhạt.']}},
 'zinc-sulfate':{st:'r',a:{nuoc:['dissolve','Tan.']}},
 'sodium-sulfate':{st:'r',a:{nuoc:['dissolve','Tan.'],dot:['color:#ffcc00','Ngọn lửa vàng.']}},
 'barium-sulfate':{st:'r',a:{nuoc:['sink','Không tan – kết tủa trắng, không tan cả trong acid.'],axit:['none','Không tan trong HCl.']}},
 'barium-chloride':{st:'r',a:{nuoc:['dissolve','Tan. (Độc khi nuốt.)'],dot:['color:#9be26a','Ngọn lửa màu lục vàng (của bari).']}},
 'silver-nitrate':{st:'r',a:{axit:['color:#f4f4f4','Xuất hiện kết tủa trắng AgCl – cách nhận biết gốc chloride.','AgNO3 + HCl → AgCl + HNO3'],nuoc:['dissolve','Tan.']}},
 'silver-chloride':{st:'r',a:{nuoc:['sink','Không tan – kết tủa trắng.'],dun:['color:#666666','Để ngoài ánh sáng sẽ hóa xám đen dần.']}},
 'potassium-nitrate':{st:'r',a:{dun:['bubble','Nung nóng giải phóng oxygen.','2KNO3 → 2KNO2 + O2'],dot:['color:#a070ff','Ngọn lửa tím (của kali).'],nuoc:['dissolve','Tan nhiều.']}},
 'ammonium-chloride':{st:'r',a:{dun:['steam','Phân hủy thành NH₃ và HCl, gặp lạnh lại kết hợp thành NH₄Cl.','NH4Cl → NH3 + HCl'],quy:['color:#e8a0c0','Dung dịch làm quỳ hóa hồng nhạt.'],nuoc:['frost','Tan, thu nhiệt – cốc nước lạnh đi.']}},
 'ammonium-nitrate':{st:'r',a:{nuoc:['frost','Tan, thu nhiệt mạnh – dùng trong túi chườm lạnh.'],dun:['steam','Đun nhẹ bị phân hủy. Đun mạnh hoặc trong bình kín có thể gây nổ – vì vậy phân bón này phải bảo quản theo quy định an toàn.','NH4NO3 → N2O + 2H2O']}},
 urea:{st:'r',a:{nuoc:['frost','Tan nhiều, hơi thu nhiệt.'],quy:['color:#8a4fd1','Gần như không đổi màu.']}},
 'calcium-sulfate':{st:'r',a:{nuoc:['sink','Ít tan.']}},
 'calcium-phosphate':{st:'r',a:{nuoc:['sink','Không tan.']}},
 'iron-iii-chloride':{st:'r',a:{nuoc:['color:#d4a017','Tan, dung dịch vàng nâu.']}},
 'iron-ii-chloride':{st:'r',a:{nuoc:['color:#b8e0a8','Tan, dung dịch lục nhạt.']}},
 'calcium-chloride':{st:'r',a:{nuoc:['steam','Tan, tỏa nhiệt.'],dot:['color:#ff7a2f','Ngọn lửa đỏ cam (của calcium).']}},
 'potassium-permanganate':{st:'r',a:{dun:['bubble','Nhiệt phân giải phóng oxygen – cách điều chế O₂ trong phòng thí nghiệm.','2KMnO4 → K2MnO4 + MnO2 + O2'],nuoc:['color:#8b1fa8','Tan, dung dịch màu tím đậm.']}},
 ethanol:{st:'l',a:{dot:['fire','Cháy với ngọn lửa xanh nhạt, không khói.','C2H6O + 3O2 → 2CO2 + 3H2O'],dun:['steam','Sôi ở khoảng 78 °C.'],lanh:['frost','Đông đặc ở khoảng −114 °C – nhiệt kế rượu dùng được ở vùng lạnh.'],nuoc:['dissolve','Tan vô hạn trong nước.'],quy:['color:#8a4fd1','Không đổi màu.']}},
 methanol:{st:'l',a:{dot:['fire','Cháy với ngọn lửa xanh nhạt.','2CH4O + 3O2 → 2CO2 + 4H2O'],nuoc:['dissolve','Tan vô hạn. (Rất độc khi uống.)']}},
 'acetic-acid':{st:'l',a:{quy:['color:#e0303a','Quỳ hóa đỏ.'],dot:['fire','Cháy được.','C2H4O2 + 2O2 → 2CO2 + 2H2O'],nuoc:['dissolve','Tan vô hạn – giấm ăn.']}},
 glucose:{st:'r',a:{dun:['color:#6b3e14','Chảy ra, chuyển vàng nâu (caramel) rồi cháy đen thành than.'],dot:['fire','Bột đường cháy được.','C6H12O6 + 6O2 → 6CO2 + 6H2O'],nuoc:['dissolve','Tan nhiều.']}},
 sucrose:{st:'r',a:{dun:['color:#6b3e14','Chảy thành caramel nâu rồi cháy đen thành than.'],nuoc:['dissolve','Tan nhiều.'],dan:['none','Dung dịch đường không dẫn điện (không phải chất điện li).']}},
 benzene:{st:'l',a:{nuoc:['float','Không tan, nổi lên trên nước.'],dot:['fire','Cháy với ngọn lửa nhiều muội than (khói đen).','2C6H6 + 15O2 → 12CO2 + 6H2O']}},
 acetylene:{st:'k',a:{dot:['fire','Cháy với ngọn lửa rất nóng – dùng trong đèn xì hàn cắt kim loại.','2C2H2 + 5O2 → 4CO2 + 2H2O']}},
 chloroform:{st:'l',a:{nuoc:['sink','Không tan, nặng hơn nước nên chìm xuống.'],dot:['none','Khó cháy; khi bị đốt sinh khí độc.']}},
 tripalmitin:{st:'r',a:{nuoc:['float','Chất béo không tan, nổi trên nước.']}},
 'oleic-acid':{st:'l',a:{nuoc:['float','Không tan, nổi trên nước (như dầu ăn).']}},
 octane:{st:'l',a:{nuoc:['float','Không tan, nổi trên nước.']}},
 starch:{st:'r',a:{nuoc:['dissolve','Không tan trong nước lạnh; nước nóng tạo hồ tinh bột. (Iodine làm hồ tinh bột hóa xanh tím.)']}},
 polyethylene:{st:'r',a:{dot:['fire','Chảy thành giọt rồi cháy.'],nuoc:['float','Không tan, nổi.']}},
 'polyvinyl-chloride':{st:'r',a:{dot:['fire','Khó cháy, khi cháy sinh khói độc chứa HCl – không đốt nhựa PVC.']}},
 polystyrene:{st:'r',a:{dot:['fire','Cháy với nhiều khói đen.'],nuoc:['float','Xốp nổi trên nước.']}},
 teflon:{st:'r',a:{dot:['none','Rất khó cháy, chịu nhiệt tốt – lớp chống dính.']}},
 'natural-rubber':{st:'r',a:{nem:['float','Đàn hồi – nảy lên!']}}
};
/* hỗn hợp */
const DM={
 'mix:khong-khi':{dot:['glow','Không tự cháy nhưng duy trì sự cháy nhờ khoảng 21 % oxygen.'],lanh:['frost','Hóa lỏng khi làm lạnh xuống dưới khoảng −190 °C; chưng cất không khí lỏng để tách N₂, O₂.'],nem:['float','Bay đi – không khí ở khắp nơi.'],dan:['spark','Bình thường không dẫn điện; điện thế rất cao làm không khí phóng điện (tia sét).'],quy:['color:#8a4fd1','Không đổi màu.']},
 'mix:nuoc-muoi':{dun:['steam','Nước bay hơi, để lại muối – cách làm muối từ nước biển.'],dien:['bubble','Điện phân có màng ngăn: sinh H₂, Cl₂ và NaOH – sản xuất xút.','2NaCl + 2H2O → 2NaOH + H2 + Cl2'],dan:['spark','Dẫn điện tốt.'],quy:['color:#8a4fd1','Không đổi màu.'],lanh:['frost','Đông đặc ở dưới 0 °C – rắc muối làm tan băng.'],dot:['color:#ffcc00','Không cháy; vài giọt rơi vào lửa cho màu vàng.']},
 'mix:giam':{quy:['color:#e0303a','Quỳ hóa đỏ.'],dan:['spark','Dẫn điện yếu.'],dot:['none','Không cháy (phần lớn là nước).']},
 'mix:xang':{dot:['fire','Cháy rất mạnh (đại diện bằng octane).','2C8H18 + 25O2 → 16CO2 + 18H2O'],nuoc:['float','Không tan, nổi – vì vậy không dập đám cháy xăng bằng nước.'],nem:['splash','Văng ra và bay hơi rất nhanh – hơi xăng rất dễ bắt lửa.'],dun:['steam','Bay hơi nhanh.']},
 'mix:gas':{dot:['fire','Cháy với ngọn lửa xanh (bếp gas).','C3H8 + 5O2 → 3CO2 + 4H2O'],nem:['sink','Nặng hơn không khí nên tụ ở sát sàn khi rò rỉ – rất nguy hiểm, cần mở cửa thoáng, không bật lửa.'],lanh:['frost','Nén hoặc làm lạnh thì hóa lỏng – gas trong bình ở thể lỏng.']},
 'mix:nuoc-voi-trong':{co2:['color:#f4f4f4','Nước vôi trong bị vẩn đục trắng – nhận biết CO₂ (thử thổi hơi thở vào).','CO2 + Ca(OH)2 → CaCO3 + H2O'],quy:['color:#2f6fd8','Quỳ hóa xanh.'],axit:['dissolve','Phản ứng trung hòa.','Ca(OH)2 + 2HCl → CaCl2 + 2H2O'],dan:['spark','Dẫn điện.']}};
const MIXST={'mix:khong-khi':'k','mix:nuoc-muoi':'l','mix:giam':'l','mix:xang':'l','mix:gas':'k','mix:nuoc-voi-trong':'l'};

/* ---------- dự đoán theo loại chất (cho chất không có dữ liệu soạn sẵn) ---------- */
const FLAME={Na:['#ffcc00','vàng'],K:['#a070ff','tím'],Li:['#e0303a','đỏ thẫm'],Ca:['#ff7a2f','đỏ cam'],Cu:['#2fd17a','xanh lục'],Ba:['#9be26a','lục vàng'],Sr:['#ff2a2a','đỏ']};
const cls=r=>(r.classification||[]);
function kind(r){const c=cls(r),a=r._a||{};const ks=Object.keys(a);
 return{metal:c.includes('metal'),ion:r.entity_type==='ionic_compound'||c.includes('salt'),acid:c.includes('acid')||c.includes('carboxylic_acid'),base:c.includes('base')||c.includes('alkali'),
  org:!!a.C&&!!a.H&&!c.includes('inorganic'),chno:ks.length&&ks.every(k=>'C H O N S'.split(' ').includes(k))&&!!a.C,hal:ks.some(k=>['Cl','Br','F','I'].includes(k))}}
function stateOf(r){if(r.id in MIXST)return MIXST[r.id];const d=D[r.id.replace(/^local:/,'')];if(d)return d.st;const k=kind(r);if(k.metal&&!/mercury/.test(r.id))return'r';if(k.ion)return'r';if(r.entity_type==='polymer')return'r';return'?'}
function predict(r,act){const k=kind(r),a=r._a||{},f=H.hill(a);const M=r.properties&&r.properties.molecular_weight||mass(a)||0;const st=stateOf(r);
 const P=(fx,t,eq)=>[fx,t,eq,true];
 switch(act){
 case'dot':{if(k.chno&&!(f==='CO2'||f==='CO')){const prods=[a.C&&'CO2',a.H&&'H2O',a.N&&'N2',a.S&&'SO2'].filter(Boolean);const b=H.balance([f,'O2'],prods);return P('fire',`Chất hữu cơ chứa ${Object.keys(a).join(', ')} thường cháy được, cháy hoàn toàn tạo ${prods.map(x=>x.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d])).join(', ')}.`,b?H.eqH(b).replace(/<[^>]+>/g,''):null)}
  if(k.org&&k.hal)return P('none','Hợp chất hữu cơ chứa halogen thường khó cháy, khi cháy sinh khí độc.');
  const fl=Object.keys(FLAME).find(e=>a[e]);if(k.ion&&fl)return P('color:'+FLAME[fl][0],`Không cháy, nhưng rắc vào lửa cho ngọn lửa màu ${FLAME[fl][1]} (màu đặc trưng của ${fl}).`);
  return P('none','Không thấy cháy.')}
 case'dun':return st==='l'?P('steam','Nóng lên rồi sôi, bay hơi.'):st==='k'?P('none','Khí nóng lên, nở ra.'):P('none','Nóng lên; chưa có dữ liệu về sự phân hủy của chất này.');
 case'lanh':return st==='k'?P('frost','Ở nhiệt độ đủ thấp sẽ hóa lỏng.'):st==='l'?P('frost','Ở nhiệt độ đủ thấp sẽ đông đặc.'):P('none','Lạnh đi, gần như không thay đổi gì nhìn thấy được.');
 case'nuoc':if(k.metal)return P('sink','Kim loại thường chìm; chưa có dữ liệu phản ứng với nước.');if(k.acid||k.base)return P('dissolve','Thường tan và phân li trong nước.');if(k.org&&!(a.O||a.N))return P('float','Hydrocarbon không tan, thường nổi trên nước.');if(k.org)return P('dissolve','Có nhóm chứa O hoặc N nên có thể tan một phần.');return P('none','Chưa có dữ liệu độ tan.');
 case'nem':if(st==='k'){const l=M&&M<29;return P(l?'float':'sink',`Khí ${l?'nhẹ':'nặng'} hơn không khí (M ≈ ${Math.round(M)} so với 29) nên ${l?'bay lên':'chìm xuống thấp'}.`)}
  if(st==='l')return P('splash','Văng tung tóe.');if(k.metal)return P('shatter','Kim loại dẻo – bị móp, không vỡ.');if(k.ion)return P('shatter','Tinh thể ion giòn – vỡ vụn.');return P('shatter','Va đập mạnh – vỡ hoặc biến dạng.');
 case'quy':if(k.acid)return P('color:#e0303a','Quỳ tím hóa đỏ (acid).');if(k.base)return P('color:#2f6fd8','Quỳ tím hóa xanh (nếu base tan).');if(/amine/.test(cls(r).join(' ')))return P('color:#5c86e0','Amine tan có thể làm quỳ hóa xanh nhạt.');return P('color:#8a4fd1','Thường không làm đổi màu quỳ tím.');
 case'axit':if(k.base)return P('dissolve','Base + acid → muối + nước (phản ứng trung hòa).');if(/carbonate/.test(cls(r).join(' ')))return P('bubble','Muối carbonate + acid → sủi bọt CO₂.');return P('none','Không thấy hiện tượng rõ rệt.');
 case'co2':if(k.base)return P('dissolve','Base tan hấp thụ CO₂.');return P('none','Không có hiện tượng.');
 case'dien':if(k.ion||k.acid||k.base)return P('spark','Là chất điện li: dung dịch hoặc nóng chảy điện phân được.');return P('none','Không phải chất điện li – không điện phân được.');
 case'dan':if(k.metal)return P('spark','Kim loại – dẫn điện.');if(k.ion)return P('none','Rắn thì không dẫn điện; tan trong nước hoặc nóng chảy thì dẫn được.');if(k.acid||k.base)return P('spark','Dung dịch dẫn điện.');return P('none','Không dẫn điện.');
 case'cham':return P('none','Không bị nam châm hút.')}}
const EXPL={dot:'💥 Phát nổ (mô phỏng).',dun:'💥 Bị nhiệt làm phát nổ (mô phỏng).',nem:'💥 Va đập làm phát nổ (mô phỏng).',dien:'💥 Phát nổ (mô phỏng).'};
function result(r,act){
 const hk=hazard(r);if(hk==='cw')return['none','Chất này bị chặn trong trò chơi.',null,false];
 if(hk==='expl'){if(EXPL[act])return['boom',EXPL[act]+' Chất nổ phân hủy cực nhanh, tạo nhiều khí nóng và sóng xung kích. Ngoài đời chúng rất nhạy với nhiệt, va đập, ma sát; chỉ người có chuyên môn được phép tiếp xúc.',null,false];return['none','Không có hiện tượng đáng kể – nhưng ngoài đời vẫn cực kì nguy hiểm.',null,false]}
 const m=DM[r.id];if(m){if(m[act])return[...m[act],false];return['none',`Với ${MIX[r.id].name.toLowerCase()}, thí nghiệm này không có hiện tượng gì đáng kể.`,null,false]}
 const d=D[r.id.replace(/^local:/,'')];if(d&&d.a[act])return[...d.a[act],false];
 if(act==='cham')return['none','Không bị nam châm hút.',null,false];
 return predict(r,act)}

/* ---------- kiểm tra cân bằng mọi phương trình soạn sẵn ---------- */
function checkEq(eq){const [L,R]=eq.split('→');if(!R)return false;const side=s=>{const t={};for(let p of s.split(' + ')){p=p.trim();const m=p.match(/^(\d+)\s*(.*)$/);const n=m?+m[1]:1;const a=parseF(m?m[2]:p);if(!a)return null;for(const k in a)t[k]=(t[k]||0)+a[k]*n}return t};
 const a=side(L),b=side(R);if(!a||!b)return false;const ks=new Set([...Object.keys(a),...Object.keys(b)]);return[...ks].every(k=>a[k]===b[k])}
const ALLEQ=[...Object.values(D).flatMap(d=>Object.values(d.a)),...Object.values(DM).flatMap(m=>Object.values(m))].map(x=>x[2]).filter(Boolean);
window.SANTN={check:()=>ALLEQ.filter(e=>!checkEq(e)),count:ALLEQ.length,result:(id,act)=>{const r=byId.get(id)||(MIX[id]&&mixRec(id));return r&&result(r,act)}};
// không hiển thị phương trình nào không cân bằng
const eqOk=e=>e&&checkEq(e);

/* ---------- giao diện ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.sn{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:16px;margin-top:14px}@media(max-width:820px){.sn{grid-template-columns:1fr}}
.sn section{border:1px solid var(--line);border-radius:16px;padding:14px}.sn h3{margin:0 0 8px;font-size:16px}
.snkw{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.snkw button{font:inherit;font-size:13.5px;padding:5px 10px;border-radius:99px;border:1px solid var(--line);background:var(--soft);color:inherit;cursor:pointer}.snkw button:hover{border-color:var(--acc)}
.snkw button.hz{border-color:#c0392b88}
.snres{display:flex;flex-wrap:wrap;gap:6px;max-height:340px;overflow:auto}
.stage{position:relative;height:250px;border-radius:16px;overflow:hidden;background:linear-gradient(180deg,light-dark(#eaf3ff,#122033) 0%,light-dark(#f7fbff,#0f1a14) 70%,light-dark(#d9c9a8,#3a2f22) 70%);border:1px solid var(--line)}
.stage .tbl{position:absolute;left:0;right:0;bottom:0;height:30%;}
.sobj{position:absolute;left:50%;bottom:30%;transform:translateX(-50%);display:grid;place-items:center;font-weight:800;font-size:18px;color:#fff;text-shadow:0 1px 2px #0008;transition:all .6s;min-width:86px;min-height:70px;padding:6px 10px}
.sobj.st-r{border-radius:14px;box-shadow:inset -6px -8px 12px #0004,0 6px 10px #0003}
.sobj.st-l{border-radius:50% 50% 46% 46%/60% 60% 40% 40%;box-shadow:inset -6px -8px 14px #0003}
.sobj.st-k{border-radius:40px;filter:blur(.3px);opacity:.85;box-shadow:0 0 30px 12px currentColor}
.sobj.st-q{border-radius:20px;border:2px dashed #fff8}
.sobj small{display:block;font-size:11px;font-weight:600;opacity:.9}
.fx{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.fx i{position:absolute;font-style:normal;font-size:28px;left:50%;bottom:32%;animation:fxu 1.4s ease-out forwards}
@keyframes fxu{from{transform:translate(-50%,0) scale(.6);opacity:1}to{transform:translate(calc(-50% + var(--dx,0px)),-120px) scale(1.3);opacity:0}}
@keyframes fxd{from{transform:translate(-50%,0);opacity:1}to{transform:translate(calc(-50% + var(--dx,0px)),60px);opacity:0}}
.fx .boomc{position:absolute;left:50%;bottom:25%;width:40px;height:40px;margin-left:-20px;border-radius:50%;background:radial-gradient(#fff,#ffd23f 40%,#ff6a00 70%,#0000 72%);animation:boom .9s ease-out forwards}
@keyframes boom{to{transform:scale(9);opacity:0}}
.stage.shake{animation:shk .5s}@keyframes shk{20%{transform:translate(-6px,2px)}40%{transform:translate(6px,-2px)}60%{transform:translate(-4px,1px)}80%{transform:translate(3px,0)}}
.sobj.gone{opacity:0;transform:translate(-50%,-160px) scale(.4)}.sobj.sunk{transform:translate(-50%,40px) scale(.8)}.sobj.thrown{animation:thr .9s ease-in-out}
@keyframes thr{0%{transform:translateX(-50%)}40%{transform:translate(120px,-110px) rotate(200deg)}100%{transform:translateX(-50%) rotate(360deg)}}
.sobj.glow{box-shadow:0 0 40px 18px var(--gc,#ffd23f)}
.water{position:absolute;left:0;right:0;bottom:0;height:0;background:#3aa0ff55;transition:height .5s}.stage.wet .water{height:52%}
.snacts{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:6px;margin:12px 0}
.snacts button{font:inherit;font-size:14px;padding:8px 6px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:inherit;cursor:pointer;display:flex;gap:6px;align-items:center;justify-content:center}
.snacts button:hover{border-color:var(--acc)}.snacts button:disabled{opacity:.4;cursor:default}
.snout{border-radius:14px;padding:12px 14px;border:1px solid var(--line);min-height:48px}.snout .eqbal{font-size:17px}
.snpred{font-size:12px;padding:1px 8px;border-radius:99px;background:#e8b74033;color:var(--accInk);margin-left:6px}
.snlog{margin:10px 0 0;padding-left:20px;font-size:14px;color:var(--mut);max-height:200px;overflow:auto}
.snmode{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 0}
.sbtools{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}
.sbx{position:relative;height:440px;border-radius:16px;overflow:hidden;border:1px solid var(--line);background:linear-gradient(180deg,light-dark(#eaf3ff,#122033),light-dark(#f7fbff,#0f1a14));touch-action:none;user-select:none}
@media(max-width:600px){.sbx{height:380px}}
.sbx .pool{position:absolute;right:0;bottom:0;width:38%;height:26%;background:linear-gradient(#5ab4ff88,#1f6fd8aa);border-top:2px solid #5ab4ff}
.sbx .pool span{position:absolute;right:8px;top:4px;font-size:12px;color:#fff;opacity:.85}
.sbx .sbempty{position:absolute;left:0;right:0;top:40%;text-align:center}
.bd{position:absolute;left:0;top:0;border-radius:50%;display:grid;place-items:center;color:#fff;font:800 13px/1.1 system-ui;text-shadow:0 1px 2px #000a;box-shadow:inset -4px -6px 10px #0005;cursor:grab;will-change:transform;text-align:center}
.bd small{display:block;font:600 9px system-ui;opacity:.9;max-width:64px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.bd.k{opacity:.8;box-shadow:0 0 18px 6px currentColor}.bd.l{border-radius:50% 50% 46% 46%/58% 58% 42% 42%}.bd.hot{outline:3px solid #ff6a00;outline-offset:2px}
.bd.cold{outline:3px solid #8fd3ff;outline-offset:2px}
.sbfx{position:absolute;pointer-events:none;font-size:24px;animation:fxu 1.2s ease-out forwards;transform:translate(-50%,0)}
.sbboom{position:absolute;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:radial-gradient(#fff,#ffd23f 40%,#ff6a00 70%,#0000 72%);animation:boom .9s ease-out forwards;pointer-events:none}
.mch .src{font-size:10px;padding:0 6px;border-radius:99px;background:var(--tint);color:var(--mut)}
.sbfx-only{display:none}
.sn.full{position:fixed;inset:0;z-index:1000;margin:0;background:var(--bg);padding:10px;gap:10px;grid-template-columns:minmax(220px,300px) minmax(0,1fr);overflow:hidden}
.sn.full>section{overflow:auto;padding:10px;min-height:0}.sn.full .sbx-wrap{display:flex;flex-direction:column;overflow:hidden}.sn.full .sbx{flex:1;height:auto;min-height:200px}.sn.full #sbout{max-height:20vh;overflow:auto;flex:none}.sn.full .sbx-wrap h3,.sn.full .sbtools,.sn.full .kbtns{flex:none}.sn.full .sbfx-only{display:inline-flex}.sn.full #sbfull{display:none}
.sn.full .snres{max-height:none}
@media(max-width:820px){.sn.full{grid-template-columns:1fr;grid-template-rows:minmax(0,24vh) minmax(0,1fr);padding:6px;gap:6px}.sn.full .snkw,.sn.full .sbtools{flex-wrap:nowrap;overflow-x:auto;margin:4px 0}.sn.full .snkw button,.sn.full .sbtools button{flex:none}.sn.full .sbx-wrap h3 .note{display:none}.sn.full #sbout{max-height:14vh;font-size:14px;padding:8px 10px}.sn.full .sbx{min-height:160px}}
body.sbnoscroll{overflow:hidden}
.sninfo{padding:10px 12px;border-radius:12px;background:#c0392b14;border:1px solid #c0392b44;font-size:14px;margin:8px 0}
</style>`);
const KW=['nước','không khí','muối ăn','nước muối','đường','giấm','cồn','xăng','gas','đá vôi','vôi sống','nước vôi trong','baking soda','thuốc tím','kim loại','axit','bazơ','khí độc','khí hiếm','nhựa','thuốc nổ'];
$('#tc-panels').insertAdjacentHTML('beforeend',`<div class="s" id="khtn-san" data-cat="KHTN · Trò chơi">
<div class="dh"><div class="eyebrow">Trò chơi · thí nghiệm tự do</div><h1>Sân thử nghiệm</h1>
<p class="note" style="margin-top:6px">Chọn một chất – từ kho đã khám phá hoặc gõ từ khóa đời thường – rồi thử đủ trò: đốt, đun, ném, thả vào nước, nhỏ quỳ tím… Hiện tượng của chất quen thuộc theo SGK; chất lạ chỉ có <b>dự đoán theo loại chất</b> và được ghi rõ. Mọi phương trình đều được kiểm tra cân bằng tự động. <b>Chỉ là mô phỏng – đừng làm thử ở nhà.</b></p></div>
<div class="snmode" role="group" aria-label="Chế độ"><button type="button" class="chip on" data-mode="one">🔬 Thí nghiệm từng chất</button><button type="button" class="chip" data-mode="sbx">🧪 Sandbox – thả nhiều chất</button></div>
<div class="sn"><section><h3>Chọn chất <span class="note" id="snhint"></span></h3>
<div class="balin"><input id="snq" type="search" placeholder="Gõ: nước, không khí, xăng, sắt, H2SO4…" autocomplete="off" aria-label="Tìm chất để thử nghiệm"></div>
<div class="snkw">${KW.map(k=>`<button type="button" data-kw="${k}"${k==='thuốc nổ'?' class="hz"':''}>${k}</button>`).join('')}</div>
<div id="sninfo"></div><div class="snres" id="snres"></div>
<h3 style="margin-top:14px">Chất của tôi</h3><div class="snres" id="snmine"></div></section>
<section class="sbx-wrap" hidden><h3 style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap"><span>Sandbox <span class="note">– kéo thả, ném, cho các chất va vào nhau</span></span><button class="btn sm ghost sbfx-only" type="button" data-sbexit>✕ Thoát toàn màn hình (Esc)</button></h3>
<div class="sbtools" role="group" aria-label="Công cụ sandbox">${SBT.map(([k,e,t],i)=>`<button type="button" class="chip${i?'':' on'}" data-sbt="${k}">${e} ${t}</button>`).join('')}</div>
<div class="sbx" id="sbx"><div class="pool"><span>nước</span></div><p class="sbempty note">Bấm một chất bên trái để thả vào đây.</p></div>
<div class="snout" id="sbout" aria-live="polite"><span class="note">Mẹo: dùng ✋ kéo rồi vung tay để ném; thả chất vào bể nước; cho hai chất chạm nhau để xem có phản ứng không; dùng 🔥 bấm vào chất để đun nóng rồi cho chạm chất khác.</span></div>
<div class="kbtns" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn sm" type="button" id="sbfull">⛶ Toàn màn hình</button><button class="btn sm ghost" type="button" id="sbclr">Dọn sạch</button></div></section>
<section class="one-wrap"><h3 id="snname">Sân thí nghiệm</h3>
<div class="stage" id="snstage"><div class="water"></div><div class="sobj st-q" id="snobj" style="background:#8a8f98">?<small>chọn chất</small></div><div class="fx" id="snfx"></div></div>
<div class="snacts">${ACT.map(([k,e,t])=>`<button type="button" data-sa="${k}" disabled>${e} ${t}</button>`).join('')}</div>
<div class="snout" id="snout" aria-live="polite"><span class="note">Chọn một chất bên trái để bắt đầu.</span></div>
<h3 style="margin-top:14px">Nhật kí thí nghiệm</h3><ol class="snlog" id="snlog"></ol></section></div></div>`);

let cur=null,log=[];
function mixRec(id){const m=MIX[id];return{id,name:m.name,name_vi:m.name,formula:null,formula_display:m.f,entity_type:'mixture',classification:['mixture'],identifiers:{},properties:{},educational:{description:m.d},_a:null,_src:'local',_mix:m}}
const chip=(r,src)=>`<button type="button" class="mch${hazard(r)?' hz':''}" data-sp="${esc(r.id)}">${r._a?atomsBalls(r._a):'🌫️'}<b>${r._mix?esc(r._mix.f):fDisp(r)}</b><small>${esc(r.name_vi||r.name)}</small>${src?`<span class="src">${src}</span>`:''}</button>`;
const usable=r=>r&&!blocked(r);
function search(q){q=q.trim();$('#sninfo').innerHTML='';if(!q){$('#snres').innerHTML='';return}
 const al=H.aliasIds(q);
 if(al&&al[0]==='@expl')return showExpl();
 let L=[];if(al)L=al.map(id=>MIX[id]?mixRec(id):byId.get(id)).filter(Boolean);
 for(const id in MIX)if(fold(MIX[id].name).includes(fold(q))&&!L.some(x=>x.id===id))L.push(mixRec(id));
 L=[...L,...H.rank(q).filter(r=>!L.some(x=>x.id===r.id))].filter(usable).slice(0,30);
 $('#snres').innerHTML=L.length?L.map(chip).join(''):'<p class="note">Không thấy trong dữ liệu nội bộ. Tra thêm trong <a href="#kho-hoa-chat">Kho hóa chất</a> (cần mạng) rồi lưu vào kho để dùng ở đây.</p>'}
async function showExpl(){const lab=H.isLab();const all=[...(await H.savedList()),...(await H.IDB.all('records')).map(x=>H.clean(x,'cache')).filter(Boolean)].filter(r=>hazard(r)==='expl');
 const seen=new Set(),L=all.filter(r=>!seen.has(r.id)&&seen.add(r.id));
 $('#sninfo').innerHTML=`<div class="sninfo"><b>Thuốc nổ</b> là chất hoặc hỗn hợp có thể phân hủy cực nhanh, giải phóng rất nhiều khí nóng và năng lượng trong chớp mắt. Chúng chỉ được sản xuất, vận chuyển và sử dụng bởi đơn vị được cấp phép (khai thác mỏ, xây dựng, quân sự). Trang chỉ cho <b>xem hiệu ứng nổ mô phỏng</b>, không có cách điều chế hay sử dụng.${lab?'':'<br>➜ Bật <b>Chế độ thử nghiệm</b> trong Kho hóa chất hoặc Ghép phân tử để dùng chất nổ ở đây.'}${lab&&!L.length?'<br>➜ Chưa có chất nổ nào trong kho. Tra ví dụ “TNT” trong <a href="#kho-hoa-chat">Kho hóa chất</a> (cần mạng) và bấm Lưu vào kho.':''}</div>`;
 $('#snres').innerHTML=lab?L.map(chip).join(''):''}
async function drawMine(){const L=await mineList();$('#snmine').innerHTML=L.length?L.map(r=>chip(r,r._from)).join(''):'<p class="note">Chưa có – khám phá chất ở <a href="#khtn-craft">Ghép phân tử</a> hoặc lưu từ <a href="#kho-hoa-chat">Kho hóa chất</a>.</p>'}
function colorOf(r){if(r._mix)return'#7aa7d9';const a=r._a||{};const ks=Object.keys(a).filter(k=>k!=='H');const k=ks.sort((x,y)=>a[y]-a[x])[0]||'H';return MAU[k]||'#8a8f98'}
async function getRec(id){if(MIX[id])return mixRec(id);if(byId.has(id))return byId.get(id);if(FREC.has(id))return FREC.get(id);return await H.findById(id).catch(()=>null)}
async function pick(id){let r=await getRec(id);if(!usable(r))return;cur=r;
 const st=stateOf(r),o=$('#snobj');o.className='sobj st-'+(st==='?'?'q':st);o.style.background=colorOf(r);o.style.color=colorOf(r);o.innerHTML=`<span style="color:#fff">${r._mix?esc(r._mix.f):fDisp(r)}<small>${{r:'rắn',l:'lỏng',k:'khí','?':'chưa rõ thể'}[st]}</small></span>`;
 $('#snname').innerHTML=esc(r.name_vi||r.name)+(hazard(r)?' <span class="snpred" style="background:#c0392b26;color:light-dark(#9b2c1f,#ffb1a6)">⚠ chất nổ</span>':'');$('#snstage').classList.remove('wet');
 $$('[data-sa]').forEach(b=>b.disabled=false);
 $('#snout').innerHTML=`${r.educational&&r.educational.description?esc(r.educational.description):''}${r._mix?`<br><span class="note">Thành phần: ${r._mix.parts.map(([pid,v])=>{const p=byId.get(pid);return p?`${fDisp(p)} ${esc(v)}`:''}).join(', ')}</span>`:''}<br><span class="note">Chọn một thí nghiệm bên trên.</span>`;
 $('#snstage').scrollIntoView({block:'nearest',behavior:'smooth'})}
const EMO={fire:['🔥','🔥','🔥','✨'],steam:['💨','☁️','💨'],bubble:['🫧','🫧','○','🫧'],frost:['❄️','❄️','✳️'],spark:['⚡','✨','⚡'],splash:['💦','💧','💦'],shatter:['✦','◆','✦','▪'],dissolve:['✨','·','✨'],glow:['✨','🌟'],magnet:['🧲'],melt:['💧','🟡'],none:[],float:['⬆️'],sink:['⬇️'],boom:['💥','🔥','💨','💥']};
function play(fx,act){const fxl=$('#snfx'),o=$('#snobj'),st=$('#snstage');fxl.innerHTML='';o.classList.remove('gone','sunk','thrown','glow');st.classList.remove('shake');void o.offsetWidth;
 if(act==='nuoc'||act==='co2')st.classList.add('wet');
 let col=null;if(fx.startsWith('color:')){col=fx.slice(6);fx='glow'}
 const em=EMO[fx]||[];for(let i=0;i<10&&em.length;i++){const e=document.createElement('i');e.textContent=em[i%em.length];e.style.setProperty('--dx',(Math.random()*160-80)+'px');e.style.animationDelay=(i*.08)+'s';if(fx==='sink')e.style.animationName='fxd';fxl.appendChild(e)}
 if(fx==='boom'){const b=document.createElement('div');b.className='boomc';fxl.appendChild(b);st.classList.add('shake');o.classList.add('gone');setTimeout(()=>o.classList.remove('gone'),1600)}
 if(fx==='float')o.classList.add('gone'),setTimeout(()=>o.classList.remove('gone'),1500);
 if(fx==='sink')o.classList.add('sunk');
 if(act==='nem'&&fx!=='float'&&fx!=='sink'&&fx!=='boom')o.classList.add('thrown');
 if(fx==='glow'||col){o.style.setProperty('--gc',col||'#ffd23f');o.classList.add('glow')}
 if(fx==='magnet'){o.animate([{transform:'translateX(-50%)'},{transform:'translateX(30%)'},{transform:'translateX(-50%)'}],{duration:900})}}
function doAct(act){if(!cur)return;const [fx,txt,eq,pred]=result(cur,act);play(fx,act);const A=ACT.find(x=>x[0]===act);const okEq=eqOk(eq);
 $('#snout').innerHTML=`<b>${A[1]} ${A[2]}:</b> ${esc(txt)}${pred?'<span class="snpred">dự đoán theo loại chất</span>':''}${okEq?`<div class="eqbal">${H.eqH({R:eq.split('→')[0].trim().split(' + ').map(s=>s.replace(/^\d+\s*/,'')),P:eq.split('→')[1].trim().split(' + ').map(s=>s.replace(/^\d+\s*/,'')),co:eq.split(/→| \+ /).map(s=>{const m=s.trim().match(/^(\d+)/);return m?+m[1]:1})})}</div>`:''}`;
 log.unshift(`${A[1]} ${cur._mix?cur._mix.f:(cur.formula_display||cur.formula||cur.name)}: ${txt.slice(0,90)}${txt.length>90?'…':''}`);log=log.slice(0,15);$('#snlog').innerHTML=log.map(x=>`<li>${esc(x)}</li>`).join('')}
let tq=0;
$('#snq').addEventListener('input',()=>{clearTimeout(tq);tq=setTimeout(()=>search($('#snq').value),160)});
$('#khtn-san').addEventListener('click',e=>{const k=e.target.closest('[data-kw]');if(k){$('#snq').value=k.dataset.kw;search(k.dataset.kw);return}
 const md=e.target.closest('[data-mode]');if(md){MODE=md.dataset.mode;$$('#khtn-san [data-mode]').forEach(x=>x.classList.toggle('on',x===md));$('#khtn-san .sbx-wrap').hidden=MODE!=='sbx';if(MODE!=='sbx'&&$('#khtn-san .sn').classList.contains('full'))setFull(false);$('#khtn-san .one-wrap').hidden=MODE==='sbx';$('#snhint').textContent=MODE==='sbx'?'(bấm để thả vào sandbox)':'';if(MODE==='sbx')start();return}
 const p=e.target.closest('[data-sp]');if(p){if(MODE==='sbx')getRec(p.dataset.sp).then(r=>r&&spawn(r));else pick(p.dataset.sp);return}
 const a=e.target.closest('[data-sa]');if(a&&!a.disabled)doAct(a.dataset.sa)});
addEventListener('hashchange',()=>{if(location.hash==='#khtn-san')drawMine()});
document.addEventListener('change',e=>{if(e.target.classList&&e.target.classList.contains('labck')){drawMine();if($('#snq').value)search($('#snq').value)}});
/* ================= CHẤT CỦA TÔI: gộp kho + Phòng thí nghiệm ảo ================= */
let MODE='one';
const G=window.GAME_HOA;
const bySig=new Map();for(const r of LOCAL){if(r._sig&&!bySig.has(r._sig))bySig.set(r._sig,r)}
for(const id of ['local:hydrochloric-acid','local:glucose','local:ethanol']){const r=byId.get(id);if(r)bySig.set(r._sig,r)}
const FREC=new Map();
function recOfFormula(f,nm){const a=parseF(f);if(!a)return null;const sg=H.sig(a);const r=bySig.get(sg);if(r)return r;const id='f:'+H.hill(a);if(FREC.has(id))return FREC.get(id);
 const o={id,name:nm||H.hill(a),name_vi:nm||null,formula:H.hill(a),entity_type:'molecule',classification:[],identifiers:{},properties:{molecular_weight:mass(a)},educational:{},_a:a,_sig:sg,_src:'local'};FREC.set(id,o);return o}
const GK={},GSIG={};if(G)for(const k in G.chat){const a=parseF(G.chat[k][2]);if(!a)continue;GSIG[k]=H.sig(a);if(!G.nguyento.includes(k))GK[k]=recOfFormula(G.chat[k][2],G.chat[k][1])}
function keysOf(r){if(!G||!r||!r._sig)return[];const out=Object.keys(GSIG).filter(k=>GSIG[k]===r._sig&&!G.nguyento.includes(k));const ks=Object.keys(r._a||{});
 if(ks.length===1){out.push(ks[0]);if(ks[0]==='Na')out.push('Nacut')}return out}
async function mineList(){const L=(await H.savedList()).filter(usable).map(r=>Object.assign(r,{_from:r.discovered?'Ghép':'Kho'}));let f=[];try{f=(JSON.parse(localStorage.getItem('tlht-game')||'{}').found)||[]}catch(e){}
 for(const k of f){const r=GK[k]||(k==='Nacut'?byId.get('local:sodium'):null);if(r&&!L.some(x=>x.id===r.id))L.push(Object.assign(Object.create(r),{_from:'Phòng TN ảo'}))}
 return L}

/* ================= SANDBOX ================= */
const box=$('#sbx');const SB={b:[],raf:0,tool:'tay',drag:null,pairs:new Map()};let uid=0;
const now=()=>performance.now();
const dims=()=>({w:box.clientWidth,h:box.clientHeight});
const poolR=()=>{const {w,h}=dims();return{x:w*.62,y:h*.74}};
const sbmsg=(h)=>{const o=$('#sbout');o.innerHTML=h+(o.dataset.hist?`<ol class="snlog" style="margin-top:8px">${o.dataset.hist}</ol>`:'');};
const sblog=(t)=>{const o=$('#sbout');const L=(o.dataset.hist||'').split('</li>').filter(Boolean).slice(0,5);o.dataset.hist=`<li>${t}</li>`+L.map(x=>x+'</li>').join('')};
const nm=r=>r._mix?r._mix.f:(r.formula_display||(r.formula||'').replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d])||r.name);
function spawn(rec,x,y,vx=0,vy=0){if(!usable(rec))return null;if(SB.b.length>=24)kill(SB.b[0]);const st=stateOf(rec);const n=rec._a?Object.values(rec._a).reduce((a,b)=>a+b,0):4;const r=Math.round(Math.max(22,Math.min(38,17+Math.sqrt(n)*4.5)));
 const el=document.createElement('div');el.className='bd '+(st==='?'?'r':st);const c=colorOf(rec);el.style.cssText=`width:${2*r}px;height:${2*r}px;background:${c};color:${c}`;
 el.innerHTML=`<span style="color:#fff">${rec._mix?esc(rec._mix.f):fDisp(rec)}<small>${esc(rec.name_vi||rec.name)}</small></span>`;const {w}=dims();
 const b={id:++uid,rec,st,r,el,x:x??(w*.15+Math.random()*w*.4),y:y??r+4,vx:vx||(Math.random()-.5)*80,vy,hot:0,cold:0,lit:0,wet:false,thrown:false,floaty:st==='k'};
 el.dataset.b=b.id;box.appendChild(el);SB.b.push(b);box.querySelector('.sbempty')?.remove();start();return b}
let tDisc=0;async function disc(r){if(!r||!byId.has(r.id)||blocked(r))return;if(await H.IDB.get('saved',r.id))return;await H.save(r,{discovered:true,recipe:'Sandbox'});clearTimeout(tDisc);tDisc=setTimeout(drawMine,300)}
const spawnP=(r,...a)=>{disc(r);return spawn(r,...a)};
function kill(b){b.el.remove();SB.b=SB.b.filter(x=>x!==b)}
const isLight=b=>{const M=(b.rec.properties&&b.rec.properties.molecular_weight)||mass(b.rec._a||{})||29;return M<29};
function burst(x,y,fx){let col=null;if(fx&&fx.startsWith('color:')){col=fx.slice(6);fx='glow'}
 if(fx==='boom'){const e=document.createElement('div');e.className='sbboom';e.style.left=x+'px';e.style.top=y+'px';box.appendChild(e);setTimeout(()=>e.remove(),1000);box.animate([{transform:'translate(0,0)'},{transform:'translate(-6px,3px)'},{transform:'translate(5px,-2px)'},{transform:'translate(0,0)'}],{duration:400})}
 const em=EMO[fx]||(col?['✨']:[]);for(let i=0;i<7&&em.length;i++){const e=document.createElement('i');e.className='sbfx';e.textContent=em[i%em.length];e.style.left=x+'px';e.style.top=(y-10)+'px';e.style.setProperty('--dx',(Math.random()*120-60)+'px');e.style.animationDelay=(i*.06)+'s';if(col)e.style.color=col;box.appendChild(e);setTimeout(()=>e.remove(),1600)}}
function speciesOf(side){return side.split(' + ').map(x=>x.trim().replace(/^\d+\s*/,''))}
function transform(eq,bodies,x,y){const [L,R]=eq.split('→');const ls=new Set(speciesOf(L).map(f=>{const a=parseF(f);return a&&H.sig(a)}));
 bodies.filter(b=>ls.has(b.rec._sig)).forEach(kill);
 speciesOf(R).forEach((f,i)=>{const r=recOfFormula(f);if(r)spawnP(r,x+(i-0.5)*40,y-10,(Math.random()-.5)*160,-160)})}
function showRes(b,a,res,extra=''){const A=[...ACT,...SBT].find(z=>z[0]===a)||['','',''];const [fx,txt,eq,pred]=res;
 sbmsg(`<b>${A[1]} ${esc(nm(b.rec))} – ${A[2]}:</b> ${esc(txt)}${pred?'<span class="snpred">dự đoán</span>':''}${eqOk(eq)?`<div class="eqbal">${esc(eq).replace(/([A-Za-z)])(\d+)/g,'$1<sub>$2</sub>')}</div>`:''}${extra}`);sblog(`${A[1]} ${esc(nm(b.rec))}: ${esc(txt.slice(0,70))}${txt.length>70?'…':''}`)}
function act(b,a){let res;
 if(a==='as'){b.lit=now();res=b.rec.id==='local:silver-chloride'?['color:#666666','Dưới ánh sáng, AgCl hóa xám đen dần.',null,false]:['glow','Đã chiếu sáng chất này. Ánh sáng cần cho một số phản ứng: H₂ + Cl₂ (nổ), CO₂ + H₂O (quang hợp) – hãy cho chúng chạm nhau.',null,false]}
 else res=result(b.rec,a);
 const [fx,,eq]=res;burst(b.x,b.y,fx);showRes(b,a,res);
 if(a==='dot'||a==='dun'){b.hot=now();b.cold=0}if(a==='lanh'){b.cold=now();b.hot=0}
 if(fx==='boom'){explode(b);return}
 if(eqOk(eq)&&['dot','dun','dien'].includes(a)){const [L]=eq.split('→');if(speciesOf(L).some(f=>{const x=parseF(f);return x&&H.sig(x)===b.rec._sig}))transform(eq,[b],b.x,b.y)}
 if(fx==='float'&&b.st==='k')b.vy=-300}
function explode(b){burst(b.x,b.y,'boom');for(const o of SB.b){if(o===b)continue;const dx=o.x-b.x,dy=o.y-b.y,d=Math.hypot(dx,dy)||1;if(d<200){const k=(1-d/200)*1100;o.vx+=dx/d*k;o.vy+=dy/d*k-200}}kill(b)}
const HOT=b=>now()-b.hot<8000,LIT=b=>now()-b.lit<8000;
const TOOLN={t:'đun nóng (🔥/♨️ vào một chất trước)',as:'ánh sáng (☀️ vào một chất trước)',xt:'xúc tác',dp:'điện phân',men:'men rượu',dao:'dao cắt'};
function touch(a,b){const key=Math.min(a.id,b.id)+'-'+Math.max(a.id,b.id);const t=SB.pairs.get(key);if(t&&now()-t<1500)return;SB.pairs.set(key,now());
 const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
 if(hazard(a.rec)==='expl'||hazard(b.rec)==='expl'){const e=hazard(a.rec)==='expl'?a:b;if(Math.hypot(a.vx-b.vx,a.vy-b.vy)>500){act(e,'nem');return}}
 if(G){const ka=keysOf(a.rec),kb=keysOf(b.rec);let need=null;
  for(const p of G.pu){const ks=Object.keys(p.r);if(ks.length!==2)continue;if(!((ka.includes(ks[0])&&kb.includes(ks[1]))||(ka.includes(ks[1])&&kb.includes(ks[0]))))continue;
   const okd=!p.d||(p.d==='t'&&(HOT(a)||HOT(b)))||(p.d==='as'&&(LIT(a)||LIT(b)));if(!okd){need=need||p.d;continue}
   kill(a);kill(b);burst(mx,my,p.d==='t'?'fire':p.d==='as'&&p.p.includes('HCl')?'boom':'bubble');
   p.p.forEach((k,i)=>{const r=GK[k]||(k==='Cu'?byId.get('local:copper'):null);if(r)spawnP(r,mx+(i-0.5)*44,my-10,(Math.random()-.5)*160,-140)});
   sbmsg(`<b>⚗️ Phản ứng!</b><div class="eqbal">${esc(p.e)}</div>${esc(p.h)}`);sblog(`⚗️ ${esc(p.e)}`);return}
  if(need&&!(t)){sbmsg(`<b>Gần đúng rồi!</b> ${esc(nm(a.rec))} và ${esc(nm(b.rec))} phản ứng được nếu có ${esc(TOOLN[need]||need)}.`);return}}
 const pairs=[['local:hydrochloric-acid','axit'],['local:hydrogen-chloride','axit'],['local:water','nuoc'],['local:carbon-dioxide','co2']];
 for(const [rid,ac] of pairs){const [s1,o]=a.rec.id===rid?[a,b]:b.rec.id===rid?[b,a]:[null,null];if(!s1||o.rec.id===rid)continue;
  const res=result(o.rec,ac);if(res[3])continue;const [fx,,eq]=res;if(fx==='none'&&!eqOk(eq))continue;burst(mx,my,fx);showRes(o,ac,res,` <span class="note">(chạm với ${esc(nm(s1.rec))})</span>`);
  if(fx==='boom'){explode(o);return}if(eqOk(eq))transform(eq,[s1,o],mx,my);return}}
function onWater(b){if(b.rec.id==='local:water')return;let res=b.rec.id in MIXST?result(b.rec,'nuoc'):result(b.rec,'nuoc');const [fx,,eq,pred]=res;
 b.floaty=fx==='float'||b.st==='k'||(fx!=='sink'&&!!(b.rec._a&&b.rec._a.C&&b.rec._a.H&&!b.rec._a.O&&!b.rec._a.N));
 burst(b.x,b.y,fx==='none'?'splash':fx);showRes(b,'nuoc',res);if(fx==='boom'&&hazard(b.rec)){explode(b);return}
 if(G){const ka=keysOf(b.rec);const p=G.pu.find(p=>{const ks=Object.keys(p.r);return ks.length===2&&!p.d&&ks.includes('H2O')&&ka.includes(ks.find(k=>k!=='H2O'))});
  if(p){const x=b.x,y=b.y;kill(b);p.p.forEach((k,i)=>{const r=GK[k];if(r){const nb=spawnP(r,x+(i-0.5)*40,y,(Math.random()-.5)*100,-120);if(nb)nb.wet=true}});sbmsg(`<b>💧 Thả vào nước:</b><div class="eqbal">${esc(p.e)}</div>${esc(res[1])}`);sblog(`💧 ${esc(p.e)}`);return}}
 if(eqOk(eq)&&!pred){const x=b.x,y=b.y;const [L]=eq.split('→');if(speciesOf(L).some(f=>{const z=parseF(f);return z&&H.sig(z)===b.rec._sig})){kill(b);speciesOf(eq.split('→')[1]).forEach((f,i)=>{const r=recOfFormula(f);if(r){const nb=spawnP(r,x+(i-0.5)*40,y,0,-60);if(nb)nb.wet=true}})}}}
function step(dt){const {w,h}=dims(),P=poolR();
 for(const b of SB.b){if(SB.drag&&SB.drag.b===b)continue;
  let g=b.st==='k'?(isLight(b)?-140:160):900;const inP=b.x>P.x&&b.y+b.r*.2>P.y;
  if(inP){if(!b.wet){b.wet=true;onWater(b);if(!SB.b.includes(b))continue}g=b.floaty?-700:(b.st==='k'?-300:260);b.vx*=.95;b.vy*=.95}
  if(b.st==='k'){b.vx*=.99;b.vy*=.99}
  b.vy+=g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.x<b.r){hit(b,Math.abs(b.vx));b.x=b.r;b.vx=-b.vx*.5}if(b.x>w-b.r){hit(b,Math.abs(b.vx));b.x=w-b.r;b.vx=-b.vx*.5}
  if(b.y>h-b.r){hit(b,Math.abs(b.vy));b.y=h-b.r;b.vy=-b.vy*(b.st==='l'?.1:.35);b.vx*=.88}if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy)*.3}
  if(Math.abs(b.vx)<4&&b.y>=h-b.r-1)b.vx=0}
 const B=SB.b;for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],c=B[j];if(!a||!c)continue;const dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy),m=a.r+c.r;if(d>0&&d<m){const nx=dx/d,ny=dy/d,o=(m-d)/2;a.x-=nx*o;a.y-=ny*o;c.x+=nx*o;c.y+=ny*o;
  const rv=(c.vx-a.vx)*nx+(c.vy-a.vy)*ny;if(rv<0){const imp=-1.35*rv/2;a.vx-=imp*nx;a.vy-=imp*ny;c.vx+=imp*nx;c.vy+=imp*ny}touch(a,c);if(!SB.b.includes(a)||!SB.b.includes(c))return}}
 for(const b of SB.b){b.el.style.transform=`translate(${(b.x-b.r).toFixed(1)}px,${(b.y-b.r).toFixed(1)}px)`;b.el.classList.toggle('hot',HOT(b));b.el.classList.toggle('cold',now()-b.cold<8000)}}
function hit(b,sp){if(b.thrown&&sp>650){b.thrown=false;act(b,'nem')}else if(sp>200)b.thrown=false}
let lastT=0;function loop(t){const dt=Math.min(.033,(t-(lastT||t))/1000);lastT=t;if(!box.offsetParent||!SB.b.length){SB.raf=0;lastT=0;return}step(dt);SB.raf=requestAnimationFrame(loop)}
function start(){if(!SB.raf&&box.offsetParent&&SB.b.length)SB.raf=requestAnimationFrame(loop)}
const bodyAt=e=>{const el=e.target.closest('.bd');return el&&SB.b.find(b=>b.id==+el.dataset.b)};
const pt=e=>{const r=box.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
box.addEventListener('pointerdown',e=>{const b=bodyAt(e),p=pt(e);const T=SB.tool;
 if(T==='cham'){for(const o of SB.b){const r=result(o.rec,'cham');if(r[0]==='magnet'){const dx=p.x-o.x,dy=p.y-o.y,d=Math.hypot(dx,dy)||1;o.vx=dx/d*700;o.vy=dy/d*700-100;burst(o.x,o.y,'magnet')}}
  sbmsg(SB.b.some(o=>result(o.rec,'cham')[0]==='magnet')?'🧲 Các chất có từ tính (sắt, nickel, oxide sắt từ) bị hút về phía nam châm.':'🧲 Không có chất nào bị nam châm hút.');return}
 if(!b)return;
 if(T==='tay'){SB.drag={b,h:[[now(),p.x,p.y]]};box.setPointerCapture(e.pointerId);b.el.style.cursor='grabbing';return}
 if(T==='xoa'){kill(b);return}
 act(b,T)});
box.addEventListener('pointermove',e=>{const D=SB.drag;if(!D)return;const p=pt(e);D.b.x=p.x;D.b.y=p.y;D.b.vx=D.b.vy=0;D.h.push([now(),p.x,p.y]);if(D.h.length>8)D.h.shift();D.b.el.style.transform=`translate(${p.x-D.b.r}px,${p.y-D.b.r}px)`;start()});
const endDrag=()=>{const D=SB.drag;if(!D)return;SB.drag=null;D.b.el.style.cursor='';const h=D.h;const a=h[0],z=h[h.length-1];const dt=Math.max(16,z[0]-a[0])/1000;let vx=(z[1]-a[1])/dt,vy=(z[2]-a[2])/dt;const sp=Math.hypot(vx,vy);if(sp>2200){vx*=2200/sp;vy*=2200/sp}D.b.vx=vx;D.b.vy=vy;D.b.thrown=sp>700;start()};
box.addEventListener('pointerup',endDrag);box.addEventListener('pointercancel',endDrag);
$('#khtn-san').addEventListener('click',e=>{const t=e.target.closest('[data-sbt]');if(t){SB.tool=t.dataset.sbt;$$('#khtn-san [data-sbt]').forEach(x=>x.classList.toggle('on',x===t));box.style.cursor=SB.tool==='tay'?'':'crosshair'}
 if(e.target.closest('#sbclr')){[...SB.b].forEach(kill);$('#sbout').dataset.hist='';sbmsg('<span class="note">Đã dọn sạch.</span>')}});
addEventListener('hashchange',()=>setTimeout(start,50));
/* ---------- toàn màn hình ---------- */
const SN=$('#khtn-san .sn');
function setFull(on){SN.classList.toggle('full',on);document.body.classList.toggle('sbnoscroll',on);
 try{if(on&&SN.requestFullscreen&&!document.fullscreenElement)SN.requestFullscreen().catch(()=>{});if(!on&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}
 const {w,h}=dims();for(const b of SB.b){b.x=Math.min(Math.max(b.r,b.x),w-b.r);b.y=Math.min(Math.max(b.r,b.y),h-b.r)}start()}
$('#sbfull').addEventListener('click',()=>{if(MODE!=='sbx')$('#khtn-san [data-mode="sbx"]').click();setFull(true)});
$('#khtn-san').addEventListener('click',e=>{if(e.target.closest('[data-sbexit]'))setFull(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&SN.classList.contains('full'))setFull(false)});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&SN.classList.contains('full'))setFull(false)});
addEventListener('hashchange',()=>{if(location.hash!=='#khtn-san'&&SN.classList.contains('full'))setFull(false)});
window.SANTN.setFull=setFull;
window.SANTN.sb=SB;window.SANTN.spawn=id=>getRec(id).then(r=>r&&spawn(r));window.SANTN.mine=mineList;

H.addGame('khtn-san','💥 Sân thử nghiệm','đốt, ném, thả…');
drawMine();
})();
