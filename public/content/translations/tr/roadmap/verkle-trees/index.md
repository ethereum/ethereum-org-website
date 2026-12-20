---
title: "Verkle Ağaçları"
description: "Verkle Ağaçlarının üst düzey bir açıklaması ve Ethereum'un durum ağacı planlarının neden ikili bir ağaca geçtiği"
lang: tr
template: roadmap
summaryPoints:
  - Verkle Ağaçlarının ne olduğunu keşfedin
  - Verkle Ağaçlarının neden ikili bir ağaç lehine bir kenara bırakıldığını okuyun
---

Verkle Ağaçları ("Vektör taahhüdü" (Vector commitment) ve "Merkle Ağaçları"nın (Merkle Trees) birleşimi), [Ethereum](/) düğümlerini blokları doğrulama yeteneklerini kaybetmeden büyük miktarda durum verisi depolamayı bırakabilmeleri için yükseltmek amacıyla kullanılabilecek bir veri yapısıdır.

Verkle Ağaçları, [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) içinde Ethereum'un bir sonraki durum ağacı olarak teklif edilmişti, ancak bu teklif şu anda durgunlaştı ve ikili bir ağaç (binary tree) lehine bir kenara bırakıldı. Mevcut teklif, daha önceki bir ikili ağaç taslağı ([EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)) üzerine inşa edilen bölümlenmiş bir ikili ağaçtır ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)). İkili ağaç, durumsuz istemciler için küçük tanıklar sağlama şeklindeki aynı hedefi takip eder. Bu sayfa, Verkle Ağaçlarının nasıl çalıştığını ve araştırmanın neden ikili bir ağaca kaydığını açıklamaktadır.

## Durumsuzluk {#statelessness}

Verkle Ağaçları, durumsuz Ethereum istemcilerine giden yolda bir adım olarak tasarlandı. Durumsuz istemciler, gelen Blokları doğrulamak için tüm durum veritabanını depolamak zorunda olmayan istemcilerdir. Durumsuz istemciler, Blokları doğrulamak için Ethereum'un durumunun kendi yerel kopyalarını kullanmak yerine, Blokla birlikte gelen durum verilerine ait bir "tanık" kullanırlar. Bir tanık, belirli bir işlem kümesini yürütmek için gereken durum verilerinin tekil parçalarının bir koleksiyonu ve tanığın gerçekten tam verinin bir parçası olduğuna dair kriptografik bir kanıttır. Tanık, durum veritabanı _yerine_ kullanılır. Bunun çalışması için, tanıkların çok küçük olması gerekir, böylece Doğrulayıcıların onları 12 saniyelik bir slot içinde işlemesi için zamanında ağ üzerinden güvenli bir şekilde yayınlanabilirler. Mevcut durum veri yapısı uygun değildir çünkü tanıklar çok büyüktür. Verkle Ağaçları, küçük tanıklara olanak tanıyarak bu sorunu çözmek ve durumsuz istemcilerin önündeki ana engellerden birini kaldırmak için tasarlandı.

<ExpandableCard title="Neden durumsuz istemciler istiyoruz?" eventCategory="/roadmap/verkle-trees" eventName="clicked why do we want stateless clients?">

Ethereum istemcileri şu anda durum verilerini depolamak için [Merkle Patricia Ağacı](/developers/docs/data-structures-and-encoding/patricia-merkle-trie/) olarak bilinen bir veri yapısı kullanır. Bireysel Hesaplar hakkındaki bilgiler ağaçtaki yapraklarda saklanır ve 16'ya kadar alt düğümü olabilen her dal düğümü, yalnızca tek bir hash kalana kadar seviye seviye alt düğümlerinin hash'leriyle birlikte hash'lenir. Bu son hash "kök" olarak bilinir. Blokları doğrulamak için Ethereum istemcileri bir Bloktaki tüm işlemleri yürütür ve yerel durum ağaçlarını günceller. Yerel ağacın kökü, blok teklifçisi tarafından sağlananla aynıysa Blok geçerli kabul edilir, çünkü blok teklifçisi ve doğrulayan Düğüm tarafından yapılan hesaplamadaki herhangi bir farklılık kök hash'inin tamamen farklı olmasına neden olur. Bununla ilgili sorun, Blokzinciri doğrulamanın her tam düğümün Ethereum'un tüm durumunu ve Zincir yeniden düzenlemelerini (reorg) idare edebilmesi için son değişikliklerin bir kaydını tutmasını gerektirmesidir. Bu, istemcilerin büyük miktarda disk alanına erişmesini gerektirir ve bu da ucuz, düşük güçlü donanımlarda tam düğümleri çalıştırmanın önünde bir engeldir. Buna bir çözüm, durum ağacını, tam durum verileri yerine paylaşılabilecek verilere ait küçük bir "tanık" kullanılarak özetlenebilen daha verimli bir yapıya (Verkle ağacı veya ikili ağaç gibi) güncellemektir. Durum verilerini yeni bir ağaç yapısında yeniden biçimlendirmek, durumsuz istemcilere geçiş için bir basamaktır.

</ExpandableCard>

## Tanık nedir ve onlara neden ihtiyacımız var? {#what-is-a-witness}

Bir Bloku doğrulamak, Blokta yer alan işlemleri yeniden yürütmek, değişiklikleri Ethereum'un durum ağacına uygulamak ve yeni kök hash'ini hesaplamak anlamına gelir. Doğrulanmış bir Blok, hesaplanan durum kök hash'i Blokla birlikte sağlananla aynı olan Bloktur (çünkü bu, blok teklifçisinin gerçekten yaptığını söylediği hesaplamayı yaptığı anlamına gelir). Günümüzün Ethereum istemcilerinde durumu güncellemek, yerel olarak depolanması gereken büyük bir veri yapısı olan tüm durum ağacına erişim gerektirir. Bir tanık, yalnızca Bloktaki işlemleri yürütmek için gereken durum verilerinin parçalarını içerir. Bir Doğrulayıcı daha sonra yalnızca bu parçaları kullanarak blok teklifçisinin Blok işlemlerini yürüttüğünü ve durumu doğru bir şekilde güncellediğini doğrulayabilir. Ancak bu, tanığın Ethereum ağındaki eşler arasında, her Düğüm tarafından 12 saniyelik bir slot içinde güvenli bir şekilde alınıp işlenebilecek kadar hızlı aktarılması gerektiği anlamına gelir. Tanık çok büyükse, bazı Düğümlerin onu indirmesi ve Zincire ayak uydurması çok uzun sürebilir. Bu merkezileştirici bir güçtür çünkü yalnızca hızlı internet bağlantısı olan Düğümlerin Blokları doğrulamaya katılabileceği anlamına gelir. Verkle Ağaçlarının üretmek üzere tasarlandığı gibi yeterince küçük tanıklarla, durumsuz bir istemcinin tam durum veritabanını sabit diskinde tutmasına gerek kalmaz. Bir Bloku; Bloku, ona eşlik eden durum tanığını ve önceden doğrulanmış durum kökünü kullanarak doğrulayabilir. Ne yazık ki, günümüzün altılı (hexary) Merkle Patricia Ağacından üretilebilen tanıklar, durumsuz istemcileri desteklemek için çok büyüktür.

## Verkle Ağaçları neden daha küçük tanıklara olanak tanır? {#why-do-verkle-trees-enable-smaller-witnesses}

Günümüzün altılı Merkle Patricia Ağacının yapısı, tanık boyutlarını çok büyük hale getirir; 12 saniyelik bir slot içinde eşler arasında güvenli bir şekilde yayınlanamayacak kadar büyük. Bunun nedeni, tanığın yapraklarda tutulan verileri kök hash'ine bağlayan bir yol olmasıdır. Verileri doğrulamak için yalnızca her yaprağı köke bağlayan tüm ara hash'lere değil, aynı zamanda tüm "kardeş" düğümlere de sahip olmak gerekir. Kanıttaki her düğümün, ağaçta bir sonraki hash'i oluşturmak için birlikte hash'lendiği bir kardeşi vardır. Bu çok fazla veridir. Verkle Ağaçları, ağacın yaprakları ile kökü arasındaki mesafeyi kısaltarak ve kök hash'ini doğrulamak için kardeş düğümler sağlama ihtiyacını ortadan kaldırarak tanık boyutunu küçültmek için tasarlandı. Bunu, bir Merkle ağacındaki hash'leri, çok daha geniş düğümleri verimli hale getiren [vektör taahhütleri](https://blog.ethereum.org/2021/12/02/verkle-tree-structure) ile değiştirerek yaptılar. [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) içinde önerilen tasarım, eliptik eğrilere dayanan Pedersen taahhütlerini kullandı ve tek bir kompakt [çoklu kanıt (multiproof)](https://dankradfeist.de/ethereum/2021/06/18/pcs-multiproofs.html) aynı anda erişilen birçok değeri kapsayabiliyordu.

Açılış kanıtı, bir tanığın yalnızca bir parçasıdır. Bir tanık ayrıca erişilen değerlerin kendilerini ve köke giden yolları boyunca taahhütleri de içerir, bu nedenle boyutu bir Blokun eriştiği durum miktarıyla birlikte büyümeye devam eder. EIP-6800, günümüzün altılı Merkle Patricia Ağacı için 3 kB'ye yaklaşan boyuta kıyasla, ortalama bir durumda erişilen Hesap başına yaklaşık 200 bayt tahmin ediyordu; bu da durumsuz istemci tanıklarını kabul edilebilir derecede küçük hale getirecekti.

<ExpandableCard title="Verkle Ağaçları tanık boyutunu tam olarak ne kadar azaltabilir?" eventCategory="/roadmap/verkle-trees" eventName="clicked exactly how much can Verkle trees reduce witness size?">

Tanık boyutu, içerdiği yaprak sayısına bağlı olarak değişir. Tanığın 1000 yaprağı kapsadığını varsayarsak, günümüzün altılı Merkle Patricia Ağacı için bir tanık yaklaşık 3,5 MB olacaktır (ağacın 7 seviyesi olduğu varsayılarak). Bir Verkle ağacındaki aynı veriler için bir tanık (ağacın 4 seviyesi olduğu varsayılarak) yaklaşık 150 kB olacaktır - **yaklaşık 23 kat daha küçük**. Tanık boyutundaki bu azalma, durumsuz istemci tanıklarını kabul edilebilir derecede küçük hale getirecekti.

</ExpandableCard>

## Bir Verkle ağacının yapısı nasıldır? {#what-is-the-structure-of-a-verkle-tree}

Verkle Ağaçları, anahtarların 31 baytlık bir _gövde (stem)_ ve tek baytlık bir _sonek (suffix)_'ten oluşan 32 baytlık öğeler olduğu `(key,value)` çiftleridir. Bu anahtarlar _uzantı (extension)_ düğümleri ve _iç (inner)_ düğümler olarak düzenlenir. Uzantı düğümleri, farklı soneklere sahip 256 alt düğüm için tek bir gövdeyi temsil eder. İç düğümlerin de 256 alt düğümü vardır, ancak bunlar başka uzantı düğümleri olabilir. Verkle ağacı ile Merkle Patricia Ağacı yapısı arasındaki temel fark, Verkle ağacının çok daha düz olmasıdır; bu, bir yaprağı köke bağlayan daha az ara düğüm olduğu ve dolayısıyla bir kanıt oluşturmak için daha az veri gerektiği anlamına gelir.

<VerkleTreeDiagram />

[Verkle Ağaçlarının yapısı hakkında daha fazla bilgi edinin](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)

## Mevcut ilerleme {#current-progress}

Ethereum'un durumunu birleşik bir Verkle ağacına taşıma teklifi olan [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) şu anda durgun. Mevcut durum ağacı teklifi, [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297) içinde belirtilen bölümlenmiş bir ikili ağaçtır. Birleşik bir ikili ağaç için daha önceki bir taslak olan [EIP-7864](https://eips.ethereum.org/EIPS/eip-7864) üzerine inşa edilmiştir. Her iki EIP de taslak halindedir.

İkili ağaç teklifleri, Verkle Ağaçlarından uzaklaşmak için iki ana neden sunar. Verkle Ağaçları, kuantum bilgisayarlara karşı güvenli olmayan eliptik eğri kriptografisine dayanır, bu nedenle eninde sonunda değiştirilmeleri gerekecektir; oysa ikili bir ağaç yalnızca hash fonksiyonlarına dayanır. Kanıtlama sistemlerindeki ilerleme, Verkle Ağaçlarının ana avantajı olan küçük, hızlı oluşturulan kanıtlara olan ihtiyacı da azaltır. İkili bir ağaçtaki her düğümün yalnızca iki alt düğümü olduğundan, kanıtları da günümüzün altılı Merkle Patricia Ağacından gelen kanıtlardan çok daha küçüktür.

Bölümlenmiş ikili ağaçta Hesap verileri, depolama ve Sözleşme kodu tek bir ikili ağaçta yaşar. Anahtar alanı Hesap başlıkları, Sözleşme kodu ve depolama için bölgelere ayrılır ve Sözleşme kodu ağaçta depolanan küçük parçalara bölünür. [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762) içinde önerilen Verkle dönemi tanık Gaz değişikliklerinin aksine, EIP-8297 Gaz programını değiştirmez.

İstemci ekipleri bu değişikliği takip etti. Geth, daha önceki birleşik ikili ağaç ve [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762)'den gelen tanık Gaz değişiklikleri de dahil olmak üzere Verkle dönemi kodunu kaldırdı ve şimdi bölümlenmiş ikili ağacın deneysel bir uygulamasına sahip. Erigon için deneysel bir uygulama geliştirme aşamasındadır.

Yeni bir ağaca geçmek, Ethereum'un mevcut tüm durumunu dönüştürmek anlamına gelir. [EIP-8347](https://eips.ethereum.org/EIPS/eip-8347) çevrimdışı bir geçiş önerir: istemciler kesinleşmiş bir çapa (anchor) Blokundaki durumu yeni ağaca dönüştürür, ardından Blok düzeyindeki erişim listelerinde ([EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)) kaydedilen değişiklikleri yeniden oynatarak arayı kapatır. Daha sonraki bir ağ yükseltmesi, durum kökünü mevcut ağaçtan ikili ağaca geçirecektir.

Bu geçiş için herhangi bir ağ yükseltmesi planlanmamıştır. Durum ağacı teklifi [Hegotá meta EIP](https://eips.ethereum.org/EIPS/eip-8081) içinde listelenmemiştir.

## Daha fazla bilgi {#further-reading}

- [EIP-8297: Bölümlenmiş İkili Ağaç (Partitioned Binary Tree)](https://eips.ethereum.org/EIPS/eip-8297)
- [EIP-8347: PBT'ye Çevrimdışı Durum Geçişi](https://eips.ethereum.org/EIPS/eip-8347)
- [EIP-7864: Birleşik bir ikili ağaç kullanan Ethereum durumu](https://eips.ethereum.org/EIPS/eip-7864)
- [Hegotá durum yol haritasını nasıl etkileyebilir](https://ethresear.ch/t/how-hegota-can-influence-the-state-roadmap/25895)
- [Ethereum'un Durumunun Geleceği](https://blog.ethereum.org/2025/12/16/future-of-state)
- [EthCC[8]'de Guillaume Ballet'den "Döngüyü Tamamlamak: Ethereum'da Verkle'den İkili Ağaçlara Geçiş"](https://ethcc.io/archives/completing-the-circle-transitioning-from-verkle-to-binary-trees-in-ethereum)

Verkle (tarihsel):

- [Durumsuzluk için Verkle Ağaçları](https://verkle.info/)
- [Dankrad Feist PEEPanEIP'de Verkle Ağaçlarını açıklıyor](https://www.youtube.com/watch?v=RGJOQHzg3UQ)
- [Geri Kalanımız İçin Verkle Ağaçları](https://web.archive.org/web/20250124132255/https://research.2077.xyz/verkle-trees)
- [Bir Verkle Kanıtının Anatomisi](https://ihagopian.com/posts/anatomy-of-a-verkle-proof)
- [Guillaume Ballet ETHGlobal'de Verkle Ağaçlarını açıklıyor](https://www.youtube.com/watch?v=f7bEtX3Z57o)
- [Devcon 6'da Guillaume Ballet'den "Verkle Ağaçları Ethereum'u nasıl yalın ve güçlü hale getiriyor"](https://www.youtube.com/watch?v=Q7rStTKwuYs)
- [ETHDenver 2020'den Piper Merriam durumsuz istemciler üzerine](https://www.youtube.com/watch?v=0yiZJNciIJ4)
- [Dankrad Fiest Zero Knowledge podcast'inde Verkle Ağaçlarını ve durumsuzluğu açıklıyor](https://zeroknowledge.fm/podcast/202/)
- [Vitalik Buterin Verkle Ağaçları üzerine](https://vitalik.eth.limo/general/2021/06/18/verkle.html)
- [Dankrad Feist Verkle Ağaçları üzerine](https://dankradfeist.de/ethereum/2021/06/18/verkle-trie-for-eth1.html)
- [Verkle ağacı EIP belgeleri](https://notes.ethereum.org/@vbuterin/verkle_tree_eip#Illustration)
- [EIP-6800: Birleşik bir verkle ağacı kullanan Ethereum durumu](https://eips.ethereum.org/EIPS/eip-6800)
