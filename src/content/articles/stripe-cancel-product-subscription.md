---
title: 自己的网站怎么让用户取消Stripe订阅：入口选择、同步与停扣验收
description: 自己的网站接入Stripe卖订阅后，先选清到期终止或立即终止，再在后台配好客户门户取消入口，让AI接好Webhook事件同步会员状态，并用沙盒与测试时钟验证不再生成新账单。
intent: 已合规使用本人 Stripe 商户账号销售 AI 网站订阅，用户要求停止续费，想让 AI 做好取消入口和状态同步，由本人选清立即终止或到期终止并验证不会继续扣款
keyword: 自己的网站怎么让用户取消Stripe订阅
covers:
  - Stripe订阅立即取消和到期取消怎么选
  - 网站取消会员后Stripe为什么还会续费
  - Stripe取消自动续费后会员能用到哪天
  - Stripe订阅取消流程怎么测试不再扣费
stage: payment
kind: question
platforms: [web]
topics: []
date: 2026-12-08
reviewed: 2026-12-08
answer: 自己做 AI 订阅网站时，最稳的做法是直接启用 Stripe 官方提供的客户门户（Customer Portal）作为用户取消入口，不要只改自己网站数据库的会员状态。你先拍板选「到期终止」还是「立即终止」，再让 Claude / Codex 接好门户跳转与 Webhook 状态同步。取消后会不会再扣费，必须在 Stripe 沙盒里用测试时钟把时间推进到下个计费周期之后，确认订阅变为 canceled 且不再生成新账单。
steps:
  - who: me
    text: 决定取消规则：选「当前周期结束后终止」还是「立即终止」，确认取消后会员怎么处理
  - who: me
    text: 在 Stripe 后台的 Customer Portal 设置里开启取消订阅并选好生效方式，区分沙盒与正式环境
  - who: ai
    text: 让 Claude / Codex 接入客户门户跳转（或无代码登录链接），并监听订阅更新和删除事件同步本地状态
  - who: check
    text: 在沙盒用测试账号走完取消流程，并用测试时钟推进周期，确认状态变成已取消且未再扣款
handoff:
  prepare:
    - 网站项目文件夹路径，以及当前 Stripe 订阅的接入方式（Checkout 订阅、Payment Links 或自己调接口创建）
    - 你确认的取消规则：采用「到期终止」还是「立即终止」，以及取消后网站页面要给用户显示什么提示
    - 本地数据库里保存的会员和订阅字段（例如用户 ID、Stripe Customer ID、Subscription ID、到期时间戳、当前状态）
    - Stripe 沙盒（Sandbox）里的配置方式：准备用无代码门户链接，还是让网站后端生成门户跳转链接；不提供任何密钥值
  prompts:
    - title: 先只读排查现有订阅和状态同步逻辑
      text: |-
        我不会编程，我的网站项目在 [文件夹路径]，已经合规接入本人的 Stripe 商户账号销售订阅。
        现在要给用户补齐或修复「取消订阅」功能，我选择的取消方式是 [当前周期结束后终止 / 立即终止]。
        请先只读检查现有代码和数据库结构，不要读取密钥文件、不改正式数据、不上线：
        1. 检查目前有没有调用 Stripe API 或跳转到 Stripe Customer Portal 取消订阅；如果只改了本地数据库，直接指出来；
        2. 列出目前 Webhook 端点监听了哪些事件、有没有校验 Stripe-Signature 签名、怎么同步会员状态和到期时间；
        3. 检查代码在判断取消预约时，是否同时兼容 classic 计费模式的 cancel_at_period_end=true 和 flexible 计费模式的 cancel_at 字段；
        4. 列出需要我在 Stripe 后台设置的门户选项和环境变量名称，先给我改动方案，我确认后再改代码。
    - title: 接入客户门户取消入口和 Webhook 同步
      text: |-
        我已确认取消规则为 [当前周期结束后终止 / 立即终止]，在 Stripe 沙盒的 Customer Portal 设置里已开启取消订阅并选好对应模式。
        请在 [文件夹路径] 的本地项目中完成以下改动，不读取或显示任何真实密钥，也不动正式环境配置：
        1. 在用户账号或会员中心页面增加「管理订阅 / 取消续费」入口，通过服务端创建 Stripe Customer Portal 会话跳转（若采用无代码门户链接，也按对应方式接好跳转与预填邮箱参数）；
        2. 在 Webhook 端点中校验 Stripe-Signature 请求头和原始请求体，快速返回 2xx 应答，并对重复推送的事件做幂等处理；
        3. 收到 customer.subscription.updated 时，如果订阅仍为 active 但设置了 cancel_at_period_end=true 或 cancel_at，不要提前收回会员权限，在页面上显示「已取消续费，可使用至该周期结束时间」；
        4. 收到 customer.subscription.deleted（且订阅状态变为 canceled）时，才收回会员权益并更新本地状态；如果用户后来在到期前取消了「取消预约」，收到更新事件时恢复续费显示；
        5. 给出使用 Stripe CLI 在本地转发事件，以及在沙盒用测试时钟验证不再扣费的逐条测试步骤。
humanOnly:
  - text: 登录 Stripe 后台，在「Settings > Billing > Customer portal」开启取消订阅，亲自选定到期终止或立即终止，并分别在沙盒和正式环境保存配置
  - text: 按需要配置取消原因调查（最多可加 25 条自定义原因）、失去的权益提示（每条最多 80 字符）或挽留优惠券
  - text: 在 Workbench 的 Webhooks 页面注册正式环境的回调地址，自己保管 API 密钥和 Webhook 签名密钥（whsec_ 开头），不粘贴进 AI 对话
  - text: 如遇到用户要求人工提前终止或退还已付费用，本人登录 Stripe 后台的 Subscriptions 页面操作取消和退款选项
  - text: 上线前亲自在沙盒完成测试时钟模拟，切换正式环境后用一笔真实小额订阅核对取消入口、账单记录和会员状态
verify:
  - 网站「取消续费」按钮确实打开了 Stripe 客户门户或向 Stripe 发起了取消请求，而不是只改本地数据库
  - 选「到期终止」时，取消后会员在当前已付周期结束前仍能正常使用，页面能看到具体的到期时间
  - 选「立即终止」时，取消后 Stripe 订阅状态立即变为 canceled，网站权限同步关闭，且不再生成新账单
  - 在 Stripe 沙盒用测试时钟（Test Clocks）把时间推进到当前周期结束之后，订阅状态变为 canceled，后台没有产生新的扣款或续费发票
  - 正式环境的门户配置、Webhook 地址和密钥与沙盒完全分开，切换上线前已关掉测试视图单独核对
troubleshoot:
  - symptom: 用户在网站点了取消会员，下个月还是被 Stripe 扣款了
    cause: 网站代码只修改了自己数据库里的会员状态，没有把取消指令发给 Stripe，或者测完忘切正式环境配置
    say: 用户反馈在网站取消后 Stripe 仍在续费。请只读检查取消按钮后端代码，确认是否真的调用了 Stripe 接口或跳转了 Customer Portal，并列出代码用到的环境变量名，先别改线上数据。
  - symptom: 用户已经在 Stripe 取消续费，网站还一直显示「自动续费中」或提前把会员关掉了
    cause: 后台没接通 customer.subscription.updated 和 customer.subscription.deleted 回调，或只认 cancel_at_period_end 而漏掉了 flexible 模式下的 cancel_at
    say: 请检查 Webhook 端点对 customer.subscription.updated 和 customer.subscription.deleted 的处理逻辑，核对是否同时读取了 cancel_at_period_end 和 cancel_at，给出脱敏的测试事件排查步骤。
  - symptom: 沙盒里取消订阅测试正常，一到正式网站就打不开门户或收不到取消通知
    cause: Stripe 沙盒和正式模式的 Customer Portal 配置、Webhook 地址及签名密钥相互独立，正式环境还没单独配置
    say: 请列出正式环境需要核对的 Stripe 配置项名称（门户配置、Webhook 地址、环境变量名），我对照后台逐项检查，不要让我把密钥贴给你。
  - symptom: 测试时发现测试账号操作写进了正式客户列表，或分不清当前连的是测试还是正式
    cause: 本地、预览和正式环境共用了同一套 Stripe 凭据
    say: 请帮我查清当前项目各个部署环境读取的 Stripe 变量名，对照配置清单分开沙盒与正式环境，不读取密钥值。
    link: preview-production-data-isolation
boundaries:
  - 不把 Stripe 密钥（Secret Key）或 Webhook 签名密钥（whsec_）贴进 AI 对话或写进公开代码仓库
  - 不让 AI 跳过 Webhook 的 Stripe-Signature 签名校验，防止伪造请求篡改会员状态
  - 不让 AI 未经你确认就直接在正式环境批量取消真实用户的订阅或发起退款
  - 不让 AI 绕过付费周期规则，擅自替你决定「是否全额退款」或承诺未核实的退款到账时间
aiRun: true
sources:
  - title: Stripe：Cancel subscriptions
    url: https://docs.stripe.com/billing/subscriptions/cancel
  - title: Stripe：Configure the customer portal
    url: https://docs.stripe.com/customer-management/configure-portal
  - title: Stripe：Add a cancellation page to the customer portal
    url: https://docs.stripe.com/customer-management/cancellation-page
  - title: Stripe：Integrate the customer portal with the API
    url: https://docs.stripe.com/customer-management/integrate-customer-portal
  - title: Stripe：Set up the no-code customer portal
    url: https://docs.stripe.com/customer-management/activate-no-code-customer-portal
  - title: Stripe：Deep links in the customer portal
    url: https://docs.stripe.com/customer-management/portal-deep-links
  - title: Stripe：Using webhooks with subscriptions
    url: https://docs.stripe.com/billing/subscriptions/webhooks
  - title: Stripe：Receive Stripe events in your webhook endpoint
    url: https://docs.stripe.com/webhooks
  - title: Stripe：Test your Billing integration
    url: https://docs.stripe.com/billing/testing
  - title: Stripe：Compare classic and flexible billing mode
    url: https://docs.stripe.com/billing/subscriptions/billing-mode/compare
faq:
  - q: Stripe 取消自动续费后，用户的会员还能用到哪天？
    a: 这取决于你在 Stripe 设置的取消方式。选「到期终止」时，用户能用到当前已付费计费周期的最后一天（即订阅里的 current_period_end / cancel_at 时间），在此之前用户还可以撤回取消继续续费；选「立即终止」时，订阅当场变成 canceled，不再产生新账单，会员权限通常同步收回。
  - q: 网站里必须自己画一套复杂的取消弹窗吗？
    a: 不用。Stripe 自带托管的客户门户（Customer Portal），默认就开启了取消订阅功能，还支持在后台配置取消原因调查、权益丧失提醒和挽留优惠券。你只需要让 AI 在网站放一个按钮跳转过去，或者放上无代码门户登录链接即可。
  - q: 如果用户已经点过取消，反悔了想继续续费怎么办？
    a: 如果你配置的是「到期终止」，在当前周期还没结束前，用户可以在客户门户里恢复订阅，你也可以在 Stripe 后台点「Don't cancel」（API 里是把 cancel_at_period_end 设为 false）。如果是「立即终止」，按 Stripe 官方文档，已取消的订阅无法重新激活，只能重新创建一条新订阅。
  - q: 只靠「用户取消」还不够，如果用户银行卡扣款失败，Stripe 会自己停掉订阅吗？
    a: 会按你的后台规则处理。Stripe Cancel subscriptions 文档写明，对客户尝试扣款连续失败最多 8 次后，订阅会自动取消；你也可以在 Stripe 后台的订阅设置里调整重试次数和失败后的最终状态。
stuckNext: 取消订阅和停扣验收通过后，接着核对沙盒与正式环境配置隔离，避免上线后测试与正式数据混在一起
sample: false
---

> 本文仅适用于**已合规使用本人 Stripe 商户账号**经营网页订阅产品的独立开发者。如果你还在评估自己是否符合 Stripe 收款地区与主体要求，先看 [海外收款方式：个人卖软件怎么选平台、算费用](/articles/overseas-payment-options/)。文中规则、字段与后台菜单以 Stripe 当前英文官方文档为准，操作时以你 Stripe 后台实际界面显示为准。

做出一个开始卖月卡或年卡的 AI 网站后，如果只做了收款、没做取消入口，用户找不到停扣按钮，往往会直接发邮件投诉，甚至去银行发起拒付（Dispute）。如果你还没想好产品怎么搭配周期与售后承诺，可以先回顾 [独立产品怎么定价：第一个小工具卖多少钱，买断还是订阅](/articles/first-product-pricing/)。

要把「让用户能自己取消、网站状态不出错、确认不会再扣钱」这三件事一次做齐，你不需要从零写一套计费后台：由你拍板取消规则并配好 Stripe 后台，再把跳转入口和状态同步交给 Claude / Codex，最后自己在沙盒跑通验收就行。

## <span class="role-tag me">🧑 你来做</span> 立即取消和到期取消怎么选？

在让 AI 改代码前，必须由你先拍板：用户点取消后，到底是「立刻停用」还是「用到本期结束」。这两种方式在 Stripe 里的账单、权限和能否反悔完全不同，对照 Stripe 官方的订阅取消和客户门户文档，区别如下：

| 对比项 | 到期终止 | 立即终止 |
| --- | --- | --- |
| **会员能用到哪天** | 继续用到当前已付周期的最后一天（`current_period_end`） | 点下确认后立刻终止，不再生成后续账单 |
| **能不能反悔恢复** | 周期结束前可以恢复（后台点 Don't cancel 或接口恢复） | 不可恢复，订阅进入 `canceled` 终态，想用只能重订 |
| **Stripe 怎么记账** | 本周期已收费用保留，下个周期开始时不再自动出新账单 | 立刻停止后续开票；原有未完成或草稿发票会停止自动催收 |
| **网站怎么同步权益** | 先保留访问权限，只提示「已取消续费，到期后失效」，等真正结束再收回 | 收到终止事件后立即收回会员权益 |
| **适合什么产品** | 绝大多数月付、年付 AI 工具和 SaaS 订阅（减少纠纷） | 按量误购处理、明确说明即时解约并配合人工处理退款的场景 |

如果一时拿不准，**一般网页订阅优先选「到期终止」**：用户已经为这个月或这一年付过钱，让他用到期满，同时停止下次自动续费，最符合用户对「取消自动续费」的直觉预期。如果遇到特殊情况需要立刻终止并退还部分或全部费用，可以由你本人登录 Stripe 后台的 **Subscriptions** 页面，找到对应订单点击 **Cancel subscription**，在界面里单独选择立刻结束以及是否按比例退款或全额退款（直接调用取消订阅接口或手动取消时，默认也是立即生效）。[来源：Stripe：Cancel subscriptions](https://docs.stripe.com/billing/subscriptions/cancel)

还要留意一笔账：如果你的订阅带有按用量计费项或待入账的附加发票项（pending invoice items），即使取消了订阅，未结算项在特定情况下仍可能出现在最终账单或同一客户的另一条活跃订阅上；不需要这笔费用时，要在后台或通过接口清理待开票项。[来源：Stripe：Cancel subscriptions](https://docs.stripe.com/billing/subscriptions/cancel)

## 网站取消会员后，为什么 Stripe 还会继续续费？

很多新手第一次做订阅站，最常踩的坑就是「在自己网页里点取消会员，页面显示已取消，结果下个月用户还是收到 Stripe 的扣款账单」。通常出在这三个地方：

1. **只改了自己网站的数据库，没通知 Stripe。** 如果你的「取消按钮」只是把网站数据库里的 `is_vip` 改成了 `false`，Stripe 这边完全不知道用户要停扣，到了下个计费周期照样会自动生成发票并扣款。
2. **用了 Stripe 后台或门户取消，但网站没接 Webhook。** Webhook 可以理解成「Stripe 主动发消息通知你网站的信使」。由于订阅生命周期里的很多动作是异步发生的（尤其是「到期终止」，真正终止发生在几天甚至几个月后的周期结束那一刻），如果网站没监听事件，两边状态就会脱节。[来源：Stripe：Using webhooks with subscriptions](https://docs.stripe.com/billing/subscriptions/webhooks)
3. **代码只盯了老字段，漏掉了新模式或真正的结束事件。** 按 Stripe 的计费模式对比文档，客户在客户门户预约「到期终止」时，**Classic 模式**会把 `cancel_at_period_end` 设为 `true`（同时把 `cancel_at` 设为周期结束时间）；但如果是 **Flexible 模式**，Stripe 会保持 `cancel_at_period_end` 为 `false`，直接把具体结束时间写进 `cancel_at`。如果 AI 写的代码只判断 `cancel_at_period_end === true`，或者一收到更新事件就把会员立刻踢掉，都会出问题。[来源：Stripe：Compare classic and flexible billing mode](https://docs.stripe.com/billing/subscriptions/billing-mode/compare)

一句话记住同步原则：**「提交取消」必须经过 Stripe，而「收回会员权限」必须听 Stripe 的终态通知。**

## <span class="role-tag me">🧑 你来做</span> 在 Stripe 后台开启并配置取消入口

让用户自助取消，最省心的办法是直接用 Stripe 官方托管的 **客户门户（Customer Portal）**——它自带取消订阅、更新银行卡、查看历史发票页面，不用你自己在网站里画各种表单。[来源：Stripe：Configure the customer portal](https://docs.stripe.com/customer-management/configure-portal)

按下面的顺序登录 Stripe 后台配置（**注意：沙盒环境和正式环境的配置是分开的，改沙盒不会同步到正式环境，上线前要在正式环境再配一遍**）：[来源：Stripe：Integrate the customer portal with the API](https://docs.stripe.com/customer-management/integrate-customer-portal)

1. 打开 **Settings > Billing > Customer portal**（客户门户设置页面）。
2. 展开 **Cancellations（取消管理）** 区域，确认 **Let customers cancel their subscriptions** 已打开（Stripe 默认开启此项）。[来源：Stripe：Add a cancellation page to the customer portal](https://docs.stripe.com/customer-management/cancellation-page)
3. 选定你在上一步拍板的取消生效方式：**到期终止（at the end of the billing period）** 或 **立即终止（immediately）**。
4. 按需开关附加项（都在同一个设置页里）：
   - **取消原因调查（Cancellation survey）：** 默认可选标准原因，也可以自己加最多 **25 条**自定义原因（每条不超过 **100 个字符**）；用户不选原因也能照常取消。
   - **失去的权益提醒（Lost benefits）：** 可以在商品设置里为每个卖点补充不超过 **80 个字符**的取消挽留文案，提醒用户取消后会失去什么功能（Stripe 不会自动翻译，需按用户语言填写）。
   - **挽留优惠券（Retention coupons）：** 如果想在用户确认取消前给个折扣留人，可以在这里绑定优惠券。[来源：Stripe：Add a cancellation page to the customer portal](https://docs.stripe.com/customer-management/cancellation-page)
5. 选择接入网站的方式，二选一：
   - **无代码门户链接（适合早期极简网站）：** 在同一页面点击 **Activate link** 启用专属登录链接，把链接放进网站「管理订阅」按钮或发给用户的邮件里（可在网址后拼 `?prefilled_email=` 预填用户邮箱）。用户点进去后输入邮箱，Stripe 会给他发一封登录邮件打开门户。注意：通过无代码链接进门户时，用户不能在门户里修改邮箱地址，且要确保下单时在 Stripe 客户档案里存了用户邮箱。[来源：Stripe：Set up the no-code customer portal](https://docs.stripe.com/customer-management/activate-no-code-customer-portal)
   - **API 会话跳转（适合已有账号登录体系的网站）：** 让 AI 在你的后端写一个接口，用户点「管理订阅」时生成一次性的临时门户链接跳转过去；如果想让用户一点按钮就直达「取消这条订阅」的确认页，还可以让 AI 使用深链接（`flow_data[type]=subscription_cancel`），并配置好完成后的回跳地址。[来源：Stripe：Integrate the customer portal with the API](https://docs.stripe.com/customer-management/integrate-customer-portal)、[Stripe：Deep links in the customer portal](https://docs.stripe.com/customer-management/portal-deep-links)

## <span class="role-tag ai">🤖 交给 AI</span> 接好取消入口和两步状态同步

在 Claude / Codex 里新建对话，把你选好的取消方式、数据库表结构以及上面选定的接入方式告诉它。让 AI 重点把下面这两个 Webhook 事件接稳，不要只靠前端跳回页面就改状态：

| Stripe 发来的事件 | 什么时候触发 | 你的网站应该怎么做 |
| --- | --- | --- |
| `customer.subscription.updated` | 订阅刚创建或发生变化时（包含用户在门户预约到期取消、或者反悔点恢复续费） | 检查 `status` 是否仍是 `active` / `trialing`，同时看 `cancel_at_period_end` 是否为 `true` 或 `cancel_at` 是否有值；如果是预约到期取消，**继续保留会员可用**，只把界面文案改为「已关闭自动续费，到期日：XXXX」 |
| `customer.subscription.deleted` | 订阅真正结束时（立即取消当场触发，或到期取消走到计费周期结束那一刻触发） | 此时订阅已进入 `canceled` 状态，**正式收回会员权益**，把本地状态改为已取消 |

除了这两个事件，还要让 AI 做到以下三条防错底线（都来自 Stripe 官方 Webhook 规范）：

- **必须验签：** 读取请求头里的 `Stripe-Signature` 和未改动的原始请求体，用你在 Stripe Workbench 拿到的签名密钥（`whsec_` 开头）验证确实是 Stripe 发来的请求，不能谁发个 POST 请求过来就给人家改会员状态。Stripe 官方库默认允许的时间戳容差是 **5 分钟**，避免旧请求被重放。[来源：Stripe：Receive Stripe events in your webhook endpoint](https://docs.stripe.com/webhooks)
- **先快速返回 `2xx` 再做复杂操作：** 回调接口收到通知并验签后，要尽快返回成功状态码（如 `200`）。正式环境里如果回调一直失败，Stripe 会按指数退避最多重试 **3 天**（沙盒里在数小时内重试 **3 次**），期间还可能影响发票流程或发告警邮件；因此你的代码也要做到「同一条事件推来两次不会报错或重复扣减」（幂等）。[来源：Stripe：Using webhooks with subscriptions](https://docs.stripe.com/billing/subscriptions/webhooks)、[Stripe：Receive Stripe events in your webhook endpoint](https://docs.stripe.com/webhooks)
- **别把敏感密钥发给 AI：** 只需要把环境变量名（例如 `STRIPE_SECRET_KEY`、`STRIPE_WEBHOOK_SECRET`）留在代码里，真实密钥值由你自己在托管平台或服务器环境里填好；如果要隔离测试和线上配置，可以参考 [网站测试环境和正式环境怎么分开：让 AI 分配置，用虚构数据验收](/articles/preview-production-data-isolation/)。

如果你担心 AI 改订阅逻辑时把原来的登录或支付代码改乱，可以先让它只读检查并列出方案，动手前做好版本备份；真改坏了也有办法退回，见 [AI 写代码改坏了怎么办：先恢复能用的版本，再小步修改](/articles/ai-breaks-working-code/)。

## <span class="role-tag check">✅ 你来验收</span> 取消流程怎么测试，才能确认不会继续扣费？

很多开发者测试订阅取消，只点了一下按钮看到提示就以为完了，等到下个月真扣费才发现出事。按 Stripe 官方的账单测试方法，在**沙盒（Sandbox）**里完整做下面 4 步，不用苦等一个月就能验证「以后真的不会再扣钱」：[来源：Stripe：Test your Billing integration](https://docs.stripe.com/billing/testing)

1. **在本地或测试地址接通回调：** 网站还没发布到公网时，让 AI 用 **Stripe CLI** 把测试事件转发到你本机端口（或者用内网穿透工具提供临时 HTTPS 地址），确认点击取消后命令行和本地日志确实收到了 `customer.subscription.updated` 或 `customer.subscription.deleted`。[来源：Stripe：Receive Stripe events in your webhook endpoint](https://docs.stripe.com/webhooks)
2. **用测试客户亲自走一遍客户门户：** 先在沙盒建一条测试订阅，打开沙盒后台的 **Customers** 页面，找到测试客户，在右上角 **Actions** 里点 **Open customer portal**（这个预览测试入口只在沙盒里提供，正式环境看不到），亲自点一次取消订阅。[来源：Stripe：Integrate the customer portal with the API](https://docs.stripe.com/customer-management/integrate-customer-portal)
3. **用「测试时钟（Test Clocks）」把时间拨到到期之后：**
   - 如果你选的是**立即终止**：打开沙盒后台的 **Subscriptions**，确认这条订阅状态已经立刻变成 `canceled`，同时看一眼你的网站，会员权限已经关闭。
   - 如果你选的是**到期终止**：打开这条测试订阅详情页，点击横幅上的 **Run simulation**（运行模拟），在弹窗里点 **Advance time**（推进时间），把模拟时间拨到当前计费周期结束之后（Stripe 每次最多可从初始冻结时间往前推进两个计费周期，比如月付一次最多推两个月）。[来源：Stripe：Test your Billing integration](https://docs.stripe.com/billing/testing)
4. **看三处结果确认「停扣闭环」：**
   - **看 Stripe 沙盒订阅状态：** 时间推进后，订阅状态是不是已经从 `active` 变成 `canceled`。
   - **看账单记录（Invoices）：** 新周期开始后，Stripe 有没有再生成新的续费发票或扣款记录（正确结果是**不再有新续费账单**）。
   - **看你的网站和日志：** 网站 Webhook 有没有收到最终的 `customer.subscription.deleted`，用户账号在推进时间之前是不是仍可用、推进之后是不是同步失效。测完后在后台点 **Finish simulation** 清理模拟数据，不影响正式环境。[来源：Stripe：Test your Billing integration](https://docs.stripe.com/billing/testing)

全套在沙盒跑通后，别忘了切回**正式模式（Live mode）**：重新核对一遍正式环境下的 Customer Portal 设置、正式 Webhook 地址（每个账号最多可建 16 个事件接收目标）和正式环境变量，再用一张自己的卡买一次最低金额套餐、走一遍取消流程，才算真正放心上线。[来源：Stripe：Receive Stripe events in your webhook endpoint](https://docs.stripe.com/webhooks)
