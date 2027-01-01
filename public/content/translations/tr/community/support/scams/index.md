---
title: "Dolandırıldım veya fonlarımı kaybettim"
metaTitle: "Dolandırıcılık yardımı ve bildirme"
description: "Dolandırıldıysanız ne yapmalısınız, kalan varlıklarınızı nasıl güvence altına alırsınız ve dolandırıcılığı nereye bildirebilirsiniz."
lang: tr
---

Kripto para dolandırıcılıkları, finans ve teknoloji profesyonelleri de dahil olmak üzere her deneyim seviyesinden insanı hedef alır. Yalnız değilsiniz ve burada olmanız doğru bir ilk adımdır.

<Alert variant="error">
<AlertEmoji text=":rotating_light:"/>
<AlertContent>
<AlertDescription>

**Hiç kimse blokzincir işlemlerini geri alamaz.** Birisi sizinle iletişime geçip bir ücret karşılığında fonlarınızı kurtarabileceğini iddia ederse, bu neredeyse kesinlikle ikinci bir dolandırıcılıktır. Aşağıdaki [kurtarma dolandırıcılıkları](#recovery-scams) bölümüne bakın.

</AlertDescription>
</AlertContent>
</Alert>

## Ne oldu? {#what-happened}

- [Bir dolandırıcıya kripto gönderdim veya imzalamamam gereken bir şeyi imzaladım](#secure-assets)
- [Borsa hesabım hacklendi veya fonlarımı çekemiyorum](#exchanges)
- [Değersiz veya satamadığım bir token satın aldım](#worthless-tokens)
- [Test ağı ETH'si veya token'ları satın aldım](#testnet-tokens)
- [Birisi fonlarımı kurtarmayı teklif ediyor](#recovery-scams)

## Kalan varlıklarınızı güvence altına alın {#secure-assets}

Bir dolandırıcıyla etkileşime girdiyseniz veya cüzdanınızın ele geçirildiğinden şüpheleniyorsanız, derhal bu adımları atın. Hesabınız boşsa, işlem ücretlerini ödemek için ona ETH göndermeyin: ele geçirilmiş bir hesap, gelen her şeyi anında alacak şekilde ayarlanmış olabilir.

1. **Kalan fonları**, güvendiğiniz bir cihazda oluşturulmuş, **yeni bir kurtarma ifadesine** sahip yeni bir cüzdana **taşıyın**. Aynı cüzdan içindeki yeni bir hesap güvenli değildir
2. **token onaylarını iptal edin.** Dolandırıcılar genellikle sizi sınırsız token harcamasını onaylamanız için kandırır. Bu izinleri iptal etmek, cüzdanınızın daha fazla boşaltılmasını önler. Kurtarma ifadeniz veya özel anahtarınız açığa çıktıysa bu adımı atlayın: dolandırıcı token'larınızı doğrudan taşıyabilir, bu nedenle o hesabı kaybedilmiş olarak kabul edin
3. Bağlantılı olabilecek tüm borsa hesaplarındaki **şifreleri değiştirin**
4. Kripto ile ilgili tüm hesaplarda **iki faktörlü kimlik doğrulamayı (2FA) etkinleştirin**
5. **Hesabınızın başkasının koduna bağlı olup olmadığını kontrol edin.** Dolandırıcılar, hesabınızı kontrol etmelerini sağlayan bir "hesap yetki devri" imzalamanız için sizi kandırabilir. Kendiniz ayarlamadıysanız [bunu kontrol edin ve kaldırın](/guides/how-to-check-and-remove-eip-7702-delegation/). İptal etme işleminde olduğu gibi, bu da yalnızca kurtarma ifadeniz hala güvendeyse işe yarar

Fonlar şu anda boşaltılıyorsa, [SEAL 911](https://securityalliance.org/our-work/seal-911) sizi aktif hack olaylarına müdahale eden gönüllü güvenlik araştırmacılarıyla buluşturur. Dolandırıcılar da kurtarma yardımcısı gibi davrandığından, onlara yalnızca resmi web siteleri üzerinden ulaşın.

### Token onayları nasıl iptal edilir {#revoke-approvals}

Bir merkeziyetsiz uygulama (dapp) veya akıllı sözleşme ile etkileşime girdiğinizde, ona token'larınızı harcama izni vermiş olabilirsiniz. Bir dolandırıcı sizi kötü niyetli bir sözleşmeyi onaylamanız için kandırdıysa, ilk dolandırıcılıktan sonra bile token'larınızı boşaltmaya devam edebilir.

Onayları kontrol etmek ve iptal etmek için şu araçları kullanın:

- [Revoke.cash](https://revoke.cash/): tüm aktif onayları görmek ve iptal etmek için cüzdanınızı bağlayın
- [Revokescout](https://eth.blockscout.com/essential-dapps/revoke): Blockscout aracılığıyla onayları kontrol edin ve iptal edin
- [Etherscan Token Approval Checker](https://etherscan.io/tokenapprovalchecker): Etherscan aracılığıyla onayları kontrol edin ve iptal edin

<DocLink href="/guides/how-to-revoke-token-access/">
  Adım adım rehber: Token erişimi nasıl iptal edilir
</DocLink>

## Merkezi bir borsa kullanıyorsanız {#exchanges}

Coinbase, Kraken veya Binance gibi borsalar kriptoyu sizin adınıza tutar. Kontrol ettiğiniz bir cüzdanın aksine, bazen hala kendi platformlarında bulunan fonları dondurabilir veya kurtarabilirler, bu nedenle onlarla hızlıca iletişime geçin.

- **Borsa hesabınız hacklendiyse,** hemen borsanın destek ekibiyle iletişime geçin, ancak bunu yalnızca resmi web sitesi veya uygulaması üzerinden yapın. Sosyal medyadaki ve arama ağı reklamlarındaki sahte destek hesapları tam olarak bu durumdaki insanları hedefler. Ardından şifrenizi değiştirin, iki faktörlü kimlik doğrulamayı yeniden ayarlayın ve tanımadığınız çekim adreslerini, API anahtarlarını veya cihazları kontrol edin
- **Bir borsadan bir dolandırıcıya kripto gönderdiyseniz,** borsa çekim işlemini geri alamaz. Yine de durumu borsaya ve kolluk kuvvetlerine bildirin. Fonlar başka bir borsaya ulaştıysa, o borsa onları dondurabilir
- **Bir "platform"** önce bir ücret, vergi veya depozito ödemediğiniz sürece **çekim yapmanıza izin vermiyorsa**, bu bir dolandırıcılıktır. Para göndermeyi bırakın. Gerçek borsalar ücretleri bakiyenizden düşer; asla önce daha fazla göndermenizi istemezler
- **Bir borsa kapanır veya çekim işlemlerini dondurursa,** parayı geri almak genellikle iflas talebi gibi resmi bir yasal süreçten geçer. Dolandırıcılar, borsanın adını gösteren ancak farklı bir adresten gelen sahte "fonlarınızı talep edin" e-postaları gönderir, bu nedenle sadece isme değil, gönderenin tam e-posta adresine bakın ve yalnızca borsanın resmi web sitesinden veya mahkeme tarafından atanan yöneticiden gelen bağlantıları takip edin

## Değersiz bir token satın aldıysanız {#worthless-tokens}

Herkes bir token oluşturabilir, ona herhangi bir isim verebilir ve gerçek bir token'ın kopyası da dahil olmak üzere onu değerli gösterebilir. Sıfıra düşen, satılamayan veya sahte olduğu ortaya çıkan bir tane satın aldıysanız:

- Onu "kilidini açmak" veya satmak için **daha fazla para göndermeyin** veya hiçbir şeyi onaylamayın. Yalnızca yaratıcısının satabileceği şekilde oluşturulmuş token'lar yaygın bir tuzaktır
- **Beklemediğiniz token'ları görmezden gelin.** Cüzdanınıza bir tane geldiyse, adındaki bağlantıları ziyaret etmeyin veya onu satmaya çalışmayın
- Tekrar bir şey satın almadan önce **sözleşme adresini** projenin resmi web sitesinde listelenen adresle **karşılaştırın**
- Başkalarını uyarmak için **token'ın sözleşme adresini** Chainabuse veya Etherscan'de **bildirin**

Bir token'ın değer kaybetmesinden kaynaklanan kayıplar genellikle kurtarılamaz ve yatırımcıların parasıyla bir projeyi terk eden anonim yaratıcılar ("rug pull") nadiren yakalanır.

<DocLink href="/guides/how-to-id-scam-tokens/">
  Dolandırıcı token'lar nasıl tespit edilir
</DocLink>

## Test ağı ETH'si veya token'ları satın aldıysanız {#testnet-tokens}

Test ağları, geliştiriciler için pratik ağlarıdır. Sepolia ETH gibi ETH ve token'larının ücretsiz olması amaçlanmıştır ve **hiçbir gerçek değeri yoktur**. Birisi size test ağı token'larını gerçekmiş gibi sattıysa veya bunları gerçek ETH'ye dönüştürme sözü verdiyse, bu bir dolandırıcılıktı.

Cüzdanınız beklemediğiniz bir bakiye gösteriyorsa, hangi ağda olduğunu kontrol edin. Test ağı ETH'sine ihtiyaç duyan geliştiriciler bunu [musluklardan (faucets)](/developers/docs/networks/#sepolia) ücretsiz olarak alabilirler.

## Dolandırıcı adreslerini ve web sitelerini bildirin {#report}

Bildirimde bulunmak diğer kullanıcıları uyarmaya yardımcı olur ve kolluk kuvvetlerinin soruşturmalarına destek olabilir. Her şeyi belgeleyin: işlem hash'leri, cüzdan adresleri, ekran görüntüleri ve dolandırıcıyla olan her türlü iletişim.

### Bir dolandırıcı adresini bildirin {#report-address}

- [Chainabuse](https://www.chainabuse.com/): topluluk odaklı dolandırıcılık ve sahtekarlık bildirim veritabanı. Raporlar gönderin ve bilinen dolandırıcı adreslerini arayın
- [Etherscan report](https://info.etherscan.com/report-address/): en çok kullanılan Ethereum blok gezgini üzerinde bir adresi işaretleyin
- [CryptoScamDB](https://cryptoscamdb.org/): kripto para dolandırıcılıklarını izleyen açık kaynaklı veritabanı

### Bir dolandırıcı web sitesini veya sosyal medya hesabını bildirin {#report-website}

- [PhishTank](https://phishtank.org/): kimlik avı (phishing) URL'lerini gönderin ve doğrulayın
- [Google Safe Browsing](https://safebrowsing.google.com/safebrowsing/report_phish/): kimlik avı sitelerini Chrome ve diğer tarayıcılarda engellenmeleri için Google'a bildirin
- [Netcraft](https://report.netcraft.com/report): kötü niyetli ve dolandırıcı web sitelerini bildirin
- Doğrudan dolandırıcılığın gerçekleştiği sosyal medya platformunda bildirin (Twitter/X, Discord, Telegram'ın hepsinde bildirme özellikleri vardır)

### Kolluk kuvvetlerine bildirin {#report-law-enforcement}

- **Amerika Birleşik Devletleri:** [FBI İnternet Suçları Şikayet Merkezi (IC3)](https://www.ic3.gov/)
- **Birleşik Krallık:** [Dolandırıcılık Bildirimi](https://www.reportfraud.police.uk/) (İngiltere, Galler ve Kuzey İrlanda; İskoçya'da 101 numaralı telefondan İskoçya Polisini arayın)
- **Avrupa Birliği:** [Europol](https://www.europol.europa.eu/report-a-crime)
- **Diğer ülkeler:** yerel polisinize şikayette bulunun. Kripto para dolandırıcılığı çoğu yargı bölgesinde bir suçtur

## Ne olduğunu analiz edin {#analyze}

Fonlarınızın nereye gittiğini anlamak raporlamaya yardımcı olabilir ve fonlar merkezi bir borsaya ulaşırsa kurtarma çabalarını destekleyebilir.

- [Blockscout](https://eth.blockscout.com/): fonların nereye gönderildiğini görmek için herhangi bir işlem hash'ini veya cüzdan adresini arayabileceğiniz açık kaynaklı blok gezgini
- [Etherscan](https://etherscan.io/): fonların nereye gönderildiğini görmek için herhangi bir işlem hash'ini veya cüzdan adresini arayın
- [Chainabuse araması](https://www.chainabuse.com/): bir adresin daha önce başka mağdurlar tarafından bildirilip bildirilmediğini kontrol edin
- BlockSec tarafından sunulan [MetaSleuth](https://metasleuth.io/): fon akışlarını haritalandıran görsel işlem izleme aracı

**Fonlar merkezi bir borsaya (Coinbase, Binance, Kraken gibi) gönderildiyse**, işlem detaylarıyla birlikte derhal destek ekipleriyle iletişime geçin. Borsalar bazen dolandırıcılık şüphesiyle işaretlenmiş hesapları dondurabilir.

## Acı gerçek {#hard-truth}

Ethereum merkeziyetsiz olduğu için hiçbir merkezi otorite işlemleri geri alamaz veya çalınan fonları kurtaramaz. Bir işlem blokzincir üzerinde onaylandıktan sonra kesindir.

Bildirimde bulunmak yine de değerlidir. Raporlar, kolluk kuvvetlerinin organize dolandırıcılık şebekelerini izlemesine yardımcı olur ve Chainabuse ile Etherscan'de adresleri işaretlemek gelecekteki potansiyel mağdurları uyarır.

## Kurtarma dolandırıcılıklarına dikkat edin {#recovery-scams}

Kurtarma dolandırıcılıkları özellikle halihazırda fonlarını kaybetmiş kişileri hedef alır. Dolandırıcılar, dolandırıldığından bahseden kişiler için sosyal medyayı izler, ardından "blokzincir araştırmacıları" veya "kripto kurtarma uzmanları" kılığına girerek onlara ulaşır.

Peşin bir ücret karşılığında çalınan kriptonuzu izlemeyi ve kurtarmayı vaat ederler. Siz ödeme yaptıktan sonra ortadan kaybolurlar. Bazıları polis veya devlet kurumları gibi davranır veya sizi sahte suç bildirme web sitelerine yönlendirir, bu nedenle resmi bir bildirim sitesinin adresini tarayıcınıza kendiniz yazın.

**Hiçbir meşru hizmet blokzincir işlemlerini geri alamaz.** Bunu vaat eden herkes yalan söylüyordur. Bu, en yaygın devam niteliğindeki dolandırıcılıklardan biridir.

## Dikkat edilmesi gereken dolandırıcılık türleri {#scam-types}

Dolandırıcılar, sahte çekilişlerden ve taklitçilerden imza tuzaklarına kadar aynı birkaç numarayı tekrar kullanırlar. Bunları öğrenmek, tekrar hedef alınmaktan kaçınmanın en iyi yoludur: [kripto dolandırıcılıkları nasıl tespit edilir](/security/scams/) bölümüne bakın.
