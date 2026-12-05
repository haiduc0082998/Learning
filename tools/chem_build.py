"""Dựng dữ liệu hóa chất nội bộ (Layer A).
SMILES do người soạn nhập; RDKit tính công thức, khối lượng mol, điện tích, số nguyên tử và SMILES chuẩn.
Không ghi CID PubChem (chưa xác minh được từ máy dựng): identifiers.pubchem_cid = null, source.verified = 'rdkit-computed'.
Chạy: python3 tools/chem_build.py"""
import json, datetime, os
from rdkit import Chem
from rdkit.Chem import Descriptors, rdMolDescriptors as R
OUT=os.path.join(os.path.dirname(__file__),'..','data','chemistry')
# (file, name_en, name_vi, smiles, entity_type, classification, level, tags, mô tả, hiển thị công thức (tùy chọn), cảnh báo)
D=[]
def a(f,en,vi,smi,et,cls,lv,tags,desc,disp=None,warn=None): D.append(dict(f=f,en=en,vi=vi,smi=smi,et=et,cls=cls,lv=lv,tags=tags,desc=desc,disp=disp,warn=warn))
S='school-chemistry';I='inorganic';ABS='acids-bases-salts';O='organic';B='biomolecules';P='polymers'
# --- đơn chất & chất đơn giản ---
a(S,'Hydrogen','Khí hydrogen','[H][H]','elemental_substance',['element','diatomic'],'basic',['khí','nhẹ nhất'],'Khí nhẹ nhất, cháy với ngọn lửa xanh nhạt tạo nước.',warn='Dễ cháy, nổ khi trộn với oxygen')
a(S,'Oxygen','Khí oxygen','O=O','elemental_substance',['element','diatomic'],'basic',['khí','duy trì sự cháy'],'Chiếm khoảng 21 % thể tích không khí; duy trì sự cháy và sự hô hấp.')
a(S,'Ozone','Ozone','[O-][O+]=O','elemental_substance',['element','allotrope'],'intermediate',['tầng ozone'],'Dạng thù hình của oxygen; tầng ozone hấp thụ tia cực tím.')
a(S,'Nitrogen','Khí nitrogen','N#N','elemental_substance',['element','diatomic'],'basic',['khí','không khí'],'Chiếm khoảng 78 % thể tích không khí; liên kết ba bền nên khá trơ.')
a(S,'Chlorine','Khí chlorine','ClCl','elemental_substance',['element','halogen'],'basic',['khí','halogen'],'Khí màu vàng lục, mùi hắc; dùng khử trùng nước.',warn='Độc')
a(S,'Bromine','Bromine','BrBr','elemental_substance',['element','halogen'],'intermediate',['halogen','lỏng'],'Chất lỏng màu nâu đỏ, dễ bay hơi.',warn='Độc, ăn mòn')
a(S,'Iodine','Iodine','II','elemental_substance',['element','halogen'],'intermediate',['halogen'],'Tinh thể màu tím đen; làm hồ tinh bột hóa xanh tím.')
a(S,'Fluorine','Khí fluorine','FF','elemental_substance',['element','halogen'],'intermediate',['halogen'],'Phi kim hoạt động mạnh nhất.',warn='Rất độc, ăn mòn')
for sym,en,vi,desc in [('C','Carbon','Carbon (than chì, kim cương)','Phi kim tạo hàng triệu hợp chất hữu cơ.'),('S','Sulfur','Lưu huỳnh','Chất rắn màu vàng; cháy tạo SO₂.'),('P','Phosphorus','Phosphorus','Phi kim; phosphorus trắng tự bốc cháy trong không khí.'),('Si','Silicon','Silicon','Chất bán dẫn; thành phần chính của cát (SiO₂).'),('Na','Sodium','Natri','Kim loại mềm, cắt được bằng dao; phản ứng mạnh với nước.'),('K','Potassium','Kali','Kim loại kiềm, phản ứng mãnh liệt với nước.'),('Li','Lithium','Lithium','Kim loại nhẹ nhất; dùng trong pin lithium-ion.'),('Mg','Magnesium','Magnesium','Cháy với ngọn lửa trắng chói.'),('Ca','Calcium','Calcium','Kim loại kiềm thổ; có trong xương, đá vôi.'),('Ba','Barium','Barium','Kim loại kiềm thổ hoạt động mạnh.'),('Al','Aluminium','Nhôm','Kim loại nhẹ, dẫn điện tốt, bền nhờ lớp Al₂O₃.'),('Fe','Iron','Sắt','Kim loại phổ biến nhất trong xây dựng (gang, thép).'),('Cu','Copper','Đồng','Kim loại màu đỏ, dẫn điện rất tốt.'),('Zn','Zinc','Kẽm','Dùng mạ chống gỉ cho sắt (tôn).'),('Ag','Silver','Bạc','Dẫn điện tốt nhất trong các kim loại.'),('Au','Gold','Vàng','Rất kém hoạt động, không bị gỉ.'),('Pt','Platinum','Platinum (bạch kim)','Kim loại quý, làm chất xúc tác.'),('Sn','Tin','Thiếc','Dùng mạ sắt tây, hàn điện tử.'),('Pb','Lead','Chì','Kim loại nặng, dùng trong acquy.'),('Hg','Mercury','Thủy ngân','Kim loại duy nhất ở thể lỏng ở nhiệt độ thường.'),('Ni','Nickel','Nickel','Dùng mạ và làm hợp kim (inox).'),('Cr','Chromium','Chromium','Kim loại cứng, dùng mạ sáng bóng.'),('Mn','Manganese','Manganese','Thành phần của thép.'),('He','Helium','Khí helium','Khí hiếm, nhẹ, dùng bơm bóng bay.'),('Ne','Neon','Khí neon','Khí hiếm, phát sáng đỏ trong đèn quảng cáo.'),('Ar','Argon','Khí argon','Khí hiếm chiếm gần 1 % không khí.')]:
    w={'Hg':'Độc','Pb':'Độc','Na':'Phản ứng mạnh với nước','K':'Phản ứng mạnh với nước','P':'Phosphorus trắng dễ cháy, độc'}.get(sym)
    a(S,en,vi,f'[{sym}]','elemental_substance',['element','metal' if sym in 'Na K Li Mg Ca Ba Al Fe Cu Zn Ag Au Pt Sn Pb Hg Ni Cr Mn'.split() else ('noble_gas' if sym in 'He Ne Ar'.split() else 'nonmetal')],'basic',['nguyên tố'],desc,warn=w)
# --- vô cơ: oxide, hydride, khác ---
a(I,'Water','Nước','O','molecule',['inorganic','oxide'],'basic',['dung môi','phân tử phân cực'],'Hợp chất vô cơ phổ biến nhất; dung môi của sự sống.')
a(I,'Hydrogen peroxide','Hydrogen peroxide (oxy già)','OO','molecule',['inorganic','peroxide'],'intermediate',['sát khuẩn'],'Dung dịch loãng dùng sát trùng vết thương.',warn='Dung dịch đặc ăn mòn')
a(I,'Carbon dioxide','Carbon dioxide','O=C=O','molecule',['inorganic','oxide','acidic_oxide'],'basic',['khí nhà kính','quang hợp'],'Khí gây hiệu ứng nhà kính; nguyên liệu của quang hợp; làm đục nước vôi trong.')
a(I,'Carbon monoxide','Carbon monoxide','[C-]#[O+]','molecule',['inorganic','oxide','neutral_oxide'],'basic',['khí độc'],'Khí không màu, không mùi, sinh ra khi đốt thiếu oxygen.',warn='Rất độc')
a(I,'Sulfur dioxide','Sulfur dioxide','O=S=O','molecule',['inorganic','oxide','acidic_oxide'],'basic',['mưa acid'],'Khí mùi hắc, gây mưa acid.',warn='Độc')
a(I,'Sulfur trioxide','Sulfur trioxide','O=S(=O)=O','molecule',['inorganic','oxide','acidic_oxide'],'intermediate',['sản xuất H₂SO₄'],'Tác dụng với nước tạo sulfuric acid.',warn='Ăn mòn')
a(I,'Nitrogen dioxide','Nitrogen dioxide','N(=O)[O]','molecule',['inorganic','oxide'],'intermediate',['khí nâu đỏ'],'Khí màu nâu đỏ, gây ô nhiễm không khí.',warn='Độc')
a(I,'Nitric oxide','Nitrogen monoxide','[N]=O','molecule',['inorganic','oxide','neutral_oxide'],'intermediate',['oxide trung tính'],'Khí không màu, hóa nâu trong không khí.')
a(I,'Dinitrogen monoxide','Dinitrogen monoxide (khí cười)','[N-]=[N+]=O','molecule',['inorganic','oxide'],'intermediate',['khí cười'],'Dùng gây mê nhẹ trong y khoa.')
a(I,'Phosphorus pentoxide','Diphosphorus pentoxide','O=P12OP3(=O)OP(=O)(O1)OP(=O)(O2)O3','molecule',['inorganic','oxide','acidic_oxide'],'intermediate',['hút ẩm'],'Chất hút ẩm mạnh; tác dụng với nước tạo H₃PO₄ (công thức phân tử thực P₄O₁₀).')
a(I,'Silicon dioxide','Silicon dioxide (cát, thạch anh)','O=[Si]=O','crystal_structure',['inorganic','oxide','acidic_oxide','silicate'],'basic',['cát','thủy tinh'],'Thành phần chính của cát; nguyên liệu sản xuất thủy tinh. (Tinh thể mạng, công thức đơn giản SiO₂.)')
a(I,'Calcium oxide','Calcium oxide (vôi sống)','[Ca+2].[O-2]','ionic_compound',['inorganic','oxide','basic_oxide'],'basic',['vôi sống'],'Tác dụng với nước tỏa nhiều nhiệt tạo vôi tôi.',disp='CaO',warn='Ăn mòn')
a(I,'Magnesium oxide','Magnesium oxide','[Mg+2].[O-2]','ionic_compound',['inorganic','oxide','basic_oxide'],'basic',['oxide base'],'Chất rắn trắng, tạo thành khi đốt magnesium.',disp='MgO')
a(I,'Sodium oxide','Sodium oxide','[Na+].[Na+].[O-2]','ionic_compound',['inorganic','oxide','basic_oxide'],'intermediate',['oxide base'],'Tác dụng với nước tạo NaOH.',disp='Na₂O')
a(I,'Copper(II) oxide','Copper(II) oxide','[Cu+2].[O-2]','ionic_compound',['inorganic','oxide','basic_oxide'],'basic',['chất rắn đen'],'Chất rắn màu đen; bị H₂ khử thành đồng.',disp='CuO')
a(I,'Zinc oxide','Zinc oxide','[Zn+2].[O-2]','ionic_compound',['inorganic','oxide','amphoteric_oxide'],'intermediate',['oxide lưỡng tính'],'Bột trắng dùng trong kem chống nắng.',disp='ZnO')
a(I,'Aluminium oxide','Aluminium oxide','[Al+3].[Al+3].[O-2].[O-2].[O-2]','ionic_compound',['inorganic','oxide','amphoteric_oxide'],'intermediate',['oxide lưỡng tính','corundum'],'Lớp oxide bảo vệ nhôm; thành phần của quặng bauxite.',disp='Al₂O₃')
a(I,'Iron(III) oxide','Iron(III) oxide (gỉ sắt)','[Fe+3].[Fe+3].[O-2].[O-2].[O-2]','ionic_compound',['inorganic','oxide','basic_oxide'],'basic',['gỉ sắt','hematite'],'Thành phần chính của gỉ sắt và quặng hematite.',disp='Fe₂O₃')
a(I,'Iron(II,III) oxide','Oxide sắt từ','[Fe+2].[Fe+3].[Fe+3].[O-2].[O-2].[O-2].[O-2]','ionic_compound',['inorganic','oxide'],'intermediate',['magnetite'],'Tạo thành khi đốt sắt trong oxygen; quặng magnetite.',disp='Fe₃O₄')
a(I,'Ammonia','Ammonia','N','molecule',['inorganic','hydride'],'basic',['mùi khai','phân đạm'],'Khí mùi khai; nguyên liệu sản xuất phân đạm.',warn='Độc, kích ứng')
a(I,'Methane','Methane','C','molecule',['organic','alkane'],'basic',['khí thiên nhiên','biogas'],'Thành phần chính của khí thiên nhiên, khí biogas.',warn='Dễ cháy')
a(I,'Hydrogen sulfide','Hydrogen sulfide','S','molecule',['inorganic','hydride'],'intermediate',['mùi trứng thối'],'Khí mùi trứng thối.',warn='Rất độc')
a(I,'Hydrogen chloride','Hydrogen chloride','Cl','molecule',['inorganic','hydrogen_halide'],'basic',['khí'],'Khí tan rất nhiều trong nước tạo hydrochloric acid.',warn='Ăn mòn')
a(I,'Hydrogen fluoride','Hydrogen fluoride','F','molecule',['inorganic','hydrogen_halide'],'advanced',['khắc thủy tinh'],'Dung dịch HF ăn mòn thủy tinh.',warn='Rất độc, ăn mòn')
# --- acid, base, muối ---
a(ABS,'Hydrochloric acid','Hydrochloric acid (dung dịch HCl)','Cl','molecule',['inorganic','acid'],'basic',['acid mạnh','dạ dày'],'Acid mạnh; có trong dịch vị dạ dày.',warn='Ăn mòn')
a(ABS,'Sulfuric acid','Sulfuric acid','OS(=O)(=O)O','molecule',['inorganic','acid'],'basic',['acid mạnh','háo nước'],'Acid mạnh, H₂SO₄ đặc háo nước; hóa chất quan trọng nhất của công nghiệp.',warn='Ăn mòn mạnh')
a(ABS,'Nitric acid','Nitric acid','O[N+](=O)[O-]','molecule',['inorganic','acid'],'intermediate',['acid mạnh'],'Acid mạnh, có tính oxi hóa mạnh.',warn='Ăn mòn mạnh')
a(ABS,'Phosphoric acid','Phosphoric acid','OP(=O)(O)O','molecule',['inorganic','acid'],'intermediate',['phân lân'],'Acid trung bình; dùng sản xuất phân lân, nước ngọt có ga.')
a(ABS,'Carbonic acid','Carbonic acid','OC(=O)O','molecule',['inorganic','acid'],'basic',['acid yếu','nước có ga'],'Acid yếu, kém bền, có trong nước có ga.')
a(ABS,'Sulfurous acid','Sulfurous acid','OS(=O)O','molecule',['inorganic','acid'],'intermediate',['mưa acid'],'Acid yếu tạo từ SO₂ và nước.')
a(ABS,'Sodium hydroxide','Sodium hydroxide (xút)','[Na+].[OH-]','ionic_compound',['inorganic','base','alkali'],'basic',['kiềm','xà phòng'],'Base mạnh (kiềm); dùng nấu xà phòng.',disp='NaOH',warn='Ăn mòn mạnh')
a(ABS,'Potassium hydroxide','Potassium hydroxide','[K+].[OH-]','ionic_compound',['inorganic','base','alkali'],'intermediate',['kiềm'],'Base mạnh.',disp='KOH',warn='Ăn mòn mạnh')
a(ABS,'Calcium hydroxide','Calcium hydroxide (vôi tôi, nước vôi)','[Ca+2].[OH-].[OH-]','ionic_compound',['inorganic','base'],'basic',['nước vôi trong'],'Dung dịch (nước vôi trong) bị vẩn đục bởi CO₂.',disp='Ca(OH)₂')
a(ABS,'Copper(II) hydroxide','Copper(II) hydroxide','[Cu+2].[OH-].[OH-]','ionic_compound',['inorganic','base'],'intermediate',['kết tủa xanh lam'],'Kết tủa màu xanh lam, không tan.',disp='Cu(OH)₂')
a(ABS,'Iron(III) hydroxide','Iron(III) hydroxide','[Fe+3].[OH-].[OH-].[OH-]','ionic_compound',['inorganic','base'],'intermediate',['kết tủa nâu đỏ'],'Kết tủa màu nâu đỏ.',disp='Fe(OH)₃')
a(ABS,'Aluminium hydroxide','Aluminium hydroxide','[Al+3].[OH-].[OH-].[OH-]','ionic_compound',['inorganic','base','amphoteric'],'intermediate',['lưỡng tính'],'Hydroxide lưỡng tính, kết tủa keo trắng.',disp='Al(OH)₃')
a(ABS,'Sodium chloride','Sodium chloride (muối ăn)','[Na+].[Cl-]','ionic_compound',['inorganic','salt'],'basic',['muối ăn','tinh thể ion'],'Muối ăn; ở thể rắn là tinh thể ion chứ không gồm các phân tử NaCl riêng lẻ.',disp='NaCl')
a(ABS,'Potassium chloride','Potassium chloride','[K+].[Cl-]','ionic_compound',['inorganic','salt'],'basic',['phân kali'],'Dùng làm phân kali.',disp='KCl')
a(ABS,'Calcium carbonate','Calcium carbonate (đá vôi)','[Ca+2].[O-]C([O-])=O','ionic_compound',['inorganic','salt','carbonate'],'basic',['đá vôi','vỏ sò'],'Thành phần chính của đá vôi, đá phấn, vỏ sò; nung tạo vôi sống.',disp='CaCO₃')
a(ABS,'Sodium carbonate','Sodium carbonate (soda)','[Na+].[Na+].[O-]C([O-])=O','ionic_compound',['inorganic','salt','carbonate'],'intermediate',['soda'],'Dùng sản xuất thủy tinh, chất tẩy rửa.',disp='Na₂CO₃')
a(ABS,'Sodium bicarbonate','Sodium hydrogencarbonate (baking soda)','[Na+].OC([O-])=O','ionic_compound',['inorganic','salt','carbonate'],'basic',['bột nở','thuốc dạ dày'],'Bột nở làm bánh; thuốc giảm đau dạ dày.',disp='NaHCO₃')
a(ABS,'Copper(II) sulfate','Copper(II) sulfate','[Cu+2].[O-]S([O-])(=O)=O','ionic_compound',['inorganic','salt','sulfate'],'basic',['dung dịch xanh lam'],'Dung dịch màu xanh lam; dùng diệt nấm, mạ đồng.',disp='CuSO₄')
a(ABS,'Iron(II) sulfate','Iron(II) sulfate','[Fe+2].[O-]S([O-])(=O)=O','ionic_compound',['inorganic','salt','sulfate'],'intermediate',['muối sắt'],'Muối sắt(II), dung dịch màu lục nhạt.',disp='FeSO₄')
a(ABS,'Zinc sulfate','Zinc sulfate','[Zn+2].[O-]S([O-])(=O)=O','ionic_compound',['inorganic','salt','sulfate'],'intermediate',['muối kẽm'],'Muối kẽm tan trong nước.',disp='ZnSO₄')
a(ABS,'Sodium sulfate','Sodium sulfate','[Na+].[Na+].[O-]S([O-])(=O)=O','ionic_compound',['inorganic','salt','sulfate'],'intermediate',['muối'],'Muối trung hòa của NaOH và H₂SO₄.',disp='Na₂SO₄')
a(ABS,'Barium sulfate','Barium sulfate','[Ba+2].[O-]S([O-])(=O)=O','ionic_compound',['inorganic','salt','sulfate'],'intermediate',['kết tủa trắng'],'Kết tủa trắng không tan; dùng chụp X-quang dạ dày.',disp='BaSO₄')
a(ABS,'Barium chloride','Barium chloride','[Ba+2].[Cl-].[Cl-]','ionic_compound',['inorganic','salt'],'intermediate',['thuốc thử sulfate'],'Thuốc thử nhận biết gốc sulfate.',disp='BaCl₂',warn='Độc')
a(ABS,'Silver nitrate','Silver nitrate','[Ag+].[O-][N+]([O-])=O','ionic_compound',['inorganic','salt','nitrate'],'intermediate',['thuốc thử chloride'],'Tạo kết tủa trắng AgCl với gốc chloride.',disp='AgNO₃',warn='Ăn mòn')
a(ABS,'Silver chloride','Silver chloride','[Ag+].[Cl-]','ionic_compound',['inorganic','salt'],'intermediate',['kết tủa trắng'],'Kết tủa trắng, hóa đen ngoài ánh sáng.',disp='AgCl')
a(ABS,'Potassium nitrate','Potassium nitrate','[K+].[O-][N+]([O-])=O','ionic_compound',['inorganic','salt','nitrate'],'intermediate',['phân bón'],'Dùng làm phân bón (đạm và kali).',disp='KNO₃')
a(ABS,'Ammonium chloride','Ammonium chloride','[NH4+].[Cl-]','ionic_compound',['inorganic','salt'],'intermediate',['khói trắng'],'Tạo thành khi khí NH₃ gặp khí HCl (“khói trắng”).',disp='NH₄Cl')
a(ABS,'Ammonium nitrate','Ammonium nitrate (phân đạm)','[NH4+].[O-][N+]([O-])=O','ionic_compound',['inorganic','salt','nitrate'],'intermediate',['phân đạm'],'Phân đạm hàm lượng nitrogen cao.',disp='NH₄NO₃',warn='Chất oxi hóa – bảo quản theo quy định')
a(ABS,'Urea','Urea (phân đạm)','NC(N)=O','molecule',['organic','amide','fertilizer'],'basic',['phân đạm'],'Phân đạm phổ biến nhất.')
a(ABS,'Calcium sulfate','Calcium sulfate (thạch cao khan)','[Ca+2].[O-]S([O-])(=O)=O','ionic_compound',['inorganic','salt','sulfate'],'intermediate',['thạch cao'],'Thạch cao dùng bó bột, đúc tượng.',disp='CaSO₄')
a(ABS,'Calcium phosphate','Calcium phosphate','[Ca+2].[Ca+2].[Ca+2].[O-]P([O-])([O-])=O.[O-]P([O-])([O-])=O','ionic_compound',['inorganic','salt','phosphate'],'intermediate',['xương','quặng phosphorite'],'Thành phần khoáng của xương, quặng phosphorite.',disp='Ca₃(PO₄)₂')
a(ABS,'Sodium silicate','Sodium silicate','[Na+].[Na+].[O-][Si](=O)[O-]','ionic_compound',['inorganic','salt','silicate'],'advanced',['thủy tinh lỏng'],'Dung dịch đặc gọi là thủy tinh lỏng.',disp='Na₂SiO₃')
a(ABS,'Iron(III) chloride','Iron(III) chloride','[Fe+3].[Cl-].[Cl-].[Cl-]','ionic_compound',['inorganic','salt'],'intermediate',['khói nâu đỏ'],'Tạo thành khi sắt cháy trong chlorine.',disp='FeCl₃')
a(ABS,'Iron(II) chloride','Iron(II) chloride','[Fe+2].[Cl-].[Cl-]','ionic_compound',['inorganic','salt'],'intermediate',['muối sắt'],'Tạo thành khi sắt tác dụng với HCl.',disp='FeCl₂')
a(ABS,'Zinc chloride','Zinc chloride','[Zn+2].[Cl-].[Cl-]','ionic_compound',['inorganic','salt'],'intermediate',['muối kẽm'],'Tạo thành khi kẽm tác dụng với HCl.',disp='ZnCl₂')
a(ABS,'Magnesium chloride','Magnesium chloride','[Mg+2].[Cl-].[Cl-]','ionic_compound',['inorganic','salt'],'intermediate',['nước biển'],'Có trong nước biển.',disp='MgCl₂')
a(ABS,'Aluminium chloride','Aluminium chloride','[Al+3].[Cl-].[Cl-].[Cl-]','ionic_compound',['inorganic','salt'],'intermediate',['muối nhôm'],'Tạo thành khi nhôm tác dụng với HCl.',disp='AlCl₃')
a(ABS,'Calcium chloride','Calcium chloride','[Ca+2].[Cl-].[Cl-]','ionic_compound',['inorganic','salt'],'intermediate',['hút ẩm'],'Chất hút ẩm, làm tan băng.',disp='CaCl₂')
a(ABS,'Potassium permanganate','Potassium permanganate (thuốc tím)','[K+].[O-][Mn](=O)(=O)=O','ionic_compound',['inorganic','salt'],'intermediate',['thuốc tím','sát trùng'],'Tinh thể tím đen, dung dịch màu tím; dùng sát trùng.',disp='KMnO₄',warn='Chất oxi hóa')
# --- hữu cơ ---
for en,vi,smi,cls,desc,w in [
 ('Ethane','Ethane','CC',['organic','alkane'],'Alkane có 2 carbon, có trong khí thiên nhiên.','Dễ cháy'),
 ('Propane','Propane','CCC',['organic','alkane'],'Thành phần của khí hóa lỏng (LPG).','Dễ cháy'),
 ('Butane','Butane','CCCC',['organic','alkane'],'Khí trong bật lửa, bình gas mini.','Dễ cháy'),
 ('Octane','Octane','CCCCCCCC',['organic','alkane'],'Đại diện cho thành phần xăng.','Dễ cháy'),
 ('Ethylene','Ethylene','C=C',['organic','alkene'],'Alkene đơn giản nhất; làm trái cây mau chín; trùng hợp tạo PE.','Dễ cháy'),
 ('Propylene','Propylene','CC=C',['organic','alkene'],'Monomer tạo polypropylene (PP).','Dễ cháy'),
 ('Acetylene','Acetylene','C#C',['organic','alkyne'],'Alkyne đơn giản nhất; dùng hàn cắt kim loại (đèn xì).','Rất dễ cháy'),
 ('Benzene','Benzene','c1ccccc1',['organic','aromatic'],'Hydrocarbon thơm đơn giản nhất, vòng 6 cạnh.','Độc, gây ung thư'),
 ('Toluene','Toluene','Cc1ccccc1',['organic','aromatic'],'Dung môi hữu cơ.','Dễ cháy'),
 ('Naphthalene','Naphthalene (băng phiến)','c1ccc2ccccc2c1',['organic','aromatic','fused_ring'],'Hai vòng benzene ngưng tụ; từng dùng làm băng phiến.','Độc'),
 ('Methanol','Methanol','CO',['organic','alcohol'],'Alcohol đơn giản nhất.','Rất độc – gây mù, tử vong nếu uống'),
 ('Ethanol','Ethylic alcohol (cồn)','CCO',['organic','alcohol'],'Có trong rượu, bia; dùng làm nhiên liệu, sát khuẩn.','Dễ cháy'),
 ('Glycerol','Glycerol (glycerin)','OCC(O)CO',['organic','alcohol'],'Alcohol ba chức; thủy phân chất béo tạo glycerol.',None),
 ('Phenol','Phenol','Oc1ccccc1',['organic','phenol'],'Nhóm –OH gắn trực tiếp vào vòng benzene.','Độc, ăn mòn'),
 ('Formaldehyde','Formaldehyde','C=O',['organic','aldehyde'],'Dung dịch 37 % gọi là formalin.','Độc'),
 ('Acetaldehyde','Acetaldehyde','CC=O',['organic','aldehyde'],'Aldehyde tạo khi oxi hóa ethanol.',None),
 ('Acetone','Acetone','CC(C)=O',['organic','ketone'],'Dung môi tẩy sơn móng tay.','Dễ cháy'),
 ('Formic acid','Formic acid','OC=O',['organic','carboxylic_acid'],'Có trong nọc kiến.','Ăn mòn'),
 ('Acetic acid','Acetic acid','CC(O)=O',['organic','carboxylic_acid'],'Giấm ăn là dung dịch 2 – 5 %.',None),
 ('Ethyl acetate','Ethyl acetate','CCOC(C)=O',['organic','ester'],'Ester mùi thơm trái cây; tạo từ acetic acid và ethanol.','Dễ cháy'),
 ('Diethyl ether','Diethyl ether','CCOCC',['organic','ether'],'Từng dùng gây mê.','Rất dễ cháy'),
 ('Methylamine','Methylamine','CN',['organic','amine'],'Amine đơn giản nhất.',None),
 ('Aniline','Aniline','Nc1ccccc1',['organic','amine','aromatic'],'Amine thơm, nguyên liệu phẩm nhuộm.','Độc'),
 ('Chloromethane','Chloromethane','CCl',['organic','haloalkane'],'Dẫn xuất halogen của methane.',None),
 ('Chloroform','Chloroform','ClC(Cl)Cl',['organic','haloalkane'],'Dung môi; từng dùng gây mê.','Độc'),
 ('Ethanethiol','Ethanethiol','CCS',['organic','thiol'],'Chất tạo mùi cho gas để phát hiện rò rỉ.',None),
 ('Pyridine','Pyridine','c1ccncc1',['organic','heterocyclic'],'Dị vòng thơm chứa nitrogen.','Độc'),
 ('Furan','Furan','c1ccoc1',['organic','heterocyclic'],'Dị vòng 5 cạnh chứa oxygen.','Độc'),
 ('Acetamide','Acetamide','CC(N)=O',['organic','amide'],'Amide đơn giản.',None),
 ('Aspirin','Aspirin (acetylsalicylic acid)','CC(=O)Oc1ccccc1C(O)=O',['organic','ester','carboxylic_acid','drug'],'Thuốc giảm đau, hạ sốt.',None),
 ('Paracetamol','Paracetamol','CC(=O)Nc1ccc(O)cc1',['organic','amide','phenol','drug'],'Thuốc hạ sốt, giảm đau phổ biến.',None),
 ('Caffeine','Caffeine','Cn1cnc2c1c(=O)n(C)c(=O)n2C',['organic','heterocyclic','alkaloid'],'Chất kích thích trong cà phê, trà.',None),
 ('Nicotine','Nicotine','CN1CCC[C@H]1c1cccnc1',['organic','heterocyclic','alkaloid'],'Alkaloid trong thuốc lá, gây nghiện.','Độc'),
 ('Menthol','Menthol','CC(C)[C@@H]1CC[C@@H](C)C[C@H]1O',['organic','alcohol'],'Tạo cảm giác mát của bạc hà.',None),
 ('Vanillin','Vanillin','COc1cc(C=O)ccc1O',['organic','aldehyde','phenol'],'Hương vani.',None),
 ('Cinnamaldehyde','Cinnamaldehyde','O=C/C=C/c1ccccc1',['organic','aldehyde'],'Mùi quế.',None),
 ('Limonene','Limonene','CC1=CC[C@@H](CC1)C(C)=C',['organic','terpene'],'Mùi vỏ cam, chanh.',None),
 ('Ferrocene','Ferrocene','[cH-]1cccc1.[cH-]1cccc1.[Fe+2]',['organometallic','coordination'],'Hợp chất cơ kim “bánh mì kẹp” kinh điển.',None),
 ('cis-2-Butene','cis-But-2-ene','C/C=C\\C',['organic','alkene','stereoisomer'],'Đồng phân hình học cis của but-2-ene.','Dễ cháy'),
 ('trans-2-Butene','trans-But-2-ene','C/C=C/C',['organic','alkene','stereoisomer'],'Đồng phân hình học trans của but-2-ene.','Dễ cháy'),
 ('Isobutane','Isobutane (2-methylpropane)','CC(C)C',['organic','alkane','constitutional_isomer'],'Đồng phân cấu tạo của butane.','Dễ cháy'),
 ('Dimethyl ether','Dimethyl ether','COC',['organic','ether','constitutional_isomer'],'Cùng công thức C₂H₆O với ethanol nhưng khác cấu tạo.','Dễ cháy')]:
    a(O,en,vi,smi,'molecule' if en!='Ferrocene' else 'coordination_complex',cls,'intermediate' if cls[1] not in('alkane','alcohol','carboxylic_acid','alkene') else 'basic',[],desc,warn=w)
# --- phân tử sinh học ---
for en,vi,smi,cls,desc in [
 ('Glucose','Glucose (đường nho)','OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O',['biomolecule','carbohydrate','monosaccharide'],'Sản phẩm của quang hợp; nguồn năng lượng của tế bào.'),
 ('Fructose','Fructose (đường quả)','OC[C@@]1(O)OC[C@@H](O)[C@@H](O)[C@@H]1O',['biomolecule','carbohydrate','monosaccharide'],'Đồng phân của glucose, ngọt nhất trong các loại đường.'),
 ('Sucrose','Saccharose (đường mía)','OC[C@H]1O[C@@](CO)(O[C@H]2O[C@H](CO)[C@@H](O)[C@H](O)[C@H]2O)[C@@H](O)[C@@H]1O',['biomolecule','carbohydrate','disaccharide'],'Đường mía; thủy phân tạo glucose và fructose.'),
 ('Lactose','Lactose (đường sữa)','OC[C@H]1O[C@@H](O[C@H]2[C@H](O)[C@@H](O)C(O)O[C@@H]2CO)[C@H](O)[C@@H](O)[C@H]1O',['biomolecule','carbohydrate','disaccharide'],'Đường trong sữa.'),
 ('Glycine','Glycine','NCC(O)=O',['biomolecule','amino_acid'],'Amino acid đơn giản nhất.'),
 ('Alanine','Alanine','C[C@H](N)C(O)=O',['biomolecule','amino_acid'],'Amino acid có nhóm methyl.'),
 ('Glutamic acid','Glutamic acid','N[C@@H](CCC(O)=O)C(O)=O',['biomolecule','amino_acid'],'Muối natri của nó là bột ngọt (mì chính).'),
 ('Cysteine','Cysteine','N[C@@H](CS)C(O)=O',['biomolecule','amino_acid'],'Amino acid chứa lưu huỳnh.'),
 ('Tryptophan','Tryptophan','N[C@@H](Cc1c[nH]c2ccccc12)C(O)=O',['biomolecule','amino_acid'],'Amino acid thiết yếu có vòng indole.'),
 ('Ascorbic acid','Vitamin C (ascorbic acid)','OC[C@H](O)[C@H]1OC(=O)C(O)=C1O',['biomolecule','vitamin'],'Vitamin C có nhiều trong cam, chanh.'),
 ('Retinol','Vitamin A (retinol)','CC1=C(/C=C/C(C)=C/C=C/C(C)=C/CO)C(C)(C)CCC1',['biomolecule','vitamin','lipid'],'Vitamin A, tốt cho mắt.'),
 ('Cholesterol','Cholesterol','CC(C)CCC[C@@H](C)[C@H]1CC[C@H]2[C@@H]3CC=C4C[C@@H](O)CC[C@]4(C)[C@H]3CC[C@]12C',['biomolecule','lipid','steroid'],'Steroid trong màng tế bào động vật.'),
 ('Palmitic acid','Palmitic acid','CCCCCCCCCCCCCCCC(O)=O',['biomolecule','lipid','fatty_acid'],'Acid béo no phổ biến trong dầu cọ.'),
 ('Oleic acid','Oleic acid','CCCCCCCC/C=C\\CCCCCCCC(O)=O',['biomolecule','lipid','fatty_acid'],'Acid béo không no trong dầu ô liu.'),
 ('Tripalmitin','Tripalmitin (chất béo)','CCCCCCCCCCCCCCCC(=O)OCC(COC(=O)CCCCCCCCCCCCCCC)OC(=O)CCCCCCCCCCCCCCC',['biomolecule','lipid','triglyceride'],'Một chất béo (triglyceride) điển hình.'),
 ('Adenine','Adenine','Nc1ncnc2[nH]cnc12',['biomolecule','nucleobase'],'Base nitơ A trong DNA, RNA.'),
 ('Thymine','Thymine','Cc1c[nH]c(=O)[nH]c1=O',['biomolecule','nucleobase'],'Base nitơ T, chỉ có trong DNA.'),
 ('Guanine','Guanine','Nc1nc2[nH]cnc2c(=O)[nH]1',['biomolecule','nucleobase'],'Base nitơ G, bắt cặp với C.'),
 ('Cytosine','Cytosine','Nc1cc[nH]c(=O)n1',['biomolecule','nucleobase'],'Base nitơ C, bắt cặp với G.'),
 ('Uracil','Uracil','O=c1cc[nH]c(=O)[nH]1',['biomolecule','nucleobase'],'Base nitơ U, thay T trong RNA.'),
 ('Adenosine triphosphate','ATP','Nc1ncnc2c1ncn2[C@@H]1O[C@H](COP(O)(=O)OP(O)(=O)OP(O)(O)=O)[C@@H](O)[C@H]1O',['biomolecule','nucleotide'],'“Đồng tiền năng lượng” của tế bào.')]:
    a(B,en,vi,smi,'biomolecule',cls,'intermediate',[],desc)
# --- polymer: lưu đơn vị lặp (monomer) ---
for en,vi,mono,rep,desc in [('Polyethylene','Polyethylene (PE)','C=C','(C2H4)n','Túi nilon, chai nhựa; trùng hợp từ ethylene.'),('Polypropylene','Polypropylene (PP)','CC=C','(C3H6)n','Hộp nhựa, sợi; trùng hợp từ propylene.'),('Polyvinyl chloride','Poly(vinyl chloride) (PVC)','C=CCl','(C2H3Cl)n','Ống nước, vỏ dây điện.'),('Polystyrene','Polystyrene (PS)','C=Cc1ccccc1','(C8H8)n','Xốp cách nhiệt, hộp đựng thức ăn.'),('Teflon','Teflon (PTFE)','FC(F)=C(F)F','(C2F4)n','Lớp chống dính chảo.'),('Nylon-6,6','Nylon-6,6','O=C(O)CCCCC(=O)O.NCCCCCCN','(C12H22N2O2)n','Tơ tổng hợp; trùng ngưng từ adipic acid và hexamethylenediamine.'),('Natural rubber','Cao su thiên nhiên','C=CC(C)=C','(C5H8)n','Polymer của isoprene.'),('Starch','Tinh bột','OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O','(C6H10O5)n','Polymer của glucose; iodine làm tinh bột hóa xanh tím.'),('Cellulose','Cellulose','OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O','(C6H10O5)n','Thành phần chính của thành tế bào thực vật, gỗ, bông.')]:
    D.append(dict(f=P,en=en,vi=vi,smi=None,mono=mono,rep=rep,et='polymer',cls=['polymer'],lv='intermediate',tags=['polymer'],desc=desc,disp=rep.replace('n','ₙ'),warn=None))

def hill(m):
    from collections import Counter
    c=Counter()
    for at in Chem.AddHs(m).GetAtoms(): c[at.GetSymbol()]+=1
    keys=((['C']+(['H'] if c['H'] else [])) if 'C' in c else [])+sorted(k for k in c if not('C' in c and k in('C','H')))
    return ''.join(k+(str(c[k]) if c[k]>1 else '') for k in keys), sum(c.values()), sum(v for k,v in c.items() if k!='H')
recs={};ids=set();now=datetime.date.today().isoformat();errors=[]
import re
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
for d in D:
    rid='local:'+slug(d['en'])
    assert rid not in ids, rid; ids.add(rid)
    r={'id':rid,'name':d['en'],'name_vi':d['vi'],'formula':None,'formula_display':d.get('disp'),'entity_type':d['et'],'classification':d['cls'],
       'identifiers':{'pubchem_cid':None,'canonical_smiles':None,'isomeric_smiles':None,'inchi':None,'inchikey':None},
       'properties':{'molecular_weight':None,'formal_charge':None,'atom_count':None,'heavy_atom_count':None},
       'structures':{'2d_available':False,'3d_available':None},
       'source':{'provider':'Sổ ôn tập (tự soạn)','verified':'rdkit-computed','retrieved_at':now,'source_url':'https://pubchem.ncbi.nlm.nih.gov/#query='+d['en'].replace(' ','%20')},
       'educational':{'level':d['lv'],'description':d['desc'],'tags':d['tags'],'safety':d.get('warn')}}
    smi=d.get('smi')
    if d['et']=='polymer':
        r['formula']=d['rep'];r['polymer']={'repeat_unit':d['rep'],'monomer_smiles':d['mono']};r['source']['verified']='curated'
        m=Chem.MolFromSmiles(d['mono'])
        if m is None: errors.append(('monomer',d['en']))
        else: r['structures']['2d_available']=True; r['identifiers']['isomeric_smiles']=Chem.MolToSmiles(m)
    else:
        m=Chem.MolFromSmiles(smi)
        if m is None: errors.append(('smiles',d['en'],smi)); r['source']['verified']='unverified'
        else:
            f,ac,hac=hill(m)
            r['formula']=f;r['identifiers']['isomeric_smiles']=Chem.MolToSmiles(m);r['identifiers']['canonical_smiles']=Chem.MolToSmiles(m,isomericSmiles=False)
            try:
                r['identifiers']['inchikey']=Chem.MolToInchiKey(m) or None
            except Exception: pass
            r['properties'].update(molecular_weight=round(Descriptors.MolWt(m),3),formal_charge=Chem.GetFormalCharge(m),atom_count=ac,heavy_atom_count=hac)
            r['structures']['2d_available']=True
    recs.setdefault(d['f'],[]).append(r)
# trùng InChIKey trong cùng file (HCl có ở 2 file là cố ý: khí và dung dịch)
cat={'school-chemistry':'Đơn chất và chất cơ bản trong SGK','inorganic':'Hợp chất vô cơ: oxide, hydride, khí','acids-bases-salts':'Acid, base và muối','organic':'Hợp chất hữu cơ','biomolecules':'Phân tử sinh học','polymers':'Polymer (lưu đơn vị lặp)'}
idx={'dataset':'learning-chemistry','version':'1.0.0','generated':now,'schema':'Learning chemical record v1 (PRD mục 4)','files':[{'file':k+'.json','category':k,'title':cat[k],'count':len(v)} for k,v in recs.items()],'total':sum(len(v) for v in recs.values())}
for k,v in recs.items(): json.dump({'category':k,'version':'1.0.0','records':v},open(os.path.join(OUT,k+'.json'),'w'),ensure_ascii=False,indent=0)
json.dump(idx,open(os.path.join(OUT,'index.json'),'w'),ensure_ascii=False,indent=1)
json.dump({'name':'Learning – Educational Chemical Knowledge Base','version':'1.0.0','layers':['local JSON','IndexedDB cache','PubChem PUG REST'],'notes':['Công thức, khối lượng mol, điện tích, số nguyên tử và SMILES chuẩn được RDKit tính từ SMILES do người soạn nhập.','CID PubChem chưa được xác minh nên để null; liên kết nguồn là trang tìm kiếm PubChem.','NaCl và các chất ion được đánh dấu ionic_compound: ở thể rắn là tinh thể ion, không phải phân tử riêng lẻ.','Polymer lưu đơn vị lặp và monomer; không có khối lượng mol xác định.'],'rdkit':__import__('rdkit').__version__,'generated':now},open(os.path.join(OUT,'metadata.json'),'w'),ensure_ascii=False,indent=1)
# đối chiếu với công thức RDKit (bỏ điện tích)
import re as _re
for v in recs.values():
    for r in v:
        smi=r['identifiers']['isomeric_smiles']
        if r['entity_type']!='polymer' and smi:
            rf=_re.sub(r'[+-]\d*$','',R.CalcMolFormula(Chem.MolFromSmiles(smi)))
            from collections import Counter
            def cnt(f): 
                c=Counter()
                for el,n in _re.findall(r'([A-Z][a-z]?)(\d*)',f): c[el]+=int(n or 1)
                return c
            assert cnt(rf)==cnt(r['formula']),(r['id'],rf,r['formula'])
print('records',idx['total'],{k:len(v) for k,v in recs.items()},'errors',errors)
# Gói dữ liệu cho trang (bản 1 file và trình xem claude.ai không đọc được file JSON rời)
allr=[r for v in recs.values() for r in v]
js='/* Sinh tự động từ data/chemistry/*.json bởi tools/chem_build.py – đừng sửa tay. */\nwindow.CHEM_DB='+json.dumps({'meta':json.load(open(os.path.join(OUT,'metadata.json'))),'index':idx,'records':allr},ensure_ascii=False,separators=(',',':'))+';\n'
open(os.path.join(os.path.dirname(__file__),'..','hoachat-data.js'),'w').write(js)
print('hoachat-data.js',len(js))
