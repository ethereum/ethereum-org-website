---
title: "Hegotá: bir yükseltmeden birkaçına"
metaTitle: "Hegotá: revize edilmiş Heze, Izar ve Bogotá planı"
description: "Hegotá, Heze ve Bogotá'yı birleştiren tek bir Ethereum yükseltmesi için orijinal plandı. Çekirdek geliştiricilerin çalışmayı neden ayırdığını ve Heze, Izar ve Bogotá'nın her birinin neler getirmesinin planlandığını görün."
lang: tr
template: upgrade
---

Hegotá, başlangıçta Heze ve Bogotá'yı birleştiren tek bir [Ethereum](/) ağ yükseltmesi olarak planlanmıştı. 29 Aralık 2026'da çekirdek geliştiriciler, doğrulayıcıların ilk olarak geçiş yapabilmesi için [doğrulayıcı anahtar kaydını çerçeve işlemlerinden ayırmayı kabul etti](https://forkcast.org/calls/acde/252/). Revize edilen plan, Heze ve bir yürütme katmanı eşlikçisinden, ardından Izar ve daha sonra Bogotá'dan oluşur.

"Hegotá" adı, "Heze" (bir yıldızın adını taşıyan mutabakat katmanı yükseltmesi) ve "Bogotá" (önceki bir Devcon konumunun adını taşıyan yürütme katmanı yükseltmesi) kelimelerinin birleşiminden oluşuyordu. Artık yaklaşan bir ağ etkinleştirmesini değil, orijinal planı tanımlıyor. Tüm bu yükseltmeler, 26 Ocak 2027'de Ana Ağ için planlanan [Glamsterdam](/roadmap/glamsterdam/)'dan sonra gelecektir.

## Revize edilen plan {#stages}

1. **Heze ve bir yürütme katmanı eşlikçisi**: doğrulayıcıların ve blok oluşturucuların [post-kuantum anahtarlarını kaydetmesine](#heze) olanak tanır. Eşlikçi çatallanmanın henüz bir adı yok. Belirlenmiş bir Ana Ağ tarihi yoktur: [Forkcast](https://forkcast.org/upgrade/heze/), 2027'nin ilk çeyreğini bir karar olarak değil, bir çalışma tahmini olarak öngörüyor.
2. **Izar**: PQ Orbit adlı geçici bir tasarımla [doğrulayıcıları post-kuantum imzalara taşır](/roadmap/security/quantum-resistance/#timeline). Muhtemelen yalnızca mutabakat katmanını değiştirecektir. Belirlenmiş bir Ana Ağ tarihi yoktur: [Forkcast](https://forkcast.org/upgrade/izar/) ayrıca Heze'den sonra 2027'nin ilk çeyreğini bir çalışma tahmini olarak öngörüyor.
3. **Bogotá**: [çerçeve işlemlerini](#frame-transactions) ve ilgili hesap değişikliklerini yürütme katmanına getirir. 29 Aralık'taki çağrıda çekirdek geliştiriciler, 2027'nin ilk çeyreğinin sonları veya ikinci çeyreğinin başları için bir çalışma hedefini korudular. Bu onaylanmış bir tarih değildir. Eşleşen bir mutabakat katmanı yükseltmesi bekleniyor, ancak adı ve içeriği henüz netleşmedi.

## Heze ve eşlikçisi için planlanan değişiklikler {#heze}

Post-kuantum anahtar kaydı (EIP-8483) her iki katmanda da değişiklik gerektirir ve yürütme katmanı eşlikçisi için planlanan tek EIP'dir. Diğer değişiklikler mutabakat katmanındadır.

- **Post-kuantum anahtar kaydı ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483))**: [Doğrulayıcılara](/glossary/#validator) ve blok oluşturuculara post-kuantum anahtarlarını ihtiyaç duyulmadan önce kaydetmeleri için bir yol sunar. Bu bir hazırlıktır, geçişin kendisi değildir: bir anahtarı kaydetmek, bugün kimsenin nasıl imza attığını değiştirmez.
- **Yeni 0x00 doğrulayıcıları yok ([EIP-8365](https://eips.ethereum.org/EIPS/eip-8365))**: Yatırma işlemlerinin orijinal `0x00` [çekim kimlik bilgileri](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/) ile yeni doğrulayıcılar oluşturmasını durdurur. Kural, bir yatırma işlemi işlendiğinde geçerlidir, bu nedenle yükseltme etkinleştirildiğinde hâlâ bekleyen yatırma işlemlerini de kapsar. Mevcut spesifikasyona göre, reddedilen bir yatırma işlemindeki ETH kurtarılamaz. Mevcut `0x00` doğrulayıcıları etkilenmez: doğrulamaya devam edebilir, ekleme alabilir ve yürütme çekim kimlik bilgilerine geçebilirler.
- **İşaret zinciri temizliği ([EIP-8015](https://eips.ethereum.org/EIPS/eip-8015))**: Yatırma işlemleri [Pectra](/roadmap/pectra/)'da protokole taşındığından beri artık ihtiyaç duyulmayan eski yatırma ve `eth1data` alanlarını İşaret zincirinden kaldırır.

### Bir anahtarı kim kaydeder {#registration}

İki rol söz konusudur ve bunlar farklı kişilere ait olabilir:

- **Operatör**, doğrulayıcıyı çalıştırır ve yeni post-kuantum anahtarını hazırlar.
- **Çekim adresi denetleyicisi**, kaydı yetkilendirir. Doğrulayıcının çekim kimlik bilgilerindeki adresten gönderilmesi gerekir.

`0x01` veya `0x02` çekim kimlik bilgilerine sahip doğrulayıcılar kayıt olabilir. Hâlâ `0x00` kimlik bilgilerine sahip olan doğrulayıcıların önce yürütme çekim kimlik bilgilerine geçmesi gerekir.

Kayıt olmayan doğrulayıcılara ne olacağına Heze değil, Izar karar verir. [Mevcut Izar taslağı (EIP-8558)](https://eips.ethereum.org/EIPS/eip-8558), bir doğrulayıcıyı yalnızca kesinleşmiş bir kaydı veya başka bir doğrulayıcıya geçerli bir birleştirmesi varsa aktif tutacaktır. Diğerleri çıkış yapacaktır. `0x00` kimlik bilgilerine sahip çıkış yapmış bir doğrulayıcının çekim adresi yoktur, bu nedenle fonları kilitli kalacaktır. Kayıt için son tarih ve geç kayıt kuralları henüz netleşmedi.

Kayıt henüz yayında değil. [Doğrulayıcılar için bildirimi kontrol edin](/staking/#validator-notice).

## Bogotá için planlanan çerçeve işlemleri {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

Çerçeve işlemleri (EIP-8141), yetkilendirmeyi kontrol etme, gaz ödemesini onaylama ve talep edilen eylemleri gerçekleştirme adımlarını birbirinden ayıran bir işlem türü sunar.

Günümüzde çoğu Ethereum hesabı, işlemleri göndermek için tek bir özel anahtardan gelen bir imzaya güvenir. [Hesap soyutlama](/roadmap/account-abstraction/), kullanıcıların akıllı sözleşmeler ve diğer araçlar aracılığıyla daha esnek cüzdan kurallarını benimsemesine zaten olanak tanır. Çerçeve işlemleri, hesapların işlemlerin nasıl onaylanacağını ve ücretlerin protokol içinde nasıl ödeneceğini tanımlamasına izin vererek bu çalışmanın üzerine inşa edilir.

Bu, cüzdan geliştiricilerine anahtar rotasyonu, çoklu onaylar, eylemleri toplu işleme ve kullanıcılar adına işlem ücreti ödeme gibi özellikleri desteklemek için daha fazla esneklik sağlar. Ayrıca, hesapların kuantum saldırılarına direnmek üzere tasarlanmış imza şemalarını benimsemesi için bir yol sunar.

Mevcut cüzdanlar ve işlemler, Bogotá etkinleştirildiğinde otomatik olarak kuantum dirençli hâle gelmez. Hesapların katılım sağlaması gerekir, cüzdanların yeni işlem türünü ve geçiş mekanizmalarını desteklemesi gerekecektir ve orijinal hesap imzasına dayanan uygulamaların değiştirilmesi gerekebilir. Daha geniş ağ geçişi için [Ethereum'un post-kuantum planına](https://pq.ethereum.org/plan/) bakın.

## Bogotá için planlanan diğer değişiklikler {#other-scheduled-changes}

Yeni bir imza türünü benimsemek ve eski anahtarı emekliye ayırmak ayrı adımlardır. Bir hesabın orijinal anahtarı, işlemlerde ve imzaları kontrol eden sözleşmelerde kullanılabilir ve her yolun kendi teklifi vardır.

- **Bir hesabın orijinal anahtarını emekliye ayırma ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Yetki devri yapılmış cüzdan kodu kullanan bir hesabın, orijinal anahtarının işlem gönderme gücünü kalıcı olarak kapatmasına ve aynı zamanda bu yetki devrini güncelleyebilmesine olanak tanır.
- **Eski imza kurtarmayı kısıtlama ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Protokolün imza kurtarma işlevinin (`ecrecover`) taşınan hesaplara nasıl davrandığını değiştirir, böylece eski anahtarları buna dayanan uygulamalardaki eylemleri yetkilendirmeye devam edemez. Kendi imza doğrulama koduna sahip sözleşmeler kapsanmaz ve ayrı bir dikkat gerektirir.
- **Bir EVM talimatını rezerve etme ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Ethereum Ana Ağı dışındaki EVM ağları tarafından kullanılan uzantılar için bir talimat kodunu rezerve eder. Ana Ağ'a yeni bir davranış eklemez.

Başka bir teklif olan VOUCH ([EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)), taşınan bir hesabın yalnızca `ecrecover` kabul eden sözleşmeler için tekli imzaları onaylamasına olanak tanır. Bir geliştirici ağında test ediliyor, ancak bir yükseltme için onaylanmadı.

### SELFDESTRUCT'a ne olur {#selfdestruct}

Bu değişiklik `SELFDESTRUCT`'ı kaldırmaz. Çekirdek geliştiriciler, bu yükseltmeden [onu devre dışı bırakma planını](https://forkcast.org/calls/acde/252/) (EIP-4758) iptal etti. Bunun yerine, [EIP-8141 taslağı](https://eips.ethereum.org/EIPS/eip-8141) yayında olmayan daha dar bir kural ekler: çerçeve işlemi gönderen hesap `SELFDESTRUCT` çağırırsa, nonce'unu, kodunu ve depolamasını korurken bakiyesi yine de lehtara gider. Diğer tüm hesaplar bugün olduğu gibi davranacaktır.

## Kapsam kararları ve testler {#scope}

Eski kaynaklar, 29 Aralık kararından önce gelen [Hegotá meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) dâhil olmak üzere Hegotá'yı hâlâ tek bir yükseltme olarak tanımlamaktadır. [Revize edilen plandan](#stages) farklı oldukları yerlerde, çekirdek geliştirici çağrısı daha günceldir. Forkcast artık [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) ve [Bogotá](https://forkcast.org/upgrade/bogota/)'yı ayrı yükseltmeler olarak takip ediyor.

[17 Aralık 2026'daki All Core Devs Execution çağrısında](https://forkcast.org/calls/acde/251/), çekirdek geliştiriciler EIP-7851, EIP-8151 ve EIP-8163'ü planladı ve doğrulayıcı süpürme eşiği teklifi (EIP-8148) ile Glamsterdam güvenlik incelemesinden gelen iki EVM değişikliği (EIP-8455 ve EIP-8456) dâhil olmak üzere diğer çoğu adayı reddetti. Ek imza doğrulayıcıları hâlâ tartışılmaktadır ve varsayılan olarak dâhil edilmemiştir. Çekirdek geliştiriciler, Bogotá spesifikasyonunu 16-18 Ocak 2027'deki bir çalıştay civarında dondurmayı önerdiler.

İlk ortak yürütme ve mutabakat katmanı geliştirici ağı (hegota-devnet-0) [14 Aralık 2026'da başlatıldı](https://forkcast.org/calls/acdt/107/). Çerçeve işlemlerini, post-kuantum anahtar kaydını, işaret zinciri temizliğini, `0x00` doğrulayıcı değişikliğini, EIP-7851'i ve EIP-8151'i test eder. İkincisi olan [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/), 29 Aralık 2026'da başlatıldı. Her ikisi de plan değişmeden önce adlandırılmıştı.

Planlanan özellikler mevcut plandır. Etkinleştirmeden önceki testler sırasında hâlâ değişebilirler.

## FOCIL {#focil}

Çatallanma seçimi zorunlu dâhil etme listeleri (FOCIL, EIP-7805), daha önce [sansür direncini](/roadmap/security/#censorship-resistance) iyileştirmek için Hegotá'nın mutabakat katmanı ana özelliği olarak önerilmişti. Çekirdek geliştiriciler, savunucularının bu yükseltmeye dâhil edilmesine yönelik desteğini geri çekmesinin ardından [10 Aralık 2026'da Hegotá için FOCIL'i reddetti](https://forkcast.org/calls/acdc/193/).

## Daha fazla bilgi {#further-reading}

- [All Core Devs Execution çağrısı #252](https://forkcast.org/calls/acde/252/) — yükseltmeleri ayırmaya yönelik 29 Aralık 2026 kararı
- [EIP-8483 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-8483) — post-kuantum materyal kaydı
- [EIP-8558 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-8558) — PQ Orbit, Izar için taslak tasarım
- [EIP-8141 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-8141) — çerçeve işlemleri
- Forkcast: [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) ve [Bogotá](https://forkcast.org/upgrade/bogota/) — her yükseltme için teklifler ve test kilometre taşları
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — orijinal birleştirilmiş yükseltmenin kapsamı
- [Ethereum'un post-kuantum geçişi](https://pq.ethereum.org/transition/) — gelecekteki yükseltmeler boyunca planlanan çalışmalar
- [Ethereum yol haritası](/roadmap/)
