---
title: "⁦كيفية استخدام سليذر للعثور على أخطاء العقود الذكية⁩"
description: "⁦كيفية استخدام سليذر للعثور تلقائيًا على الأخطاء في العقود الذكية⁩"
author: "تريل أوف بيتس"
lang: ar
tags:
  - Solidity
  - العقود الذكية
  - الأمان
  - الاختبار
skill: advanced
breadcrumb: "⁦سليذر⁩"
published: 2020-06-09
source: Building secure contracts
sourceUrl: https://github.com/crytic/slither/tree/master/docs/src/tutorials
---

## كيفية استخدام سليذر {#how-to-use-slither}

الهدف من هذا البرنامج التعليمي هو إظهار كيفية استخدام سليذر للعثور تلقائيًا على الأخطاء في العقود الذكية.

- [التثبيت](#installation)
- [استخدام سطر الأوامر](#command-line)
- [مقدمة في التحليل الثابت](#static-analysis): مقدمة موجزة عن التحليل الثابت
- [API](#api-basics): وصف API الخاص بلغة Python

## التثبيت {#installation}

يتطلب Slither إصدار <span dir="ltr">Python 3.10</span> أو أحدث. يمكن تثبيته باستخدام [uv](https://github.com/astral-sh/uv)، أو باستخدام pip داخل بيئة افتراضية، أو باستخدام Docker.

تثبيت Slither من خلال uv:

```sh
uv tool install slither-analyzer
```

تثبيت Slither من خلال pip، داخل بيئة افتراضية:

```sh
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install slither-analyzer
```

ما لم يكن مشروعك يستخدم [إطار عمل تجميع مدعوم](https://github.com/crytic/crytic-compile) مثل Foundry أو Hardhat، فإن Slither يحتاج إلى مترجم Solidity (`solc`). يتيح لك [solc-select](https://github.com/crytic/solc-select) تثبيت إصدارات المترجم والتبديل بينها. يتضمنه تثبيت pip أعلاه في البيئة الافتراضية؛ أما مع uv، فقم بتثبيته باستخدام `uv tool install solc-select`. اختر الإصدار الذي تستخدمه عقودك، على سبيل المثال:

```sh
solc-select install 0.8.28
solc-select use 0.8.28
```

تثبيت Slither من خلال Docker:

```sh
docker pull ghcr.io/trailofbits/eth-security-toolbox:nightly
docker run -it -v "$PWD":/share ghcr.io/trailofbits/eth-security-toolbox:nightly
```

_يقوم الأمر الأخير بتشغيل [eth-security-toolbox](https://github.com/trailofbits/eth-security-toolbox) في Docker لديه حق الوصول إلى دليلك الحالي. يمكنك تغيير الملفات من مضيفك، وتشغيل الأدوات على الملفات من Docker_

داخل Docker، قم بتشغيل:

```sh
cd /share
```

تأتي الصورة مع عدة إصدارات `solc` مثبتة مسبقًا. استخدم `solc-select versions` لسردها، و`solc-select install` و`solc-select use` كما هو موضح أعلاه لتغيير الإصدارات.

### تشغيل برنامج نصي {#running-a-script}

لتشغيل برنامج نصي بلغة Python باستخدام <span dir="ltr">Python 3</span>:

```sh
python3 script.py
```

### سطر الأوامر {#command-line}

**سطر الأوامر مقابل البرامج النصية المعرفة من قبل المستخدم.** يأتي Slither مع مجموعة من الكواشف المحددة مسبقًا التي تعثر على العديد من الأخطاء الشائعة. سيؤدي استدعاء Slither من سطر الأوامر إلى تشغيل جميع الكواشف، دون الحاجة إلى معرفة تفصيلية بالتحليل الثابت:

```sh
slither project_paths
```

بالإضافة إلى الكواشف، يتمتع Slither بقدرات مراجعة التعليمات البرمجية من خلال [طابعاته](https://github.com/crytic/slither#printers) و[أدواته](https://github.com/crytic/slither#tools).

## التحليل الثابت {#static-analysis}

تم وصف قدرات وتصميم إطار عمل التحليل الثابت لسليذر في منشورات المدونة ([1](https://blog.trailofbits.com/2018/10/19/slither-a-solidity-static-analysis-framework/)، [2](https://blog.trailofbits.com/2019/05/27/slither-the-leading-static-analyzer-for-smart-contracts/)) و[ورقة أكاديمية](https://github.com/trailofbits/publications/blob/master/papers/wetseb19.pdf).

يوجد التحليل الثابت بأشكال مختلفة. من المحتمل أنك تدرك أن المترجمات مثل [clang](https://clang-analyzer.llvm.org/) و[gcc](https://lwn.net/Articles/806099/) تعتمد على تقنيات البحث هذه، ولكنه يدعم أيضًا أدوات مثل ([Infer](https://fbinfer.com/)، و[CodeClimate](https://codeclimate.com/)، و[FindBugs](https://findbugs.sourceforge.net/)) والأدوات القائمة على الأساليب الرسمية مثل [Frama-C](https://frama-c.com/) و[Polyspace](https://www.mathworks.com/products/polyspace.html).

لن نقوم بمراجعة شاملة لتقنيات التحليل الثابت والباحثين هنا. بدلاً من ذلك، سنركز على ما هو مطلوب لفهم كيفية عمل سليذر حتى تتمكن من استخدامه بشكل أكثر فعالية للعثور على الأخطاء وفهم التعليمات البرمجية.

- [تمثيل التعليمات البرمجية](#code-representation)
- [تحليل التعليمات البرمجية](#analysis)
- [التمثيل الوسيط](#intermediate-representation)

### تمثيل التعليمات البرمجية {#code-representation}

على عكس التحليل الديناميكي، الذي يحلل مسار تنفيذ واحد، يحلل التحليل الثابت جميع المسارات في وقت واحد. للقيام بذلك، فإنه يعتمد على تمثيل مختلف للتعليمات البرمجية. أكثر تمثيلين شيوعًا هما شجرة بناء الجملة المجردة (AST) ورسم تدفق التحكم (CFG).

### أشجار بناء الجملة المجردة (AST) {#abstract-syntax-trees-ast}

تُستخدم AST في كل مرة يقوم فيها المترجم بتحليل التعليمات البرمجية. ربما تكون البنية الأساسية التي يمكن إجراء التحليل الثابت عليها.

باختصار، AST هي شجرة منظمة حيث تحتوي كل ورقة عادةً على متغير أو ثابت، وتكون العقد الداخلية عبارة عن معاملات أو عمليات تدفق التحكم. ضع في اعتبارك التعليمات البرمجية التالية:

```solidity
function safeAdd(uint a, uint b) pure internal returns(uint){
    if(a + b <= a){
        revert();
    }
    return a + b;
}
```

تظهر AST المقابلة في:

![AST](./ast.png)

يستخدم Slither شجرة AST المُصدرة بواسطة solc.

على الرغم من سهولة بنائها، إلا أن AST عبارة عن بنية متداخلة. في بعض الأحيان، لا يكون هذا هو الأسهل في التحليل. على سبيل المثال، لتحديد العمليات التي يستخدمها التعبير `a + b <= a`، يجب عليك أولاً تحليل `<=` ثم `+`. يتمثل النهج الشائع في استخدام ما يسمى بنمط الزائر (visitor pattern)، والذي يتنقل عبر الشجرة بشكل متكرر. يحتوي Slither على زائر عام في [`ExpressionVisitor`](https://github.com/crytic/slither/blob/master/slither/visitors/expression/expression.py).

تستخدم التعليمات البرمجية التالية `ExpressionVisitor` لاكتشاف ما إذا كان التعبير يحتوي على عملية جمع:

```python
from slither.visitors.expression.expression import ExpressionVisitor
from slither.core.expressions.binary_operation import BinaryOperationType

class HasAddition(ExpressionVisitor):

    def __init__(self, expression):
        # يجب تعيينه قبل super().__init__()، والذي يزور التعبير
        self._result = False
        super().__init__(expression)

    def result(self):
        return self._result

    def _post_binary_operation(self, expression):
        if expression.type == BinaryOperationType.ADDITION:
            self._result = True

visitor = HasAddition(expression) # expression هو التعبير المراد اختباره
print(f'The expression {expression} has a addition: {visitor.result()}')
```

### رسم تدفق التحكم (CFG) {#control-flow-graph-cfg}

ثاني أكثر تمثيل للتعليمات البرمجية شيوعًا هو رسم تدفق التحكم (CFG). كما يوحي اسمه، فهو تمثيل قائم على الرسم البياني يعرض جميع مسارات التنفيذ. تحتوي كل عقدة على تعليمة واحدة أو عدة تعليمات. تمثل الحواف في الرسم البياني عمليات تدفق التحكم (if/then/else، loop، إلخ). إن CFG للمثال السابق هو:

![CFG](./cfg.png)

إن CFG هو التمثيل الذي تُبنى عليه معظم التحليلات.

توجد العديد من تمثيلات التعليمات البرمجية الأخرى. لكل تمثيل مزايا وعيوب وفقًا للتحليل الذي تريد إجراؤه.

### التحليل {#analysis}

أبسط أنواع التحليلات التي يمكنك إجراؤها باستخدام سليذر هي التحليلات النحوية.

### التحليل النحوي {#syntax-analysis}

يمكن لسليذر التنقل عبر المكونات المختلفة للتعليمات البرمجية وتمثيلها للعثور على التناقضات والعيوب باستخدام نهج يشبه مطابقة الأنماط.

على سبيل المثال، تبحث أجهزة الكشف التالية عن المشكلات المتعلقة ببناء الجملة:

- [تظليل متغير الحالة (State variable shadowing)](https://github.com/crytic/slither/wiki/Detector-Documentation#state-variable-shadowing): يكرر عبر جميع متغيرات الحالة ويتحقق مما إذا كان أي منها يظلل متغيرًا من عقد موروث ([state.py#L51-L62](https://github.com/crytic/slither/blob/0441338e055ab7151b30ca69258561a5a793f8ba/slither/detectors/shadowing/state.py#L51-L62))

- [واجهة <span dir="ltr">ERC-20</span> غير صحيحة](https://github.com/crytic/slither/wiki/Detector-Documentation#incorrect-erc20-interface): يبحث عن تواقيع دوال <span dir="ltr">ERC-20</span> غير الصحيحة ([incorrect_erc20_interface.py#L34-L55](https://github.com/crytic/slither/blob/0441338e055ab7151b30ca69258561a5a793f8ba/slither/detectors/erc/incorrect_erc20_interface.py#L34-L55))

### التحليل الدلالي {#semantic-analysis}

على عكس التحليل النحوي، سيتعمق التحليل الدلالي ويحلل "معنى" التعليمات البرمجية. تتضمن هذه العائلة بعض الأنواع الواسعة من التحليلات. إنها تؤدي إلى نتائج أكثر قوة وفائدة، ولكنها أيضًا أكثر تعقيدًا في الكتابة.

تُستخدم التحليلات الدلالية لاكتشافات الثغرات الأمنية الأكثر تقدمًا.

#### تحليل تبعية البيانات {#fixed-point-computation}

يُقال إن المتغير `variable_a` يعتمد على بيانات `variable_b` إذا كان هناك مسار تتأثر فيه قيمة `variable_a` بـ `variable_b`.

في التعليمات البرمجية التالية، يعتمد `variable_a` على `variable_b`:

```solidity
// ...
variable_a = variable_b + 1;
```

يأتي سليذر مزودًا بقدرات [تبعية البيانات](https://github.com/crytic/slither/wiki/data-dependency) المدمجة، بفضل تمثيله الوسيط (تمت مناقشته في قسم لاحق).

يمكن العثور على مثال لاستخدام تبعية البيانات في [كاشف المساواة الصارمة الخطيرة](https://github.com/crytic/slither/wiki/Detector-Documentation#dangerous-strict-equalities). هنا سيبحث سليذر عن مقارنة المساواة الصارمة بقيمة خطيرة ([incorrect_strict_equality.py#L86-L87](https://github.com/crytic/slither/blob/6d86220a53603476f9567c3358524ea4db07fb25/slither/detectors/statements/incorrect_strict_equality.py#L86-L87))، وسيبلغ المستخدم أنه يجب عليه استخدام `>=` أو `<=` بدلاً من `==`، لمنع المهاجم من الإيقاع بالعقد. من بين أمور أخرى، سيعتبر الكاشف القيمة المرجعة لاستدعاء `balanceOf(address)` خطيرة ([incorrect_strict_equality.py#L63-L64](https://github.com/crytic/slither/blob/6d86220a53603476f9567c3358524ea4db07fb25/slither/detectors/statements/incorrect_strict_equality.py#L63-L64))، وسيستخدم محرك تبعية البيانات لتتبع استخدامها.

#### حساب النقطة الثابتة {#fixed-point-computation-2}

إذا كان تحليلك يتنقل عبر CFG ويتبع الحواف، فمن المحتمل أن ترى عقدًا تمت زيارتها بالفعل. على سبيل المثال، إذا تم تقديم حلقة كما هو موضح أدناه:

```solidity
for(uint i; i < range; ++i){
    variable_a += 1;
}
```

سيحتاج تحليلك إلى معرفة متى يتوقف. هناك استراتيجيتان رئيسيتان هنا: (1) التكرار على كل عقدة عددًا محدودًا من المرات، (2) حساب ما يسمى _النقطة الثابتة_ (fixpoint). تعني النقطة الثابتة أساسًا أن تحليل هذه العقدة لا يوفر أي معلومات مفيدة.

يمكن العثور على مثال لاستخدام النقطة الثابتة في كواشف إعادة الدخول: يستكشف Slither العقد، ويبحث عن الاستدعاءات الخارجية، والكتابة والقراءة في التخزين. بمجرد وصوله إلى نقطة ثابتة ([reentrancy.py#L312-L319](https://github.com/crytic/slither/blob/eef5df948b8992eff85786b6b0bb4a193933e2c9/slither/detectors/reentrancy/reentrancy.py#L312-L319))، فإنه يوقف الاستكشاف، ويحلل النتائج لمعرفة ما إذا كانت إعادة الدخول موجودة، من خلال أنماط إعادة الدخول المختلفة ([reentrancy_benign.py](https://github.com/crytic/slither/blob/b275bcc824b1b932310cf03b6bfb1a1fef0ebae1/slither/detectors/reentrancy/reentrancy_benign.py)، [reentrancy_read_before_write.py](https://github.com/crytic/slither/blob/b275bcc824b1b932310cf03b6bfb1a1fef0ebae1/slither/detectors/reentrancy/reentrancy_read_before_write.py)، [reentrancy_eth.py](https://github.com/crytic/slither/blob/b275bcc824b1b932310cf03b6bfb1a1fef0ebae1/slither/detectors/reentrancy/reentrancy_eth.py)).

تتطلب كتابة التحليلات باستخدام حساب النقطة الثابتة الفعال فهمًا جيدًا لكيفية نشر التحليل لمعلوماته.

### التمثيل الوسيط {#intermediate-representation}

التمثيل الوسيط (IR) هو لغة يُقصد بها أن تكون أكثر قابلية للتحليل الثابت من اللغة الأصلية. يترجم سليذر لغة Solidity إلى IR الخاص به: [SlithIR](https://github.com/crytic/slither/wiki/SlithIR).

فهم SlithIR ليس ضروريًا إذا كنت تريد فقط كتابة فحوصات أساسية. ومع ذلك، سيكون مفيدًا إذا كنت تخطط لكتابة تحليلات دلالية متقدمة. ستساعدك طابعات [SlithIR](https://github.com/crytic/slither/wiki/Printer-documentation#slithir) و[SSA](https://github.com/crytic/slither/wiki/Printer-documentation#slithir-ssa) على فهم كيفية ترجمة التعليمات البرمجية.

## أساسيات API {#api-basics}

يحتوي سليذر على API يتيح لك استكشاف السمات الأساسية للعقد ودواله.

لتحميل قاعدة تعليمات برمجية:

```python
from slither import Slither
slither = Slither('/path/to/project')

```

### استكشاف العقود والدوال {#exploring-contracts-and-functions}

يحتوي كائن `Slither` على:

- `contracts (list(Contract)`: قائمة العقود
- `contracts_derived (list(Contract)`: قائمة العقود التي لا يرثها عقد آخر (مجموعة فرعية من العقود)
- `get_contract_from_name (str)`: إرجاع قائمة بالعقود التي تحمل هذا الاسم (استخدم `[0]` للعقد الأول)

يحتوي كائن `Contract` على:

- `name (str)`: اسم العقد
- `functions (list(Function))`: قائمة الدوال
- `modifiers (list(Modifier))`: قائمة الدوال
- `all_functions_called (list(Function/Modifier))`: قائمة بجميع الدوال الداخلية التي يمكن للعقد الوصول إليها
- `inheritance (list(Contract))`: قائمة العقود الموروثة
- `get_function_from_signature (str)`: إرجاع دالة من توقيعها
- `get_modifier_from_signature (str)`: إرجاع مُعدِّل (Modifier) من توقيعه
- `get_state_variable_from_name (str)`: إرجاع متغير حالة من اسمه

يحتوي كائن `Function` أو `Modifier` على:

- `name (str)`: اسم الدالة
- `contract (contract)`: العقد الذي تم الإعلان عن الدالة فيه
- `nodes (list(Node))`: قائمة العقد التي يتكون منها CFG للدالة/المُعدِّل
- `entry_point (Node)`: نقطة الدخول إلى CFG
- `variables_read (list(Variable))`: قائمة المتغيرات المقروءة
- `variables_written (list(Variable))`: قائمة المتغيرات المكتوبة
- `state_variables_read (list(StateVariable))`: قائمة متغيرات الحالة المقروءة (مجموعة فرعية من `variables_read`)
- `state_variables_written (list(StateVariable))`: قائمة متغيرات الحالة المكتوبة (مجموعة فرعية من `variables_written`)
