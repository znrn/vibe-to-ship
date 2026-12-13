---
title: 苹果开发者付费App协议和W-8BEN税务怎么填：个人收款与银行卡设置
description: 个人苹果开发者要在 App Store 收钱，须先由账户持有人签《付费 App 协议》，再填报税表（常驻美国境外多用 W-8BEN）与国内银行卡（查 CNAPS 代码）。美国境外报税表提交后无法在后台更改，须联系 Apple。
intent: 注册了个人苹果开发者账号准备靠内购或付费下载收钱，在 App Store Connect 签署付费 App 协议、填写 W-8BEN 税务表和国内银行卡信息时卡住，想核对填法避免锁定或被高额预扣税
keyword: 苹果开发者付费App协议和W-8BEN税务怎么填
covers:
  - App Store Connect银行业务和税务信息怎么填写
  - 个人苹果开发者填W-8BEN怎么免30%预扣税
  - 苹果开发者绑定国内收款银行卡需要SWIFT代码吗
  - App Store Connect税务表单填错被锁定怎么联系修改
stage: payment
kind: question
platforms: [app, desktop]
topics: [roles, cost]
date: 2026-12-13
reviewed: 2026-12-13
answer: 个人苹果开发者在 App Store 收钱，须先由「账户持有人」在「商务 > 协议」签《付费 App 协议》，再交报税表并添银行账户，待协议「有效（Active）」才可收款及测沙盒内购。常驻美国境外个人一般按问卷填 W-8BEN，证明非美国人身份并在适用时主张协定优惠，避免未交表被按 30% 预扣。绑国内卡查 CNAPS 代码而非 SWIFT；美国境外报税表提交后无法在后台更改，须联系 Apple。
steps:
  - who: me
    text: 以「账户持有人」身份登录 App Store Connect 的「商务 > 协议」，签署《付费 App 协议》
  - who: ai
    text: 让 Claude / Codex 对照官方说明整理你的英文姓名、拼音地址与表单核对清单（不交敏感证件号和银行卡号）
  - who: me
    text: 在「报税表」按系统问卷引导填写并提交 W-8BEN，提交前逐字核对避免无法在后台修改
  - who: me
    text: 在「银行账户」选定银行所在国家或地区，搜索 CNAPS 代码并填入英文账户持有人姓名与完整银行账号
  - who: check
    text: 回到「协议」页面确认《付费 App 协议》变为「有效（Active）」、报税表与主要银行账户均已提交
handoff:
  prepare:
    - 你注册苹果开发者账号时的身份类型（个人或法人实体）与常驻国家或地区
    - 打算在 App Store 收费的方式（付费 App、App 内购买项目或自动续期订阅）
    - 开户支行所在城市与支行名称（可公开查到的网点信息），不要发银行卡号、身份证号或账号密码
    - App Store Connect「商务 > 协议」页当前显示的协议状态或报错原文（截图先遮挡隐私）
  prompts:
    - title: 整理我的苹果协议、W-8BEN 和银行卡填写核对单
      text: |-
        我用 [个人] 身份注册了苹果开发者账号，常驻 [中国内地]，准备在 App Store 通过 [付费 App / App 内购买项目 / 自动续期订阅] 收费。
        请对照 Apple 官方《签署和更新协议》《提供税务信息》《输入银行业务信息》以及 IRS Form W-8BEN 说明，帮我整理一份填写核对清单：
        1. 说明我需要提前转成英文或拼音的姓名、地址格式规则（用占位符示例，不要索取我的身份证号、密码或银行卡号）；
        2. 解释《付费 App 协议》、W-8BEN、银行账户字段里每个术语的含义和填写注意事项；
        3. 标出哪些资料提交后无法在后台直接修改，需要我确认无误后再点提交。
        每条规则只写你在官方文档中能核实到的内容，不确定以我后台当前页面显示为准。
      note: 建议先在 Claude / Codex 新建项目或单独开一个核对清单的对话；协议签署、税务提交和银行卡录入都必须由你本人登录后台完成。
    - title: 看懂后台状态停滞或美国报税表锁定的处理办法
      text: |-
        我在 App Store Connect 的「商务 > 协议」看到当前协议状态是 [等待用户信息 / 正在处理 / 已停用 / 报错原文]，或者我已经提交了 W-8BEN 需要更正信息。
        请对照 Apple 官方《查看协议状态》《提供税务信息》和《配置 App 内购买项目概述》：
        1. 解释这个协议状态代表卡在哪一环、会不会影响沙盒测试或已上架 App；
        2. 帮我起草一份通过 Apple 联系页面（https://developer.apple.com/contact/）提交的 W-8BEN 更正说明草稿，留空账号 ID、姓名和表单错误详情让我自己填入。
        不要向我索取 Apple 账户密码、双重认证验证码、银行账号或纳税人识别号。
humanOnly:
  - text: 以「账户持有人（Account Holder）」职能登录 App Store Connect，完成双重认证并点击同意《付费 App 协议》（管理员或财务职能无权签协议；接受协议条款后无法撤销）
  - text: 在「报税表」按系统问题引导填写并提交 W-8BEN（包含国籍、永久居住地址、外国纳税人识别号与适用声明），确认无误后再提交
  - text: 在「银行账户」选择银行所在国家或地区，搜索 CNAPS 代码、填入保留前导零的银行账号与英文账户持有人姓名，勾选声明并点按「添加」
  - text: W-8BEN 提交后发现填错时，由本人登录开发者账号通过 Apple 官方联系页面（https://developer.apple.com/contact/）申请更正
verify:
  - 回到 App Store Connect 顶部「商务 > 协议」，确认《付费 App 协议》状态已变为「有效（Active）」，不再是「等待用户信息（Pending User Info）」或「正在处理（Processing）」
  - 确认「报税表」和「银行账户」均已提交且无待处理审批提示（若由「管理」或「财务」职能添加新银行账户或更改主要银行账户，需由「账户持有人」在 30 天内批准，批准后 24 小时内受理）
  - 做沙盒内购测试前，先确认《付费 App 协议》已处于「有效（Active）」状态，再按测试步骤检查能否拉取商品
  - 上线产生收益后，核对财务报告（上财月报告在当前财月第一个星期五之前提供）与最低付款门槛（中国内地银行适用 40 美元门槛），在交易完成所属财务月最后一天之后的 45 日内对照银行入账
troubleshoot:
  - symptom: 已经点了同意《付费 App 协议》，状态却停在「等待用户信息（Pending User Info）」
    cause: Apple《查看协议状态》说明，已签署协议但尚未提供所有必填信息（如报税表或银行账户）时，协议尚未生效；《配置 App 内购买项目概述》也注明协议必须为「有效」状态才能在沙盒环境中测试 App 内购买项目
    say: 我在 App Store Connect 协议页看到状态是 Pending User Info，请对照 Apple 文档帮我排查还可能缺少哪一项资料。
    link: ios-iap-products-unavailable
  - symptom: 搜索银行时找不到自己的支行，或提示银行账号格式无效
    cause: Apple《输入银行业务信息》和《银行业务信息》参考文档指出，后台未收录所有位置的支行（可选择使用相同汇款路线号码的支行），或填写银行账号时漏掉了前导零、误填了 IBAN，或账户持有人姓名使用了不允许的字符
    say: 我在 App Store Connect 绑定国内银行卡时搜不到支行（或提示账号/姓名格式无效），请对照 Apple 银行业务字段规范帮我逐项核对格式。
  - symptom: W-8BEN 提交后发现地址或协定信息填错了，后台无法修改
    cause: Apple《提供税务信息》明确写明，常驻美国境外提交的美国报税表在提交后无法在 App Store Connect 中做任何更改，必须联系 Apple（https://developer.apple.com/contact/）处理
    say: 我的 W-8BEN 已经在 App Store Connect 提交且页面无法修改，需要更正 [错误字段名称，不含具体敏感号]，请帮我起草通过 developer.apple.com/contact/ 提交的说明草稿。
  - symptom: 已经有付费订单，却到了月底还没收到银行卡打款
    cause: 需同时满足《付费 App 协议》生效、已填主要银行账户、达到最低付款门槛（中国内地银行适用 40 美元门槛）及适用月度发票要求，且付款窗口是在交易完成所属财务月最后一天之后的 45 日内
    say: 请对照 Apple《获得付款概述》和《最低付款门槛》帮我列一张打款排查表，确认可能卡在哪个条件或时间窗口。
boundaries:
  - 不把 Apple 账户密码、双重认证验证码、银行卡完整账号或个人纳税人识别号交给 AI
  - 不让 AI 编造公司名称、居住地址或虚假税务信息，个人注册就按个人真实税务身份填报
  - 不照抄网帖在 W-8BEN 上乱填不适用于自己的税收协定条款或声明，具体税务身份与税率认定如有疑问先咨询专业税务顾问
  - 遇到自称 Apple 银行业务合作伙伴要求补充文稿时，先通过 Apple 官方财务支持入口（https://developer.apple.com/contact/finance/）核实请求真伪再回复
aiRun: true
stuckNext: 《付费 App 协议》变为有效（Active）且税务、银行资料均已提交后，下一步就可以在沙盒环境测通内购或提交应用审核了
next: ios-iap-products-unavailable
related:
  - ios-in-app-purchase
  - apple-developer-account
sources:
  - title: Apple：签署和更新协议
    url: https://developer.apple.com/cn/help/app-store-connect/manage-agreements/sign-and-update-agreements
  - title: Apple：查看协议状态
    url: https://developer.apple.com/cn/help/app-store-connect/manage-agreements/view-agreements-status
  - title: Apple：View agreements status
    url: https://developer.apple.com/help/app-store-connect/manage-agreements/view-agreements-status
  - title: Apple：配置 App 内购买项目概述
    url: https://developer.apple.com/cn/help/app-store-connect/configure-in-app-purchase-settings/overview-for-configuring-in-app-purchases/
  - title: Apple：提供税务信息
    url: https://developer.apple.com/cn/help/app-store-connect/manage-tax-information/provide-tax-information
  - title: Apple：输入银行业务信息
    url: https://developer.apple.com/cn/help/app-store-connect/manage-banking-information/enter-banking-information
  - title: Apple：银行业务信息参考
    url: https://developer.apple.com/cn/help/app-store-connect/reference/reporting/banking-information
  - title: Apple：获得付款概述
    url: https://developer.apple.com/cn/help/app-store-connect/getting-paid/overview-of-receiving-payments
  - title: Apple：最低付款门槛
    url: https://developer.apple.com/cn/help/app-store-connect/reference/reporting/minimum-payment-threshold
  - title: IRS：Instructions for Form W-8BEN
    url: https://www.irs.gov/instructions/iw8ben
  - title: IRS：Tax Treaty Table 1
    url: https://www.irs.gov/pub/irs-lbi/tax-treaty-table-1.pdf
  - title: IRS：U.S.-China Income Tax Convention
    url: https://www.irs.gov/pub/irs-trty/china.pdf
  - title: IRS：Publication 901 (U.S. Tax Treaties)
    url: https://www.irs.gov/publications/p901
faq:
  - q: 个人苹果开发者账号，一定要用本人名下的银行卡收款吗？
    a: 银行账户名与协议主体可以按官方字段要求核对。Apple《银行业务信息》参考文档注明「银行账户的账户持有人姓名无需与协议的法律实体名称一致」，但在《输入银行业务信息》里也说明账号栏应输入 Apple Developer Program 注册者（个人或法律实体）的银行账号，且持有人姓名必须与银行账户显示完全一致。个人开发建议直接使用本人名下银行卡，避免后续核对麻烦。
  - q: 只做免费的 App（或先把免费版上架），也需要签《付费 App 协议》和填 W-8BEN 吗？
    a: 不需要。Apple《签署和更新协议》和《查看协议状态》说明，加入 Apple Developer Program 后即可依据《免费 App 协议》（即《Apple Developer Program 许可协议》）在 App Store 分发免费 App；只有当你需要在 App Store 提供付费 App 或 App 内购买项目时，才需要签署《付费 App 协议》并提交税务与银行信息。
  - q: 为什么我已经联系 Apple 更正了 W-8BEN 税务信息，后台页面显示却没变化？
    a: Apple《提供税务信息》特别说明，即使 Apple 已将更新后的信息记入你的档案，App Store Connect 中可能仍然会显示你最初提供的信息。如果你在财务月月末前更新了报税表信息，更新会体现在当月收入中，否则会体现在次月收入中。
  - q: 苹果开发者会员到期后再续费，还要重新接受《付费 App 协议》吗？
    a: 需要。Apple《签署和更新协议》明确写明，如果在 Apple Developer Program 会员资格到期后续订，需要再次前往「商务 > 协议」点按「续签协议」接受《付费 App 协议》；该协议必须处于有效状态，才能提交或更新付费 App 和 App 内购买项目。
  - q: 常驻香港的个人账号，也能适用中美所得税协定吗？
    a: 不能直接套用。IRS Publication 901 明确注明「中美所得税协定不适用于香港」。你实际能否享受税收协定优惠以及适用何种条件，取决于你在 W-8BEN 声明的税务居民国家或地区与美国之间现行有效的双边所得税协定。
sample: false
---

> 本文的后台入口、表单规则与条款说明分别依据 Apple App Store Connect 官方帮助文档及美国国税局（IRS）公开文件整理。后台页面字段会随地区和协议版本调整，**实际填报以你登录 App Store Connect 后页面当前显示及 Apple 说明为准；具体税务认定请咨询专业税务顾问**。

## <span class="role-tag me">🧑 你来做</span> 先判断：什么时候要填，要办哪几件事？

如果你还没注册苹果开发者账号，先看 [苹果个人开发者注册：怎么申请、每年多少钱、付款失败怎么查](/articles/apple-developer-account/)；如果你还不确定自己的 App 该走苹果内购还是其他支付方式，先看 [app 内收费必须用什么支付：苹果内购怎么选、抽成和结算怎么算](/articles/ios-in-app-purchase/)。

加入 Apple Developer Program 后，**只发免费 App 不需要填这一套资料**；但只要你准备在 App Store 提供**付费 App 或 App 内购买项目**（Apple《配置 App 内购买项目概述》注明 App 内购买项目适用于 iOS、macOS 等所有 Apple 平台），就必须在 App Store Connect 把三件事办完：

1. **先签《付费 App 协议》（Paid Apps Agreement）**：这是前提条件。**只有「账户持有人（Account Holder）」职能才能签署或续签协议**，管理员或财务成员没有这个权限，且**接受协议条款后无法撤销**。签署《付费 App 协议》后，你才能看到需要提交的报税表，也才可以添加银行业务信息。[来源：Apple：签署和更新协议](https://developer.apple.com/cn/help/app-store-connect/manage-agreements/sign-and-update-agreements)｜[来源：Apple：提供税务信息](https://developer.apple.com/cn/help/app-store-connect/manage-tax-information/provide-tax-information)｜[来源：Apple：输入银行业务信息](https://developer.apple.com/cn/help/app-store-connect/manage-banking-information/enter-banking-information)
2. **提交所需报税表（Tax Forms）**：《付费 App 协议》要求所有开发者都必须填写美国报税表；不常驻美国的开发者在后台通过问卷引导确定适用的报税表（个人一般涉及 **W-8BEN**）。Apple 明确要求提交付费协议所需的所有报税表，以便处理你的银行业务信息。[来源：Apple：提供税务信息](https://developer.apple.com/cn/help/app-store-connect/manage-tax-information/provide-tax-information)｜[来源：Apple：输入银行业务信息](https://developer.apple.com/cn/help/app-store-connect/manage-banking-information/enter-banking-information)
3. **添加银行业务信息（Banking Information）**：签署《付费 App 协议》后，即可在「银行账户」部分添加接收来自 Apple 付款的电子银行账户信息。[来源：Apple：输入银行业务信息](https://developer.apple.com/cn/help/app-store-connect/manage-banking-information/enter-banking-information)

这个环节全程涉及身份认证、法律条款确认、报税声明和银行账户，必须由你本人操作。不过你可以先用 Claude / Codex（通过上面的提示词）把**英文姓名格式、拼音地址写法和每个栏位的含义**核对成一张清单，再对照着去后台填写。

## App Store Connect 银行业务和税务信息怎么填写？

登录 App Store Connect 后，点击页面顶部的 **「商务（Business）」**，在 **「协议（Agreements）」** 标签页里就能看到 **付费 App**、**报税表** 和 **银行账户** 三个部分。

你可以按下面这张操作对照表完成填报：

| 事项 | 你在后台哪里点 | 可以先让 AI 帮什么 | 只能你本人做什么 |
| --- | --- | --- | --- |
| 签署付费协议 | 商务 > 协议 > 找到「付费 App」点「查看并同意条款」 | 解释协议条款里的常见概念（发公开摘要，不发账号信息） | 用账户持有人账号完成双重认证，阅读条款并点「同意」 |
| 填写报税表 | 协议标签页 >「报税表」> 点「添加税务信息」（没有就点 `+` 号选「付费 App」） | 整理永久居住地址的英文拼音格式，解释 W-8BEN 各行意思 | 在后台回答引导问卷、填写并提交个人真实税务信息 |
| 添加银行卡 | 协议标签页 >「银行账户」> 点「添加银行账户」（或 `+` 号） | 核对支行英文/数字格式规则，检查有没有漏掉前导零或符号限制 | 选银行地区、查 CNAPS 代码、填入真实账号并勾选声明点「添加」 |

提交后要盯住「付费 App」那一行的**协议状态**。很多人做内购测试拿不到商品（见 [iOS内购商品获取不到怎么办：先查后台协议、商品信息与测试环境](/articles/ios-iap-products-unavailable/)），往往是以为自己点了「同意」协议就生效了：

| 后台显示的协议状态 | 它代表什么意思 | 接下来该做什么 |
| --- | --- | --- |
| 新（New） | 该协议尚未签署 | 由账户持有人点击「查看并同意条款」 |
| 等待用户信息（Pending User Info） | 已签署协议，但由于尚未提供所有必填信息，该协议尚未生效 | 补齐「报税表」和「银行账户」等必填信息 |
| 正在处理 / 正在验证（Processing / Verifying） | 已提供所有信息，或已提供法律实体的额外信息，Apple 正在审核或验证 | 等待 Apple 审核结果，协议此时尚未生效 |
| 有效（Active） | 此协议现已生效 | 协议必须处于「有效」状态，才能在沙盒环境中测试 App 内购买项目 |
| 已停用（Disabled） | 当前协议被停用，并且你的 App 已从 App Store 下架 | 提供必填信息并通过 Apple 审核后恢复 |

[来源：Apple：查看协议状态](https://developer.apple.com/cn/help/app-store-connect/manage-agreements/view-agreements-status)｜[来源：Apple：View agreements status](https://developer.apple.com/help/app-store-connect/manage-agreements/view-agreements-status)｜[来源：Apple：配置 App 内购买项目概述](https://developer.apple.com/cn/help/app-store-connect/configure-in-app-purchase-settings/overview-for-configuring-in-app-purchases/)

另外要分清协议更新与会员续订的两种限制：[来源：Apple：签署和更新协议](https://developer.apple.com/cn/help/app-store-connect/manage-agreements/sign-and-update-agreements)

- 当有新版本的《付费 App 协议》可供签署时，如果未签署最新版本，**你将无法创建新 App 或 App 内购买项目**。
- 如果在 Apple Developer Program 会员资格到期后续订，需要再次前往「商务 > 协议」点按「续签协议」接受《付费 App 协议》；《付费 App 协议》必须处于有效状态，你才能**提交或更新付费 App 和 App 内购买项目**。

## 个人苹果开发者填 W-8BEN 怎么免 30% 预扣税？

很多朋友搜「填 W-8BEN 怎么免 30% 预扣税」，这里先核对清楚：**Form W-8BEN 的作用是证明你的非美国人身份和受益所有人身份，并在符合条件时主张适用双边所得税协定带来的优惠税率或免税；它不是一张「填了就一律直接 0% 免税」的表格。**

美国国税局（IRS）《Instructions for Form W-8BEN》说明，非美国人士取得的美国来源特定收入——包括利息、股息、租金、特许权使用费（Royalties）等固定或可确定年度定期收入——默认适用 **30%** 税率在源头预扣；如果在收款前未按要求向扣缴义务人提供有效填写的 Form W-8BEN，扣缴义务人可能需要按 **30%** 税率（或备用预扣税率）预扣。[来源：IRS：Instructions for Form W-8BEN](https://www.irs.gov/instructions/iw8ben)

具体填报前，先把几个容易混淆的规则核对清楚：

- **表别不要选错**：IRS 明确规定 **W-8BEN 仅适用于非美国个人**；如果你用公司或法人实体名义注册开发者账号，应使用 **W-8BEN-E**（或根据后台问卷导向的其他表格），不能混用个人表。[来源：Apple：提供税务信息](https://developer.apple.com/cn/help/app-store-connect/manage-tax-information/provide-tax-information)｜[来源：IRS：Instructions for Form W-8BEN](https://www.irs.gov/instructions/iw8ben)
- **以 Apple 问卷与提示文件为准**：Apple《提供税务信息》说明，不常驻美国的开发者可能需要填写 W-8BEN、W-8BEN-E 或 W-8ECI，系统会提示你回答一系列问题来确定最适用的报税表与其他证明材料，页面顶部也提供说明和提示文件（Tip Sheets）。Apple 官方帮助页面并未直接列明不同国家或地区 App Store 收入的具体美国税法分类或统一预扣比例，最终适用条款以后台问卷引导、官方 Tip Sheets 或专业税务顾问判断为准。[来源：Apple：提供税务信息](https://developer.apple.com/cn/help/app-store-connect/manage-tax-information/provide-tax-information)
- **中美税收协定与香港的区别**：IRS 发布的《中美所得税协定》（Article 9、10、11）及《Tax Treaty Table 1》规定了符合条件的中国居民取得美国来源股息、利息以及多数特许权使用费（如版权及软件版权等）时的协定税率上限（不超过 10%）；同时，IRS《Publication 901》明确注明「中美所得税协定不适用于香港」。如果你使用香港或其他地区的税务居民身份，需要按当地适用的协定判断。[来源：IRS：U.S.-China Income Tax Convention](https://www.irs.gov/pub/irs-trty/china.pdf)｜[来源：IRS：Tax Treaty Table 1](https://www.irs.gov/pub/irs-lbi/tax-treaty-table-1.pdf)｜[来源：IRS：Publication 901](https://www.irs.gov/publications/p901)

在 App Store Connect 填写 W-8BEN 时，对照 IRS 官方说明重点核对这三部分（以你后台界面实际弹出的条目为准）：[来源：IRS：Instructions for Form W-8BEN](https://www.irs.gov/instructions/iw8ben)

1. **第 I 部分：身份与居住地址**：第 1 行姓名应与你的个人法定姓名一致；第 2 行填国籍国；第 3 行用英文或拼音填写税务居民国永久居住地址，不要填写金融机构地址、邮政信箱或纯收件地址；第 6a 行填写居住地税务管辖区签发的外国纳税人识别号（FTIN），若所在管辖区法律不要求取得 FTIN，则按第 6b 行及 IRS 说明处理。不确定个人纳税人识别号填写口径时，先查看页面顶部的官方 Tip Sheets 或咨询税务顾问。
2. **第 II 部分：主张税收协定优惠（如适用）**：第 9 行填写你主张作为所得税协定居民的**国家名称**；第 10 行仅在你主张的协定优惠需要满足第 9 行和第 III 部分未覆盖的额外条件时才填写（例如协定对不同类型的特许权使用费规定了不同税率时）。不要照抄网帖里不对应自身情况的 `0%` 或其他国家条款编号，因为美国境外报税表提交后无法在后台直接修改。
3. **第 III 部分：电子签名与提交**：核对好内容后再签名提交。注意 Form W-8BEN 是交给扣缴义务人/付款平台（即 Apple），**不要寄给美国国税局（IRS）**。

## 苹果开发者绑定国内收款银行卡需要 SWIFT 代码吗？

**在 App Store Connect 绑定中国内地银行卡，页面提示搜索的是当地银行清算代码（CNAPS 代码），而不是要求你填写 SWIFT 代码。**

这在 Apple 官方两份文档里写得很清楚：

- 在《获得付款概述》中，Apple 说明所有付款都通过**直接存款或电子资金转账（EFT）**完成，适用情况下通过**小额转账**发出，而不是通过大额电汇；Apple 的银行会把付款金额换算成你的银行账户币种。[来源：Apple：获得付款概述](https://developer.apple.com/cn/help/app-store-connect/getting-paid/overview-of-receiving-payments)
- 在《输入银行业务信息》中，Apple 在「银行代码」这一步直接给出了中文示例：**点按「不知道你的 CNAPS 代码？」**，就可以根据银行名称、城市或邮政编码搜索你的银行和对应的汇款路线号码。[来源：Apple：输入银行业务信息](https://developer.apple.com/cn/help/app-store-connect/manage-banking-information/enter-banking-information)

填写国内银行卡时，还有 5 个细节必须照着 Apple 官方字段参考逐条核对：[来源：Apple：银行业务信息参考](https://developer.apple.com/cn/help/app-store-connect/reference/reporting/banking-information)

1. **搜不到自己的具体支行怎么办**：App Store Connect 没有包含所有不同位置的支行。Apple 官方建议，如果你的支行没有列出，**选择一个与你的支行使用相同汇款路线号码的支行**即可；但如果完全搜不到这家银行，可能是因为 Apple 无法向该银行发送付款。[来源：Apple：输入银行业务信息](https://developer.apple.com/cn/help/app-store-connect/manage-banking-information/enter-banking-information)｜[来源：Apple：银行业务信息参考](https://developer.apple.com/cn/help/app-store-connect/reference/reporting/banking-information)
2. **不要填中介行或代理行**：你提供的信息必须对应你自己的开户银行，不要填写中介或代理银行信息。[来源：Apple：输入银行业务信息](https://developer.apple.com/cn/help/app-store-connect/manage-banking-information/enter-banking-information)
3. **银行账号必须保留前导零**：账号栏只能填英文字母或数字；如果账号以一个或多个 `0` 开头，一定要包含所有前导零。不要把欧洲以及部分其他国家或地区用的 IBAN 填到银行账号栏里。[来源：Apple：输入银行业务信息](https://developer.apple.com/cn/help/app-store-connect/manage-banking-information/enter-banking-information)
4. **账户持有人姓名只能用英文和数字**：姓名必须是英文字母或数字（除了 26 个英文字母和 10 个数字，只允许 `,/?-)(` 字符），而且必须与银行账户所显示的完全一致，包括标点符号。
5. **币种和账户类型不要选错**：在「银行账户币种」选择该银行账户接收付款的首选货币（大多数银行账户仅接受一种货币，不确定是否支持某种货币就不要填入）；「账户类型」按页面提供的「支票」或「储蓄」选项核对实际账户类型。[来源：Apple：输入银行业务信息](https://developer.apple.com/cn/help/app-store-connect/manage-banking-information/enter-banking-information)｜[来源：Apple：银行业务信息参考](https://developer.apple.com/cn/help/app-store-connect/reference/reporting/banking-information)

## App Store Connect 税务表单填错被锁定怎么联系修改？

**并非所有地区的报税表提交后都不能改，但常驻美国境外开发者提交的 W-8BEN 等美国报税表，提交后无法在 App Store Connect 后台自助修改；银行业务信息则可以随时在后台更新。**

- **美国境外报税表填错怎么改**：Apple《提供税务信息》说明，部分报税表（如加拿大、爱尔兰、墨西哥、新加坡、泰国等税务信息）可在 App Store Connect 中修改，但也有部分报税表需要联系 Apple 更改。其中在**常驻美国境外**段落，Apple 明确写明：**提交此信息后，你将无法在 App Store Connect 中对其进行任何更改。如需进行更正或获取其他报税表，请联系我们（`https://developer.apple.com/contact/`）。**[来源：Apple：提供税务信息](https://developer.apple.com/cn/help/app-store-connect/manage-tax-information/provide-tax-information)
- **修改后什么时候生效，为什么后台看着没变？** Apple 特别提醒了两点：第一，**即使 Apple 已将更新后的信息记入你的档案，App Store Connect 中可能仍然会显示你最初提供的信息**；第二，如果你在财务月月末前更新了报税表信息，更新会体现在当月收入中，否则会体现在次月收入中。[来源：Apple：提供税务信息](https://developer.apple.com/cn/help/app-store-connect/manage-tax-information/provide-tax-information)
- **银行卡信息改错怎么处理**：你可以随时在「商务 > 协议 > 银行账户」点击银行账户名称编辑现有信息（如需更改银行所在国家或地区、银行代码或银行账号，则点 `+` 号更改主要银行账户）。注意：**如果在你更改银行业务信息时，Apple 已经开始处理你当前财务月份的付款，则可能要到下一次付款时才会使用你所更新的银行账户**；如果团队里是由「管理」或「财务」职能添加新的银行账户、更改主要银行账户或编辑 IBAN，「账户持有人」必须在 **30 天内**批准，批准后系统将在 **24 小时内**受理。[来源：Apple：输入银行业务信息](https://developer.apple.com/cn/help/app-store-connect/manage-banking-information/enter-banking-information)

## 填完后多久生效，钱什么时候、满多少才打到卡里？

《付费 App 协议》生效后，还要同时满足 4 个条件，才能顺利收到来自 Apple 的付款（包括 App 或 App 内购买项目收入）：[来源：Apple：获得付款概述](https://developer.apple.com/cn/help/app-store-connect/getting-paid/overview-of-receiving-payments)

1. 具有一份已生效的《付费 App 协议》；
2. 已在 App Store Connect 中提供银行账户信息（以系统开始处理付款时记录在案的主要银行账户为准；不支持向多个银行账户付款或拆分付款）；
3. 在销售内容的国家或地区达到最低每月付款门槛；
4. 根据法律实体所在国家或地区的要求，提供月度发票（如适用）。

关于门槛和到账时间，Apple 官方给出的明确口径是：

- **最低付款门槛（中国内地）**：Apple《最低付款门槛》列出了部分银行所在国家或地区、银行账户币种对应的最低付款门槛（例如香港 HKD 为 27 美元、美国 USD 为 0.02 美元，也有哥伦比亚 COP 100 美元、尼加拉瓜 NIO 90 美元等门槛）；**对于未列出的国家或地区、银行账户币种（包括中国内地），最低付款门槛为 40 美元**。你的账户收入必须满足最低付款门槛，付款才能发送至你的银行。[来源：Apple：最低付款门槛](https://developer.apple.com/cn/help/app-store-connect/reference/reporting/minimum-payment-threshold)
- **财务报告与付款窗口**：上一个财月收入的财务报告，会在**当前财月的第一个星期五之前**在「付款和财务报告」中提供；符合上述要求后，Apple 将在**交易完成当月（财务月份）最后一天之后的 45 日内**按你选择的货币类型付款至指定银行账户。Apple 的银行通常按付款当日的即期汇率换算为你的银行账户币种，收入会在此后三个工作日内存入你的账户；银行或中间金融机构可能会收取一定的手续费用或交易费用，实收金额为扣除该费用后的金额。[来源：Apple：获得付款概述](https://developer.apple.com/cn/help/app-store-connect/getting-paid/overview-of-receiving-payments)

等你确认《付费 App 协议》状态已变为 **有效（Active）**，并且报税表和银行账户都已提交，就可以回到 [iOS内购商品获取不到怎么办：先查后台协议、商品信息与测试环境](/articles/ios-iap-products-unavailable/) 检查沙盒测试是否能正常拉取套餐，再走下一步提审流程。
