---
title: "Tokens não fungíveis (NFT)"
metaTitle: "O que é um NFT? Significado, exemplos e como os NFTs funcionam"
description: "Aprenda como os tokens não fungíveis funcionam no Ethereum, o que significa possuir um NFT e como verificar o token, seus metadados e os direitos que o acompanham."
lang: pt-br
template: use-cases
sidebarDepth: 2
image: /images/infrastructure_transparent.png
alt: Um logotipo do Eth sendo exibido via holograma.
summaryPoints:
  - "Um NFT é um token distinto que pode representar um item, como um ingresso ou um colecionável."
  - "Você pode verificar quem possui um token no Ethereum."
  - "Os direitos que acompanham o token dependem dos termos do projeto."
---

## O que é um NFT? {#what-are-nfts}

Um NFT (token não fungível) é um token digital que você pode distinguir de outros tokens. Pense em dois ingressos para o mesmo show. Um lhe dá o assento A1 e o outro lhe dá o assento B4. Mesmo que custem o mesmo, trocá-los muda onde você se senta.

Em comparação, um [ETH](/glossary/#ether) é intercambiável com outro ETH. Essa propriedade é chamada de **fungibilidade**.

<VideoWatch slug="learn-nfts-and-defi" />

## O que você possui quando compra um NFT? {#internet-of-assets}

No Ethereum, você pode verificar qual endereço possui um token. Para um ingresso, o organizador decide quais tokens concedem entrada. Para obras de arte, possuir o token não lhe dá automaticamente direitos autorais ou permissão para vender impressões. Verifique a licença antes de usar a obra.

### O que você pode verificar? {#nft-comparison}

| Pergunta | Onde verificar |
| --- | --- |
| Qual token ERC-721 é este? | Verifique a rede, o endereço do contrato e o ID do token. Contratos diferentes podem usar o mesmo ID. |
| Quem o emitiu? | Compare o endereço do contrato com aquele publicado pelo criador ou organizador. Qualquer pessoa pode copiar o nome de uma coleção. |
| Onde está a obra de arte? | Os metadados do token podem incluir a imagem ou apontar para um arquivo armazenado em outro lugar. Um arquivo pode ficar indisponível mesmo enquanto o token permanece no Ethereum. |
| Posso transferi-lo? | Verifique as regras do contrato e quaisquer restrições que o emissor imponha ao uso do item. |

## Para que os NFTs são usados? {#nft-use-cases}

Os NFTs são usados para muitas coisas, incluindo:

- provar que você participou de um evento
- certificar que você concluiu um curso
- itens de propriedade para jogos
- arte digital
- tokenização de [ativos do mundo real](/real-world-assets/)
- provar sua identidade online
- restringir o acesso a conteúdo
- emissão de ingressos
- nomes de domínio de internet descentralizados
- colateral em [finanças descentralizadas (DeFi)](/glossary/#defi)

Talvez você seja um artista que deseja compartilhar seu trabalho usando NFTs, sem perder o controle e sacrificar seus lucros para intermediários. Você pode criar um novo contrato e especificar o número de NFTs, suas propriedades e um link para alguma obra de arte específica. Como artista, **você pode programar no contrato inteligente os royalties** que devem ser pagos a você (por exemplo, transferir 5% do preço de venda para o proprietário do contrato cada vez que um NFT for transferido). Você também pode sempre provar que criou os NFTs porque possui a [carteira](/glossary/#wallet) que implantou o contrato. Seus compradores podem provar facilmente que possuem um **NFT autêntico** da sua coleção porque o [endereço](/glossary/#address) da carteira deles está associado a um token no seu contrato inteligente. Eles podem usá-lo em todo o ecossistema Ethereum, confiantes em sua autenticidade.

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
  <div>Explore, compre ou crie sua própria arte/colecionáveis em NFT...</div>
  <ButtonLink href="/apps/categories/collectibles">
    Explorar arte em NFT
  </ButtonLink>
</AlertContent>
</Alert>

Ou considere um ingresso para um evento esportivo. Assim como um **organizador de um evento pode escolher quantos ingressos vender**, o criador de um NFT pode decidir quantas réplicas existem. Às vezes, são réplicas exatas, como 5.000 ingressos de Admissão Geral. Às vezes, vários são cunhados de forma muito semelhante, mas cada um ligeiramente diferente, como um ingresso com assento marcado. Eles podem ser comprados e vendidos ponto a ponto sem pagar a cambistas ou intermediários, e o comprador sempre tem a garantia da autenticidade do ingresso verificando o endereço do contrato.

No ethereum.org, **os NFTs são usados para demonstrar que as pessoas contribuíram significativamente** para o nosso repositório no GitHub (programaram o site, escreveram ou modificaram um artigo...), traduziram nosso conteúdo ou participaram de nossas chamadas da comunidade, e nós até temos nosso próprio nome de domínio NFT. Se você contribuir para o ethereum.org, poderá reivindicar um NFT [POAP](/glossary/#poap). Alguns encontros cripto usaram POAPs como ingressos. [Mais sobre como contribuir](/contributing/#poap). Você também pode explorar nossa página de [colecionáveis do ethereum.org](/collectibles/) para ver os NFTs de conquistas da comunidade.

![POAP do ethereum.org](./poap.png)

Este site também tem um nome de domínio alternativo alimentado por NFTs, **ethereum.eth**. Nosso endereço `.org` é gerenciado centralmente por um provedor de sistema de nomes de domínio (DNS), enquanto ethereum`.eth` é registrado no Ethereum por meio do Ethereum Name Service (ENS). E é de nossa propriedade e gerenciado por nós. [Verifique nosso registro ENS](https://app.ens.domains/name/ethereum.eth)

[Mais sobre o ENS](https://app.ens.domains)

<Divider />

## Como os NFTs funcionam? {#how-nfts-work}

Os NFTs, como quaisquer itens digitais na blockchain do Ethereum, são criados por meio de um programa de computador especial baseado no Ethereum chamado "contrato inteligente". Esses contratos seguem certas regras, como os padrões [ERC-721](/glossary/#erc-721) ou [ERC-1155](/glossary/#erc-1155), que determinam o que o contrato pode fazer.

O contrato inteligente de NFT pode fazer algumas coisas importantes:

- **Criar NFTs:** Pode criar novos NFTs.
- **Atribuir propriedade:** Ele rastreia quem possui quais NFTs, vinculando-os a endereços específicos do Ethereum.
- **Dar a cada NFT um ID:** Cada NFT tem um número que o torna único. Além disso, geralmente há algumas informações (metadados) anexadas a ele, descrevendo o que o NFT representa.

Quando alguém "cria" ou "cunha" um NFT, está basicamente dizendo ao contrato inteligente para lhe dar a propriedade de um NFT específico. Essas informações são armazenadas de forma segura e pública na blockchain.

Além disso, o criador do contrato pode adicionar regras extras. Eles podem limitar quantos de um determinado NFT podem ser feitos ou decidir que devem receber uma pequena taxa de royalties sempre que o NFT mudar de mãos.

### Segurança de NFTs {#nft-security}

A segurança do Ethereum vem da [Prova de Participação (PoS)](/glossary/#pos). O sistema foi projetado para desincentivar economicamente ações maliciosas, tornando o Ethereum à prova de adulteração. É isso que torna os NFTs possíveis. Uma vez que o [bloco](/glossary/#block) contendo sua transação de NFT se torna [finalizado](/glossary/#finality), custaria a um invasor milhões de ETH para alterá-lo. Qualquer pessoa executando o software do Ethereum seria imediatamente capaz de detectar adulterações desonestas em um NFT, e o mau ator seria penalizado economicamente e expulso.

Problemas de segurança relacionados a NFTs estão mais frequentemente relacionados a golpes de phishing, vulnerabilidades de contratos inteligentes ou erros do usuário (como expor inadvertidamente chaves privadas), tornando a boa segurança da carteira fundamental para os proprietários de NFTs.

<ButtonLink href="/security/ethereum/">
  Mais sobre segurança
</ButtonLink>

## Leitura adicional {#further-reading}

- [Um guia para iniciantes sobre NFTs](https://linda.mirror.xyz/df649d61efb92c910464a4e74ae213c4cab150b9cbcc4b7fb6090fc77881a95d) – _Linda Xie, janeiro de 2020_
- [Rastreador de NFTs do Etherscan](https://etherscan.io/nft-top-contracts)
- [Rastreador de NFTs do Blockscout](https://eth.blockscout.com/tokens?type=ERC-721,ERC-1155,ERC-404)
- [Padrão de token ERC-721](/developers/docs/standards/tokens/erc-721/)
- [Padrão de token ERC-1155](/developers/docs/standards/tokens/erc-1155/)
- [Wiki de padrões de NFT](https://nft-standards.gitbook.io/nft-standards-wiki)
## Outros recursos {#other-resources}

- [NFTScan](https://nftscan.com/)

<Divider />

<QuizWidget quizKey="nfts" />
