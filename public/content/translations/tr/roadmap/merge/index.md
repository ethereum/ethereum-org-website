---
title: "Birleşme"
description: "Ethereum Ana Ağı'nın Eylül 2022'de İş Kanıtı'ndan Hisse Kanıtı'na geçerek enerji kullanımını yaklaşık %99,95 oranında azalttığı Birleşme hakkında bilgi edinin."
lang: tr
template: upgrade
image: /images/upgrades/merge.png
alt:
summaryPoints:
  - "Ethereum Ana Ağı Hisse Kanıtı (PoS) kullanır, ancak bu her zaman böyle değildi."
  - "Orijinal İş Kanıtı (PoW) mekanizmasından Hisse Kanıtı'na (PoS) geçiş güncellemesine Birleşme adı verildi."
  - "Birleşme, orijinal Ethereum Ana Ağı'nın İşaret Zinciri adı verilen ayrı bir Hisse Kanıtı (PoS) blokzinciri ile birleşerek artık tek bir zincir olarak var olmasını ifade eder."
  - "Birleşme, Ethereum'un enerji tüketimini yaklaşık %99,95 oranında azalttı."
---

<UpgradeStatus isShipped dateKey="page-upgrades:page-upgrades-beacon-date">
  Birleşme 15 Eylül 2022'de gerçekleştirildi. Bu, Ethereum'un Hisse Kanıtı (PoS) mutabakatına geçişini tamamladı, İş Kanıtı'nı (PoW) resmi olarak kullanımdan kaldırdı ve enerji tüketimini yaklaşık %99,95 oranında azalttı.
</UpgradeStatus>

## Birleşme neydi? {#what-is-the-merge}

Birleşme, Ethereum'un orijinal yürütme katmanının ([başlangıçtan](/ethereum-forks/#frontier) beri var olan Ana Ağ) yeni Hisse Kanıtı (PoS) mutabakat katmanı olan İşaret Zinciri ile birleşmesiydi. Enerji yoğun madencilik ihtiyacını ortadan kaldırdı ve bunun yerine ağın stake edilmiş ETH kullanılarak güvence altına alınmasını sağladı. Daha fazla ölçeklenebilirlik, güvenlik ve sürdürülebilirlik olan [Ethereum](/) vizyonunu gerçekleştirme yolunda gerçekten heyecan verici bir adımdı.

<MergeInfographic />

Başlangıçta, [İşaret Zinciri](/roadmap/beacon-chain/) [Ana Ağ](/glossary/#mainnet)'dan ayrı olarak yayınlandı. Ethereum Ana Ağı - tüm hesapları, bakiyeleri, akıllı sözleşmeleri ve blokzincir durumu ile birlikte - İşaret Zinciri [Hisse Kanıtı (PoS)](/developers/docs/consensus-mechanisms/pos/) kullanarak paralel olarak çalışırken bile [İş Kanıtı (PoW)](/developers/docs/consensus-mechanisms/pow/) ile güvence altına alınmaya devam etti. Birleşme, bu iki sistemin nihayet bir araya geldiği ve İş Kanıtı'nın kalıcı olarak Hisse Kanıtı ile değiştirildiği zamandı.

Ethereum'u yıldızlararası bir yolculuğa tam olarak hazır olmadan fırlatılan bir uzay gemisi olarak hayal edin. İşaret Zinciri ile topluluk yeni bir motor ve güçlendirilmiş bir gövde inşa etti. Kapsamlı testlerden sonra, uçuşun ortasında yeni motoru eskisiyle değiştirmenin zamanı gelmişti. Bu, yeni ve daha verimli motoru mevcut gemiyle birleştirerek onun ciddi ışık yılları kat etmesini ve evrene meydan okumasını sağladı.

## Ana Ağ ile Birleşme {#merging-with-mainnet}

İş Kanıtı (PoW), başlangıçtan Birleşme'ye kadar Ethereum Ana Ağı'nı güvence altına aldı. Bu, hepimizin alışkın olduğu Ethereum blokzincirinin Temmuz 2015'te tüm tanıdık özellikleriyle (işlemler, akıllı sözleşmeler, hesaplar vb.) var olmasını sağladı.

Ethereum'un tarihi boyunca geliştiriciler, İş Kanıtı'ndan Hisse Kanıtı'na nihai bir geçiş için hazırlandılar. 1 Aralık 2020'de İşaret Zinciri, Ana Ağ'a paralel olarak çalışan ayrı bir blokzincir olarak oluşturuldu.

İşaret Zinciri başlangıçta Ana Ağ işlemlerini işlemiyordu. Bunun yerine, aktif doğrulayıcılar ve onların hesap bakiyeleri üzerinde anlaşarak kendi durumu üzerinde mutabakata varıyordu. Kapsamlı testlerden sonra, İşaret Zinciri'nin gerçek dünya verileri üzerinde mutabakata varma zamanı gelmişti. Birleşme'den sonra İşaret Zinciri, yürütme katmanı işlemleri ve hesap bakiyeleri dahil olmak üzere tüm ağ verileri için mutabakat motoru haline geldi.

Birleşme, blok üretiminin motoru olarak İşaret Zinciri'ni kullanmaya resmi geçişi temsil ediyordu. Madencilik artık geçerli bloklar üretmenin bir aracı değildir. Bunun yerine, Hisse Kanıtı doğrulayıcıları bu rolü üstlenmiştir ve artık tüm işlemlerin geçerliliğini işlemekten ve bloklar önermekten sorumludur.

Birleşme'de hiçbir geçmiş kaybolmadı. Ana Ağ, İşaret Zinciri ile birleşirken, Ethereum'un tüm işlem geçmişini de birleştirdi.

<Alert variant="update">
<AlertContent>
<AlertDescription>
Hisse Kanıtı'na (PoS) olan bu geçiş, Ether'in ihraç edilme şeklini değiştirdi. [Birleşme öncesi ve sonrası Ether ihracı](/roadmap/merge/issuance/) hakkında daha fazla bilgi edinin.
</AlertDescription>
</AlertContent>
</Alert>

### Kullanıcılar ve sahipler {#users-holders}

**Birleşme, sahipler/kullanıcılar için hiçbir şeyi değiştirmedi.**

_Bunu tekrarlamakta fayda var_: Ethereum'daki ETH veya başka herhangi bir dijital varlığın kullanıcısı veya sahibi olarak ve ayrıca düğüm çalıştırmayan staker'lar olarak, **Birleşme için fonlarınızla veya cüzdanınızla hiçbir şey yapmanıza gerek yoktur.** ETH sadece ETH'dir. "Eski ETH"/"yeni ETH" veya "Eth1"/"Eth2" diye bir şey yoktur ve cüzdanlar Birleşme'den sonra da tıpkı daha önce olduğu gibi çalışır; size aksini söyleyen kişiler muhtemelen dolandırıcıdır.

İş Kanıtı'nın (PoW) değiştirilmesine rağmen, Ethereum'un başlangıçtan bu yana tüm geçmişi bozulmadan kaldı ve Hisse Kanıtı'na (PoS) geçişten etkilenmedi. Birleşme'den önce cüzdanınızda tutulan tüm fonlara Birleşme'den sonra da erişilebilir. **Güncelleme için sizin tarafınızdan herhangi bir işlem yapılması gerekmez.**

[Ethereum güvenliği hakkında daha fazla bilgi](/security/scams/#fake-upgrades-and-migrations)

### Düğüm operatörleri ve dapp geliştiricileri {#node-operators-dapp-developers}

<ExpandableCard
title="Staking düğüm operatörleri ve sağlayıcıları"
contentPreview="Kendi düğüm kurulumunu çalıştıran bir staker veya bir düğüm altyapısı sağlayıcısıysanız, Birleşme'den sonra bilmeniz gereken birkaç şey var."
id="staking-node-operators">

Önemli eylem öğeleri şunları içerir:

1. _Hem_ bir fikir birliği istemcisi hem de bir yürütme istemcisi çalıştırın; yürütme verilerini elde etmek için üçüncü taraf uç noktaları Birleşme'den bu yana artık çalışmamaktadır.
2. Güvenli bir şekilde iletişim kurabilmeleri için hem yürütme hem de fikir birliği istemcilerinin kimliğini paylaşılan bir JWT sırrı ile doğrulayın.
3. Kazandığınız işlem ücreti bahşişlerini/MEV'i almak için bir `fee recipient` adresi belirleyin.

Yukarıdaki ilk iki öğeyi tamamlamamak, her iki katman da eşzamanlanana ve kimlikleri doğrulanana kadar düğümünüzün "çevrimdışı" olarak görünmesine neden olacaktır.

Bir `fee recipient` belirlememek, doğrulayıcınızın her zamanki gibi davranmasına izin vermeye devam edecektir, ancak yakılmamış ücret bahşişlerini ve aksi takdirde doğrulayıcınızın önerdiği bloklarda kazanacağınız herhangi bir MEV'i kaçıracaksınız.
</ExpandableCard>

<ExpandableCard
title="Doğrulayıcı olmayan düğüm operatörleri ve altyapı sağlayıcıları"
contentPreview="Doğrulayıcı olmayan bir Ethereum düğümü işletiyorsanız, Birleşme ile gelen en önemli değişiklik, HEM yürütme katmanı HEM DE mutabakat katmanı için istemciler çalıştırma gerekliliğiydi."
id="node-operators">

Birleşme'ye kadar, ağ tarafından dedikodusu yapılan blokları almak, düzgün bir şekilde doğrulamak ve yaymak için bir yürütme istemcisi (Go Ethereum (Geth), Erigon, Besu veya Nethermind gibi) yeterliydi. _Birleşme'den sonra_, bir yürütme yükü içinde yer alan işlemlerin geçerliliği artık içinde bulunduğu "mutabakat bloğunun" geçerliliğine de bağlıdır.

Sonuç olarak, tam bir Ethereum düğümü artık hem bir yürütme istemcisi hem de bir fikir birliği istemcisi gerektirir. Bu iki istemci, yeni bir Engine API kullanarak birlikte çalışır. Engine API, güvenli iletişime izin vererek her iki istemciye de sağlanan bir JWT sırrı kullanılarak kimlik doğrulaması gerektirir.

Önemli eylem öğeleri şunları içerir:

- Bir yürütme istemcisine ek olarak bir fikir birliği istemcisi kurun
- Birbirleriyle güvenli bir şekilde iletişim kurabilmeleri için yürütme ve fikir birliği istemcilerinin kimliğini paylaşılan bir JWT sırrı ile doğrulayın.

Yukarıdaki öğeleri tamamlamamak, her iki katman da eşzamanlanana ve kimlikleri doğrulanana kadar düğümünüzün "çevrimdışı" görünmesine neden olacaktır.

</ExpandableCard>

<ExpandableCard
title="Dapp ve akıllı sözleşme geliştiricileri"
contentPreview="Birleşme, akıllı sözleşme ve dapp geliştiricileri üzerinde minimum etkiye sahip olacak şekilde tasarlandı."
id="developers">

Birleşme, mutabakat kurallarında değişikliklerle geldi ve bu aynı zamanda şunlarla ilgili değişiklikleri de içerir:

<ul>
  <li>blok yapısı</li>
  <li>slot/blok zamanlaması</li>
  <li>işlem kodu değişiklikleri</li>
  <li>zincir içi rastgelelik kaynakları</li>
  <li><em>güvenli başlık (safe head)</em> ve <em>kesinleşmiş bloklar</em> kavramı</li>
</ul>

Daha fazla bilgi için, Tim Beiko'nun <a href="https://blog.ethereum.org/2021/11/29/how-the-merge-impacts-app-layer">Birleşme'nin Ethereum'un Uygulama Katmanını Nasıl Etkilediği</a> hakkındaki bu blog yazısına göz atın.

</ExpandableCard>

## Birleşme ve enerji tüketimi {#merge-and-energy}

Birleşme, Ethereum için İş Kanıtı'nın (PoW) sonunu işaret etti ve daha sürdürülebilir, çevre dostu bir Ethereum çağını başlattı. Ethereum'un enerji tüketimi tahmini olarak %99,95 oranında düşerek Ethereum'u yeşil bir blokzincir haline getirdi. [Ethereum enerji tüketimi](/energy-consumption/) hakkında daha fazla bilgi edinin.

## Birleşme ve ölçeklendirme {#merge-and-scaling}

Birleşme ayrıca, İş Kanıtı (PoW) altında mümkün olmayan daha fazla ölçeklenebilirlik yükseltmesi için zemin hazırlayarak Ethereum'u [yol haritasının](/roadmap/) inşa ettiği tam ölçek, güvenlik ve sürdürülebilirliğe ulaşmaya bir adım daha yaklaştırdı.

## Birleşme hakkındaki yanılgılar {#misconceptions}

<ExpandableCard
title="Yanılgı: &quot;Bir düğüm çalıştırmak 32 ETH stake etmeyi gerektirir.&quot;"
contentPreview="Yanlış. Herkes kendi kendi doğruladığı Ethereum kopyasını senkronize etmekte (yani bir düğüm çalıştırmakta) özgürdür. Hiçbir ETH gerekmez; ne Birleşme'den önce, ne Birleşme'den sonra, ne de herhangi bir zaman.">

İki tür Ethereum düğümü vardır: blok önerebilen düğümler ve öneremeyen düğümler.

Blok öneren düğümler, Ethereum'daki toplam düğümlerin yalnızca küçük bir kısmıdır. Bu kategori, İş Kanıtı (PoW) altındaki madencilik düğümlerini ve Hisse Kanıtı (PoS) altındaki doğrulayıcı düğümlerini içerir. Bu kategori, ara sıra bir sonraki bloğu önerme ve protokol ödülleri kazanma yeteneği karşılığında ekonomik kaynaklar (İş Kanıtı'nda GPU hash gücü veya Hisse Kanıtı'nda stake edilmiş ETH gibi) tahsis etmeyi gerektirir.

Ağdaki diğer düğümlerin (yani çoğunluğun), 4 TB kullanılabilir depolama alanına sahip tüketici sınıfı bir bilgisayar ve bir internet bağlantısı dışında herhangi bir ekonomik kaynak tahsis etmesi gerekmez. Bu düğümler blok önermezler, ancak yeni blokları dinleyerek ve ağ mutabakat kurallarına göre geldiklerinde geçerliliklerini doğrulayarak tüm blok önericilerini sorumlu tutmak suretiyle ağın güvenliğini sağlamada kritik bir rol oynarlar. Blok geçerliyse, düğüm onu ağ üzerinden yaymaya devam eder. Blok herhangi bir nedenle geçersizse, düğüm yazılımı onu geçersiz sayar ve yayılmasını durdurur.

Blok üretmeyen bir düğüm çalıştırmak, her iki mutabakat mekanizması (İş Kanıtı veya Hisse Kanıtı) altında herkes için mümkündür; imkanları varsa tüm kullanıcılar için <em>şiddetle tavsiye edilir</em>. Bir düğüm çalıştırmak Ethereum için son derece değerlidir ve çalıştıran herhangi bir bireye artırılmış güvenlik, gizlilik ve sansür direnci gibi ek faydalar sağlar.

Herkesin kendi düğümünü çalıştırabilmesi, Ethereum ağının merkeziyetsizliğini korumak için <em>kesinlikle esastır</em>.

[Kendi düğümünüzü çalıştırma hakkında daha fazla bilgi](/run-a-node/)

</ExpandableCard>

<ExpandableCard
title="Yanılgı: &quot;Birleşme, gaz ücretlerini düşürmede başarısız oldu.&quot;"
contentPreview="Yanlış. Birleşme, ağ kapasitesinin bir genişlemesi değil, bir mutabakat mekanizması değişikliğiydi ve hiçbir zaman gaz ücretlerini düşürmesi amaçlanmamıştı.">

Gaz ücretleri, ağın kapasitesine kıyasla ağ talebinin bir ürünüdür. Birleşme, İş Kanıtı kullanımını kullanımdan kaldırdı ve mutabakat için Hisse Kanıtı'na geçiş yaptı, ancak ağ kapasitesini veya işlem kapasitesini doğrudan etkileyen hiçbir parametreyi önemli ölçüde değiştirmedi.

<a href="https://ethereum-magicians.org/t/a-rollup-centric-ethereum-roadmap/4698">Rollup odaklı bir yol haritası</a> ile çabalar, kullanıcı etkinliğini [katman 2'de](/layer-2/) ölçeklendirmeye odaklanırken, katman 1 Ana Ağ'ın, Rollup işlemlerini katlanarak daha ucuz hale getirmeye yardımcı olmak için Rollup veri depolaması için optimize edilmiş güvenli, merkeziyetsiz bir uzlaşma katmanı olarak etkinleştirilmesine odaklanmaktadır. Hisse Kanıtı'na geçiş, bunu gerçekleştirmenin kritik bir öncüsüdür. [Gaz ve ücretler hakkında daha fazla bilgi.](/developers/docs/gas/)

</ExpandableCard>

<ExpandableCard
title="Yanılgı: &quot;İşlemler Birleşme ile önemli ölçüde hızlandı.&quot;"
contentPreview="Yanlış. Bazı küçük değişiklikler olsa da, işlem hızı katman 1'de şu anda Birleşme'den öncekiyle çoğunlukla aynıdır.">
Bir işlemin "hızı", bir bloğa dahil edilme süresi ve kesinleşme süresi dahil olmak üzere birkaç yolla ölçülebilir. Bunların her ikisi de biraz değişir, ancak kullanıcıların fark edeceği bir şekilde değil.

Tarihsel olarak, İş Kanıtı'nda hedef her ~13,3 saniyede bir yeni bir blok elde etmekti. Hisse Kanıtı altında, slotlar tam olarak her 12 saniyede bir gerçekleşir ve bunların her biri bir doğrulayıcının bir blok yayınlaması için bir fırsattır. Çoğu slotta blok bulunur, ancak hepsinde olması gerekmez (örneğin, bir doğrulayıcı çevrimdışıdır). Hisse Kanıtı'nda bloklar, İş Kanıtı'na göre ~%10 daha sık üretilir. Bu oldukça önemsiz bir değişiklikti ve kullanıcılar tarafından fark edilmesi pek olası değildir.

Hisse Kanıtı, daha önce var olmayan işlem kesinliği kavramını tanıttı. İş Kanıtı'nda, bir bloğu geri alma yeteneği, bir işlemin üzerine madenciliği yapılan her geçen blokla katlanarak daha da zorlaşır, ancak hiçbir zaman tam olarak sıfıra ulaşmaz. Hisse Kanıtı altında bloklar, doğrulayıcıların oy kullandığı dönemler (bloklar için 32 şans içeren 6,4 dakikalık zaman dilimleri) halinde paketlenir. Bir dönem sona erdiğinde, doğrulayıcılar dönemin 'gerekçelendirilmiş' sayılıp sayılmayacağına dair oy kullanırlar. Doğrulayıcılar dönemi gerekçelendirmeyi kabul ederse, bir sonraki dönemde kesinleşmiş olur. Kesinleşmiş işlemleri geri almak, toplam stake edilmiş ETH'nin üçte birinden fazlasını elde etmeyi ve yakımını gerektireceğinden ekonomik olarak uygulanamazdır.

</ExpandableCard>

<ExpandableCard
title="Yanılgı: &quot;Birleşme, staking çekim işlemlerini etkinleştirdi.&quot;"
contentPreview="Yanlış, ancak staking çekim işlemleri o zamandan beri Şanghay/Capella yükseltmesi aracılığıyla etkinleştirildi.">

Birleşme'den sonraki ilk zamanlarda, staker'lar yalnızca blok önerileri sonucunda kazanılan öncelik ücretlerine ve MEV'ye erişebiliyordu. Bu ödüller, doğrulayıcı tarafından kontrol edilen (<em>ücret alıcısı</em> olarak bilinen) staking dışı bir hesaba yatırılır ve anında kullanılabilir. Bu ödüller, doğrulayıcı görevlerini yerine getirmek için verilen protokol ödüllerinden ayrıdır.

Şanghay/Capella ağ yükseltmesinden bu yana, staker'lar artık herhangi bir fazla staking bakiyesinin (protokol ödüllerinden gelen 32'nin üzerindeki ETH) otomatik ödemelerini almaya başlamak için bir <em>çekim adresi</em> belirleyebilirler. Bu yükseltme ayrıca, bir doğrulayıcının ağdan çıkış yapması üzerine tüm bakiyesinin kilidini açma ve geri alma yeteneğini de etkinleştirdi.

[Staking çekim işlemleri hakkında daha fazla bilgi](/staking/withdrawals/)

</ExpandableCard>

<ExpandableCard
title="Yanılgı: &quot;Artık Birleşme tamamlandığına ve çekim işlemleri etkinleştirildiğine göre, staker'ların hepsi aynı anda çıkış yapabilir.&quot;"
contentPreview="Yanlış. Doğrulayıcı çıkışları güvenlik nedenleriyle oranla sınırlandırılmıştır.">
Şanghay/Capella yükseltmesi çekim işlemlerini etkinleştirdiğinden beri, `0x01` çekim kimlik bilgilerine sahip doğrulayıcılar, bu fonlar getiriye katkıda bulunmadığı ve aksi takdirde kilitli kalacağı için 32 ETH'nin üzerindeki staking bakiyelerini çekmeye teşvik edilir. [Pectra yükseltmesinden](/roadmap/pectra/maxeb/) bu yana, `0x02` kimlik bilgilerine sahip doğrulayıcılar bunun yerine bakiyelerinin 2048 ETH'ye kadar bileşik getiri sağlamasına izin verebilir. APR'ye (toplam stake edilmiş ETH tarafından belirlenir) bağlı olarak, tüm bakiyelerini geri almak için doğrulayıcılarından çıkış yapmaya veya daha fazla getiri elde etmek için ödüllerini kullanarak potansiyel olarak daha da fazla stake etmeye teşvik edilebilirler.

Burada önemli bir uyarı, tam doğrulayıcı çıkışlarının protokol tarafından hız sınırına tabi olmasıdır. Pectra yükseltmesinden bu yana, sınır ("çıkış sirkülasyonu"), doğrulayıcı sayısı yerine dönem başına (her 6,4 dakikada bir) stake edilen ETH cinsinden belirlenir, bu nedenle herhangi bir dönemde toplam stake'in yalnızca küçük bir kısmı ayrılabilir. [Çıkış sirkülasyonunun nasıl çalıştığı hakkında daha fazla bilgi](/roadmap/merge/issuance/#cl-issuance-post-merge).

Bu, stake edilmiş fonların toplu bir çıkışını önler. Ayrıca, toplam stake edilmiş ETH'nin büyük bir kısmına erişimi olan potansiyel bir saldırganın, kesinti gerektiren bir suç işlemesini ve protokol kesinti cezasını uygulamadan önce aynı dönemde tüm suçlu doğrulayıcı bakiyelerinden çıkış yapmasını/çekim yapmasını önler.

APR ayrıca kasıtlı olarak dinamiktir ve staker'lardan oluşan bir pazarın, ağın güvenliğini sağlamaya yardımcı olmak için ne kadar ödeme almaya istekli olduklarını dengelemelerine olanak tanır. Oran çok düşükse, doğrulayıcılar protokol tarafından sınırlandırılan bir oranda çıkış yapacaktır. Kademeli olarak bu, kalan herkes için APR'yi yükseltecek ve yeni veya geri dönen staker'ları bir kez daha çekecektir.
</ExpandableCard>

## 'Eth2'ye ne oldu? {#eth2}

'Eth2' terimi kullanımdan kaldırılmıştır. 'Eth1' ve 'Eth2'yi tek bir zincirde birleştirdikten sonra, artık iki Ethereum ağı arasında ayrım yapmaya gerek yoktur; sadece Ethereum vardır.

Kafa karışıklığını sınırlamak için topluluk bu terimleri güncelledi:

- 'Eth1' artık işlemleri ve yürütmeyi yöneten 'yürütme katmanı'dır.
- 'Eth2' artık Hisse Kanıtı (PoS) mutabakatını yöneten 'mutabakat katmanı'dır.

Bu terminoloji güncellemeleri yalnızca adlandırma kurallarını değiştirir; bu, Ethereum'un hedeflerini veya yol haritasını değiştirmez.

['Eth2'nin yeniden adlandırılması hakkında daha fazla bilgi edinin](https://blog.ethereum.org/2022/01/24/the-great-eth2-renaming)

## Yükseltmeler arasındaki ilişki {#relationship-between-upgrades}

Ethereum yükseltmelerinin tümü birbiriyle bir şekilde ilişkilidir. Öyleyse Birleşme'nin diğer yükseltmelerle nasıl ilişkili olduğunu özetleyelim.

### Birleşme ve İşaret Zinciri {#merge-and-beacon-chain}

Birleşme, İşaret Zinciri'nin orijinal Ana Ağ yürütme katmanına yeni mutabakat katmanı olarak resmi olarak benimsenmesini temsil eder. Birleşme'den bu yana, doğrulayıcılar Ethereum Ana Ağı'nı güvence altına almak için atanmıştır ve [İş Kanıtı (PoW)](/developers/docs/consensus-mechanisms/pow/) üzerinde madencilik artık geçerli bir blok üretim aracı değildir.

Bloklar bunun yerine, mutabakata katılma hakkı karşılığında ETH stake etmiş doğrulayıcı düğümler tarafından önerilir. Bu yükseltmeler, parça zinciri (sharding) dahil olmak üzere gelecekteki ölçeklenebilirlik yükseltmeleri için zemin hazırlar.

<ButtonLink href="/roadmap/beacon-chain/">
  İşaret Zinciri
</ButtonLink>

### Birleşme ve Şanghay yükseltmesi {#merge-and-shanghai}

Hisse Kanıtı'na (PoS) başarılı bir geçişe odaklanmayı basitleştirmek ve en üst düzeye çıkarmak için Birleşme yükseltmesi, stake edilmiş ETH'yi çekim yeteneği gibi beklenen bazı özellikleri içermiyordu. Bu işlevsellik, Şanghay/Capella yükseltmesi ile ayrı olarak etkinleştirildi.

Merak edenler için, Nisan 2021 ETHGlobal etkinliğinde Vitalik tarafından sunulan [Birleşme'den Sonra Ne Olacak](https://youtu.be/7ggwLccuN5s?t=101) hakkında daha fazla bilgi edinin.

### Birleşme ve parça zinciri (sharding) {#merge-and-data-sharding}

Başlangıçta plan, ölçeklenebilirliği ele almak için Birleşme'den önce parça zinciri (sharding) üzerinde çalışmaktı. Ancak, [katman 2 (L2) ölçeklendirme çözümlerinin](/layer-2/) patlamasıyla birlikte öncelik, ilk olarak İş Kanıtı'nı (PoW) Hisse Kanıtı (PoS) ile değiştirmeye kaydı.

İşlem yürütmeyi ölçeklendirmek için katman 2 teknolojilerinin yükselişi ve başarısı göz önüne alındığında, parça zinciri (sharding) planları, ağ kapasitesinde üstel büyümeye olanak tanıyacak şekilde, önce blob'lar ([Proto-Danksharding](/roadmap/danksharding/)) ve ardından veri kullanılabilirliği örneklemesi ([PeerDAS](/roadmap/fusaka/peerdas/)) ile Rollup verilerini depolama yükünü dağıtmanın en uygun yolunu bulmaya yöneldi. Bu, ilk olarak Hisse Kanıtı'na (PoS) geçiş yapılmadan mümkün olmazdı.

<ButtonLink href="/roadmap/danksharding/">
  Parça Zinciri (Sharding)
</ButtonLink>

## Daha fazla bilgi {#further-reading}

<MergeArticleList />

<QuizWidget quizKey="merge" />
