---
title: "Daha güvenli bir Ethereum"
description: "Ethereum'un yol haritası, protokolü kuantum bilgisayarlara, yapay zeka alanındaki gelişmelere ve onlarca yıllık güvenilir operasyona hazırlarken bugün blok üretimini ve sansür direncini güçlendiriyor."
lang: tr
image: /images/roadmap/roadmap-security.png
alt: "Ethereum yol haritası"
template: roadmap
summaryPoints:
  - Protokole dahil edilmiş teklifçi-oluşturucu ayrımı ve dahil etme listeleri gibi yakın vadeli güçlendirme güncellemeleri aktif olarak geliştirilmektedir
  - Araştırmacılar Ethereum'un kriptografisini ve yazılımını kuantum bilgisayarlara ve yapay zeka alanındaki gelişmelere hazırlıyor
  - Protokolün basitleştirilmesi karmaşıklığı ortadan kaldırır ve Ethereum'un saldırı yüzeyini daraltır
---

Ethereum halihazırda oldukça güvenli, merkeziyetsiz bir [akıllı sözleşme](/glossary/#smart-contract) platformudur. Yol haritası, **ağı bugün güçlendirirken ancak yıllar sonra ortaya çıkabilecek tehditlere karşı hazırlayarak** onu onlarca yıl boyunca bu şekilde tutmayı amaçlamaktadır. Yakın vadeli güncellemeler [forkcast.org](https://forkcast.org) adresinden takip edilebilir ve daha uzun vadeli taslak yol haritası [strawmap.org](https://strawmap.org) adresinde yayınlanmaktadır.

<ExpandableCard title="Ethereum bugün güvenli mi?" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

Evet. Ethereum 2015'ten bu yana kesintisiz olarak çalışmaktadır. Bu sayfadaki iyileştirmeler, halihazırda güvenli olan bir ağı saldırması, sansürlemesi veya bozması daha zor hale getirmektedir.

</ExpandableCard>

## Güven gerektirmeyen blok oluşturma {#trustless-block-building}

Bugün çoğu Ethereum bloğu bir işbölümü yoluyla bir araya getirilmektedir: uzmanlaşmış oluşturucular yapabilecekleri en değerli bloğu inşa eder ve sırası gelen [doğrulayıcı](/glossary/#validator) en iyi teklifi sunar. Bu, profesyonel blok oluşturmanın [stake](/glossary/#staking)'i en büyük operatörler arasında yoğunlaştırmasını engeller, ancak 2022'den bu yana ağın doğrulayamadığı protokol dışı yazılımlara dayanmaktadır.

**Protokole dahil edilmiş teklifçi-oluşturucu ayrımı (ePBS veya EIP-7732)**, bu ayrımı protokole taşıyarak, şu anda oluşturucular ve doğrulayıcılar arasında blokları ileten üçüncü taraf aracılar olan aktarıcılara güvenme ihtiyacını ortadan kaldırır. ePBS, 6 Ekim 2026'dan beri Sepolia test ağında ve 15 Aralık 2026'dan beri [Hoodi test ağında](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule) yayında olan [Glamsterdam](/roadmap/glamsterdam/) güncellemesinin bir parçasıdır. [Ana Ağ etkinleştirmesinin 26 Ocak 2027'de yapılması planlanmaktadır](https://forkcast.org/upgrade/glamsterdam).

<ButtonLink variant="outline" href="/roadmap/pbs/">Teklifçi-oluşturucu ayrımı hakkında daha fazla bilgi</ButtonLink>

## Sansür direnci {#censorship-resistance}

Sansüre dirençli bir ağ, hiç kimsenin geçerli bir işlemin zincire ulaşmasını engelleyemeyeceği anlamına gelir. **Çatallanma seçimi ile zorunlu kılınan dahil etme listeleri (FOCIL veya EIP-7805)**, birçok doğrulayıcıya bir bloğun neleri içermesi gerektiği konusunda söz hakkı verir: blok oluşturucunun dahil etmesi gereken bekleyen işlemlerin listelerini yayınlarlar. Hiçbir aktör tek başına işleminizi sessizce dışarıda bırakamaz.

FOCIL, başlangıçta Glamsterdam'dan sonra planlanan birleşik güncelleme olan [Hegotá](/roadmap/hegota/#focil) için önerilmişti, ancak çekirdek geliştiriciler [10 Aralık 2026'da Hegotá için bunu reddetti](https://forkcast.org/calls/acdc/193/). Bekleyen işlemlerin içeriklerini bir bloğa güvenli bir şekilde dahil edilene kadar gizleyecek olan şifrelenmiş bellek havuzları üzerine araştırmalar devam etmektedir.

## Daha hızlı kesinlik {#faster-finality}

Kullanıcılar için [kesinlik](/glossary/#finality), bir işlemin kalıcı hale geldiği ve onu geri almanın bir saldırganın muazzam miktarda stake edilmiş ETH'yi kontrol etmesini gerektireceği andır. Bugün kesinlik yaklaşık 15 dakika sürmektedir ve **araştırmacılar bunu önemli ölçüde kısaltmak istemektedir**. Araştırmalar, tek slot kesinliği, üç slot kesinliği ve bir bloğun tek bir oylama turundan sonra kesinleşebildiği bir protokol olan Minimmit dahil olmak üzere çeşitli tasarımları incelemiştir. Eylül 2026'da EF Protokol kümesi, kesinliği blok üretiminden ayıran ["ayrıştırılmış mutabakatı" (decoupled consensus)](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality) daha hızlı kesinlik için tasarım yönü olarak belirledi. O zamandan beri post-kuantum güvenliği öncelik kazandı: Aralık 2026'da çekirdek geliştiriciler [yakın vade için ayrıştırılmış mutabakatı reddettiler](https://forkcast.org/calls/acdc/193/) ve yaklaşan Izar güncellemesinin ana özelliği olarak [doğrulayıcıların oy verme şekline yönelik geçici bir post-kuantum değişikliği seçtiler](https://forkcast.org/calls/acdc/194/). Saniyeler içinde kesinlik, [taslak yol haritasında (strawmap)](https://strawmap.org/) uzun vadeli bir hedef olmaya devam etmektedir ve kesinliği hızlandırmak için henüz hiçbir güncelleme planlanmamıştır.

Sahte doğrulayıcı imzalarına karşı bir önlem olarak, çelişkili oyları imzalayan doğrulayıcılar için otomatik cezaların (kesinti), 7 Ocak 2027'den [Izar güncellemesinin](/roadmap/security/quantum-resistance/#timeline) doğrulayıcıları kuantum güvenli imzalara ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)) taşımasına kadar Ana Ağ'da duraklatılması planlanmaktadır. Çelişkili blokları kesinleştirmek için gereken stake edilmiş ETH miktarı değişmez. Doğrulayıcılar aynı slot için iki farklı blok teklif ettiklerinde hala stake kaybedebilirler ve topluluk, eğer kabul ederse, koordineli bir güncelleme yoluyla bir saldırganı hala cezalandırabilir. [Doğrulayıcıların istemcilerini](/staking/#validator-notice) 7 Ocak 2027'den önce güncellemeleri gerekmektedir.

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">Daha hızlı kesinlik araştırmaları hakkında daha fazla bilgi</ButtonLink>

## Dirençli doğrulayıcılar {#resilient-validators}

Bir doğrulayıcı genellikle bir imzalama anahtarı tutan tek bir makinedir. **Dağıtık doğrulayıcı teknolojisi (DVT)**, bu tek makineyi anahtarı paylaşan ve birlikte imzalayan bir makine komitesiyle değiştirir, böylece bir bilgisayarın arızalanması veya bir anahtarın çalınması doğrulayıcıyı devre dışı bırakmaz. DVT üretim ortamında yayındadır ve staking operatörleri tarafından geniş ölçekte kullanılmaktadır. Ocak 2026'da Vitalik Buterin, DVT-lite adı verilen basitleştirilmiş bir protokol düzeyi varyantı önerdi; bu, henüz planlanmış bir çatallanması olmayan erken aşama bir tekliftir.

Ağ ayrıca [istemci çeşitliliği](/developers/docs/nodes-and-clients/client-diversity/) yoluyla kendini korur: Ethereum bağımsız olarak oluşturulmuş birkaç yazılım uygulaması üzerinde çalışır, bu nedenle bir istemcideki bir hata ağın geri kalanının ayakta kalmasını sağlar.

Daha önceki iki araştırma fikri olan view-merge ve [gizli lider seçimi](/roadmap/secret-leader-election/), artık aktif yol haritası öğeleri değildir.

<ButtonLink variant="outline" href="/staking/dvt/">Dağıtık doğrulayıcı teknolojisi hakkında daha fazla bilgi</ButtonLink>

## Kuantum direnci {#quantum-resistance}

Ethereum, ağı güvende tutmak ve kullanıcı fonlarını korumak için [kriptografi](/glossary/#cryptography) kullanır. Sonunda, bu kriptografik yöntemlerden bazıları, belirli matematiksel problemleri klasik makinelerden katlanarak daha hızlı çözebilen **kuantum bilgisayarlara karşı savunmasız** hale gelecektir.

**Bugün hiçbir kuantum bilgisayar Ethereum'un kriptografisini kıramaz.** Gerekli donanım henüz yeterli ölçekte mevcut değildir. Ancak son araştırmalar, aradaki farkın daha önce beklenenden daha hızlı kapandığını göstermektedir. Mart 2026'da Google Quantum AI, 256 bitlik eliptik eğri kriptografisini (Ethereum'un hesap imzaları için kullandığı tür) kırmanın, önceki tahminlerden yaklaşık 20 kat daha az olan kabaca 1.200 mantıksal kübit gerektirebileceğini tahmin eden bir makale yayınladı.

Kriptografik geçişleri güvenli bir şekilde planlamak ve yürütmek yıllar alır, bu nedenle hazırlıklar donanım var olmadan çok önce, şimdi yapılmaktadır. Kuantum sonrası güncellemeler gerektirdiği belirlenen dört alan şunlardır: doğrulayıcı mutabakat imzaları (BLS), veri kullanılabilirliği için kullanılan taahhüt şemaları (KZG), hesap imzaları (ECDSA) ve [toplamalar](/glossary/#rollups) tarafından kullanılan sıfır bilgi ispatı (ZK-proof) sistemleri.

Ethereum Vakfı, Ocak 2026'da özel bir **Post-Kuantum Güvenlik ekibi** kurdu ve çalışmaları [pq.ethereum.org](https://pq.ethereum.org) adresinden herkese açık olarak takip edilmektedir. Aktif çalışmalar arasında, daha büyük kuantum güvenli imzaları verimli bir şekilde bir araya getiren minimal bir zkVM (leanVM) ile eşleştirilmiş hash tabanlı doğrulayıcı imzaları (leanXMSS) ve Aralık 2026 itibarıyla birkaç post-kuantum test ağı bulunmaktadır.

[Frame İşlemleri (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141), [planlanan Bogota güncellemesi için takvime alınmıştır](/roadmap/hegota/#frame-transactions). Bunlar, hesapların yerel [hesap soyutlama](/roadmap/account-abstraction/) aracılığıyla işlemleri nasıl doğrulayacaklarını seçmelerine olanak tanıyarak cüzdanlara kuantum güvenli imzaları benimsemeleri için bir yol sunacaktır. Bu sadece bir adımdır, ağ çapında bir geçiş değildir.

İlk olarak doğrulayıcıların geçiş yapması planlanmaktadır. Heze ve bir yürütme katmanı eşlikçisi ile yeni anahtarlar kaydedebilirler. Izar'da, kuantum dirençli imzalara geçeceklerdir. Her iki güncellemenin de onaylanmış bir tarihi yoktur. Hesaplar için isteğe bağlı değişiklikler, çekirdek geliştiricilerin 2027'nin ilk çeyreğinin sonları veya ikinci çeyreğinin başları için üzerinde çalıştığı Bogota'da bunu takip edecektir. Bu da onaylanmış bir tarih değildir. [Tam post-kuantum zaman çizelgesini inceleyin](/roadmap/security/quantum-resistance/#timeline).

Ethlabs, daha geniş çaplı geçiş için [2027'nin ilk yarısını hedef olarak](https://pq.ethereum.org/plan/) belirlemiştir. Bu, cüzdan kullanıcıları için bir son tarih değildir ve cüzdanlar, uygulamalar ve [katman 2](/layer-2/) ağları yeni yöntemleri kendi hızlarında benimseyecektir.

<ExpandableCard title="Kuantum bilgisayarlar bugün ETH'mi çalabilir mi?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

Hayır. Bugün hiçbir kuantum bilgisayar Ethereum'un kriptografisini kıramaz. Yeterli kapasiteye sahip bir makinenin ne zaman var olacağını kimse bilmiyor, bu nedenle Ethereum çok önceden hazırlanıyor. Şimdilik çoğu ETH sahibinin kuantum hesaplama nedeniyle hiçbir şey yapmasına gerek yoktur. Hesapları güvence altına almanın yeni yolları planlanmaktadır, ancak destek cüzdandan cüzdana değişecektir, bu nedenle cüzdanınızın resmi duyurularını takip edin. Önemli miktarda ETH tutuyorsanız veya başkaları için anahtarlar tutuyorsanız, [şimdi ne yapmanız gerektiği konusunda en son post-kuantum rehberliğini inceleyin](https://pq.ethereum.org/for-you/).

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">Kuantum direnci hakkında daha fazla bilgi</ButtonLink>

## Yapay zeka direnci {#ai-resilience}

Yapay zeka modelleri artık üretim yazılımlarındaki hataları insanların inceleyebileceğinden daha hızlı buluyor ve onlarca yıllık algoritmaları geliştirmeye başlıyorlar. Bu durum hem Ethereum'un yazılımı hem de kriptografisinin arkasındaki matematik üzerinde baskı yaratıyor. Kuantum saldırısının aksine, daha iyi bir algoritma yeni tür donanımlara ihtiyaç duymaz.

**Bugün halka açık olarak bilinen hiçbir yapay zeka tekniği Ethereum'un imzalarını kıramaz.** Ancak Ethereum Vakfı artık yapay zekayı iki tehditten daha acil olanı olarak ele alıyor ve Aralık 2026'da kuantum sonrası ve yapay zeka güvenliğini tüm personeli için en önemli öncelik haline getirdi. Buna verilen yanıt ise güçlendirmedir: muhafazakar, hash tabanlı kriptografiye geçiş, temel bileşenlerin biçimsel doğrulaması ve birindeki bir hatanın ağı çökertmemesi için birçok bağımsız istemci ekibi.

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">Yapay zeka direnci hakkında daha fazla bilgi</ButtonLink>

## Daha basit ve daha verimli protokol {#simpler-and-more-efficient-protocol}

Karmaşıklık, hatalar ve güvenlik açıkları için fırsatlar yaratır. Yol haritasının bir kısmı, protokolün bakımını, denetimini ve üzerinde düşünülmesini kolaylaştırmak için **Ethereum'u basitleştirmeye ve teknik borcu ortadan kaldırmaya** odaklanmaktadır. Daha basit bir protokol aynı zamanda saldırganlara inceleyebilecekleri daha az yüzey alanı sağlar.

Şu ana kadar sunulanlar:

- **[Pectra (Mayıs 2025)](/roadmap/pectra/)**: Harici olarak sahip olunan hesapların akıllı sözleşme koduna yetki devretmesine olanak tanıyan ve tam hesap soyutlamaya doğru bir atlama taşı olan EIP-7702'yi tanıttı.
- **[Fusaka (Aralık 2025)](/roadmap/fusaka/)**: Veri kullanılabilirliği iş yükünü ağa dağıtan PeerDAS'ı (EIP-7594) devreye aldı. Ayrıca blob parametrelerini artırarak toplamalar için veri işlem kapasitesini genişletti.
- **[Dencun (Mart 2024)](/roadmap/dencun/)**: Daha ucuz Rollup verileri için blob işlemlerini (EIP-4844) tanıttı ve uzun süredir devam eden bir karmaşıklık kaynağını ortadan kaldırmak için `SELFDESTRUCT`'u (EIP-6780) kısıtladı.
- **[Şapella (Nisan 2023)](/staking/withdrawals/)**: Doğrulayıcıların stake edilmiş ETH'leri çekmesini sağlayarak (EIP-4895), [Hisse Kanıtı (PoS)](/glossary/#pos) staking'inin erken dönem bir kısıtlamasını ortadan kaldırdı.
- **London (Ağustos 2021)**: EIP-1559 ile gaz fiyatlandırmasını elden geçirdi, daha öngörülebilir işlem maliyetleri için bir taban ücret ve yakım mekanizması getirdi.

Devam edenler:

- **[Glamsterdam](/roadmap/glamsterdam/) (Sepolia ve Hoodi'de yayında)**: Güncelleme, ePBS (EIP-7732), blok düzeyinde erişim listeleri (EIP-7928) ve gaz fiyatlandırmasındaki değişiklikleri içerir. Ana Ağ etkinleştirmesinin 26 Ocak 2027'de yapılması planlanmaktadır.
- **[Heze, Izar ve Bogota](/roadmap/hegota/#stages) (planlama aşamasında)**: Heze ve bir yürütme katmanı eşlikçisi, post-kuantum anahtar kaydını (EIP-8483) getiriyor. Izar, doğrulayıcıları post-kuantum imzalara taşıyor. Frame işlemleri (EIP-8141) Bogota'da bunu takip ediyor. Bu çalışma başlangıçta Hegotá adlı tek bir güncelleme olarak planlanmıştı. FOCIL (EIP-7805), Aralık 2026'da Hegotá için reddedildi.
- **Devam eden**: [EVM'yi](/developers/docs/evm/) basitleştirme, istemci uygulamalarını uyumlu hale getirme ve kullanımdan kaldırılan özellikleri aşamalı olarak sonlandırma çabaları istemci ekipleri genelinde devam etmektedir. [Durumsuzluk](/roadmap/statelessness/) (katılımcıların zinciri tüm verilerini depolamadan doğrulamasına izin verme) üzerindeki çalışmalar, önceki [Verkle ağacı](/roadmap/verkle-trees/) tasarımının yerini alacak olan kuantum güvenli ikili hash ağaçları etrafında yeniden tasarlanmaktadır. Nihai yaklaşım henüz onaylanmamıştır.

## Mevcut ilerleme {#current-progress}

Aralık 2026 itibarıyla:

- **Blok oluşturma ve sansür direnci**: ePBS ve blok düzeyinde erişim listeleri, Glamsterdam'ın bir parçası olarak Sepolia ve Hoodi test ağlarında yayındadır. FOCIL, Aralık 2026'da Hegotá için reddedildi.
- **Kesinlik**: Daha hızlı kesinlik artık post-kuantum çalışmalarından sonra gelmektedir. Çekirdek geliştiriciler Aralık 2026'da yakın vade için ayrıştırılmış mutabakatı reddettiler ve kesinliği hızlandırmak için hiçbir güncelleme planlanmadı.
- **Kuantum direnci**: Kuantum sonrası doğrulayıcı imzaları ve mutabakat ispatları üzerindeki çalışmalar devam etmektedir. [Kuantum sonrası değişikliklerin ne zaman gelmesinin beklendiğine](/roadmap/security/quantum-resistance/#timeline) göz atın.
- **Basitleştirme**: Pectra ve Fusaka yayınlandı; Glamsterdam ve Heze bir sonraki temizlik turunu taşıyor.

Bu çalışmaların hiçbir kısmı tamamlanmamıştır ve tüm zaman çizelgeleri değişebilecek tahminlerdir.

## Daha fazla okuma {#further-reading}

- [Kuantum hesaplama ve yapay zeka dijital güvenliği nasıl değiştirebilir?](/pqai/)
- [Forkcast: Ethereum ağ güncelleme takipçisi](https://forkcast.org)
- [Strawmap: taslak bir Ethereum L1 yol haritası](https://strawmap.org) - _EF Architecture_
- [Kuantum Sonrası Ethereum](https://pq.ethereum.org) - _Ethereum Vakfı_
- [Lean Ethereum yol haritası takipçisi](https://leanroadmap.org) - _ReamLabs_
- [Hisse kanıtı ve kesinlik](/developers/docs/consensus-mechanisms/pos/#finality)
- [EVM](/developers/docs/evm/)
