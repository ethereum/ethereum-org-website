---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá, Glamsterdam'dan sonra planlanan Ethereum yükseltmesidir. Hesapların yeni imza türlerini benimsemesine olanak tanıyan çerçeve işlemleri ve şu ana kadar planlanan diğer değişiklikler hakkında bilgi edinin."
lang: tr
template: upgrade
---

Hegotá, [Glamsterdam](/roadmap/glamsterdam/)'ı takip etmesi beklenen [Ethereum](/) ağ yükseltmesidir. Adını "Bogotá" (önceki bir Devcon konumunun adını taşıyan yürütme katmanı yükseltmesi) ve "Heze" (bir yıldızın adını taşıyan mutabakat katmanı yükseltmesi) kelimelerinin birleşiminden alır.

Hegotá erken planlama aşamasındadır. Çerçeve işlemleri başta olmak üzere şu ana kadar dahil edilmesi planlanan dört değişiklik bulunmaktadır, ancak tam kapsam ve etkinleştirme tarihleri henüz kararlaştırılmamıştır.

[8 Aralık tarihli bir güncellemede](https://blog.ethereum.org/2026/12/08/pqai-2) Ethereum Vakfı, Ethereum'un yürütme katmanına post-kuantum korumaları getirmek için Ana Ağ'da Hegotá için 2027'nin ilk çeyreğini hedeflemeyi tercih ettiğini söyledi. Aynı çeyrekte mutabakat katmanında post-kuantum koruması için ayrı bir teklif hâlâ geliştirilmektedir. Bunlar hedeflerdir, onaylanmış etkinleştirme tarihleri değildir.

## Çerçeve işlemleri {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Çerçeve işlemleri (EIP-8141), protokolün sabit bir imza şemasında ısrar etmesi yerine, bir [hesabın](/glossary/#account) neyin geçerli bir işlem sayılacağına kendisinin karar vermesini sağlar.

Bugün her işlem aynı şekilde yetkilendirilir: tek bir anahtardan tek bir imza. [Akıllı sözleşme hesapları](/roadmap/account-abstraction/), işlemleri ekstra altyapı üzerinden yönlendirerek bu durumu aşar; bu da gaz maliyeti yaratır ve arızalanabilecek hareketli parçalar ekler.

Bir çerçeve işlemi, kontrolü hesabın kendisine taşır. Hesap kendi doğrulama mantığını çalıştırır, böylece şu anda bu ekstra altyapıya ihtiyaç duyan yetenekler — sosyal kurtarma, harcama limitleri, birkaç onay gerektirme, gazı başkasının ödemesine izin verme — protokolün doğrudan desteklediği şeyler haline gelir.

Hesap kendi kurallarını seçtiği için, kuantum bilgisayarın kıramayacağı bir imza şeması da seçebilir. Bu, daha iyi cüzdanların yanı sıra [kuantum direncine](/roadmap/security/#quantum-resistance) doğru atılmış bir adım olmasını sağlar.

## Planlanan diğer değişiklikler {#other-scheduled-changes}

- **Post-kuantum anahtar kaydı (EIP-8483)**: [Doğrulayıcıların](/glossary/#validator) ve blok oluşturucuların, gelecekte post-kuantum imzalara geçişten önce kuantum dirençli bir açık anahtar kaydetmesine olanak tanır. Bir anahtar kaydetmek tek başına hiçbir şeyi etkinleştirmez.
- **Yeni 0x00 doğrulayıcıları yok (EIP-8365)**: Orijinal `0x00` [çekim kimlik bilgileri](/staking/withdrawals/) ile yeni doğrulayıcıların oluşturulmasını durdurur. Yükseltmeden sonra, bir doğrulayıcı oluşturacak olan bir yatırma işlemi doğrulayıcı oluşturmaz ve çekirdek geliştiriciler [bunun ETH'sinin yakılacağı konusunda anlaştılar](https://forkcast.org/calls/acdc/193/). Mevcut `0x00` doğrulayıcıları çalışmaya devam eder ve kimlik bilgilerini hâlâ güncelleyebilirler.
- **İşaret zinciri temizliği (EIP-8015)**: Yatırma işlemleri [Pectra](/roadmap/pectra/)'da protokole taşındığından beri artık ihtiyaç duyulmayan eski yatırma ve `eth1data` alanlarını İşaret zincirinden kaldırır.

## Hegotá'da başka neler var {#scope}

Tam kapsam henüz kararlaştırılmadı. Çekirdek geliştiriciler [bunu Aralık 2026'da kesinleştirmeyi hedefliyor](https://forkcast.org/calls/acde/250/). Her bir teklifin durumu için aşağıdaki kaynaklara bakın.

Şu anda dahil edilmesi düşünülen teklifler arasında EIP-3298, EIP-4758, EIP-5920, EIP-7668, EIP-7709, EIP-7906, EIP-7979, EIP-8077, EIP-8116, EIP-8131, EIP-8148, EIP-8151, EIP-8163, EIP-8250, EIP-8253, EIP-8272, EIP-8279, EIP-8298 ve EIP-8360 bulunmaktadır. Düşünülüyor olması, istemci ekiplerinin bir teklifi değerlendirdiği anlamına gelir, Hegotá'da yayınlanacağı anlamına gelmez.

## FOCIL {#focil}

Çatallanma seçimi zorunlu dahil etme listeleri (FOCIL veya EIP-7805), Hegotá'nın mutabakat katmanı ana özelliği olarak önerilmişti. Çekirdek geliştiriciler, destekçilerinin desteklerini çekmesinin ardından [10 Aralık 2026'da Hegotá için FOCIL'i reddettiler](https://forkcast.org/calls/acdc/193/), bu nedenle artık bu yükseltmenin bir parçası değil.

FOCIL, [sansür direnci](/roadmap/security/#censorship-resistance) ile ilgilidir: blokları oluşturan kişiler onu dışarıda bırakmayı tercih etse bile geçerli bir işlemin bir bloğa girmesini sağlamak. Bu kararı birçok doğrulayıcıya yayardı. Bir komite, dahil edilmesi gereken işlemlerin bir listesini önerirdi ve protokolün kuralları, blok oluşturucuyu bu listelere uymaya mecbur bırakırdı.

## Daha fazla bilgi {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota) — her teklifin canlı durumu
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [EIP-8141 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-8141)
- [EIP-8483 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-8483)
- [EIP-7805 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-7805)
- [Ethereum yol haritası](/roadmap/)
