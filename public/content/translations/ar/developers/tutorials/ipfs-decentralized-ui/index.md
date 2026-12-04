---
title: "⁦IPFS⁩ لواجهات المستخدم اللامركزية"
description: "يعلم هذا البرنامج التعليمي القارئ كيفية استخدام ⁦IPFS⁩ لتخزين واجهة المستخدم لتطبيق لامركزي (⁦dapp⁩). على الرغم من أن بيانات التطبيق ومنطق الأعمال لامركزية، إلا أنه بدون واجهة مستخدم مقاومة للرقابة، قد يفقد المستخدمون الوصول إليه على أي حال."
author: "أوري بوميرانتس"
tags: ["ipfs", "التطبيقات اللامركزية", "الواجهة الأمامية"]
skill: beginner
breadcrumb: "⁦IPFS⁩ لواجهات مستخدم التطبيقات اللامركزية (⁦dapps⁩)"
lang: ar
published: 2024-06-29
---

لقد كتبت <span dir="ltr">dapp</span> جديدًا ومذهلًا. حتى أنك كتبت [واجهة مستخدم](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/) له. ولكنك الآن تخشى أن يحاول شخص ما فرض الرقابة عليه من خلال إسقاط واجهة المستخدم الخاصة بك، والتي هي مجرد خادم واحد في السحابة. في هذا البرنامج التعليمي، ستتعلم كيفية تجنب الرقابة من خلال وضع واجهة المستخدم الخاصة بك على **[نظام الملفات بين الكواكب (<span dir="ltr">IPFS</span>)](https://docs.ipfs.tech/)** بحيث يتمكن أي شخص مهتم من تثبيتها على خادم للوصول إليها في المستقبل.

يمكنك استخدام خدمة استضافة تابعة لجهة خارجية للقيام بكل العمل. هذا البرنامج التعليمي مخصص للأشخاص الذين يرغبون في القيام بما يكفي لفهم ما يفعلونه حتى لو كان ذلك يتطلب المزيد من العمل.

## البدء محليًا {#getting-started-locally}

هناك العديد من [موفري <span dir="ltr">IPFS</span> التابعين لجهات خارجية](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service)، ولكن من الأفضل البدء بتشغيل <span dir="ltr">IPFS</span> محليًا للاختبار.

1. قم بتثبيت [واجهة مستخدم <span dir="ltr">IPFS</span>](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions).

2. قم بإنشاء دليل يحتوي على موقع الويب الخاص بك. إذا كنت تستخدم [<span dir="ltr">Vite</span>](https://vite.dev/)، فقم ببناء الموقع بمسارات أصول نسبية. تقدم البوابات موقعك تحت `/ipfs/<CID>/`، لذا فإن المسارات المطلقة الافتراضية (`/assets/...`) لن يتم تحميلها. قم بتشغيل هذا الأمر في مشروع <span dir="ltr">Vite</span> الخاص بك:

   ```sh
   pnpm vite build --base=./
   ```

   يوجد الإخراج في الدليل `dist`. بدلاً من ذلك، قم بتعيين `base: './'` في `vite.config.ts`.

3. في <span dir="ltr">IPFS Desktop</span>، انقر فوق **Import > Folder** وحدد الدليل الذي قمت بإنشائه في الخطوة السابقة.

4. حدد المجلد الذي قمت بتحميله للتو وانقر فوق **Rename**. امنحه اسمًا أكثر وضوحًا.

5. حدده مرة أخرى وانقر فوق **Share link**. انسخ عنوان <span dir="ltr">URL</span> إلى الحافظة. سيكون الرابط مشابهًا لـ `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. البوابات العامة مثل `ipfs.io` محدودة المعدل وقد تحظر بعض المحتوى، لذا استخدم بوابتك المحلية للاختبار.

6. انقر فوق **Status**. قم بتوسيع علامة التبويب **Advanced** لرؤية عنوان البوابة. على سبيل المثال، العنوان على نظامي هو `http://127.0.0.1:8080`.

7. اجمع المسار من خطوة الرابط مع عنوان البوابة للعثور على عنوانك. على سبيل المثال، بالنسبة للمثال أعلاه، عنوان <span dir="ltr">URL</span> هو `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. افتح عنوان <span dir="ltr">URL</span> هذا في متصفح لرؤية موقعك.

## الرفع {#uploading}

الآن يمكنك استخدام <span dir="ltr">IPFS</span> لتقديم الملفات محليًا، وهو أمر ليس مثيرًا للغاية. الخطوة التالية هي إتاحتها للعالم عندما تكون غير متصل بالإنترنت.

هناك عدد من [خدمات التثبيت](https://docs.ipfs.tech/concepts/persistence/#pinning-services) المعروفة. اختر واحدة منها. أيًا كانت الخدمة التي تستخدمها، ستحتاج إلى إنشاء حساب وتزويدها بـ **معرف المحتوى (<span dir="ltr">CID</span>)** الموجود في <span dir="ltr">IPFS desktop</span> الخاص بك.

شخصيًا، وجدت أن [<span dir="ltr">4EVERLAND</span>](https://docs.4everland.org/storage/4ever-pin/guides) هي الأسهل في الاستخدام. إليك التوجيهات الخاصة بها:

1. تصفح إلى [لوحة التحكم](https://dashboard.4everland.org/overview) وسجل الدخول باستخدام محفظتك.

2. في الشريط الجانبي الأيسر، انقر فوق **Storage > 4EVER Pin**.

3. انقر فوق **Upload > Selected CID**. امنح محتواك اسمًا وقدم الـ <span dir="ltr">CID</span> من <span dir="ltr">IPFS desktop</span>. الـ <span dir="ltr">CID</span> إما أن يكون الإصدار 0، والذي يبدأ بـ `Qm` (على سبيل المثال، `QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`)، أو [الإصدار 1](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1)، والذي يبدأ عادةً بـ `bafy` (على سبيل المثال، `bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`).

4. الحالة الأولية هي **Queued**. أعد التحميل حتى تتغير إلى **Pinned**.

5. انقر فوق الـ <span dir="ltr">CID</span> الخاص بك للحصول على الرابط. يمكنك رؤية تطبيقي [هنا](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/).

6. الحسابات المجانية لها مساحة تخزين ومدة تثبيت محدودة. تحقق من [أسعار <span dir="ltr">4EVERLAND</span>](https://docs.4everland.org/get-started/billing-and-pricing) لمعرفة الشروط الحالية.

## الاستخدام من <span dir="ltr">IPFS</span> {#using-from-ipfs}

في هذه المرحلة، لديك رابط إلى بوابة مركزية تقدم محتوى <span dir="ltr">IPFS</span> الخاص بك. باختصار، قد تكون واجهة المستخدم الخاصة بك أكثر أمانًا بعض الشيء ولكنها لا تزال غير مقاومة للرقابة. للحصول على مقاومة حقيقية للرقابة، يحتاج المستخدمون إلى استخدام <span dir="ltr">IPFS</span> [مباشرة من المتصفح](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites).

بمجرد تثبيت ذلك (وعمل <span dir="ltr">IPFS desktop</span>)، يمكنك الانتقال إلى `/ipfs/<CID>` على أي بوابة (على سبيل المثال، `http://127.0.0.1:8080/ipfs/<CID>`) وستحصل على هذا المحتوى، مقدمًا بطريقة لامركزية.

## العيوب {#drawbacks}

لا يمكنك حذف ملفات <span dir="ltr">IPFS</span> بشكل موثوق، لذا طالما أنك تقوم بتعديل واجهة المستخدم الخاصة بك، فمن الأفضل على الأرجح إما تركها مركزية، أو استخدام [نظام الأسماء بين الكواكب (<span dir="ltr">IPNS</span>)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs)، وهو نظام يوفر قابلية التغيير فوق <span dir="ltr">IPFS</span>. بالطبع، أي شيء قابل للتغيير يمكن فرض الرقابة عليه، في حالة <span dir="ltr">IPNS</span> من خلال الضغط على الشخص الذي يمتلك المفتاح الخاص الذي يتوافق معه.

بالإضافة إلى ذلك، تواجه بعض الحزم مشكلة مع <span dir="ltr">IPFS</span>، لذا إذا كان موقع الويب الخاص بك معقدًا للغاية، فقد لا يكون هذا حلاً جيدًا. وبالطبع، أي شيء يعتمد على تكامل الخادم لا يمكن جعله لامركزيًا بمجرد وجود جانب العميل على <span dir="ltr">IPFS</span>.

## قابلية الاكتشاف عبر <span dir="ltr">ENS</span> {#discoverability}

يمكنك تعيين [تجزئة المحتوى](https://docs.ens.domains/ensip/7) لاسم <span dir="ltr">ENS</span> (مثل <span dir="ltr">vitalik.eth</span>) إلى <span dir="ltr">CID</span> الخاص بـ <span dir="ltr">IPFS</span>. يمكن للمستخدمين بعد ذلك الوصول إلى موقعك من خلال بوابة تدعم <span dir="ltr">ENS</span> مثل [<span dir="ltr">eth.limo</span>](https://eth.limo/) (على سبيل المثال، `https://vitalik.eth.limo`)، أو مباشرة في المتصفحات التي تحلل أسماء <span dir="ltr">ENS</span>. تذكر أن تحديث تجزئة المحتوى هو معاملة على السلسلة، لذا فإن كل إصدار جديد من واجهة المستخدم الخاصة بك يحتاج إلى واحدة.

## الخاتمة {#conclusion}

تمامًا كما تتيح لك إيثيريوم جعل جوانب قاعدة البيانات ومنطق الأعمال في تطبيقك اللامركزي (<span dir="ltr">dapp</span>) لامركزية، يتيح لك <span dir="ltr">IPFS</span> جعل واجهة المستخدم لامركزية. يتيح لك هذا إغلاق ناقل هجوم آخر ضد تطبيقك اللامركزي (<span dir="ltr">dapp</span>).

[انظر هنا للمزيد من أعمالي](https://cryptodocguy.pro/).
