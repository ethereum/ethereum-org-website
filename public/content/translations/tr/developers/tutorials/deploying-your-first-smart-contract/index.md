---
title: "İlk akıllı sözleşmenizi dağıtmak"
description: "Remix'te simüle edilmiş bir Ethereum blokzincirinde ilk akıllı sözleşmenizi dağıtmaya giriş"
author: "jdourlens"
tags: ["akıllı sözleşmeler", "Remix", "Solidity", "dağıtmak"]
skill: beginner
breadcrumb: "İlk sözleşmeyi dağıt"
lang: tr
published: 2020-04-03
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Sanırım siz de Ethereum blokzincirinde ilk [akıllı sözleşmenizi](/developers/docs/smart-contracts/) [dağıtmak](/developers/docs/smart-contracts/deploying/) ve onunla etkileşime geçmek için bizim kadar heyecanlısınız.

Endişelenmeyin, bu ilk akıllı sözleşmemiz olduğu için onu tarayıcınızın içinde çalışan simüle edilmiş bir blokzincirinde dağıtacağız, böylece dağıtmak ve onunla dilediğiniz kadar oynamak size hiçbir şeye mal olmayacak. Bu gerçek bir [ağ](/developers/docs/networks/) değildir: orada yaptığınız hiçbir şey başka kimseyle paylaşılmaz.

## Sözleşmemizi yazmak {#writing-our-contract}

İlk adım [Remix'i ziyaret etmek](https://remix.ethereum.org/) ve yeni bir dosya oluşturmaktır. Remix arayüzünün sol üst kısmında yeni bir dosya ekleyin ve istediğiniz dosya adını girin.

![Remix arayüzünde yeni bir dosya ekleme](./remix.png)

Yeni dosyaya aşağıdaki kodu yapıştıracağız.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {

    // Sayım sayısını tutmak için unsigned int türünde public değişken
    uint256 public count = 0;

    // Sayacımızı artıran fonksiyon
    function increment() public {
        count += 1;
    }

    // Sayım değerini almak için gerekli olmayan getter
    function getCount() public view returns (uint256) {
        return count;
    }

}
```

Eğer programlamaya alışkınsanız bu programın ne yaptığını kolayca tahmin edebilirsiniz. İşte satır satır bir açıklama:

- 4. Satır: `Counter` adında bir sözleşme tanımlıyoruz.
- 7. Satır: Sözleşmemiz, 0'dan başlayan `count` adında bir işaretsiz tam sayı (unsigned integer) depolar.
- 10. Satır: İlk işlev sözleşmenin durumunu değiştirecek ve `count` değişkenimizi artıracaktır (`increment()`).
- 15. Satır: İkinci işlev, `count` değişkeninin değerini akıllı sözleşmenin dışından okuyabilmek için sadece bir alıcıdır (getter). `count` değişkenimizi public (genel) olarak tanımladığımız için bunun gerekli olmadığını, ancak bir örnek olarak gösterildiğini unutmayın.

İlk basit akıllı sözleşmemiz için hepsi bu kadar. Bildiğiniz gibi, Java veya C++ gibi NNY (Nesne Yönelimli Programlama) dillerindeki bir sınıfa benziyor. Artık sözleşmemizle oynama zamanı.

## Sözleşmemizi dağıtmak {#deploying-our-contract}

İlk akıllı sözleşmemizi yazdığımıza göre, şimdi onunla oynayabilmek için onu blokzincirine dağıtacağız.

[Akıllı sözleşmeyi blokzincirinde dağıtmak](/developers/docs/smart-contracts/deploying/), aslında sadece derlenmiş akıllı sözleşmenin kodunu içeren bir işlemi herhangi bir alıcı belirtmeden göndermektir.

Önce sol taraftaki derleme (compile) simgesine tıklayarak [sözleşmeyi derleyeceğiz](/developers/docs/smart-contracts/compiling/):

![Remix araç çubuğundaki derleme simgesi](./remix-compile-button.png)

Ardından derleme düğmesine tıklayın:

![Remix Solidity derleyicisindeki derleme düğmesi](./remix-compile.png)

Metin düzenleyicide içeriği kaydettiğinizde sözleşmenin her zaman derlenmesi için "Auto compile" (Otomatik derle) seçeneğini seçebilirsiniz.

Ardından "deploy and run transactions" (işlemleri dağıt ve çalıştır) ekranına gidin:

![Remix araç çubuğundaki dağıtma simgesi](./remix-deploy.png)

"deploy and run transactions" ekranına geldiğinizde, sözleşme adınızın göründüğünü iki kez kontrol edin ve Deploy (Dağıt) düğmesine tıklayın. Panelin üst kısmında görebileceğiniz gibi, mevcut ortam "Remix VM"dir (ardından bir ağ yükseltmesinin adı gelir, örneğin "Remix VM (Fusaka)"). Bu, daha hızlı ve herhangi bir ücret ödemeden test yapabilmek için akıllı sözleşmemizi tarayıcınızda simüle edilen bir blokzincirinde dağıtacağımız ve onunla etkileşime gireceğimiz anlamına gelir. Test ağı gibi gerçek bir ağa dağıtmak için, örneğin bir tarayıcı cüzdanı gibi farklı bir ortam seçmeniz gerekir.

![Remix Solidity derleyicisindeki dağıtma düğmesi](./remix-deploy-button.png)

"Deploy" düğmesine tıkladığınızda, sözleşmenizin alt kısımda göründüğünü göreceksiniz. Sözleşmemizin içeriğini görmek için soldaki oka tıklayarak genişletin. Bu bizim `count` değişkenimiz, `increment()` işlevimiz ve alıcı (getter) `getCount()` işlevimizdir.

`count` veya `getCount` düğmesine tıklarsanız, sözleşmenin `count` değişkeninin içeriğini alacak ve görüntüleyecektir. Henüz `increment` işlevini çağırmadığımız için 0 görüntülenmelidir.

![Remix Solidity derleyicisindeki işlev düğmesi](./remix-function-button.png)

Şimdi düğmeye tıklayarak `increment` işlevini çağıralım. Yapılan işlemlerin günlüklerinin pencerenin alt kısmında göründüğünü göreceksiniz. Verileri almak için düğmeye bastığınızda günlüklerin `increment` düğmesine basmanıza kıyasla farklı olduğunu göreceksiniz. Bunun nedeni, blokzincirindeki verileri okumanın herhangi bir işlem (yazma) veya ücret gerektirmemesidir. Çünkü yalnızca blokzincirinin durumunu değiştirmek bir işlem yapmayı gerektirir:

![İşlemlerin bir günlüğü](./transaction-log.png)

`increment()` işlevimizi çağırmak için bir işlem oluşturacak olan increment (artırma) düğmesine bastıktan sonra, count veya getCount düğmelerine tekrar tıklarsak, count değişkeninin 0'dan büyük olmasıyla akıllı sözleşmemizin yeni güncellenmiş durumunu okuyacağız.

![Akıllı sözleşmenin yeni güncellenmiş durumu](./updated-state.png)

Bir sonraki eğitimde, [akıllı sözleşmelerinize nasıl olaylar ekleyebileceğinizi](/developers/tutorials/logging-events-smart-contracts/) ele alacağız. Olayları günlüğe kaydetmek, akıllı sözleşmenizde hata ayıklamanın ve bir işlevi çağırırken neler olduğunu anlamanın uygun bir yoludur.
