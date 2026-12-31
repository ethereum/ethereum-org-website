---
title: "Ethereum'u kuantum bilgisayarlara hazırlamak"
description: "Kuantum bilgisayarların Ethereum için ne anlama gelebileceği, Ethereum'un kuantum sonrası güvenlikle nasıl hazırlandığı, değişikliklerin ne zaman gerçekleşeceği ve herhangi bir şey yapmanız gerekip gerekmediği."
lang: tr
image: /images/roadmap/roadmap-future.png
alt: "Ethereum roadmap"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">Çoğu ETH sahibinin kuantum hesaplama nedeniyle bugün ETH'lerini taşımasına gerek yoktur</AlertTitle>
<AlertDescription>

Halka açık olarak sergilenen hiçbir kuantum bilgisayar Ethereum'un kriptografisini kıramaz. Daha güçlü makineler bir gün bunun bir kısmını kırabilir, bu yüzden Ethereum çok önceden hazırlanıyor.

Doğrulayıcıların ilk olarak geçiş yapması planlanıyor ve hesaplar daha sonra katılabilecek. [Planlanan sıraya ve tarihlere bakın](#timeline). Bu yükseltmelerin hiçbiri cüzdan kullanıcıları için bir son tarih değildir.

Bu sadece kuantum bilgisayarlarla ilgilidir. Dolandırıcılıklar ve çalınan kurtarma ifadeleri bugün bir risktir, bu nedenle [cüzdanınızı korumaya devam edin](/security/ethereum/).

</AlertDescription>
</AlertContent>
</Alert>

## Kuantum direnci neden önemlidir? {#why-quantum-resistance-matters}

Ethereum, kimin neye sahip olduğunu kanıtlamak için kriptografi kullanır. Bir işlem gönderdiğinizde, cüzdanınız bunu gizli bir anahtarla imzalar. Herkes imzayı kontrol edebilir, ancak onu yalnızca anahtarın sahibi oluşturabilir. Ethereum'u güvence altına alan bilgisayarlar olan [doğrulayıcılar](/glossary/#validator), yeni bloklardaki oylarını aynı şekilde imzalarlar.

Yeterince güçlü bir kuantum bilgisayar, halka açık bilgilerden gizli bir anahtarı çözebilir ve bu imzaları taklit edebilir. Günümüzün kuantum bilgisayarları bunu yapmak için çok küçük ve çok fazla hata yapıyor. Yetenekli bir makinenin ne zaman var olacağını kimse bilmiyor, ancak [bugünün imzalarını kırmak için gereken makineye dair araştırma tahminleri](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) giderek küçülüyor.

Erken yükseltme yapmak, kimsenin elinde uyan bir anahtar olmadan önce kilitleri değiştirmek gibidir. Bu, Ethereum'a baskı altında aceleyle bir değişiklik yapmak yerine yeni güvenlik yöntemlerini dikkatlice tasarlamak, test etmek ve kullanıma sunmak için zaman kazandırır.

## Ethereum nasıl hazırlanıyor? {#the-plan}

Ethereum, risk altındaki kısımları hash fonksiyonlarına dayalı yöntemlerle değiştirmeyi planlıyor. Bu, Ethereum'un halihazırda kullandığı ve yeterince büyük parametrelerle kullanıldığında kuantum bilgisayarlara karşı güvenli kalması beklenen bir kriptografi türüdür. Çalışma üç alanı kapsamaktadır.

### Hesapları korumak {#protecting-accounts}

Planlanan bir yükseltme, cüzdanların kuantum dirençli olanlar da dahil olmak üzere yeni imza türleri eklemesine izin verecektir. Amaçlardan biri, insanların her token'ı yeni bir adrese taşımak yerine mevcut bir hesabı korumalarına ve nasıl güvence altına alındığını değiştirmelerine izin vermektir. Destek, cüzdanlar ve hesap türleri arasında değişiklik gösterecektir. Yeni bir imza türü eklemek tek başına yeterli değildir: hesabın orijinal anahtarının da yenisini atlayamaması için emekliye ayrılması gerekir. [Bogota yükseltmesi için planlanan](/roadmap/hegota/#other-scheduled-changes) değişiklikler bunu mümkün kılmak üzere tasarlanmıştır. DeFi protokolleri ve köprüler gibi bazı uygulamaların da kendi güvenlik güncellemelerine ihtiyacı olabilir.

### Ağı korumak {#protecting-the-network}

Doğrulayıcılar kuantum dirençli imzalara geçecek. Bunlar bugünkünden çok daha büyüktür ve doğrulayıcılar sürekli olarak oyları imzalar. Ağın sorunsuz çalışmasını sağlamak için araştırmacılar, birçok imzayı herkesin kontrol edebileceği küçük bir kanıtta birleştirmenin bir yolunu geliştiriyorlar. Bu hazır olana kadar plan, [aynı anda daha az doğrulayıcının oy kullanmasıdır](#timeline).

### Ölçeklendirme ağlarını korumak {#protecting-scaling-networks}

[Katman 2](/layer-2/) ağları, herkesin kontrol edebilmesi için verileri Ethereum'da yayınlar. Ethereum'un bu verileri doğrulamak için kullandığı yöntem olan [KZG taahhütleri](/roadmap/danksharding/#what-is-kzg), bir kuantum bilgisayar tarafından kırılabileceğinden, plan bunu değiştirmektir. Her katman 2 ağının ayrıca köprüler ve yönetici anahtarları gibi kendi sistemlerini de yükseltmesi gerekecektir.

## Değişiklikler ne zaman gerçekleşecek? {#timeline}

Değişiklikler, çeşitli ağ yükseltmeleri aracılığıyla adım adım gelecek. Planlanan yükseltmeler yayına girmeden önce hala değişebilir.

İki tarih planlanmıştır:

- **7 Ocak 2027**: Onaylayan kesintilerinde (attester slashings) geçici bir duraklama ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)), Ana Ağ'da 06:27:35 UTC'de yürürlüğe girer. Bu, sahte doğrulayıcı imzalarının aynı anda birçok doğrulayıcıyı cezalandırmak için kullanılmasını durduran bir önlemdir. Düğüm operatörleri ve doğrulayıcıların bundan önce [istemcilerini güncellemeleri](/staking/#validator-notice) gerekir.
- **26 Ocak 2027**: [Glamsterdam yükseltmesi](/roadmap/glamsterdam/) Ana Ağ için planlanmıştır.

Glamsterdam'dan sonraki yükseltmelerin kesinleşmiş tarihleri yoktur. Forkcast, Heze ve Izar için 2027'nin ilk çeyreğini öngörüyor, ancak bu bir karar değil, bir çalışma tahminidir. [29 Aralık 2026'daki çekirdek geliştirici çağrısı](https://forkcast.org/calls/acde/252/) itibarıyla planlanan sıra şöyledir:

- **Heze, bir yürütme katmanı eşlikçisi ile (tarih belirlenmedi)**: Doğrulayıcılar ve blok oluşturucular, leanXMSS anahtarları olarak bilinen kuantum dirençli anahtarları kaydedebilirler ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Bu, geçiş için hazırlık yapar, ancak kimsenin nasıl imzaladığını değiştirmez. Eşlikçi çatallanmanın henüz bir adı yoktur.
- **Izar (tarih belirlenmedi)**: Doğrulayıcılar kuantum dirençli imzalara geçer. Çekirdek geliştiriciler, 22 Aralık 2026'da [Izar için PQ Orbit'i planladı](https://forkcast.org/calls/acdc/194/). PQ Orbit ([EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)) geçici bir tasarımdır ve hala bir taslaktır. Bu taslağa göre:
  - Doğrulayıcılar, tek bir kanıtta birleştirilmeyen hash tabanlı leanXMSS imzalarıyla imzalarlar. Blokları yönetilebilir tutmak için, her [dönemde](/glossary/#epoch) yalnızca en büyük doğrulayıcılar ve geri kalanların dönüşümlü bir örneği oy kullanır.
  - Günümüzün doğrulayıcı anahtarları (BLS) kapatılır. Aktif kalabilmek için bir doğrulayıcının kesinleşmiş bir anahtar kaydına veya başka bir doğrulayıcıya geçerli bir birleştirmeye (consolidation) ihtiyacı vardır. Diğerleri çıkarılır. Kayıt için son tarih ve geç kayıt kuralları henüz netleşmedi.
  - Bugün hafif istemcilerin güvendiği senkronizasyon komitesi kaldırılır. Yerine neyin geçeceğine karar verilmemiştir.
- **Bogota (çalışma hedefi: 2027'nin ilk çeyreğinin sonu veya ikinci çeyreğinin başı)**: Çerçeve (frame) işlemleri ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)), hesapların kuantum dirençli imzalara geçiş yapmasına olanak tanır. Hesaplar otomatik olarak taşınmaz ve cüzdanların önce destek eklemesi gerekir. Çekirdek geliştiriciler bu hedefi 29 Aralık çağrısında korudular, ancak bu kesinleşmiş bir tarih değildir.

Bazı çalışmalar henüz bir yükseltmeye atanmamıştır:

- **İmzaları birleştirme**: Birçok imzayı tek bir kanıtta birleştiren yazılım olan leanVM hazır olduğunda, amaç tüm doğrulayıcıların her dönemde tekrar oy kullanmasıdır. Bunu geliştiren ekip, biçimsel doğrulama ve denetimlerden sonra leanVM'nin Temmuz 2027'nin sonuna kadar hazır olacağını tahmin ediyor. Bu bir yükseltme tarihi değildir.
- **Veri ve kullanıcı imzaları**: Araştırmacılar ayrıca KZG taahhütlerini hash tabanlı veri taahhütleriyle değiştirmeyi ve kullanıcı imzalarını birleştirmeyi planlıyorlar. Bunlar farklı yükseltmelerde gelebilir.

**"2027'nin ilk yarısı" ne anlama geliyor?** Bu, Ethereum'un post-kuantum geçişi için [Ethlabs'in belirlediği hedeftir](https://pq.ethereum.org/plan/). O zamana kadar ağın her parçasının kuantum dirençli olacağının bir garantisi değildir ve cüzdan kullanıcıları için bir son tarih değildir. Cüzdanlar ve uygulamalar, her birinin ne zaman destek eklediğine bağlı olarak yeni yöntemleri kademeli olarak benimseyecektir.

## Kullanıcıların ne yapması gerekiyor? {#what-users-need-to-do}

**Çoğu sahibin bugün hiçbir şey yapmasına gerek yok.** Cüzdanınızı her zamanki gibi kullanmaya devam edin. Bir hesabı güvence altına almanın yeni yolları planlanmaktadır, ancak destek cüzdana göre değişecektir. Neyi ne zaman destekleyeceğini öğrenmek için cüzdanınızın resmi duyurularını takip edin.

Önemli miktarda ETH tutuyorsanız veya başkaları için anahtarlar tutuyorsanız, kurulumunuzu değiştirmeden önce aşağıdaki en son kılavuzu kontrol edin. Hesabınızı şu anda kuantum güvenli hale getirdiği iddiasıyla satılan her şeye karşı dikkatli olun.

Cüzdanınızı kuantum güvenli hale getirebileceğini söyleyen hiç kimseyle **kurtarma ifadenizi asla paylaşmayın**. Bu bir dolandırıcılıktır. Cüzdan anahtarlarınızı "taşımanızı" veya "kaydetmenizi" ya da yükseltmek için ETH'nizi bir yere göndermenizi isteyenleri görmezden gelin.

<Card size="lg" title="Ethereum'un kuantum sonrası çalışmalarını takip edin" description="pq.ethereum.org; sahipler, geliştiriciler, stake edenler ve altyapı ekipleri için kılavuzlarla birlikte planı, ilerlemeyi ve araştırmayı takip eder." ctaLabel="Sizin için ne anlama geldiğini görün" href="https://pq.ethereum.org/for-you/" />

### Bir doğrulayıcı çalıştırıyorsanız {#validators}

7 Ocak ve 26 Ocak 2027'den önce yüklenmesi gereken istemci güncellemeleri var: [doğrulayıcılar için bildirimi kontrol edin](/staking/#validator-notice).

Post-kuantum anahtar kaydı henüz yayında değil, bu nedenle bugün kaydedilecek bir şey yok. Mevcut Izar taslağına göre, bir doğrulayıcının aktif kalabilmesi için kayıtlı bir anahtara veya geçerli bir birleştirmeye ihtiyacı olacaktır. [Kimlerin bir anahtar kaydettiğine ve nelerin hala açık olduğuna bakın](/roadmap/hegota/#registration).

### Ethereum üzerinde geliştirme yapıyorsanız {#developers}

- `ecrecover`, izinler (permits) ve özel doğrulayıcılar dahil olmak üzere **sözleşmelerinizin imzaları doğruladığı her yeri denetleyin**. Bogota için planlanan [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151), `ecrecover`'ın taşınan hesaplara nasıl davrandığını ve maliyetini değiştirir, bu nedenle sabit bir 3.000 gaz iletmeyin. Ayrı olarak incelemeniz gereken özel imza doğrulayıcılarını kapsamaz.
- Taşınan hesaplara karşı **token izinlerini (EIP-2612) ve transfer yetkilendirmelerini (EIP-3009) test edin**.
- **Sözleşmeleriniz `SELFDESTRUCT` kullanıyorsa**, [Bogota için planlanan kuralı](/roadmap/hegota/#selfdestruct) kontrol edin. EIP-8141 taslağına göre, bir çerçeve işlemi gönderen ve kendini yok eden bir hesap, bakiyesi hala transfer edilirken nonce, kod ve depolamasını koruyacaktır. Diğer kullanımlar bugün olduğu gibi çalışmaya devam edecektir.

[Geliştiriciler ve altyapı ekipleri için tam kılavuz](https://pq.ethereum.org/for-you/)

## Yaygın yanılgılar {#misconceptions}

- **"Kuantum bilgisayarlar zaten kripto çalabiliyor."** Halka açık olarak sergilenen hiçbir kuantum bilgisayar, Ethereum hesaplarını koruyan imzaları kıramaz.
- **"Kuantum bilgisayarlar tüm Ethereum'u kıracak."** Kriptografisinin yalnızca bir kısmı risk altındadır. Ethereum'un yeni yöntemlerinin kullandığı hash fonksiyonlarının kuantum bilgisayarlar tarafından kırılabildiği bilinmemektedir.
- **"Herkes 2027'nin ilk yarısına kadar cüzdanlarını değiştirmelidir."** Hayır. Bu, [Ethlabs'in ağın geçişi için hedefidir](https://pq.ethereum.org/plan/), cüzdanların, uygulamaların veya kullanıcıların geçiş yapması için bir son tarih değildir. [Çoğu sahibin bugün harekete geçmesine gerek yoktur](https://pq.ethereum.org/for-you/).
- **"Kuantum güvenli bir cüzdan veya token satın almam gerekiyor."** Satın almanız gereken hiçbir şey yok. Bunları satanlara karşı temkinli olun.
- **"Tüm token'larımı yeni bir adrese taşımam gerekecek."** Şart değil. Çerçeve işlemleri, mevcut hesapların nasıl güvence altına alındığını değiştirmelerine izin vermeyi amaçlamaktadır. Belirli akıllı hesaplar gibi bazı seçenekler yeni bir adres kullanır, bu nedenle cüzdanınızın neyi desteklediğini kontrol edin.

## Sıkça sorulan sorular {#faq}

<ExpandableCard title="Etkin olmayan cüzdanlara ne olacak?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Bu hala açık bir sorudur. Bazı hesaplar yıllardır kullanılmamaktadır. Sahipleri geçiş yapmaları gerektiğini bilmiyor olabilir veya erişimlerini kaybetmiş olabilirler. Ethereum topluluğu henüz bunları nasıl ele alacağı konusunda anlaşmaya varmamıştır. Hala kontrol ettiğiniz etkin olmayan bir hesabınız varsa, yeni yöntemler kullanıma sunulduğunda ve cüzdanınız bunları desteklediğinde geçiş yapabilirsiniz.

</ExpandableCard>

<ExpandableCard title="Bazı hesaplar diğerlerinden daha mı fazla riske açık?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Evet. Gelecekteki bir kuantum bilgisayarın bir hesaba saldırmak için açık anahtarına ihtiyacı olacaktır ve her hesap bunu açığa çıkarmamıştır.

ETH almak, sıradan bir Ethereum hesabının açık anahtarını açığa çıkarmaz. Yalnızca adresi görünür. Bir işlem göndermek, açık anahtarı zincir içi açığa çıkarır. Bir uygulamada oturum açmak veya bir token iznini onaylamak gibi bazı zincir dışı imzalar da, hesap hiç işlem göndermemiş olsa bile, imzayı gören kişiye bunu açığa çıkarabilir.

Yalnızca açık anahtarları hiç açığa çıkmamış hesaplar bu ekstra korumaya sahiptir. Bu kalıcı bir çözüm değildir, çünkü hesabı kullanmak anahtarı açığa çıkarır.

</ExpandableCard>

<ExpandableCard title="Ne zaman geçiş yapacağımı nasıl bileceğim?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Cüzdanınızın resmi duyurularını takip edin. Destek değişiklik gösterecektir ve her cüzdan bunu aynı anda eklemeyecektir. Ayrıca [pq.ethereum.org adresinden ilerlemeyi ve en son kılavuzu takip edebilirsiniz](https://pq.ethereum.org/for-you/). Sizi hızlı hareket etmeye teşvik eden beklenmedik mesajlara karşı temkinli olun.

</ExpandableCard>

<ExpandableCard title="EIP-7702 hesabımı kuantum güvenli hale getirir mi?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Tek başına değil. Bir EIP-7702 yetki devri, hesabınıza akıllı sözleşme kodu ekler, ancak orijinal anahtarınız onu hala kontrol eder. Kuantum güvenli bir hesap, yeni bir imza türüne ve eski anahtarı emekliye ayırmanın bir yoluna ihtiyaç duyar.

</ExpandableCard>

<ExpandableCard title="DeFi uygulamalarındaki, köprülerdeki veya katman 2 ağlarındaki fonlar ne olacak?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Hesabınızı değiştirmek, o hesabın kontrol ettiği şeyleri korur. Uygulamalar, köprüler ve katman 2 ağları kendi güvenliklerine sahiptir ve bunu ayrı ayrı güncelleyeceklerdir. Planları için her projenin kendi duyurularını takip edin.

</ExpandableCard>

## Daha fazla bilgi {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: Ethereum'un kuantum sonrası çalışmaları üzerine planlar, ilerleme ve araştırma
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_: yükseltmelerin ve tekliflerin durumu
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: çalışmanın neden şimdi gerçekleştiği
- [Ethereum'u gelişmiş yapay zekaya hazırlamak](/roadmap/security/ai-resilience/): Ethereum'un yazılımını ve kriptografisini yapay zekadaki gelişmelere karşı nasıl güçlendirdiği
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: bugünün imzalarını kırmak için gereken kuantum bilgisayar tahminleri
