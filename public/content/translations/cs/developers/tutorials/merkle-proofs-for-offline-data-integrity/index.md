---
title: "Merkleovy důkazy pro integritu offline dat"
description: "Zajištění onchain integrity dat pro data, která jsou uložena převážně offchain"
author: Ori Pomerantz
tags: ["úložiště"]
skill: advanced
breadcrumb: "Merkleovy důkazy"
lang: cs
published: 2021-12-30
---

## Introduction {#introduction}

Ideálně bychom chtěli ukládat vše do úložiště Etherea, které je uloženo na tisících počítačích a má extrémně vysokou dostupnost (data nelze cenzurovat) a integritu (data nelze neoprávněně upravovat), ale uložení 32bajtového slova obvykle stojí 20 000 gasu. Při ceně přes 600 gasu za bajt je to pro mnoho použití příliš drahé.

K vyřešení tohoto problému ekosystém Etherea vyvinul [mnoho alternativních způsobů, jak ukládat data decentralizovaným způsobem](/developers/docs/storage/). Obvykle zahrnují kompromis mezi dostupností a cenou. Integrita je však obvykle zajištěna.

V tomto článku se dozvíte, **jak** zajistit integritu dat bez ukládání dat na blockchain pomocí [Merkleových důkazů](https://en.wikipedia.org/wiki/Merkle_tree).

## How does it work? {#how-does-it-work}

Teoreticky bychom mohli onchain uložit pouze hash dat a posílat všechna data v transakcích, které to vyžadují. To je však stále příliš drahé. Bajt dat v transakci stojí asi 16 gasu, neboli asi 16 000 gasu za kilobajt. Při zhruba 16 milionech gasu za megabajt je to pro mnoho použití stále příliš drahé, a to i bez dodatečných nákladů na hashování dat.

Řešením je opakovaně hashovat různé podmnožiny dat, takže pro data, která nepotřebujete posílat, můžete poslat pouze hash. K tomu se používá Merkleův strom, stromová datová struktura, kde každý uzel je hashem uzlů pod ním:

<MerkleProofDiagram />

Kořenový hash je jedinou částí, kterou je třeba uložit onchain. K prokázání určité hodnoty poskytnete všechny hashe, které s ní musí být zkombinovány, abyste získali kořen. Například k prokázání `C` poskytnete `D`, `H(A-B)` a `H(E-H)`.

## Implementation {#implementation}

[Ukázkový kód je k dispozici zde](https://github.com/qbzzt/merkle-proofs-for-offline-data-integrity). Všimněte si, že ukázkový repozitář používá starší sadu nástrojů (Hardhat 2, Waffle a ethers v5). Kód v tomto článku byl aktualizován pro [ethers v6](https://docs.ethers.org/v6/getting-started/), což je to, co dnes instaluje `npm install ethers`.

### Offchain kód {#offchain-code}

V tomto článku používáme pro offchain výpočty JavaScript. Většina decentralizovaných aplikací má svou offchain komponentu v JavaScriptu.

#### Creating the Merkle root {#creating-the-merkle-root}

Nejprve musíme řetězci poskytnout Merkleho kořen.

```javascript
const ethers = require("ethers")
```

[Používáme hashovací funkci z balíčku ethers](https://docs.ethers.org/v6/api/crypto/#keccak256).

```javascript
// Hrubá data, jejichž integritu musíme ověřit. První dva bajty j
// sou identifikátor uživatele a poslední dva bajty množství tokenů, které
// uživatel v současnosti vlastní.
const dataArray = [
  0x0bad0010, 0x60a70020, 0xbeef0030, 0xdead0040, 0xca110050, 0x0e660060,
  0xface0070, 0xbad00080, 0x060d0091,
]
```

Zakódování každého záznamu do jediného 256bitového celého čísla vede k méně čitelnému kódu než například při použití JSON. Znamená to však výrazně méně zpracování pro získání dat v kontraktu, a tedy mnohem nižší náklady na gas. [JSON můžete číst onchain](https://github.com/chrisdotn/jsmnSol), je to jen špatný nápad, pokud se tomu lze vyhnout.

```javascript
// Pole hodnot hash, jako BigInts
const hashArray = dataArray
```

V tomto případě jsou naše data od začátku 256bitové hodnoty, takže není potřeba žádné zpracování. Pokud použijeme složitější datovou strukturu, jako jsou řetězce, musíme se ujistit, že data nejprve zahashujeme, abychom získali pole hashů. Všimněte si, že je to také proto, že nám nevadí, pokud uživatelé znají informace ostatních uživatelů. Jinak bychom museli hashovat tak, aby uživatel 1 neznal hodnotu pro uživatele 0, uživatel 2 neznal hodnotu pro uživatele 3 atd.

```javascript
// Převod mezi řetězcem, který očekává hashovací funkce, a
// BigInt, který používáme všude jinde.
const hash = (x) =>
  BigInt(ethers.keccak256("0x" + x.toString(16).padStart(64, 0)))
```

Hashovací funkce ethers očekává, že dostane JavaScriptový řetězec s hexadecimálním číslem, jako je `0x60A7`, a odpoví dalším řetězcem se stejnou strukturou. Pro zbytek kódu je však snazší použít `BigInt`, takže převádíme na hexadecimální řetězec a zase zpět.

```javascript
// Symetrický hash páru, takže nám nebude vadit, když bude pořadí obrácené.
const pairHash = (a, b) => hash(hash(a) ^ hash(b))
```

Tato funkce je symetrická (hash a [xor](https://en.wikipedia.org/wiki/Exclusive_or) b). To znamená, že když kontrolujeme Merkleův důkaz, nemusíme se starat o to, zda hodnotu z důkazu vložit před nebo za vypočítanou hodnotu. Kontrola Merkleova důkazu se provádí onchain, takže čím méně toho tam musíme dělat, tím lépe.

Varování:
Kryptografie je těžší, než se zdá.
Původní verze tohoto článku měla hashovací funkci `hash(a^b)`.
To byl **špatný** nápad, protože to znamenalo, že pokud jste znali legitimní hodnoty `a` a `b`, mohli jste použít `b' = a^b^a'` k prokázání jakékoli požadované hodnoty `a'`.
S touto funkcí byste museli vypočítat `b'` tak, aby se `hash(a') ^ hash(b')` rovnalo známé hodnotě (další větvi na cestě ke kořeni), což je mnohem těžší.

```javascript
// Hodnota označující, že určitá větev je prázdná, nemá
// hodnotu
const empty = 0n
```

Když počet hodnot není celočíselnou mocninou dvou, musíme ošetřit prázdné větve. Způsob, jakým to tento program dělá, je vložení nuly jako zástupného symbolu.

![Merkleův strom s chybějícími větvemi](merkle-empty-hash.png)

```javascript
// Vypočítat o jednu úroveň výše ve stromu pole hashů získáním hashe
// každého páru v pořadí
const oneLevelUp = (inputArray) => {
  var result = []
  var inp = [...inputArray] // Aby se zabránilo přepsání vstupu

  // V případě potřeby přidat prázdnou hodnotu (potřebujeme, aby všechny listy byly
  // spárované)

  if (inp.length % 2 === 1) inp.push(empty)

  for (var i = 0; i < inp.length; i += 2)
    result.push(pairHash(inp[i], inp[i + 1]))

  return result
} // oneLevelUp
```

Tato funkce „stoupá“ o jednu úroveň v Merkleově stromu hashováním párů hodnot v aktuální vrstvě. Všimněte si, že to není nejefektivnější implementace, mohli jsme se vyhnout kopírování vstupu a jen přidat `empty`, když to bylo ve smyčce vhodné, ale tento kód je optimalizován pro čitelnost.

```javascript
const getMerkleRoot = (inputArray) => {
  var result

  result = [...inputArray]

  // Stoupat stromem nahoru, dokud nezůstane pouze jedna hodnota, což je
  // kořen.
  //
  // Pokud má vrstva lichý počet položek,
  // kód v oneLevelUp přidá prázdnou hodnotu, takže pokud máme například
  // 10 listů, budeme mít 5 větví ve druhé vrstvě, 3
  // větve ve třetí, 2 ve čtvrté a kořen je pátý

  while (result.length > 1) result = oneLevelUp(result)

  return result[0]
}
```

Chcete-li získat kořen, stoupejte, dokud nezbude pouze jedna hodnota.

#### Vytvoření Merkleova důkazu {#creating-a-merkle-proof}

Merkleův důkaz jsou hodnoty, které se mají zahashovat společně s prokazovanou hodnotou, abychom získali zpět Merkleho kořen. Hodnota, kterou je třeba prokázat, je často dostupná z jiných dat, takže ji raději poskytuji samostatně, než jako součást kódu.

```javascript
// Merkleův důkaz se skládá z hodnoty seznamu položek k
// hashování. Protože používáme symetrickou hashovací funkci, ne
// potřebujeme umístění položky k ověření důkazu, pouze k jeho vytvoření
const getMerkleProof = (inputArray, n) => {
    var result = [], currentLayer = [...inputArray], currentN = n

    // Dokud nedosáhneme vrcholu
    while (currentLayer.length > 1) {
        // Žádné vrstvy s lichou délkou
        if (currentLayer.length % 2)
            currentLayer.push(empty)

        result.push(currentN % 2
               // Pokud je currentN liché, přidejte do důkazu hodnotu před ním
            ? currentLayer[currentN-1]
               // Pokud je sudé, přidejte hodnotu za ním
            : currentLayer[currentN+1])

```

Hashujeme `(v[0],v[1])`, `(v[2],v[3])` atd. Takže pro sudé hodnoty potřebujeme tu následující, pro liché hodnoty tu předchozí.

```javascript
        // Přesun do další vrstvy nahoru
        currentN = Math.floor(currentN/2)
        currentLayer = oneLevelUp(currentLayer)
    } // while currentLayer.length > 1

    return result
} // getMerkleProof
```

### Onchain code {#onchain-code}

Nakonec tu máme kód, který kontroluje důkaz. Onchain kód je napsán v [Solidity](https://docs.soliditylang.org/en/latest/). Optimalizace je zde mnohem důležitější, protože gas je relativně drahý.

```solidity
//SPDX-License-Identifier: Public Domain
pragma solidity ^0.8.0;
```

Napsal jsem to pomocí [vývojového prostředí Hardhat](https://hardhat.org/), které nám umožňuje mít během vývoje [výstup do konzole ze Solidity](https://hardhat.org/docs/cookbook/debug-logs). Samotný kontrakt na Hardhat nezávisí, takže jej můžete zkompilovat s jakoukoli sadou nástrojů pro Solidity.

```solidity
contract MerkleProof {
    uint merkleRoot;

    function getRoot() public view returns (uint) {
      return merkleRoot;
    }

    // Extrémně nezabezpečené, v produkčním kódu přístup k
    // této funkci MUSÍ BÝT přísně omezen, pravděpodobně na
    // vlastníka
    function setRoot(uint _merkleRoot) external {
      merkleRoot = _merkleRoot;
    }   // setRoot
```

Funkce set a get pro Merkleho kořen. Nechat kohokoli aktualizovat Merkleho kořen je v produkčním systému _extrémně špatný nápad_. Dělám to zde kvůli jednoduchosti ukázkového kódu. **Nedělejte to v systému, kde na integritě dat skutečně záleží**.

```solidity
    function hash(uint _a) internal pure returns(uint) {
      return uint(keccak256(abi.encode(_a)));
    }

    function pairHash(uint _a, uint _b) internal pure returns(uint) {
      return hash(hash(_a) ^ hash(_b));
    }
```

Tato funkce generuje hash páru. Je to jen překlad JavaScriptového kódu pro `hash` a `pairHash` do Solidity.

**Poznámka:** Toto je další případ optimalizace pro čitelnost. Na základě [definice funkce](https://docs.soliditylang.org/en/latest/units-and-global-variables.html#mathematical-and-cryptographic-functions) by mohlo být možné uložit data jako hodnotu [`bytes32`](https://docs.soliditylang.org/en/latest/types.html#fixed-size-byte-arrays) a vyhnout se převodům.

```solidity
    // Ověřit Merkleův důkaz
    function verifyProof(uint _value, uint[] calldata _proof)
        public view returns (bool) {
      uint temp = _value;
      uint i;

      for(i=0; i<_proof.length; i++) {
        temp = pairHash(temp, _proof[i]);
      }

      return temp == merkleRoot;
    }

}  // MarkleProof
```

V matematickém zápisu vypadá ověření Merkleova důkazu takto: `H(proof_n, H(proof_n-1, H(proof_n-2, ... H(proof_1, H(proof_0, value))...)))`. Tento kód to implementuje.

## Merkle proofs and rollups don't mix {#merkle-proofs-and-rollups}

Merkleovy důkazy nefungují dobře s [rollupy](/developers/docs/scaling/#rollups). Důvodem je, že rollupy zapisují všechna transakční data na L1, ale zpracovávají je na L2. Každá vrstva Merkleova důkazu přidává k transakčním datům 32bajtový hash. Pokud máme 1024 slov dat, Merkleův důkaz vyžaduje deset vrstev, tedy 320 bajtů. Hashe vypadají náhodně, takže komprese rollupů je sotva zmenší.

Od spuštění [EIP-4844](https://eips.ethereum.org/EIPS/eip-4844) ([proto-danksharding](/roadmap/danksharding/)) v březnu 2024 zveřejňují rollupy svá transakční data na L1 v blobech, které mají svůj vlastní trh s poplatky a jsou mnohem levnější než data volání. I tak je zveřejňování dat na L1 obvykle hlavní částí nákladů na rollup transakci, zatímco zpracování a úložiště na L2 jsou levné. To znamená, že na rollupu je často levnější data jednoduše zapsat do úložiště L2 (za předpokladu, že je lze od začátku vypočítat onchain, spíše než je poskytovat v transakci), než posílat Merkleův důkaz s každou transakcí, která jej používá. Přesný kompromis závisí na aktuální ceně prostoru pro bloby a gasu na L2, kterou můžete porovnat na webech, jako je [ETHBEAT](https://ethbeat.org/layer2s/costs).

## Conclusion {#conclusion}

V reálném životě možná nikdy nebudete implementovat Merkleovy stromy sami. Existují dobře známé a auditované knihovny, které můžete použít, jako je kontrakt [`MerkleProof`](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography#MerkleProof) od OpenZeppelin a jeho doprovodná JavaScriptová knihovna [`@openzeppelin/merkle-tree`](https://github.com/OpenZeppelin/merkle-tree), a obecně řečeno je nejlepší neimplementovat kryptografická primitiva na vlastní pěst. Doufám ale, že nyní lépe rozumíte Merkleovým důkazům a dokážete se rozhodnout, kdy se je vyplatí použít.

Všimněte si, že ačkoli Merkleovy důkazy zachovávají _integritu_, nezachovávají _dostupnost_. Vědomí, že vám nikdo jiný nemůže vzít vaše aktiva, je malou útěchou, pokud se datové úložiště rozhodne zakázat přístup a vy nemůžete zkonstruovat Merkleův strom, abyste k nim získali přístup. Proto je nejlepší používat Merkleovy stromy s nějakým druhem decentralizovaného úložiště, jako je IPFS.

[Více z mé práce najdete zde](https://cryptodocguy.pro/).
