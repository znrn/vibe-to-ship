---
title: Stripe首笔收款为什么还没到银行卡：等待期、状态与核对清单
description: Stripe 收到首笔正式订单款后，首次打款通常有 7～14 天等待期且无法申请免除。本文讲清待结算余额与打款状态的区别，教你核对预计到账日期、待验证事项和收款银行资料，超过 5 个工作日未入账时再按官方路径查询。
intent: 本人的合规 Stripe 商户账号已收到海外产品订单款，但首笔银行入账迟迟未到，想分清待结算余额与打款状态，核对预计日期、银行资料和待验证事项，再走官方查询
keyword: Stripe首笔收款为什么还没到银行卡
covers:
  - Stripe收款成功但首笔提现没到账
  - Stripe第一次打款要等多久
  - Stripe首笔结算超过预计日期怎么办
  - Stripe首笔打款延迟怎么查是否缺验证资料
stage: payment
kind: question
platforms: [web, app, desktop]
topics: [debug]
date: 2026-12-09
reviewed: 2026-12-09
answer: Stripe 收到首笔正式订单款后，首次打款通常有 7～14 天等待期（巴西等地区最长 30 天），用于风控且任何情况下都无法免除；测试模式订单不会触发真实打款。款项结算前会显示在待结算余额，期间改打款周期也不会提前到账。若超过预计日期未收到，先查后台和邮箱是否有待验证事项，并核对银行账号、开户名和币种；若已发出超过 5 个工作日未到账，带 Payout Trace ID 先联系银行，再凭银行书面证明找 Stripe 客服。
steps:
  - who: ai
    text: 让 Claude / Codex 只读检查网站当前连的是正式环境还是测试模式，并把后台英文提示翻译成操作清单
  - who: me
    text: 登录 Stripe 后台 Balances 与 Payouts 页面，分清待结算余额、打款状态和预计到账日
  - who: me
    text: 检查后台 Account status、Verifications 页面与注册邮箱，补齐缺失的身份、业务或银行验证资料
  - who: me
    text: 核对收款银行的账户类型、账号、路由号或银行代码、开户名与币种，确认与银行对账单完全一致
  - who: check
    text: 打款发出后满 5 个工作日仍未入账时，用后台的 Payout Trace ID 先问银行，再拿银行书面证明联系 Stripe 官方客服
handoff:
  prepare:
    - 你的网站或软件项目文件夹路径（仅用来确认当前收款连接的是正式环境还是测试模式）
    - 首笔客户订单的成交日期和状态（脱敏后的文字记录，不要带客户卡号或银行卡信息）
    - Stripe 后台 Balances 和 Payouts 页面显示的脱敏文字（例如当前属于 pending 还是 available，打款状态是 pending、in_transit、paid 还是 failed，以及预计日期）
    - Stripe 后台横幅或邮件里的英文报错、验证提示原文（去掉账号 ID、证件号和邮箱地址等敏感信息）
  prompts:
    - title: 排查是不是测试订单，并翻译后台提示
      text: |-
        我不会编程，用 AI 做的产品已经合规接入本人 Stripe 商户账号，但首笔收款还没到我的银行卡。
        首笔订单发生时间是 [大致日期]，Stripe 后台 Balances / Payouts 界面显示的脱敏状态是 [pending / in_transit / paid / failed，预计日期为 XXXX]。
        如果后台或邮件有英文提示，原文是：[粘贴脱敏后的英文提示，不带证件号、卡号和密钥]。
        请你先做两件事，不要读取密钥文件、不要改代码、不要部署：
        1. 只读检查 [项目文件夹] 里的支付配置和环境变量名，确认线上网站当前调用的是正式环境（Live mode）还是测试环境（Test mode）；
        2. 对照 Stripe 官方 Payouts 和 Verification 规则，用大白话解释我当前停在哪一步，列出我要在 Stripe 后台亲自检查的页面名称和资料项。
    - title: 起草联系银行或 Stripe 客服的核对模板
      text: |-
        我的这笔 Stripe 打款在后台显示已经发出，超过预计日期 5 个工作日还没到银行卡，我准备先联系收款银行，再视情况联系 Stripe 客服。
        请帮我用英文和中文各写一份简洁的查询说明模板，留出 [银行账户后四位]、[预计到账日期]、[打款准确金额与币种]、[Payout Trace ID] 等占位符让我自己填写，不要替我编造任何账号或交易数字。
        另外列一份需要向银行索取「书面未收款确认函」时要确认的关键信息清单，方便我后续提交给 Stripe 官方客服。
humanOnly:
  - text: 亲自登录 Stripe Dashboard，查看 Balances 与 Payouts 页面，确认首笔订单是否为正式环境收款、当前处于等待期还是已经生成打款记录
  - text: 检查 Dashboard 顶部通知、Account status / Verifications 页面及注册邮箱，亲自上传缺失的身份、业务或银行核验文件
  - text: 在 Settings > Business > Bank accounts and currencies（需 Admin 或 Owner 权限）核对或修改银行账号、路由号/银行代码、开户名和结算币种
  - text: 若银行退回打款或出现 failed 提示，按银行与 Stripe 要求核实账户并提交银行有效证明、对账单或网银截图等文件，在后台点击 Resume Payouts
  - text: 若已发出满 5 个工作日仍未到账，本人带着 Payout Trace ID 联系银行；银行查不到时索取书面未收款证明，提交给 Stripe 官方客服
verify:
  - 确认项目线上环境确实连接在 Stripe 正式模式（Live mode），首笔订单不是测试模式下的模拟交易
  - 分清资金是在待结算余额（pending），还是已生成状态为 pending、in_transit 或 paid 的打款记录
  - 后台 Account status 与 Verifications 页面没有未完成的限制或补件通知，注册邮箱也没有漏看的行动提醒邮件
  - 绑定的银行账户为符合要求的支票/往来账户（checking account），户名、账号、路由号和结算币种与银行对账单完全一致
  - 超过预计日且打款已发出满 5 个工作日仍未到账时，已拿到 Payout Trace ID 与银行书面未收款说明并提交官方支持
troubleshoot:
  - symptom: 订单收款成功了，但后台一直只看到待结算余额，改了每日打款也没马上打过来
    cause: 新账号首笔打款有 7～14 天风控等待期（部分地区可达 30 天），且修改打款周期不会提前让待结算余额变成可用余额，修改内容也要等等待期结束后才生效
    say: 我的 Stripe 账号刚收到首笔正式付款，目前余额显示在 pending，修改成每日打款也没立刻打款。请结合我的首次收款日期和地区，对照 Stripe 官方规则帮我核对正常的等待期和结算节奏，不更改代码。
  - symptom: 后台预计到账日期到了，结果日期一直往后推迟
    cause: 预计日期反复顺延通常是因为账号触发了待完成的验证要求（Account verification），打款被系统自动暂停
    say: 我在 Stripe 后台看到打款的预计日期一直往后推，这是我脱敏后的后台提示文字：[粘贴提示]。请帮我翻译需要补充哪类验证信息，并列出我登录后台要核对的菜单路径。
  - symptom: 后台状态早就显示 paid，银行卡却好几天没看到钱，甚至几天后变成了 failed
    cause: 银行仍在处理入账（周末或节假日会顺延），或者银行因卡号、开户名、币种不一致拒收退回，Stripe 会在最多 5 个工作日内把状态从 paid 改成 failed
    say: 我的 Stripe 打款状态原本显示 paid，但银行没收到（或现在变成了 failed，报错提示是 [脱敏报错]）。请用大白话解释可能的原因，列出我要跟银行和 Stripe 后台核对的字段清单。
  - symptom: 打款显示是测试数据，或者测试和正式环境的收款混在了一起
    cause: 网站部署时用了测试模式的 API 密钥，测试收款不会触发真实银行打款
    say: 请只读检查 [项目文件夹] 的支付接口和环境变量配置，确认正式域名有没有误用测试环境凭据，给出需要我核对的变量名清单，不读取密钥值。
    link: preview-production-data-isolation
boundaries:
  - 不把 Stripe 登录密码、Secret Key（sk_live_ 开头）、银行卡完整账号或验证码发给 AI
  - 不让 AI 替你登录 Stripe 后台、修改收款银行卡号、提交实名文件或联系客服
  - 不通过更换地区、借用他人主体或虚假业务信息来规避 Stripe 的地区限制与核验要求
  - 不对未核实到账的资金提前承诺固定入账小时数，也不把测试模式收款当成真实可提现收入
aiRun: true
sources:
  - title: Stripe：Waiting on your first Stripe payout? What you need to know
    url: https://support.stripe.com/questions/waiting-on-your-first-stripe-payout-what-you-need-to-know
  - title: Stripe：Where is my payout? FAQ for late and missing payouts
    url: https://support.stripe.com/questions/where-is-my-payout-faq-for-late-and-missing-payouts
  - title: Stripe：Receive payouts from Stripe
    url: https://docs.stripe.com/payouts
  - title: Stripe：Add a bank account for payouts
    url: https://support.stripe.com/questions/add-a-bank-account-for-payouts
  - title: Stripe：Bank accounts and payouts FAQ
    url: https://support.stripe.com/questions/bank-accounts-and-payouts-faq
  - title: Stripe：Rejected payouts
    url: https://support.stripe.com/questions/rejected-payouts
  - title: Stripe：Find the Payout Trace ID to help your bank track a missing payout
    url: https://support.stripe.com/questions/find-the-payout-trace-id-to-help-your-bank-track-a-missing-payout
  - title: Stripe：Payout schedules FAQ
    url: https://support.stripe.com/questions/payout-schedules-faq
  - title: Stripe：The Payout object
    url: https://docs.stripe.com/api/payouts/object
  - title: Stripe：The Balance object
    url: https://docs.stripe.com/api/balance/balance_object
faq:
  - q: Stripe 第一次打款要等多久？能找客服加急或免除吗？
    a: 收到第一笔正式环境收款后，首笔打款通常需要等待 7～14 天（多为 7 天，高风险行业可达 14 天，巴西等部分地区最长可达 30 天）。Stripe 官方明确说明这段等待期用于风险控制，在任何情况下都无法免除或提前取消。
  - q: 我在 Stripe 后台把打款周期改成「每日」或「手动」，为什么钱还是没立刻到银行卡？
    a: 打款周期只决定 Stripe 多久向银行发起一次转账，不会缩短交易本身从待结算变成可用余额的时间，也跳不过首笔 7～14 天的等待期。在首笔等待期内修改打款方式或周期，也要等等待期结束后才会生效。
  - q: 如果我在打款发出后才发现银行卡信息填错了，改完银行卡这笔钱会转到新卡吗？
    a: 不会。只要一笔打款在后台已经显示为 in_transit 或 paid，之后修改的银行账户信息不会追溯到这笔打款，它仍会发往原来的银行账户，新卡号只对后续新生成的打款生效。如果原账户不存在或拒收，资金会退回你的 Stripe 余额，银行退回并通知 Stripe 最多可能需要 5 个工作日。
  - q: 余额已经显示在可用余额（Available）里了，为什么还是没有自动打出来？
    a: 常见原因有两个：一是可用余额还没达到该结算币种的最低打款门槛（一般本地币种最低为 1 个基础单位，比如 0.01 美元、1 欧元或 1 日元；如果开启了非主币种的多币种结算，门槛会更高，例如 250 美元或 200 欧元）；二是账号有待完成的验证事项或打款被手动暂停了。
  - q: 银行把我这笔 Stripe 打款退回并冻结了打款权限，要怎么恢复？
    a: 先按提示检查后台的银行账户信息并联系银行确认账户状态有效、未被限制且允许接收 Stripe 转账；如果仍无法恢复，按 Stripe 官方 FAQ 的要求准备银行账户有效证明信、作废支票、近期银行对账单、包含完整路由号与账号及户名的网银截图或银行书面白名单确认函之一联系 Stripe 客服，问题解决后再在后台点击 Resume Payouts。
stuckNext: 首笔打款顺利到账后，如果产品卖订阅制收费，记得把用户自助取消续费的入口和状态同步一起配齐
related:
  - overseas-payment-options
  - stripe-cancel-product-subscription
  - preview-production-data-isolation
sample: false
---

> 本文仅适用于**已合规开通并使用本人 Stripe 商户账号**收款的独立开发者。如果你还在对比自己符合哪种海外收款方式、能不能用 Stripe，先看 [海外收款方式：个人卖软件怎么选平台、算费用](/articles/overseas-payment-options/)。文中的等待天数、状态字段与查询流程均以 Stripe 英文官方文档为准，实际处理以你 Stripe 后台（Dashboard）和邮件通知为准。

网站或软件刚接到第一笔海外用户的订单，Stripe 后台已经显示收款成功，但过了好几天银行卡里一分钱都没进账——这是很多用 AI 做出第一个付费产品后最容易慌的时刻。

先稳住：**收款成功不等于钱已经从 Stripe 发出，更不等于已经进了银行卡**。按 Stripe 官方的结算机制，你只需要按顺序分清「是不是还在首笔等待期」「钱卡在待结算还是打款中」「有没有漏掉验证或填错银行资料」，就能确定现在是继续等、补资料，还是拿追踪号去找银行和官方客服。

## <span class="role-tag me">🧑 你来做</span> 先判断：首笔打款是在正常等待期，还是卡住了？

在怀疑钱丢了之前，先登录你的 Stripe 后台，对照以下四条规则判断是不是处于正常的等待期：

1. **确认这笔订单是正式收款，不是测试模式**：测试模式（Test mode）下的付款和模拟打款只用来跑通流程，不会经过银行处理，也不会真正打进你的银行卡。[来源：Stripe：Receive payouts from Stripe](https://docs.stripe.com/payouts)
2. **核对首笔 7～14 天等待期（无法免除）**：新账号收到第一笔**正式环境**付款后，Stripe 通常会安排在 **7～14 天**内完成首笔打款——多数低风险行业为 7 天，部分高风险行业可达 14 天，个别国家或地区（如巴西）最长可达 30 天。这段时间从第一笔正式付款成功那天算起，用于风控审核，**任何情况下都无法找客服提前免除**。[来源：Stripe：Waiting on your first Stripe payout? What you need to know](https://support.stripe.com/questions/waiting-on-your-first-stripe-payout-what-you-need-to-know)
3. **分清「待结算余额」和「可用余额」，别误以为改周期就能提速**：顾客付的钱（扣除手续费后）会先进入待结算余额（`pending`），此时资金还不能打出；等过了等待期和所在国家的结算时间，才会转入可用余额（`available`），由系统按排期打向银行卡。你在后台把打款周期改成「每日（daily）」或「手动（manual）」，只控制 Stripe **多久发出一次**可用余额，不会让 `pending` 更快变成 `available`；在首笔等待期内修改打款方式或周期，也要等等待期结束后才会生效。[来源：Stripe：The Balance object](https://docs.stripe.com/api/balance/balance_object)、[Stripe：Payout schedules FAQ](https://support.stripe.com/questions/payout-schedules-faq)
4. **把时区和周末节假日算进去**：除亚太地区（APAC）市场外，Stripe 的交易与打款按 UTC 时间处理，后台显示的处理日期可能和你的本地日期相差一天；如果打款日刚好落在周末或银行节假日，资金会顺延到下一个工作日处理，而且首笔打款之后的常规入账周期也因国家/地区而异（例如香港、新加坡、英国及多数欧洲国家初始结算时间为 7 个自然日，美国和澳大利亚为 2 个工作日；日本默认手动打款且不支持每日自动打款）。[来源：Stripe：Receive payouts from Stripe](https://docs.stripe.com/payouts)

## <span class="role-tag me">🧑 你来做</span> 超过预计日期还没到账，按这 4 步核对后台

如果首笔等待期已经过去，或者已经过了后台显示的预计到账日期（Expected arrival date），按下面四步逐一排查：

### 第 1 步：先看预计日期是不是一直在往后推（最常见：缺验证资料）

在 Stripe 后台查看你的打款预计日期：如果它不是停着不动，而是**到了日子又自动被推迟到更晚的日期**，Stripe 官方帮助中心明确说明，这通常是因为你还有**未完成的账户验证要求（account verification requirement）**。[来源：Stripe：Where is my payout? FAQ for late and missing payouts](https://support.stripe.com/questions/where-is-my-payout-faq-for-late-and-missing-payouts)

这时候必须由账号所有者本人做两件事：
- 登录 Stripe 后台的 **Account status / Verifications** 页面，看看顶部横幅或待办列表有没有要求补充身份证明、企业信息或银行验证文件。[来源：Stripe：Waiting on your first Stripe payout? What you need to know](https://support.stripe.com/questions/waiting-on-your-first-stripe-payout-what-you-need-to-know)
- 检查注册 Stripe 用的**邮箱（含垃圾邮件箱）**，看有没有标题类似要求补充验证资料或恢复打款的官方邮件。没补齐验证前，打款会自动暂停。

### 第 2 步：去 Payouts 看这笔钱的真实状态和去向

打开 Stripe 后台的 **Balances > Payouts** 页面，点开具体那一笔打款记录，先对照官方状态定义看钱现在走到哪一步了：[来源：Stripe：The Payout object](https://docs.stripe.com/api/payouts/object)、[Stripe：Receive payouts from Stripe](https://docs.stripe.com/payouts)

| 后台显示的打款状态 | 代表什么意思 | 你现在该怎么处理 |
| --- | --- | --- |
| `pending` | Stripe 已排期创建这笔打款，但**还没提交给银行** | 检查账号是否有待验证事项，确认还没到预计发出日或遇到周末/节假日顺延 |
| `in_transit` | 资金**已经提交给银行系统处理**，正在转账路上 | 耐心等银行入账；注意此时修改银行卡资料**不会**改掉这笔打款的去向 |
| `paid` | Stripe 侧已显示发出完成，但**仍可能被银行在 5 个工作日内退回** | 如果距离预计到账日不到 5 个工作日，先等银行处理；满 5 个工作日没到再按第 4 步查 |
| `failed` / `canceled` | 打款失败或取消，银行把钱退回了你的 Stripe 余额 | 退回通知最多可能需要 **5 个工作日**；看清邮件和后台的失败原因，核对银行资料后恢复打款 |

顺手再核对一下这笔打款详情里的 **Account details（收款账户详情）**：确认它确实发往了你绑定的外部银行卡，而不是误打进了 **Stripe financial account**，或者被发往了你修改之前的旧银行卡。[来源：Stripe：Where is my payout? FAQ for late and missing payouts](https://support.stripe.com/questions/where-is-my-payout-faq-for-late-and-missing-payouts)

### 第 3 步：核对银行账户资料、币种与最低打款门槛

很多首笔打款迟迟不发或发出去又失败，问题出在银行卡设置本身。具备 **Admin 或 Owner** 权限的账号成员，进入后台 **Settings > Business > Bank accounts and currencies**（或 **Payout settings**）核对以下四项：[来源：Stripe：Add a bank account for payouts](https://support.stripe.com/questions/add-a-bank-account-for-payouts)、[Stripe：Rejected payouts](https://support.stripe.com/questions/rejected-payouts)

- **账户类型**：绑定用于收款的银行账户必须是 **checking account**（支票/往来账户）。
- **币种一致**：银行账户能接收的币种，必须与 **Payout settings** 里设置的结算币种一致；如果你开启了多币种结算，每种币种都需要绑定对应的收款银行账户。
- **户名、账号、路由号/银行代码一字不差**：Stripe 上填的账户号码、路由号（或本地银行代码）和开户人姓名（个人姓名或公司名称），必须与你的银行对账单完全一致。注意：如果填错的银行账号刚好真实存在，Stripe 可能会把资金打入错误账户且可能无法追回，相关损失需自行承担。[来源：Stripe：Receive payouts from Stripe](https://docs.stripe.com/payouts)
- **有没有低于最低打款门槛**：如果可用余额低于该币种的最低打款金额，资金会暂时留在 Stripe 账户里。常规本地结算币种的门槛通常是 1 个基础单位（如 0.01 美元、0.01 港币、1 欧元、1 英镑、1 新元或 1 日元）；但如果你用的是非主币种的多币种结算，门槛会更高（例如 250 美元或 200 欧元），此时可以在 **Balances** 页面用 **Convert** 转成主币种，或等后续收款超过门槛后再自动打出。[来源：Stripe：Receive payouts from Stripe](https://docs.stripe.com/payouts)、[Stripe：Payout schedules FAQ](https://support.stripe.com/questions/payout-schedules-faq)

### 第 4 步：已发出但超过 5 个工作日未到账，按官方顺序查银行与 Stripe

大多数银行在收到打款当天就能入账，有时需要多花 **2～3 天**，遇到周末或银行节假日还会顺延。按 Stripe 官方故障排查标准，以**预计到账日之后 5 个工作日**为界分两种情况处理：[来源：Stripe：Where is my payout? FAQ for late and missing payouts](https://support.stripe.com/questions/where-is-my-payout-faq-for-late-and-missing-payouts)、[Stripe：Find the Payout Trace ID to help your bank track a missing payout](https://support.stripe.com/questions/find-the-payout-trace-id-to-help-your-bank-track-a-missing-payout)

1. **未满 5 个工作日**：先别急着重复提交工单，资金已经离开 Stripe，正在银行系统里流转。
2. **已满 5 个工作日仍未收到**：
   - **先在 Stripe 找追踪码**：进入后台 **Balances > Payouts**，点开那笔打款，滑到 **Overview** 区域找到 **Payout Trace ID**（银行客服通常称之为 Reference number）。
   - **先联系你的收款银行**：提供你的银行账户信息、预计到账日期、精确金额、付款方 **Stripe** 以及这串 **Payout Trace ID**，请银行核查入账。
   - **银行查不到时索取书面证明**：请银行出具一份书面声明，确认尚未收到来自 Stripe 的这笔款项。
   - **凭书面证明联系 Stripe 客服**：如果你是直接注册的 Stripe 商户（Direct Stripe user）、平台方，或 Standard / Express 关联账户，直接带着银行书面证明联系 [Stripe 官方客服](https://support.stripe.com/contact)（如果是第三方平台下的 Custom 关联账户，需要请你的平台方代为联系 Stripe 客服）。
3. **如果收到银行拒付或失败邮件**：当邮件提示银行无法处理这笔打款（例如账户被关闭、冻结、受限或未允许 Stripe 发起划转）时，先联系银行核实账户状态与授权，必要时按 Stripe FAQ 要求准备以下任意一项证明材料联系客服：银行开具的账户有效证明信、作废支票（voided check）、显示近期交易的银行对账单、展示完整路由号/账号/户名的网银截图，或银行书面授权确认函；问题解除后在后台点击 **Resume Payouts** 即可恢复打款。[来源：Stripe：Bank accounts and payouts FAQ](https://support.stripe.com/questions/bank-accounts-and-payouts-faq)、[Stripe：Receive payouts from Stripe](https://docs.stripe.com/payouts)

另外顺便记一笔费用口径：Stripe 发起**常规银行打款本身不收额外手续费**；只有在使用非主币种的多币种结算时，才会在资金结算环节产生对应费用，而不是在打款发出时扣费。[来源：Stripe：Receive payouts from Stripe](https://docs.stripe.com/payouts)

## <span class="role-tag ai">🤖 交给 AI</span> 核对线上环境与翻译后台报错（不碰密码和密钥）

查首笔打款延迟，最核心的后台核对、传证件和改银行卡都必须你亲自操作，但有两件新手最容易漏掉的小事，可以放心交给 **Claude / Codex** 帮你核查（注意只发脱敏后的提示文字和环境变量名，不要贴任何密码、密钥或银行卡号）：

1. **只读排查网站是不是误连了测试模式**：很多产品刚上线时，预览版或正式域名的环境变量里还留着 `sk_test_` 开头的测试密钥配置，导致用户在网站付款后，钱只出现在测试视图里，永远不会打进银行卡。你可以先让 AI 只读检查项目里调用的环境变量名，如果还不清楚怎么把测试和正式环境隔开，可以参考 [网站测试环境和正式环境怎么分开：让 AI 分配置，用虚构数据验收](/articles/preview-production-data-isolation/)。
2. **翻译 Stripe 英文提示并起草联系银行与客服的查询模板**：把你在后台看到的英文验证要求、失败代码或英文邮件正文去掉个人敏感信息后发给 AI，让它直接告诉你缺哪类文件、怎么跟银行英文客服描述问题以及要带哪些字段去查。

## <span class="role-tag check">✅ 你来验收</span> 怎么确认这笔钱正在正常走回银行卡

对照下面这 5 项逐条打勾，全部确认清楚就不算盲等：

- **确认不是测试单**：AI 只读核对过项目环境变量名，你自己在 Stripe 后台关闭测试模式（Test mode）后也能看到这笔正式收款订单。
- **分清余额与状态**：已经看清首笔订单是否在 7～14 天等待期内，并明确后台 `Balances` 里是 `pending` 还是 `available`，`Payouts` 里是 `pending`、`in_transit`、`paid` 还是 `failed`。
- **清零待验证事项**：Stripe 后台的 **Account status / Verifications** 页面和注册邮箱里没有未处理的身份、业务或银行验证要求。
- **银行卡信息无误**：收款银行账户是支持的 checking account，开户名、账号、路由号/银行代码、结算币种和银行对账单完全一致，且可用余额高于最低打款门槛。
- **超期有追踪动作**：如果距离打款预计日已经超过 5 个工作日，已经拿到 **Payout Trace ID** 先问过收款银行，或已向银行申请书面未收款证明准备提交 Stripe 官方客服。

等首笔收款顺利走通、资金正常入账后，如果你的产品还打算卖按月或按年自动续费的会员服务，记得把用户的取消入口和状态同步一起做好，可以接着看 [自己的网站怎么让用户取消Stripe订阅：入口选择、同步与停扣验收](/articles/stripe-cancel-product-subscription/)。
