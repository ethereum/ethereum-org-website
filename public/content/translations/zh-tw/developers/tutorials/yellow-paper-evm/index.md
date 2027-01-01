---
title: "了解黃皮書的 EVM 規範"
description: "了解黃皮書中解釋以太坊虛擬機 (EVM) 的部分，這是以太坊的正式規範。"
author: "qbzzt"
tags: ["evm"]
skill: intermediate
breadcrumb: "黃皮書 EVM"
lang: zh-tw
published: 2022-05-15
---

[黃皮書](https://ethereum.github.io/yellowpaper/paper.pdf)是以太坊的正式規範。除非經過 [EIP 流程](/eips/)修改，否則它包含了所有運作方式的精確描述。它是以數學論文的形式撰寫的，其中包含程式設計師可能不熟悉的術語。在本文中，你將學習如何閱讀它，並進而了解其他相關的數學論文。

## 哪一個版本的黃皮書？ {#which-yellow-paper}

就像以太坊中的幾乎所有其他事物一樣，黃皮書也會隨著時間演進。為了能夠參考特定版本，我上傳了[撰寫本文時的最新版本](yellow-paper-berlin.pdf)（柏林版本，2022 年）。本教學中的章節、頁碼和方程式編號均參考該版本。[最新版本](https://ethereum.github.io/yellowpaper/paper.pdf)自那時起已經更新，因此其編號可能會有所不同。在閱讀本文件時，建議在另一個視窗中開啟它。

### 為什麼是 EVM？ {#why-the-evm}

最初的黃皮書是在以太坊開發之初撰寫的。它描述了最初用於保護網路安全、基於工作量證明的共識機制。然而，以太坊在 2022 年 9 月關閉了工作量證明，並開始使用基於權益證明的共識。本教學將重點介紹黃皮書中定義以太坊虛擬機 (EVM) 的部分。向權益證明的過渡幾乎沒有改變 EVM：`DIFFICULTY` 操作碼 (0x44) 被重新命名為 [`PREVRANDAO`](https://eips.ethereum.org/EIPS/eip-4399)，現在會從信標鏈傳回一個隨機值。

後續的網路升級確實改變了 EVM。它們新增了操作碼，例如 [`PUSH0`](https://eips.ethereum.org/EIPS/eip-3855)、[`TLOAD` 和 `TSTORE`](https://eips.ethereum.org/EIPS/eip-1153)（暫時性儲存）、[`MCOPY`](https://eips.ethereum.org/EIPS/eip-5656)、[`BLOBHASH`](https://eips.ethereum.org/EIPS/eip-4844) 以及 [`BLOBBASEFEE`](https://eips.ethereum.org/EIPS/eip-7516)，並改變了 [`SELFDESTRUCT`](https://eips.ethereum.org/EIPS/eip-6780) 的行為。黃皮書並未涵蓋所有這些變更。最新的規範是 [Python 執行層規範](https://github.com/ethereum/execution-specs)。

## 9 執行模型 {#9-execution-model}

本節（第 14-16 頁）包含了 EVM 的大部分定義。

_系統狀態 (system state)_ 一詞包含了運行系統所需了解的所有資訊。在典型的電腦中，這意味著記憶體、暫存器的內容等。

[圖靈機 (Turing machine)](https://en.wikipedia.org/wiki/Turing_machine) 是一種運算模型。本質上，它是電腦的簡化版本，已被證明具有與一般電腦相同的運算能力（電腦能計算的所有東西，圖靈機也能計算，反之亦然）。這個模型使得證明關於什麼可計算、什麼不可計算的各種定理變得更加容易。

[圖靈完備 (Turing-complete)](https://en.wikipedia.org/wiki/Turing_completeness) 一詞指的是一台能夠執行與圖靈機相同計算的電腦。圖靈機可能會陷入無限迴圈，而 EVM 則不會，因為它的燃料 (gas) 會耗盡，所以它只是準圖靈完備 (quasi-Turing-complete) 的。
## 9.1 基礎知識 {#91-basics}

本節介紹了 EVM 的基礎知識，以及它與其他運算模型的比較。

[堆疊機 (stack machine)](https://en.wikipedia.org/wiki/Stack_machine) 是一種不將中間資料儲存在暫存器中，而是儲存在[**堆疊 (stack)**](<https://en.wikipedia.org/wiki/Stack_(abstract_data_type)>) 中的電腦。這是虛擬機的首選架構，因為它易於實作，這意味著出現錯誤和安全漏洞的可能性要小得多。堆疊中的記憶體被劃分為 256 位元的字組 (words)。選擇這個大小是因為它方便進行以太坊的核心密碼學操作，例如 Keccak-256 雜湊運算和橢圓曲線計算。堆疊的最大大小為 1024 個項目（1024 x 256 位元）。當操作碼執行時，它們通常從堆疊中取得參數。有一些專門用於重新組織堆疊中元素的操作碼，例如 `POP`（從堆疊頂部移除項目）、`DUP_N`（複製堆疊中的第 N 個項目）等。

EVM 還有一個稱為**記憶體 (memory)** 的揮發性空間，用於在執行期間儲存資料。此記憶體被組織成 32 位元組的字組。所有記憶體位置都被初始化為零。如果你執行這段 [Yul](https://docs.soliditylang.org/en/latest/yul.html) 程式碼將一個字組加入記憶體中，它將透過用零填補字組中的空白空間來填滿 32 位元組的記憶體，也就是說，它建立了一個字組——在位置 0-29 為零，0x60 在位置 30，0xA7 在位置 31。

```yul
mstore(0, 0x60A7)
```

`mstore` 是 EVM 提供的三個用於與記憶體互動的操作碼之一——它將一個字組載入記憶體中。另外兩個是 `mstore8`，它將單個位元組載入記憶體中，以及 `mload`，它將一個字組從記憶體移動到堆疊中。

EVM 還有一個獨立的非揮發性**儲存 (storage)** 模型，作為系統狀態的一部分進行維護——此記憶體將 256 位元的金鑰對應到 256 位元的值（與記憶體相反，記憶體是可位元組定址的陣列）。這個儲存空間是合約保存持久性資料的地方——合約只能與自己的儲存空間互動。儲存空間以鍵值對應 (key-value mappings) 的形式組織。

自坎昆升級以來，還出現了**暫時性儲存 (transient storage)**（[EIP-1153](https://eips.ethereum.org/EIPS/eip-1153)）。它的存取方式類似於儲存空間，使用 `TLOAD` 和 `TSTORE` 操作碼，但它會在每筆交易結束時被清除。

雖然黃皮書的本節沒有提到，但了解還有一種記憶體類型也是很有用的。**呼叫資料 (Calldata)** 是可位元組定址的唯讀記憶體，用於儲存與交易的 `data` 參數一起傳遞的值。EVM 有特定的操作碼來管理 `calldata`。`calldatasize` 傳回資料的大小。`calldataload` 將資料載入堆疊中。`calldatacopy` 將資料複製到記憶體中。

標準的[馮·紐曼架構 (Von Neumann architecture)](https://en.wikipedia.org/wiki/Von_Neumann_architecture) 將程式碼和資料儲存在同一個記憶體中。出於安全原因，EVM 不遵循此標準——共用揮發性記憶體使得更改程式碼成為可能。相反地，程式碼作為世界狀態中合約帳戶的一部分被不可變地儲存，與記憶體和合約的儲存空間分開。

只有兩種情況會從記憶體中執行程式碼：

- 當一個合約建立另一個合約時（使用 [`CREATE`](https://www.evm.codes/#f0) 或 [`CREATE2`](https://www.evm.codes/#f5)），合約建構函式的程式碼來自記憶體。
- 在建立<em>任何</em>合約期間，建構函式程式碼會執行，然後傳回實際合約的程式碼，這也是來自記憶體。

異常執行 (exceptional execution) 一詞是指導致目前合約執行停止的異常情況。

## 9.2 費用總覽 {#92-fees-overview}

本節解釋了燃料費用的計算方式。包含三種成本：

### 操作碼成本 {#opcode-cost}

特定操作碼 (opcode) 的固有成本。要取得此值，請在附錄 H（第 29 頁，方程式 (329) 下方）中找到操作碼的成本群組，並在方程式 (326) 中找到該成本群組。這會給你一個成本函數，在大多數情況下，它使用附錄 G（第 28 頁）中的參數。

例如，操作碼 [`CALLDATACOPY`](https://www.evm.codes/#37) 是 _W<sub>copy</sub>_ 群組的成員。該群組的操作碼成本為 _G<sub>verylow</sub>+G<sub>copy</sub>×⌈μ<sub>s</sub>[2]÷32⌉_。查看附錄 G，我們看到兩個常數都是 3，這給了我們 _3+3×⌈μ<sub>s</sub>[2]÷32⌉_。

我們還需要解讀表達式 _⌈μ<sub>s</sub>[2]÷32⌉_。最外層的部分 _⌈ \<value\> ⌉_ 是頂函數 (ceiling function)，這是一個給定一個值，傳回不小於該值的最小整數的函數。例如，_⌈2.5⌉ = ⌈3⌉ = 3_。內層部分是 _μ<sub>s</sub>[2]÷32_。查看第 3 頁的第 3 節（慣例），_μ_ 是機器狀態 (machine state)。機器狀態在第 15 頁的第 9.4.1 節中定義。根據該節，其中一個機器狀態參數是代表堆疊的 _s_。綜合起來，_μ<sub>s</sub>[2]_ 似乎是堆疊中的第 2 個位置。查看[該操作碼](https://www.evm.codes/#37)，堆疊中的第 2 個位置是資料的位元組大小。查看 W<sub>copy</sub> 群組中的其他操作碼 [`CODECOPY`](https://www.evm.codes/#39) 和 [`RETURNDATACOPY`](https://www.evm.codes/#3e)，它們在相同位置也有資料大小。因此，_⌈μ<sub>s</sub>[2]÷32⌉_ 是儲存被複製資料所需的 32 位元組字組 (words) 數量。綜合所有資訊，[`CALLDATACOPY`](https://www.evm.codes/#37) 的固有成本是 3 單位燃料 (gas)，加上每複製一個字組資料 3 單位燃料。
### 執行成本 {#running-cost}

執行我們所呼叫之程式碼的成本。

- 在 [`CREATE`](https://www.evm.codes/#f0) 和 [`CREATE2`](https://www.evm.codes/#f5) 的情況下，為新合約的建構函式。
- 在 [`CALL`](https://www.evm.codes/#f1)、[`CALLCODE`](https://www.evm.codes/#f2)、[`STATICCALL`](https://www.evm.codes/#fa) 或 [`DELEGATECALL`](https://www.evm.codes/#f4) 的情況下，為我們呼叫的合約。

### 擴充記憶體成本 {#expanding-memory-cost}

擴充記憶體的成本（如果需要的話）。

在方程式 326 中，此值寫為 _C<sub>mem</sub>(μ<sub>i</sub>')-C<sub>mem</sub>(μ<sub>i</sub>)_。再次查看第 9.4.1 節，我們看到 _μ<sub>i</sub>_ 是記憶體中的字組數量。因此，_μ<sub>i</sub>_ 是操作碼執行前記憶體中的字組數量，而 _μ<sub>i</sub>'_ 是操作碼執行後記憶體中的字組數量。

函數 _C<sub>mem</sub>_ 在方程式 328 中定義：_C<sub>mem</sub>(a) = G<sub>memory</sub> × a + ⌊a<sup>2</sup> ÷ 512⌋_。_⌊x⌋_ 是底函數 (floor function)，這是一個給定一個值，傳回不大於該值的最大整數的函數。例如，_⌊2.5⌋ = ⌊2⌋ = 2_。當 _a < √512_ 時，_a<sup>2</sup> < 512_，底函數的結果為零。因此，對於前 22 個字組（704 個位元組），成本會隨著所需記憶體字組的數量呈線性上升。超過該點後，_⌊a<sup>2</sup> ÷ 512⌋_ 為正值。當所需的記憶體夠高時，燃料 (gas) 成本與記憶體數量的平方成正比。

**請注意**，這些因素只會影響<em>固有</em>的燃料成本——它沒有考慮決定終端使用者需要支付多少費用的費用市場或給驗證者的提示——這只是在 EVM 上執行特定操作的原始成本。

[閱讀更多關於燃料的資訊](/developers/docs/gas/)。
## 9.3 執行環境 {#93-execution-env}

執行環境是一個元組 (tuple) _I_，其中包含不屬於區塊鏈狀態或 EVM 的資訊。

| 參數       | 存取資料的操作碼                                                                                        | 存取資料的 Solidity 程式碼         |
| --------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| _I<sub>a</sub>_ | [`ADDRESS`](https://www.evm.codes/#30)                                                                           | `address(this)`                          |
| _I<sub>o</sub>_ | [`ORIGIN`](https://www.evm.codes/#32)                                                                            | `tx.origin`                              |
| _I<sub>p</sub>_ | [`GASPRICE`](https://www.evm.codes/#3a)                                                                          | `tx.gasprice`                            |
| _I<sub>d</sub>_ | [`CALLDATALOAD`](https://www.evm.codes/#35) 等                                                                | `msg.data`                               |
| _I<sub>s</sub>_ | [`CALLER`](https://www.evm.codes/#33)                                                                            | `msg.sender`                             |
| _I<sub>v</sub>_ | [`CALLVALUE`](https://www.evm.codes/#34)                                                                         | `msg.value`                              |
| _I<sub>b</sub>_ | [`CODECOPY`](https://www.evm.codes/#39)                                                                          | `address(this).code`                     |
| _I<sub>H</sub>_ | 區塊頭欄位，例如 [`NUMBER`](https://www.evm.codes/#43) 和 [`PREVRANDAO`](https://www.evm.codes/#44) | `block.number`、`block.prevrandao` 等 |
| _I<sub>e</sub>_ | 合約間呼叫（包含合約建立）的呼叫堆疊深度                                |
| _I<sub>w</sub>_ | EVM 是否被允許改變狀態，或者它是否以靜態方式運行                                                  |

要理解第 9 節的其餘部分，還需要了解其他幾個參數：

| 參數 | 定義於章節   | 意義                                                                                                                                                                                                                  |
| --------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| _σ_       | 2（第 2 頁，方程式 1） | 區塊鏈的狀態                                                                                                                                                                                              |
| _g_       | 9.3（第 14 頁）          | 剩餘燃料                                                                                                                                                                                                            |
| _A_       | 6.1（第 9 頁）           | 累計子狀態（排定在交易結束時發生的變更）                                                                                                                                                       |
| _o_       | 9.3（第 14 頁）          | 輸出——在內部交易（當一個合約呼叫另一個合約時）和呼叫 view 函式（當你只是要求資訊，因此不需要等待交易時）的情況下傳回的結果 |

## 9.4 執行總覽 {#94-execution-overview}

現在我們已經具備了所有的基礎知識，終於可以開始探討 EVM 的運作方式了。

方程式 146-151 給出了執行 EVM 的初始條件：

| 符號 | 初始值 | 意義 |
| ---------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| _μ<sub>g</sub>_  | _g_           | 剩餘燃料 |
| _μ<sub>pc</sub>_ | _0_           | 程式計數器，下一個要執行指令的地址 |
| _μ<sub>m</sub>_  | _(0, 0, ...)_ | 記憶體，初始化為全零 |
| _μ<sub>i</sub>_  | _0_           | 使用的最高記憶體位置 |
| _μ<sub>s</sub>_  | _()_          | 堆疊，初始為空 |
| _μ<sub>o</sub>_  | _∅_           | 輸出，為空集合，直到我們停止並帶有傳回資料（[`RETURN`](https://www.evm.codes/#f3) 或 [`REVERT`](https://www.evm.codes/#fd)）或不帶傳回資料（[`STOP`](https://www.evm.codes/#00) 或 [`SELFDESTRUCT`](https://www.evm.codes/#ff)）為止。 |

方程式 152 告訴我們，在執行期間的每個時間點都有四種可能的情況，以及如何處理它們：

1.  `Z(σ,μ,A,I)`。Z 代表一個測試操作是否建立無效狀態轉換的函數（請參閱[異常停止](#942-exceptional-halt)）。如果評估結果為 True，則新狀態與舊狀態相同（除了燃料被消耗之外），因為變更尚未實施。
2.  如果正在執行的操作碼是 [`REVERT`](https://www.evm.codes/#fd)，則新狀態與舊狀態相同，並會損失一些燃料。
3.  如果操作序列已完成（由 [`RETURN`](https://www.evm.codes/#f3) 表示），則狀態將更新為新狀態。
4.  如果我們不在結束條件 1-3 之一，則繼續執行。
## 9.4.1 機器狀態 {#941-machine-state}

本節更詳細地解釋了機器狀態。它指定 _w_ 為目前的操作碼。如果 _μ<sub>pc</sub>_ 小於程式碼長度 _||I<sub>b</sub>||_，則該位元組 (_I<sub>b</sub>[μ<sub>pc</sub>]_) 就是操作碼。否則，操作碼被定義為 [`STOP`](https://www.evm.codes/#00)。

由於這是一台[堆疊機](https://en.wikipedia.org/wiki/Stack_machine)，我們需要追蹤每個操作碼彈出 (_δ_) 和推入 (_α_) 的項目數量。

## 9.4.2 異常停止 {#942-exceptional-halt}

本節定義了 _Z_ 函數，它指定了我們何時會發生異常終止。這是一個[布林 (Boolean)](https://en.wikipedia.org/wiki/Boolean_data_type) 函數，因此它使用 [_∨_ 表示邏輯或 (logical or)](https://en.wikipedia.org/wiki/Logical_disjunction) 以及 [_∧_ 表示邏輯及 (logical and)](https://en.wikipedia.org/wiki/Logical_conjunction)。

如果以下任何條件為真，我們就會發生異常停止：

- **_μ<sub>g</sub> < C(σ,μ,A,I)_**
  正如我們在第 9.2 節中看到的，_C_ 是指定燃料成本的函數。沒有足夠的剩餘燃料來支付下一個操作碼。

- **_δ<sub>w</sub>=∅_**
  如果一個操作碼彈出的項目數量未定義，那麼該操作碼本身就是未定義的。

- **_|| μ<sub>s</sub> || < δ<sub>w</sub>_**
  堆疊反向溢位 (Stack underflow)，堆疊中沒有足夠的項目供目前的操作碼使用。

- **_w = JUMP ∧ μ<sub>s</sub>[0]∉D(I<sub>b</sub>)_**
  操作碼是 [`JUMP`](https://www.evm.codes/#56)，且地址不是 [`JUMPDEST`](https://www.evm.codes/#5b)。跳轉<em>只有</em>在目的地是 [`JUMPDEST`](https://www.evm.codes/#5b) 時才有效。

- **_w = JUMPI ∧ μ<sub>s</sub>[1]≠0 ∧ μ<sub>s</sub>[0] ∉ D(I<sub>b</sub>)_**
  操作碼是 [`JUMPI`](https://www.evm.codes/#57)，條件為真（非零）因此應該發生跳轉，且地址不是 [`JUMPDEST`](https://www.evm.codes/#5b)。跳轉<em>只有</em>在目的地是 [`JUMPDEST`](https://www.evm.codes/#5b) 時才有效。

- **_w = RETURNDATACOPY ∧ μ<sub>s</sub>[1]+μ<sub>s</sub>[2]>|| μ<sub>o</sub> ||_**
  操作碼是 [`RETURNDATACOPY`](https://www.evm.codes/#3e)。在這個操作碼中，堆疊元素 _μ<sub>s</sub>[1]_ 是從傳回資料緩衝區讀取的偏移量，而堆疊元素 _μ<sub>s</sub>[2]_ 是資料的長度。當你嘗試讀取超出傳回資料緩衝區末端時，就會發生此條件。請注意，對於呼叫資料或程式碼本身並沒有類似的條件。當你嘗試讀取超出這些緩衝區的末端時，你只會得到零。

- **_|| μ<sub>s</sub> || - δ<sub>w</sub> + α<sub>w</sub> > 1024_**

  堆疊溢位。如果執行該操作碼將導致堆疊超過 1024 個項目，則中止。

- **_¬I<sub>w</sub> ∧ W(w,μ)_**
  我們是否以靜態方式運行（[¬ 是否定](https://en.wikipedia.org/wiki/Negation)，當我們被允許改變區塊鏈狀態時 _I<sub>w</sub>_ 為真）？如果是這樣，而我們正嘗試進行改變狀態的操作，它就無法發生。

  函數 _W(w,μ)_ 在後面的方程式 159 中定義。如果以下條件之一為真，則 _W(w,μ)_ 為真：

  - **_w ∈ \{CREATE, CREATE2, SSTORE, SELFDESTRUCT}_**
    這些操作碼會改變狀態，無論是透過建立新合約、儲存值還是銷毀目前合約。在此版本黃皮書之後新增的 `TSTORE`，在靜態上下文中也是被禁止的。

  - **_LOG0≤w ∧ w≤LOG4_**
    如果我們被靜態呼叫，我們就不能發出日誌條目。
    日誌操作碼都在 [`LOG0` (A0)](https://www.evm.codes/#a0) 和 [`LOG4` (A4)](https://www.evm.codes/#a4) 之間的範圍內。
    日誌操作碼後面的數字指定了日誌條目包含多少個主題 (topics)。
  - **_w=CALL ∧ μ<sub>s</sub>[2]≠0_**
    當你處於靜態時，你可以呼叫另一個合約，但如果你這樣做，你不能向它轉帳 ETH。

- **_w = SSTORE ∧ μ<sub>g</sub> ≤ G<sub>callstipend</sub>_**
  除非你有超過 G<sub>callstipend</sub>（在附錄 G 中定義為 2300）的燃料，否則你不能執行 [`SSTORE`](https://www.evm.codes/#55)。

## 9.4.3 跳轉目的地有效性 {#943-jump-dest-valid}

在這裡，我們正式定義什麼是 [`JUMPDEST`](https://www.evm.codes/#5b) 操作碼。我們不能只尋找位元組值 0x5B，因為它可能在 PUSH 內部（因此是資料而不是操作碼）。

在方程式 (162) 中，我們定義了一個函數 _N(i,w)_。第一個參數 _i_ 是操作碼的位置。第二個參數 _w_ 是操作碼本身。如果 _w∈[PUSH1, PUSH32]_，這意味著操作碼是一個 PUSH（方括號定義了包含端點的範圍）。在這種情況下，下一個操作碼位於 _i+2+(w−PUSH1)_。對於 [`PUSH1`](https://www.evm.codes/#60)，我們需要前進兩個位元組（PUSH 本身和一個位元組的值），對於 [`PUSH2`](https://www.evm.codes/#61)，我們需要前進三個位元組，因為它是一個兩個位元組的值，依此類推。所有其他 EVM 操作碼都只有一個位元組長，所以在所有其他情況下 _N(i,w)=i+1_。

這個函數在方程式 (161) 中用於定義 _D<sub>J</sub>(c,i)_，它是程式碼 _c_ 中從操作碼位置 _i_ 開始的所有有效跳轉目的地的[集合 (set)](<https://en.wikipedia.org/wiki/Set_(mathematics)>)。這個函數是遞迴定義的。如果 _i≥||c||_，這意味著我們處於或超過了程式碼的末端。我們不會再找到任何跳轉目的地，所以只需傳回空集合。

在所有其他情況下，我們透過前往下一個操作碼並取得從它開始的集合來查看程式碼的其餘部分。_c[i]_ 是目前的操作碼，所以 _N(i,c[i])_ 是下一個操作碼的位置。因此，_D<sub>J</sub>(c,N(i,c[i]))_ 是從下一個操作碼開始的有效跳轉目的地集合。如果目前的操作碼不是 `JUMPDEST`，只需傳回該集合。如果是 `JUMPDEST`，則將其包含在結果集合中並傳回。
## 9.4.4 正常停止 {#944-normal-halt}

停止函數 _H_ 可以傳回三種類型的值。

- 如果我們不在停止操作碼中，則傳回 _∅_，即空集合。按照慣例，此值被解釋為布林值假 (false)。
- 如果我們有一個不產生輸出的停止操作碼（[`STOP`](https://www.evm.codes/#00) 或 [`SELFDESTRUCT`](https://www.evm.codes/#ff)），則傳回一個大小為零位元組的序列作為傳回值。請注意，這與空集合非常不同。這個值意味著 EVM 確實停止了，只是沒有傳回資料可讀取。（另請注意，自 [EIP-6780](https://eips.ethereum.org/EIPS/eip-6780) 以來，`SELFDESTRUCT` 只有在建立合約的同一筆交易中被呼叫時才會刪除合約。否則，它只會轉帳合約的 ETH。）
- 如果我們有一個確實產生輸出的停止操作碼（[`RETURN`](https://www.evm.codes/#f3) 或 [`REVERT`](https://www.evm.codes/#fd)），則傳回由該操作碼指定的位元組序列。這個序列取自記憶體，堆疊頂部的值 (_μ<sub>s</sub>[0]_) 是第一個位元組，其後的值 (_μ<sub>s</sub>[1]_) 是長度。

## H.2 指令集 {#h2-instruction-set}

在我們進入 EVM 的最後一個小節 9.5 之前，讓我們先來看看指令本身。它們在從第 30 頁開始的附錄 H.2 中定義。任何未指定為隨該特定操作碼改變的內容，都預期保持不變。會改變的變數會以 \<something\>′ 來指定。

例如，讓我們來看看 [`ADD`](https://www.evm.codes/#01) 操作碼。

| 值 | 助記符 | δ   | α   | 描述                                               |
| ----: | -------- | --- | --- | --------------------------------------------------------- |
|  0x01 | ADD      | 2   | 1   | 加法運算。                                       |
|       |          |     |     | _μ′<sub>s</sub>[0] ≡ μ<sub>s</sub>[0] + μ<sub>s</sub>[1]_ |

_δ_ 是我們從堆疊中彈出的值數量。在這種情況下是兩個，因為我們正在將最上面的兩個值相加。

_α_ 是我們推回的值數量。在這種情況下是一個，即總和。

所以新的堆疊頂部 (_μ′<sub>s</sub>[0]_) 是舊的堆疊頂部 (_μ<sub>s</sub>[0]_) 和它下方舊值 (_μ<sub>s</sub>[1]_) 的總和。

與其用一份「讓人眼花撩亂的清單」來瀏覽所有操作碼，本文只解釋那些引入新概念的操作碼。

| 值 | 助記符  | δ   | α   | 描述                                                                                                |
| ----: | --------- | --- | --- | ---------------------------------------------------------------------------------------------------------- |
|  0x20 | KECCAK256 | 2   | 1   | 計算 Keccak-256 雜湊。                                                                                   |
|       |           |     |     | _μ′<sub>s</sub>[0] ≡ KEC(μ<sub>m</sub>[μ<sub>s</sub>[0] . . . (μ<sub>s</sub>[0] + μ<sub>s</sub>[1] − 1)])_ |
|       |           |     |     | _μ′<sub>i</sub> ≡ M(μ<sub>i</sub>,μ<sub>s</sub>[0],μ<sub>s</sub>[1])_                                      |

這是第一個存取記憶體的操作碼（在這種情況下，是唯讀的）。然而，它可能會擴展超出記憶體目前的限制，所以我們需要更新 _μ<sub>i</sub>_。我們使用第 30 頁方程式 330 中定義的 _M_ 函數來執行此操作。

| 值 | 助記符 | δ   | α   | 描述                       |
| ----: | -------- | --- | --- | --------------------------------- |
|  0x31 | BALANCE  | 1   | 1   | 取得給定帳戶的餘額。 |
|       |          |     |     | ...                               |

我們需要尋找其餘額的地址是 _μ<sub>s</sub>[0] mod 2<sup>160</sup>_。堆疊的頂部是地址，但因為地址只有 160 位元，我們計算該值的[模除 (modulo)](https://en.wikipedia.org/wiki/Modulo_operation) 2<sup>160</sup>。

如果 _σ[μ<sub>s</sub>[0] mod 2<sup>160</sup>] ≠ ∅_，這意味著有關於此地址的資訊。在這種情況下，_σ[μ<sub>s</sub>[0] mod 2<sup>160</sup>]<sub>b</sub>_ 是該地址的餘額。如果 _σ[μ<sub>s</sub>[0] mod 2<sup>160</sup>] = ∅_，這意味著此地址未初始化且餘額為零。你可以在第 4 頁的第 4.1 節中看到帳戶資訊欄位的清單。

第二個方程式 _A'<sub>a</sub> ≡ A<sub>a</sub> ∪ \{μ<sub>s</sub>[0] mod 2<sup>160</sup>\}_，與存取熱儲存（最近存取過且可能被快取的儲存）和冷儲存（尚未存取過且可能在較慢的儲存中，檢索成本較高）之間的成本差異有關。_A<sub>a</sub>_ 是交易先前存取過的地址清單，因此存取這些地址應該更便宜，如第 9 頁的第 6.1 節所定義。你可以在 [EIP-2929](https://eips.ethereum.org/EIPS/eip-2929) 中閱讀更多關於此主題的資訊。

| 值 | 助記符 | δ   | α   | 描述                             |
| ----: | -------- | --- | --- | --------------------------------------- |
|  0x8F | DUP16    | 16  | 17  | 複製第 16 個堆疊項目。              |
|       |          |     |     | _μ′<sub>s</sub>[0] ≡ μ<sub>s</sub>[15]_ |

請注意，要使用任何堆疊項目，我們需要將其彈出，這意味著我們還需要彈出它上面的所有堆疊項目。在 [`DUP<n>`](https://www.evm.codes/#8f) 和 [`SWAP<n>`](https://www.evm.codes/#9f) 的情況下，這意味著必須彈出然後推入多達十六個值。
## 9.5 執行週期 {#95-exec-cycle}

現在我們已經擁有了所有的部分，終於可以理解 EVM 的執行週期是如何記錄的了。

方程式 (164) 說明，給定狀態：

- _σ_（全域區塊鏈狀態）
- _μ_（EVM 狀態）
- _A_（子狀態，交易結束時要發生的變更）
- _I_（執行環境）

新狀態為 _(σ', μ', A', I')_。

方程式 (165)-(167) 定義了堆疊以及由於操作碼 (_μ<sub>s</sub>_) 引起的堆疊變化。方程式 (168) 是燃料 (_μ<sub>g</sub>_) 的變化。方程式 (169) 是程式計數器 (_μ<sub>pc</sub>_) 的變化。最後，方程式 (170)-(173) 指定其他參數保持不變，除非被操作碼明確改變。

至此，EVM 已被完整定義。
## 結論 {#conclusion}

數學符號是精確的，並使得黃皮書能夠指定以太坊的每一個細節。然而，它確實有一些缺點：

- 它只能被人類理解，這意味著[合規性測試](https://github.com/ethereum/tests)必須手動編寫。
- 程式設計師了解電腦程式碼。
  他們可能了解也可能不了解數學符號。

基於這些原因，[共識層規範](https://github.com/ethereum/consensus-specs)是用 Python 編寫的，[執行層規範](https://github.com/ethereum/execution-specs)也是如此。Python 執行層規範現在是 EVM 運作方式的維護參考，它包含了黃皮書未涵蓋的升級變更。黃皮書仍然是一個有用的正式描述，能夠閱讀它有助於你閱讀其他相關的數學論文。
