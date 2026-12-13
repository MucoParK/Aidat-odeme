# Aidat Takibi

Apartman aidatlarını ve ekstra ödemeleri takip eden, telefonda ve tarayıcıda çalışan bir uygulama.

**Uygulamayı açın:** https://mucopark.github.io/Aidat-odeme/

## Neler yapar

- Her dairenin aylık aidatını ödeyip ödemediğini işaretler. Apartman çiziminde ödeyen dairelerin ışığı yanar.
- Asansör, boya gibi ekstra ödemeleri ayrı ayrı takip eder.
- Apartman giderlerini (elektrik, temizlik, bakım…) kategoriyle kaydeder; aylık toplamı ve kasada kalan parayı gösterir, gider listesini paylaşır ve yazdırır.
- Borç listesini gösterir; borcu olan daireye WhatsApp'tan hatırlatma gönderir.
- Durumu tek dokunuşla WhatsApp grubunda paylaşır.
- İmza satırlı liste yazdırır veya PDF olarak kaydeder, Excel dosyası çıkarır.
- Kurulduktan sonra internet olmadan da açılır.

## Telefona kurma

Yukarıdaki bağlantıyı telefonda açın, sonra:

- **iPhone:** Safari'de Paylaş düğmesi → **Ana Ekrana Ekle**
- **Android:** Chrome'da ⋮ menüsü → **Ana ekrana ekle** (veya **Uygulamayı yükle**)

Ana ekranda "Aidat" simgesi belirir.

## Veriler nerede durur?

**Varsayılan:** Bilgiler yalnızca kullanılan cihazda, o tarayıcıda saklanır. Ayda bir **Ayarlar → Yedeği indir** ile yedek alın; yeni telefona geçince **Ayarlar → Yedek dosyası yükle** ile geri yükleyin.

**Önerilen: Google E-Tablolar ile saklama (ücretsiz).** Veriler sizin Google hesabınızdaki bir tabloda durur. Telefon değişse de kaybolmaz, birden fazla telefondan aynı verilerle kullanılabilir. Tabloda okunaklı bir "Aidat Tablosu" sayfası da oluşur. Kurulum bir kez yapılır, yaklaşık 5 dakika sürer ve bilgisayarda yapmak daha kolaydır:

1. Uygulamada **Ayarlar → Verileri Google E-Tablolar'da saklayın** bölümüne gidin. En az 6 haneli bir PIN yazıp **Kodu kopyala**'ya basın.
2. Bilgisayarda [script.google.com](https://script.google.com/home/projects/create) adresini açın; boş bir proje açılır (açılmazsa **Yeni proje**'ye basın).
3. Oradaki yazıyı silip kodu yapıştırın ve **Kaydet**'e basın.
4. **Dağıt → Yeni dağıtım** → tür: **Web uygulaması** → "Erişimi olanlar": **Herkes** → **Dağıt**.
5. Google izin ister. "Google bu uygulamayı doğrulamadı" uyarısında **Gelişmiş → … sayfasına git** deyip izin verin. Kodu siz eklediğiniz için bu uyarı normaldir.
6. Çıkan **Web uygulaması URL'sini** uygulamaya yapıştırıp **Bağlan**'a basın. Veriler Google Drive'ınızda "Aidat Verileri" adlı bir e-tabloda tutulur.

**"Dosya şu anda açılamıyor" gibi bir hata alırsanız:** Tarayıcıda birden fazla Google hesabı açıksa Apps Script açılmayabilir. Gizli pencere açıp yalnızca kendi hesabınızla girin. Okul ya da iş hesaplarında yönetici Apps Script'i kapatmış olabilir; kişisel bir Gmail hesabı kullanın. Kurulumu telefonda değil bilgisayarda yapın.

Başka bir telefonu bağlamak için kodu yeniden kurmayın: aynı adresi ve aynı PIN'i girip **Bağlan**'a basın.

Notlar:
- Adres ve PIN'i bilen herkes verileri görebilir ve değiştirebilir. Onları yalnızca güvendiğiniz kişilerle paylaşın.
- İnternet yokken yapılan değişiklikler cihazda tutulur, bağlantı gelince tabloya gönderilir.
- Aynı anda iki telefondan değişiklik yapılırsa tablodaki son hal geçerli olur. Uygulama bunu bildirir; son işleminizi kontrol edin.

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Uygulamanın tamamı |
| `manifest.webmanifest`, `icon-*.png` | Ana ekrana eklenince görünen ad ve simge |
| `sw.js` | İnternetsiz açılabilmesi için önbellek |
| `Code.gs` | Google E-Tablolar'a yapıştırılan kod (uygulamadaki "Kodu kopyala" bunu PIN'inizle birlikte verir) |
