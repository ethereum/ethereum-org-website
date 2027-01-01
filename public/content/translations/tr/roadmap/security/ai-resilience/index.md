---
title: "Ethereum'u gelişmiş yapay zekaya hazırlamak"
description: "Yapay zekadaki gelişmelerin Ethereum'un güvenliğini nasıl değiştirdiği, nelerin risk altında olup nelerin olmadığı ve buna yanıt olarak protokolün nasıl güçlendirildiği."
lang: tr
image: /images/roadmap/roadmap-security.png
alt: "Ethereum yol haritası"
template: roadmap
summaryPoints:
  - Yapay zeka araçları artık yazılım hatalarını insanların inceleyebileceğinden daha hızlı buluyor ve hem saldıranlara hem de savunanlara yardımcı oluyor
  - Ethereum'un buna yanıtı; muhafazakar kriptografi, biçimsel doğrulama ve birçok bağımsız ekip aracılığıyla güçlendirmedir
  - Yapay zeka ve kuantum hesaplama, bugün çoğu ETH sahibinin herhangi bir şey yapmasını gerektirmiyor
---

Sadece birkaç yıl içinde yapay zeka modelleri, bir satır kodu zar zor bitirmekten, dünyadaki en çok incelenen yazılımların bazılarında gerçek güvenlik açıkları bulmaya kadar ilerledi. Onlarca yıl boyunca değeri korumak için inşa edilmiş bir ağ için bu durum güvenlik tablosunu değiştiriyor. Bu sayfa, yapay zekanın Ethereum için neleri değiştirdiğini, neleri değiştirmediğini ve buna yanıt olarak protokolün nasıl güçlendirildiğini açıklamaktadır.

Ethereum Vakfı, gelişmiş yapay zekaya ve [kuantum bilgisayarlardan gelen tehdide](/roadmap/security/quantum-resistance/) birlikte hazırlanıyor, çünkü aynı çalışmaların çoğu her ikisini de ele alıyor. Hedef, "kuantum sonrası" ve "yapay zeka sonrası" bir Ethereum'dur: her ikisinin de bulunduğu bir dünyada güvenli kalacak şekilde inşa edilmiş bir Ethereum.

<ExpandableCard title="Ethereum bugün yapay zeka riski altında mı?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

Herkese açık olarak bilinen hiçbir yapay zeka tekniği, Ethereum hesaplarını koruyan imzaları kıramaz ve çoğu ETH sahibinin yapay zeka nedeniyle herhangi bir şey yapmasına gerek yoktur. Daha yakın risk yazılımdadır: Yapay zeka, koddaki hataları bulmayı kolaylaştırıyor, bu nedenle Ethereum'un istemcilerini ve uygulamalarını geliştiren ekipler şu anda kodlarını güçlendiriyor. Araştırmacılar ayrıca yapay zekanın, günümüz imzalarının arkasındaki matematiği eninde sonunda zayıflatabilecek araştırmaları hızlandırmasını bekliyor. Doğrulayıcıların ilk olarak kuantum güvenli imzalara geçmesi planlanıyor. Onlar geçene kadar, çelişen doğrulayıcı oyları için otomatik cezalar 7 Ocak 2027'den itibaren duraklatıldı, çünkü sahte bir grup imzası aynı anda birçok doğrulayıcıyı cezalandırmak için kullanılabilir.&#x2060;<sup>[[12]](#further-reading)</sup>

</ExpandableCard>

## Yapay zeka neleri değiştiriyor {#what-ai-changes}

Yapay zeka, Ethereum'un güvenliğini iki farklı şekilde etkiler: yazılımdaki hataların aranmasını hızlandırır ve [kriptografi](/glossary/#cryptography)nin arkasındaki matematik araştırmalarını hızlandırabilir.

### Yazılımda hata bulma {#finding-bugs}

Yapay zeka modelleri halihazırda üretim yazılımlarındaki hataları insanların inceleyebileceğinden daha hızlı buluyor. Ethereum Vakfı, bunun dünyadaki en çok incelenen kod tabanlarından biri olan Linux çekirdeğindeki binlerce hatayı içerdiğini belirtiyor.&#x2060;<sup>[[1]](#further-reading)</sup>

Ethereum üzerinde inşa edilen her şey yazılımdır: ağı çalıştıran istemciler, uygulamaların üzerine inşa edildiği [akıllı sözleşmeler](/glossary/#smart-contract) ve insanların kullandığı cüzdanlar. Saldırganların bir kusur bulmasına yardımcı olan aynı araçlar savunmacılara da yardımcı olur. Önemli olan oraya ilk kimin ulaştığı ve kusurun ne kadar çabuk düzeltildiğidir.

### Kriptografinin arkasındaki matematiği zayıflatmak {#weakening-the-math}

Kriptografi, çözülmesinin çok zor olduğuna inanılan matematik problemlerine dayanır. Örneğin Ethereum'un imzaları, eliptik eğrileri içeren problemlere dayanır. Yapay zeka modelleri, onlarca yıldır ayakta kalan algoritmaları geliştirmeye başlıyor ve Ethereum Vakfı araştırmacıları kriptografinin arkasındaki matematiğin bir istisna olmasını beklemiyor.&#x2060;<sup>[[1]](#further-reading)</sup>

Bu, yapay zekanın Ethereum'un kriptografisini kıracağı anlamına gelmez. Ethereum Vakfı araştırmacılarının ifade ettiği gibi:

> Bu, yapay zekanın kriptografimizin dayandığı zorluk varsayımlarını kırabileceği veya kıracağı anlamına hemen gelmez.

Ancak bugünkü varsayımların ne kadar süre geçerli olacağı konusunda belirsizlik ekliyor. Kuantum saldırısının aksine, daha iyi bir algoritma yeni tür donanımlara ihtiyaç duymaz: birisi onu bulur bulmaz günümüzün kuantum olmayan bilgisayarlarında çalışabilir.

Kriptografik varsayımlar da aniden zayıflayabilir. Aralık 2026'da Ethereum Vakfı araştırmacıları, bazı gizlilik uygulamaları ve sıfır bilgi ispatı sistemleri tarafından kullanılan bir eliptik eğri olan BN254'ün "artık klasik, kuantum olmayan saldırganlara karşı da dahil olmak üzere güvensiz olarak ele alınması gerektiği" konusunda uyardı.&#x2060;<sup>[[2]](#further-reading)</sup> Uyarıda zayıflığın nasıl bulunduğu belirtilmedi. Bu uyarı, ABD güvenlik kurumlarının yapay zeka şirketlerinin kullanımda olan bazı kriptografileri etkileyen keşifleri açıkladığını belirtmesinden ve acil, yaygın bir tehdit olmadığını değerlendirmesinden günler sonra geldi.&#x2060;<sup>[[3]](#further-reading)</sup> Uyarı, Ethereum'un mutabakatının veya sıradan hesapların güvenliğini etkilemez ve sıradan cüzdanlardaki ETH ve Token'lar için herhangi bir işlem yapılmasına gerek yoktur. BN254'e dayanan uygulamaları kullanan kişiler, bu uygulamaların rehberliğini izlemelidir.

## Ethereum nasıl yanıt veriyor {#how-ethereum-is-responding}

Ethereum'un yapay zekaya yanıtı tek bir özellik değildir. Bu bir **güçlendirme** taahhüdüdür: çok daha iyi araçlara sahip bir saldırgan için bile her katmanı kırılması daha zor hale getirmek.

### Muhafazakar kriptografi {#conservative-cryptography}

Ethereum Vakfı, mevcut en muhafazakar ve iyi çalışılmış matematiklerden bazılarına dayanan **hash tabanlı kriptografiye** geçişi savunuyor. Ethereum halihazırda hash fonksiyonlarının güvenliğine bağlıdır. Yeni imza şemalarının, bu fonksiyonları nasıl kullandıkları ve nasıl uygulandıkları konusunda hala dikkatli bir şekilde incelenmesi gerekiyor. Ethereum Vakfı araştırmacıları, tüm bu çalışmalar için Ethereum'un piyasaya sürülmesinden bu yana kullandığı hash fonksiyonu olan Keccak-256 da dahil olmak üzere Keccak hash fonksiyonları ailesini önermektedir, çünkü Keccak onu kırmaya yönelik yıllarca süren girişimlere dayanmıştır ve hala geniş bir güvenlik marjına sahiptir.&#x2060;<sup>[[4]](#further-reading)</sup>

Aynı hamle kuantum bilgisayarlara karşı da koruma sağlar, bu nedenle iki tehdit tek bir planı paylaşır. Doğrulayıcı imzaları, kullanıcı hesapları ve [toplamaların](/glossary/#rollups) yayınladığı verilerin tümü geçiş yapacaktır, ancak hesapların hangi imza şemasını kullanacağına henüz karar verilmemiştir. [Ethereum'un kuantum bilgisayarlara nasıl hazırlandığı](/roadmap/security/quantum-resistance/#the-plan) her bir bölümü daha ayrıntılı olarak açıklamaktadır.

### Biçimsel doğrulama {#formal-verification}

Test etme, kodun birisinin test etmeyi düşündüğü durumlarda çalıştığını gösterebilir. **Biçimsel doğrulama** daha da ileri gider: kodun tam olarak spesifikasyonunun söylediği gibi davrandığını göstermek için matematiksel ispat kullanır, bu da spesifikasyonun ve ispatın kapsadığı tüm hata sınıflarını ortadan kaldırabilir. Saldırganlar makine hızında hata arayabildiğinde bu daha da önemlidir.

Ethereum araştırmacıları, temel bileşenlerin biçimsel olarak doğrulanmasını istiyor. EthLib buna bir örnektir: hash fonksiyonları ve imzalardan mutabakat kurallarına kadar Ethereum'un yapı taşlarının makine kontrollü ispatlara sahip bir kütüphanesi.&#x2060;<sup>[[5]](#further-reading)</sup> Ethereum Vakfı ayrıca, dayandıkları ispat sistemleriyle birlikte Ethereum işlemlerinin doğru bir şekilde yürütüldüğünü kanıtlayan sistemler olan zkEVM'lerin biçimsel doğrulamasını da desteklemektedir.&#x2060;<sup>[[6]](#further-reading)</sup>

### Özelliklerden önce güvenlik {#security-before-features}

Ethereum Vakfı, protokol güvenlik ekibinin boyutunu iki katına çıkardı ve güçlendirme için mühendislik zamanı açmak amacıyla kendi tekliflerinden birini başlangıçta planlanan [Hegotá yükseltmesinden](/roadmap/hegota/) çıkardı.&#x2060;<sup>[[1]](#further-reading)</sup> Aralık 2026'da, "diğer yol haritalarındaki ilerleme pahasına bile olsa" kuantum sonrası ve yapay zeka güvenliğini tüm personeli için en önemli öncelik haline getirdi.&#x2060;<sup>[[7]](#further-reading)</sup>

Daha basit bir protokol aynı zamanda saldırganlara üzerinde çalışacakları daha az şey verir. [Ethereum'u basitleştirmek](/roadmap/security/#simpler-and-more-efficient-protocol) ve teknik borcu ortadan kaldırmak da aynı çabanın bir parçasıdır.

### Birçok bağımsız ekip {#independent-teams}

Ethereum, herhangi birindeki bir hatanın verebileceği zararı sınırlamaya yardımcı olan [birkaç bağımsız olarak oluşturulmuş istemci](/developers/docs/nodes-and-clients/client-diversity/) üzerinde çalışır. [Hata ödül programı](/bug-bounty/), bir sorun bulan ve bunu sorumlu bir şekilde bildiren herkesi ödüllendirir ve yapay zeka araçları bu ekiplerin her birinin sorunları daha hızlı bulmasına ve düzeltmesine yardımcı olabilir.

## Bu sizin için ne anlama geliyor {#what-this-means-for-you}

- **Eğer ETH tutuyorsanız:** çoğu sahibin bu tehditler nedeniyle bugün yapması gereken hiçbir şey yok. Daha sonraki bir yükseltme size hesabınızı güvence altına almanın yeni yollarını sunarsa, destek cüzdandan cüzdana değişecektir, bu nedenle cüzdanınızın resmi duyurularını takip edin. **Hiçbir yükseltme, ETH'nizi kimseye göndermenizi veya kurtarma ifadenizi paylaşmanızı gerektirmeyecektir.** Dolandırıcıların panik yaratmak için yapay zeka ve kırık kriptografi hakkındaki manşetleri kullanmasını bekleyin.
- **Eğer bir doğrulayıcı çalıştırıyorsanız:** istemci yazılımınızı güncel tutun ve [doğrulayıcılar için mevcut bildirimi kontrol edin](/staking/#validator-notice).
- **Yapay zeka dolandırıcılıkları da değiştirdi.** Deepfake videolar, klonlanmış sesler ve sahte web sitelerine yönlendiren yapay zeka sohbet robotlarının tümü bugün kullanımdadır. [Kripto dolandırıcılıklarını nasıl tespit edeceğinizi öğrenin](/security/scams/).
- **Yapay zeka aracılarının cüzdanınızı kullanmasına izin verirseniz:** onlara yalnızca ihtiyaç duydukları fonların bulunduğu ayrı bir hesap verin ve harcama limitleri belirleyin. [Onayları ve yetkilendirmeleri nasıl yöneteceğinizi öğrenin](/security/ethereum/#manage-approvals-permits-and-delegations).
- **Ethereum üzerinde geliştirme yapıyorsanız:** saldırganların kodunuzu herhangi bir insandan daha hızlı okuyabilen yapay zeka araçlarına sahip olduğunu varsayın. Denetimleri, biçimsel yöntemleri ve hata ödüllerini kullanın ve saldırganlardan önce sorunları aramak için aynı yapay zeka araçlarını kullanın. Uygulamanız, rollup'ınız veya köprünüz BN254 ispatlarına dayanıyorsa, savunmasını şimdi yeniden inceleyin.

## Zaman Çizelgesi {#timeline}

Yapay zeka dayanıklılığı, zaman çizelgesini [kuantum güvenli kriptografiye geçiş](/roadmap/security/quantum-resistance/#timeline) ile paylaşır. Bunlar ağ için hedeflerdir, cüzdan kullanıcıları için taahhütler veya son tarihler değildir ve değişebilirler.

- **Heze, ardından Izar (tarihler belirsiz):** Heze ve bir yürütme katmanı eşlikçisi, doğrulayıcıların kuantum dirençli anahtarlar kaydetmesine olanak tanır. Izar'ın doğrulayıcıları bunlara geçirmesi planlanıyor&#x2060;<sup>[[11]](#further-reading)</sup>
- **Bogota (çalışma hedefi: 2027'nin ilk çeyreğinin sonu veya ikinci çeyreğinin başı):** bu yükseltmenin hesapların kuantum dirençli imzalara geçmesine olanak tanıması planlanıyor. Çekirdek geliştiriciler bu hedefi 29 Aralık 2026'da korudu, ancak bu onaylanmış bir tarih değil&#x2060;<sup>[[11]](#further-reading)</sup>
- **2027'nin ilk yarısı (Ethlabs'in hedefi):** Ethlabs'in 8 Aralık 2026'da post-kuantum, yapay zeka dirençli bir Ethereum temel katmanı için belirlediği hedef. Bu, o zamana kadar her cüzdanın, uygulamanın ve katman 2 ağının geçmiş olacağı anlamına gelmez&#x2060;<sup>[[8]](#further-reading)</sup>

<LinkWithArrow href="https://pq.ethereum.org/plan/">Ethereum'un post-kuantum planı hakkındaki en son gelişmeleri görün</LinkWithArrow>

## Sıkça sorulan sorular {#faq}

<ExpandableCard title="Yapay zeka Ethereum'un kriptografisini kırabilir mi?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

Kimsenin gösterdiği kadarıyla hayır. Ethereum hesaplarını ve doğrulayıcılarını koruyan imzaları kırdığı bilinen hiçbir yapay zeka tekniği yoktur ve birçok araştırmacı ani bir kırılmayı olası görmemektedir. Yine de hazırlanıyorlar, çünkü her an daha iyi bir algoritma ortaya çıkabilir. Muhafazakar, hash tabanlı kriptografiye geçmek bu riski azaltır.

</ExpandableCard>

<ExpandableCard title="Yapay zeka ve kuantum hesaplama neden tek bir sorun olarak ele alınıyor?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

Her ikisi de günümüz imzalarının dayandığı matematiği zayıflatabilir ve eliptik eğri kriptografisini hash tabanlı kriptografi ile değiştirmek her ikisi için de bu sorunu çözer. Bunları tek bir program olarak ele almak, iki ayrı geçişi önler. Yapay zeka tehdidinin yazılım tarafının kendi yanıtına ihtiyacı vardır: güçlendirme ve biçimsel doğrulama. Bazı araştırmacılar bu iki hedefi tamamlayıcı olmaktan ziyade ayrı olarak görüyor ve istemci yazılımını yeni kriptografi için yeniden yazmanın güvenliği sağlanacak yeni kodlar eklediğine dikkat çekiyor.&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="'Yapay zeka sonrası', Ethereum'un gelecekteki herhangi bir yapay zekaya karşı güvende olduğu anlamına mı geliyor?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

Hayır. "Yapay zeka sonrası" bir hedeftir, bir garanti değildir. 2027 planının arkasındaki Ethlabs araştırmacıları bunu, mümkün olduğunca az varsayıma dayanan kriptografi ve büyük ölçekte hata bulan yapay zeka modellerine karşı güçlendirilmiş istemci yazılımı olarak tanımlıyor.&#x2060;<sup>[[10]](#further-reading)</sup> Hiçbir sistemin gelecekteki her yeteneğe karşı güvenli olduğu onaylanamaz. Amaç, Ethereum'u kırılması mümkün olduğunca zor hale getirmek ve onu geliştirmeye devam etmektir.

</ExpandableCard>

## Daha fazla bilgi {#further-reading}

1. [PQAI #0: Ethereum'u kuantum sonrası, yapay zeka sonrası bir dünyaya hazırlamak](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Vakfı_
2. [BN254 eğrisi hakkında bir güvenlik uyarısı](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _Ethereum Vakfı_
3. [Kriptografik ve siber güvenlik yeteneklerindeki son gelişmeler hakkında ortak açıklama](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA, NSA ve ONCD_
4. [PQAI #1: Hepsine hükmedecek tek bir hash: Ethereum'un kuantum sonrası, yapay zeka sonrası dönemi için Keccak-256](https://blog.ethereum.org/2026/11/24/pqai-1) - _Ethereum Vakfı_
5. [EthLib: biçimsel olarak doğrulanmış Ethereum ilkelleri](https://github.com/ethereum/EthLib) - _GitHub_
6. [Doğrulanmış zkEVM projesi](https://verified-zkevm.org/) - _Ethereum Vakfı_
7. [PQAI #2: Kriptografik Savaş Modu](https://blog.ethereum.org/2026/12/08/pqai-2) - _Ethereum Vakfı_
8. [Ethereum'un post-kuantum planı](https://pq.ethereum.org/plan/) - _Ethereum Vakfı_
9. [pqai27 üzerine ilk düşünceler](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [Kuantum sonrası ve yapay zeka sonrası zaman çizelgelerine Ethlabs bakışı](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
11. [All Core Devs Execution çağrısı #252, 29 Aralık 2026](https://forkcast.org/calls/acde/252/) - _Forkcast_
12. [7 Ocak 2027 için mutabakat katmanı yükseltmesi: otomatik onaylayan kesintilerini geçici olarak duraklatma](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) - _Ethereum Vakfı_

- [Ethereum'u kuantum bilgisayarlara hazırlamak](/roadmap/security/quantum-resistance/)
- [Güvenlik neden önemlidir](/security/)
