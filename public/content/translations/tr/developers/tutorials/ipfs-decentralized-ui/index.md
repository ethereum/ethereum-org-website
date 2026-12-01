---
title: "Merkeziyetsiz kullanıcı arayüzleri için IPFS"
description: "Bu eğitim, okuyucuya bir dapp'in kullanıcı arayüzünü depolamak için IPFS'nin nasıl kullanılacağını öğretir. Uygulamanın verileri ve iş mantığı merkeziyetsiz olsa da, sansüre dirençli bir kullanıcı arayüzü olmadan kullanıcılar uygulamaya erişimlerini yine de kaybedebilirler."
author: Ori Pomerantz
tags:
  - ipfs
  - dapps
  - ön yüz
skill: beginner
breadcrumb: "Dapp arayüzleri için IPFS"
lang: tr
published: 2024-06-29
---

İnanılmaz yeni bir dapp yazdınız. Hatta bunun için bir [kullanıcı arayüzü](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/) bile yazdınız. Ancak şimdi birisinin, buluttaki tek bir sunucudan ibaret olan kullanıcı arayüzünüzü çökerterek onu sansürlemeye çalışacağından korkuyorsunuz. Bu eğitimde, kullanıcı arayüzünüzü **[gezegenler arası dosya sistemine (IPFS)](https://docs.ipfs.tech/)** koyarak sansürden nasıl kaçınacağınızı öğreneceksiniz; böylece ilgilenen herkes gelecekteki erişim için onu bir sunucuya sabitleyebilecektir.

Tüm işi yapması için üçüncü taraf bir barındırma hizmeti kullanabilirsiniz. Bu eğitim, daha fazla iş olsa bile ne yaptıklarını anlayacak kadarını yapmak isteyen kişiler içindir.

## Yerel olarak başlama {#getting-started-locally}

Birden fazla [üçüncü taraf IPFS sağlayıcısı](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service) vardır, ancak test için IPFS'yi yerel olarak çalıştırarak başlamak en iyisidir.

1. [IPFS kullanıcı arayüzünü](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions) yükleyin.

2. Web sitenizi içeren bir dizin oluşturun. [Vite](https://vite.dev/) kullanıyorsanız, siteyi göreceli varlık yollarıyla derleyin. Ağ geçitleri sitenizi `/ipfs/<CID>/` altında sunar, bu nedenle varsayılan mutlak yollar (`/assets/...`) yüklenmez. Vite projenizde şu komutu çalıştırın:

   ```sh
   pnpm vite build --base=./
   ```

   Çıktı `dist` dizinindedir. Alternatif olarak, `vite.config.ts` içinde `base: './'` ayarlayın.

3. IPFS Desktop'ta **Import > Folder** (İçe Aktar > Klasör) seçeneğine tıklayın ve önceki adımda oluşturduğunuz dizini seçin.

4. Yeni yüklediğiniz klasörü seçin ve **Rename** (Yeniden Adlandır) seçeneğine tıklayın. Daha anlamlı bir isim verin.

5. Tekrar seçin ve **Share link** (Bağlantıyı paylaş) seçeneğine tıklayın. URL'yi panoya kopyalayın. Bağlantı `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ` benzeri olacaktır. `ipfs.io` gibi genel ağ geçitleri hız sınırlamalıdır ve bazı içerikleri engelleyebilir, bu nedenle test için yerel ağ geçidinizi kullanın.

6. **Status** (Durum) seçeneğine tıklayın. Ağ geçidi adresini görmek için **Advanced** (Gelişmiş) sekmesini genişletin. Örneğin, benim sistemimde adres `http://127.0.0.1:8080` şeklindedir.

7. Adresinizi bulmak için bağlantı adımındaki yolu ağ geçidi adresiyle birleştirin. Örneğin, yukarıdaki örnek için URL `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ` şeklindedir. Sitenizi görmek için bu URL'yi bir tarayıcıda açın.

## Yükleme {#uploading}

Artık dosyaları yerel olarak sunmak için IPFS'yi kullanabilirsiniz, ki bu pek heyecan verici değildir. Bir sonraki adım, çevrim dışıyken bunları dünyanın kullanımına sunmaktır.

Bir dizi iyi bilinen [sabitleme hizmeti (pinning service)](https://docs.ipfs.tech/concepts/persistence/#pinning-services) vardır. Bunlardan birini seçin. Hangi hizmeti kullanırsanız kullanın, bir hesap oluşturmanız ve IPFS masaüstünüzdeki **içerik tanımlayıcısını (CID)** sağlamanız gerekir.

Kişisel olarak, [4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides)'in kullanımını en kolayı buldum. İşte bunun için talimatlar:

1. [Kontrol paneline](https://dashboard.4everland.org/overview) gidin ve cüzdanınızla giriş yapın.

2. Sol kenar çubuğunda **Storage > 4EVER Pin** seçeneğine tıklayın.

3. **Upload > Selected CID** seçeneğine tıklayın. İçeriğinize bir isim verin ve IPFS masaüstünden CID'yi sağlayın. Bir CID, `Qm` ile başlayan bir sürüm 0 CID (örneğin, `QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`) veya genellikle `bafy` ile başlayan bir [sürüm 1 CID](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1) (örneğin, `bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`) olabilir.

4. Başlangıç durumu **Queued** (Kuyrukta) şeklindedir. **Pinned** (Sabitlendi) olarak değişene kadar yeniden yükleyin.

5. Bağlantıyı almak için CID'nize tıklayın. Uygulamamı [buradan](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/) görebilirsiniz.

6. Ücretsiz hesapların sınırlı depolama alanı ve sabitleme süresi vardır. Mevcut koşullar için [4EVERLAND fiyatlandırmasını](https://docs.4everland.org/get-started/billing-and-pricing) kontrol edin.

## IPFS'den kullanma {#using-from-ipfs}

Bu noktada, IPFS içeriğinizi sunan merkezi bir ağ geçidine giden bir bağlantınız var. Kısacası, kullanıcı arayüzünüz biraz daha güvenli olabilir ancak yine de sansüre dirençli değildir. Gerçek sansür direnci için kullanıcıların IPFS'yi [doğrudan bir tarayıcıdan](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites) kullanması gerekir.

Bunu yükledikten (ve masaüstü IPFS çalıştıktan) sonra, herhangi bir ağ geçidinde (örneğin, `http://127.0.0.1:8080/ipfs/<CID>`) `/ipfs/<CID>` adresine gidebilirsiniz ve bu içeriği merkeziyetsiz bir şekilde sunulmuş olarak alırsınız.

## Dezavantajlar {#drawbacks}

IPFS dosyalarını güvenilir bir şekilde silemezsiniz, bu nedenle kullanıcı arayüzünüzü değiştirdiğiniz sürece, onu merkezi bırakmak veya IPFS üzerinde değiştirilebilirlik sağlayan bir sistem olan [gezegenler arası isim sistemini (IPNS)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs) kullanmak muhtemelen en iyisidir. Elbette, değiştirilebilir olan her şey sansürlenebilir; IPNS durumunda bu, karşılık geldiği özel anahtara sahip kişiye baskı yapılarak gerçekleştirilebilir.

Ek olarak, bazı paketlerin IPFS ile sorunu vardır, bu nedenle web siteniz çok karmaşıksa bu iyi bir çözüm olmayabilir. Ve elbette, sunucu entegrasyonuna dayanan hiçbir şey sadece istemci tarafının IPFS'de olmasıyla merkeziyetsizleştirilemez.

## ENS aracılığıyla keşfedilebilirlik {#discoverability}

Bir ENS adının (vitalik.eth gibi) [içerik hash'ini](https://docs.ens.domains/ensip/7) IPFS CID'nize ayarlayabilirsiniz. Kullanıcılar daha sonra sitenize [eth.limo](https://eth.limo/) gibi ENS uyumlu bir ağ geçidi aracılığıyla (örneğin, `https://vitalik.eth.limo`) veya doğrudan ENS adlarını çözümleyen tarayıcılarda ulaşabilirler. İçerik hash'ini güncellemenin bir zincir içi işlem olduğunu unutmayın, bu nedenle kullanıcı arayüzünüzün her yeni sürümü için bir tane gerekir.

## Sonuç {#conclusion}

Tıpkı Ethereum'un dapp'inizin veritabanı ve iş mantığı yönlerini merkeziyetsizleştirmenize izin vermesi gibi, IPFS de kullanıcı arayüzünü merkeziyetsizleştirmenize olanak tanır. Bu, dapp'inize yönelik bir saldırı vektörünü daha kapatmanızı sağlar.

[Çalışmalarımın daha fazlası için buraya bakın](https://cryptodocguy.pro/).
