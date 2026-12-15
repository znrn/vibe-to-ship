---
title: App Store Connect构建版本一直处理中怎么办：状态排查与支持
description: Xcode 上传成功却看不到可选构建或一直显示 Processing，应到 TestFlight 核对上传状态与邮件报错并让 AI 排查；卡住超 24 小时再准备记录联系苹果支持。
intent: 用 AI 打包的 iOS App 提示上传成功，但 App Store Connect 一直处理中或找不到可选构建，想核对版本、上传状态和处理邮件，让 AI 解释具体错误并在必要时准备官方支持材料
keyword: App Store Connect构建版本一直处理中怎么办
covers:
  - iOS安装包上传成功后台没有构建版本
  - TestFlight构建一直Processing不结束
  - App Store上传处理失败在哪里看原因
  - Xcode上传成功为什么还不能选择版本提审
stage: review
kind: question
platforms: [app]
topics: [debug]
date: 2026-12-15
reviewed: 2026-12-15
answer: Xcode 或 Transporter 提示上传成功，只代表安装包已送到苹果服务器，还必须经过后台处理才会出现在可选构建里。先登录 App Store Connect，在 TestFlight 标签页展开 Build Uploads 查看状态（Processing / Failed / Complete）并检查关联邮箱；若显示 Failed 或 Invalid Binary，把报错原文交给 Claude / Codex 排查定位。若一直停在 Processing 超过 24 小时，再整理版本号、构建号、上传时间与日志提交 Feedback Assistant 或联系苹果开发者支持。
steps:
  - who: me
    text: 登录 App Store Connect，在 TestFlight 标签页展开 Build Uploads 核对状态与苹果通知邮件
  - who: me
    text: 核查版本号、构建号、Bundle ID 一致性，确认是否已有旧构建占位或当前账号权限不足
  - who: ai
    text: 将 Failed、Invalid Binary 或邮件报错原文交给 Claude / Codex，先只读排查配置与依赖问题
  - who: ai
    text: 按确认方案修改本地工程并重新打包，核验最终包体内的版本信息与文件大小限制
  - who: check
    text: 重新上传并确认状态变为 Complete 后再选入提审版本；Processing 超 24 小时则提交官方支持
handoff:
  prepare:
    - 现有项目文件夹路径，以及 App 使用的开发框架（如原生 Xcode、Flutter、React Native 等）
    - 本次打包的 Bundle ID、版本号（Version）和构建字符串（Build），以及上传工具与具体上传时间
    - App Store Connect 里 Build Uploads 或 TestFlight 列表中的完整状态文字与截图（遮住账号隐私信息）
    - 收到的苹果邮件完整原文，以及 Xcode 或 Transporter 导出的上传日志
    - 不要提供苹果账号密码、签名私钥、证书文件或 App Store Connect API 密钥
  prompts:
    - title: 先只读排查上传失败与找不到构建的原因
      text: |-
        我不会编程，用 AI 打包的 iOS App 提示上传成功，但 App Store Connect 里一直显示处理中（Processing）、提示 Failed / Invalid Binary，或者在版本提审页找不到可选构建。
        项目位置：[现有项目文件夹]。
        开发方式与上传工具：[例如原生 Xcode / Flutter / React Native；用 Xcode / Transporter / altool 上传]。
        我以为上传的 Bundle ID、版本号和构建号：[填写你记录的 Bundle ID、Version、Build]，上传时间：[日期与时间]。
        后台当前状态与报错原文：[粘贴 Build Uploads 状态文字、警告或苹果邮件原文]。
        请先只读检查项目，不要直接改代码，也不要读取密钥或尝试上传。
        1. 核对项目最终生效的 Bundle ID、Version、Build、MinimumOSVersion 与我在后台看到的 App 记录是否一致。
        2. 解释苹果邮件或 Build Uploads 里的具体报错、警告含义，定位是打包工具版本、包体大小限制、隐私清单、签名配置还是信息文件问题，并附项目配置文件依据。
        3. 如果只是在提审页看不到构建但后台状态已 Complete，列出需要我检查的后台操作或账号角色条件。
        4. 给出最小修复方案与我需要亲自复测的点，等我确认后再修改。
    - title: 按方案修复重打包，或整理超 24 小时官方支持材料
      text: |-
        情况 A（如果已定位出本地配置或依赖错误）：请按刚才确认的方案 [方案内容] 修改项目，只处理本次上传卡住的问题。完成后清理缓存重新生成安装包，并核对最终打包产物内的 Bundle ID、Version、Build 及可执行文件大小是否符合要求，列出我重新上传后的核验清单。
        情况 B（如果 Build Uploads 停在 Processing 已超过 24 小时且无报错邮件）：请帮我根据已确认的上传记录 [版本号、构建号、上传日期时间与上传工具日志]，整理一份提交给 Apple Feedback Assistant 或开发者支持的问题说明草稿（英文），内容只写我实际提供的事实与日志，不要编造未发生的操作或时间。
humanOnly:
  - text: 登录关联邮箱（含垃圾邮件箱），查找苹果发送的 Processing、Failed 或 Complete 通知邮件
  - text: 登录 App Store Connect，在 TestFlight 标签页检查 Build Uploads 状态与报错详情
  - text: 核对本人账号角色是否为 Account Holder、Admin 或 App Manager（仅 Developer 角色无法在提审页选定构建）
  - text: 在本地用 Xcode 或 Transporter 上传新构建，或在卡住超 24 小时后亲自向 Feedback Assistant / Apple 支持提交工单
verify:
  - 在 App Store Connect 的 TestFlight -> Build Uploads 列表中，当前构建状态已从 Processing 变为 Complete（若有黄色警告图标，已点开查看并确认无阻塞项）
  - 核对新上传构建的 Bundle ID、版本号和构建字符串与要提审的 App Store 版本一致
  - 在 App Store 版本页面的 Build 区域，能通过 + 按钮选出该构建并点右上角 Save 保存（若之前已选中其他构建，已先点 – 移除旧构建）
  - 若上传后仍弹出 Missing Compliance 提示，已按提示补充出口合规声明使构建脱离待处理状态
  - 若因处理超 24 小时联系官方支持，已取得 Feedback Assistant 编号或支持工单回执，并保留上传时间与日志截图
troubleshoot:
  - symptom: Build Uploads 状态变成 Failed，或者 TestFlight 里显示红色 Invalid Binary
    cause: 安装包已送到苹果服务器，但未满足上传要求（例如文件体积超限、常见第三方 SDK 缺少隐私清单或二进制依赖签名、隐私清单格式无效等）
    say: 后台状态显示为 [Failed / Invalid Binary]，完整提示原文是 [粘贴详情或邮件正文]，请只读对照工程配置解释原因并给出最小修改方案。
    link: ios-privacy-manifest-missing
  - symptom: Build Uploads 已经显示 Complete，但构建还是黄色 Missing Compliance 无法用于外部测试或提审
    cause: 安装包处理已经完成，卡住的是未填写出口合规加密声明，不属于上传卡死
    say: 构建在 Build Uploads 已显示 Complete，但 TestFlight 状态是 Missing Compliance，请先帮我盘点项目和依赖用到的加密能力。
    link: ios-export-compliance-missing
  - symptom: 后台能看到 Complete 构建，但在 App 版本页找不到 + 号，或弹窗里没有这个包
    cause: 当前版本可能已经选中了另一个构建（需先移除才会重新出现 + 号），或者该 App 已有早期版本处于 Ready for Distribution（列表只显示那之后上传的包），也可能是账号角色权限不足
    say: 我在 TestFlight 里能看到构建 [版本号与构建号] 状态为 [状态]，但在提审页选不到它，我当前的账号角色是 [角色]，已有版本状态是 [状态]，请逐项核对原因。
  - symptom: 状态停在 Processing 已经超过 24 小时，邮箱也没有任何完成或失败通知
    cause: 苹果官方说明构建停在 Processing 超过 24 小时可能存在处理异常，需要走官方反馈或支持渠道排查
    say: 这个构建从 [上传时间] 起一直显示 Processing 已超 24 小时，邮件箱没有通知，请帮我根据这些日志和版本信息整理提交给 Feedback Assistant 的材料。
boundaries:
  - 不把苹果账号密码、签名证书、私钥或 App Store Connect API 密钥发给 AI
  - 不在没看清 Build Uploads 报错和版本匹配关系前，让 AI 反复盲目重打包、连续上传十几个构建
  - 不让 AI 在提交给苹果官方支持的工单里编造上传时间、设备环境或未实际运行的日志
  - 不忽略状态 Complete 旁边带出的黄色警告图标，未核对警告内容前不仓促提审
aiRun: true
sources:
  - title: Apple：Build upload statuses
    url: https://developer.apple.com/help/app-store-connect/reference/app-uploads/build-upload-statuses/
  - title: Apple：App build statuses
    url: https://developer.apple.com/help/app-store-connect/reference/app-uploads/app-build-statuses/
  - title: Apple：Upload builds
    url: https://developer.apple.com/help/app-store-connect/manage-builds/upload-builds/
  - title: Apple：View builds and metadata
    url: https://developer.apple.com/help/app-store-connect/manage-builds/view-builds-and-metadata/
  - title: Apple：Choose a build to submit
    url: https://developer.apple.com/help/app-store-connect/manage-builds/choose-a-build-to-submit/
  - title: Apple：Maximum build file sizes
    url: https://developer.apple.com/help/app-store-connect/reference/app-uploads/maximum-build-file-sizes
  - title: Apple：Role permissions
    url: https://developer.apple.com/help/app-store-connect/reference/account-management/role-permissions
  - title: Apple：Send us your feedback and report bugs
    url: https://developer.apple.com/bug-reporting/
  - title: Apple：Support
    url: https://developer.apple.com/support/
  - title: Apple：Third-party SDK requirements
    url: https://developer.apple.com/support/third-party-SDK-requirements/
  - title: "Apple：TN3181: Debugging an invalid privacy manifest"
    url: https://developer.apple.com/documentation/technotes/tn3181-debugging-invalid-privacy-manifest
faq:
  - q: Xcode 上传成功，为什么在 App Store Connect 还是不能选择构建版本提审？
    a: Apple 文档说明，每次上传构建后都需要先在苹果系统里完成处理，才会出现在 App Store Connect 中供使用。除了还在 Processing 中，还要检查两点：一是该版本页面是否已经选了一个旧构建（必须先点 – 移除旧构建，+ 号才会重新出现）；二是如果 App 之前已有 Ready for Distribution（可供销售）的版本，弹窗里只会列出在那之后新上传的构建。
  - q: TestFlight 构建一直 Processing 不结束，通常要等多久才算异常？
    a: Apple 官方在 Build upload statuses 与 View builds and metadata 帮助文档中明确给出了一条时间线：如果构建上传后停留在 Processing 状态超过 24 小时，就可能存在问题，建议通过 Feedback Assistant 提交工单或联系苹果开发者支持。
  - q: App Store 上传处理失败显示 Failed，下次重传一定要把构建号加 1 吗？
    a: 不一定要改。Apple 官方文档专门注明，如果构建上传处理结果为 Failed（处理失败），你在下一次重新上传时可以复用同一个构建号（build number）；系统平时则用构建字符串（build string）来唯一区分每次上传的构建。
  - q: 团队里能上传包的 Developer 账号，为什么在提审页选不到或改不了构建？
    a: 权限范围不同。按照 Apple 官方角色权限与上传/选包说明，Account Holder、Admin、App Manager 和 Developer 都可以上传并查看构建；但“为提审版本选择构建（Choose a build to submit）”只对 Account Holder、Admin 和 App Manager 开放。
  - q: 上传成功且显示 Complete，之后审核还会因为安装包问题被挡住吗？
    a: 会。Build Uploads 显示 Complete 只说明安装包通过了上传阶段的处理、可以进入测试或提审准备。如果后续在测试或正式审核中收到反馈，需要按提示继续处理，例如合规声明或审核条款问题。
stuckNext: 构建处理完成并成功关联到提审版本后，接下来可以分发给朋友测试，或应对正式提审中的合规与审核反馈
next: testflight-beta
sample: false
---

> 本文适用于用 AI 做好 iOS App 并通过 Xcode 或 Transporter 提示上传成功，却在 App Store Connect 里迟迟看不到可选构建、或状态卡在 `Processing` 的情况。**所有状态名称、权限与时间线均以 Apple 当前官方文档及你后台实际显示为准。**

## <span class="role-tag me">🧑 你来做</span> 先判断：是真的卡在 Processing，还是已经处理失败或选不到包？

很多非程序员看到 Xcode 弹出上传成功（Upload Succeeded），切回网页后台却发现「构建版本（Build）」那里一片空白，就以为上传丢包了或者只能不停重传。

实际上，**上传成功只代表你的电脑把安装包送到了苹果服务器**。按照 Apple 官方文档，每次上传的构建包都必须在苹果系统内部经过处理，才会正式出现在 App Store Connect 中并向你发送邮件通知。[来源：Apple：Upload builds](https://developer.apple.com/help/app-store-connect/manage-builds/upload-builds/)

先别急着重打包，按下面三个状态对号入座：

| 你在后台或邮箱看到的现象 | 它实际处在什么阶段 | 你现在该做什么 |
| --- | --- | --- |
| 在 `Build Uploads` 状态为 `Processing`，还没收到完成或失败邮件 | 苹果系统仍在处理包体、生成不同设备变体并做校验 | 等待处理完成；**超过 24 小时**仍为 `Processing` 再准备材料联系官方支持 [来源：Apple：Build upload statuses](https://developer.apple.com/help/app-store-connect/reference/app-uploads/build-upload-statuses/) |
| 状态变成 `Failed`，或测试列表显示红色 `Invalid Binary` | 处理已经结束，但包体或配置未通过苹果的上传校验 | 点开状态查看具体报错或查看邮箱，把原文交给 AI 修复重传 [来源：Apple：App build statuses](https://developer.apple.com/help/app-store-connect/reference/app-uploads/app-build-statuses/) |
| 状态已是 `Complete`，但在提审页面却选不到这个构建 | 包本身已传好，多半是版本匹配、旧构建占位或权限原因 | 核对 Bundle ID、版本号、已选旧构建以及账号角色，不必重传 [来源：Apple：Choose a build to submit](https://developer.apple.com/help/app-store-connect/manage-builds/choose-a-build-to-submit/) |

如果状态已经变成黄色的 `Missing Compliance`（缺少出口合规证明），说明处理早结束了，只是还没答加密问卷，直接改看 [TestFlight缺少出口合规信息怎么处理：盘点加密用途并更新构建声明](/articles/ios-export-compliance-missing/)。

## App Store 上传处理失败在哪里看原因？2 个必须核对的入口

### 1. 在 App Store Connect 的 Build Uploads 看状态与警告

不要只在「准备提交（Prepare for Submission）」页面的「构建版本」栏干等，那里在包处理完成前不会显示细节。按 Apple 官方路径去看真实进度：

1. 登录 App Store Connect，进入 **Apps**，点开你的 App。
2. 切换到顶部的 **TestFlight** 标签页，在左侧边栏选中你的平台（例如 **iOS**）。
3. 找到并展开 **Build Uploads** 区域，查看 **Status（状态）** 列下的状态（也可以用表右上角的 `All Statuses` 下拉筛选）。[来源：Apple：View builds and metadata](https://developer.apple.com/help/app-store-connect/manage-builds/view-builds-and-metadata/)

点击具体的状态文字就能看到详细信息：
- **`Processing`**：仍在处理中，处理结束时状态会更新并同步发邮件。
- **`Failed`**：处理结束但遇到问题，点击该构建可查看具体的错误（errors）、警告（warnings）和其他提示；所有错误都必须修完才能重新上传。Apple 文档特别注明：**上传失败（`Failed`）的构建，下次重传时可以继续使用同一个构建号**。[来源：Apple：View builds and metadata](https://developer.apple.com/help/app-store-connect/manage-builds/view-builds-and-metadata/)
- **`Complete`**：已处理成功，可以开始测试或选入提审。如果状态旁边还带有一个警告图标，记得点开看完所有警告信息，再决定是否直接提审或下次一并改掉。[来源：Apple：View builds and metadata](https://developer.apple.com/help/app-store-connect/manage-builds/view-builds-and-metadata/)

### 2. 查苹果发给你的通知邮件（包含垃圾邮件箱）

Apple 官方说明，除了网页后台状态更新，构建在 `Processing`、`Failed` 或 `Complete` 时都会向账号关联邮箱发送通知邮件。[来源：Apple：View builds and metadata](https://developer.apple.com/help/app-store-connect/manage-builds/view-builds-and-metadata/) 常见的一类邮件报错来自包内隐私清单问题——例如包含名单内的常见第三方 SDK 却未附带隐私清单，或隐私清单文件无效（如 `TN3181` 示例中的 `ITMS-91056` 无效隐私清单路径提示），完整细节就在这封邮件里。[来源：Apple：Third-party SDK requirements](https://developer.apple.com/support/third-party-SDK-requirements/) [来源：Apple：TN3181: Debugging an invalid privacy manifest](https://developer.apple.com/documentation/technotes/tn3181-debugging-invalid-privacy-manifest)

如果邮箱里确实收到了缺少或无效隐私清单相关的提示，先照着 [ITMS-91061缺少隐私清单怎么办：定位并更新第三方 SDK](/articles/ios-privacy-manifest-missing/) 处理第三方依赖，不要只看后台表面状态。

## Xcode 上传成功为什么还不能选择版本提审？先查这 4 处匹配条件

如果你在 `Build Uploads` 看到构建已经是 `Complete`，但回到 App Store 版本页依然找不到可选的包，按顺序排查这 4 项官方文档明确列出的规则：

1. **Bundle ID 与版本号是否对应**：每次上传构建时，App Store Connect 都是靠安装包内的 **Bundle ID** 和**版本号（Version）**，把包关联到后台对应的 App 和版本记录；而**构建字符串（Build）**用于在系统里唯一区分每一次构建。AI 改配置时不小心改歪了一个字母或版本号，包就会归到别处或对不上号。[来源：Apple：Upload builds](https://developer.apple.com/help/app-store-connect/manage-builds/upload-builds/)
2. **版本页是否已经选了另一个构建**：在版本页的 **Build** 区域，只有在「已经上传了构建、但当前尚未选中任何一个」时，旁边才会出现 **+** 添加按钮。如果之前已经选过一个包，必须先把鼠标移到旧构建上、点右侧出现的 **–** 删除按钮移出该版本，**+** 号才会重新出现（从版本移出不会删除账号里的构建）。[来源：Apple：Choose a build to submit](https://developer.apple.com/help/app-store-connect/manage-builds/choose-a-build-to-submit/)
3. **之前是否已有版本上架过**：如果你的 App 已经有一个更早的版本处于 `Ready for Distribution`（可供销售），那么在选构建的弹窗里，只会显示在那次上架之后新上传的构建；已经发布过的版本用过的包可能不再出现在列表里。[来源：Apple：Choose a build to submit](https://developer.apple.com/help/app-store-connect/manage-builds/choose-a-build-to-submit/) [来源：Apple：View builds and metadata](https://developer.apple.com/help/app-store-connect/manage-builds/view-builds-and-metadata/)
4. **你的账号角色权限够不够**：`Developer` 角色可以上传和查看构建，但要把构建选进提审版本，需要 **Account Holder、Admin 或 App Manager** 角色。[来源：Apple：Choose a build to submit](https://developer.apple.com/help/app-store-connect/manage-builds/choose-a-build-to-submit/) [来源：Apple：Role permissions](https://developer.apple.com/help/app-store-connect/reference/account-management/role-permissions)

另外顺手核对两项硬门槛：
- **Xcode 构建与上传版本**：按 Apple 当前上传说明，iOS App（及扩展）需用 **Xcode 26 或更高版本**构建、**Xcode 14 或更高版本**上传（Transporter 与命令行工具 `altool` 支持全平台目标上传）。[来源：Apple：Upload builds](https://developer.apple.com/help/app-store-connect/manage-builds/upload-builds/)
- **安装包体积上限**：对于 iOS 和 iPadOS App，未压缩总体积上限为 **4 GB**；单个 Mach-O 可执行文件（例如 `app_name.app/app_name`）上限取决于最低部署目标（Minimum deployment target）——**iOS 9.0 及以上**为 **500 MB**（按二进制内所有 `__TEXT` 段总和计），**iOS 7.X 至 8.X** 为每个架构切片的 `__TEXT` 段 **60 MB**，**早于 iOS 7.0** 为所有 `__TEXT` 段总和 **80 MB**；AI 塞入过多本地素材或模型文件时容易超限。[来源：Apple：Maximum build file sizes](https://developer.apple.com/help/app-store-connect/reference/app-uploads/maximum-build-file-sizes)

## 交给 AI 排查报错，或准备超 24 小时官方支持材料

确认不是后台选包误操作后，新建一个项目对话，把项目位置、你记录的 Bundle ID / 版本号 / 构建号、上传方式，以及后台 `Failed` 详情或邮件原文一起发给 Claude 或 Codex。整理报错前也可以参考 [看不懂报错怎么问 AI：照着整理错误原文和操作过程](/articles/ai-error-messages/)，把上下文一次交齐，避免 AI 靠猜乱改工程。

### 如果卡在 Processing 超过 24 小时怎么办？

Apple 在 `Build upload statuses` 与 `View builds and metadata` 两份官方指南里都给出了同一条判断线：**如果构建上传后停留在 `Processing` 状态超过 24 小时，就可能存在异常。** [来源：Apple：Build upload statuses](https://developer.apple.com/help/app-store-connect/reference/app-uploads/build-upload-statuses/)

这时先别自己盲目连续上传十几个重复包，按官方指引做两件事：

1. 到 [Apple Support](https://developer.apple.com/support/) 查看官方系统状态入口（System Status）或支持通道，确认是不是服务端正在维护或大面积延迟。
2. 如果不是全站维护，直接通过 [Apple Feedback Assistant](https://developer.apple.com/bug-reporting/)（官方文档提示的路径分类为 `Developer Tools & Resources > TestFlight`）或 [Apple Support](https://developer.apple.com/support/) 里的联系入口提交问题报告。[来源：Apple：View builds and metadata](https://developer.apple.com/help/app-store-connect/manage-builds/view-builds-and-metadata/)

提交支持请求前，**务必把以下 4 项真实材料准备齐**（可以让 AI 帮你把日志和英语描述整理通顺，但所有时间、编号必须来自你的真实记录）：
- App 的版本号（Version）与构建号（Build）。
- 准确的上传日期与时间（含时区）。
- Xcode 或 Transporter 保留的上传日志、错误或警告截图。
- 复现与卡住时的操作步骤、实际结果与预期结果。[来源：Apple：View builds and metadata](https://developer.apple.com/help/app-store-connect/manage-builds/view-builds-and-metadata/) [来源：Apple：Send us your feedback and report bugs](https://developer.apple.com/bug-reporting/)

## 只有你能做的事与验收标准

无论 AI 怎么帮你排查配置或起草英文工单，**查看邮箱通知、登录 App Store Connect 检查 `Build Uploads` 状态、重新签名上传安装包、在版本页点 `+` 选包并点 `Save`，以及向苹果提交 Feedback Assistant 工单**，都必须由你本人账号完成。

重新上传或处理完成后，按以下顺序亲自验收：
1. `Build Uploads` 中的状态已变为 **`Complete`**（若有黄色警告图标已点开看完）。
2. 在 App Store 版本页的 Build 栏成功选入该构建，点页面右上角 **Save** 后刷新页面，确认该构建仍挂在当前版本下。
3. 若你原本是要先发给朋友内测，状态就绪后可照着 [TestFlight 怎么用：把 AI 做好的 iOS App 发给朋友测试](/articles/testflight-beta/) 完成测试组配置与分发。
4. 后续提交正式审核若收到苹果人工审核团队的修改反馈，再按 [苹果审核被拒怎么办：让 AI 看懂拒审理由，改完再决定怎么提交](/articles/app-store-rejected/) 逐项对照处理。
