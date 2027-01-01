---
title: "Fui vítima de golpe ou perdi fundos"
metaTitle: "Ajuda e denúncia de golpes"
description: "O que fazer se você foi vítima de um golpe, como proteger seus ativos restantes e onde denunciar fraudes."
lang: pt-br
---

Golpes com criptomoedas têm como alvo pessoas de todos os níveis de experiência, incluindo profissionais de finanças e tecnologia. Você não está sozinho, e estar aqui é o primeiro passo certo.

<Alert variant="error">
<AlertEmoji text=":rotating_light:"/>
<AlertContent>
<AlertDescription>

**Ninguém pode reverter transações na blockchain.** Se alguém entrar em contato com você alegando que pode recuperar seus fundos mediante o pagamento de uma taxa, isso é quase certamente um segundo golpe. Veja [golpes de recuperação](#recovery-scams) abaixo.

</AlertDescription>
</AlertContent>
</Alert>

## O que aconteceu? {#what-happened}

- [Enviei cripto para um golpista ou assinei algo que não devia](#secure-assets)
- [Minha conta na corretora foi hackeada ou não consigo sacar meus fundos](#exchanges)
- [Comprei um token que não vale nada ou que não consigo vender](#worthless-tokens)
- [Comprei ETH ou tokens de rede de teste](#testnet-tokens)
- [Alguém está oferecendo recuperar meus fundos](#recovery-scams)

## Proteja seus ativos restantes {#secure-assets}

Se você interagiu com um golpista ou suspeita que sua carteira esteja comprometida, siga estas etapas imediatamente. Se sua conta estiver vazia, não envie ETH para ela para pagar taxas: uma conta comprometida pode ser configurada para pegar qualquer coisa que chegue instantaneamente.

1. **Mova os fundos restantes** para uma nova carteira com uma **nova frase de recuperação**, criada em um dispositivo em que você confia. Uma nova conta dentro da mesma carteira não é segura
2. **Revogue as aprovações de token.** Os golpistas costumam enganar você para aprovar gastos ilimitados de tokens. Revogar essas permissões evita que sua carteira continue sendo esvaziada. Se sua frase de recuperação ou chave privada foi exposta, pule esta etapa: o golpista pode mover seus tokens diretamente, então trate essa conta como perdida
3. **Altere as senhas** de quaisquer contas de corretoras (exchanges) que possam estar vinculadas
4. **Ative a autenticação de dois fatores (2FA)** em todas as contas relacionadas a cripto
5. **Verifique se sua conta está vinculada ao código de outra pessoa.** Os golpistas podem enganar você para assinar uma "delegação de conta" que permite que eles controlem sua conta. [Verifique se há alguma e remova-a](/guides/how-to-check-and-remove-eip-7702-delegation/) se você não a configurou. Assim como a revogação, isso só ajuda se sua frase de recuperação ainda estiver segura

Se os fundos estiverem sendo esvaziados neste momento, o [SEAL 911](https://securityalliance.org/our-work/seal-911) conecta você a pesquisadores de segurança voluntários que respondem a hacks ativos. Entre em contato com eles apenas pelo site oficial, pois os golpistas também se passam por ajudantes de recuperação.

### Como revogar aprovações de token {#revoke-approvals}

Quando você interage com um aplicativo descentralizado (dapp) ou contrato inteligente, pode ter concedido a ele permissão para gastar seus tokens. Se um golpista o enganou para aprovar um contrato malicioso, ele pode continuar esvaziando seus tokens mesmo após o golpe inicial.

Use estas ferramentas para verificar e revogar aprovações:

- [Revoke.cash](https://revoke.cash/): conecte sua carteira para ver todas as aprovações ativas e revogá-las
- [Revokescout](https://eth.blockscout.com/essential-dapps/revoke): verifique e revogue aprovações via Blockscout
- [Etherscan Token Approval Checker](https://etherscan.io/tokenapprovalchecker): verifique e revogue aprovações via Etherscan

<DocLink href="/guides/how-to-revoke-token-access/">
  Guia passo a passo: Como revogar o acesso a tokens
</DocLink>

## Se você usa uma corretora centralizada {#exchanges}

Corretoras como Coinbase, Kraken ou Binance mantêm cripto em seu nome. Ao contrário de uma carteira que você controla, às vezes elas podem congelar ou recuperar fundos que ainda estão dentro de sua plataforma, então entre em contato com elas rapidamente.

- **Se sua conta na corretora foi hackeada,** entre em contato com a equipe de suporte da corretora imediatamente, mas apenas por meio de seu site ou aplicativo oficial. Contas de suporte falsas nas redes sociais e em anúncios de pesquisa têm como alvo pessoas exatamente nessa situação. Em seguida, altere sua senha, configure a autenticação de dois fatores novamente e verifique se há endereços de saque, chaves de API ou dispositivos que você não reconhece
- **Se você enviou cripto de uma corretora para um golpista,** a corretora não pode reverter o saque. Denuncie à corretora e às autoridades policiais de qualquer maneira. Se os fundos chegaram a outra corretora, essa corretora pode conseguir congelá-los
- **Se uma "plataforma" não permitir que você faça saques** a menos que pague primeiro uma taxa, imposto ou depósito, é um golpe. Pare de enviar dinheiro. Corretoras reais deduzem taxas do seu saldo; elas nunca pedem que você envie mais primeiro
- **Se uma corretora fechar ou congelar saques,** recuperar o dinheiro geralmente passa por um processo legal oficial, como uma reivindicação de falência. Os golpistas enviam e-mails falsos de "reivindique seus fundos" que mostram o nome da corretora, mas vêm de um endereço diferente, portanto, verifique o endereço de e-mail completo do remetente, não apenas o nome, e siga apenas os links do site oficial da corretora ou do administrador nomeado pelo tribunal

## Se você comprou um token que não vale nada {#worthless-tokens}

Qualquer pessoa pode criar um token, dar a ele qualquer nome e fazê-lo parecer valioso, incluindo uma cópia de um token real. Se você comprou um que caiu para zero, não pode ser vendido ou acabou sendo falso:

- **Não envie mais dinheiro** nem aprove nada para "desbloqueá-lo" ou vendê-lo. Tokens criados para que apenas o criador possa vender são uma armadilha comum
- **Ignore tokens que você não esperava.** Se um chegou à sua carteira, não visite links em seu nome nem tente vendê-lo
- **Verifique o endereço do contrato** em relação ao listado no site oficial do projeto antes de comprar qualquer coisa novamente
- **Denuncie o endereço do contrato do token** no Chainabuse ou Etherscan para alertar outras pessoas

As perdas de um token que perde valor geralmente não podem ser recuperadas, e criadores anônimos que abandonam um projeto com o dinheiro dos investidores (um "rug pull") raramente são pegos.

<DocLink href="/guides/how-to-id-scam-tokens/">
  Como identificar tokens fraudulentos
</DocLink>

## Se você comprou ETH ou tokens de rede de teste {#testnet-tokens}

Redes de teste são redes de prática para desenvolvedores. Seu ETH e tokens, como o Sepolia ETH, devem ser gratuitos e **não têm valor real**. Se alguém vendeu tokens de rede de teste para você como se fossem reais, ou prometeu convertê-los em ETH real, foi um golpe.

Se sua carteira mostrar um saldo que você não esperava, verifique em qual rede ela está. Os desenvolvedores que precisam de ETH de rede de teste podem obtê-lo gratuitamente em [faucets](/developers/docs/networks/#sepolia).

## Denuncie endereços e sites fraudulentos {#report}

Denunciar ajuda a alertar outros usuários e pode auxiliar nas investigações das autoridades policiais. Documente tudo: hashes de transação, endereços de carteira, capturas de tela e qualquer comunicação com o golpista.

### Denuncie um endereço fraudulento {#report-address}

- [Chainabuse](https://www.chainabuse.com/): banco de dados de denúncias de golpes e fraudes voltado para a comunidade. Envie denúncias e pesquise por endereços fraudulentos conhecidos
- [Denúncia no Etherscan](https://info.etherscan.com/report-address/): sinalize um endereço no explorador de blocos mais usado do Ethereum
- [CryptoScamDB](https://cryptoscamdb.org/): banco de dados de código aberto que rastreia golpes com criptomoedas

### Denuncie um site ou conta de rede social fraudulenta {#report-website}

- [PhishTank](https://phishtank.org/): envie e verifique URLs de phishing
- [Navegação Segura do Google](https://safebrowsing.google.com/safebrowsing/report_phish/): denuncie sites de phishing ao Google para que sejam bloqueados no Chrome e em outros navegadores
- [Netcraft](https://report.netcraft.com/report): denuncie sites maliciosos e fraudulentos
- Denuncie diretamente na plataforma de rede social onde o golpe ocorreu (Twitter/X, Discord e Telegram possuem recursos de denúncia)

### Denuncie às autoridades policiais {#report-law-enforcement}

- **Estados Unidos:** [Centro de Reclamações de Crimes na Internet do FBI (IC3)](https://www.ic3.gov/)
- **Reino Unido:** [Report Fraud](https://www.reportfraud.police.uk/) (Inglaterra, País de Gales e Irlanda do Norte; na Escócia, ligue para a Police Scotland no 101)
- **União Europeia:** [Europol](https://www.europol.europa.eu/report-a-crime)
- **Outros países:** registre um boletim de ocorrência na polícia local. A fraude com criptomoedas é um crime na maioria das jurisdições

## Analise o que aconteceu {#analyze}

Entender para onde seus fundos foram pode ajudar nas denúncias e pode apoiar os esforços de recuperação se os fundos chegarem a uma corretora centralizada.

- [Blockscout](https://eth.blockscout.com/): explorador de blocos de código aberto para pesquisar qualquer hash da transação ou endereço de carteira para ver para onde os fundos foram enviados
- [Etherscan](https://etherscan.io/): pesquise qualquer hash da transação ou endereço de carteira para ver para onde os fundos foram enviados
- [Pesquisa no Chainabuse](https://www.chainabuse.com/): verifique se um endereço já foi denunciado por outras vítimas
- [MetaSleuth](https://metasleuth.io/) da BlockSec: ferramenta visual de rastreamento de transações que mapeia os fluxos de fundos

**Se os fundos foram enviados para uma corretora centralizada** (como Coinbase, Binance, Kraken), entre em contato com a equipe de suporte deles imediatamente com os detalhes da transação. As corretoras às vezes podem congelar contas sinalizadas por fraude.

## A dura verdade {#hard-truth}

Como o Ethereum é descentralizado, nenhuma autoridade central pode reverter transações ou recuperar fundos roubados. Uma vez que uma transação é confirmada na blockchain, ela é definitiva.

Denunciar ainda é valioso. As denúncias ajudam as autoridades policiais a rastrear quadrilhas organizadas de fraude, e sinalizar endereços no Chainabuse e no Etherscan alerta futuras vítimas em potencial.

## Cuidado com golpes de recuperação {#recovery-scams}

Os golpes de recuperação têm como alvo específico pessoas que já perderam fundos. Os golpistas monitoram as redes sociais em busca de pessoas falando sobre terem sido vítimas de golpes e, em seguida, entram em contato se passando por "investigadores de blockchain" ou "especialistas em recuperação de cripto".

Eles prometem rastrear e recuperar suas criptomoedas roubadas mediante uma taxa antecipada. Depois que você paga, eles desaparecem. Alguns se passam por policiais ou agências governamentais, ou enviam você para sites falsos de denúncia de crimes, portanto, digite você mesmo o endereço de um site oficial de denúncias no seu navegador.

**Nenhum serviço legítimo pode reverter transações na blockchain.** Qualquer pessoa que prometa isso está mentindo. Este é um dos golpes subsequentes mais comuns.

## Aprenda a identificar outros golpes {#scam-types}

Os golpistas reutilizam os mesmos truques, desde falsos sorteios e imitadores até armadilhas de assinatura. Aprendê-los é a melhor maneira de evitar ser alvo novamente: veja [como identificar golpes de cripto](/security/scams/).
