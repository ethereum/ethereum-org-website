---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá, Glamsterdam'dan sonra planlanan Ethereum yükseltmesidir. Cüzdanlar, doğrulayıcılar ve ağ için planlanan değişiklikleri keşfedin ve yükseltmenin ilerleyişini takip edin."
lang: tr
template: upgrade
---

Hegotá, [Glamsterdam](/roadmap/glamsterdam/)'ı takip etmesi beklenen [Ethereum](/) ağ yükseltmesidir. Adı, "Bogotá" (önceki bir Devcon konumunun adını taşıyan yürütme katmanı yükseltmesi) ve "Heze" (bir yıldızın adını taşıyan mutabakat katmanı yükseltmesi) kelimelerinin birleşiminden oluşur.

Hegotá, hesapların kuantum dirençli kimlik doğrulamaya geçmesini mümkün kılmaya ve doğrulayıcıları imzalarında yapılacak daha sonraki bir değişikliğe hazırlamaya odaklanır. Çerçeve işlemleri, yükseltme için planlanan ana özelliktir. İlk ortak yürütme ve mutabakat katmanı geliştirici ağı (hegota-devnet-0) [14 Aralık 2026'da başlatıldı](https://forkcast.org/calls/acdt/107/). Testler devam ediyor ve spesifikasyonun ve kapsamın bazı kısımları hâlâ netleştiriliyor.

Hegotá'nın onaylanmış bir Ana Ağ etkinleştirme tarihi yoktur. [8 Aralık 2026 tarihli güncellemesinde](https://blog.ethereum.org/2026/12/08/pqai-2), Ethereum Vakfı, yürütme katmanına post-kuantum korumaları getirmek için 2027'nin ilk çeyreğinde bir sürüm yayınlanmasını savundu. [Yol haritası](/roadmap/), bu hedeften farklı olabilen [Forkcast](https://forkcast.org/upgrade/hegota/)'ten alınan mevcut çalışma tahminini gösterir. Post-kuantum mutabakat imzalarına geçiş ayrı olarak tasarlanmaktadır.

## Çerçeve işlemleri {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Çerçeve işlemleri (EIP-8141), yetkilendirmeyi kontrol etme, gaz ödemesini onaylama ve talep edilen eylemleri gerçekleştirme adımlarını birbirinden ayıran bir işlem türü sunar.

Günümüzde çoğu Ethereum hesabı, işlemleri göndermek için tek bir özel anahtardan gelen bir imzaya güvenir. [Hesap soyutlama](/roadmap/account-abstraction/), kullanıcıların akıllı sözleşmeler ve diğer araçlar aracılığıyla daha esnek cüzdan kurallarını benimsemesine zaten olanak tanır. Çerçeve işlemleri, hesapların işlemlerin nasıl onaylanacağını ve ücretlerin protokol içinde nasıl ödeneceğini tanımlamasına izin vererek bu çalışmanın üzerine inşa edilir.

Bu, cüzdan geliştiricilerine anahtar rotasyonu, çoklu onaylar, eylemleri toplu işleme ve kullanıcılar adına işlem ücreti ödeme gibi özellikleri desteklemek için daha fazla esneklik sağlar. Ayrıca, hesapların kuantum saldırılarına direnmek üzere tasarlanmış imza şemalarını benimsemesi için bir yol sunar.

Mevcut cüzdanlar ve işlemler, Hegotá etkinleştirildiğinde otomatik olarak kuantum dirençli hâle gelmez. Cüzdanların yeni işlem türünü ve geçiş mekanizmalarını desteklemesi gerekecektir ve orijinal hesap imzasına dayanan uygulamaların değiştirilmesi gerekebilir. Daha geniş ağ geçişi için [Ethereum'un post-kuantum planına](https://pq.ethereum.org/plan/) bakın.

## Planlanan diğer değişiklikler {#other-scheduled-changes}

- **Post-kuantum anahtar kaydı (EIP-8483)**: Yürütme katmanı çekim kimlik bilgilerine sahip [doğrulayıcıların](/glossary/#validator) ve blok oluşturucuların, gelecekteki bir mutabakat yükseltmesinden önce post-kuantum kimlik doğrulaması için materyal kaydetmesine olanak tanır. Bir anahtarı kaydetmek, doğrulayıcıların veya oluşturucuların şu anda nasıl imza attığını değiştirmez.
- **Yeni 0x00 doğrulayıcıları yok (EIP-8365)**: Orijinal `0x00` [çekim kimlik bilgileri](/staking/withdrawals/) ile yeni doğrulayıcıların oluşturulmasını durdurur. Mevcut spesifikasyona göre, böyle bir doğrulayıcı oluşturmak için yatırılan ETH kurtarılamaz. Mevcut `0x00` doğrulayıcıları doğrulamaya devam edebilir, ekleme alabilir ve kimlik bilgilerini güncelleyebilir.
- **İşaret zinciri temizliği (EIP-8015)**: Yatırma işlemleri [Pectra](/roadmap/pectra/)'da protokole taşındığından beri artık ihtiyaç duyulmayan eski yatırma ve `eth1data` alanlarını işaret zincirinden kaldırır.
- **Bir hesabın orijinal anahtarını emekliye ayırma ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Yetki devri yapılmış cüzdan kodu kullanan bir hesabın, orijinal anahtarının işlem gönderme gücünü kalıcı olarak kapatmasına ve aynı zamanda bu yetki devrini güncelleyebilmesine olanak tanır.
- **Eski imza kurtarmayı kısıtlama ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Protokolün imza kurtarma işlevinin (`ecrecover`) taşınan hesaplara nasıl davrandığını değiştirir, böylece hesabın kodu imzayı kabul etmediği sürece eski anahtarları uygulamalardaki eylemleri yetkilendirmeye devam edemez. Bu işleve bağlı olan bazı uygulamaların değiştirilmesi gerekebilir.
- **Bir EVM talimatını rezerve etme ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Ethereum Ana Ağı dışındaki EVM ağları tarafından kullanılan uzantılar için bir talimat kodunu rezerve eder. Ana Ağ'a yeni bir davranış eklemez.

[Doğrulayıcı imzaları ağı nasıl korur](/roadmap/security/quantum-resistance/#protecting-the-network)

## Hegotá'da başka neler var {#scope}

[17 Aralık 2026'daki All Core Devs Execution çağrısında](https://forkcast.org/calls/acde/251/), çekirdek geliştiriciler EIP-7851, EIP-8151 ve EIP-8163'ü planladı ve doğrulayıcı süpürme eşiği teklifi (EIP-8148) ile Glamsterdam güvenlik incelemesinden gelen iki EVM değişikliği (EIP-8455 ve EIP-8456) dâhil olmak üzere diğer çoğu adayı reddetti. Ek imza doğrulayıcıları hâlâ tartışılmaktadır ve varsayılan olarak dâhil edilmemiştir.

İlk Hegotá geliştirici ağı; çerçeve işlemlerini, post-kuantum anahtar kaydını, işaret zinciri temizliğini, `0x00` doğrulayıcı değişikliğini, EIP-7851'i ve EIP-8151'i test eder.

En son dâhil edilme durumu ve test kilometre taşları için [Forkcast'te Hegotá'yı](https://forkcast.org/upgrade/hegota/) takip edin. Planlanan özellikler mevcut plandır; etkinleştirmeden önceki testler sırasında hâlâ değişebilirler.

## FOCIL {#focil}

Çatallanma seçimi zorunlu dâhil etme listeleri (FOCIL, EIP-7805), daha önce [sansür direncini](/roadmap/security/#censorship-resistance) iyileştirmek için Hegotá'nın mutabakat katmanı ana özelliği olarak önerilmişti. Çekirdek geliştiriciler, savunucularının bu yükseltmeye dâhil edilmesine yönelik desteğini geri çekmesinin ardından [10 Aralık 2026'da Hegotá için FOCIL'i reddetti](https://forkcast.org/calls/acdc/193/).

## Daha fazla bilgi {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota/) — tekliflerin canlı durumu ve test kilometre taşları
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — yükseltmenin teknik kapsamı
- [EIP-8141 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-8141) — çerçeve işlemleri
- [EIP-8483 teknik spesifikasyonu](https://eips.ethereum.org/EIPS/eip-8483) — post-kuantum materyal kaydı
- [Ethereum'un post-kuantum geçişi](https://pq.ethereum.org/transition/) — gelecekteki yükseltmeler boyunca planlanan çalışmalar
- [Ethereum yol haritası](/roadmap/)
