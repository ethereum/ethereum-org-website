---
title: "Akıllı sözleşme güvenlik araçları rehberi"
description: "Üç farklı test ve program analizi tekniğine genel bir bakış"
author: "Trailofbits"
lang: tr
tags: ["Solidity", "akıllı sözleşmeler", "güvenlik"]
skill: intermediate
breadcrumb: "Güvenlik araçları"
published: 2020-09-07
source: Building secure contracts
sourceUrl: https://github.com/crytic/building-secure-contracts/tree/master/program-analysis
---

Üç farklı test ve program analizi tekniği kullanacağız:

- **[Slither](/developers/tutorials/how-to-use-slither-to-find-smart-contract-bugs/) ile statik analiz.** Programın tüm yolları, farklı program sunumları (ör. kontrol akış grafiği) aracılığıyla aynı anda yaklaşık olarak hesaplanır ve analiz edilir.
- **[Echidna](/developers/tutorials/how-to-use-echidna-to-test-smart-contracts/)** (veya aynı ekipten daha yeni bir fuzzer olan [Medusa](https://github.com/crytic/medusa)) **ile fuzzing.** Kod, sözde rastgele işlem üretimi ile yürütülür. Fuzzer, belirli bir özelliği ihlal edecek bir işlem dizisi bulmaya çalışacaktır.
- **[hevm](https://hevm.dev/) ile sembolik yürütme.** Her yürütme yolunu, üzerinde kısıtlamaların kontrol edilebileceği matematiksel bir formüle çeviren bir biçimsel doğrulama tekniğidir. hevm, Foundry testlerini sembolik olarak çalıştırabilir ve Echidna bunu `verification` [test modu](https://github.com/crytic/echidna#testing-modes) için kullanır.

Her tekniğin avantajları ve dezavantajları vardır ve [belirli durumlarda](#determining-security-properties) faydalı olacaktır:

| Teknik | Araç | Kullanım | Hız | Gözden kaçan hatalar | Yanlış Alarmlar |
| ------------------ | --------- | ----------------------------- | ------- | ----------- | ------------ |
| Statik Analiz | Slither | CLI ve betikler | saniyeler | orta | düşük |
| Fuzzing | Echidna | Solidity özellikleri | dakikalar | düşük | hiç |
| Sembolik Yürütme | hevm | Solidity özellikleri ve testleri | saatler | hiç\* | hiç |

\* tüm yollar zaman aşımı olmadan keşfedilirse

**Slither**, sözleşmeleri saniyeler içinde analiz eder, ancak statik analiz yanlış alarmlara yol açabilir ve karmaşık kontroller (ör. aritmetik kontroller) için daha az uygun olacaktır. Yerleşik dedektörlere tek tuşla erişim için Slither'ı CLI üzerinden veya kullanıcı tanımlı kontroller için API üzerinden çalıştırın.

**Echidna**'nın birkaç dakika çalışması gerekir ve yalnızca gerçek pozitifler üretecektir. Echidna, Solidity ile yazılmış, kullanıcı tarafından sağlanan güvenlik özelliklerini kontrol eder. Rastgele keşfe dayandığı için hataları gözden kaçırabilir.

hevm ile **sembolik yürütme**, "en ağır" analizi gerçekleştirir. Echidna gibi, kullanıcı tarafından sağlanan özellikleri kontrol eder. Çalışması için daha fazla zamana ihtiyaç duyacaktır ve karmaşık kod, zaman aşımına uğramasına veya sonuçsuz bir sonuç döndürmesine neden olabilir, ancak tamamlandığında bir özelliğin geçerliliğini kanıtlayabilir ve yanlış alarmlar bildirmez. Solidity derleyicisinin yerleşik [SMTChecker](https://docs.soliditylang.org/en/latest/smtchecker.html)'ı, `assert` ifadelerini kontrol etmek için başka bir biçimsel doğrulama seçeneğidir.

## Önerilen iş akışı {#suggested-workflow}

Şu anda basit hataların bulunmadığından veya daha sonra ortaya çıkmayacağından emin olmak için Slither'ın yerleşik dedektörleriyle başlayın. Kalıtım, değişken bağımlılıkları ve yapısal sorunlarla ilgili özellikleri kontrol etmek için Slither'ı kullanın. Kod tabanı büyüdükçe, durum makinesinin daha karmaşık özelliklerini test etmek için Echidna'yı kullanın. Bir işlevin geçersiz kılınmasına karşı koruma gibi Solidity'de bulunmayan korumalar için özel kontroller geliştirmek üzere Slither'ı tekrar ziyaret edin. Son olarak, kritik güvenlik özelliklerinin (ör. aritmetik işlemler) hedeflenen doğrulamasını gerçekleştirmek için sembolik yürütmeyi kullanın.

- Yaygın sorunları yakalamak için Slither'ın CLI'ını kullanın
- Sözleşmenizin üst düzey güvenlik özelliklerini test etmek için Echidna'yı kullanın
- Özel statik kontroller yazmak için Slither'ı kullanın
- Kritik güvenlik özellikleri hakkında derinlemesine güvence istediğinizde hevm kullanın

**Birim testleri hakkında bir not**. Yüksek kaliteli yazılımlar oluşturmak için birim testleri gereklidir. Ancak bu teknikler, güvenlik açıklarını bulmak için en uygun olanlar değildir. Genellikle kodun olumlu davranışlarını test etmek için kullanılırlar (yani kod normal bağlamda beklendiği gibi çalışır), güvenlik açıkları ise geliştiricilerin dikkate almadığı uç durumlarda bulunma eğilimindedir. Düzinelerce akıllı sözleşme güvenlik incelemesi üzerine yaptığımız çalışmada, müşterimizin kodunda bulduğumuz [güvenlik açıklarının sayısı veya ciddiyeti üzerinde birim test kapsamının hiçbir etkisi olmadığını](https://blog.trailofbits.com/2019/08/08/246-findings-from-our-smart-contract-audits-an-executive-summary/) gördük.

## Güvenlik Özelliklerini Belirleme {#determining-security-properties}

Kodunuzu etkili bir şekilde test etmek ve doğrulamak için dikkat edilmesi gereken alanları belirlemelisiniz. Güvenliğe harcanan kaynaklarınız sınırlı olduğundan, çabanızı optimize etmek için kod tabanınızın zayıf veya yüksek değerli kısımlarını kapsamlandırmak önemlidir. Tehdit modellemesi yardımcı olabilir. Şunları incelemeyi düşünün:

- [Hızlı Risk Değerlendirmeleri](https://infosec.mozilla.org/guidelines/risk/rapid_risk_assessment.html) (zaman kısıtlı olduğunda tercih ettiğimiz yaklaşım)
- [Veri Odaklı Sistem Tehdit Modellemesi Kılavuzu](https://csrc.nist.gov/pubs/sp/800/154/ipd) (diğer adıyla NIST 800-154)
- [Shostack tehdit modellemesi](https://www.amazon.com/Threat-Modeling-Designing-Adam-Shostack/dp/1118809998)
- [STRIDE](<https://wikipedia.org/wiki/STRIDE_(security)>) / [DREAD](<https://wikipedia.org/wiki/DREAD_(risk_assessment_model)>)
- [PASTA](https://wikipedia.org/wiki/Threat_model#P.A.S.T.A.)
- [İddiaların (Assertions) Kullanımı](https://blog.regehr.org/archives/1091)

### Bileşenler {#components}

Neyi kontrol etmek istediğinizi bilmek, doğru aracı seçmenize de yardımcı olacaktır.

Akıllı sözleşmeler için sıklıkla geçerli olan geniş alanlar şunları içerir:

- **Durum makinesi.** Çoğu sözleşme bir durum makinesi olarak temsil edilebilir. (1) Geçersiz hiçbir duruma ulaşılamadığını, (2) bir durum geçerliyse ona ulaşılabildiğini ve (3) hiçbir durumun sözleşmeyi tuzağa düşürmediğini kontrol etmeyi düşünün.

  - Echidna (veya Medusa), durum makinesi spesifikasyonlarını test etmek için tercih edilecek araçtır. hevm daha sonra en kritik geçişleri doğrulayabilir.

- **Erişim kontrolleri.** Sisteminizde ayrıcalıklı kullanıcılar (ör. bir sahip, denetleyiciler, ...) varsa, (1) her kullanıcının yalnızca yetkili eylemleri gerçekleştirebildiğinden ve (2) hiçbir kullanıcının daha ayrıcalıklı bir kullanıcının eylemlerini engelleyemediğinden emin olmalısınız.

  - Slither, Echidna ve hevm doğru erişim kontrollerini kontrol edebilir. Örneğin Slither, yalnızca beyaz listedeki işlevlerin onlyOwner değiştiricisinden yoksun olduğunu kontrol edebilir. Echidna ve hevm, yalnızca sözleşme belirli bir duruma ulaştığında verilen bir izin gibi daha karmaşık erişim kontrolleri için kullanışlıdır.

- **Aritmetik işlemler.** Aritmetik işlemlerin sağlamlığını kontrol etmek kritiktir. Solidity 0.8.0'dan bu yana, aritmetik [varsayılan olarak kontrol edilir](https://docs.soliditylang.org/en/latest/control-structures.html#checked-or-unchecked-arithmetic) ve taşma/alt taşma durumunda geri döner, ancak yine de her `unchecked` bloğunu gözden geçirmeli ve yuvarlama sorunları, hassasiyet kaybı ve sözleşmeyi tuzağa düşüren kusurlar dahil olmak üzere diğer aritmetik kusurları göz önünde bulundurmalısınız.

  - hevm ile sembolik yürütme buradaki en iyi seçimdir. Aritmetik, SMT çözücü kapsamı dışındaysa Echidna kullanılabilir.

- **Kalıtım doğruluğu.** Solidity sözleşmeleri büyük ölçüde çoklu kalıtıma dayanır. `super` çağrısı eksik olan bir gölgeleme işlevi ve yanlış yorumlanmış c3 doğrusallaştırma sırası gibi hatalar kolayca ortaya çıkabilir.

  - Slither, bu sorunların tespit edilmesini sağlayan araçtır.

- **Dış etkileşimler.** Sözleşmeler birbirleriyle etkileşime girer ve bazı dış sözleşmelere güvenilmemelidir. Örneğin, sözleşmeniz dış oracle'lara dayanıyorsa, mevcut oracle'ların yarısı tehlikeye girerse güvende kalır mı?

  - Echidna ve hevm, sözleşmelerinizle dış etkileşimleri test etmek için en iyi seçimdir. Güvenmediğiniz dış sözleşmelerin yerine geçmesi için sahte (mock) sözleşmeler kullanın.

- **Standartlara uygunluk.** Ethereum standartları (ör. ERC-20), tasarımlarında kusur geçmişine sahiptir. Üzerine inşa ettiğiniz standardın sınırlamalarının farkında olun.
  - Slither, Echidna ve hevm, belirli bir standarttan sapmaları tespit etmenize yardımcı olacaktır.

### Araç seçimi kopya kağıdı {#tool-selection-cheatsheet}

| Bileşen | Araçlar | Örnekler |
| ----------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Durum makinesi | Echidna, hevm | |
| Erişim kontrolü | Slither, Echidna, hevm | [Slither alıştırması 2](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise2.md), [Echidna alıştırması 2](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-2.md) |
| Aritmetik işlemler | hevm, Echidna | [Echidna alıştırması 1](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-1.md), [hevm Forge test öğreticisi](https://hevm.dev/std-test-tutorial.html) |
| Kalıtım doğruluğu | Slither | [Slither alıştırması 1](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise1.md) |
| Dış etkileşimler | Echidna, hevm | |
| Standartlara uygunluk | Slither, Echidna, hevm | [`slither-erc`](https://github.com/crytic/slither/wiki/ERC-Conformance) |

Hedeflerinize bağlı olarak diğer alanların da kontrol edilmesi gerekecektir, ancak bu kaba odak alanları herhangi bir akıllı sözleşme sistemi için iyi bir başlangıçtır.

Halka açık denetimlerimiz, doğrulanmış veya test edilmiş özelliklerin örneklerini içerir. Gerçek dünyadaki güvenlik özelliklerini incelemek için aşağıdaki raporların `Automated Testing and Verification` bölümlerini okumayı düşünün:

- [0x](https://github.com/trailofbits/publications/blob/master/reviews/0x-protocol.pdf)
- [Balancer](https://github.com/trailofbits/publications/blob/master/reviews/BalancerCore.pdf)
