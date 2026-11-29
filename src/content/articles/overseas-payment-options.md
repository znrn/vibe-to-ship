---
title: 海外收款方式：个人卖软件怎么选平台、算费用
description: 个人把网站或软件卖给海外用户，先按真实所在地、主体和产品筛选 PayPal、Stripe、Paddle，再算收款、换汇与提现成本。这里讲清各自门槛、费用口径和回款到国内的路径，并给出交给 AI 的接入提示词与验收清单。
intent: 产品卖给海外用户，想知道个人或小团队能用哪些方式收外币、各自的门槛和费用
keyword: 海外收款方式
covers:
  - 海外收款账户有哪些
  - 国外收款有哪些平台
  - stripe和paypal区别
  - 国外收款怎么赚到国内
stage: payment
kind: question
platforms: [web, app, desktop]
topics: [cost, roles]
date: 2026-11-29
reviewed: 2026-11-29
answer: 个人卖海外产品，先筛资格，再让 AI 接支付。只有中国大陆个人资料、想验证首笔购买，先核对 PayPal 的个人收款及提现条件；卖软件、希望平台代为销售并处理销售税，可评估 Paddle，但要过审核，美元余额的最低结算门槛为 100 美元。Stripe 收款支持地区目前不含中国大陆，已有受支持地区的真实业务条件再考虑。选定前算清收款、换汇、提现费用，别把平台余额当成国内银行卡已到账。
steps:
  - who: me
    text: 写清真实所在地、主体、卖什么，以及用户在哪个网页或应用商店付款
  - who: ai
    text: 对照官方页面筛选能申请的方案，分别列出收款、换汇和提现成本
  - who: me
    text: 完成所选平台的实名、业务审核和结算账户设置，确认正式收款条件
  - who: ai
    text: 接入已确认可用的付款入口，按产品约定处理订单、交付和退款状态
  - who: check
    text: 核对真实付款、产品交付和银行入账，并检查扣费是否与账单一致
handoff:
  prepare:
    - 产品网址或本地项目文件夹，以及买家付款后会得到什么
    - 本人及经营主体的真实国家或地区、主体类型，不提供证件号码
    - 销售渠道、目标用户地区、售价币种、一次购买或订阅收费
    - 现有支付账户的类型和脱敏审核状态，结算银行所在地区及可收币种
  prompts:
    - title: 先判断我能申请哪种海外收款
      text: |-
        我不会编程，正在用 AI 做 [产品名称和用途]，通过 [独立网站 / 官网下载的软件 / 应用商店及销售地区] 出售。
        我的真实所在地是 [国家或地区]，主体是 [个人 / 个体工商户 / 公司]，主体注册地是 [国家或地区，不适用写无]。
        售价是 [金额及币种]，采用 [一次购买 / 订阅]，用户付款后得到 [交付内容]。
        现有支付账户和审核状态是 [脱敏信息]，结算银行位于 [国家或地区]，能接收 [币种]。
        请搜索并打开官方文档，比较 PayPal、Stripe、Paddle 对我是否适用。分开列申请资格、商品限制、收款费、换汇费、提现费和结算条件，每项附依据。
        不支持的直接排除，查不到的明确说明未核实，不推荐更改所在地或借用账户。
        如通过应用商店出售，先核对该商店的支付规则。先给出推荐路径和我需要完成的操作，不注册、不付款、不改代码。
    - title: 按我确认的方案接入产品
      text: |-
        我已选择 [平台及具体支付产品]，已完成的审核和结算设置是 [脱敏状态]。
        请在 [项目文件夹] 检查现有购买流程，使用官方支持的方式接入。商品是 [商品名称]，价格与币种是 [金额及币种]，交付方式是 [开通权益 / 提供下载 / 人工交付]。
        先在测试环境完成购买、取消、付款后交付和退款状态检查；订阅产品还要检查取消续费后的权益处理。
        不要仅凭跳转成功页或付款截图自动交付。请按所选平台文档确认真实交易结果。
        不读取或显示我的密钥、密码、证件和银行卡信息。需要我配置时，只告诉我官方入口、字段名称和检查方法。
        完成后列出测试结果、尚需我操作的步骤和真实交易验收清单。未经我确认，不切换正式收款、不部署、不发起真实付款或退款。
humanOnly:
  - text: 按真实身份注册，在平台官方页面完成实名、业务资料提交和协议确认
  - text: 核对商品说明、售价、交付和退款承诺，确认平台审核的是自己实际出售的产品
  - text: 绑定符合平台要求的结算账户，向收款银行确认这类软件销售收入的入账和换汇材料
  - text: 亲自批准正式启用，并查看真实订单、结算账单和银行流水
verify:
  - 正式收款资格和结算设置均已确认，不只看账号注册成功或测试付款成功
  - 买家看到的商品、金额、币种、一次购买或订阅说明均正确
  - 平台真实交易记录能对应产品订单，付款后收到约定的软件或权益
  - 取消付款没有交付；重新打开产品后，已付订单和权益仍然正确
  - 测试退款后订单与权益符合约定；有订阅时，取消续费的入口和结果可查
  - 区分平台收款、发起结算、银行实际入账，逐项记录费用和最终到账币种
troubleshoot:
  - symptom: Stripe 申请时找不到中国大陆
    cause: Stripe 的收款支持地区列表目前没有中国大陆，这不是支付代码的问题
    say: 我的真实条件是 [所在地、主体类型]。请按官方支持地区排除不适用方案，比较能申请的其他平台，不更改身份或地区资料。
  - symptom: Paddle 的网站审核没有通过
    cause: 需要按审核原文核对商品是否符合要求，以及网站是否缺少产品、价格或政策说明
    say: 这是 [脱敏审核原文] 和 [产品网址]。请对照 Paddle 的 Domain Review 页面逐项列缺项，只按真实产品补齐内容，不编造经营资料。
  - symptom: 买家付了钱，产品里却没有开通权益
    cause: 需要分开核对平台交易结果和产品交付记录，不能只看跳转页面
    say: 请按 [脱敏订单信息] 对照官方接入文档检查交易结果与交付处理，给出原因和修复办法，不要求买家重复付款。
  - symptom: Paddle 有余额，却没有结算到银行
    cause: 需要核对结算账户、余额门槛和月度结算状态；Paddle 不提供随时提取余额
    say: 请根据 [脱敏余额、结算设置、后台状态] 对照官方结算说明判断当前处于哪一步，区分尚未发出与银行尚未入账，不承诺固定到账日期。
boundaries:
  - 不让 AI 虚构经营主体、注册地址、交易记录，或借用别人的收款账户
  - 不把软件销售伪装成其他商品，不用更换地区资料来申请不支持的服务
  - 不把支付密码、短信验证码、银行卡资料或密钥贴进对话
  - 不让 AI 只凭付款截图开通权益，或未经本人确认操作真实付款、退款和提现
  - 不把平台处理销售税理解为自己的所有财税事项都已处理
aiRun: true
sources:
  - title: Stripe：Global availability
    url: https://stripe.com/global
  - title: Stripe：Business information requirements to use Stripe
    url: https://support.stripe.com/questions/business-information-requirements-to-use-stripe?locale=en-GB
  - title: Stripe：Pricing & Fees（中国香港）
    url: https://stripe.com/en-hk/pricing
  - title: Stripe：Add a bank account for payouts
    url: https://support.stripe.com/questions/add-a-bank-account-for-payouts?locale=en-GB
  - title: Stripe：Create Payment Links That Convert
    url: https://stripe.com/en-hk/checkout/payment-links
  - title: PayPal：个人账户和企业账户有何区别？
    url: https://securepayments.paypal.com/c2/cshelp/article/个人账户和企业账户有何区别？-help318?locale.x=zh_C2
  - title: PayPal：商家费用（中国大陆）
    url: https://www.paypal.com/c2/business/paypal-business-fees
  - title: PayPal：如何从我的PayPal账户提取资金？
    url: https://www.paypal.com/c2/cshelp/article/如何从我的paypal账户提取资金？-help394
  - title: PayPal中国：如何发起PayPal跨境收款交易？
    url: https://www.paypal.cn/portal/help/article/288
  - title: PayPal中国：费用中心（人民币结算费）
    url: https://www.paypal.cn/portal/fees?fee_center_menukey=cbt-rmb-settlement-fee&fee_center_tabkey=cbt-cross-border-payment-services
  - title: Paddle：Which countries are supported by Paddle?
    url: https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle
  - title: Paddle：Account Verification
    url: https://www.paddle.com/help/start/account-verification/what-is-account-verification
  - title: Paddle：Domain Review
    url: https://www.paddle.com/help/start/account-verification/what-is-domain-verification
  - title: Paddle：Master Services Agreement
    url: https://www.paddle.com/legal/terms
  - title: Paddle：When and how do I get paid?
    url: https://www.paddle.com/help/manage/get-paid/when-and-how-do-i-get-paid
  - title: Paddle：Is there a fee taken for payouts?
    url: https://www.paddle.com/help/manage/get-paid/is-there-a-fee-taken-for-payouts
  - title: Apple：App Review Guidelines
    url: https://developer.apple.com/app-store/review/guidelines/
faq:
  - q: 海外收款账户有哪些，要全都开一遍吗？
    a: 可以先评估 PayPal、Stripe 和 Paddle，但只申请符合自己真实地区、主体及商品条件的方案。先确认买家怎么付款、钱到哪个银行账户，再决定是否需要补充其他收款工具。
  - q: PayPal 个人账户能收款，就能直接接网站结账吗？
    a: 不能这样推断。PayPal 帮助中心把个人账户用于临时卖家收款，同时把 PayPal Checkout 列为企业账户功能；自动结账应另核对账户类型与产品权限。
  - q: 收海外用户的钱，必须先开海外银行卡吗？
    a: 不一定。PayPal 中国的跨境收款产品提供结算到关联国内银行账户的路径，个人用户可绑定同名银行卡；能否开通及具体费用，要按自己账户的申请和提现页面确认。
  - q: 开了接收平台结算款的账户，就能让网站用户刷卡了吗？
    a: 这是不同环节。比如 Paddle 的电汇或 Payoneer 设置用于接收平台结算款，买家付款仍需产品里的结账入口，不能把结算账户当成已接好的支付功能。
  - q: 国外收款怎么赚到国内，平台显示有余额就行了吗？
    a: 如果你问的是销售收入怎样回到国内，需要继续完成平台结算、银行入账及需要的换汇。验收时以实际银行流水为准，并保留订单和平台账单，不能只核对平台余额。
stuckNext: 确定收款平台后，再让 AI 按账号实际权限接好购买入口；应用商店里的数字商品还需单独确认支付规则
next: ios-in-app-purchase
sample: false
---

> 本文面向用 AI 做网站、App 或桌面软件，并准备向海外用户收费的个人和小团队。申请资格、商品范围、费用和结算安排，以对应地区的官方页面及本人账户提示为准；**价格以官网当前价格为准**。文中的费率带有各自条件，不能直接拿来排“哪家最便宜”。

## <span class="role-tag me">🧑 你来做</span> 先判断：你卖什么，付款发生在哪里？

先写清一句话：“海外用户在我的哪里付款，买到什么，我以什么身份收钱？”例如，你做的是通过官网出售的桌面软件，还是在 App Store 内开通会员。这会改变收款方案。

如果主要卖给国内用户，还没有执照，先看[没有营业执照，第一笔钱怎么收](/articles/first-payment-without-license/)。本文解决的是海外买家付款与收入结算，不把国内收款方式直接套过去。

建议按下面的顺序筛选：

| 你的实际情况 | 先评估哪条路 | 选择前必须确认什么 |
| --- | --- | --- |
| 只有大陆个人资料，先验证有没有海外用户愿意买 | PayPal 的个人收款路径 | 账户实际能收哪类商业付款，怎样提现；不要直接当成网站自动结账权限 |
| 卖自有软件，希望把付款和销售税处理交给平台 | Paddle | 产品与网站审核、身份核验、结算账户和最低结算门槛 |
| 已有 Stripe 受支持地区的真实业务条件 | Stripe 的普通 Payments 接入 | 业务及银行资料能否通过核验，所选支付功能怎样收费 |
| 在应用商店内出售数字功能或会员 | 先核对对应商店支付规则 | 不因买家在海外，就直接添加外部付款按钮 |

例如，Apple 的审核规则对应用内解锁数字功能与外部购买链接分别有要求，并存在地区差异。先看 [app 内收费必须用什么支付：苹果内购怎么选、抽成和结算怎么算](/articles/ios-in-app-purchase/)，再决定是否适用本文的网页收款方案。依据是 [Apple 审核指南的支付章节](https://developer.apple.com/app-store/review/guidelines/#payments)。

## 国外收款有哪些平台，个人能申请到哪一步？

### PayPal：先区分个人收款与自动结账

PayPal 的[账户类型说明](https://securepayments.paypal.com/c2/cshelp/article/个人账户和企业账户有何区别？-help318?locale.x=zh_C2)写明，个人账户可供临时卖家出售商品或服务并收款；企业账户可以使用 PayPal Checkout 等产品。Checkout 就是买家确认订单并付款的结账功能。

所以，如果你只是想验证首笔购买，可以先核对个人账户的实际收款条件，再安排人工确认订单和交付。准备把“购买后自动开会员”接进网站时，另查企业账户和相应产品权限。**个人账户能收到钱，不能代替自动结账资格的核查。**

### Stripe：先看业务所在地，再谈接入

Stripe 的[收款支持地区列表](https://stripe.com/global)列有中国香港等地区，目前没有中国大陆。只有大陆个人或大陆经营主体资料时，不应把直接申请 Stripe 收款作为默认方案。

即使地区符合，也要核验业务信息、银行信息、产品类别和风险，见 [Stripe 业务资料要求](https://support.stripe.com/questions/business-information-requirements-to-use-stripe?locale=en-GB)。有一张能收外币的银行卡，不代表已经满足这些条件。

符合资格后，不会编程也不必自己研究支付代码。Stripe 提供 [Payment Links](https://stripe.com/en-hk/checkout/payment-links)，可在后台创建平台托管的付款页面，再把链接交给 AI 接到产品页面。需要自动开通权益时，再让 AI 依据官方文档补好订单与交付。

### Paddle：个人也可评估，但要先过产品与身份审核

Paddle 采用 **Merchant of Record（MoR）** 模式：平台作为销售方处理买家付款和相关销售税，再按协议结算给软件作者。这个范围依据 [Paddle 服务协议](https://www.paddle.com/legal/terms)，不要将它理解成作者自己的所有财税事项都已解决。

Paddle 的[不支持地区清单](https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle)目前没有中国大陆；[账户审核说明](https://www.paddle.com/help/start/account-verification/what-is-account-verification)明确，个人不需要其中的企业核验环节，但仍需网站审核和身份核验。这给个人软件作者提供了可评估的申请路径，不代表提交就会通过。

准备申请时，让 AI 先检查产品网站：是否说明产品用途、价格、购买后得到什么，是否能找到服务条款、退款政策和隐私政策，网站是否已通过 HTTPS 正常访问。这些是 [Paddle 网站审核](https://www.paddle.com/help/start/account-verification/what-is-domain-verification)明确列出的检查内容。实际资料与提交由你完成。

## Stripe 和 PayPal 的区别，费用应该怎么比？

对大陆个人来说，先比较**能否用真实资料开通**。对已经符合申请条件的小团队，再比较买家怎么付款、是否需要订阅、钱怎样进入银行。

下面只列指定场景的收款费用。Stripe 采用中国香港的普通 Payments 标准卡费率，PayPal 采用中国大陆对应协议下的商业收款费率；**它们不是同一地区、同一服务范围的报价**。

| 方案与适用口径 | 已核对的收款费用 | 还要单独看什么 |
| --- | --- | --- |
| PayPal：中国大陆账户，适用其商家费用页所列跨境支付协议的国际商业收款 | 4.40%＋按收款币种收取的固定费用；美元固定费用为 0.30 美元 | 换汇、提现，以及退款或争议相关费用 |
| Stripe：中国香港账户的普通 Payments，本地卡、港币计费口径 | 每笔成功交易 3.4%＋2.35 港元；国际卡另加 0.5%，需要货币转换时另加 2% | 订阅等其他产品的费用，以及结算币种对应的出款费用 |
| Paddle：标准 Checkout 交易 | 买家支付价格的 5%＋0.50 美元 | 销售税扣除、结算通道费用，以及自行启用的附加服务 |

费用依据分别是 [PayPal 商家费用](https://www.paypal.com/c2/business/paypal-business-fees)、[Stripe 中国香港价格页](https://stripe.com/en-hk/pricing)和 [Paddle 服务协议的费用章节](https://www.paddle.com/legal/terms)。PayPal 费用页还区分账户所适用的协议，核价时要先确认自己属于哪一种，不能只看到“中国大陆”就套用全部数字。

这些费用不能直接算作最终总成本。比如 Stripe 的美元结算在价格页有单独收费项目；Paddle 的结算款按协议还会扣除销售税和其他适用费用。让 AI 用你的真实售价、买家地区、币种和提现方式整理账单项目，缺少的条件先问清楚。

**我的建议是：先选能开通、能交付、能把钱结算出来的方案，再比较费用。** 固定手续费按笔收，低价商品尤其要算实际占比；不要仅比较表里的百分数。

## 国外收到的钱，怎么结算到国内？

把链路分开记：**买家付款 → 平台记录收入 → 平台结算或提现 → 银行入账**。需要把外币换成人民币时，再核对换汇环节。前一步完成，不代表后一步已经完成。

### PayPal：人民币结算和美元电汇是不同路径

PayPal 中国的跨境收款产品，是将 PayPal 账户资金结算为人民币，进入所关联的国内银行账户。[官方操作说明](https://www.paypal.cn/portal/help/article/288)要求在提现时选择银行账户，并确认汇率与费用；个人用户可绑定同名银行卡。

其[人民币结算费用页](https://www.paypal.cn/portal/fees?fee_center_menukey=cbt-rmb-settlement-fee&fee_center_tabkey=cbt-cross-border-payment-services)列出的标准费率为 **1.0%**。页面同时公布，**2026 年 1 月 15 日至 12 月 31 日（北京时间）**，从美元余额发起的跨境收款享有 **0.5% 封顶**的限时优惠，具体适用情况需登录查看。所列费用不含对手续费收取的增值税，页面列明该税率为 **6%**。这里的税按手续费金额计算，不是按整笔收入计算；最终汇率和到账金额仍看确认页。

另一条路径是美元电汇到中国银行账户。[PayPal 提现帮助](https://www.paypal.com/c2/cshelp/article/如何从我的paypal账户提取资金？-help394)列明，最低提现金额为 **150 美元**，到账说明为 **3～7 个工作日**；提现仍需审核，可能延迟或停止。[商家费用页](https://www.paypal.com/c2/business/paypal-business-fees)对适用账户的企业余额大陆电汇提现列为 **每笔 35 美元**。

这两种通道的手续费、币种和条件不同。**不要把每笔 35 美元写成所有 PayPal 提现的统一收费，也不要把人民币结算优惠当成买家付款时的收款费。** 先在自己账户确认可用通道，再向收款银行核对业务性质和所需材料。

### Paddle：按月结算，要考虑余额门槛

Paddle 的[结算说明](https://www.paddle.com/help/manage/get-paid/when-and-how-do-i-get-paid)提供电汇或 Payoneer 路径，按月安排结算，不能随时提取余额。美元余额的最低结算门槛是 **100 美元**；低于门槛会结转到后续月份。

如果通过国际 SWIFT 电汇结算，[费用说明](https://www.paddle.com/help/manage/get-paid/is-there-a-fee-taken-for-payouts)对相应跨币种地区的电汇列有 **15 美元／欧元／英镑**的费用，银行或中转行还可能收费。结算币种与余额币种不同时，Paddle 保留加入最高 **1.5%**换汇差价的权利。

因此，只有少量收入时，要把结算门槛和汇款费用也算进去。准备填写国内收款账户前，先向平台与银行确认具体账户能否接收这类结算款；选 Payoneer 也要另外核对它的费用，不能推断选了就能免费到国内。

### Stripe：先核对已获准使用的结算银行

Stripe 要求绑定银行账户才能出款，银行账户币种应与结算设置一致，见[添加结算银行账户说明](https://support.stripe.com/questions/add-a-bank-account-for-payouts?locale=en-GB)。这不等于开通 Stripe 后就自动获得人民币结算到国内的通道。

如果你已有符合条件的 Stripe 业务，让 AI 整理平台支持的银行地区、结算币种和费用，再由你向相关银行确认后续汇入国内的手续。没有确认之前，不把这条路写进产品的收入预算。

## 选好了以后，怎么交给 AI 做？

把上面的真实条件和想实现的购买流程整理成说明，再交给 AI。先用“判断能否申请”的提示词，让 AI 列缺项；你完成平台审核，再用“接入产品”的提示词让它修改。

建议先接好选定的付款方式，完成从下单到交付的检查，再考虑增加其他入口。你负责确认身份、商品承诺和收款账户；AI 负责整理材料、接页面、处理订单与提供测试结果。

最后不要只问“按钮能不能点”。亲自检查买家付款后拿到了什么、订单能否对上，以及平台结算后银行实际收到了多少。把尚未到达结算门槛或尚未到账的环节单独记下来，继续跟到实际入账。
