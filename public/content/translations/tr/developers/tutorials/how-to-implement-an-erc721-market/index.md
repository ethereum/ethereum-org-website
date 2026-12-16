---
title: "Bir ERC-721 piyasası nasıl uygulanır"
description: "Tokenlaştırılmış öğeler merkeziyetsiz bir ilan panosunda nasıl satışa çıkarılır"
author: "Alberto Cuesta Cañada"
tags: ["akıllı sözleşmeler", "erc-721", "Solidity", "token'lar"]
skill: intermediate
breadcrumb: "ERC-721 piyasası"
lang: tr
published: 2020-03-19
source: Hackernoon
sourceUrl: https://hackernoon.com/how-to-implement-an-erc721-market-1e1a32j9
---

Bu makalede, Ethereum Blokzinciri için Craigslist'i nasıl kodlayacağınızı göstereceğim.

Gumtree, Ebay ve Craigslist'ten önce, ilan panoları çoğunlukla mantar veya kağıttan yapılırdı. Okul koridorlarında, gazetelerde, sokak lambalarında, vitrinlerde ilan panoları vardı.

İnternet ile her şey değişti. Belirli bir ilan panosunu görebilen insan sayısı katlanarak arttı. Bununla birlikte, temsil ettikleri piyasalar çok daha verimli hale geldi ve küresel boyuta ulaştı. Ebay, kökenleri bu fiziksel ilan panolarına dayanan devasa bir işletmedir.

Blokzincir ile bu piyasalar bir kez daha değişmeye hazırlanıyor, size nasıl olacağını göstereyim.

## Gelir elde etme {#monetization}

Herkese açık bir Blokzincir ilan panosunun iş modeli, Ebay ve benzerlerinin iş modelinden farklı olmalıdır.

İlk olarak, [merkeziyetsizlik açısı](/developers/docs/web2-vs-web3/) vardır. Mevcut platformların kendi sunucularını sürdürmeleri gerekir. Merkeziyetsiz bir platform kullanıcıları tarafından sürdürülür, bu nedenle çekirdek platformu çalıştırmanın maliyeti platform sahibi için sıfıra düşer.

Sonra, platforma erişim sağlayan web sitesi veya arayüz olan ön uç (front end) vardır. Burada birçok seçenek mevcuttur. Platform sahipleri erişimi kısıtlayabilir ve herkesi kendi arayüzlerini kullanmaya zorlayarak bir ücret talep edebilir. Platform sahipleri ayrıca erişimi açmaya (Güç Halka!) ve herkesin platform için arayüzler oluşturmasına izin vermeye karar verebilir. Veya sahipler bu uç noktaların ortasında herhangi bir yaklaşıma karar verebilir.

_Benden daha fazla vizyona sahip iş liderleri bundan nasıl gelir elde edeceklerini bileceklerdir. Tek gördüğüm, bunun mevcut durumdan farklı ve muhtemelen kârlı olduğu._

Ayrıca, otomasyon ve ödemeler açısı da vardır. Bazı şeyler bir ilan panosunda çok [etkili bir şekilde tokenlaştırılabilir](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s) ve alınıp satılabilir. Tokenlaştırılmış varlıklar bir Blokzincirde kolayca transfer edilir. Oldukça karmaşık ödeme yöntemleri bir Blokzincirde kolayca uygulanabilir.

Burada sadece bir iş fırsatı seziyorum. Çalıştırılacak sunucuları olmayan (her kullanıcının kendi işlemleri için Gaz ödediği) bir ilan panosu, her işleme dahil edilen karmaşık ödeme yollarıyla kolayca uygulanabilir. Eminim birisi bunu ne için kullanacağı konusunda bir fikir bulacaktır.

Ben sadece onu inşa etmekten mutluyum. Hadi koda bir göz atalım.

## Uygulama {#implementation}

Bu ilan panosunun orijinal kodu [HQ20/contracts](https://github.com/HQ20/contracts/tree/master/contracts/classifieds) deposunda bulunmaktadır. Bu depo artık sürdürülmemektedir: Solidity 0.6'yı hedefler ve mevcut OpenZeppelin Contracts ile derlenmez. Bunun yerine bu eğitimdeki parçaları referans olarak kullanın. Bunlar Solidity 0.8 ve [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/5.x/) v5 için güncellenmiştir ve bir araya getirildiklerinde tam sözleşmeyi oluştururlar. Kodun denetlenmediğini ve içine para koymadan önce kendi durum tespitinizi yapmanız gerektiğini unutmayın.

Sözleşme, içe aktarmaları, ticaret durumu değişikliklerini günlüğe kaydetmek için bir olay ve birlikte çalıştığı iki Token'a yapılan referanslarla başlar. Bu eğitimin geri kalanındaki yapı (struct), eşleme (mapping), kurucu ve işlevlerin tümü sözleşme gövdesinin içine girer.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {IERC721} from "@openzeppelin/contracts/token/ERC721/IERC721.sol";

contract Classifieds {
  using SafeERC20 for IERC20;

  event TradeStatusChange(uint256 ad, bytes32 status);

  IERC20 currencyToken;
  IERC721 itemToken;
  uint256 tradeCounter;

  // Bu öğreticinin geri kalanındaki kod buraya gelecek
}
```

Panonun temelleri karmaşık değildir. Panodaki tüm ilanlar sadece birkaç alanı olan bir yapı (struct) olacaktır:

```solidity
struct Trade {
  address poster;
  uint256 item;
  uint256 price;
  bytes32 status; // Açık, Yürütüldü, İptal Edildi
}
```

Yani ilanı veren biri var. Satılık bir ürün. Ürün için bir fiyat. Açık, yürütülmüş veya iptal edilmiş olabilen ticaretin durumu.

Tüm bu ticaretler bir eşlemede (mapping) tutulacaktır. Çünkü Solidity'deki her şey bir eşleme gibi görünüyor. Ayrıca kullanışlı olduğu için.

```solidity
mapping(uint256 => Trade) public trades;
```

Bir eşleme kullanmak, sadece her ilan için yayınlamadan önce bir kimlik (id) bulmamız gerektiği ve üzerinde işlem yapabilmemiz için bir ilanın kimliğini bilmemiz gerekeceği anlamına gelir. Akıllı sözleşmede veya ön uçta bununla başa çıkmanın birden fazla yolu vardır. Bazı ipuçlarına ihtiyacınız varsa lütfen sorun.

Sırada, uğraştığımız bu öğelerin ne olduğu ve işlem için ödeme yapmak üzere kullanılan bu para biriminin ne olduğu sorusu geliyor.

Öğeler için, sadece [ERC-721](https://docs.openzeppelin.com/contracts/5.x/api/token/erc721) arayüzünü uygulamalarını isteyeceğiz, ki bu [en iyi dijital varlıklarla çalışmasına](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s) rağmen, aslında gerçek dünya öğelerini bir Blokzincirde temsil etmenin bir yoludur. Kurucuda kendi ERC-721 sözleşmemizi belirteceğiz, bu da ilan panomuzdaki herhangi bir varlığın önceden tokenlaştırılmış olması gerektiği anlamına gelir.

Ödemeler için de benzer bir şey yapacağız. Çoğu Blokzincir projesi kendi [ERC-20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20) kripto parasını tanımlar. Diğerleri ise DAI gibi ana akım bir kripto para kullanmayı tercih eder. Bu ilan panosunda, sadece oluşturma aşamasında para biriminizin ne olacağına karar vermeniz gerekir. Kolay.

Her ERC-20 Token'ı bir transfer başarısız olduğunda geri alım (revert) yapmaz. Bazıları bunun yerine `false` döndürür ve bu dönüş değerini görmezden gelen bir sözleşme, ödeme almadan bir öğeyi teslim edebilir. Bu nedenle sözleşme, başarısız olan herhangi bir transferde geri alım yapan OpenZeppelin'in [`SafeERC20`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) sarmalayıcısını kullanır.

```solidity
constructor (
  address _currencyTokenAddress, address _itemTokenAddress
) {
  currencyToken = IERC20(_currencyTokenAddress);
  itemToken = IERC721(_itemTokenAddress);
  tradeCounter = 0;
}
```

Oraya yaklaşıyoruz. İlanlarımız, ticaret için öğelerimiz ve ödemeler için bir para birimimiz var. Bir ilan vermek, hem ona sahip olduğunuzu hem de muhtemelen farklı bir panoda iki kez yayınlamadığınızı göstermek için bir öğeyi emanete (escrow) koymak anlamına gelir.

Aşağıdaki kod tam olarak bunu yapar. Öğeyi emanete koyar, ilanı oluşturur, bazı temizlik işlerini yapar. Emanete transferin başarılı olması için, satıcının önce ERC-721 sözleşmesinde `approve(classifiedsAddress, itemId)` (veya `setApprovalForAll`) çağrısı yaparak `Classifieds` sözleşmesinin öğeyi taşımasına izin vermesi gerekir.

```solidity
function openTrade(uint256 _item, uint256 _price)
  public
{
  itemToken.transferFrom(msg.sender, address(this), _item);
  trades[tradeCounter] = Trade({
    poster: msg.sender,
    item: _item,
    price: _price,
    status: "Open"
  });
  tradeCounter += 1;
  emit TradeStatusChange(tradeCounter - 1, "Open");
}
```

Ticareti kabul etmek, bir ilan (ticaret) seçmek, fiyatı ödemek ve öğeyi almak anlamına gelir. Aşağıdaki kod bir ticareti alır. Kullanılabilir olup olmadığını kontrol eder. İlanı günceller. Öğenin ödemesini yapar. Öğeyi alır. İlan, herhangi bir Token hareket etmeden önce yürütüldü olarak işaretlenir, böylece sözleşmeye geri çağrı yapan bir Token aynı ticareti iki kez yürütemez. `executeTrade` çağrısı yapmadan önce alıcı, `Classifieds` sözleşmesine para birimi Token'ından en az `price` harcaması için `approve` ile izin vermelidir.

```solidity
function executeTrade(uint256 _trade)
  public
{
  Trade memory trade = trades[_trade];
  require(trade.status == "Open", "Trade is not Open.");
  trades[_trade].status = "Executed";
  currencyToken.safeTransferFrom(msg.sender, trade.poster, trade.price);
  itemToken.transferFrom(address(this), msg.sender, trade.item);
  emit TradeStatusChange(_trade, "Executed");
}
```

Son olarak, satıcıların bir alıcı kabul etmeden önce ticaretten vazgeçmeleri için bir seçeneğimiz var. Bazı modellerde, ilanlar süresi dolmadan önce belirli bir süre yayında kalır. Piyasanızın tasarımına bağlı olarak seçim sizin.

Kod, bir ticareti yürütmek için kullanılana çok benzer, tek fark el değiştiren bir para birimi olmaması ve öğenin ilanı verene geri dönmesidir.

```solidity
function cancelTrade(uint256 _trade)
  public
{
  Trade memory trade = trades[_trade];
  require(
    msg.sender == trade.poster,
    "Trade can be cancelled only by poster."
  );
  require(trade.status == "Open", "Trade is not Open.");
  trades[_trade].status = "Cancelled";
  itemToken.transferFrom(address(this), trade.poster, trade.item);
  emit TradeStatusChange(_trade, "Cancelled");
}
```

İşte bu kadar. Uygulamanın sonuna geldiniz. Bazı iş konseptlerinin kodla ifade edildiğinde ne kadar kompakt olduğu oldukça şaşırtıcıdır ve bu da o durumlardan biridir. Bir araya getirildiğinde, yukarıdaki parçalar tam sözleşmeyi oluşturur.

## Sonuç {#conclusion}

İlan panoları, internet ile devasa bir şekilde ölçeklenen ve birkaç tekelci kazananı olan son derece popüler bir iş modeli haline gelen yaygın bir piyasa yapılandırmasıdır.

İlan panoları aynı zamanda, mevcut devlere meydan okumayı mümkün kılacak çok özel özelliklerle bir blokzincir ortamında kopyalanması kolay bir araçtır.

Bu makalede, bir ilan panosu işinin ticari gerçekliği ile teknolojik uygulama arasında bir köprü kurmaya çalıştım. Bu bilgi, doğru becerilere sahipseniz bir vizyon ve uygulama için bir yol haritası oluşturmanıza yardımcı olacaktır.

Her zaman olduğu gibi, eğlenceli bir şeyler inşa etmek istiyorsanız ve biraz tavsiye isterseniz, lütfen [bana yazın](https://github.com/alcueca)! Yardımcı olmaktan her zaman mutluluk duyarım.
