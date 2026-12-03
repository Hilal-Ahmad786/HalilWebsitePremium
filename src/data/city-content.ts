// Editorial city content (reviewed 2026-12-03). Merged over the base city data in cities.ts.
export interface CityContent { metaTitle: string; metaDescription: string; intro: string; districts: string[]; sections: { title: string; content: string }[]; faqs: { question: string; answer: string }[] }
export const cityContent: Record<string, CityContent> = {
  "adana": {
    "metaTitle": "Adana Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "Adana’da hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e ulaşın.",
    "intro": "Adana’da aracın Seyhan’daki bir otoparkta mı, Sarıçam’da bir işletmede mi, yoksa Ceyhan’da mı bulunduğunu ilk görüşmede belirtin. Hasarlı, kazalı, pert, hurda ve çekme belgeli aracınızı mevcut hâliyle değerlendirebiliriz. Biz fotoğraflarla ön görüşme yapıyor, ücretsiz ekspertizde son bedeli ve teslim kapsamını netleştiriyoruz. Araban Nakit’e başvurmak için aracın bütün teknik ayrıntılarını bilmeniz gerekmez. Elinizdeki belgeyi, anahtarın kimde olduğunu ve aracı kimin göstereceğini öğrenerek başlayın. Kayıt sahibi şehir dışındaysa belge ve temsil hazırlığını ayrıca konuşalım; randevuyu hazır olan bilgiler üzerinden birlikte düzenleyelim, eksik konuları baştan belirleyelim.",
    "districts": [
      "Seyhan",
      "Yüreğir",
      "Çukurova",
      "Sarıçam",
      "Ceyhan",
      "Kozan",
      "İmamoğlu",
      "Karaisalı",
      "Karataş",
      "Yumurtalık",
      "Pozantı",
      "Aladağ",
      "Feke",
      "Saimbeyli",
      "Tufanbeyli"
    ],
    "sections": [
      {
        "title": "Adana’da hasarlı ve kazalı araç için konumdan başlayın",
        "content": "Seyhan’da başvuru yapan kişiyle Yüreğir’de bekleyen araç farklı yerlerde olabilir. Hasarlı veya kazalı aracın açık konumunu, güncel fotoğraflarını ve aracı gösterecek kişiyi paylaşın. Kaza sonrası başka işletmeye götürüldüyse eski adresi kullanmayın. Biz ön teklifi gönderdiğiniz bilgiyle hazırlıyor, ücretsiz ekspertizde görülebilen durumu değerlendiriyoruz. Kapı veya kaput açılamıyorsa fotoğraf için zorlamanız gerekmez. Güvenle görüntülenebilen kabin, genel gövde ve hasar ayrıntısını birlikte gönderebilirsiniz. Bildiğiniz kilometre yaklaşık ise belirtin. İnceleme saatini anahtara erişebilen kişinin programıyla eşleştirelim. Son bedeli konuşurken teslimde verilecek bütünlüğün de belli olması yararlıdır. Yeni belge veya fotoğraf geldiğinde görüşmeyi aynı güncel bilgilerle sürdürebiliriz. Sarıçam’daki Adana Hacı Sabancı OSB içinde bulunan bir araç için işletmenin kapı konumunu da isteyin."
      },
      {
        "title": "Adana’da pert ve ağır hasarlı araçta güncel bütünlük",
        "content": "Pert diye anılan aracın önceki raporu ve mevcut kaydı birlikte ele alınır. Ağır hasarlı araç Sarıçam’da bir işletmede duruyorsa, ekspertiz için gerçek giriş noktasını öğrenin. Aracın bazı aksamı sökülmüş ve farklı yerde tutulmuş olabilir; teslimde hangilerinin verileceği son bedelde belirlenir. Eski fotoğraftaki bütünlüğü bugünkü durumla aynı varsaymayın. Biz ücretsiz inceleme sonucunu ve mevcut belgeyi değerlendirerek uygun hazırlığı konuşuruz. Kayıt sahibi başka şehirdeyse yetkili kişinin resmî işlem hazırlığı noterle teyit edilir. Rapor veya evrak eksikliği varsa görüşmeye başlarken belirtmeniz yeterlidir. Anlaşma, bu eksiklerin kendiliğinden tamamlandığı anlamına gelmez. Noter ve teslim randevusunu bütün hazırlıklar açıklığa kavuşunca birlikte düzenleriz."
      },
      {
        "title": "Adana’da hurda ve çekme belgeli araçta evrakı ayırın",
        "content": "Kozan’da veya Karaisalı’da uzun zamandır kullanılmayan aracın dış görünüşü resmî statüsünü göstermez. Günlük dilde hurda demekle hurda kaydı bulunması farklıdır. Çekme belgesi de ayrı bir kayıt durumuna ilişkindir. İlk görüşmede mevcut evrakı ve kayıt sahibini belirtin. Devre uygun aracın noter hazırlığıyla hurdaya ayırma yolundaki yetkili teslim ve kayıt kapatma şartları ayrı değerlendirilir. Hangi yolun uygulanacağı ilgili işlem yerinden teyit edilir. Biz ön teklif verirken aracın kime, hangi kayıtla ve hangi evrak karşılığında verileceğini netleştirmenizi isteriz. Anahtarın yerini ve belgeye kimin ulaşabildiğini de öğrenin. Bilinmeyen kayıt bilgisini tahmin ederek kesinleştirmeniz gerekmez; eksik konuyu birlikte belirleyebiliriz."
      },
      {
        "title": "Adana’da yanık, sel, dolu ve mekanik arızalı araçlar",
        "content": "Yanık araçta etkilendiğini bildiğiniz alanları, sel hasarında bilinen olay bilgisini paylaşın. Dolu hasarı için genel gövde görüntülerine yakın planları ekleyin. Hiçbir hasar türünü yalnızca Adana’da bulunmasına bakarak varsaymıyoruz. Motor ve şanzıman arızalı araçta son bilinen çalışma ve hareket durumunu soruyoruz; yeniden deneme yapmanız gerekmez. Çukurova’daki kapalı otoparkta giriş yüksekliği, Ceyhan’daki bir işletmede ise kapı ve erişim saati taşıma hazırlığına eklenebilir. Teknik rapor varsa gönderin, yoksa bildiğiniz belirtilerle başlayın. Erişilemeyen bölümleri zorlamadan görülebilen durumu aktarabilirsiniz. Son teklifi ücretsiz ekspertiz ve teslim kapsamıyla birlikte konuşuruz. Sökülmüş aksamın nerede tutulduğunu da önceden öğrenmeniz faydalıdır."
      },
      {
        "title": "Adana’da çevre ilçelerden çekici ve noter hazırlığı",
        "content": "Pozantı veya Yumurtalık’taki aracın konumunu mahalle ve giriş noktasıyla gönderin. Merkezdeki kayıt sahibinin programıyla araç başındaki kişinin uygun saati ayrı düzenlenebilir. Yol ve erişim görülmeden kesin varış süresi taahhüt etmiyoruz. Ön değerlendirme ve ücretsiz ekspertizden sonra anlaşma sağlanırsa belgeye uygun noter hazırlığına geçilir. Alımı yapılan aracın gerekli çekici masrafını ve noter satışındaki noter masrafını biz karşılıyoruz. Kapsamdaki satışta bedel devir öncesi güvenli sisteme aktarılır, noter devriyle satıcıya geçer. Aynı gün ödeme tamamlanan noter işlemi sonrasında sunulur. WhatsApp üzerinden fotoğrafları, marka-model ve mevcut kayıt bilgisini iletin. Son görüşmede anahtarı ve teslim kapsamını tekrar netleştirelim; randevuyu hazır koşullara göre oluşturalım."
      }
    ],
    "faqs": [
      {
        "question": "Araç Ceyhan’da, ben Seyhan’dayım; nereden başlayayım?",
        "answer": "Aracın güncel fotoğraflarını ve konumunu gönderin. İncelemeyi gösterecek kişinin uygunluğunu ayrıca öğrenelim."
      },
      {
        "question": "Sarıçam’da işletme içinde duran araç için ne gerekli?",
        "answer": "İşletme kapısının konumu, anahtar ve giriş saati başlangıç için yararlıdır. Belge hazırlığını kayıt sahibiyle ayrıca yürütürüz."
      },
      {
        "question": "Çalışmayan aracı bulunduğu yerde inceler misiniz?",
        "answer": "Ücretsiz ekspertizi mevcut konuma göre planlayabiliriz. Yeni bir çalıştırma denemesi yapmanız gerekmez."
      },
      {
        "question": "Pert araca ilişkin rapor yoksa başvurabilir miyim?",
        "answer": "Bildiğiniz durum ve fotoğraflarla ön görüşme yapılabilir. Resmî kayıt ve işlem şartları belge hazırlığında teyit edilir."
      }
    ]
  },
  "ankara": {
    "metaTitle": "Ankara Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "Ankara’da hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e ulaşın.",
    "intro": "Ankara’da aracı OSTİM’de bir işletmede bekleyen kişiyle Polatlı’da bir avluda aracı bulunan kişinin hazırlığı farklı olabilir. Biz hasarlı, kazalı, pert, hurda ve çekme belgeli araç için önce güncel fotoğrafları ve gerçek konumu öğreniyoruz. Araban Nakit’e başvururken marka-model, mevcut belge ve anahtar bilgisiyle başlayabilirsiniz. Ücretsiz ekspertizde son bedeli konuşur, resmî işlem ve teslim kapsamını birlikte netleştiririz. Kayıt sahibi Çankaya’dayken araç Sincan’da olabilir; aracı gösterecek kişiyle noter hazırlığını yapacak kişiyi ayrı belirleyelim. Randevuyu araç ve belgeye erişim durumuna göre oluşturalım, eksik bilgileri baştan konuşalım.",
    "districts": [
      "Çankaya",
      "Keçiören",
      "Yenimahalle",
      "Mamak",
      "Altındağ",
      "Etimesgut",
      "Sincan",
      "Gölbaşı",
      "Pursaklar",
      "Polatlı",
      "Kahramankazan",
      "Akyurt",
      "Çubuk",
      "Elmadağ",
      "Beypazarı",
      "Haymana",
      "Kızılcahamam",
      "Şereflikoçhisar",
      "Nallıhan",
      "Ayaş",
      "Bala",
      "Kalecik",
      "Güdül",
      "Çamlıdere",
      "Evren"
    ],
    "sections": [
      {
        "title": "Ankara’da hasarlı ve kazalı araç için sanayi içindeki konum",
        "content": "Hasarlı araç OSTİM’de bir işletmedeyse bölge adı yerine gerçek giriş kapısının konumunu paylaşın. Kazalı aracı gösterecek kişinin uygun saati ve anahtara erişimi ücretsiz ekspertiz hazırlığına eklenir. Genel gövde görüntülerini hasarlı alanın yakın planıyla birlikte gönderin. Biz fotoğraflarla ön değerlendirme yapıyor, son bedeli yerinde görülen durum üzerinden netleştiriyoruz. Eski fotoğraf başka bir işletmede çekildiyse bugünkü konumu da belirtin. Sincan’da duran araç için kayıt sahibinin ayrıca gelmesi gerekip gerekmediğini resmî hazırlıkta konuşuruz. Bilmediğiniz teknik ayrıntıyı tahmin etmek yerine eksik olduğunu söyleyin. İnceleme sırasında görülemeyen alanlar not edilir. Son teklifin hangi bütünlüğe ve teslim kapsamına dayandığını birlikte belirleyelim. Yeni fotoğraf veya rapor varsa görüşmeye ekleyebilirsiniz."
      },
      {
        "title": "Ankara’da pert ve ağır hasarlı araçta rapor ve kayıt",
        "content": "Pert sözcüğü günlük anlatımda farklı durumlar için kullanılabilir; varsa rapordaki tespiti ve mevcut tescil bilgisini ayrı paylaşın. Ağır hasarlı araç Yenimahalle’de bir işletmede bekliyorsa sökülmüş aksamın nerede bulunduğunu öğrenin. Son bedeli teslimde verilecek kapsamla birlikte belirlemek önemlidir. Biz ücretsiz ekspertiz sonrası güncel bütünlüğü değerlendiriyoruz. Kayıt sahibi Gölbaşı’nda veya şehir dışındaysa ilk görüşmeyi fotoğraflarla başlatabilirsiniz. Resmî işlemi temsilci yapacaksa gerekli yetki noterle teyit edilir. Hasar raporu tek başına satışın bütün evrakını karşılamaz. Eksik belge veya bilinen işlem kısıtı varsa baştan söyleyin. Uygun hazırlık netleşince anlaşma, noter ve teslim aşamalarını birlikte sıraya koyabiliriz. Önceki değerlendirmeden sonra değişen durumları ayrıca anlatmanız yararlıdır."
      },
      {
        "title": "Ankara’da hurda ve çekme belgeli araçta kayıt durumunu öğrenin",
        "content": "Polatlı’da uzun süredir park hâlinde duran aracın eski görünmesi resmî hurda kaydını kanıtlamaz. Çekme belgesi ise hurda belgesinden farklıdır. Başvuruda mevcut evrakın türünü, kayıt sahibini ve belgeye kimin eriştiğini belirtin. Devre uygun aracın noter satışıyla hurdaya ayırma yolundaki resmî teslim hazırlığı ayrı ele alınır. İlgili yetkili teslim ve kayıt kapatma şartları araç özelinde teyit edilir. Biz teklif verirken aracın kime, hangi kayıtla ve hangi evrak karşılığında teslim edileceğini netleştirmenizi isteriz. Belge kayıpsa ilgili işlem yerinden tamamlama adımı öğrenilir. Motorun çalıştığı bilgisi taşımanın kayda uygunluğunu tek başına açıklamaz. İnceleme ve teslim hazırlığını mevcut duruma göre birlikte yapalım."
      },
      {
        "title": "Ankara’da yanık, sel, dolu ve motor-şanzıman arızalı araç",
        "content": "Yanık araçta bildiğiniz etkilenen alanları fotoğraflarla gösterin; erişilemeyen bölümü zorlamayın. Sel hasarında bilinen suya maruz kalma bilgisini ve varsa raporu paylaşın. Dolu hasarı için genel gövde görüntüleriyle yakın planları birlikte gönderebilirsiniz. Motor veya şanzıman arızasında çalışma ve hareket bilgisini ayrı soruyoruz. Yeni çalıştırma denemesi yapmanız gerekmez. Etimesgut’taki kapalı otoparkın giriş yüksekliğiyle Akyurt’taki işletmenin giriş saati farklı hazırlıklar gerektirebilir. Hasar geçmişini ilçeden veya mevsimden çıkarmadan aracın kendi durumuna bakıyoruz. Teknik tespit kesin değilse belirtileri anlatabilirsiniz. Son teklifi ücretsiz ekspertizde görülen bütünlük ve teslim kapsamıyla netleştiririz. Anahtarın kimde olduğu ve sökülmüş aksamın konumu da görüşmeye eklenir."
      },
      {
        "title": "Ankara’da merkez ve çevre ilçelerde satış takvimini düzenleme",
        "content": "Çankaya’dan görüşmeyi yürütürken Sincan’daki aracı yerinde erişebilen kişi gösterebilir. Önce inceleme saati, sonra kayıt sahibinin veya yetkili temsilcinin noter hazırlığı düzenlenir. Beypazarı veya Şereflikoçhisar’daki araç için açık konum görülmeden kesin varış süresi vermiyoruz. Anlaşma ve devre uygunluk netleşince resmî işleme geçilir. Alımı yapılan aracın gerekli çekici masrafı ve noter satışının noter masrafı bize aittir. Kapsamdaki işlemde bedel devirden önce Güvenli Ödeme Sistemi’ne aktarılır, noter devriyle satıcıya geçer. Aynı gün ödeme işlem tamamlandıktan sonra sunulur. WhatsApp’tan görüntüleri, marka-model ve mevcut evrak bilgisini gönderin; herkesin görevini ve teslim kapsamını birlikte belirleyelim. Son randevu öncesinde adresi yeniden teyit edin."
      }
    ],
    "faqs": [
      {
        "question": "OSTİM’deki araç için hangi konum bilgisi yeterli?",
        "answer": "İşletmenin araç girişini ve uygun saatini paylaşın. Anahtarı tutan kişiyi de belirtin."
      },
      {
        "question": "Polatlı’daki araç için Çankaya’dan görüşebilir miyim?",
        "answer": "Evet, fotoğrafla ön değerlendirme isteyebilirsiniz. İncelemeyi yerinde gösterecek kişiyi ayrıca belirleyelim."
      },
      {
        "question": "Motor veya şanzıman arızalı araç değerlendiriliyor mu?",
        "answer": "Mevcut durumu ve bilinen son hareket bilgisiyle başvurabilirsiniz. Yeni bir deneme yapmanız gerekmez."
      },
      {
        "question": "Çekme belgeli araçta yetkili kişi gelemiyorsa ne olur?",
        "answer": "Temsil ve gerekli belge şartları noterle önceden teyit edilir. Anahtarı olan kişinin satış yetkisi bulunduğu varsayılmaz."
      }
    ]
  },
  "antalya": {
    "metaTitle": "Antalya Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "Antalya’da hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e ulaşın.",
    "intro": "Antalya’da Muratpaşa’daki adresinizle Alanya’da veya Kumluca’da bekleyen aracın konumu aynı olmayabilir. Biz hasarlı, kazalı, pert, hurda ve çekme belgeli aracınızı değerlendirmeye gerçek yerini öğrenerek başlıyoruz. Güncel fotoğrafları, marka-model ve mevcut belge bilgisini Araban Nakit’e gönderin. Ücretsiz ekspertizle son bedeli netleştirirken araca kimin erişebildiğini de konuşuruz. Sahildeki ilçelerden iç kesimdeki Korkuteli veya Elmalı’ya kadar farklı konumlarda aynı taşıma koşulunu varsaymıyoruz. Önce açık konum ve giriş bilgisiyle hazırlık yapalım; sonra belgeye uygun resmî işlem ve teslim randevusunu birlikte oluşturalım. Eksik bilgileri baştan belirtmeniz yeterlidir.",
    "districts": [
      "Muratpaşa",
      "Kepez",
      "Konyaaltı",
      "Aksu",
      "Döşemealtı",
      "Serik",
      "Manavgat",
      "Alanya",
      "Gazipaşa",
      "Kemer",
      "Kumluca",
      "Finike",
      "Demre",
      "Kaş",
      "Korkuteli",
      "Elmalı",
      "Akseki",
      "Gündoğmuş",
      "İbradı"
    ],
    "sections": [
      {
        "title": "Antalya’da hasarlı ve kazalı araçta bulunduğu yerde değerlendirme",
        "content": "Kepez’de bir işletmede bekleyen hasarlı araç için işletmenin gerçek araç girişini öğrenin. Kazalı araç başka ilçeye götürüldüyse son konumu ve güncel görüntüleri paylaşın. Biz fotoğrafla ön değerlendirme yaptıktan sonra ücretsiz ekspertizle son bedeli netleştiriyoruz. Genel gövde görüntülerini hasarlı alanların yakın planıyla tamamlayabilirsiniz. Konyaaltı’ndaki kapalı otoparkta giriş yüksekliği veya erişim saati önemli olabilir. Aracı gösterecek kişinin anahtara ulaşabildiğini randevu öncesinde teyit edin. Elinizde rapor varsa ekleyin; olmayan bilgiyi tahmin ederek kesinleştirmeyin. Eski fotoğrafın tarihini belirtmek mevcut durumla karışmasını önler. İnceleme sırasında görülemeyen alanlar ayrıca konuşulur. Son teklifle teslimde verilecek bütünlüğü aynı görüşmede birlikte belirleyelim. Yeni gelişme olduğunda bilgileri güncelleyin. Döşemealtı’ndaki Antalya OSB içinde bekleyen bir araç için işletmenin giriş saatini ayrıca paylaşabilirsiniz."
      },
      {
        "title": "Antalya’da pert ve ağır hasarlı aracın güncel dosyası",
        "content": "Manavgat’taki bir aracın eski raporuyla bugünkü bütünlüğü farklı olabilir. Pert veya ağır hasarlı araçta rapordaki tespiti, tescil bilgisini ve teslim kapsamını ayrı inceliyoruz. Sökülmüş aksam varsa nerede durduğunu ve araçla verilip verilmeyeceğini öğrenin. Biz son bedeli ücretsiz ekspertiz ve güncel durum üzerinden belirliyoruz. Kayıt sahibi başka şehirdeyse görüşmeyi fotoğraflarla başlatabilir; aracı yerinde erişebilen kişi gösterebilir. Resmî işlemi yapacak kişinin yetkisi noterle ayrıca teyit edilir. Anlaşma sonrasında eksik evrak veya kayıt kısıtı ortaya çıkmaması için bilinen konuları baştan anlatın. Randevuyu mevcut hazırlığa göre birlikte oluşturalım. Hasar dosyasını satışa ilişkin bütün belgelerin yerine geçen bir evrak gibi değerlendirmemek yararlıdır."
      },
      {
        "title": "Antalya’da hurda ve çekme belgeli araç için belge kontrolü",
        "content": "Alanya’da veya Finike’de uzun zamandır kullanılmayan araca günlük dilde hurda denmesi resmî kaydını göstermez. Çekme belgesiyle hurda belgesi aynı değildir. Mevcut evrakın türünü, kayıt sahibini ve varsa işlem kısıtını ilk görüşmede belirtin. Devre uygun araçta noter satışı hazırlanır; resmî hurdaya ayırma için ilgili yetkili teslim ve kayıt kapatma yolu ayrıca teyit edilir. Aracın kime ve hangi belge karşılığında verileceğini anlaşmadan önce netleştirin. Bizim satın alma değerlendirmemiz yetkili teslim belgesinin yerine geçmez. Siz araç başında değilseniz belgeye ulaşabilen kişiden bilgi isteyebilirsiniz. Belge kaybını son güne bırakmadan söyleyin. İnceleme ve resmî hazırlığı mevcut kayda uygun biçimde birlikte planlayalım."
      },
      {
        "title": "Antalya’da yanık, sel, dolu ve motor-şanzıman arızası",
        "content": "Sel hasarında suya maruz kalma bilgisini ve varsa raporu paylaşın; kıyıda bulunmak böyle bir geçmişi tek başına göstermez. Yanık aracın etkilendiğini bildiğiniz bölümlerini güvenle görüntüleyin. Dolu hasarı için genel gövde görüntüsünü yakın planlarla tamamlayın. Motor ve şanzıman arızalı araçta son bilinen çalışma ve hareket durumunu ayrı aktarın. Yeniden deneme yapmanız gerekmez. Kemer’deki işletme veya Serik’teki avlu için anahtarın kimde olduğu ve çekici yaklaşımı da görüşmeye eklenir. Hasarı ilçenin adına veya geçmiş olaylara göre varsaymıyoruz. Mevcut bütünlüğü ücretsiz ekspertizle inceliyoruz. Teknik teşhis kesinleşmediyse belirtileri anlatmanız yeterlidir. Son bedeli ve teslim kapsamını güncel bilgi üzerinden birlikte konuşalım; erişilemeyen alanı zorlamayın."
      },
      {
        "title": "Antalya’da uzak ilçeden inceleme, çekici ve noter planı",
        "content": "Kaş’taki araç için Muratpaşa’dan başvurabilirsiniz; ilk adım güncel fotoğraf ve açık konumu toplamaktır. Elmalı veya Korkuteli’ndeki aracın erişimi de kendi koşullarında değerlendirilir. Adresi görmeden kesin ulaşım süresi taahhüt etmiyoruz. Ücretsiz ekspertiz ve anlaşma sonrası devre uygunluk netleşince noter hazırlığı yapılır. Alımı gerçekleşen aracın gerekli çekici masrafını ve noter satışındaki noter masrafını biz karşılıyoruz. Kapsamdaki satışta bedel devir öncesi güvenli sisteme aktarılır, noter devriyle satıcıya geçer. Aynı gün ödeme işlem tamamlandıktan sonra sunulur. WhatsApp’tan güncel görüntü, marka-model ve evrak bilgisini gönderin. Aracı gösterecek kişiyle resmî işlemi yapacak kişinin programını birlikte düzenleyelim. Son randevu öncesinde konumu ve anahtar bilgisini teyit edin."
      }
    ],
    "faqs": [
      {
        "question": "Alanya’daki araç için Muratpaşa’dan başvuru olur mu?",
        "answer": "Evet, görüşmeyi fotoğraflarla başlatabilirsiniz. Aracı yerinde gösterecek kişiyi ayrıca belirleyelim."
      },
      {
        "question": "Kaş veya Elmalı’daki araç için saat nasıl belirlenir?",
        "answer": "Açık konum ve erişim koşulları değerlendirildikten sonra randevu netleşir. İlçe adıyla tek başına süre taahhüdü vermiyoruz."
      },
      {
        "question": "Motoru çalışmayan araç için ön teklif alabilir miyim?",
        "answer": "Güncel fotoğraf ve bilinen son durumla değerlendirme isteyebilirsiniz. Yeni bir deneme yapmanız gerekmez."
      },
      {
        "question": "Çekme belgesi olan araçta noter hazırlığı nasıl yapılır?",
        "answer": "Mevcut kayıt ve devre uygunluk teyit edilir. Kimlik, tescil ve varsa temsil belgeleri noterle netleştirilir."
      }
    ]
  },
  "bursa": {
    "metaTitle": "Bursa Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "Bursa’da hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e ulaşın.",
    "intro": "Bursa’da satış görüşmesine başlamadan aracın Nilüfer’de bir işletmede mi, İnegöl’de mi, yoksa farklı bir ilçede mi olduğunu belirleyin. Hasarlı, kazalı, pert, hurda ve çekme belgeli araç için ilk değerlendirmeyi fotoğraflarla yapıyoruz. Siz Osmangazi’de yaşarken aracınız başka yerde bekliyorsa aracı gösterecek kişinin uygunluğunu öğrenebilirsiniz. Biz ücretsiz ekspertiz sonrası son bedeli, belgeye uygun işlem yolunu ve teslim kapsamını birlikte netleştiriyoruz. Araban Nakit’e başvururken bilmediğiniz teknik ayrıntıları tahmin etmeniz gerekmez. Güncel görüntü ve mevcut kayıt bilgisiyle başlayın; inceleme ve noter hazırlığını erişim sağlayacak kişilerle ayrı düzenleyelim.",
    "districts": [
      "Osmangazi",
      "Nilüfer",
      "Yıldırım",
      "İnegöl",
      "Gemlik",
      "Mudanya",
      "Orhangazi",
      "İznik",
      "Karacabey",
      "Mustafakemalpaşa",
      "Yenişehir",
      "Kestel",
      "Gürsu",
      "Orhaneli",
      "Keles",
      "Büyükorhan",
      "Harmancık"
    ],
    "sections": [
      {
        "title": "Bursa’da hasarlı ve kazalı araç için işletme veya otopark bilgisi",
        "content": "Nilüfer’de bir işletmede bekleyen hasarlı aracın adresiyle araca ulaşılabilen giriş farklı olabilir. Kazalı araç için fotoğrafların yanında giriş konumunu ve anahtar bilgisini paylaşın. Genel gövde görüntülerini hasarlı bölümün yakın planlarıyla tamamlayın. Biz ön değerlendirmeden sonra ücretsiz ekspertizle son bedeli belirliyoruz. Önceki fotoğraflar başka bir yerde çekildiyse bugünkü durumu ayrıca anlatın. Yıldırım’daki bir otoparka taşınan araç için de adresi güncelleyin. Rapor bulunuyorsa görüşmeye ekleyebilirsiniz; bulunmadığını söylemeniz ilk değerlendirmeye engel değildir. Görmediğiniz alanları kesinleşmiş bilgiyle tarif etmeden ilerleyebilirsiniz. Aracı gösterecek kişinin uygun saati ve anahtara erişimi netleşince inceleme hazırlığını birlikte tamamlayalım. Teslimde verilecek aksamı da aynı görüşmede konuşalım. Nilüfer’deki Bursa OSB içinde bulunan bir araçta yalnız bölge adıyla yetinmeyin; işletme kapısını da belirtin."
      },
      {
        "title": "Bursa’da pert ve ağır hasarlı araçta teklif karşılaştırması",
        "content": "İnegöl’deki bir araç için eski görüntüden verilen bedelle yerinde inceleme sonrası verilen son teklif farklı bilgilere dayanabilir. Pert veya ağır hasarlı aracın mevcut raporunu, tescil durumunu ve güncel bütünlüğünü birlikte paylaşın. Biz son bedeli ücretsiz ekspertiz ve teslim kapsamıyla netleştiriyoruz. Sökmüş oldukları aksam araçtan ayrıysa nerede tutulduğunu öğrenin. Kapsamı kesinleşmeden teklifleri yalnız rakam üzerinden karşılaştırmayın. Kayıt sahibinin başka ilçede olması hâlinde ilk görüşmeyi fotoğraflarla yürütebilirsiniz. Resmî işlemi yapacak kişinin yetkisi noterle ayrıca teyit edilir. Mevcut evrak eksikse hangi adımın tamamlanacağını önce belirleyelim. Anlaşma sonrasında noter ve teslim randevusu hazır koşullara göre oluşturulur. Raporun tarihi ve sonradan değişen durumlar da değerlendirmeye eklenir."
      },
      {
        "title": "Bursa’da hurda ve çekme belgeli aracın işlem uygunluğu",
        "content": "Karacabey’de uzun süredir kullanılmayan aracın görünümüyle resmî kaydı aynı bilgi değildir. Hurda sözcüğü günlük anlatımda kullanılabilir; hurda kaydı belgeyle kontrol edilir. Çekme belgesi ise ayrı bir statüye ilişkindir. İlk görüşmede hangi evrakın mevcut olduğunu belirtin. Devre uygun aracın noter satışıyla hurdaya ayırma yolundaki yetkili teslim ve kayıt kapatma şartları birbirinden ayrılır. Uygulanacak yol araç özelinde teyit edilir. Biz satın alma değerlendirmesi yaparken teslimin hangi kayıtla, kime ve hangi evrak karşılığında gerçekleşeceğini netleştirmenizi isteriz. Anahtarın ve belgenin kimde olduğunu öğrenin. Belge kaybı varsa son güne bırakmadan bildirin; ilgili işlem yerinden tamamlanacak hazırlık sorulur. Bilmediğiniz durumu tahmin ederek kesinleştirmeniz gerekmez."
      },
      {
        "title": "Bursa’da yanık, sel, dolu ve motor-şanzıman arızalı araçlar",
        "content": "Yanık aracın etkilendiğini bildiğiniz alanlarını ve varsa raporu paylaşın. Sel hasarında bilinen suya maruz kalma bilgisini aktarın; dolu hasarı için gövdenin genel görünümünü yakın planlarla tamamlayın. Araç Gemlik’te veya Mudanya’da diye bir hasar geçmişi varsaymıyoruz. Motor veya şanzıman arızasında bildiğiniz son çalışma ve hareket durumunu ayrı anlatın. Yeni bir deneme yapmanız gerekmez. Kapalı otoparkta bekliyorsa giriş yüksekliğini, işletmedeyse yükleme alanını ve erişim saatini öğrenin. Teknik teşhis kesin değilse belirtileri söyleyerek başlayabilirsiniz. Ücretsiz ekspertizde mevcut bütünlük ve görülebilen alanlar değerlendirilir. Son bedeli teslim kapsamıyla birlikte konuşuruz. Sökülmüş aksam varsa araçla birlikte verilip verilmeyeceğini önceden belirtin."
      },
      {
        "title": "Bursa’da ilçe dışındaki araç için çekici ve noter düzeni",
        "content": "Osmangazi’deki kayıt sahibiyle İnegöl’deki aracın aynı anda aynı yerde olması ilk görüşme için gerekli değildir. Yerinde incelemeyi gösterecek kişiyi ve belgeye erişimi ayrı belirleyebiliriz. Orhaneli veya Mustafakemalpaşa’daki araç için açık konum görülmeden kesin ulaşım süresi vermiyoruz. Anlaşma sağlanıp devre uygunluk netleşince noter hazırlığına geçilir. Alımı gerçekleşen aracın gerekli çekici masrafını ve noter satışındaki noter masrafını biz karşılıyoruz. Kapsamdaki işlemde bedel devir öncesi güvenli sisteme aktarılır ve noter devriyle satıcıya geçer. Noter sonrası aynı gün ödeme sunuyoruz. WhatsApp’tan güncel görüntü, marka-model ve mevcut evrakı paylaşın; randevuyu bütün hazırlıklar netleşince birlikte oluşturalım. Araç yeri değişirse yeni konumu bize bildirin."
      }
    ],
    "faqs": [
      {
        "question": "İnegöl’deki araç için Osmangazi’den başvurabilir miyim?",
        "answer": "Evet, görüşmeyi fotoğraflarla başlatabiliriz. İncelemeyi yerinde gösterecek kişiyi ayrıca belirleyelim."
      },
      {
        "question": "Nilüfer’de işletmede bekleyen araç için hangi konum gerekli?",
        "answer": "Araç girişinin olduğu kapıyı ve uygun saati paylaşın. İşletme adı tek başına erişimi açıklamayabilir."
      },
      {
        "question": "Arızası nedeniyle yürümeyen araç için ne yapmalıyım?",
        "answer": "Güncel fotoğraf ve bilinen son durumu gönderin. Yeni çalıştırma denemesi yapmadan değerlendirme isteyebilirsiniz."
      },
      {
        "question": "Çekme veya pert kaydıyla satış hazırlığı nasıl yapılır?",
        "answer": "Mevcut tescil ve varsa ilgili rapor paylaşılır. İşlem uygunluğu ve gerekli yetki noterle teyit edilir."
      }
    ]
  },
  "diyarbakir": {
    "metaTitle": "Diyarbakır Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "Diyarbakır’da hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e yazın.",
    "intro": "Diyarbakır’da aracınız Bağlar’daki bir işletmede veya Bismil’de bir yakınınızın yanında bekliyor olabilir. Biz başvuruda sizin bulunduğunuz yerle aracın yerini ayrı öğreniyoruz. Hasarlı, kazalı, pert, hurda ve çekme belgeli araç için güncel fotoğraflarla ön değerlendirme yapabiliriz. Ücretsiz ekspertiz sonrası son bedeli ve teslim kapsamını birlikte konuşuruz. Araban Nakit’e ulaşırken anahtar, açık konum ve mevcut belge bilgisi başlangıç için yararlıdır. Kayapınar’dan görüşmeyi yürütüyor olsanız da incelemeyi araç başındaki kişi gösterebilir. Resmî işlemi kimin yapacağını ve hangi belgenin eksik olduğunu ayrıca belirleyip hazırlığa göre randevu oluşturalım.",
    "districts": [
      "Bağlar",
      "Kayapınar",
      "Yenişehir",
      "Sur",
      "Bismil",
      "Ergani",
      "Silvan",
      "Çınar",
      "Çermik",
      "Çüngüş",
      "Dicle",
      "Eğil",
      "Hani",
      "Hazro",
      "Kocaköy",
      "Kulp",
      "Lice"
    ],
    "sections": [
      {
        "title": "Diyarbakır’da hasarlı ve kazalı aracın son durumunu paylaşın",
        "content": "Yenişehir’deki hasarlı araç için fotoğrafların ne zamana ait olduğunu belirtin. Kazadan sonra başka işletmeye alınmışsa güncel konum ve bütünlük bilgisi gerekir. Biz genel görüntülerle hasar ayrıntılarını birlikte değerlendirir, ücretsiz ekspertizde son bedeli netleştiririz. Aracı bir yakınınız gösterecekse anahtarın onda olup olmadığını önceden öğrenin. Bağlar’daki iş yerinin farklı bir araç girişi varsa konumunu ekleyin. Kapı veya kaput açılamıyorsa görüntü için zorlamanız gerekmez. Elinizde rapor bulunuyorsa paylaşabilirsiniz; bulunmadığında da bildiğiniz durumla görüşmeye başlayabiliriz. Eksik veya yaklaşık teknik bilgiyi açıkça belirtin. İnceleme sırasında görülemeyen alanlar not edilir. Anlaşma aşamasında teslim edilecek güncel kapsamı birlikte belirleyelim. Diyarbakır OSB içindeki araç için bölge adının yanında işletmenin giriş kapısını da işaretleyin."
      },
      {
        "title": "Diyarbakır’da pert ve ağır hasarlı araçta belgeye dayalı görüşme",
        "content": "Pert olarak anlatılan aracın dosyadaki tespitiyle tescil bilgisi aynı şey değildir. Ağır hasarlı aracın varsa raporunu ve mevcut kayıt bilgisini birlikte istiyoruz. Ergani’deki bir işletmede duran araçta sökülen aksam farklı yerde tutuluyorsa son bedelden önce söyleyin. Teslimde hangi bütünlüğün verileceği anlaşmada belli olsun. Kayıt sahibinin şehir dışında olması ilk değerlendirmeyi engellemez; fotoğraf ve belge bilgisi uzaktan paylaşılabilir. Resmî işlemi yapacak kişinin yetkisi ise noterle teyit edilir. Sadece eski bir görüntüye verilen bedelle güncel inceleme sonrasındaki teklifi eşdeğer saymayın. Biz ön değerlendirme ve son teklif aşamalarını ayrı konuşuyoruz. Eksik evrakı tamamladıktan sonra uygun noter ve teslim hazırlığına birlikte geçebiliriz."
      },
      {
        "title": "Diyarbakır’da hurda ve çekme belgeli araç için kayıt hazırlığı",
        "content": "Çınar’da yıllardır bekleyen bir araç için hurda sözcüğü kullanılabilir; bu, resmî hurda kaydını kanıtlamaz. Çekme belgesi de hurda belgesi değildir. Mevcut evrakın türünü ve kayıt sahibini ilk görüşmede paylaşın. Biz aracın fiziki durumunu değerlendirdikten sonra belgeye uygun resmî hazırlığı ayrıca konuşuyoruz. Devre uygun araçta noter satışı hazırlanır. Hurdaya ayırma gerekiyorsa ilgili yetkili teslim ve kayıt kapatma şartları teyit edilir. Araç kime ve hangi belge karşılığında verilecek, teslim öncesinde açık olmalıdır. Belgeyi bulamıyorsanız kimde bulunduğunu öğrenmekle başlayın. İşlem kısıtı bildiğiniz bir konuysa randevu gününü beklemeden anlatın. Eksik hazırlığın hangi yolla tamamlanacağı ilgili işlem yerine sorulur."
      },
      {
        "title": "Diyarbakır’da yanık, su, dolu ve motor-şanzıman arızası",
        "content": "Yanık araçta bilinen yangın kapsamını fotoğraflarla paylaşın; güvenle erişilemeyen alanı zorlamayın. Sel hasarında olay bilgisi ve varsa rapor değerlendirmeye eklenir. Dolu hasarı için gövdenin genel görüntüsüyle ayrıntıları birlikte gönderebilirsiniz. Motor veya şanzıman arızasında çalışma ve hareket durumunu ayrı anlatın; tekrar denemeniz gerekmez. Silvan’daki araç avluda duruyorsa kapı ve yükleme alanını, Kayapınar’daki araç otoparktaysa giriş yüksekliğini öğrenin. İlçeden veya bölgesel olaylardan aracın hasar geçmişini çıkarmıyoruz. Her aracı kendi mevcut durumu üzerinden inceliyoruz. Teknik teşhis kesin değilse bildiğiniz belirtiler ilk görüşme için yeterlidir. Son bedeli ücretsiz ekspertiz ve teslim edilecek kapsamla birlikte netleştiririz. Anahtar bilgisini de önceden iletin."
      },
      {
        "title": "Diyarbakır’da araç başka ilçedeyse satış organizasyonu",
        "content": "Bismil’deki araç için Kayapınar’dan başvururken güncel fotoğrafları yerindeki kişiden isteyebilirsiniz. Açık konum ve erişim saatini öğrendikten sonra ücretsiz ekspertiz planlarız. Lice veya Çermik gibi farklı ilçelerde de adres görülmeden kesin varış süresi vermiyoruz. İnceleme ve anlaşma sonrasında devre uygunluk netleşirse noter hazırlığına geçilir. Alımını yaptığımız aracın gerekli çekici masrafı ve noter satışının noter masrafı bize aittir. Kapsamdaki işlemde bedel devir öncesi Güvenli Ödeme Sistemi’ne aktarılır ve noter devriyle satıcıya geçer. Aynı gün ödeme tamamlanan noter işlemi sonrası sunulur. WhatsApp’tan fotoğraf, marka-model ve evrak bilgisini paylaşın. Teslim kapsamını ve araca erişecek kişiyi randevu öncesinde yeniden teyit edelim."
      }
    ],
    "faqs": [
      {
        "question": "Bismil’deki araç için Kayapınar’dan görüşme yapabilir miyim?",
        "answer": "Evet, ilk değerlendirme fotoğrafla başlayabilir. Araç başındaki kişinin uygun saatini birlikte öğrenelim."
      },
      {
        "question": "Bağlar’da işletmedeki aracın hangi adresini göndereyim?",
        "answer": "Araç girişinin konumunu ve anahtar bilgisini paylaşın. Giriş izni gerekiyorsa inceleme öncesinde düzenleyelim."
      },
      {
        "question": "Motoru çalışmayan araca teklif alınır mı?",
        "answer": "Güncel görüntülerle mevcut durumunu değerlendirebiliriz. Yeni çalıştırma denemesi yapmanız gerekmez."
      },
      {
        "question": "Çekme belgeli araçta evrak eksikse ne olur?",
        "answer": "Eksikliği ilk görüşmede belirtin. Gerekli tamamlama ve işlem uygunluğu noterle teyit edilir."
      }
    ]
  },
  "eskisehir": {
    "metaTitle": "Eskişehir Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "Eskişehir’de hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e yazın.",
    "intro": "Eskişehir’de Odunpazarı’ndaki bir işletmede bekleyen araçla Sivrihisar’da bulunan aracın hazırlığını aynı şekilde yapmıyoruz. Siz Tepebaşı’ndan başvururken aracı kimin göstereceğini ve anahtarın nerede olduğunu öğrenebilirsiniz. Hasarlı, kazalı, pert, hurda ve çekme belgeli araç için fotoğrafla ön değerlendirme sunuyoruz. Biz mevcut durumu ücretsiz ekspertizle tamamlıyor, son bedelden sonra belge ve teslim adımlarını konuşuyoruz. Araban Nakit’le görüşmeye başlamak için aracı başka bir ilçeye götürmeniz gerekmez. Güncel görüntü, açık konum ve elinizdeki kayıt bilgisi üzerinden ilerleyelim; eksik konuları birlikte belirleyip hazırlığa uygun randevu oluşturalım.",
    "districts": [
      "Odunpazarı",
      "Tepebaşı",
      "Alpu",
      "Beylikova",
      "Çifteler",
      "Günyüzü",
      "Han",
      "İnönü",
      "Mahmudiye",
      "Mihalgazi",
      "Mihalıççık",
      "Sarıcakaya",
      "Seyitgazi",
      "Sivrihisar"
    ],
    "sections": [
      {
        "title": "Eskişehir’de hasarlı ve kazalı aracın güncel hâlini anlatın",
        "content": "Hasarlı araç için ilk mesajınıza marka, model, yıl ve bilinen kilometreyi ekleyin. Kazalı alanın ayrıntısını genel gövde görüntüsüyle tamamlayın. Tepebaşı’nda başka bir kişinin otoparkında duran araca erişimin hangi saatte mümkün olduğunu öğrenmeniz yararlıdır. Biz gönderdiğiniz bilgilerle ön değerlendirme yapar, ücretsiz ekspertizde son bedeli konuşuruz. Araç eski fotoğraftan sonra taşındıysa yeni adresi paylaşın. Kaza veya servis raporu varsa ekleyebilirsiniz; rapor bulunmadığında da bildiğiniz durumla görüşmeye başlayabiliriz. Görmediğiniz alanları kesinleşmiş bilgiyle tarif etmeyin. Anahtarı tutan kişi, aracı gösterecek kişi ve kayıt sahibi farklıysa bunu baştan belirtin. Böylece inceleme ile belge hazırlığının sorumluları birlikte belirlenir."
      },
      {
        "title": "Eskişehir’de pert ve ağır hasarlı araçta işletme erişimi",
        "content": "Odunpazarı’ndaki Eskişehir Organize Sanayi Bölgesi’nde bekleyen ağır hasarlı araç için işletme kapısının açık konumunu paylaşın. Giriş ve çalışma saatleri ücretsiz ekspertiz randevusuna dâhil edilir. Pert ifadesinin raporda hangi durumu anlattığı ve mevcut tescil kaydı ayrıca incelenir. Bir aksam araçtan ayrı tutuluyorsa teslimde verilecek kapsamı işletmeyle öğrenin. Son bedeli bu güncel bütünlük üzerinden belirleyelim. Aracı görmüş farklı kişilerin aktardığı bilgileri birbirinden ayırabilirsiniz. Resmî işlemi kayıt sahibi dışında biri takip edecekse yetki noterle teyit edilir. Hasar dosyasının varlığı bütün evrakın hazır olduğunu göstermez. Anlaşma sonrasında hangi eksiklerin tamamlanacağını birlikte netleştirir, uygun işlem sırasını belirleriz."
      },
      {
        "title": "Eskişehir’de hurda ve çekme belgeli araç için kayıt kontrolü",
        "content": "İnönü veya Alpu’da uzun süredir kullanılmayan aracın resmî durumunu mevcut belge üzerinden öğrenin. Günlük dilde hurda demeniz hurda kaydının bulunduğunu kanıtlamaz; çekme belgesi de aynı belge değildir. Devre uygun araçların noter hazırlığıyla resmî hurdaya ayırma yolundaki teslim hazırlığı farklıdır. İlgili yetkili teslim ve kayıt kapatma şartları araç özelinde teyit edilir. İlk görüşmede evrakın kimde olduğunu ve kayıt sahibinin işlem hazırlığını belirtin. Belge kayıpsa son güne bırakmadan söyleyin. Biz fotoğraflarla satın alma değerlendirmesi yaparken işlem yolunu da netleştirecek bilgileri toplarız. Aracın kime ve hangi belge karşılığında verileceği teslimden önce açıklığa kavuşmalıdır. Bilinmeyen kayıt durumunu kesinmiş gibi anlatmanıza gerek yoktur."
      },
      {
        "title": "Eskişehir’de yanık, su, dolu ve motor-şanzıman arızası",
        "content": "Yanık araç için güvenle çekebildiğiniz görüntüleri ve bilinen olay bilgisini paylaşın. Sel hasarında suya maruz kalma kapsamı kesin değilse bunu belirtin; dolu hasarı için genel gövde görüntüleriyle yakın planlar yeterli bir başlangıç sağlar. Motor ve şanzıman arızalı araçta bilinen son çalışma ve hareket durumunu konuşuyoruz. Yeniden çalıştırma denemesi gerekmez. Çifteler veya Seyitgazi’deki aracın bulunduğu alanın girişini ve anahtara erişimi de aktarın. İnceleme gerektiren teknik noktaları teşhis üretmeden not edebilirsiniz. Araçta daha önce sökülmüş aksam varsa nerede durduğunu öğrenin. Son teklifi ücretsiz ekspertizle ve teslim edilecek güncel bütünlükle birlikte netleştiririz. Farklı sorunları tek hasar adı altında toplamadan anlatmanız faydalıdır."
      },
      {
        "title": "Eskişehir’de merkez ve dış ilçeler için teslim düzeni",
        "content": "Odunpazarı’ndaki araçla Tepebaşı’ndaki kayıt sahibinin programı birlikte düzenlenebilir. Siz şehir dışındaysanız ilk görüşmeyi uzaktan yürütür, inceleme için yerinde erişebilen kişiyi belirlersiniz. Sivrihisar veya Mihalıççık’taki araçta konumu görmeden kesin varış süresi söylemiyoruz. Anlaşma ve belge uygunluğu sonrası noter hazırlığı yapılır. Alımını gerçekleştirdiğimiz aracın gerekli çekici masrafını, noter satışının noter masrafını biz karşılıyoruz. Kapsamdaki satışta bedel devirden önce güvenli sisteme aktarılır; noter devriyle satıcıya geçer. Aynı gün ödeme, tamamlanan noter işlemi sonrasında sunulur. WhatsApp’tan fotoğrafları ve mevcut evrak bilgisini gönderin; randevuyu erişim ve belge hazırlığına göre birlikte oluşturalım. Adres veya anahtar değişikliğini bize bildirin."
      }
    ],
    "faqs": [
      {
        "question": "OSB içindeki araç için hangi adresi paylaşayım?",
        "answer": "İşletme kapısının konumunu, giriş şartını ve uygun saatini gönderin. Yalnız bölge adıyla randevu planlamayalım."
      },
      {
        "question": "Sivrihisar’daki aracı Tepebaşı’na getirmeli miyim?",
        "answer": "Önce mevcut konumda değerlendirme hazırlığını görüşüyoruz. Alım gerçekleşirse gerekli çekiciyi buna göre planlıyoruz."
      },
      {
        "question": "Şanzıman arızalı araç da değerlendiriliyor mu?",
        "answer": "Mevcut durumuyla başvurabilirsiniz. Hareket bilgisi ve varsa rapor inceleme hazırlığına eklenir."
      },
      {
        "question": "Pert veya çekme kaydı için hangi belge gerekir?",
        "answer": "Mevcut tescil bilgisiyle varsa rapor ve ilgili kayıt evrakını paylaşın. Araç özelindeki işlem şartları noterle teyit edilir."
      }
    ]
  },
  "gaziantep": {
    "metaTitle": "Gaziantep Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "Gaziantep’te hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e ulaşın.",
    "intro": "Gaziantep’te araç satışında iş yerinin konumu kadar araca hangi saatlerde erişilebildiği de önemlidir. Şehitkamil’deki sanayi alanında bekleyen araçla Nizip’te bir yakınınızın yanında duran araç için hazırlık farklı olabilir. Hasarlı, kazalı, pert, hurda ve çekme belgeli aracınızı fotoğraflarla değerlendirebiliriz. Biz Araban Nakit olarak önce bilinen durumu dinliyor, ücretsiz ekspertiz ve belge kontrolünü bu bilgiye göre planlıyoruz. Aracınızı sırf teklif almak için başka yere taşımanız gerekmez. Anahtarın kimde bulunduğunu ve kayıt sahibinin işlem hazırlığını aynı görüşmede netleştirerek teslim aşamasına ilerleyelim.",
    "districts": [
      "Şahinbey",
      "Şehitkamil",
      "Oğuzeli",
      "Nizip",
      "İslahiye",
      "Nurdağı",
      "Araban",
      "Yavuzeli",
      "Karkamış"
    ],
    "sections": [
      {
        "title": "Gaziantep’te hasarlı ve kazalı araç için güncel bilgi",
        "content": "Kazalı aracın ilk gün çekilmiş görüntüleri bugünkü durumunu göstermeyebilir. Şahinbey’deki konumdan Şehitkamil’de bir işletmeye taşındıysa yeni adresi ve son fotoğrafları paylaşın. Hasarlı bölümün yakın planına ek olarak kabin ve gövdenin genel görüntüsü değerlendirmeyi kolaylaştırır. Biz ön teklifi fotoğraflarla, son bedeli ücretsiz yerinde ekspertizle netleştiriyoruz. Servisin araç hakkında söylediği bilgiyle kendi gözleminizi ayırarak anlatabilirsiniz. Hasarın ne zaman oluştuğundan emin değilseniz bunu belirtin. Aracı gösterecek kişinin işletme girişini bilmesi ve anahtara ulaşabilmesi randevu hazırlığı açısından yararlıdır. İnceleme sırasında görülemeyen bir bölümü de görüşme notuna ekleyelim. Teslim kapsamını güncel araç hâli üzerinden birlikte belirleyelim."
      },
      {
        "title": "Gaziantep’te pert ve ağır hasarlı araçta dosya kontrolü",
        "content": "Şehitkamil’de organize sanayi alanında veya farklı bir iş yerinde duran ağır hasarlı araçta dosyayla fiziki durumu ayrı değerlendiriyoruz. Pert sözcüğü günlük konuşmada farklı anlamlarda kullanılabildiğinden varsa raporu ve mevcut kayıt bilgisini isteyeceğiz. Sökülmüş aksamın araçla teslim edilip edilmeyeceği son bedelde konuşulur. İşletmenin kapalı olduğu saatte çekici veya ekspertiz randevusu oluşturmak yerine erişimi sağlayacak kişiyi önceden belirleyin. Anlaşma sonrası noter hazırlığında kayıt sahibi, temsil yetkisi ve işlem kısıtları teyit edilir. Onaylanmamış belge bilgisini kesinleşmiş gibi aktarmanız gerekmez. Eksik konuları öğrenip resmî işlem gününü buna göre birlikte belirleyebiliriz. Fotoğraflar başka bir kişiden geliyorsa tarihlerini de sorup bize iletmeniz yararlı olacaktır."
      },
      {
        "title": "Gaziantep’te hurda ve çekme belgeli araçta doğru işlem",
        "content": "Nizip’te veya Oğuzeli’nde uzun zamandır bekleyen aracın eski görünmesi, resmî hurda kaydı anlamına gelmez. Çekme belgeli araç ise ayrı bir kayıt durumundadır; iki belgeyi aynı isimle anlatmadan mevcut evrakı belirtin. Devre uygun araçta noter hazırlığı yaparken, hurdaya ayırma gerektiğinde ilgili yetkili teslim ve kayıt kapatma yolu ayrıca teyit edilir. Bizim satın alma ön değerlendirmemiz resmî teslim belgesinin yerine geçmez. Aracın hangi kayıtla, kime ve hangi evrak karşılığında teslim edileceği anlaşmada açık olmalıdır. Kayıt sahibinin başka ilçede olması durumunda belgeye kimin eriştiğini de öğrenin. İlk görüşmeyi bu bilgilerle başlatalım, eksikleri sonradan birlikte tamamlayalım. Bilinen kayıt kısıtı varsa baştan söyleyin."
      },
      {
        "title": "Gaziantep’te yanık, su, dolu ve mekanik arızalı araçlar",
        "content": "Yanık aracın kısmen mi tamamen mi etkilendiğini bildiğiniz kadarıyla paylaşın; kesin olmayan kapsamı incelemede ele alırız. Sel hasarı için olay bilgisini ve varsa raporu gönderin; dolu hasarında genel gövde görüntüleri de yardımcı olur. Motor ve şanzıman arızalı araçta çalışmama ile hareket edememe bilgisini ayrı belirtin. Yeniden deneme yapmanıza ihtiyaç yoktur. İslahiye veya Nurdağı’ndaki bir araçta açık konum, anahtar ve yükleme erişimini öğrenerek görüşmeye başlayabilirsiniz. İlçe adına bakıp hasar türü veya geçmiş olay varsaymıyoruz. Her aracı kendi güncel durumu üzerinden değerlendiriyoruz. Araçta birden fazla hasar varsa bütün bilgileri aynı görüşmede toplamamız son teklif hazırlığını daha anlaşılır kılar."
      },
      {
        "title": "Gaziantep’te sanayi girişinden noter randevusuna satış planı",
        "content": "Araç organize sanayi alanındaysa yalnız bölge adını vermek yerine işletme kapısının konumunu gönderin. Giriş izni, uygun saat veya refakat gerekiyorsa bildirin. Araban ya da Yavuzeli’nde bulunan araç için de önce yerinde erişim koşullarını konuşuruz; konum görülmeden kesin varış saati vermiyoruz. Alımını gerçekleştirdiğimiz araçta gerekli çekici ve noter masrafı bize aittir. Satışa uygunluk ve evrak hazırsa anlaşmadan noter adımına geçilir. Kapsamdaki satışta bedel devir öncesi güvenli sisteme yatırılır ve noter devriyle satıcıya aktarılır. Aynı gün ödeme, tamamlanan noter işlemi sonrasında sunulur. Fotoğrafları WhatsApp’tan paylaşın; inceleme ve resmî hazırlığı birlikte sıraya koyalım. Güncel değişiklikleri randevu öncesinde bize bildirin."
      }
    ],
    "faqs": [
      {
        "question": "Şehitkamil’de sanayi içindeki araç nasıl gösterilir?",
        "answer": "İşletme kapısının konumunu ve giriş saatini paylaşın. Giriş izni gerekiyorsa aracı gösterecek kişiyle önceden düzenleyelim."
      },
      {
        "question": "Nizip’teki araç için Şahinbey’e taşımam gerekir mi?",
        "answer": "Ön değerlendirmeyi fotoğrafla başlatabilirsiniz. İnceleme ve alım gerçekleşirse gerekli çekici planını aracın konumuna göre yapıyoruz."
      },
      {
        "question": "Motoru çalışmayan araç değerlendiriliyor mu?",
        "answer": "Evet, mevcut durumunu paylaşabilirsiniz. Çalıştırma denemesi yapmadan ücretsiz ekspertiz planlayabiliriz."
      },
      {
        "question": "Pert denilen araçta hangi kayıt esas alınır?",
        "answer": "Mevcut tescil ve varsa resmî rapor birlikte değerlendirilir. Devre uygunluk ve gerekli evrak noter hazırlığında teyit edilir."
      }
    ]
  },
  "istanbul": {
    "metaTitle": "İstanbul Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "İstanbul’da hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e ulaşın.",
    "intro": "İstanbul’da araç satışı planlarken ilk sorumuz aracın hangi yakada ve hangi ilçede olduğudur. Pendik’teki bir otoparkla Başakşehir’deki bir işletmenin erişim koşulları farklı olabilir. Hasarlı, kazalı, pert, hurda veya çekme belgeli aracınız için güncel fotoğraflarla ön değerlendirme başlatabilirsiniz. Biz ücretsiz ekspertizi araç başındaki kişinin uygunluğuna göre düzenliyor, belge ve noter hazırlığını ayrıca netleştiriyoruz. Araban Nakit olarak Türkiye genelinde hizmet veriyoruz. Siz başka yakada veya şehir dışında olsanız da mevcut bilgileri paylaşarak başlayın; incelemeyi kimin göstereceğini, anahtarı ve teslim erişimini aynı görüşmede birlikte belirleyelim.",
    "districts": [
      "Pendik",
      "Tuzla",
      "Kartal",
      "Maltepe",
      "Kadıköy",
      "Üsküdar",
      "Ümraniye",
      "Ataşehir",
      "Sancaktepe",
      "Çekmeköy",
      "Beykoz",
      "Şile",
      "Başakşehir",
      "Bağcılar",
      "Küçükçekmece",
      "Avcılar",
      "Esenyurt",
      "Beylikdüzü",
      "Büyükçekmece",
      "Silivri",
      "Arnavutköy",
      "Kağıthane",
      "Şişli",
      "Sarıyer",
      "Zeytinburnu"
    ],
    "sections": [
      {
        "title": "İstanbul’da hasarlı ve kazalı araç için otopark erişimi",
        "content": "Kazalı aracınız apartmanın kapalı otoparkındaysa fotoğrafların yanında giriş yüksekliğini, katını ve anahtara erişimi bildirin. Kadıköy’deki bir adrese yalnız sokak adıyla ulaşmakla araç başına erişebilmek aynı şey değildir. Hasarlı alanın yakın planını, gövdenin genel görünümüyle birlikte gönderin. Biz fotoğraflarla ön değerlendirme yapar, ücretsiz ekspertizde son bedeli netleştiririz. Aracı gösterecek kişi siz değilseniz uygun saati onunla konuşabilirsiniz. Çekici yaklaşımını etkileyen kapı veya çıkışı kapatan başka araçlar varsa önceden söyleyin. Eski fotoğrafları güncelmiş gibi kullanmadan ne zamana ait olduklarını belirtin. İncelemeyi mevcut durum üzerinden planlamak teklif kapsamını açıklaştırır. Belgeye erişen kişiyle araç başındaki kişi farklıysa ilk mesajınızda bunu da paylaşın."
      },
      {
        "title": "İstanbul’da pert ve ağır hasarlı araçta bilgi akışı",
        "content": "Araç Tuzla’da bir işletmede, kayıt sahibi Avrupa Yakası’ndaysa herkesi ilk aşamada aynı adrese çağırmanız gerekmez. Pert veya ağır hasarlı aracın güncel görüntülerini, varsa raporunu ve tescil bilgisini paylaşın. Biz satın alma değerlendirmesiyle noter hazırlığını birbirine karıştırmadan ilerliyoruz. Sökülen aksam farklı bir yerde duruyorsa nerede bulunduğunu ve teslimde verilip verilmeyeceğini öğrenin. Raporun tarihiyle mevcut araç hâli arasındaki değişiklikleri anlatın. Resmî işlemi bir temsilci yapacaksa gerekli yetki noterle teyit edilir. İşletmenin aracı göstermesi tek başına satış yetkisi değildir. Anlaşılacak bedel, araç bütünlüğü ve resmî işlem uygunluğu netleşince teslim randevusunu birlikte düzenleyebiliriz. Siz şehir dışındaysanız bu hazırlığa uzaktan bilgi vererek başlayabilirsiniz."
      },
      {
        "title": "İstanbul’da hurda ve çekme belgeli araçta resmî kayıt",
        "content": "Esenyurt’ta veya Silivri’de uzun süredir kullanılmayan araç için hurda denmesi mevcut kaydı göstermez. Çekme belgesi de hurda belgesiyle aynı değildir. Biz fotoğraf görüşmesinde elinizdeki evrakın türünü ayrıca soruyoruz. Devre uygun araçta noter satışı hazırlanır; resmî hurdaya ayırma söz konusuysa ilgili yetkili teslim ve kayıt kapatma şartları teyit edilir. Aracın kime ve hangi belge karşılığında teslim edileceği baştan belirlenmelidir. Anahtarın bir yakınınızda olması resmî işlem yetkisini tek başına sağlamaz. Kayıt sahibi ve belgeye erişim bilgisini önceden paylaşın. Araç çalışsa bile mevcut kayda uygun taşıma yolu ayrıca konuşulur. Eksik belgeyi son güne bırakmadan ilgili işlem yeriyle netleştirelim."
      },
      {
        "title": "İstanbul’da yanık, sel, dolu ve motor-şanzıman arızalı araç",
        "content": "Sel hasarında suya maruz kalma bilgisini ve varsa raporu paylaşın; ilçenin konumundan hasar geçmişi çıkarmıyoruz. Yanık aracın güvenle görülebilen bölümlerini görüntüleyin, erişilemeyen yeri zorlamayın. Dolu hasarı için genel gövde fotoğraflarını ayrıntılarla tamamlayabilirsiniz. Motor veya şanzıman arızalı araçta bildiğiniz son çalışma ve hareket durumunu söyleyin; yeniden deneme yapmanız gerekmez. Ümraniye’deki bir iş yerinde bekleyen araçla Beylikdüzü’ndeki otopark için farklı erişim hazırlığı gerekebilir. Anahtar ve giriş saati, hasar bilgisiyle birlikte değerlendirilir. Son bedeli ücretsiz ekspertizden sonra konuşuruz. Birden fazla sorun varsa hepsini belirtin; mevcut durumla teslim kapsamı aynı görüşmede netleşsin. Belirsiz teknik noktaları kesin teşhis gibi aktarmayın."
      },
      {
        "title": "İstanbul’da iki yaka arasında ekspertiz ve noter planı",
        "content": "TEM bağlantısına yakın bir adres tarif etmeniz, hangi girişten araca ulaşılacağını tek başına açıklamaz. Açık konumu ve kapı bilgisini gönderin. Pendik’te yaşayan kişiyle Başakşehir’deki aracın programını ayrı düzenleyebiliriz; trafik ve erişim görülmeden kesin varış süresi vermiyoruz. Ön teklif, ücretsiz ekspertiz ve anlaşma sonrası kayıt durumuna uygun noter hazırlığı yapılır. Alımı gerçekleşen aracın gerekli çekici ve noter masrafı bize aittir. Kapsamdaki satışta bedel devir öncesi Güvenli Ödeme Sistemi’ne aktarılır ve noter devriyle satıcıya geçer. Noter sonrası aynı gün ödeme sunuyoruz. WhatsApp’tan fotoğraf, marka-model ve mevcut belge bilgisini iletin; hazırlıkları tamamlayıp randevuyu birlikte belirleyelim. Adres değişikliğini mutlaka paylaşın."
      }
    ],
    "faqs": [
      {
        "question": "Ben Anadolu Yakası’ndayım, araç Avrupa Yakası’nda; başlayabilir miyiz?",
        "answer": "Evet, fotoğraflarla ilk değerlendirmeyi yapabiliriz. Araç başında erişim sağlayacak kişiyi ayrıca belirleyelim."
      },
      {
        "question": "Pendik’te kapalı otoparktaki araç için ne bildirmeliyim?",
        "answer": "Açık konum, kat, giriş yüksekliği ve anahtar bilgisini paylaşın. İnceleme ve taşıma uygunluğunu bunlarla değerlendirelim."
      },
      {
        "question": "Çalışmayan araç için çekici gerekir mi?",
        "answer": "Taşıma ihtiyacını aracın mevcut durumuna göre konuşuyoruz. Alımı gerçekleşen araçta gerekli çekici masrafı bize aittir."
      },
      {
        "question": "Çekme belgeli veya pert araçta temsilci işlem yapabilir mi?",
        "answer": "Gerekli yetki ve belgeler noterle önceden teyit edilir. Anahtara sahip olmak tek başına satış yetkisini göstermez."
      }
    ]
  },
  "izmir": {
    "metaTitle": "İzmir Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "İzmir’de hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e ulaşın.",
    "intro": "İzmir’de görüşmeyi Karşıyaka’dan yürütürken aracınız Bornova’da bir işletmede veya Torbalı’da bir avluda bekliyor olabilir. Biz hasarlı, kazalı, pert, hurda ve çekme belgeli aracın gerçek konumunu ilk mesajda öğreniyoruz. Araban Nakit’e güncel fotoğrafları ve mevcut belge bilgisini göndererek ön değerlendirme isteyebilirsiniz. Ücretsiz ekspertizde son bedeli ve teslim kapsamını netleştiririz. Merkez ilçelerdeki otoparkla Bergama veya Ödemiş’teki bir adres için aynı erişim planını varsaymıyoruz. Siz araç başında değilseniz anahtara ulaşabilen kişiyi belirleyin; inceleme, kayıt kontrolü ve noter hazırlığını birlikte düzenleyelim. Eksik bilgileri ilk görüşmede açıkça belirtmeniz yeterlidir.",
    "districts": [
      "Konak",
      "Karşıyaka",
      "Bornova",
      "Buca",
      "Karabağlar",
      "Bayraklı",
      "Çiğli",
      "Gaziemir",
      "Balçova",
      "Narlıdere",
      "Güzelbahçe",
      "Menemen",
      "Aliağa",
      "Torbalı",
      "Kemalpaşa",
      "Menderes",
      "Seferihisar",
      "Urla",
      "Çeşme",
      "Bergama",
      "Ödemiş",
      "Tire",
      "Selçuk",
      "Dikili",
      "Foça"
    ],
    "sections": [
      {
        "title": "İzmir’de hasarlı ve kazalı araç için güncel görüntü ve giriş",
        "content": "Bornova’da duran hasarlı aracın yalnız ön bölümünü gösteren fotoğraf yerine genel gövde görüntülerini de gönderin. Kazalı alanın ayrıntısı, mevcut bütünlükle birlikte değerlendirilir. Buca’daki bir otoparka taşındıysa yeni adresi ve giriş bilgisini ekleyin. Biz fotoğrafla ön teklif sunuyor, ücretsiz ekspertizde son bedeli netleştiriyoruz. Anahtar başka kişideyse inceleme saatinden önce erişimi öğrenin. İşletmenin araç kapısı farklı sokaktaysa gerçek giriş noktasını belirtin. Görmediğiniz alanları hasarsız diye tarif etmeniz gerekmez. Rapor varsa paylaşabilirsiniz; yoksa bilinen durumla başlayabiliriz. Görüşmeyi güncel görüntüye dayandırmak, teklifin hangi araç hâli için verildiğini açık tutar. Sonradan değişen aksam veya konumu aynı görüşmede bildirerek teslim kapsamını birlikte netleştirelim. Çiğli’deki İzmir Atatürk OSB içinde bulunan bir araçta işletme kapısı ve giriş koşullarını da öğrenin."
      },
      {
        "title": "İzmir’de pert ve ağır hasarlı araçta raporun kapsamı",
        "content": "Pert diye anlatılan aracın dosyadaki tespiti ve mevcut tescil kaydı ayrı bilgiler sunar. Ağır hasarlı araç Karabağlar’da bir işletmede bekliyorsa hangi aksamın üzerinde olduğunu ve hangisinin ayrı tutulduğunu öğrenin. Son teklifi güncel bütünlük ve teslimde verilecek kapsamla birlikte belirliyoruz. Eski raporla bugünkü durum arasında değişiklik varsa belirtin. Siz Karşıyaka’da bulunurken araç başka ilçede olabilir; incelemeyi erişebilen kişi gösterebilir. Resmî işlemi yapacak kişinin yetkisi noterle ayrıca teyit edilir. Ücretsiz ekspertiz görüşmesinde belge eksiklerini de konuşalım. Önceki fotoğraftan verilen bedelle güncel inceleme sonucu aynı koşullara dayanmayabilir. Anlaşmadan sonra noter ve teslim takvimini hazırlık durumuna göre birlikte netleştiririz. Bilinen kayıt kısıtını baştan bildirin."
      },
      {
        "title": "İzmir’de hurda ve çekme belgeli araç için mevcut evrak",
        "content": "Menemen’de uzun süredir bekleyen araca günlük dilde hurda denebilir; resmî hurda kaydı belgeyle kontrol edilen ayrı bir statüdür. Çekme belgesiyle aynı anlama gelmez. İlk mesajda evrakın türünü, kayıt sahibini ve anahtara erişimi belirtin. Biz fiziki durumla resmî işlem hazırlığını ayrı ele alıyoruz. Devre uygun araçta noter satışı yapılması planlanır; hurdaya ayırma söz konusuysa ilgili yetkili teslim ve kayıt kapatma şartları teyit edilir. Teslimin kime ve hangi belge karşılığında yapılacağını baştan sorun. Kayıt sahibinin başka ilçede olması hâlinde belgeye erişebilen kişiden bilgi toplayabilirsiniz. Belge kaybını son güne bırakmadan bildirin. Uygun işlem yolu netleşmeden kesin teslim randevusu oluşturmayalım."
      },
      {
        "title": "İzmir’de yanık, sel, dolu ve motor-şanzıman arızası",
        "content": "Sel hasarında bilinen suya maruz kalma bilgisini paylaşın; kıyı ilçesinde bulunmak böyle bir geçmişi göstermez. Yanık aracın etkilendiğini bildiğiniz bölümlerini güvenle görüntüleyin. Dolu hasarı için gövdenin genel hâlini yakın planlarla tamamlayın. Motor veya şanzıman arızasında son bilinen çalışma ve hareket durumunu ayrı anlatın. Yeniden deneme yapmanız gerekmez. Gaziemir’deki bir otoparkın giriş yüksekliğiyle Torbalı’daki avlunun kapı genişliği taşıma hazırlığında farklı noktalar olabilir. Bilmediğiniz ölçüyü tahmin etmek yerine teyit gerektiğini söyleyin. Teknik rapor varsa gönderin; yoksa belirtilerle başlayalım. Ücretsiz ekspertiz sonrası son bedeli mevcut bütünlük ve teslim kapsamı üzerinden birlikte konuşuruz. Araçta birden fazla hasar varsa her birini ayrıca belirtin."
      },
      {
        "title": "İzmir’de farklı ilçelerdeki araç ve kayıt sahibi için takvim",
        "content": "Konak’taki kayıt sahibiyle Torbalı’daki aracın incelemesini ayrı programlayabiliriz. Önce açık konum, anahtar ve aracı gösterecek kişinin uygun saati öğrenilir. Bergama veya Ödemiş’teki araç için konumu görmeden kesin ulaşım süresi taahhüt etmiyoruz. Ücretsiz ekspertiz ve anlaşma sonrası devre uygunluk netleşince noter hazırlığı yapılır. Alımını gerçekleştirdiğimiz aracın gerekli çekici masrafı ve noter satışındaki noter masrafı bize aittir. Kapsamdaki satışta bedel devir öncesi güvenli sisteme aktarılır; noter devriyle satıcıya geçer. İşlemi tamamlanan satışta aynı gün ödeme sunuyoruz. WhatsApp’tan güncel fotoğraf, marka-model ve mevcut evrak bilgisini gönderin. Randevu öncesinde teslim kapsamını ve giriş koşullarını birlikte teyit edelim. Adres değişikliğini bize bildirin."
      }
    ],
    "faqs": [
      {
        "question": "Torbalı’daki araç için Karşıyaka’dan başvuru yapabilir miyim?",
        "answer": "Evet, ilk görüşmeyi fotoğrafla yürütebiliriz. Aracı yerinde gösterecek kişinin uygunluğunu ayrıca belirleyelim."
      },
      {
        "question": "Bornova’da işletme içinde duran araç için hangi bilgi gerekli?",
        "answer": "Gerçek araç girişini, anahtarın kimde olduğunu ve uygun saati paylaşın. İnceleme planını bu bilgilerle yapıyoruz."
      },
      {
        "question": "Şanzıman arızası yüzünden yürümeyen araç değerlendiriliyor mu?",
        "answer": "Mevcut hâliyle ön değerlendirme isteyebilirsiniz. Yeni deneme yapmadan bilinen durumu aktarın."
      },
      {
        "question": "Çekme kaydıyla hurda kaydı aynı işlem mi?",
        "answer": "Hayır, farklı kayıt durumlarıdır. Mevcut belge ve devre uygunluk noter hazırlığında teyit edilir."
      }
    ]
  },
  "kayseri": {
    "metaTitle": "Kayseri Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "Kayseri’de hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme ile satışınızı planlayın.",
    "intro": "Kayseri’de araç Melikgazi’de bir işletmede dururken kayıt sahibi Talas’ta veya başka şehirde olabilir. Biz inceleme, belge hazırlığı ve teslim için kimlerin erişim sağlayacağını baştan konuşuyoruz. Hasarlı, kazalı, pert, hurda ve çekme belgeli araçları mevcut durumlarıyla değerlendiriyoruz. Güncel fotoğraflar, marka-model ve açık konum ilk görüşme için yeterli bir başlangıçtır. Ücretsiz ekspertizle son bedeli netleştirip belgeye uygun işlem yoluna geçelim. Kocasinan’daki bir adresle Develi’deki bir mahalleyi aynı erişim koşulunda kabul etmiyoruz; Araban Nakit’e aracın gerçek yerini bildirerek randevu isteyebilirsiniz. Belgeye ulaşamıyorsanız hangi bilginin eksik olduğunu belirtin.",
    "districts": [
      "Melikgazi",
      "Kocasinan",
      "Talas",
      "Hacılar",
      "İncesu",
      "Develi",
      "Bünyan",
      "Yahyalı",
      "Yeşilhisar",
      "Tomarza",
      "Pınarbaşı",
      "Sarız",
      "Sarıoğlan",
      "Akkışla",
      "Felahiye",
      "Özvatan"
    ],
    "sections": [
      {
        "title": "Kayseri’de hasarlı ve kazalı araç için görüntü hazırlığı",
        "content": "Kocasinan’da bekleyen kazalı araç için genel görüntülerle hasarlı bölümün yakın planını birlikte gönderin. Aracın yalnız önünü gösteren eski fotoğraf, bugünkü durumunu anlamaya yetmeyebilir. Melikgazi’de başka bir işletmeye alındıysa yeni konumu da ekleyin. Biz fotoğrafla ön değerlendirme yaptıktan sonra ücretsiz ekspertiz randevusunda son bedeli netleştiriyoruz. Kaza sonrası değişen aksamı veya görülemeyen bölümleri bildirin. Teknik teşhisten emin değilseniz bildiğiniz belirtileri anlatmanız yeterlidir. Araç başında bulunan kişi anahtarı ve giriş saatini teyit edebilir. İlk görüşmede hangi belgelerin erişilebilir olduğunu öğrenmek resmî hazırlığı da kolaylaştırır. Fotoğraf ve bilgi güncellemelerini aynı görüşmede toplarsak teslim kapsamını birlikte daha açık belirleyebiliriz. Melikgazi’deki Kayseri OSB içinde bulunan bir araçta işletmenin araç kapısını da işaretleyin."
      },
      {
        "title": "Kayseri’de pert ve ağır hasarlı araçta teslim kapsamı",
        "content": "Pert olarak anılan aracın raporundaki tespit ve mevcut tescil kaydı farklı bilgiler sunar. Ağır hasarlı araç için ikisini birlikte inceleyip uygulanacak işlem yolunu teyit ediyoruz. Hacılar’daki bir iş yerinde sökülen aksam farklı adreste tutuluyorsa, araçla verileceklerin kapsamını öğrenin. Son bedelin hangi bütünlüğe göre oluşturulduğu anlaşmada belli olsun. Kayıt sahibinin başka ilçede olması incelemeyi engellemez; aracı erişim sağlayan kişi gösterebilir. Resmî işlem yetkisi ise noter hazırlığında ayrıca kontrol edilir. Elinizde rapor yoksa bulunmadığını söyleyerek başlayın. Geçmişte verilen bedelin bugün de aynı kalacağını varsaymadan güncel durumla teklif alın. Biz yerinde değerlendirme sonucunu ve teslim koşullarını birlikte konuşuruz."
      },
      {
        "title": "Kayseri’de hurda ve çekme belgeli araçta belge ayrımı",
        "content": "Develi’de veya Bünyan’da kullanılmadan bekleyen aracın aile içinde hurda diye anılması resmî kaydını açıklamaz. Çekme belgeli araçta da farklı bir kayıt durumu vardır; hurda belgesiyle aynı kabul edilmez. İlk görüşmede mevcut evrakın türünü, kayıt sahibini ve varsa işlem kısıtını paylaşın. Devre uygun araç için noter hazırlığı yapılır. Hurdaya ayırma gerekiyorsa ilgili yetkili teslim ve kayıt kapatma belgesi şartları ayrıca teyit edilir. Alıcının teklif vermesi, yetkili teslim belgesi sunduğu anlamına gelmez. Biz aracın fiziki durumuyla resmî işlem hazırlığını bu yüzden ayrı soruyoruz. Belge eksikse tamamlanması gereken adımı ilgili işlem yeriyle netleştirip teslim takvimini buna göre oluşturalım."
      },
      {
        "title": "Kayseri’de yanık, sel, dolu ve motor-şanzıman arızalı araç",
        "content": "Yanmış aracın etkilendiğini bildiğiniz alanlarını güncel görüntüyle paylaşın; güvenle ulaşılamayan bölümü zorlamayın. Sel hasarında olayın bilinen kapsamını ve varsa raporu ekleyin. Dolu izlerini anlatırken gövdenin genel hâlini de gösterin. Motor veya şanzıman arızasında çalışma bilgisiyle hareket durumunu ayrı kaydediyoruz; yeni deneme yapmanız gerekmez. Talas’taki bir otoparkta bekleyen araç için giriş yüksekliği ve çekici yaklaşımını öğrenin. İncesu’daki işletmede duran aracın da anahtarı ve uygun saati belli olsun. Hasarın ilçeye veya mevsime göre oluştuğunu varsaymadan her aracı kendi durumuyla değerlendiriyoruz. Son teklif, ücretsiz ekspertizde görülen bütünlük ve anlaşılacak teslim kapsamıyla netleşir. Bilinmeyen teknik noktaları baştan belirtin."
      },
      {
        "title": "Kayseri’de kayıt sahibi ve araç farklı yerdeyse satış planı",
        "content": "Siz Talas’tayken araç Melikgazi’de bulunuyorsa önce kimlerin hangi hazırlığı yapabileceğini belirleyelim. İncelemeyi gösterecek kişiyle kayıt sahibinin belge hazırlığı ayrı yürüyebilir. Yahyalı veya Pınarbaşı gibi başka bir ilçedeki araç için konumu görmeden ulaşım süresi taahhüt etmiyoruz. Alımını yaptığımız araçta gerekli çekici masrafı ve noter satışındaki noter masrafı bize aittir. Anlaşma ve devre uygunluk sonrası noter randevusu hazırlanır. Kapsamdaki satışta bedel devir öncesinde Güvenli Ödeme Sistemi’ne aktarılır, devirle satıcıya geçer. Noter sonrası aynı gün ödeme sunuyoruz. WhatsApp üzerinden güncel fotoğraf, marka-model ve belge bilgisini iletin. Son görüşmede adresi, anahtarı ve teslim edilecek aksamı yeniden teyit edelim."
      }
    ],
    "faqs": [
      {
        "question": "Araç Melikgazi’de, ben Talas’tayım; nasıl başlayayım?",
        "answer": "Fotoğraf ve açık konumu gönderin. İncelemeyi kimin göstereceğini birlikte belirleyelim."
      },
      {
        "question": "Develi’deki araç için merkeze getirmem gerekir mi?",
        "answer": "Ön değerlendirme fotoğrafla başlar. Yerinde erişim ve gerekli taşıma konuma göre planlanır."
      },
      {
        "question": "Motoru çalışmayan araca teklif verilir mi?",
        "answer": "Mevcut durumuyla değerlendirme isteyebilirsiniz. Yeni çalıştırma denemesi yapmadan bilinen son durumu paylaşın."
      },
      {
        "question": "Çekme belgesi varsa diğer evraka gerek yok mu?",
        "answer": "Gerekli tescil, kimlik ve temsil belgeleri ayrıca teyit edilir. Çekme kaydı tek başına bütün işlem şartlarını açıklamaz."
      }
    ]
  },
  "kocaeli": {
    "metaTitle": "Kocaeli Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "Kocaeli’de hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e ulaşın.",
    "intro": "Kocaeli’de aracın Gebze’de mi, İzmit’te mi, yoksa Kandıra’da mı bulunduğu satış hazırlığını değiştirir. Biz önce gerçek konumu ve araca erişimi öğreniyoruz. Hasarlı, kazalı, pert, hurda veya çekme belgeli aracınızı fotoğrafla değerlendirebilir, ücretsiz ekspertizi bulunduğu noktaya göre planlayabiliriz. Araban Nakit olarak Türkiye genelinde hizmet veriyor; sanayi içindeki bir işletmeyle apartman otoparkı için aynı yükleme koşulunu varsaymıyoruz. Siz araç başında olmasanız da bilgileri toplayarak görüşmeye başlayabilirsiniz. Son bedel, kayıt kontrolü, noter ve teslim aşamalarını birbirine bağlı biçimde düzenleyelim; gereken hazırlık belli olduğunda randevuyu netleştirelim.",
    "districts": [
      "İzmit",
      "Gebze",
      "Darıca",
      "Çayırova",
      "Dilovası",
      "Körfez",
      "Derince",
      "Başiskele",
      "Kartepe",
      "Gölcük",
      "Karamürsel",
      "Kandıra"
    ],
    "sections": [
      {
        "title": "Kocaeli’de hasarlı ve kazalı araçta adresi doğru tarif edin",
        "content": "Gebze veya Çayırova’da bir işletmede bekleyen hasarlı aracın açık konumunu, işletme girişini ve uygun saati paylaşın. Sadece firma adıyla görüşmek yerine aracı kimin göstereceğini de belirleyelim. Kazalı araçta olay sonrası fotoğraflarla güncel hâl farklıysa yeni görüntüler üzerinden değerlendirme yaparız. Dış görünümün yanında güvenle görüntülenebilen kabin alanını da ekleyebilirsiniz. Biz ön değerlendirmeyi bu bilgilerle başlatıyor, ücretsiz ekspertizle son bedeli konuşuyoruz. Anahtar başka kişideyse inceleme saatinden önce erişimi sağlayın. Aracın daha sonra Darıca’ya veya başka ilçeye taşınması hâlinde konumu yeniden bildirin. Güncel bilgi hem teklif hem taşıma hazırlığının aynı araç durumuna dayanmasını sağlar. Teslimde verilecek aksamı da baştan belirtmeniz yararlıdır. D100 veya TEM bağlantısını tarif ederken son ulaşılacak işletme kapısını da açıkça gösterin."
      },
      {
        "title": "Kocaeli’de pert ve ağır hasarlı araç için dosya ve bütünlük",
        "content": "Ağır hasarlı araç Dilovası’nda bir iş yerindeyse giriş koşullarını öğrenmek kadar mevcut dosyayı görmek de önemlidir. Pert diye kullanılan ifadenin hangi tespiti anlattığını varsa raporla karşılaştırıyoruz. Tescil durumu ise ayrıca kontrol edilir. Araç farklı işletmelerde inceleme gördüyse sökülen aksamın nerede bulunduğunu öğrenin. Son teklifi teslimde verilecek kapsam üzerinden belirleyelim. Eski fotoğrafı gören bir alıcıyla güncel inceleme yapan alıcının bedelleri aynı koşullara dayanmayabilir. Görüşmelerde güncel görüntüyü kullanın. Kayıt sahibi başka şehirdeyse temsil gerekliliği noterle önceden teyit edilir. Rapor eksikliği veya işlem kısıtı varsa bunu ilk görüşmede belirtmeniz uygun hazırlığı yapmamıza yardımcı olur. Uygunluk netleşince resmî işlem randevusunu belirleriz."
      },
      {
        "title": "Kocaeli’de hurda ve çekme belgeli araçların kayıt yolu",
        "content": "İzmit’te yıllardır park hâlinde duran araç için günlük dilde hurda denebilir; resmî kaydını evrak üzerinden ayrıca öğrenmek gerekir. Çekme belgesiyle hurda belgesi aynı değildir. Mevcut kayıt, noter satışı veya ilgili yetkili teslim yolunun hazırlığını belirler. Biz ilk görüşmede belgeye kimin erişebildiğini ve kayıt sahibinin kim olduğunu soruyoruz. Hurdaya ayırma söz konusuysa yetkili teslim ve kayıt kapatma belgesi şartları teyit edilir; satın alma teklifi bu belgenin yerine geçmez. Aracın hangi adreste, kime ve ne karşılığında teslim edileceği anlaşmada açıklığa kavuşmalıdır. Belgeye henüz ulaşamadıysanız bildiğiniz kısmı paylaşarak başlayın. Eksik konuyu kesinmiş gibi anlatmadan birlikte teyit edelim."
      },
      {
        "title": "Kocaeli’de yanık, sel, dolu ve mekanik arızayı ayrı değerlendirme",
        "content": "Yanık araçta etkilendiğini bildiğiniz bölümleri ve elinizdeki raporu paylaşabilirsiniz. Sel hasarında olay bilgisi önemlidir; Körfez çevresinde bulunmak böyle bir hasarı kanıtlamaz. Dolu hasarı için gövdenin genel görüntüsünü yakın planlarla tamamlayın. Motor veya şanzıman arızalı araçta motorun çalışmasıyla aracın yürümesini ayrı anlatın. Yeni bir deneme yapmanıza ihtiyaç yoktur. Gölcük veya Karamürsel’deki araç kapalı otoparktaysa yükseklik sınırını ve çekici yaklaşımını öğrenin. Görüntü için kaput veya kapıyı zorlamayın. Bilinmeyen teknik noktaları ücretsiz ekspertizde erişilebilen alanlar üzerinden ele alalım. Son bedel, araç bütünlüğü ve teslim kapsamı birlikte konuşulur. Konumunuzu değil, aracın durduğu noktayı esas alıyoruz."
      },
      {
        "title": "Kocaeli’de ilçeler arasında inceleme ve noter hazırlığı",
        "content": "İzmit’te yaşayan kayıt sahibiyle Gebze’deki aracın programı ayrı düzenlenebilir. İncelemeyi yerinde gösterecek kişi belirlendikten sonra noter hazırlığını yetkili kişiyle yürütelim. Kandıra’dan veya farklı bir ilçeden başvuruda açık konum ve erişim koşulları görülmeden kesin varış saati vermiyoruz. Anlaşma sağlanan aracın gerekli çekici masrafını, noterle tamamlanan satışın noter masrafını biz karşılıyoruz. Kapsamdaki araç satışında bedel devir öncesi güvenli sisteme aktarılır ve noter devriyle satıcıya geçer. Aynı gün ödeme, işlem tamamlandıktan sonra sunulur. Randevu öncesinde araç yerini ve anahtar bilgisini yeniden teyit edin. WhatsApp’tan güncel fotoğrafları gönderin; telefonla belge ve giriş koşullarını birlikte netleştirelim. Teslim hazırlığını bu bilgilere göre tamamlayalım."
      }
    ],
    "faqs": [
      {
        "question": "Gebze’deki araç için İzmit’ten görüşebilir miyim?",
        "answer": "Evet, bulunduğunuz yerden bilgi paylaşabilirsiniz. İncelemeyi gösterecek kişiyi ayrıca belirleyelim."
      },
      {
        "question": "Kandıra’daki araç için taşıma nasıl planlanır?",
        "answer": "Açık konum ve yükleme koşulları değerlendirilir. Alımı gerçekleşen araçta gerekli çekici masrafı bize aittir."
      },
      {
        "question": "Araç hareket etmiyorsa değerlendirme olur mu?",
        "answer": "Mevcut hâliyle inceleme planlayabiliriz. Bilinen hareket durumunu anlatmanız yeterlidir."
      },
      {
        "question": "Pert dosyası satış evrakı yerine geçer mi?",
        "answer": "Hasar raporuyla tescil ve satış belgeleri ayrı değerlendirilir. Gerekli evrak ve yetki noterle teyit edilir."
      }
    ]
  },
  "konya": {
    "metaTitle": "Konya Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "Konya’da hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e ulaşın.",
    "intro": "Konya’da aracı Selçuklu’da bir işletmede bekleyen kişiyle Ereğli veya Beyşehir’de aracı bulunan kişinin teslim hazırlığı farklı olabilir. Biz hasarlı, kazalı, pert, hurda ve çekme belgeli araç için ilk görüşmede güncel fotoğrafları ve açık konumu öğreniyoruz. Araban Nakit’te ücretsiz ekspertizle son bedeli ve teslim kapsamını netleştiriyoruz. Siz Meram’da bulunurken araç başka ilçede olabilir; anahtarın kimde olduğunu ve incelemeyi kimin göstereceğini belirleyin. Belgeye erişim ve kayıt sahibinin işlem hazırlığını ayrıca konuşalım. Bilmediğiniz teknik ayrıntıları tahmin etmeden mevcut bilgileri gönderin; hazırlığa uygun randevuyu birlikte oluşturalım.",
    "districts": [
      "Selçuklu",
      "Karatay",
      "Meram",
      "Ereğli",
      "Akşehir",
      "Beyşehir",
      "Seydişehir",
      "Çumra",
      "Ilgın",
      "Cihanbeyli",
      "Kulu",
      "Karapınar",
      "Kadınhanı",
      "Sarayönü",
      "Hüyük",
      "Bozkır",
      "Hadim",
      "Taşkent",
      "Doğanhisar",
      "Yunak",
      "Altınekin",
      "Emirgazi",
      "Tuzlukçu",
      "Çeltik",
      "Akören"
    ],
    "sections": [
      {
        "title": "Konya’da hasarlı ve kazalı aracın konumunu ve durumunu anlatın",
        "content": "Karatay’da bekleyen hasarlı araç için işletme adıyla birlikte gerçek giriş konumunu gönderin. Kazalı aracın genel görüntülerini hasarlı alanın yakın planlarıyla tamamlayın. Biz fotoğraflarla ön değerlendirme yapıyor, ücretsiz ekspertizle son bedeli netleştiriyoruz. Selçuklu’ya taşınmış bir araçta eski fotoğrafın tarihi ve güncel konum ayrı belirtilmelidir. Aracı gösterecek kişi anahtara ulaşabiliyorsa uygun saati onunla öğrenebiliriz. Bilmediğiniz kilometreyi kesin bir bilgi gibi yazmanız gerekmez. Rapor varsa paylaşın; bulunmadığında bildiğiniz durumla başlayabilirsiniz. İncelemede görülemeyen alanlar da konuşulur. Sonradan sökülen aksam veya değişen durum, teslim kapsamına yansıtılmalıdır. Son teklifin hangi güncel bütünlüğe dayandığını anlaşma aşamasında birlikte netleştirelim. Yeni görüntüleri aynı görüşmeye ekleyebilirsiniz. Selçuklu’daki Konya OSB içinde bekleyen araç için işletmenin giriş kapısını da açık konuma ekleyin."
      },
      {
        "title": "Konya’da pert ve ağır hasarlı araçta güncel bütünlük",
        "content": "Pert veya ağır hasarlı aracın raporundaki tespitle mevcut tescil durumu birlikte incelenir. Meram’daki bir işletmede duran araçta ayrı tutulan aksam varsa nerede bulunduğunu öğrenin. Son bedeli teslimde verilecek kapsam ve ücretsiz ekspertizde görülen durum üzerinden konuşuyoruz. Eski fotoğraftaki bütünlüğün bugün de aynı olduğunu varsaymayın. Kayıt sahibi başka şehirdeyse ilk değerlendirme uzaktan yürüyebilir; aracı yerinde erişebilen kişi gösterebilir. Resmî işlemi yapacak kişinin yetkisi noterle ayrıca teyit edilir. Bilinen kayıt kısıtı veya belge eksikliği varsa ilk görüşmede söyleyin. Anlaşma bu konuların çözüldüğü anlamına gelmez. Önce tamamlanacak adımları belirleyip noter ve teslim takvimini hazır koşullara göre birlikte oluşturalım. Rapor yoksa bulunmadığını açıkça belirtmeniz yeterlidir."
      },
      {
        "title": "Konya’da hurda ve çekme belgeli aracın kayıt bilgisi",
        "content": "Çumra’da veya Karapınar’da uzun süredir kullanılmayan araç için hurda sözcüğü günlük anlatım olabilir. Resmî hurda kaydı mevcut belgeyle ayrıca kontrol edilir. Çekme belgesi bu kayıtla aynı değildir. İlk mesajda hangi evrakın bulunduğunu, kayıt sahibini ve belgeye kimin eriştiğini belirtin. Devre uygun araçta noter satışı hazırlanır; hurdaya ayırma gerektiğinde ilgili yetkili teslim ve kayıt kapatma şartları teyit edilir. Araç kime ve hangi belge karşılığında verilecek, teslimden önce açıklığa kavuşmalıdır. Biz satın alma değerlendirmesiyle resmî işlem hazırlığını birlikte konuşuyoruz. Aracın çalışması yola çıkarılabileceğini tek başına göstermez. Eksik belge varsa ilgili işlem yerinden tamamlama adımını öğrenip randevuyu buna göre belirleyelim."
      },
      {
        "title": "Konya’da yanık, sel, dolu ve motor-şanzıman arızalı araç",
        "content": "Yanık araçta bildiğiniz etkilenen alanları ve varsa raporu paylaşın; görüntü almak için erişilemeyen bölümü zorlamayın. Sel hasarında suya maruz kalma bilgisini anlatın. Dolu hasarı için genel gövde görüntülerine ayrıntıları ekleyebilirsiniz. Motor ve şanzıman arızasında bilinen çalışma ve hareket durumunu ayrı soruyoruz; yeni bir deneme yapmanız gerekmez. Akşehir veya Seydişehir’de bekleyen aracın kapı ve yükleme erişimi de değerlendirme hazırlığına eklenir. Hasar geçmişini bölgenin özelliklerinden çıkarmadan aracın kendi bilgisine bakıyoruz. Teknik teşhis kesinleşmediyse belirtileri aktarmanız yeterlidir. Son teklifi ücretsiz ekspertizle ve teslimde verilecek kapsamla birlikte belirleyelim. Anahtarın kimde olduğunu ve aracı gösterecek kişinin uygun saatini önceden öğrenin."
      },
      {
        "title": "Konya’da merkezden farklı ilçedeki araç için satış sırası",
        "content": "Meram’dan başvururken Ereğli’deki aracın görüntülerini yerindeki kişiden isteyebilirsiniz. Önce açık konum ve anahtara erişim, ardından inceleme saati belirlenir. Beyşehir veya Kulu’daki araç için de konumu görmeden kesin ulaşım süresi vermiyoruz. Ücretsiz ekspertiz ve anlaşma sonrası devre uygunluk netleşince noter hazırlığına geçilir. Alımını yaptığımız aracın gerekli çekici masrafını ve noter satışındaki noter masrafını biz karşılıyoruz. Kapsamdaki satışta bedel devirden önce Güvenli Ödeme Sistemi’ne aktarılır ve noter devriyle satıcıya geçer. Aynı gün ödeme işlem tamamlandıktan sonra sunulur. WhatsApp’tan fotoğraf, marka-model ve mevcut evrak bilgisini gönderin. Son randevu öncesinde teslim kapsamını ve erişim koşullarını birlikte teyit edelim. Adres değişirse bize bildirin."
      }
    ],
    "faqs": [
      {
        "question": "Ereğli’deki araç için Meram’dan başvuru olur mu?",
        "answer": "Evet, fotoğraflarla ön görüşme başlayabilir. İncelemeyi araç başındaki kişinin uygunluğuna göre planlayalım."
      },
      {
        "question": "Beyşehir’deki araç için kesin saat ne zaman belli olur?",
        "answer": "Açık konum ve erişim koşulları değerlendirildikten sonra randevu netleşir. İlçe adına bakarak süre taahhüdü vermiyoruz."
      },
      {
        "question": "Çalışmayan araçta inceleme için ne yapmam gerekir?",
        "answer": "Güncel fotoğrafları ve bilinen son durumu paylaşın. Yeni çalıştırma denemesi yapmanız gerekmez."
      },
      {
        "question": "Pert veya çekme belgeli araçta evrak nasıl hazırlanır?",
        "answer": "Mevcut tescil ve varsa ilgili kayıt belgesini paylaşın. İşlem uygunluğu ve temsil şartları noterle teyit edilir."
      }
    ]
  },
  "mersin": {
    "metaTitle": "Mersin Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "Mersin’de hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e ulaşın.",
    "intro": "Mersin’de aracınız Mezitli’deki evinizden farklı bir yerde, Tarsus’ta bir işletmede veya Silifke’deki bir avluda bekliyor olabilir. Biz görüşmeyi sizin adresinizden önce aracın bulunduğu noktayı öğrenerek başlatıyoruz. Hasarlı, kazalı, pert, hurda veya çekme belgeli aracınızın güncel fotoğraflarını ve belge bilgisini paylaşın. Fotoğrafla ön değerlendirme sonrası ücretsiz ekspertiz planlıyor, teslim ve noter hazırlığını birlikte yürütüyoruz. Araban Nakit olarak Türkiye genelinde hizmet veriyoruz; kıyıdaki bir ilçeyle iç kesimdeki bir mahalle için aynı erişim planını varsaymadan konuma göre randevu oluşturuyoruz.",
    "districts": [
      "Akdeniz",
      "Yenişehir",
      "Toroslar",
      "Mezitli",
      "Tarsus",
      "Erdemli",
      "Silifke",
      "Anamur",
      "Bozyazı",
      "Aydıncık",
      "Mut",
      "Gülnar",
      "Çamlıyayla"
    ],
    "sections": [
      {
        "title": "Mersin’de hasarlı ve kazalı aracınız için ilk değerlendirme",
        "content": "Hasarlı veya kazalı araç için dört köşeden genel fotoğraflar ve görünür hasarın yakın planlarıyla başlayabilirsiniz. Akdeniz’de iş yerinde duran aracın anahtarı sizde değilse, aracı kimin göstereceğini belirtin. Ön teklif gönderdiğiniz duruma dayanır; ücretsiz ekspertizde görülebilen alanları inceleyip son bedeli konuşuruz. Kaza tarihini bilmiyorsanız tahmin üretmeyin, varsa raporun tarihini paylaşın. D400 üzerinden tarif edilen bir konuma ek olarak mahalle ve gerçek giriş noktasını da isteyeceğiz. Ana yola yakın olmak, çekicinin avluya girebildiğini göstermez. Kapalı kapı, dar giriş veya aracın önündeki engeller görüşmede belli olsun. Böylece inceleme gününde araca erişim için kimin hazır bulunacağı netleşir."
      },
      {
        "title": "Mersin’de pert ve ağır hasarlı araç değerlendirmesi",
        "content": "Pert diye anlattığınız aracın dosyasındaki tespit ve mevcut tescil durumu ayrıca kontrol edilir. Ağır hasar ifadesiyle aynı işlem yolunun uygulanacağını varsaymayın. Toroslar’daki bir işletmede bekleyen araç için eski fotoğrafla bugünkü bütünlük farklı olabilir; sökülen aksamı ve nerede tutulduğunu öğrenin. Son bedeli teslimde verilecek kapsamla birlikte belirleyelim. Siz şehir dışındaysanız raporu paylaşan kişiyle aracı gösterecek kişinin iletişimini düzenleyebilirsiniz. Resmî işlemi yapacak kişinin yetkisi ise noterle teyit edilir. Teklifin kabul edilmesi belge eksiklerini kendiliğinden tamamlamaz. Mevcut kayda uygun hazırlık netleşince noter ve teslim saatini birlikte planlarız. İnceleme için aracı başka ilçeye götürmeniz gerekmez; bulunduğu noktayı bize bildirmeniz yeterlidir."
      },
      {
        "title": "Mersin’de hurda ve çekme belgeli araç için kayıt ayrımı",
        "content": "Erdemli veya Anamur’da yıllardır kullanılmayan bir otomobile günlük dilde hurda denebilir. Bu ifade resmî hurda kaydı bulunduğunu göstermez. Çekme belgesi de hurda belgesiyle aynı değildir; elinizdeki evrakın hangi durumu gösterdiğini ilk görüşmede belirtin. Devre uygun aracın noter hazırlığıyla hurdaya ayırma yolundaki yetkili teslim ve kayıt kapatma hazırlığı ayrı ele alınır. İşlem yolu mevcut belge üzerinden teyit edilir. Biz satın alma değerlendirmemizi yaparken teslimin kime ve hangi evrakla yapılacağını da netleştirmenizi isteriz. Anahtar, araç konumu ve kayıt sahibi bilgilerini birlikte toparlayın. Belge kayıpsa bunu randevu gününe bırakmadan bildirin; tamamlanması gereken adım ilgili işlem yerine sorulur."
      },
      {
        "title": "Mersin’de yanık, sel, dolu ve motor-şanzıman arızalı araçlar",
        "content": "Yanık araçta yangının etkilediğini bildiğiniz bölümleri anlatın; fotoğraf için erişilemeyen alanı zorlamanız gerekmez. Sel hasarında suya maruz kalma bilgisini ve varsa raporu paylaşın; sırf kıyıda beklemesi böyle bir hasarı kanıtlamaz. Dolu hasarı için genel gövde görüntüleriyle yakın planları birlikte gönderin. Motor veya şanzıman arızalı aracın bilinen son çalışma ve hareket durumunu aktarın; yeni bir çalıştırma denemesi istemiyoruz. Mut’ta veya Çamlıyayla’da bulunan bir araç için mahalle konumu ve yükleme alanı özellikle planlamaya eklenir. Arıza adı kesinleşmediyse belirtileri anlatmanız yeterlidir. Her hasarı kendi bilgisiyle değerlendirip ücretsiz ekspertizin kapsamını konuşuruz. Aynı araçta birden fazla sorun varsa hepsini aynı mesajda belirtin."
      },
      {
        "title": "Mersin’de ilçeler arası inceleme, çekici ve noter planı",
        "content": "Tarsus’taki araçla Mezitli’deki kayıt sahibinin aynı anda aynı yerde bulunması ilk görüşme için şart değildir. Önce incelemeyi gösterecek kişiyi ve açık konumu belirleyelim. Silifke veya daha farklı bir ilçedeki araç için ulaşım süresini konumu görmeden kesinleştirmiyoruz. Alımı gerçekleşen aracın gerekli çekici masrafı ve noter satışındaki noter masrafı bize aittir. Kapsamdaki satışta bedel devir öncesi Güvenli Ödeme Sistemi’ne aktarılır; devirle satıcıya geçer. Noter sonrası aynı gün ödeme sunuyoruz. Belgeler ve işlem uygunluğu hazır olduğunda randevuyu netleştiririz. WhatsApp’tan fotoğraf, marka-model ve mevcut belge bilgisini gönderin; telefonla giriş saatini de anlatabilirsiniz. Adres değişirse taşıma planını güncelleyelim."
      }
    ],
    "faqs": [
      {
        "question": "Tarsus’taki araç için Mezitli’den başvuru yapabilir miyim?",
        "answer": "Evet, ilk görüşmeyi bulunduğunuz yerden yürütebilirsiniz. Aracı kimin göstereceğini ve açık konumunu paylaşın."
      },
      {
        "question": "Anamur’daki araç için merkeze gelmek gerekiyor mu?",
        "answer": "Önce aracın mevcut yerini değerlendiriyoruz. İnceleme ve çekici planını konum ve erişim bilgisiyle birlikte oluştururuz."
      },
      {
        "question": "Çalışmayan araç için teklif alabilir miyim?",
        "answer": "Güncel fotoğraflar ve bilinen son durumla başvurabilirsiniz. Yeni bir çalıştırma denemesi yapmanız gerekmez."
      },
      {
        "question": "Çekme belgeli araçta hangi evrakı göndereyim?",
        "answer": "Mevcut tescil ve çekme kaydına ilişkin bilgiyi paylaşın. Satışa uygunluk ve temsil şartları noterle teyit edilir."
      }
    ]
  },
  "samsun": {
    "metaTitle": "Samsun Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "Samsun’da hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e yazın.",
    "intro": "Samsun’da Atakum’daki ikamet adresinizle Çarşamba’da bekleyen aracın adresi aynı olmayabilir. Bafra’dan veya iç kesimdeki bir ilçeden başvururken ilk mesajda aracın gerçek konumunu belirtin. Hasarlı, kazalı, pert, hurda ve çekme belgeli araç için fotoğrafla ön değerlendirme sunuyoruz. Biz ücretsiz ekspertizi araca erişebilen kişinin uygunluğuna göre planlıyor, son bedelden sonra belge ve teslim hazırlığını konuşuyoruz. Kıyı boyunca yer alan ilçelerle Havza veya Vezirköprü gibi ilçelerdeki adresleri aynı taşıma koşulunda varsaymıyoruz. Araban Nakit’e güncel bilgileri iletin; işlemleri birlikte düzenleyelim, hazırlık netleşince randevuyu oluşturalım.",
    "districts": [
      "Atakum",
      "İlkadım",
      "Canik",
      "Tekkeköy",
      "Bafra",
      "Çarşamba",
      "Terme",
      "Havza",
      "Vezirköprü",
      "Kavak",
      "Ladik",
      "Alaçam",
      "Yakakent",
      "Ayvacık",
      "Asarcık",
      "Salıpazarı",
      "19 Mayıs"
    ],
    "sections": [
      {
        "title": "Samsun’da hasarlı ve kazalı aracın bulunduğu yerde inceleme",
        "content": "Hasarlı araç Canik’te bir iş yerinde duruyorsa bulunduğu alanı ve giriş saatini paylaşın. Kazalı bölümün tek yakın planı yerine dört köşeden görüntü göndermeniz aracın genel durumunu anlatır. Atakum’dan görüşmeyi siz yürütebilir, araç başındaki kişi incelemeyi gösterebilir. Biz son teklifi ücretsiz ekspertizle netleştiriyoruz. Fotoğraftan sonra araç başka yere alınmışsa konumu güncelleyin. Kaza raporu varsa paylaşabilirsiniz; bulunmadığında da bildiğiniz durumla ilk görüşme başlar. Görmediğiniz bölümler için kesin bilgi vermeniz gerekmez. Anahtarın yerini ve araçla verilecek aksamı önceden öğrenmek, hem inceleme hem teslim hazırlığını somutlaştırır. Randevu sırasında kimin hazır olacağını birlikte belirleyelim. Böylece herkes aynı güncel araç bilgisini kullanır. Tekkeköy’deki Samsun Merkez OSB içinde bekliyorsa işletmenin kapı bilgisini de bu hazırlığa ekleyebilirsiniz."
      },
      {
        "title": "Samsun’da pert ve ağır hasarlı aracın kapsamı",
        "content": "Pert veya ağır hasar ifadesi, aracın mevcut belge durumunun yerine geçmez. Tekkeköy’de bir işletmede bekleyen otomobilin önceki raporuyla bugünkü hâlini birlikte ele alıyoruz. Sökülen aksamın farklı bir yerde tutulduğunu biliyorsanız son bedel konuşulmadan belirtin. Teslim kapsamı, araçla birlikte verileceklerin açık biçimde belirlenmesini gerektirir. Kayıt sahibinin şehir dışında olması hâlinde ilk değerlendirme fotoğraflarla yürüyebilir; resmî işlemi yapacak kişinin yetkisi ayrıca teyit edilir. Başka bir alıcıdan bedel aldıysanız bunun eski görüntüye mi güncel incelemeye mi dayandığını ayırın. Bizimle görüşürken rapordaki tespiti değiştirmeden aktarın. Belirsiz kaydı kesinleştirmek yerine noter hazırlığında sorulacak konu olarak işaretleyelim. Uygun işlem yolu netleşince randevuya ilerleriz."
      },
      {
        "title": "Samsun’da hurda ve çekme belgeli aracın belge hazırlığı",
        "content": "Bafra’daki bir avluda uzun süredir kullanılmayan araç için hurda ifadesi günlük konuşmada kullanılabilir. Resmî hurda kaydıysa ayrıca kontrol edilen bir statüdür. Çekme belgesi aynı anlama gelmez ve işlem yolu mevcut kayıt üzerinden belirlenir. İlk mesajda elinizde hangi evrakın olduğunu ve kayıtta kimin göründüğünü belirtin. Devre uygun araçta noter satışı planlanabilir; resmî hurdaya ayırma yolunda ilgili yetkili teslim ve kayıt kapatma şartları teyit edilir. Teslimin kime ve hangi belgeyle yapılacağını önce konuşun. Aracın çalışıyor olması yola çıkarılabileceğini tek başına göstermez. Biz taşıma hazırlığını hem konuma hem mevcut kayda göre ele alıyoruz. Eksik belgeyi inceleme gününden önce bildirebilirsiniz."
      },
      {
        "title": "Samsun’da yanık, sel, dolu ve motor-şanzıman arızası",
        "content": "Sel hasarı bulunan araç için suya maruz kalma bilgisini ve varsa raporu paylaşın; Samsun’da bulunması tek başına böyle bir geçmiş göstermez. Yanık araçta bildiğiniz etkilenen alanları belirtin. Dolu hasarını genel gövde ve yakın plan görüntülerle anlatabilirsiniz. Motor veya şanzıman arızasında son bilinen çalışma ve hareket durumunu öğrenmemiz yeterlidir; yeni deneme yapmanız gerekmez. Terme’deki bir iş yerinde bekleyen aracın anahtarını kimin tuttuğunu da söyleyin. Hasar türlerini birbirine karıştırmadan aktarmanız inceleme hazırlığını kolaylaştırır. Kaput açılamıyorsa zorlamayın; görülemeyen alanı not ederek ilerleyelim. Son bedeli mevcut bütünlük ve ücretsiz ekspertiz sonucuyla birlikte konuşuruz. Fotoğrafın tarihini belirtmeniz güncel durumu anlamamıza yardımcı olur."
      },
      {
        "title": "Samsun’da kıyı ilçeleri ve iç ilçeler için satış düzeni",
        "content": "Çarşamba’daki araçla İlkadım’daki kayıt sahibinin programını birlikte ele alabiliriz. Havza veya Vezirköprü’den başvuruda mahalle ve gerçek giriş noktasını mutlaka ekleyin. Yolculuk ve erişim koşulları görülmeden kesin teslim saati belirlemiyoruz. Ön görüşme, ücretsiz ekspertiz ve anlaşma sonrasında belgeye uygun noter hazırlığına geçilir. Alımını yaptığımız aracın gerekli çekici masrafı ve noter satışındaki noter masrafı bize aittir. Kapsamdaki satışta bedel devir öncesi Güvenli Ödeme Sistemi’ne aktarılır, noter devriyle satıcıya geçer. İşlemi tamamlanan satışta aynı gün ödeme sunuyoruz. WhatsApp’tan fotoğraf, marka-model ve belge bilgisini gönderin; sizi ve aracı aynı noktada varsaymadan hazırlığı yapalım. Anahtar veya adres değişikliğini randevu öncesinde paylaşın."
      }
    ],
    "faqs": [
      {
        "question": "Çarşamba’daki araç için Atakum’dan başvuru yapabilir miyim?",
        "answer": "Evet, görüşmeyi bulunduğunuz yerden yürütebilirsiniz. İncelemeyi kimin göstereceğini ve aracın konumunu belirtin."
      },
      {
        "question": "Havza’daki araç için kesin çekici saati ne zaman belli olur?",
        "answer": "Konum, erişim ve alım hazırlığı görüşüldükten sonra belirlenir. İlçe adıyla tek başına süre taahhüdü vermiyoruz."
      },
      {
        "question": "Yürümeyen araçla başvuru mümkün mü?",
        "answer": "Mevcut hâliyle değerlendirme isteyebilirsiniz. Yeni bir çalıştırma denemesi yapmadan fotoğrafları gönderin."
      },
      {
        "question": "Çekme belgeli araçta normal satış yapılır mı?",
        "answer": "Mevcut kayıt ve devre uygunluk noterle teyit edilir. Çekme kaydıyla hurda kaydı aynı işlem olarak ele alınmaz."
      }
    ]
  },
  "sanliurfa": {
    "metaTitle": "Şanlıurfa Hasarlı, Kazalı, Pert Araç Alımı | Araban Nakit",
    "metaDescription": "Şanlıurfa’da hasarlı, kazalı, pert, hurda ve çekme belgeli araç alımı. Ücretsiz ekspertiz, çekici ve noter sonrası aynı gün ödeme için Araban Nakit’e yazın.",
    "intro": "Şanlıurfa’da aracın merkez ilçelerden birinde bulunmasıyla Siverek’te veya Viranşehir’de beklemesi aynı randevu hazırlığını gerektirmeyebilir. Biz ilk görüşmede hasarlı, kazalı, pert, hurda ve çekme belgeli aracın gerçek konumunu, anahtarını ve belge durumunu öğreniyoruz. Araban Nakit’e güncel fotoğrafları göndererek ön değerlendirme isteyebilirsiniz. Ücretsiz ekspertiz sonrası son bedeli ve teslim kapsamını konuşuruz. Siz Karaköprü’deyken araç başka ilçede olabilir; aracı gösterecek kişinin uygunluğunu ve kayıt sahibinin işlem hazırlığını ayrı planlayalım. Bilmediğiniz teknik ayrıntıyı tahmin etmek yerine teyit bekleyen konu olarak belirtmeniz yeterlidir; hazırlığı buna göre birlikte yürütelim.",
    "districts": [
      "Eyyübiye",
      "Haliliye",
      "Karaköprü",
      "Siverek",
      "Viranşehir",
      "Birecik",
      "Suruç",
      "Akçakale",
      "Ceylanpınar",
      "Harran",
      "Bozova",
      "Halfeti",
      "Hilvan"
    ],
    "sections": [
      {
        "title": "Şanlıurfa’da hasarlı ve kazalı araçta açık konum bilgisi",
        "content": "Haliliye’deki hasarlı araç için mahalle ve gerçek giriş noktasını birlikte paylaşın. Kazalı araç Birecik’te bir avluda duruyorsa, aracı kimin göstereceğini ve anahtarın nerede olduğunu öğrenin. Ön görüşmede dört köşeden görüntülerle hasarlı alanın yakın planlarını kullanıyoruz. Son bedel ücretsiz ekspertizden sonra netleşir. Eski fotoğrafların ne zamana ait olduğunu belirtin; o tarihten sonra araç taşınmış veya bütünlüğü değişmiş olabilir. Rapor bulunuyorsa ekleyebilirsiniz, bulunmadığında bildiğiniz durumla başlayabilirsiniz. Görmediğiniz bölümü kesin bilgiyle tarif etmeniz gerekmez. İnceleme saati, araç başındaki kişinin erişim sağlayabildiği zamana göre düzenlenir. Güncel değişiklikleri aynı görüşmeye ekleyerek son teklifin hangi duruma dayandığını birlikte açık tutalım."
      },
      {
        "title": "Şanlıurfa’da pert ve ağır hasarlı araçta doğru kapsam",
        "content": "Pert ifadesinin hangi tespiti anlattığını mevcut raporla karşılaştırmak yararlıdır. Ağır hasarlı araç için resmî kayıt ve araç bütünlüğünü ayrı kontrol ediyoruz. Eyyübiye’deki bir işletmede sökülen aksam başka yerdeyse teslimde verilecek kapsamı öğrenin. Biz son bedeli bu güncel bilgiler ve ücretsiz ekspertizle netleştiriyoruz. Kayıt sahibinin Viranşehir’de, aracın başka ilçede olması durumunda görüşmeyi uzaktan başlatabilirsiniz. Resmî işlem yetkisi gereken kişiyle noter hazırlığı ayrıca yürütülür. Eski bir teklifin hangi fotoğrafa dayandığını bilmeden güncel son bedelle karşılaştırmayın. Eksik rapor veya bilinen kayıt kısıtı varsa baştan söyleyin. Sonrasında noter ve teslim randevusunu uygun hazırlıkla oluşturabiliriz. İşlem yolu ilgili belge üzerinden teyit edilir."
      },
      {
        "title": "Şanlıurfa’da hurda ve çekme belgeli aracı ayırarak değerlendirme",
        "content": "Harran’da kullanılmadan bekleyen araç için günlük konuşmada hurda denebilir. Resmî hurda kaydı ise evrak üzerinden ayrıca öğrenilen bir statüdür. Çekme belgesi aynı belge değildir ve araçların işlem yolu mevcut kayda göre değişebilir. Elinizdeki tescil ve ilgili evrakı ilk görüşmede belirtin. Devre uygun araçta noter hazırlığı yapılır; hurdaya ayırma gerektiğinde ilgili yetkili teslim ve kayıt kapatma şartları teyit edilir. Aracın kime ve hangi belge karşılığında verileceği teslim öncesinde açıklığa kavuşmalıdır. Belgeye ulaşamıyorsanız kimde bulunduğunu öğrenmeniz yeterli bir başlangıçtır. Biz satın alma değerlendirmesiyle resmî teslim hazırlığını birlikte konuşuruz. Aracın çalışması, kaydına uygun taşıma ihtiyacını tek başına ortadan kaldırmaz."
      },
      {
        "title": "Şanlıurfa’da yanık, sel, dolu ve motor-şanzıman arızası",
        "content": "Yanık araç için yangından etkilendiğini bildiğiniz bölümleri görüntüleyin; erişilemeyen alanı zorlamayın. Sel hasarında suya maruz kalma bilgisini ve varsa raporu ekleyin. Dolu hasarını gövdenin genel görünümüyle ayrıntıları birlikte göstererek anlatabilirsiniz. Motor veya şanzıman arızalı araçta bilinen çalışma ve hareket durumunu ayrı soruyoruz. Yeni deneme yapmanız gerekmez. Suruç’ta veya Akçakale’deki aracın beklediği alanın kapısı ve yükleme yaklaşımı da görüşmede belirtilmelidir. İlçeden veya bölgesel olaylardan araç geçmişi varsaymıyoruz. Her aracı kendi güncel durumu ve mevcut belgesiyle ele alıyoruz. Ücretsiz ekspertiz sonrası son bedeli ve teslim kapsamını birlikte netleştirelim. Teknik tespit kesinleşmediyse belirtileri anlatmanız ön değerlendirme için yeterlidir."
      },
      {
        "title": "Şanlıurfa’da farklı ilçelerdeki araç ve kayıt sahibi için plan",
        "content": "Siverek’teki araç için Karaköprü’den başvururken aracın yanına gitmeden fotoğraf ve konum toplayabilirsiniz. Yerinde erişebilen kişi belirlendikten sonra inceleme planı yapılır. Ceylanpınar veya Halfeti’deki araçta adres görülmeden kesin varış saati söylemiyoruz. Anlaşma ve devre uygunluk netleşince noter hazırlığına geçilir. Alımını gerçekleştirdiğimiz aracın gerekli çekici ve noter masrafı bize aittir. Kapsamdaki satışta bedel devir öncesi Güvenli Ödeme Sistemi’ne aktarılır ve noter devriyle satıcıya geçer. İşlemi tamamlanan noter satışında aynı gün ödeme sunuyoruz. WhatsApp’tan fotoğrafları, marka-model ve mevcut evrak bilgisini gönderin; telefonla giriş koşullarını da anlatabilirsiniz. Randevu öncesinde anahtar ve adres değişikliklerini bize bildirmeniz yararlı olacaktır."
      }
    ],
    "faqs": [
      {
        "question": "Siverek’teki araç için Karaköprü’den görüşebilir miyim?",
        "answer": "Evet, ilk değerlendirmeyi fotoğraflarla başlatabilirsiniz. Aracı yerinde gösterecek kişinin uygunluğunu ayrıca belirleyelim."
      },
      {
        "question": "Viranşehir’den araç getirmek gerekiyor mu?",
        "answer": "Önce mevcut yerdeki inceleme ve erişim koşullarını görüşüyoruz. Alım gerçekleşirse gerekli çekici masrafını biz karşılıyoruz."
      },
      {
        "question": "Aracın motoru çalışmıyorsa ne paylaşayım?",
        "answer": "Bilinen son durumu ve güncel görüntüleri gönderin. Yeni bir deneme yapmanız gerekmez."
      },
      {
        "question": "Çekme belgesi olan aracın evrakı nasıl kontrol edilir?",
        "answer": "Mevcut kayıt ve belge bilgisi ilk görüşmede alınır. Devre uygunluk ve varsa temsil şartları noterle teyit edilir."
      }
    ]
  }
};
