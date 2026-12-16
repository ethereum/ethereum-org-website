---
title: "IPFS para interfaces de usuário descentralizadas"
description: "Este tutorial ensina o leitor a usar o IPFS para armazenar a interface de usuário de um dapp. Embora os dados e a lógica de negócios do aplicativo sejam descentralizados, sem uma interface de usuário resistente à censura, os usuários podem perder o acesso a ele de qualquer maneira."
author: Ori Pomerantz
tags: ["ipfs", "dapps", "frontend"]
skill: beginner
breadcrumb: "IPFS para interfaces de usuário de dapps"
lang: pt-br
published: 2024-06-29
---

Você escreveu um novo dapp incrível. Você até escreveu uma [interface de usuário](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/) para ele. Mas agora você tem medo de que alguém tente censurá-lo derrubando sua interface de usuário, que é apenas um servidor na nuvem. Neste tutorial, você aprende como evitar a censura colocando sua interface de usuário no **[sistema de arquivos interplanetário (IPFS)](https://docs.ipfs.tech/)** para que qualquer pessoa interessada possa fixá-la em um servidor para acesso futuro.

Você poderia usar um serviço de hospedagem de terceiros para fazer todo o trabalho. Este tutorial é para pessoas que querem fazer o suficiente para entender o que estão fazendo, mesmo que dê mais trabalho.

## Começando localmente {#getting-started-locally}

Existem vários [provedores de IPFS de terceiros](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service), mas é melhor começar executando o IPFS localmente para testes.

1. Instale a [interface de usuário do IPFS](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions).

2. Crie um diretório com o seu site. Se você estiver usando o [Vite](https://vite.dev/), compile o site com caminhos de ativos relativos. Os gateways servem o seu site em `/ipfs/<CID>/`, então os caminhos absolutos padrão (`/assets/...`) não carregariam. Execute este comando no seu projeto Vite:

   ```sh
   pnpm vite build --base=./
   ```

   A saída está no diretório `dist`. Alternativamente, defina `base: './'` em `vite.config.ts`.

3. No IPFS Desktop, clique em **Import > Folder** (Importar > Pasta) e selecione o diretório que você criou no passo anterior.

4. Selecione a pasta que você acabou de enviar e clique em **Rename** (Renomear). Dê a ela um nome mais significativo.

5. Selecione-a novamente e clique em **Share link** (Compartilhar link). Copie a URL para a área de transferência. O link seria semelhante a `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Gateways públicos como `ipfs.io` têm limite de taxa e podem bloquear alguns conteúdos, então use o seu gateway local para testes.

6. Clique em **Status**. Expanda a aba **Advanced** (Avançado) para ver o endereço do gateway. Por exemplo, no meu sistema o endereço é `http://127.0.0.1:8080`.

7. Combine o caminho do passo do link com o endereço do gateway para encontrar o seu endereço. Por exemplo, para o exemplo acima, a URL é `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Abra essa URL em um navegador para ver o seu site.

## Enviando {#uploading}

Então agora você pode usar o IPFS para servir arquivos localmente, o que não é muito empolgante. O próximo passo é torná-los disponíveis para o mundo quando você estiver offline.

Existem vários [serviços de fixação (pinning)](https://docs.ipfs.tech/concepts/persistence/#pinning-services) bem conhecidos. Escolha um deles. Qualquer que seja o serviço que você usar, você precisa criar uma conta e fornecer a ele o **identificador de conteúdo (CID)** no seu IPFS desktop.

Pessoalmente, achei o [4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides) o mais fácil de usar. Aqui estão as instruções para ele:

1. Navegue até [o painel](https://dashboard.4everland.org/overview) e faça login com a sua carteira.

2. Na barra lateral esquerda, clique em **Storage > 4EVER Pin**.

3. Clique em **Upload > Selected CID**. Dê um nome ao seu conteúdo e forneça o CID do IPFS desktop. Um CID é um CID versão 0, que começa com `Qm` (por exemplo, `QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`), ou um [CID versão 1](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1), que geralmente começa com `bafy` (por exemplo, `bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`).

4. O status inicial é **Queued** (Na fila). Recarregue até que mude para **Pinned** (Fixado).

5. Clique no seu CID para obter o link. Você pode ver o meu aplicativo [aqui](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/).

6. Contas gratuitas têm armazenamento e duração de fixação limitados. Verifique os [preços do 4EVERLAND](https://docs.4everland.org/get-started/billing-and-pricing) para os termos atuais.

## Usando a partir do IPFS {#using-from-ipfs}

Neste ponto, você tem um link para um gateway centralizado que serve o seu conteúdo IPFS. Em resumo, a sua interface de usuário pode estar um pouco mais segura, mas ainda não é resistente à censura. Para uma verdadeira resistência à censura, os usuários precisam usar o IPFS [diretamente de um navegador](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites).

Depois de instalar isso (e com o IPFS desktop funcionando), você pode ir para `/ipfs/<CID>` em qualquer gateway (por exemplo, `http://127.0.0.1:8080/ipfs/<CID>`) e você obterá esse conteúdo, servido de maneira descentralizada.

## Desvantagens {#drawbacks}

Você não pode excluir arquivos IPFS de forma confiável, então, enquanto estiver modificando a sua interface de usuário, provavelmente é melhor deixá-la centralizada ou usar o [sistema de nomes interplanetário (IPNS)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs), um sistema que fornece mutabilidade sobre o IPFS. É claro que qualquer coisa que seja mutável pode ser censurada, no caso do IPNS, pressionando a pessoa com a chave privada à qual ele corresponde.

Além disso, alguns pacotes têm problemas com o IPFS, então, se o seu site for muito complicado, essa pode não ser uma boa solução. E, claro, qualquer coisa que dependa de integração com o servidor não pode ser descentralizada apenas por ter o lado do cliente no IPFS.

## Descoberta via ENS {#discoverability}

Você pode definir o [hash de conteúdo](https://docs.ens.domains/ensip/7) de um nome ENS (como vitalik.eth) para o seu CID do IPFS. Os usuários podem então acessar o seu site através de um gateway compatível com ENS, como o [eth.limo](https://eth.limo/) (por exemplo, `https://vitalik.eth.limo`), ou diretamente em navegadores que resolvem nomes ENS. Lembre-se de que atualizar o hash de conteúdo é uma transação onchain, então cada nova versão da sua interface de usuário precisa de uma.

## Conclusão {#conclusion}

Assim como o Ethereum permite que você descentralize o banco de dados e os aspectos da lógica de negócios do seu dapp, o IPFS permite que você descentralize a interface de usuário. Isso permite que você feche mais um vetor de ataque contra o seu dapp.

[Veja aqui mais do meu trabalho](https://cryptodocguy.pro/).
