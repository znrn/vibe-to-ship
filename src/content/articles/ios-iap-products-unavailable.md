---
title: iOS内购商品获取不到怎么办：先查后台协议、商品信息与测试环境
description: App Store Connect 创建了内购或订阅，真机测试却拿不到商品或价格，通常不是重写代码就能解决。先让 AI 核对商品标识、Bundle ID 和测试环境设置，由你确认付费协议生效、商品资料完整且沙盒环境匹配后重测。
intent: 个人用 AI 做的 iOS App 已在后台创建内购或订阅，真机测试却显示没有可购买商品，想让 AI 核对商品标识和测试环境，由本人核对协议及商品状态后重测
keyword: iOS内购商品获取不到怎么办
covers:
  - App Store Connect有商品但App不显示价格
  - TestFlight订阅商品列表为空
  - 苹果沙盒测试提示商品不可用
  - AI接好内购后购买页面加载不出套餐
stage: payment
kind: question
platforms: [app]
topics: [debug]
date: 2026-12-08
reviewed: 2026-12-08
answer: 真机测试拿不到内购或订阅商品，多半不是支付写错，而是后台或测试环境没对上。先让 Claude / Codex 核对代码里的 Product ID、Bundle ID、内购权限和本地 StoreKit 开关；你到 App Store Connect 确认付费协议、银行和税务都处于 Active，每个商品都填了价格、本地化信息和可用地区，等最多 1 小时同步后重测。
steps:
  - who: me
    text: 保存购买页空白或报错现象、安装方式和后台商品配置截图
  - who: ai
    text: 核对项目里的 Product ID、Bundle ID、内购权限与本地 StoreKit 测试开关
  - who: me
    text: 以账号持有人身份确认付费 App 协议、银行和税务信息均为 Active
  - who: me
    text: 补齐每个商品的价格、本地化信息和可用地区
  - who: check
    text: 等待后台同步（最多 1 小时）后，在真机确认显示真实套餐和价格
handoff:
  prepare:
    - 现有项目文件夹路径，以及你配置的商品类型（消耗型、非消耗型或自动续期订阅）
    - 真机测试方式（Xcode 直接装到手机，还是通过 TestFlight 安装）与手机系统版本
    - App Store Connect 里商品的 Product ID、App 的 Bundle ID，以及购买页空白或报错截图（先遮住银行和个人隐私信息）
    - 之前是否让 AI 建过本地 .storekit 测试文件，或者改过 Xcode 运行设置
  prompts:
    - title: 先核对标识和测试环境，不要直接重写内购
      text: |-
        我不会编程，用 AI 做的 iOS App 已经在 App Store Connect 建了内购或订阅，但真机测试拿不到可购买商品。
        项目位置：[现有项目文件夹]。
        测试方式：[Xcode 真机运行 / TestFlight]。
        后台商品 Product ID：[实际 Product ID 列表]。
        后台 App 的 Bundle ID：[实际 Bundle ID]。
        购买页现象：[列表为空 / 不显示价格 / 报错原文]。
        请先只读检查，不要重写整套支付流程，不读取密钥或账号密码。
        请对照 Apple TN3186 和 TN3185 检查这几项并给出证据位置：
        1. 代码里请求商品时传入的 Product ID 是否与后台完全一致（区分大小写和多余空格）；
        2. 当前构建目标（Target）的 Bundle ID 是否与后台一致，是否使用了通配符 App ID；
        3. Xcode 的 Signing & Capabilities 以及对应的描述文件是否开启了 In-App Purchase 能力；
        4. Xcode 的 Edit Scheme > Run > Options 里，StoreKit Configuration 是否选中了本地 .storekit 文件而拦截了沙盒请求。
        完成后只列已核实的问题和需要我亲自去 App Store Connect 核对的项目，我确认后再改。
    - title: 按确认的问题修正项目或切换回沙盒环境
      text: |-
        我已经核对完 App Store Connect 的付费协议、银行税务和商品资料，状态都正常。
        请按刚才查出的问题做最小修改：
        - 如果代码里的 Product ID 或 Bundle ID 与后台不一致，修改项目配置以对齐后台；
        - 如果是从 Xcode 直接运行调试且之前开启了本地 StoreKit Configuration 导致没走苹果沙盒，说明如何设为 None 并保留正常加载兜底（TestFlight 安装版始终走沙盒，不会读取本地 .storekit 配置）；
        - 确认购买页对加载中、列表为空、请求失败三种状态都有明确提示，不要一直白屏或转圈。
        改完后告诉我需要重新打包或重装哪一版，以及真机验收步骤。不自行上传或提交审核。
humanOnly:
  - text: 用账号持有人（Account Holder）身份登录 App Store Connect，确认付费 App 协议、银行账户和税务表状态全部为 Active
  - text: 在后台补齐每个内购商品的价格、至少一种语言的本地化信息（如本地化名称），以及可用国家或地区
  - text: 在 App Store Connect 创建未注册过正式 Apple Account 的沙盒测试账号，并在自己的测试手机上完成沙盒登录与真机复测
verify:
  - 若通过 Xcode 直接装到设备运行，确认运行选项里的 StoreKit Configuration 已设为 None，确保开发签名版请求苹果沙盒（TestFlight 下载版始终走沙盒）
  - 在 App Store Connect 的 Business 页面确认 Paid Apps 协议、银行和税务均为 Active，不是 Pending User Info 或 Processing
  - 确认每个商品都已设置价格、本地化信息并覆盖沙盒账号所在地区；修改后台资料后等待最多 1 小时再重测
  - "冷启动手机上的测试 App，购买页能读出真实的商品名称和本地货币价格，点击购买能弹出带有 [Environment: Sandbox] 标记的确认弹窗"
troubleshoot:
  - symptom: 在 Xcode 里跑测试能看到套餐，发到 TestFlight 或关掉本地配置后列表变空
    cause: 从 Xcode 直接运行（含开启开发者模式的真机）若启用了 .storekit 文件，读取的是本地测试环境数据，只有将 StoreKit Configuration 设为 None 才会请求沙盒；而 TestFlight 下载的包不带本地 .storekit 数据，始终运行在苹果沙盒，一旦后台配置或 Product ID 没对上就会为空
    say: 请检查项目里有没有启用本地 StoreKit Configuration 文件，并把代码里的 Product ID 和后台截图逐字对照。
  - symptom: 已经点了同意付费 App 协议，购买页还是拿不到商品
    cause: 只点同意条款不算生效；银行账户或税务表等必填信息没填完时，协议状态会停在 Pending User Info，提交全部资料后会进入 Processing 或 Verifying 审核中，必须等协议、Bank Accounts 和 Tax Forms 全部显示 Active 才能在沙盒测试
    say: 我刚刚在后台看到协议状态不是 Active（附遮挡隐私后的状态截图），请按 Apple 文档告诉我还差哪一项没有变成生效状态。
  - symptom: 后台刚改完商品价格或刚补齐本地化说明，马上测还是加载不出
    cause: Apple 官方说明修改商品元数据后，最多可能需要 1 小时才会在沙盒环境同步生效
    say: 后台资料刚修改完不到 1 小时，请先别改代码，告诉我如何彻底重启 App 并在 1 小时后复测商品请求。
  - symptom: 苹果沙盒测试提示商品不可用，或换个测试号就看不到套餐
    cause: 可能是沙盒账号所属的商店地区不在该商品的可用地区列表里，或者使用了非同一开发者账号下创建的沙盒测试号
    say: 请根据我当前测试账号的地区和后台商品的可用地区截图，帮我判断是不是地区覆盖或沙盒账号归属对不上。
    link: ios-in-app-purchase
boundaries:
  - 不把 Apple 账号密码、签名私钥、银行账号或税务信息贴进对话
  - 不让 AI 为了消除空白页而在界面上写死假价格或假套餐卡片
  - 不用通配符 App ID（例如 com.example.*）测试苹果内购
  - 不用已经注册过正式 Apple Account 的邮箱去创建沙盒测试账号
aiRun: true
sources:
  - title: Apple：TN3186 Troubleshooting In-App Purchases availability in the sandbox
    url: https://developer.apple.com/documentation/technotes/tn3186-troubleshooting-in-app-purchases-availability-in-the-sandbox
  - title: Apple：TN3185 Troubleshooting In-App Purchases availability in Xcode
    url: https://developer.apple.com/documentation/technotes/tn3185-troubleshooting-in-app-purchases-availability-in-xcode
  - title: Apple：TN3188 Troubleshooting In-App Purchases availability in the App Store
    url: https://developer.apple.com/documentation/technotes/tn3188-troubleshooting-in-app-purchases-availability-in-the-app-store
  - title: Apple：Testing Apple In-App Purchases with sandbox
    url: https://developer.apple.com/documentation/storekit/testing-in-app-purchases-with-sandbox
  - title: Apple：Setting up StoreKit Testing in Xcode
    url: https://developer.apple.com/documentation/xcode/setting-up-storekit-testing-in-xcode
  - title: Apple：Overview for configuring In-App Purchases
    url: https://developer.apple.com/help/app-store-connect/configure-in-app-purchase-settings/overview-for-configuring-in-app-purchases/
  - title: Apple：View agreements status
    url: https://developer.apple.com/help/app-store-connect/manage-agreements/view-agreements-status
  - title: Apple：Sign and update agreements
    url: https://developer.apple.com/help/app-store-connect/manage-agreements/sign-and-update-agreements
  - title: Apple：In-App Purchase information
    url: https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/in-app-purchase-information
  - title: Apple：In-App Purchase statuses
    url: https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/in-app-purchase-statuses
  - title: Apple：Create a Sandbox Apple Account
    url: https://developer.apple.com/help/app-store-connect/test-in-app-purchases/create-sandbox-apple-ids
faq:
  - q: 内购商品还在「准备提交（Prepare for Submission）」，没提交审核能真机测试吗？
    a: 可以。Apple 的 TN3186 明确说明，在苹果沙盒环境（包括 TestFlight）测试内购不需要先把商品提交审核，只要后台商品资料完整、付费协议已生效就能测。只有正式上架 App Store 时才需要商品先过审。
  - q: App Store Connect 里已经有订阅商品，为什么 TestFlight 订阅商品列表还是空的？
    a: TestFlight 使用苹果沙盒环境，常见卡点是付费 App 协议或银行税务还没变成 Active、商品本身没设价格或本地化信息、可用地区未覆盖测试账号地区，或者代码里的 Product ID 与后台拼写不一致。改完后台信息后还要注意最多 1 小时的沙盒同步时间。
  - q: 苹果沙盒测试提示商品不可用时，需要把手机主账号的 Apple ID 退掉吗？
    a: 平时用 Xcode 直接装到手机测试，不需要退出主设备的 Apple Account，首次购买时按提示登录沙盒账号即可。只有在测试 TestFlight 安装的包且需要打开系统沙盒控制选项时，Apple 文档才要求先在「媒体与购买项目」退出正式账号，再到「设置 > 开发者」登录沙盒账号，注意退出可能影响已购正式内容，建议用专门的测试机。
  - q: 在 Xcode 里测试能看到价格，发到 TestFlight 或切换到沙盒后就加载不出套餐，怎么回事？
    a: 通常是 Xcode 的 Run Scheme 启用了本地 StoreKit 配置文件（.storekit），从 Xcode 直接运行（包括连开启开发者模式的真机调试）时读的是本地测试数据，没有请求苹果沙盒，必须将 StoreKit Configuration 设为 None 才会走沙盒；而 TestFlight 下载的包不包含本地 .storekit 数据且始终运行在沙盒，一旦后台资料没齐或标识没对齐就会返回空列表。
  - q: 为什么我已经点击同意了 Paid Apps 协议，还是获取不到商品？
    a: 只签协议文本还不够生效。账号持有人还需要提交并确认所需的银行账户和税务信息；只要协议还显示 Pending User Info 或 Processing，而不是 Active，沙盒里就拿不到商品。
  - q: 发现后台建的商品 Product ID 拼错了，可以直接在后台改吗？
    a: 不行。Apple 文档写明，Product ID 保存后不可再编辑，即使删掉原商品，同一个 ID 也不能在同一款 App 里再次使用。要么让 AI 修改项目代码里的 ID 去对齐后台，要么在后台用新 ID 重新建一个商品。
stuckNext: 真机能拉出真实商品和价格并走通沙盒购买后，再将首个内购项目连同 App 新版本一起提交审核
next: app-store-rejected
sample: false
---

> 本文针对个人用 AI 做好 iOS 内购或订阅后，在真机或 TestFlight 里获取不到商品、购买页不显示价格的情况。苹果后台状态、协议与同步规则以 Apple 当前官方文档为准；若还没有确定收费方案或未开通收款资料，先看 [app 内收费必须用什么支付：苹果内购怎么选、抽成和结算怎么算](/articles/ios-in-app-purchase/)。

## <span class="role-tag me">🧑 你来做</span> 先判断：你测的是哪种环境，商品是本来没建齐还是没连上？

拿到「购买页空白」「加载不出套餐」的现象时，先别急着让 AI 重写支付代码。用 1 分钟分清下面三件事，再一起交给 AI 排查：

1. **你手机上装的是哪一版？** 是连接电脑通过 Xcode 直接装到真机的开发签名版，还是上传后通过 TestFlight 下载的测试版。Apple 文档明确说明，**TestFlight 下载的 App 始终运行在苹果沙盒环境**，本地 `.storekit` 配置文件中的数据不会上传到 App Store Connect 或进入分发包；而从 Xcode 直接运行到设备（包括开启开发者模式的 iOS 真机）的开发签名版，只有在运行设置里关闭本地 StoreKit 测试（设为 `None`）后才会走苹果沙盒并查询 App Store Connect 的真实商品，否则仍会离线读取本地测试数据。[Apple：使用沙盒测试苹果内购](https://developer.apple.com/documentation/storekit/testing-in-app-purchases-with-sandbox)
2. **之前有没有用过本地模拟文件？** 如果 AI 之前在 Xcode 里建过 `.storekit` 配置文件，电脑跑起来能看见价格，不代表 App Store Connect 上的商品就能连上。[Apple：TN3185 Xcode 内购不可用排查](https://developer.apple.com/documentation/technotes/tn3185-troubleshooting-in-app-purchases-availability-in-xcode)
3. **后台是不是刚刚才新建或改过商品？** 修改后台商品信息后，Apple 注明**最多可能需要 1 小时**才会在沙盒环境同步生效。[Apple：配置内购概览](https://developer.apple.com/help/app-store-connect/configure-in-app-purchase-settings/overview-for-configuring-in-app-purchases/)

打开 Claude / Codex，进入你现有的项目文件夹，把上面的信息、后台商品截图（遮住隐私）和交接提示词发过去，让它先做只读核对。

## 为什么 App Store Connect 有商品，App 里却不显示价格或列表为空？

苹果内购在真机上显示套餐，要同时过**代码与打包标识**和**后台账号与商品状态**两道关。只要其中任何一项没对上，StoreKit 查询商品的接口（`Product.products(for:)`）就会返回空列表，界面上就显示不出价格。[Apple：TN3186 沙盒内购不可用排查](https://developer.apple.com/documentation/technotes/tn3186-troubleshooting-in-app-purchases-availability-in-the-sandbox)

可以把两边的核对项拆开看：

| 检查方向 | 谁来查 | 常见卡点 |
| --- | --- | --- |
| 商品标识（Product ID） | 交给 AI 核对 | 代码里的字符串与后台拼写、大小写不一致，或者多写了空格 |
| 应用标识与内购能力 | 交给 AI 核对 | Xcode 的 Bundle ID 与后台不一致、用了带 `*` 的通配符 App ID，或没开启 In-App Purchase 能力 |
| 测试环境开关 | 交给 AI 核对 | 从 Xcode 直接运行调试时，运行设置里挂着本地 `.storekit` 文件，导致读取本地数据而不走沙盒 |
| 协议、银行和税务 | 你在后台核对 | 付费 App 协议不是 `Active`，或银行、税务信息没填完 |
| 商品基础资料 | 你在后台核对 | 商品缺少价格、本地化信息或未覆盖测试账号所在的可用地区 |
| 沙盒账号与地区 | 你在手机和后台核对 | 沙盒测试账号的商店地区不在商品可用地区里，或跨开发者账号使用沙盒号 |

如果检查后发现是后台建商品时把 **Product ID** 拼错了，不要打算回后台修改这个 ID。Apple 文档明确写明，**Product ID 一旦保存就不能编辑，即使把原商品删掉，同一个 ID 也不能在同一个 App 里再次使用**。[Apple：内购信息字段说明](https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/in-app-purchase-information) 这时通常让 AI 修改项目里的 ID 去对齐后台，或者在后台重新建一个新 ID 的商品。

## AI 接好内购后，要让它帮你核对哪 4 件事？

让 Claude / Codex 按下面的顺序给你一份逐项核对结果，避免它上来就把整套支付文件删掉重写：

1. **逐字核对 Product ID**。让 AI 从代码里找出传给 StoreKit 的全部商品标识，跟你从 App Store Connect 抄出来的 Product ID 一一对比。
2. **核对 Bundle ID 和签名能力**。Apple 要求沙盒测试必须使用在 App Store Connect 注册过的**显式 App ID**（例如 `com.yourname.appname`），不能用带星号的通配符 App ID（例如 `com.yourname.*`），并且要在开发者后台的 Identifiers 和 Xcode 的 Signing & Capabilities 里开启 **In-App Purchase** 能力，用有效的证书和描述文件签名。[Apple：TN3186 沙盒内购不可用排查](https://developer.apple.com/documentation/technotes/tn3186-troubleshooting-in-app-purchases-availability-in-the-sandbox)
3. **检查 Xcode 运行时是不是开着本地 `.storekit` 测试文件**。StoreKit Testing in Xcode 是无需连接 App Store 服务器的本地测试环境，只要在 Xcode 的 `Edit Scheme > Run > Options` 里选中了 `.storekit` 文件，从 Xcode 直接运行的测试版（包括装到开启开发者模式的真机上）就会读本地测试数据，不会连沙盒。要测 App Store Connect 上的真实商品配置，必须把这个选项改回 **None**；TestFlight 下载的包则不会包含 `.storekit` 数据，始终走苹果沙盒。[Apple：在 Xcode 中配置 StoreKit 测试](https://developer.apple.com/documentation/xcode/setting-up-storekit-testing-in-xcode)
4. **检查购买页的加载与空状态提示**。如果网络慢或请求返回空数组，让 AI 给界面补上「正在获取套餐」「暂时没有可购买商品，请稍后重试」和重试按钮，不要一直白屏或无限转圈。看不懂运行日志里的报错，可以先按 [看不懂报错怎么问 AI：照着整理错误原文和操作过程](/articles/ai-error-messages/) 把原文整理后发给 AI。

## 本人必须在 App Store Connect 核对的 3 件事

代码和工程配置都对上之后，还有三项只能由你本人登录后台完成，AI 无法替你操作：

### 1. 付费 App 协议、银行和税务必须全部是 Active

Apple 明确规定：**付费 App 协议（Paid Apps Agreement）必须处于 `Active` 状态，才能在沙盒环境测试内购**。[Apple：配置内购概览](https://developer.apple.com/help/app-store-connect/configure-in-app-purchase-settings/overview-for-configuring-in-app-purchases/)

- 只有**账号持有人（Account Holder）**才能签署或更新协议，管理员或普通开发者角色没有权限。[Apple：签署和更新协议](https://developer.apple.com/help/app-store-connect/manage-agreements/sign-and-update-agreements)
- 到 App Store Connect 顶部的 **Business > Agreements** 查看 **Paid Apps** 这一行。如果是 `Pending User Info`，代表你虽然点了同意，但还没填完银行账户或税务表，协议**尚未生效**；如果是 `Processing` 或 `Verifying`，代表正在审核中。必须等协议、Bank Accounts 和 Tax Forms 都显示 **`Active`**。[Apple：查看协议状态](https://developer.apple.com/help/app-store-connect/manage-agreements/view-agreements-status)
- 如果你的苹果开发者会员曾经过期又刚续费，账号持有人也要重新确认一次协议和财务资料是否仍为有效状态。[Apple：TN3186 沙盒内购不可用排查](https://developer.apple.com/documentation/technotes/tn3186-troubleshooting-in-app-purchases-availability-in-the-sandbox)

### 2. 商品价格、本地化信息和可用地区要填全

很多时候后台看得到商品条目，但测试拿不到数据，是因为商品资料缺了一环：

- **商品本身的价格与本地化信息**：Apple 的沙盒排查和沙盒测试文档说明，在沙盒环境测通内购或订阅，每个商品都要设置**价格**和**本地化信息**（例如至少一种本地化名称，以及参考名称和 Product ID），并确认可用国家或地区覆盖测试账号所在地区。[Apple：TN3186 沙盒内购不可用排查](https://developer.apple.com/documentation/technotes/tn3186-troubleshooting-in-app-purchases-availability-in-the-sandbox)
- **提交审核前需达到 Ready to Submit 状态**：把内购项目提交正式审核时，商品状态必须处于 **Ready to Submit**；Apple 正式商店排查文档说明，若未处于该状态，需要先补齐缺失的信息（例如价格，或订阅群组显示名称本地化）。[Apple：TN3188 正式商店内购排查](https://developer.apple.com/documentation/technotes/tn3188-troubleshooting-in-app-purchases-availability-in-the-app-store)
- **不需要等商品过审就能测**：Apple 明确说明在沙盒测试内购，不需要先把内购商品提交审核；商品状态在 **准备提交（Prepare for Submission）** 时，只要资料填全且协议生效就能在沙盒测。只有等你要发布到正式 App Store 供真实用户购买时，商品才必须审核达到 **Approved** 状态。[Apple：内购状态说明](https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/in-app-purchase-statuses)

### 3. 检查沙盒测试账号和商店地区

沙盒测试账号要在 App Store Connect 的 **Users and Access > Sandbox** 里创建。Apple 要求创建沙盒账号的邮箱**不能是已经注册过正式 Apple Account 的邮箱**，否则测试时会报错；而且沙盒账号**只能用于测试同一个开发者账号下的 App**，不能拿别人的沙盒号来测你的 App。[Apple：创建沙盒 Apple 账号](https://developer.apple.com/help/app-store-connect/test-in-app-purchases/create-sandbox-apple-ids)

同时检查这个沙盒账号绑定的国家或地区。Apple 在正式与测试排障中都指出，账号所在的 App Store 地区必须包含在你给商品勾选的可用国家或地区内，否则请求不到商品。如果你在后台改过沙盒账号的地区，要记得在手机上先退出沙盒账号再重新登录才会生效。[Apple：使用沙盒测试苹果内购](https://developer.apple.com/documentation/storekit/testing-in-app-purchases-with-sandbox)

## TestFlight 订阅或内购空白怎么重测？

如果你是用 TestFlight 把包发到手机测试，可以按 [TestFlight 怎么用：把 AI 做好的 iOS App 发给朋友测试](/articles/testflight-beta/) 确认安装的是最新构建版本后，按 Apple 的沙盒说明做一次干净重测：

1. **等够同步窗口**。刚在 App Store Connect 建好商品、改过价格或补齐本地化信息，**最多等 1 小时**后再发起测试，期间把手机上的测试 App 完全划掉重启。[Apple：使用沙盒测试苹果内购](https://developer.apple.com/documentation/storekit/testing-in-app-purchases-with-sandbox)
2. **按安装渠道正确登录沙盒账号**。
   - 如果是用 Xcode 直接连手机装的开发包：不需要退出手机主账号的 Apple Account，打开 App 点购买，在弹出的登录框里输入沙盒账号，确认弹窗上出现 **`[Environment: Sandbox]`**。
   - 如果是用 TestFlight 安装的包且需要打开系统里的沙盒控制选项：Apple 说明要先用正式 Apple Account 从 TestFlight 下载好测试版，然后到手机 **设置 > Apple Account > 媒体与购买项目** 选择退出，再到 **设置 > 开发者（Developer）** 底部登录沙盒账号。注意退出「媒体与购买项目」会影响设备上的正式已购内容，条件允许的话最好用单独的测试机。[Apple：使用沙盒测试苹果内购](https://developer.apple.com/documentation/storekit/testing-in-app-purchases-with-sandbox)
3. **区分「测通沙盒」和「正式可卖」**。沙盒和 TestFlight 上都能看到真实套餐、弹出 `[Environment: Sandbox]` 并完成一笔免费模拟购买后，再提交内购项目审核（首次提交内购项目须连同新的 App 版本一起提交），等审核通过变为 `Approved` 后才可在正式 App Store 售卖；如果提交后被审退回，再对照 [苹果审核被拒怎么办：让 AI 看懂拒审理由，改完再决定怎么提交](/articles/app-store-rejected/) 逐条处理。[Apple：配置内购概览](https://developer.apple.com/help/app-store-connect/configure-in-app-purchase-settings/overview-for-configuring-in-app-purchases/)
