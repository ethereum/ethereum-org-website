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
<AlertTitle size="lg">ETH'niz bugün güvende. Çoğu sahibin henüz bir şey yapmasına gerek yok.</AlertTitle>
<AlertDescription>

Halka açık olarak sergilenen hiçbir kuantum bilgisayar Ethereum'un kriptografisini kıramaz. Daha güçlü makineler bir gün bunun bir kısmını kırabilir, bu yüzden Ethereum çok önceden hazırlanıyor.

Aralık 2026 itibarıyla, [Ethereum'un post-kuantum planındaki hedef](https://pq.ethereum.org/plan/), post-kuantum bir Ethereum temel katmanı için 2027'nin ilk yarısıdır. Bu, ağ için bir hedeftir, cüzdan kullanıcıları için bir son tarih değildir. Cüzdanlar, uygulamalar ve kullanıcılar zamanla geçiş yapacaktır.

</AlertDescription>
</AlertContent>
</Alert>

## Kuantum direnci neden önemlidir? {#why-quantum-resistance-matters}

Ethereum, kimin neye sahip olduğunu kanıtlamak için kriptografi kullanır. Bir işlem gönderdiğinizde, cüzdanınız bunu gizli bir anahtarla imzalar. Herkes imzayı kontrol edebilir, ancak onu yalnızca anahtarın sahibi oluşturabilir. Ethereum'u güvence altına alan bilgisayarlar olan [doğrulayıcılar](/glossary/#validator), yeni bloklardaki oylarını aynı şekilde imzalarlar.

Yeterince güçlü bir kuantum bilgisayar, halka açık bilgilerden gizli bir anahtarı çözebilir ve bu imzaları taklit edebilir. Günümüzün kuantum bilgisayarları bunu yapmak için çok küçük ve çok fazla hata yapıyor. Yetenekli bir makinenin ne zaman var olacağını kimse bilmiyor, ancak [bugünün imzalarını kırmak için gereken makineye dair araştırma tahminleri](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) giderek küçülüyor.

Erken yükseltme yapmak, kimsenin elinde uyan bir anahtar olmadan önce kilitleri değiştirmek gibidir. Bu, Ethereum'a baskı altında aceleyle bir değişiklik yapmak yerine yeni güvenlik yöntemlerini dikkatlice tasarlamak, test etmek ve kullanıma sunmak için zaman kazandırır.

## Ethereum nasıl hazırlanıyor? {#the-plan}

Ethereum, risk altındaki parçaları hash fonksiyonlarına dayalı yöntemlerle değiştirmeyi planlıyor. Bu, Ethereum'un halihazırda kullandığı ve yeterince büyük parametrelerle kullanıldığında kuantum bilgisayarlara karşı güvenli kalması beklenen bir kriptografi türüdür. Çalışma üç alanı kapsamaktadır.

### Hesapları korumak {#protecting-accounts}

Planlanan bir yükseltme, cüzdanların kuantum dirençli olanlar da dahil olmak üzere yeni imza türleri eklemesine olanak tanıyacaktır. Amaç, her bir Token'ı yeni bir adrese taşımak yerine mevcut hesabınızı korumanız ve nasıl güvence altına alındığını değiştirmenizdir. Yeni bir imza türü eklemek tek başına yeterli değildir: hesabın orijinal anahtarının da yenisini atlayamaması için emekliye ayrılması gerekir. [Hegotá yükseltmesi için planlanan](/roadmap/hegota/#other-scheduled-changes) değişiklikler bunu mümkün kılmak üzere tasarlanmıştır. DeFi protokolleri ve köprüler gibi bazı uygulamaların da kendi güvenlik güncellemelerine ihtiyacı olabilir.

### Ağı korumak {#protecting-the-network}

Doğrulayıcılar kuantum dirençli imzalara geçecek. Bunlar bugünkünden çok daha büyüktür ve doğrulayıcılar sürekli olarak oyları imzalar. Ağın sorunsuz çalışmasını sağlamak için araştırmacılar, birçok imzayı herkesin kontrol edebileceği küçük bir kanıtta birleştirmenin bir yolunu geliştiriyorlar.

### Ölçeklendirme ağlarını korumak {#protecting-scaling-networks}

[Katman 2](/layer-2/) ağları, herkesin kontrol edebilmesi için Ethereum'a veri yayınlar. Ethereum'un bu verileri doğrulamak için kullandığı yöntem olan [KZG taahhütleri](/roadmap/danksharding/#what-is-kzg), bir kuantum bilgisayar tarafından kırılabileceğinden değiştirilecektir. Her katman 2 ağının ayrıca köprüler ve yönetici anahtarları gibi kendi sistemlerini de yükseltmesi gerekecektir.

## Değişiklikler ne zaman gerçekleşecek? {#timeline}

Değişiklikler, çeşitli ağ yükseltmeleri aracılığıyla adım adım gelecek. Planlanan yükseltmeler yayına girmeden önce hala değişebilir.

Aralık 2026 itibarıyla, [Ethereum'un post-kuantum planı](https://pq.ethereum.org/plan/) şu adımları belirlemektedir:

- **Şimdi**: Araştırma ve istemci ekipleri yeni yöntemleri test ağlarında test ediyor.
- **2027'nin ilk çeyreği (tercih edilen)**: [Hegotá ağ yükseltmesinin](/roadmap/hegota/), hesapların kuantum güvenli imzalara geçiş yapmasına olanak tanıması planlanıyor. Ethereum Vakfı bunu bu çeyrekte yayınlamayı tercih ediyor, ancak çekirdek geliştiriciler henüz bir tarih belirlemedi. İnsanların kullanabilmesi için cüzdanların yeni yöntemleri desteklemesi gerekecek.
- **Doğrulayıcı imzaları (henüz seçilmedi)**: Hegotá'nın, doğrulayıcıların mevcut anahtarlarının yanına kuantum dirençli anahtarlar kaydetmesine olanak tanıması planlanıyor ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Bir anahtar kaydetmek tek başına hiçbir şeyi değiştirmez, ancak geçişten önce her doğrulayıcının bir tane kaydetmesi gerekecektir. Doğrulayıcıların daha sonra nasıl geçiş yapacağı ve bunun Izar'da mı yoksa daha sonraki bir yükseltmede mi gerçekleşeceği hala kararlaştırılmaktadır.
- **2027'nin ilk yarısı (hedef)**: Ethlabs'in 8 Aralık 2026'da belirlediği hedef olan post-kuantum bir Ethereum temel katmanı.
- **Bundan sonra**: Cüzdanlar, uygulamalar ve kullanıcılar yeni yöntemlere geçer. Bu zaman alacaktır ve kesin bir tarih yoktur.

Bu yükseltmelerin hiçbirinin henüz kesinleşmiş bir tarihi yoktur ve hiçbiri cüzdan kullanıcıları için bir son tarih değildir.

## Kullanıcıların ne yapması gerekiyor? {#what-users-need-to-do}

**Çoğu sahibin bugün hiçbir şey yapmasına gerek yok.** Cüzdanınızı her zamanki gibi kullanmaya devam edin. Yeni yöntemler hazır olduğunda, cüzdan sağlayıcılarının nasıl geçiş yapılacağını açıklaması beklenmektedir.

Önemli miktarda ETH tutuyorsanız veya başkaları için anahtarlar tutuyorsanız, kurulumunuzu değiştirmeden önce aşağıdaki en son kılavuzu kontrol edin. Hesabınızı şu anda kuantum güvenli hale getirdiği iddiasıyla satılan her şeye karşı dikkatli olun.

Cüzdanınızı kuantum güvenli hale getirebileceğini söyleyen hiç kimseyle **kurtarma ifadenizi asla paylaşmayın**. Bu bir dolandırıcılıktır. Cüzdan anahtarlarınızı "taşımanızı" veya "kaydetmenizi" ya da yükseltmek için ETH'nizi bir yere göndermenizi isteyenleri görmezden gelin.

<Card size="lg" title="Ethereum'un kuantum sonrası çalışmalarını takip edin" description="pq.ethereum.org; sahipler, geliştiriciler, stake edenler ve altyapı ekipleri için kılavuzlarla birlikte planı, ilerlemeyi ve araştırmayı takip eder." ctaLabel="Sizin için ne anlama geldiğini görün" href="https://pq.ethereum.org/for-you/" />

## Yaygın yanılgılar {#misconceptions}

- **"Kuantum bilgisayarlar zaten kripto çalabiliyor."** Halka açık olarak sergilenen hiçbir kuantum bilgisayar, Ethereum hesaplarını koruyan imzaları kıramaz.
- **"Kuantum bilgisayarlar tüm Ethereum'u kıracak."** Kriptografisinin yalnızca bir kısmı risk altındadır. Ethereum'un yeni yöntemlerinin kullandığı hash fonksiyonlarının kuantum bilgisayarlar tarafından kırılabildiği bilinmemektedir.
- **"Herkes 2027'nin ilk yarısına kadar cüzdanlarını değiştirmelidir."** Hayır. [Ethereum'un post-kuantum planı](https://pq.ethereum.org/plan/), tüm cüzdanların, uygulamaların veya kullanıcıların geçiş yapması için bir son tarih değil, Ethereum'un temel katmanı için bir hedef belirler. [Çoğu sahibin bugün harekete geçmesine gerek yoktur](https://pq.ethereum.org/for-you/).
- **"Kuantum güvenli bir cüzdan veya token satın almam gerekiyor."** Satın almanız gereken hiçbir şey yok. Bunları satanlara karşı temkinli olun.
- **"Tüm token'larımı yeni bir adrese taşımam gerekecek."** Plan, hesabınızı korumanıza ve nasıl güvence altına alındığını değiştirmenize izin vermektir.

## Sıkça sorulan sorular {#faq}

<ExpandableCard title="Etkin olmayan cüzdanlara ne olacak?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Bu hala açık bir sorudur. Bazı hesaplar yıllardır kullanılmamaktadır. Sahipleri geçiş yapmaları gerektiğini bilmiyor olabilir veya erişimlerini kaybetmiş olabilirler. Ethereum topluluğu henüz bunları nasıl ele alacağı konusunda anlaşmaya varmamıştır. Hala kontrol ettiğiniz etkin olmayan bir hesabınız varsa, yeni yöntemler kullanıma sunulduğunda geçiş yapabileceksiniz.

</ExpandableCard>

<ExpandableCard title="Bazı hesaplar diğerlerinden daha mı fazla riske açık?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Evet, biraz. Bir hesap ilk işlemini gönderdiğinde, açık anahtarı zincir içi görünür hale gelir. Gelecekteki bir kuantum bilgisayarın hesaba saldırmak için bu açık anahtara ihtiyacı olacaktır. Yalnızca fon almış ve zincir içi yayınlanmış bir imzası (token izni gibi) hiç olmamış hesaplar, yalnızca adreslerini gösterir ve bu da biraz ekstra koruma sağlar. Bu koruma, hesap ilk kez bir işlem gönderdiğinde sona erer. Yine de tüm hesaplar, kullanıma sunulduğunda yeni yöntemlere geçmelidir.

</ExpandableCard>

<ExpandableCard title="Ne zaman geçiş yapacağımı nasıl bileceğim?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Yeni yöntemler kullanıma sunulduğunda cüzdan sağlayıcınızın size haber vermesi beklenmektedir. Ayrıca [pq.ethereum.org adresinden ilerlemeyi ve en son kılavuzu takip edebilirsiniz](https://pq.ethereum.org/for-you/). Sizi hızlı hareket etmeye teşvik eden beklenmedik mesajlara karşı temkinli olun.

</ExpandableCard>

<ExpandableCard title="EIP-7702 hesabımı kuantum güvenli hale getirir mi?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Tek başına değil. Bir EIP-7702 yetki devri, hesabınıza akıllı sözleşme kodu ekler, ancak orijinal anahtarınız onu hala kontrol eder. Kuantum güvenli bir hesap, yeni bir imza türüne ve eski anahtarı emekliye ayırmanın bir yoluna ihtiyaç duyar.

</ExpandableCard>

<ExpandableCard title="DeFi uygulamalarındaki, köprülerdeki veya katman 2 ağlarındaki fonlar ne olacak?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Hesabınızı değiştirmek, o hesabın kontrol ettiği şeyleri korur. Uygulamalar, köprüler ve katman 2 ağları kendi güvenliklerine sahiptir ve bunu ayrı ayrı güncelleyeceklerdir. Planları için her projenin kendi duyurularını takip edin.

</ExpandableCard>

## Daha fazla bilgi {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: Ethereum'un kuantum sonrası çalışmaları üzerine planlar, ilerleme ve araştırma
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_: planlanan her yükseltme ve teklifin canlı durumu
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: çalışmanın neden şimdi gerçekleştiği
- [Ethereum'u gelişmiş yapay zekaya hazırlamak](/roadmap/security/ai-resilience/): Ethereum'un yazılımını ve kriptografisini yapay zekadaki gelişmelere karşı nasıl güçlendirdiği
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: bugünün imzalarını kırmak için gereken kuantum bilgisayar tahminleri
