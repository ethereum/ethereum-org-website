---
title: "L1 blok doğrulaması için zkEVM"
description: "Sıfır bilgi ispatlarının Ethereum blok yürütmesini nasıl doğrulayabileceğini, daha yüksek işlem kapasitesi ve daha düşük doğrulayıcı gereksinimlerini nasıl sağlayabileceğini öğrenin."
lang: tr
template: roadmap
---

zkEVM, Ethereum blok yürütmesini doğrulamak için [sıfır bilgi ispatlarını](/zero-knowledge-proofs/) kullanan bir teknolojidir. Her [doğrulayıcının](/glossary/#validator) bir bloktaki tüm işlemleri yeniden yürütmesini gerektirmek yerine, ("kanıtlayıcı" adı verilen) tek bir uzmanlaşmış aktör bloğu yürütür ve yürütmenin doğru olduğuna dair kriptografik bir ispat üretir. Ardından herhangi bir düğüm bu ispatı doğrulayabilir; bu süreç, tüm işlemleri yeniden yürütmekten kat kat daha ucuzdur.

<Alert variant="info">
<AlertEmoji text="💡" />
<AlertContent>
<AlertTitle>zkEVM toplamaları ile karıştırılmamalıdır</AlertTitle>
<AlertDescription>
Bu sayfa, Ethereum katman 1 (L1) blok yürütmesini doğrulamak için zkEVM kullanımını tartışmaktadır. Ethereum'u katman 2 (L2) çözümleri olarak ölçeklendirmek için ZK ispatlarını kullanan zkEVM toplamaları için [sıfır bilgi toplamaları](/developers/docs/scaling/zk-rollups/) bölümüne bakın.
</AlertDescription>
</AlertContent>
</Alert>

## Yeniden yürütme sorunu {#reexecution-problem}

Bugün Ethereum, "N'de N" doğrulama modelini kullanır: her doğrulayıcı, önerilen durum değişikliklerinin doğru olduğunu doğrulamak için her bloktaki her işlemi bağımsız olarak yeniden yürütmelidir. Bu yaklaşım maksimum düzeyde güven gerektirmeyen bir yapı sunsa da, temel bir darboğaz yaratır.

Sorun, Ethereum'un işlem kapasitesinin ortalama bir doğrulayıcının işleyebileceği ile sınırlı olmasıdır. [Gaz limitini](/glossary/#gas-limit) artırmak blok başına daha fazla işleme izin verir, ancak aynı zamanda doğrulayıcılar için donanım gereksinimlerini de artırır. Bu durum merkeziyetsizliği tehdit eder; eğer bir doğrulayıcı çalıştırmak pahalı donanımlar gerektirirse, ağı güvence altına almaya daha az kişi katılabilir.

zkEVM, bu ödünleşimden bir çıkış yolu sunar. "Herkes yeniden yürütür" modelinden "biri kanıtlar, herkes doğrular" modeline geçerek Ethereum, doğrulayıcı donanım gereksinimlerini artırmadan gaz limitini güvenli bir şekilde yükseltebilir.

## zkEVM L1 doğrulaması nasıl çalışır {#how-it-works}

zkEVM doğrulaması, blok doğrulamayı "N'de 1" modeline dönüştürür:

1. **Yürütme**: Bir kanıtlayıcı, bir bloktaki tüm işlemleri yürüterek her durum değişikliğini izler
2. **Kanıtlama**: Kanıtlayıcı, yürütmenin doğruluğunu onaylayan kriptografik bir ispat (bir [SNARK veya STARK](/zero-knowledge-proofs/#types-of-zero-knowledge-proofs)) üretir
3. **Doğrulama**: Doğrulayıcılar işlemleri yeniden yürütmek yerine eninde sonunda ispatı doğrulayacaktır; bu, tam bir yeniden yürütmeden çok daha ucuzdur

Güvenlik garantisi aynı kalır: yürütme yanlışsa, geçerli bir ispat üretilemez. Her düğümün pahalı hesaplamalar yapması yerine, bunu yalnızca kanıtlayıcı yapacaktır ve doğrulama, gaz limitini kısıtlamayacak kadar ucuzdur.

### Tip 1 zkEVM'ler {#type-1-zkevm}

zkEVM'ler, Ethereum ile uyumluluklarına göre tiplere ayrılır:

- **Tip 1**: Tamamen Ethereum eşdeğeri. EVM'de hiçbir değişiklik yapılmaz, bu nedenle herhangi bir Ethereum bloğu tam olarak olduğu gibi kanıtlanabilir
- **Tip 2-4**: Kanıtlamayı kolaylaştırmak için EVM davranışını değiştirerek çeşitli ödünleşimler yapar

L1 doğrulaması için Tip 1 esastır. zkEVM, uç durumlar ve geçmiş bloklar dahil olmak üzere herhangi bir geçerli Ethereum bloğunu kanıtlayabilmelidir. Ethereum'un kesin davranışından herhangi bir sapma, mutabakat sorunları yaratacaktır.

Ethereum Vakfı'nın zkEVM araştırması, mevcut Ethereum yürütmesiyle tam uyumlu olan Tip 1 uygulamalarına odaklanmaktadır.

## Ethereum için faydaları {#benefits}

### Daha yüksek işlem kapasitesi {#higher-throughput}

Doğrulama ucuz olduğunda, gaz limiti güvenli bir şekilde artabilir. Bu, ağ kapasitesini genişletir ve yüksek talep dönemlerinde ücretlerin dengelenmesine yardımcı olur. Mevcut gaz limiti kısmen doğrulayıcı donanımı tarafından kısıtlanmaktadır; zkEVM bu kısıtlamayı ortadan kaldırır.

### Daha güçlü merkeziyetsizlik {#stronger-decentralization}

zkEVM doğrulaması ile doğrulayıcıların işlemleri yürütmek yerine yalnızca ispatları doğrulaması gerekir. Bu, bir doğrulayıcı çalıştırmak için gereken donanım gereksinimlerini önemli ölçüde düşürerek daha fazla kişinin ağı güvence altına almaya katılmasına olanak tanır. Daha fazla doğrulayıcı çeşitliliği, Ethereum'un sansür direncini ve dayanıklılığını güçlendirir.

Kanıtlamanın kendisinin, mevcut doğrulayıcı donanımından daha büyük, önemli hesaplama kaynakları gerektirdiğini unutmayın. Ancak, doğrulamanın aksine, kanıtlamanın aynı şekilde merkeziyetsiz olması gerekmez: blok başına yalnızca bir doğru ispat gereklidir ve herkes bunu hızlı bir şekilde doğrulayabilir. Kanıtlayıcı piyasaları, ispat toplama ve donanım hızlandırma üzerine yapılan araştırmalar, kanıtlamanın birkaç büyük operatör arasında yoğunlaşmak yerine rekabetçi ve erişilebilir kalmasını sağlamayı amaçlamaktadır.

### Öngörülebilir kesinlik {#predictable-finality}

İspat doğrulaması, blok karmaşıklığından bağımsız olarak sabit sürede çalışır. Bu, onay zamanlamasını daha öngörülebilir hale getirir ve doğrulayıcılar karmaşık blokları zamanında işlemekte zorlandığında ortaya çıkabilecek kaçırılmış onayları azaltır.

## Gerçek zamanlı kanıtlama zorlukları {#realtime-proving}

zkEVM L1 doğrulaması için temel zorluk hızdır. Ethereum blokları her 12 saniyede bir üretilir, bu da ispatların mutabakat için yararlı olabilmesi adına benzer bir zaman diliminde üretilmesi gerektiği anlamına gelir.

Kanıtlamak çok daha hızlı hale geldi: [Ethproofs](https://ethproofs.org/) üzerinde takip edilen birkaç zkVM kanıtlayıcısı, Ana Ağ bloklarını 10 saniyenin altında kanıtladığını gösterdi. Ancak kanıtlanma süresi, mutabakat için hazır olmakla aynı şey değildir. İspatların mutabakat için önemli olması adına, her blok için güvenilir bir şekilde üretilmeleri, ağ genelinde paylaşılmaları ve zamanında doğrulanmaları da gerekir. Araştırmalar artık bu açığı kapatmaya ve gerçek zamanlı kanıtlamayı çalıştırmayı uygun maliyetli hale getirmeye şunlar aracılığıyla odaklanmaktadır:

- **Paralelleştirme**: Kanıtlama işini birden fazla makineye dağıtmak
- **Özel donanım**: ZK kanıtlama için optimize edilmiş devreler ve donanımlar tasarlamak
- **Algoritmik iyileştirmeler**: Daha verimli ispat sistemleri ve devre tasarımları
- **Aşamalı kanıtlama**: İspatları işlemler yürütüldükten sonra değil, yürütülürken üretmek

## Mevcut araştırmalar ve uygulamalar {#current-research}

Ethereum Vakfı'nın [zkEVM ekibi](https://zkevm.ethereum.foundation/) bu çalışmaya öncülük etmektedir. Temel araştırma alanları şunları içerir:

- **Gerçek zamanlı kanıtlama**: 12 saniyelik slotlar içinde tam blok ispatları üretmek
- **İstemci entegrasyonu**: Yürütme istemcileri ve kanıtlayıcılar arasındaki arayüzleri standartlaştırmak
- **Ekonomik teşvikler**: Sürdürülebilir kanıtlayıcı piyasaları ve ücret yapıları tasarlamak

### İsteğe bağlı yürütme ispatları {#optional-execution-proofs}

zkEVM ekibi, yeniden yürütmeyi ispatlarla değiştirme yolunda ilk adım olarak [EIP-8025](https://eips.ethereum.org/EIPS/eip-8025) (İsteğe Bağlı Yürütme İspatları) teklifini sundu. Katılmayı seçen kanıtlayıcılar, her bloğun yürütülmesine dair ispatlar üretir ve bunları ağda paylaşır. Bunları doğrulamayı tercih eden düğümler, yürütme katmanı durumu olmadan bir ispatı kontrol edebilir, ancak bu isteğe bağlı aşamada [yine de her bloğu yeniden yürütürler](https://eips.ethereum.org/EIPS/eip-8025#consensus-layer). Doğrulanmış bir ispat yalnızca ekstra bir sinyaldir: çatallanma seçimini belirlemez ve doğrulayıcılar bir ispatı beklerken blok doğrulama veya onay işlemlerini geciktirmemelidir. EIP-8025, mutabakat geçerlilik kurallarını değiştirmez. İspatların yeniden yürütmenin yerini almasına izin vermek, ayrı bir teklif gerektiren daha sonraki bir adım olacaktır.

EIP-8025, Hegotá yükseltmesi için teklif edildi ancak Hegotá planlama EIP'sinde ([EIP-8081](https://eips.ethereum.org/EIPS/eip-8081)) kaydedildiği üzere dahil edilmesi reddedildi. Bir taslak olarak kalmaya devam etmektedir ve planlanmış herhangi bir yükseltmenin parçası değildir.

### Uygulama durumu {#implementations}

[Ethereum Vakfı'nın zkVM izleyicisi](https://zkevm.ethereum.foundation/track), açık kaynaklı olmak ve ISA uyumluluk testlerini geçen 64 bitlik bir RISC-V makinesi olmak gibi hazırlık kriterlerini karşılayan zkVM'leri listeler. Aralık 2026 itibarıyla şunları listelemektedir:

| Uygulama | Mimari |
|----------------|--------------|
| [LambdaVM](https://github.com/yetanotherco/lambda_vm) | RV64IM_Zicclsm |
| [OpenVM](https://github.com/openvm-org/openvm) | RV64IM_Zicclsm |
| [ZisK](https://github.com/0xPolygonHermez/zisk) | RV64IMFDAC_Zicclsm |

Bunlar, EVM baytkodunu yürütmek için RISC-V tabanlı sanal makineler kullanır ve ardından doğru yürütmenin ZK ispatlarını üretir. Güncel test sonuçları izleyicide yer almaktadır ve bunlar ile diğer zkVM'ler için kanıtlayıcı performansı [Ethproofs](https://ethproofs.org/) üzerinde takip edilmektedir.

## zkEVM diğer güncellemelerle nasıl uyum sağlar {#related-upgrades}

zkEVM L1 doğrulaması, diğer birkaç Ethereum yol haritası öğesiyle bağlantılıdır:

- **Yeni durum ağacı**: Önceki [Verkle ağacı](/roadmap/verkle-trees/) tasarımının yerine önerilen bölümlenmiş bir ikili ağaç ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), durumsuz doğrulama için daha küçük tanıklara olanak tanıyacak ve kanıtlanması daha kolay olacak şekilde tasarlanmıştır
- **[Durumsuzluk](/roadmap/statelessness/)**: zkEVM kilit bir etkendir; yürütmenin ZK ispatları sayesinde, düğümlerin blokları doğrulamak için tam duruma ihtiyacı kalmaz
- **[PBS](/roadmap/pbs/)**: Glamsterdam yükseltmesine dahil edilen yerleşik PBS ([ePBS](/roadmap/glamsterdam/#epbs)), bir bloğun kullanılabilir hale gelmesi ile onay son tarihi arasında kanıtlayıcıların daha fazla zaman kazanması için slot yapısını yeniden düzenler. Blok oluşturucular ispat üretimini de entegre edebilir veya ayrı bir kanıtlayıcı piyasası ortaya çıkabilir
- **[Daha hızlı kesinlik](/roadmap/single-slot-finality/)**: Daha hızlı ispat üretimi, kriptografik garantilerle daha hızlı kesinliği destekleyebilir

<Alert variant="warning">
<AlertEmoji text="🧪" />
<AlertContent>
<AlertDescription>
zkEVM L1 doğrulaması aktif araştırma aşamasındadır ve henüz üretimdeki Ethereum istemcilerine entegre edilmemiştir. İsteğe bağlı yürütme ispatları (EIP-8025) ilk adım olarak teklif edilmiştir, ancak bir ağ yükseltmesi için planlanmamıştır.
</AlertDescription>
</AlertContent>
</Alert>

## Daha fazla bilgi {#further-reading}

- [zkEVM Foundation](https://zkevm.ethereum.foundation) - Resmi Ethereum Vakfı zkEVM araştırma merkezi
- [Ethproofs](https://ethproofs.org/) - Ethereum'u gerçek zamanlı olarak kanıtlama yarışını takip edin
- [EIP-8025: İsteğe Bağlı Yürütme İspatları](https://eips.ethereum.org/EIPS/eip-8025) - Teknik şartname
- [EIP-8025: Hegotá'ya isteğe bağlı yürütme ispatlarını getirmek](https://zkevm.ethereum.foundation/blog/eip-8025-optional-execution-proofs-hegota) - EF zkEVM ekibi
- [zkevm.fyi](https://zkevm.fyi) - L1 için zkEVM üzerine teknik kitap
- [PSE zkEVM Specs](https://github.com/privacy-scaling-explorations/zkevm-specs) - Teknik özellikler
- [The Verge](https://vitalik.eth.limo/general/2024/10/23/futures4.html) - Vitalik'in doğrulama iyileştirmelerine genel bakışı
- [EF zkEVM Blog](https://zkevm.ethereum.foundation/blog) - EF ekibinden performans analizi
