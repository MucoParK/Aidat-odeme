# Aidat Takibi

Apartman aidatlarını ve ekstra ödemeleri takip eden, telefonda ve tarayıcıda çalışan bir uygulama.

**Uygulamayı açın:** https://mucopark.github.io/Aidat-odeme/

## Neler yapar

- Her dairenin aylık aidatını ödeyip ödemediğini işaretler. Apartman çiziminde ödeyen dairelerin ışığı yanar.
- Asansör, boya gibi ekstra ödemeleri ayrı ayrı takip eder.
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

Bilgiler yalnızca kullanılan cihazda, o tarayıcıda saklanır. Hiçbir sunucuya gönderilmez ve başka cihazlarla eşitlenmez.

- Ayda bir **Ayarlar → Yedeği indir** ile yedek alın. Dosyayı WhatsApp'ta kendinize gönderin ya da Google Drive'a koyun.
- Yeni telefona geçince **Ayarlar → Yedek dosyası yükle** ile geri yükleyin.
- Tarayıcının site verilerini silerseniz kayıtlar da silinir.
- iPhone'da uygulamayı mutlaka ana ekrana ekleyerek kullanın. Safari, ana ekranda olmayan ve uzun süre açılmayan sitelerin verilerini silebilir.

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Uygulamanın tamamı |
| `manifest.webmanifest`, `icon-*.png` | Ana ekrana eklenince görünen ad ve simge |
| `sw.js` | İnternetsiz açılabilmesi için önbellek |
