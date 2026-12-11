---
title: Glamsterdam
description: "Glamsterdam, Ethereum'un Fusaka'dan sonraki bir sonraki yükseltmesidir. Paralel işleme, ePBS ve daha adil durum fiyatlandırması ile katman 1'i nasıl ölçeklendirmeyi planladığını öğrenin."
lang: tr
template: upgrade
---

<Alert variant="update">
<AlertContent>
<AlertDescription>
Glamsterdam yükseltmesi, Ethereum'un uzun vadeli gelişim hedeflerinde yalnızca tek bir adımdır. [Protokol yol haritası](/roadmap/) ve [önceki yükseltmeler](/ethereum-forks/) hakkında daha fazla bilgi edinin.
</AlertDescription>
</AlertContent>
</Alert>

[Ethereum'un](/) yaklaşan Glamsterdam yükseltmesi, yeni nesil ölçeklendirmenin yolunu açmak için tasarlanmıştır. Glamsterdam, "Amsterdam" (önceki bir Devconnect konumunun adını taşıyan yürütme katmanı yükseltmesi) ve "Gloas" (bir yıldızın adını taşıyan mutabakat katmanı yükseltmesi) kelimelerinin birleşiminden adını almıştır.

Glamsterdam, 6 Ekim 2026'dan beri Sepolia test ağında yayında. [Ethereum Vakfı duyurusu](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#glamsterdam-activation), Hoodi etkinleştirmesinin **15 Aralık 2026 saat 19:12:24 UTC**'de (143.616. Dönem) gerçekleşeceğini doğruluyor. Hoodi'nin blok gaz limitinin aynı Dönemde Sepolia ile eşleşerek 200 milyona çıkması planlanıyor. Çekirdek geliştiriciler, Hoodi yükseltmesinin sorunsuz geçmesi halinde **Ana Ağ etkinleştirmesini geçici olarak 26 Ocak 2027 olarak belirledi**. İlerlemeyi takip etmek için [Forkcast'teki Glamsterdam zaman çizelgesini](https://forkcast.org/upgrade/glamsterdam) izleyin.

[Fusaka](/roadmap/fusaka/) yükseltmesinde kaydedilen ilerlemenin ardından Glamsterdam, ağın işlemleri nasıl işlediğini ve büyüyen veritabanını nasıl yönettiğini yeniden düzenleyerek Katman 1'i (L1) ölçeklendirmeye odaklanır ve Ethereum'un blokları nasıl oluşturduğunu ve doğruladığını temelden günceller.

Fusaka temel iyileştirmelere odaklanırken, Glamsterdam farklı ağ katılımcıları arasındaki görev ayrımını protokole dahil ederek ve [durumu](/glossary/#state) yüksek işlem kapasiteli paralelleştirmeye hazırlamak için verileri işlemenin daha verimli yollarını sunarak "Katman 1'i Ölçeklendirme" ve "Blobları Ölçeklendirme" hedeflerini ileriye taşır.

Bu iyileştirmeler, evde [düğüm](/glossary/#node) çalıştıran kişiler için donanım gereksinimlerini yönetilebilir tutarken, Ethereum'un daha fazla aktiviteyi idare ederken hızlı, uygun fiyatlı ve merkeziyetsiz kalmasını sağlar.

<VideoWatch slug="ethereum-evolution-glamsterdam" />

## Glamsterdam'daki İyileştirmeler {#improvements-in-glamsterdam}

<Alert variant="info">
<AlertContent>
<AlertDescription>
Bu sayfa, planlanan [maksimum sözleşme boyutu artışı (EIP-7954)](https://eips.ethereum.org/EIPS/eip-7954) dahil olmak üzere seçili Glamsterdam değişikliklerini kapsar. Planlanan değişikliklerin ve destekleyici tekliflerin tam listesi için [Glamsterdam meta EIP'sine](https://eips.ethereum.org/EIPS/eip-7773) ve [Forkcast'in EIP izleyicisine](https://forkcast.org/upgrade/glamsterdam) bakın.
</AlertDescription>
</AlertContent>
</Alert>

Glamsterdam yükseltmesi üç ana hedefe odaklanır:

- İşlemleri hızlandırma (paralelleştirme): Ağın veri bağımlılıklarını kaydetme şeklini yeniden düzenleyerek, yavaş ve tek tek bir sıra yerine aynı anda birçok işlemi güvenli bir şekilde işleyebilmesini sağlamak.
- Kapasiteyi genişletme: Blok oluşturma ve doğrulamanın ağır yükünü bölerek, ağa yavaşlamadan daha büyük miktarda veriyi yayması için daha fazla zaman tanımak.
- Veritabanı şişkinliğini önleme (sürdürülebilirlik): Ağ ücretlerini, yeni verileri depolamanın uzun vadeli donanım maliyetini doğru bir şekilde yansıtacak şekilde ayarlamak, donanım performansının düşmesini önlerken gelecekteki gaz limiti artışlarının önünü açmak.

Kısacası Glamsterdam, ağ kapasitesini artırırken sürdürülebilir kalmasını ve performansın yüksek kalmasını sağlamak için yapısal değişiklikler getirecektir.

## Katman 1'i (L1) ölçeklendirme ve paralel işleme {#scale-l1}

Anlamlı bir Katman 1 (L1) ölçeklendirmesi, protokol dışı güven varsayımlarından ve seri yürütme kısıtlamalarından uzaklaşmayı gerektirir. Glamsterdam, belirli blok oluşturma görevlerinin ayrımını protokole dahil ederek ve ağın paralel işlemeye hazırlanmasını sağlayan yeni veri yapıları sunarak bu sorunu çözer.

### Öne Çıkan: Protokole Dahil Edilmiş Teklifçi-Oluşturucu Ayrımı (ePBS) {#epbs}

<EipTag upgrade="glamsterdam" id={7732} />

- Protokol dışı güven varsayımlarını ve üçüncü taraf aktarıcılara (relay) olan bağımlılığı ortadan kaldırır
- Genişletilmiş yayılma pencereleri aracılığıyla çok daha büyük yürütme yüklerine izin vererek Katman 1 (L1) ölçeklendirmesini destekler
- Güven gerektirmeyen oluşturucu ödemelerini doğrudan protokole dahil eder 
- Güven gerektirmeyen izlemeyi sağlamak için staking havuzları için mimari güncellemeler gerektirir, ancak genel staking kullanıcı deneyimi, iyileştirilmiş bir oluşturucu seçim süreci ile geliştirilir

Şu anda blok teklif etme ve oluşturma süreci, blok teklifçileri ile blok oluşturucular arasında bir devir teslim içerir. Teklif ediciler ve oluşturucular arasındaki ilişki, çekirdek Ethereum protokolünün bir parçası değildir, bu nedenle güvenilir üçüncü taraf ara yazılımlara, yazılımlara (aktarıcılar) ve varlıklar arasındaki protokol dışı güvene dayanır.

Teklif ediciler ve oluşturucular arasındaki protokol dışı ilişki, blok doğrulama sırasında [doğrulayıcıları](/glossary/#validator) dar bir 2 saniyelik pencerede işlem yayınlama ve yürütme işlemlerini aceleye getirmeye zorlayan bir "sıcak yol" (hot path) da yaratır ve bu da ağın ne kadar veriyi işleyebileceğini sınırlar.

**Protokole Dahil Edilmiş Teklifçi-Oluşturucu Ayrımı (ePBS veya EIP-7732)**, teklif edicinin (mutabakat bloğunu seçen) işini oluşturucunun (yürütme yükünü bir araya getiren) işinden resmi olarak ayırır ve bu devir teslimi doğrudan protokole dahil eder. 

Bir blok yükünün ödeme karşılığında güven gerektirmeyen değişimini doğrudan protokole inşa etmek, üçüncü taraf ara yazılımlara (MEV-Boost gibi) olan ihtiyacı ortadan kaldırır. Ancak, oluşturucular ve teklif ediciler, henüz çekirdek protokolün bir parçası olmayan karmaşık özellikler için protokol dışı aktarıcıları veya ara yazılımları kullanmayı seçebilirler. 

"Sıcak yol" darboğazını ele almak için ePBS ayrıca Yük Zamanındalık Komitesi'ni (PTC) ve çift son tarih mantığını sunarak, doğrulayıcıların işlem kapasitesini en üst düzeye çıkarmak için mutabakat bloğunu ve yürütme yükünün zamanındalığını ayrı ayrı onaylamasına olanak tanır.

<VideoWatch slug="proposer-builder-separation" />

Teklif edici ve oluşturucu rollerini protokol düzeyinde ayırmak, yayılma penceresini (veya verileri ağa yaymak için mevcut olan süreyi) 2 saniyeden yaklaşık 9 saniyeye çıkarır.

Protokol dışı ara yazılımları ve aktarıcıları protokol içi mekaniklerle değiştirerek ePBS, güven bağımlılıklarını azaltır ve Ethereum'un ağı zorlamadan çok daha büyük miktarda veriyi ([katman 2'ler](/glossary/#layer-2) için daha fazla blob gibi) güvenli bir şekilde işlemesine olanak tanır.

**Kaynaklar**: [EIP-7732 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-7732)

### Öne Çıkan: Blok Düzeyinde Erişim Listeleri (BAL'ler) {#bals}

<EipTag upgrade="glamsterdam" id={7928} />

- Tüm işlem bağımlılıklarının önceden bir haritasını sunarak sıralı işleme darboğazlarını ortadan kaldırır ve doğrulayıcıların işlemleri tek tek yerine paralel olarak işlemesine zemin hazırlar
- Düğümlerin her işlemi yeniden oynatmaya gerek kalmadan (yürütmesiz eşzamanlama) nihai sonuçları okuyarak kayıtlarını güncellemesine olanak tanır, bu da bir düğümü ağ ile eşzamanlamayı çok daha hızlı hale getirir
- Tahmin yürütmeyi ortadan kaldırarak, doğrulayıcıların gerekli tüm verileri adım adım keşfetmek yerine tek seferde önceden yüklemesine olanak tanır, bu da doğrulamayı çok daha hızlı hale getirir

Günümüzün Ethereum'u tek şeritli bir yol gibidir; ağ, bir işlem çalıştırılana kadar bir işlemin hangi verilere ihtiyaç duyacağını veya neleri değiştireceğini (bir işlemin hangi hesaplara dokunacağı gibi) bilmediğinden, doğrulayıcılar işlemleri katı, sıralı bir çizgide tek tek işlemelidir. Bu bağımlılıkları bilmeden işlemleri aynı anda işlemeye çalışırlarsa, iki işlem yanlışlıkla aynı veriyi aynı anda değiştirmeye çalışabilir ve bu da hatalara neden olabilir.

**Blok Düzeyinde Erişim Listeleri (BAL'ler veya EIP-7928)**, iş başlamadan önce veritabanının hangi bölümlerine erişileceğini detaylandırarak ağ için bir harita işlevi görür. Yürütme katmanı, işlemlerin dokunacağı her hesap değişikliğini ve bu değişikliklerin nihai sonuçlarını (tüm durum erişimleri ve yürütme sonrası değerler) içeren tam Blok Erişim Listesini depolar. Blokları hafif tutmak için blok başlığı, bu listenin benzersiz bir dijital parmak izine (hash kaydı) sahip yeni bir alan içerir.

Hangi işlemlerin çakışmadığına dair anında görünürlük sağladıkları için BAL'ler, düğümlerin paralel disk okumaları gerçekleştirmesine ve birçok işlem için bilgileri aynı anda getirmesine olanak tanır. Ağ, birbiriyle ilişkisiz işlemleri güvenli bir şekilde gruplayabilir ve bunları paralel olarak işleyebilir.

BAL, işlemlerin nihai sonuçlarını (yürütme sonrası değerler) içerdiğinden, ağın düğümlerinin ağın mevcut durumuyla eşzamanlanması gerektiğinde, kayıtlarını güncellemek için bu nihai sonuçları kopyalayabilirler. Doğrulayıcıların ne olduğunu bilmek için artık tüm karmaşık işlemleri sıfırdan yeniden oynatması gerekmez, bu da yeni düğümlerin ağa katılmasını daha hızlı ve daha kolay hale getirir.

BAL'ler tarafından sağlanan paralel disk okumaları, Ethereum'un aynı anda birçok işlemi işleyebileceği ve ağın hızını önemli ölçüde artırabileceği bir geleceğe doğru önemli bir adım olacaktır.

#### eth/71 Blok Erişim Listesi Değişimi {#bale}

<EipTag upgrade="glamsterdam" id={8159} />

Blok Erişim Listesi Değişimi (eth/71 veya EIP-8159), blok düzeyinde erişim listelerinin doğrudan ağ oluşturma tamamlayıcısıdır. BAL'ler paralel yürütmenin kilidini açarken, eth/71 eşler arası protokolü yükselterek düğümlerin bu listeleri ağ üzerinden fiilen paylaşmasına olanak tanır. Artık tüm yürütme katmanı istemcileri için gerekli olan blok erişim listesi değişimi, daha hızlı eşzamanlama sağlayacak ve düğümlerin yürütmesiz durum güncellemeleri gerçekleştirmesine olanak tanıyacaktır.

**Kaynaklar**:

- [EIP-7928 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-7928)
- [EIP-8159 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-8159)

## Ağ sürdürülebilirliği {#network-sustainability}

Ethereum ağı daha hızlı büyüdükçe, onu kullanma maliyetinin Ethereum'u çalıştıran donanımdaki aşınma ve yıpranma ile eşleştiğinden emin olmak önemlidir. Ağın güvenli bir şekilde ölçeklenmesi ve daha fazla işlem yapabilmesi için genel kapasite sınırlarını artırması gerekir.

### Durum oluşturma gaz maliyeti artışı {#state-creation-gas-cost-increase}

<EipTag upgrade="glamsterdam" id={8037} />

- Yeni hesaplar veya akıllı sözleşmeler oluşturma ücretlerinin, Ethereum'un veritabanına yükledikleri uzun vadeli yükü doğru bir şekilde yansıtmasını sağlar
- 150 milyonluk bir blok gaz limitinde ve beklenen kullanımda yılda 120 GiB durum büyümesini hedefleyen bir model kullanarak sabit bir **durum baytı başına maliyet (CPSB)** belirler
- Tek bir işlem gaz limiti içinde durum oluşturmayı yürütmeden ayrı olarak ölçer

Yeni hesaplar, token'lar ve [akıllı sözleşmeler](/glossary/#smart-contract) eklemek, ağı çalıştıran her bilgisayarın süresiz olarak depolaması gereken kalıcı veriler ("durum" olarak bilinir) oluşturur. Bu verileri eklemek veya okumak için mevcut ücretler tutarsızdır ve ağın donanımına yükledikleri gerçek, uzun vadeli depolama yükünü tam olarak yansıtmaz.

Ethereum'da durum oluşturan bazı eylemler, örneğin yeni hesaplar oluşturmak veya büyük akıllı sözleşmeler dağıtmak, ağın düğümlerinde kapladıkları kalıcı depolama alanına kıyasla nispeten düşük maliyetli olmuştur; örneğin, sözleşme dağıtımı bayt başına depolama yuvaları oluşturmaktan önemli ölçüde daha ucuzdur.

Ethereum blok gaz limitini artırdıkça, düşük fiyatlandırılmış durum oluşturma, veritabanının düğüm operatörlerinin ayak uyduramayacağı kadar hızlı büyümesine neden olabilir.

**Durum oluşturma gaz maliyeti artışı (EIP-8037)**, kalıcı veri oluşturma maliyetinin bir işlemin ne kadar veri eklediğini daha yakından yansıtmasını sağlar. Modellenen büyüme hedefi bir depolama sınırı veya her gaz limiti için bir tahmin değildir. Hoodi için açıklanan 200 milyonluk limit bir test ağı ayarıdır, bir Ana Ağ minimumu değildir. Çekirdek geliştiriciler, yeniden fiyatlandırmanın mevcut sözleşmeleri nasıl etkilediğini inceledikten sonra protokol kurallarını değiştirmeden devam etmeye karar verdiler.

Bir işlemin hala tek bir gaz limiti vardır. EIP-8037, yürütme ve yeni durumu ayrı ayrı hesaba katar: durum oluşturma, ilk olarak işlemin gazının ayrılmış bir kısmından çekilirken, yürütmenin kendi sınırı vardır. Maksimum sözleşme boyutundaki artış gaz rezervinden değil, [EIP-7954](https://eips.ethereum.org/EIPS/eip-7954)'ten kaynaklanmaktadır.

Veri depolamayı daha doğru ve öngörülebilir bir şekilde fiyatlandırmak, Ethereum'un veritabanını şişirmeden hızını ve kapasitesini güvenli bir şekilde artırmasına yardımcı olacaktır. Bu sürdürülebilirlik, düğüm operatörlerinin yıllar boyunca (nispeten) uygun fiyatlı donanımlar kullanmaya devam etmesine olanak tanıyacak ve ağın merkeziyetsizliğini korumak için evde staking'i erişilebilir tutacaktır.

**Kaynaklar**: [EIP-8037 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-8037)

### Durum erişimi gaz maliyeti güncellemesi {#state-access-gas-cost-update}

<EipTag upgrade="glamsterdam" id={8038} />

- Uygulamaların Ethereum'da kalıcı olarak depolanan bilgileri okuduğu veya güncellediği durumlar (durum erişimi işlem kodları) için gaz maliyetlerini, bu komutların gerektirdiği hesaplama işiyle doğru bir şekilde eşleşecek şekilde artırır
- Yapay olarak ucuz veri okuma işlemlerinden yararlanan hizmet reddi (denial-of-service) saldırılarını önleyerek ağ dayanıklılığını güçlendirir

Ethereum'un durumu büyüdükçe, eski verileri arama ve okuma eylemi ("durum erişimi") düğümlerin işlemesi için daha ağır ve daha yavaş hale geldi. Bilgi aramak (hesaplama gücü açısından) artık biraz daha pahalı olmasına rağmen, bu eylemlerin ücretleri aynı kalmıştır.

Sonuç olarak, bazı belirli komutlar şu anda bir düğümü yapmaya zorladıkları işe kıyasla düşük fiyatlandırılmıştır. Örneğin `EXTCODESIZE` ve `EXTCODECOPY` düşük fiyatlandırılmıştır, çünkü iki ayrı veritabanı okuması gerektirirler; biri hesap nesnesi için, ikincisi ise gerçek kod boyutu veya baytkod için.

**Durum erişimi gaz maliyeti güncellemesi (veya EIP-8038)**, hesap ve sözleşme verilerini aramak gibi durum erişimi işlem kodları için gaz sabitlerini modern donanım performansı ve durum boyutuyla uyumlu olacak şekilde artırır.

Durum erişiminin maliyetini uyumlu hale getirmek, Ethereum'u daha dayanıklı hale getirmeye de yardımcı olur. Bu ağır veri okuma eylemleri yapay olarak ucuz olduğundan, kötü niyetli bir saldırgan ağın ücret sınırına ulaşmadan önce tek bir blokta binlerce karmaşık veri isteğiyle ağı spam'leyebilir ve potansiyel olarak ağın durmasına veya çökmesine (bir hizmet reddi saldırısı) neden olabilir. Kötü niyet olmasa bile, ağ verilerini okumak çok ucuzsa geliştiriciler ekonomik olarak verimli uygulamalar oluşturmaya teşvik edilmezler.

Durum erişimi eylemlerini daha doğru fiyatlandırarak Ethereum, kazara veya kasıtlı yavaşlamalara karşı daha dayanıklı olabilirken, ağ maliyetlerini donanım yüküyle uyumlu hale getirmek gelecekteki gaz limiti artışları için daha sürdürülebilir bir temel oluşturur.

**Kaynaklar**: [EIP-8038 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-8038)

## Ağ dayanıklılığı {#network-resilience}

Doğrulayıcı görevlerinde ve çıkış süreçlerinde yapılan iyileştirmeler, kitlesel ceza kesintisi (slashing) olayları sırasında ağ kararlılığını sağlar ve staker'ların stake'lerini ne kadar hızlı taşıyabileceklerini hızlandırır. Bu iyileştirmeler ağı daha istikrarlı hale getirir ve büyük veya küçük tüm katılımcılara adil davranılmasını sağlar.

### Ceza kesintisine uğramış doğrulayıcıları teklif vermekten hariç tutma {#exclude-slashed-validators}

<EipTag upgrade="glamsterdam" id={8045} />

- Cezalandırılmış (ceza kesintisine uğramış) doğrulayıcıların gelecekteki blokları teklif etmek üzere seçilmesini durdurarak, garantili kaçırılmış slotları ortadan kaldırır
- Ethereum'un sorunsuz ve güvenilir bir şekilde çalışmasını sağlayarak, kitlesel bir ceza kesintisi olayı durumunda ciddi duraklamaları önler

Şu anda, bir doğrulayıcı ceza kesintisine uğrasa bile (kuralları çiğnediği veya beklendiği gibi çalışmadığı için cezalandırılsa bile), sistem gelecekteki teklif edici öngörülerini oluşturduğunda onları yakın gelecekte bir bloğa liderlik etmeleri için seçebilir.

Ceza kesintisine uğramış teklif edicilerden gelen bloklar otomatik olarak geçersiz sayılarak reddedildiğinden, bu durum ağın slotları kaçırmasına neden olur ve kitlesel ceza kesintisi olayları sırasında ağın kurtarılmasını geciktirir.

**Ceza kesintisine uğramış doğrulayıcıları teklif vermekten hariç tutma (veya EIP-8045)**, ceza kesintisine uğramış doğrulayıcıların gelecekteki görevler için seçilmesini basitçe filtreler. Bu, yalnızca sağlıklı doğrulayıcıların blok teklif etmek üzere seçilmesini sağlayarak zincir dayanıklılığını artırır ve ağ kesintileri sırasında hizmet kalitesini korur.

**Kaynaklar**: [EIP-8045 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-8045)

### Çıkış ve konsolidasyon dalgalanmasını artırma {#increase-exit-and-consolidation-churn}

<EipTag upgrade="glamsterdam" id={8061} />

- Çıkış kapasitesinin sabit bir oranda sınırlandırılması yerine stake edilen toplam ETH miktarıyla ölçeklenmesine izin vererek staking çekim sürelerini önemli ölçüde azaltır
- Doğrulayıcı konsolidasyonlarına kendi özel kuyruk kapasitelerini vererek daha büyük, daha verimli doğrulayıcılara geçişi hızlandırır
- Dikkatlice analiz edilmiş güvenlik parametreleri aracılığıyla ağ güvenliğini korur

Ethereum'un dalgalanma limiti, ağın güvenliğinin asla istikrarsızlaşmamasını sağlamak için doğrulayıcıların stake ettikleri ETH'leri ile girebilecekleri, çıkabilecekleri veya birleşebilecekleri (konsolide edebilecekleri) oran üzerindeki bir güvenlik sınırıdır. Bugün, çıkışlar ve etkinleştirmeler tek bir üst sınırı paylaşır, bu nedenle yüksek talep dönemlerinde staker'lar ETH'lerini çekmek için uzun bekleyişlerle karşılaşabilirler. Doğrulayıcıların 2.048 ETH'ye kadar daha büyük olanlarla birleştiği konsolidasyonlar ([Pectra yükseltmesi](/roadmap/pectra) ile etkinleştirilmiştir) da bu sınırlı kapasite için rekabet eder, bu da tam doğrulayıcı setini konsolide etmenin mevcut hızda yıllar alacağı anlamına gelir.

**Çıkış ve konsolidasyon dalgalanmasını artırma (veya EIP-8061)** bu sınırları ayrı şeritler halinde yeniden düzenler:

- Doğrulayıcı etkinleştirmeleri mevcut üst sınırlarını değişmeden korur
- Çıkışlar artık sınırlandırılmaz ve bunun yerine stake edilen toplam ETH miktarıyla ölçeklenir
- Konsolidasyonlar, birleşik etkinleştirme-çıkış sınırının kabaca yarısı büyüklüğünde kendi özel kapasitelerini elde eder

Mevcut staking seviyelerinde bu, çıkış kapasitesini kabaca 4 kat ve konsolidasyon kapasitesini kabaca 2 kat artırır; bu da staker'ların yüksek talep dönemlerinde ETH'lerini çok daha hızlı çekebilecekleri ve ağın daha küçük, daha verimli bir doğrulayıcı setine daha hızlı geçiş yapacağı anlamına gelir.

Stake ağa daha hızlı girip çıkabildiğinden, bu değişiklik bir düğümün ağa güvenli bir şekilde yeniden katılmak için yakın tarihli güvenilir bir kontrol noktasına ihtiyaç duymadan önce çevrimdışı kalabileceği süreyi kabaca yarıya indirir (zayıf öznellik süresi, yaklaşık 15,7 günden yaklaşık 7 güne). Bu ödünleşim, ağ güvenliğinin korunduğundan emin olmak için dikkatlice analiz edilmiştir.

**Kaynaklar**: [EIP-8061 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-8061)

## Kullanıcı ve geliştirici deneyimini iyileştirme {#improve-user-developer-experience}

Ethereum'un Glamsterdam yükseltmesi, kullanıcı deneyimini iyileştirmeyi, veri keşfedilebilirliğini artırmayı ve eşzamanlama hatalarını önlemek için artan mesaj boyutlarını idare etmeyi amaçlamaktadır. Bu, ağ ölçeklenirken teknik aksaklıkları önlerken zincir içi (onchain) neler olup bittiğini izlemeyi kolaylaştırır.

### Kaynak tabanlı içsel işlem gazı {#reduce-intrinsic-transaction-gas-costs}

<EipTag upgrade="glamsterdam" id={2780} />

- Her işlemin sabit taban maliyetini, işlemin fiilen neden olduğu iş için ayrı ücretlere böler
- Mevcut hesaplar arasındaki standart bir ETH transferini 21.000 gazda tutar
- Yeni bir hesap oluşturan bir transferin bu hesap için ödeme yapmasını sağlayarak maliyetini yaklaşık 204.600 gaza çıkarır

Bugün her Ethereum işlemi, ister basit bir ödeme olsun ister her düğümün sonsuza kadar saklaması gereken yeni bir hesap oluştursun, 21.000 gazlık aynı sabit taban maliyeti öder. **Kaynak tabanlı içsel işlem gazı (veya EIP-2780)** bu sabit maliyeti parçalarına ayırır: gönderenin imzasını doğrulamak ve hesabını güncellemek, alıcıya dokunmak ve alıcının yeni bakiyesini yazmak. Mevcut bir hesaba yapılan bir ETH transferi için bunlar hala toplam 21.000 gaz eder, bu nedenle günlük ödemeler eskisiyle aynı maliyettedir.

Fark, yeni bir hesap oluşturan transferlerdedir. Hiçbir şey tutmamış bir adrese ETH göndermek, Ethereum'un durumuna kalıcı yeni bir kayıt ekler. EIP-2780 kapsamında, bu transfer aynı zamanda EIP-8037 tarafından belirlenen ve şu anda 183.600 gaz olan [durum oluşturma ücretini](#state-creation-gas-cost-increase) de öder; bu da standart bir transferin kabaca on katı olan toplam yaklaşık 204.600 gaza eşdeğerdir. Ücret, EIP-8037'nin durum baytı başına maliyetini takip eder, bu nedenle bu fiyat güncellenirse değişebilir.

**Bunun cüzdanlar ve uygulamalar için anlamı**: yeni hesap ücreti, işlemin geçerli olup olmadığına karar veren kontrolde değil, işlem kabul edildikten sonra uygulanır. Çok az gazla gönderilen yeni bir adrese yapılan transfer yine de bir bloğa dahil edilir, ancak hiçbir ETH hareket etmez ve gönderen ücreti kaybeder. 21.000 gibi sabit bir gaz limiti kullanan veya kazılmış bir transferin her zaman başarılı olduğunu varsayan cüzdanlar, borsalar ve uygulamalar, bunun yerine her transfer için gaz tahmini yapmalıdır.

**Kaynaklar**: [EIP-2780 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-2780)

### Deterministik Fabrika Ön Dağıtımı {#deterministic-factory-predeploy}

<EipTag upgrade="glamsterdam" id={7997} />

- Geliştiricilere uygulamaları ve akıllı sözleşme cüzdanlarını birden fazla zincirde tam olarak aynı adrese dağıtmak için yerel bir yol sunar
- Kullanıcıların birden fazla katman 2 (L2) ağında aynı akıllı cüzdan adresine sahip olmalarını sağlayarak bilişsel yükü azaltır, kafa karışıklığını azaltır ve fonların kazara kaybedilmesi riskini azaltır
- Geliştiricilerin şu anda bu eşitliği sağlamak için kullandıkları geçici çözümlerin yerini alarak çok zincirli cüzdanlar ve uygulamalar oluşturmayı daha kolay ve daha güvenli hale getirir

Bugün bir kullanıcının birden fazla Ethereum Sanal Makinesi (EVM) uyumlu zincirde hesapları olan bir akıllı sözleşme cüzdanı varsa, genellikle farklı ağlarda tamamen farklı bir adrese sahip olurlar. Bu sadece kafa karıştırıcı olmakla kalmaz, aynı zamanda fonların kazara kaybedilmesine de yol açabilir.

**Deterministik Fabrika Ön Dağıtımı (veya EIP-7997)**, geliştiricilere merkeziyetsiz uygulamalarını ve akıllı sözleşme cüzdanlarını Ethereum Ana Ağı, katman 2 (L2) ağları ve daha fazlası dahil olmak üzere birden fazla EVM zincirinde tam olarak aynı adrese dağıtmaları için yerel, yerleşik bir yol sunar. Kabul edilirse, kullanıcının katılan her zincirde tam olarak aynı adrese sahip olmasına olanak tanıyacak, bilişsel yükü ve kullanıcı hatası potansiyelini önemli ölçüde azaltacaktır.

Deterministik Fabrika Ön Dağıtımı, katılan her EVM uyumlu zincirde aynı konuma (özellikle 0x12 adresine) kalıcı olarak minimal, özel bir fabrika programı yerleştirerek çalışır. Amacı, herhangi bir EVM uyumlu ağ tarafından benimsenebilecek evrensel, standart bir fabrika sözleşmesi sağlamaktır; bir EVM zinciri katıldığı ve bu standardı benimsediği sürece, geliştiriciler bunu akıllı sözleşmelerini o ağdaki tam olarak aynı adrese dağıtmak için kullanabileceklerdir.

Bu standardizasyon, geliştiriciler ve daha geniş ekosistem için zincirler arası uygulamalar oluşturmayı ve yönetmeyi basitleştirir. Geliştiricilerin artık yazılımlarını farklı ağlarda birbirine bağlamak için özel, zincire özgü kodlar oluşturması gerekmez, bunun yerine uygulamaları için her yerde tam olarak aynı adresi oluşturmak üzere bu evrensel fabrikayı kullanırlar. Buna ek olarak, blok gezginleri, izleme hizmetleri ve cüzdanlar bu uygulamaları ve hesapları çeşitli zincirlerde daha kolay tanımlayabilir ve bağlayabilir, böylece tüm Ethereum tabanlı katılımcılar için daha birleşik ve sorunsuz bir çok zincirli ortam yaratır.

**Kaynaklar**: [EIP-7997 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-7997)

### ETH transferleri ve yakımları bir günlük yayar {#eth-transfers-and-burns-emit-a-log}

<EipTag upgrade="glamsterdam" id={7708} />

- ETH her transfer edildiğinde veya yakıldığında otomatik olarak kalıcı bir kayıt (günlük) oluşturur
- Uygulamaların, borsaların ve köprülerin geçici izleme araçları olmadan kullanıcı para yatırma işlemlerini güvenilir bir şekilde tespit etmesine olanak tanıyan tarihi bir kör noktayı düzeltir

Token'ların (ERC-20'ler) aksine, akıllı sözleşmeler arasındaki düzenli ETH transferleri net bir makbuz (standart günlük) yaymaz, bu da borsaların ve uygulamaların bunları izlemesini zorlaştırır.

ETH transferleri ve yakımları bir günlük yayar (veya EIP-7708), sıfırdan farklı bir miktarda ETH her taşındığında veya yakıldığında ağın standart bir günlük olayı yaymasını zorunlu kılar.

Bu, cüzdanların, borsaların ve köprü operatörlerinin özel araçlar olmadan para yatırma işlemlerini ve hareketleri doğru bir şekilde izlemesini çok daha kolay ve daha güvenilir hale getirecektir.

**Kaynaklar**: [EIP-7708 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-7708)

### eth/70 kısmi blok makbuz listeleri {#eth-70-partial-block-receipt-lists}

<EipTag upgrade="glamsterdam" id={7975} />

Ethereum'un yapabileceği iş miktarını artırdıkça, bu eylemlerin makbuz listeleri (bu işlemlerin veri kayıtları) o kadar büyüyor ki, verileri birbirleriyle eşzamanlamaya çalışırken ağın düğümlerinin potansiyel olarak başarısız olmasına neden olabilirler.

Artık tüm yürütme katmanı istemcileri için bir gereklilik olan eth/70 kısmi blok makbuz listeleri (veya EIP-7975), düğümlerin birbirleriyle konuşması için (eth/70) bu büyük listelerin daha küçük, daha yönetilebilir parçalara bölünmesine olanak tanıyan yeni bir yol sunar. eth/70, ağın iletişim protokolü için düğümlerin blok makbuz listelerini parçalamasına ve verileri daha küçük, daha yönetilebilir parçalar halinde güvenli bir şekilde talep etmesine olanak tanıyan bir sayfalama sistemi sunar.

Bu değişiklik, yoğun aktivite dönemlerinde ağ eşzamanlama hatalarını önleyecektir. Nihayetinde, zinciri eşzamanlayan fiziksel donanımı bunaltmadan Ethereum'un blok kapasitesini artırmasının ve gelecekte blok başına daha fazla işlem yapmasının yolunu açar.

**Kaynaklar**: [EIP-7975 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-7975)

## Daha fazla okuma {#further-reading}

- [Ethereum yol haritası](/roadmap/)
- [Forkcast: Glamsterdam](https://forkcast.org/upgrade/glamsterdam)
- [Glamsterdam Meta EIP](https://eips.ethereum.org/EIPS/eip-7773)
- [2026 için Protokol Öncelikleri Güncellemesi blog duyurusu](https://blog.ethereum.org/2026/02/18/protocol-priorities-update-2026)
- [The Daily Gwei Refuel podcast'i - Kuantum sonrası Ethereum, Glamsterdam geliyor](https://www.youtube.com/watch?v=qx9sd50uQjQ)

## SSS {#faq}

### Glamsterdam sert çatallanmasından sonra ETH nasıl dönüştürülebilir? {#how-can-eth-be-converted-after-the-hardfork}

- **ETH'niz İçin Hiçbir İşlem Gerekmez**: Glamsterdam yükseltmesinin ardından ETH'nizi dönüştürmenize veya yükseltmenize gerek yoktur. Hesap bakiyeleriniz aynı kalacak ve şu anda elinizde bulunan ETH, sert çatallanmadan sonra mevcut haliyle erişilebilir kalacaktır.
- **Dolandırıcılıklara dikkat edin!** <Emoji text="⚠️" /> **size ETH'nizi "yükseltmenizi" söyleyen herkes sizi dolandırmaya çalışıyordur.** Bu yükseltmeyle ilgili yapmanız gereken hiçbir şey yoktur. Varlıklarınız tamamen etkilenmeden kalacaktır. Unutmayın, bilgili kalmak dolandırıcılıklara karşı en iyi savunmadır.

[Dolandırıcılıkları tanıma ve bunlardan kaçınma hakkında daha fazla bilgi](/security/scams/)

### Glamsterdam yükseltmesi tüm Ethereum düğümlerini ve doğrulayıcılarını etkiler mi? {#does-the-glamsterdam-upgrade-affect-all-ethereum-nodes-and-validators}

Evet, Glamsterdam yükseltmesi hem [yürütme istemcilerinde hem de mutabakat istemcilerinde](/developers/docs/nodes-and-clients/) güncellemeler gerektirir. Bu yükseltme Protokole Dahil Edilmiş Teklifçi-Oluşturucu Ayrımını (ePBS) sunduğundan, düğüm operatörlerinin istemcilerinin blokların ağ tarafından oluşturulma, doğrulanma ve onaylanma şeklindeki yeni yolları idare edecek şekilde güncellendiğinden emin olmaları gerekecektir.

Tüm ana Ethereum istemcileri, yüksek öncelikli olarak işaretlenmiş sert çatallanmayı destekleyen sürümler yayınlayacaktır. Bu sürümlerin ne zaman kullanıma sunulacağını istemci GitHub depolarından, [Discord kanallarından](https://ethstaker.org/support), [EthStaker Discord](https://dsc.gg/ethstaker)'undan veya protokol güncellemeleri için Ethereum bloguna abone olarak takip edebilirsiniz.

Yükseltme sonrası Ethereum ağı ile eşzamanlamayı sürdürmek için düğüm operatörleri desteklenen bir istemci sürümünü çalıştırdıklarından emin olmalıdır. İstemci sürümleri hakkındaki bilgilerin zamana duyarlı olduğunu ve kullanıcıların en güncel ayrıntılar için en son güncellemelere başvurmaları gerektiğini unutmayın.

### Bir staker olarak Glamsterdam yükseltmesi için ne yapmam gerekiyor? {#as-a-staker-what-do-i-need-to-do-for-the-glamsterdam-upgrade}

Hoodi'de stake ediyorsanız, etkinleştirmeden önce hem yürütme hem de mutabakat istemcilerinizi güncelleyin. [Hoodi uyumlu sürümleri ve operatör kılavuzunu](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#client-releases) kullanın. Bu test ağı duyurusu, Ana Ağ staker'larından herhangi bir eylem gerektirmez. Ayrı Ana Ağ duyurusu için [Ethereum Vakfı Blogundaki Protokol Duyurularını](https://blog.ethereum.org/category/protocol) takip edin.

Glamsterdam Ana Ağ'da etkinleştirilmeden önce kurulumunuzu doğrulamak için test ağlarında bir doğrulayıcı çalıştırabilirsiniz. Test ağı çatallanmaları da posta listesinde ve blogda duyurulur.

### Glamsterdam, Katman 1 (L1) ölçeklendirmesi için hangi iyileştirmeleri içerecek? {#what-improvements-will-glamsterdam-include-for-l1-scaling}

Öne çıkan özellik, ağ işlemlerini doğrulamanın ağır görevini mutabakata varma görevinden ayıran ePBS'dir (EIP-7732). Bu, veri yayılma penceresini 2 saniyeden kabaca 9 saniyeye çıkararak Ethereum'un çok daha yüksek işlem kapasitesini güvenli bir şekilde idare etme ve katman 2 ağları için daha fazla veri blob'unu barındırma yeteneğinin önünü açar.

### Glamsterdam, Ethereum'da (katman 1) ücretleri düşürecek mi? {#will-glamsterdam-lower-fees-on-ethereum-layer-1}

Doğrudan değil. [Kaynak tabanlı içsel işlem gazı (EIP-2780)](#reduce-intrinsic-transaction-gas-costs) kapsamında, mevcut hesaplar arasındaki standart bir ETH transferi hala 21.000 gaza mal olmaktadır. Yepyeni bir adrese ETH göndermek gibi yeni durum oluşturan eylemler daha pahalı hale gelir, çünkü artık ekledikleri kalıcı veri için ödeme yaparlar.

Daha uzun vadede Glamsterdam, Blok Düzeyinde Erişim Listeleri (BAL'ler) sunar. Bu, paralel işlemeyi mümkün kılar ve L1'i gelecekte daha yüksek genel gaz limitlerini güvenli bir şekilde idare etmeye hazırlar; bu da kapasite arttıkça işlem başına gaz maliyetlerini muhtemelen düşürecektir.

### Glamsterdam sonrasında mevcut akıllı sözleşmelerimde herhangi bir değişiklik olacak mı? {#will-my-smart-contracts-change}

Glamsterdam, bazı işlemler için gaz maliyetlerini değiştirir. Sabit gaz ödeneklerine, koda gömülü limitlere veya kalan gazla ilgili varsayımlara dayanan sözleşmeler ve araçlar değişiklik gerektirebilir. Etkinleştirmeden sonra Sepolia'da veya Hoodi'de kritik yolları ve gaz tahminini test edin. [Glamsterdam yeniden fiyatlandırma etki kılavuzu](https://blog.ethereum.org/2026/08/24/glamsterdam-repricing-testing#impact) nelerin kontrol edileceğini açıklar.

Yükseltme ayrıca sözleşme geliştiricileri için değişiklikler içerir:

- [EIP-7954](https://eips.ethereum.org/EIPS/eip-7954), dağıtılan maksimum sözleşme kodu boyutunu 24 KiB'den 64 KiB'ye çıkarır.
- Deterministik fabrika ön dağıtımı (veya EIP-7997), evrensel, yerleşik bir fabrika sözleşmesi sunar. Geliştiricilerin uygulamalarını ve akıllı sözleşme cüzdanlarını katılan tüm EVM zincirlerinde tam olarak aynı adrese dağıtmalarına olanak tanır.
- Uygulamanız ETH transferlerini bulmak için karmaşık izlemeye dayanıyorsa, ETH transferleri ve yakımları bir günlük yayar (veya EIP-7708), daha basit ve güvenilir muhasebe için günlükleri kullanmaya geçmenize olanak tanır.
- Durum oluşturma gaz maliyeti artışı (veya EIP-8037) ve durum erişimi gaz maliyeti güncellemesi (veya EIP-8038), yeni hesaplar veya kalıcı depolama oluşturmak, oluşturulan verilerin boyutuna bağlı olarak yeni bir standartlaştırılmış sabit ücrete sahip olacağından, belirli sözleşme dağıtım maliyetlerini değiştirecek yeni sürdürülebilirlik modelleri sunar.

### Glamsterdam düğüm depolama ve donanım gereksinimlerini nasıl etkileyecek? {#how-will-glamsterdam-affect-node-storage-and-hardware-requirements}

Planlanan Glamsterdam değişiklikleri durum büyümesini ele alır ve düğümlerin daha büyük blokları idare etmesini kolaylaştırır:

- [EIP-8037](#state-creation-gas-cost-increase), kalıcı veri ekleme maliyetini artırır. Fiyatlandırması, 150 milyonluk bir blok gaz limitinde ve beklenen kullanımda yılda 120 GiB durum büyümesi üzerinden modellenmiştir; gerçek büyüme gaz limitine ve ağ aktivitesine bağlıdır.
- eth/70 kısmi blok makbuz listeleri (veya EIP-7975), düğümlerin sayfalandırılmış blok makbuzları talep etmesine olanak tanır; bu da Ethereum ölçeklendikçe çökmeleri ve eşzamanlama sorunlarını önlemek için veri ağırlıklı blok makbuz listelerini daha küçük parçalara böler.
