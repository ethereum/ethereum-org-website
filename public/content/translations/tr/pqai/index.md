---
title: "Kuantum hesaplama ve yapay zeka dijital güvenliği nasıl değiştirebilir"
metaTitle: "Bir ödeme ile açıklanan kuantum hesaplama ve yapay zeka"
description: "Kuantum hesaplama ve yapay zekanın dijital güvenlik için nasıl farklı zorluklar oluşturduğunu görmek için cüzdanınızdan Ethereum ağına giden bir ödemeyi takip edin."
lang: tr
---

Bir arkadaşınıza 0,1 ETH gönderdiğinizi hayal edin. Bu basit ödemenin arkasında, cüzdanınız buna izin verdiğinizi kanıtlar ve Ethereum bunun kurallara uyduğunu kontrol eder.

Kuantum hesaplama ve yapay zeka (AI), bu iki adımın arkasındaki bazı güvenlik varsayımlarını zayıflatabilir. Aynı sorular bankalar, tarayıcılar ve diğer dijital hizmetler için de geçerlidir.

## Ödemeyi kim yetkilendirdi? {#authorization}

[Cüzdanınız](/wallets/), işlem için bir dijital imza oluşturmak üzere bir özel anahtar kullanır. Miktarı veya alıcıyı değiştirdiğinizde imza artık eşleşmez. Diğer bilgisayarlar, özel anahtarınızı öğrenmeden bunu kontrol edebilir.

Çoğu Ethereum hesabı için bu, tek yönde yapılması kolay ve tersine çevrilmesi son derece zor olan bir hesaplamaya dayanır. Yeterince güçlü bir kuantum bilgisayar, bir açık anahtardan özel anahtarı kurtarabilir ve bunu sahte bir imza oluşturmak için kullanabilir. Bir hesabın açık anahtarı, bir işlem gönderdiğinde görünür hale gelir.

Bugün halka açık olarak sergilenen hiçbir kuantum bilgisayar bunu Ethereum hesaplarına yapamaz. Ethereum Vakfı ayrıca yapay zekanın kriptografiye saldırmak için kullanılan yöntemleri geliştirmesini bekliyor, ancak bugün Ethereum'un imzalarını kırdığı bilinen hiçbir yapay zeka tekniği yoktur. Yeni imzalama yöntemleri geliştirmek ve test etmek zaman alır, bu nedenle çalışmalara şimdiden başlanmıştır.

## Yazılım kurallara uydu mu? {#software}

Bir uygulamanın bir akşam yemeği hesabını böldüğünü varsayalım. Bir ödemeyi onaylarsınız ve bir [akıllı sözleşme](/smart-contracts/) parayı üç arkadaş arasında paylaştırır. Peki ya bir yuvarlama hatası bir miktar paranın sözleşmede sıkışıp kalmasına neden olursa?

Yapay zeka araçları, insanların binlerce satır kod arasında bu tür hataları aramasına yardımcı olabilir. Bir uygulama ekibi, yazılımı yayınlamadan önce olağandışı durumları test edebilir. Bir saldırgan, insanların halihazırda kullandığı bir uygulamadaki aynı hatayı tespit etmek için benzer araçları kullanabilir.

Geçerli bir imza, ağa işlemi onayladığınızı söyler. Kodun beklediğiniz şeyi yapıp yapmadığını size söyleyemez.

## Bu neden koordinasyon gerektiriyor? {#coordination}

Cüzdanınız yeni bir tür imza üretmeye başladığında, onu kontrol eden bilgisayarların da bunu anlaması gerekir. Yeni bir imza eklemek de tek başına yeterli değildir: hesabın orijinal anahtarı emekliye ayrılmalıdır, böylece artık bir ödemeyi onaylayamaz.

Bu nedenle Ethereum'da bir değişiklik, bir cüzdan güncellemesi ve kendi hesabınızdaki bir değişiklik farklı zamanlarda gerçekleşebilir.

## Daha fazla bilgi edinin {#learn-more}

<Grid balanced={2}>

<Card size="lg" title="Kuantum hesaplama" description="Birisi, bir ödemeyi onayladığınıza dair kanıtı taklit edebilir mi?" ctaLabel="Kuantum direnci hakkında bilgi edinin" href="/roadmap/security/quantum-resistance/" />

<Card size="lg" title="Yapay zeka" description="Birisi, ödemenizi işleyen yazılımda bir hata bulabilir mi?" ctaLabel="Yapay zeka dayanıklılığı hakkında bilgi edinin" href="/roadmap/security/ai-resilience/" />

</Grid>

Her ikisi de [Ethereum güvenlik yol haritasının](/roadmap/security/) bir parçasıdır.

## Çalışmaları nereden takip edebilirim? {#follow}

Çoğu sahibin bugün kuantum hesaplama nedeniyle ETH taşıması için hiçbir nedeni yoktur. Bir yükseltme teklif eden hiç kimseyle kurtarma ifadenizi asla paylaşmayın ve [dolandırıcılıkları nasıl tespit edeceğinizi öğrenin](/security/scams/).

<Card size="lg" title="Ethereum'un post-kuantum ve yapay zeka güvenlik çalışmalarını takip edin" description="pq.ethereum.org adresinde rolünüze uygun en güncel rehberi, uygulama planını, araştırmaları ve sıkça sorulan soruların yanıtlarını bulun." ctaLabel="Durumunuza uygun rehberliği bulun" href="https://pq.ethereum.org/for-you/" />

- [Uygulama planı](https://pq.ethereum.org/plan/)
- [Son güncellemeler](https://pq.ethereum.org/updates/)
- [Sorular ve cevaplar](https://pq.ethereum.org/faq/)
