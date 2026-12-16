---
title: "Bir EIP-7702 yetki devri nasıl kontrol edilir ve kaldırılır"
description: "EIP-7702 yetki devirleri için adım adım rehber: Ethereum hesabınızın bir akıllı sözleşme kodu çalıştırıp çalıştırmadığını kontrol edin, güvenli olup olmadığına karar verin ve kaldırın."
lang: tr
---

Mayıs 2025'teki [Pectra yükseltmesinden](/roadmap/pectra/) bu yana, sıradan bir Ethereum hesabı davranışını bir [akıllı sözleşmeye](/glossary/#smart-contract) devredebilir. Buna **EIP-7702 yetki devri** denir. Cüzdanlar bunu, birkaç eylemi tek bir işlemde toplu işleme veya [Gaz](/glossary/#gas) ücretinizi başkasının ödemesine izin verme gibi faydalı özellikler için kullanır. Ancak tek bir imza, bir sözleşmeye hesabınızdaki her şey üzerinde kontrol de verebilir.

Bu rehber, hesabınızda bir yetki devri olup olmadığını nasıl kontrol edeceğinizi, bunun beklediğiniz bir şey olup olmadığına nasıl karar vereceğinizi ve onu nasıl kaldıracağınızı gösterir.

## Yetki devri aslında nedir {#what-a-delegation-is}

Bunu bir vekaletname gibi düşünün. Hesabınız adresini, bakiyesini ve özel anahtarını korur, ancak ne zaman çağrılsa veya ETH alsa, yetki devrettiğiniz sözleşmenin kodunu çalıştırır.

Baştan bilinmesi gereken üç şey vardır:

- **Yerinde kalır.** Bir yetki devrinin süresi dolmaz. Siz onu değiştirene veya temizleyene kadar kalır.
- **Birden fazla ağda geçerli olabilir.** Bazı yetki devirleri, yalnızca kullandığınız ağda değil, EIP-7702'yi destekleyen her ağda çalışacak şekilde imzalanır.
- **Özel anahtarınız hâlâ çalışır.** Yetki devretmek sizi dışarıda bırakmaz. Anahtarınız, başkasının eline geçmediği sürece yetki devrini hâlâ değiştirebilir veya temizleyebilir.

## 1. Adım: Hesabınızı kontrol edin {#step-1-check-your-account}

1. Adresinizi [Blockscout](https://eth.blockscout.com/) veya [Etherscan](https://etherscan.io/) gibi bir blok gezgininde arayın. [Revoke.cash](https://revoke.cash/) de "Delegations" (Yetki Devirleri) sekmesinde birçok ağdaki yetki devirlerini listeler, ancak bunları kaldıramaz.
2. Adres sayfasında, yetki devredilmiş bir adresi veya "EIP-7702"yi gösteren bir satır arayın. Eğer oradaysa, hesabınız yetki devretmiştir ve gösterilen isim veya adres, hesabınızın şu anda çalıştırdığı sözleşmedir.
3. **Bunu kullandığınız her ağda tekrarlayın**, şu anda bakiyenizin boş olduğu ağlar da dâhil. Oradaki bir yetki devri, bir sonraki göndereceğiniz her şeyi alabilir. Bir ağdaki yetki devri, başka bir ağın gezgininde görünmez.

Eğer bir yetki devri yoksa, o ağda kaldırılacak bir şey de yoktur.

Eğer bir gezginin etiketlerine güvenmemeyi tercih ederseniz: yetki devredilmiş bir hesabın kodu 23 bayt uzunluğundadır, `0xef0100` ve ardından yetki devrettiği sözleşmenin 20 baytlık adresi gelir. Yetki devri olmayan normal bir hesabın hiçbir kodu yoktur. Geliştiriciler bu kodu doğrudan [`eth_getCode`](/developers/docs/apis/json-rpc/#eth-getcode) JSON-RPC yöntemiyle okuyabilirler.

## 2. Adım: Bunu bekleyip beklemediğinize karar verin {#step-2-decide-whether-you-expect-it}

Kendinize sorun:

- **Cüzdanınızda bilerek bir "akıllı hesap" özelliği açtınız mı?** Eğer öyleyse, cüzdanınız kurduğu sözleşmeyi tanımalıdır.
- **Gezgin onu cüzdanınızın adıyla mı adlandırıyor?** Gezginler yaygın cüzdan sözleşmelerini isme göre etiketler. Cüzdanınızla eşleşen bir isim iyiye işarettir. İsimsiz veya doğrulanmamış bir sözleşme ise iyiye işaret değildir. ethereum.org ayrıca denetlenmiş [bilinen uygulamaların](/roadmap/pectra/7702/#known-implementations) kısa bir listesini tutar.
- **Bir web sitesi sizden bunu imzalamanızı istedi mi?** EIP-7702 standardı kapsamında, uygulamaların sizden bir yetki devri imzalamanızı istememesi ve cüzdanların da buna izin vermemesi gerekir. Bunu isteyen bir web sitesi tehlike işaretidir.

Her yetki devri, özel anahtarınızın imzasını gerektirir. Sözleşmeyi tanımıyorsanız ve onu cüzdanınız aracılığıyla kurmadıysanız, ya ne olduğunu fark etmeden bir şey imzaladınız ya da anahtarınız başkasının elinde demektir. **İkinci ihtimali göz ardı edemiyorsanız, doğrudan 4. Adıma gidin.** Bir saldırgan hâlâ anahtarınıza sahipken yetki devrini kaldırmak işe yaramayacaktır.

## 3. Adım: Yetki devrini kaldırın {#step-3-remove-the-delegation}

**Sıfır adresini** (`0x0000000000000000000000000000000000000000`) işaret eden yeni bir tane imzalayarak bir yetki devrini kaldırırsınız. Bu, hesabınızın kodunu temizler ve onu tekrar düz bir hesap hâline getirir.

1. **Cüzdanınızdaki seçeneği kullanın.** Bazı cüzdanlar buna "yetki devrini kaldır", "iptal et" veya "standart bir hesaba geç" der. Eğer sizinki bunu sunmuyorsa, cüzdan sağlayıcınıza sorun. Bir yetki devrini yalnızca cüzdanınızın içinden kaldırın: imza isteyerek bunu yapmayı teklif eden bir web sitesi dolandırıcılıktır.
2. **Ücreti ödemek için ele geçirilmiş bir hesaba para yüklemeyin.** Kötü niyetli bir temsilci sözleşmesi, hesabınız her ETH aldığında çalışır, bu nedenle o ETH'yi hemen alacak şekilde yazılmış olabilir. Hesabın ücret için hiç ETH'si yoksa ve güvenli bir şekilde ekleyemiyorsanız, onu kaybedilmiş olarak kabul edin ve 4. Adıma gidin.
3. **İşe yaradığını onaylayın.** Adresinizi tekrar arayın. Yetki devredilen adres gitmiş olmalıdır.
4. **Etkilenen her ağda tekrarlayın.**

## 4. Adım: Kaldırmak yeterli olmadığında {#step-4-when-removing-it-isnt-enough}

Bir yetki devrini kaldırmak yalnızca yetki devrini düzeltir. Aşağıdaki durumlarda fonlarınızı **yeni bir kurtarma ifadesine sahip yeni bir cüzdana** taşıyın:

- bu yetki devrini kuracak herhangi bir şey imzaladığınızı hatırlamıyorsanız,
- kurtarma ifadenizi veya özel anahtarınızı herhangi bir web sitesine veya uygulamaya yazdıysanız,
- yetki devri gittikten sonra fonlar hesabınızdan çıkmaya devam ediyorsa veya
- yetki devrini kaldıramıyorsanız.

Ardından, [akıllı sözleşme erişiminin nasıl iptal edileceğine](/guides/how-to-revoke-token-access/) dair rehberimizi kullanarak eski hesabınızı Token onayları için de kontrol edin.

## Gelecekte bundan nasıl kaçınılır {#how-to-avoid-this}

- **Bir web sitesinin istediği bir yetki devrini asla imzalamayın.** Bunun yerine cüzdanınızın kendi akıllı hesap özelliklerini kullanın.
- **Her imza isteğini okuyun.** Cüzdanınız tanımadığınız bir sözleşme gösteriyorsa veya hesabınızın kodunu değiştirdiğinizi söylüyorsa, durun.
- **Büyük miktarlar için bir donanım cüzdanı kullanın.** ethereum.org'un [donanım cüzdanı yönergeleri](/roadmap/pectra/7702/#hardware-wallet-guidelines), donanım cüzdanlarının keyfi yetki devrine izin vermemesi ve güvenilir temsilci sözleşmelerinin bir listesini kullanması gerektiğini belirtir.

<br />

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
<div>Daha fazlasını öğrenmek ister misiniz?</div>
<ButtonLink href="/guides/">
Diğer rehberlerimize göz atın
</ButtonLink>
</AlertContent>
</Alert>

## Sıkça sorulan sorular {#frequently-asked-questions}

### Bir yetki devrini kaldırmak paraya mal olur mu? {#does-removing-a-delegation-cost-money}

Evet, her işlem gibi küçük bir ağ ücreti vardır. İşlemi kim gönderirse o öder.

### Bir yetki devrini kaldırmak Token'larımı veya NFT'lerimi etkiler mi? {#will-removing-a-delegation-affect-my-assets}

Hayır. Varlıklarınız hesabınızda kalır. Yalnızca yetki devredilen sözleşmenin sağladığı özellikleri kaybedersiniz.

### Yetki devrini kaldırdım. Hâlâ Token onaylarını iptal etmem gerekiyor mu? {#do-i-still-need-to-revoke-approvals}

Muhtemelen. Bir yetki devri ve bir Token onayı farklı şeylerdir, bu yüzden her ikisini de kontrol edin.

### Birisi imzam olmadan hesabıma yetki devredebilir mi? {#can-someone-delegate-without-my-signature}

Hayır. Her yetki devri hesabınızın özel anahtarıyla imzalanmalıdır. Beklemediğiniz bir tane bulursanız, ya ne olduğunu fark etmeden bir şey imzaladınız ya da anahtarınız açığa çıkmıştır.
