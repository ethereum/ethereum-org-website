---
title: Teklifçi-oluşturucu ayrımı
description: "Ethereum doğrulayıcılarının blok oluşturmayı blok teklif etmekten nasıl ve neden ayırdığını ve protokole dahil edilmiş PBS'nin (ePBS) bunu protokole nasıl getirdiğini öğrenin."
lang: tr
template: roadmap
---

[Ethereum](/) ağında, her slotta bir blok teklif etmesi için bir doğrulayıcı seçilir. Bir teklif edici, bloğu yerel olarak oluşturabilir veya uzmanlaşmış bir oluşturucudan temin edebilir. Bu ayrıma **teklifçi-oluşturucu ayrımı (PBS)** denir. Bugün Ana Ağ üzerinde doğrulayıcılar, Ethereum protokolü dışındaki aktarıcılar (relay) aracılığıyla teklifler almak için [MEV-Boost](https://github.com/flashbots/mev-boost) kullanabilirler.

PBS'yi protokole dahil etmek (ePBS) birkaç nedenden dolayı önemlidir. İlk olarak, protokol düzeyinde işlem sansürüne direnmek için dahil etme listeleriyle birlikte çalışabilir. İkinci olarak, hobi amaçlı doğrulayıcıların, blok oluşturma kârlılıklarını daha iyi optimize edebilen kurumsal oyuncular tarafından rekabet dışı bırakılmasını önler. Üçüncü olarak, danksharding yükseltmelerini etkinleştirerek Ethereum'un ölçeklenmesine yardımcı olur.

## PBS ve sansür direnci {#pbs-and-censorship-resistance}

Blok oluşturmayı blok teklif etmekten ayırmak, sansürü tek başına engellemez. Dahil etme listeleri, oluşturucuların geçerli işlemleri atlamasını zorlaştırmanın bir yoludur.

Çatallanma seçimi ile zorunlu kılınan dahil etme listeleri ([FOCIL](/roadmap/hegota/#focil), [EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)) kapsamında, bir doğrulayıcı komitesi yerel işlem havuzlarından işlem listeleri yayınlar. Onaylayan doğrulayıcılar, bloğun zamanında aldıkları listelerdeki uygun işlemleri içerip içermediğini kontrol eder. FOCIL, Hegotá yükseltmesi için önerilmişti, ancak çekirdek geliştiriciler Aralık 2026'da Hegotá için bunu reddetti.

[Şifrelenmiş bellek havuzları](https://www.youtube.com/watch?v=fHDjgFcha0M&list=PLpktWkixc1gUqkyc1-iE6TT0RWQTBJELe&index=3), oluşturucuların ve teklif edicilerin bir bloğa hangi işlemleri dahil ettiklerini blok yayınlanana kadar bilmelerini imkansız hale getirebilir.

<ExpandableCard title="PBS ne tür sansürleri çözer?" eventCategory="/roadmap/pbs" eventName="clicked what kinds of censorship does PBS solve?">

Güçlü kuruluşlar, belirli adreslere giden veya bu adreslerden gelen işlemleri sansürlemeleri için doğrulayıcılara baskı yapabilir. Doğrulayıcılar, işlem havuzlarındaki kara listeye alınmış adresleri tespit edip teklif ettikleri bloklardan çıkararak bu baskıya boyun eğerler. PBS'den sonra bu artık mümkün olmayacaktır çünkü blok teklifçileri bloklarında hangi işlemleri yayınladıklarını bilmeyeceklerdir. Belirli bireylerin veya uygulamaların sansür kurallarına uyması önemli olabilir, örneğin kendi bölgelerinde yasalaştığında. Bu durumlarda uyumluluk uygulama düzeyinde gerçekleşirken, protokol izinsiz ve sansürsüz kalmaya devam eder.

</ExpandableCard>

## PBS ve MEV {#pbs-and-mev}

**Maksimum çıkarılabilir değer (MEV)**, doğrulayıcıların işlemleri lehlerine sıralayarak kârlılıklarını en üst düzeye çıkarmalarını ifade eder. Yaygın örnekler arasında merkeziyetsiz borsalardaki takasların arbitrajı (örneğin, büyük bir satış veya satın alımın önüne geçmek) veya merkeziyetsiz finans (DeFi) pozisyonlarını tasfiye etme fırsatlarını belirlemek yer alır. MEV'i en üst düzeye çıkarmak, gelişmiş teknik bilgi birikimi ve normal doğrulayıcılara eklenen özel yazılımlar gerektirir; bu da kurumsal operatörlerin MEV çıkarımında bireylerden ve hobi amaçlı doğrulayıcılardan daha iyi performans gösterme olasılığını çok daha yüksek hale getirir. Bu, staking getirilerinin merkezi operatörlerde daha yüksek olmasının muhtemel olduğu anlamına gelir ve evde staking yapmayı caydıran merkezileştirici bir güç yaratır.

PBS, MEV'in ekonomisini yeniden yapılandırarak bu sorunu çözer. Blok teklifçisi kendi MEV aramasını yapmak yerine, blok oluşturucular tarafından kendisine sunulan birçok blok arasından birini seçer. Blok oluşturucular karmaşık MEV çıkarımı yapmış olabilir, ancak bunun ödülü blok teklifçisine gider. Bu, uzmanlaşmış blok oluşturuculardan oluşan küçük bir havuz MEV çıkarımına hakim olsa bile, bunun ödülünün bireysel ev staker'ları da dahil olmak üzere ağdaki herhangi bir doğrulayıcıya gidebileceği anlamına gelir.

<ExpandableCard title="Blok oluşturmayı merkezileştirmek neden sorun değildir?" eventCategory="/roadmap/pbs" eventName="clicked why is it OK to centralize block building?">

Bireyler, karmaşık MEV stratejilerinin sunduğu artırılmış ödüller nedeniyle kendi başlarına değil, havuzlarla stake etmeye teşvik edilebilir. Blok oluşturmayı blok teklifinden ayırmak, çıkarılan MEV'in en etkili MEV arayıcısı ile merkezileşmek yerine daha fazla doğrulayıcıya dağıtılacağı anlamına gelir. Aynı zamanda, uzmanlaşmış blok oluşturucuların var olmasına izin vermek, blok oluşturma yükünü bireylerden alır ve ayrıca bireylerin MEV'i kendileri için çalmasını önlerken, blokların dürüst olduğunu kontrol edebilen bireysel, bağımsız doğrulayıcıların sayısını en üst düzeye çıkarır. Önemli kavram, blokların dürüst olduğunu kanıtlayabilen sağlam ve maksimum düzeyde merkeziyetsiz bir doğrulayıcı ağı olduğu sürece merkezi blok üretiminin sorun olmadığı fikrini ifade eden "kanıtlayıcı-doğrulayıcı asimetrisi"dir. Merkeziyetsizlik bir araçtır, nihai bir hedef değildir - istediğimiz şey dürüst bloklardır.
</ExpandableCard>

## PBS ve Danksharding {#pbs-and-danksharding}

Danksharding, Ethereum'un saniyede 100.000'den fazla işleme ölçeklenmesinin ve Rollup kullanıcıları için ücretleri en aza indirmesinin yoludur. PBS'ye dayanır çünkü her slotta çok daha büyük miktarlarda blob verisini işlemesi gerekecek olan blok oluşturucuların iş yükünü artırır. Bu muhtemelen, bu göreve oldukça önemli donanımlar ayırabilen uzmanlaşmış oluşturucular gerektirecektir. Ancak mevcut durumda, blok oluşturma zaten MEV çıkarımı nedeniyle daha gelişmiş ve güçlü operatörler etrafında giderek daha fazla merkezileşebilir. Teklifçi-oluşturucu ayrımı, bu gerçeği kabullenmenin ve blok doğrulama (önemli kısım) veya staking ödüllerinin dağıtımı üzerinde merkezileştirici bir güç uygulamasını önlemenin bir yoludur. Harika bir yan faydası da, uzmanlaşmış blok oluşturucuların danksharding'in gerektirdiği ekstra veri işini üstlenmeye istekli ve yetenekli olmalarıdır.

## Mevcut ilerleme {#current-progress}

Protokole dahil edilmiş teklifçi-oluşturucu ayrımı (ePBS, [EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)) bu ayrımı protokole getirir. Bu, [Glamsterdam yükseltmesinin](/roadmap/glamsterdam/#epbs) öne çıkan bir özelliğidir. Mevcut test ağı ve Ana Ağ takvimi için [Glamsterdam sayfasına](/roadmap/glamsterdam/) bakın.

## Daha Fazla Okuma {#further-reading}

- [Araştırmanın durumu: PBS altında sansür direnci](https://notes.ethereum.org/@vbuterin/pbs_censorship_resistance)
- [PBS dostu ücret piyasası tasarımları](https://ethresear.ch/t/proposer-block-builder-separation-friendly-fee-market-designs/9725)
- [PBS ve sansür direnci](https://notes.ethereum.org/@fradamt/H1TsYRfJc#Secondary-auctions)
- [Dahil etme listeleri](https://notes.ethereum.org/@fradamt/forward-inclusion-lists)
- [EIP-7732: Protokole Dahil Edilmiş Teklifçi-Oluşturucu Ayrımı](https://eips.ethereum.org/EIPS/eip-7732)
- [EIP-7805: Çatallanma Seçimi ile Zorunlu Kılınan Dahil Etme Listeleri (FOCIL)](https://eips.ethereum.org/EIPS/eip-7805)
