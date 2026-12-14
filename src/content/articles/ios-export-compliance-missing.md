---
title: TestFlight缺少出口合规信息怎么处理：盘点加密用途并更新构建声明
description: TestFlight 上传后提示缺少出口合规信息（Missing Compliance），因构建未声明加密用途。让 AI 先盘点功能与组件是否只用系统内置 HTTPS 加密，你再到后台补填或更新声明即可。
intent: 非程序员用 AI 做的 iOS App 上传后显示缺少出口合规信息，不知道是否用了加密，想让 AI 盘点实际功能和组件，对照 Apple 问卷由本人如实填写并确认构建可供测试
keyword: TestFlight缺少出口合规信息怎么处理
covers:
  - TestFlight显示Missing Compliance怎么办
  - AI做的App用了HTTPS加密问题怎么填
  - App Store Connect加密出口合规在哪里补
  - iOS每次上传都问加密用途怎么核对项目声明
stage: review
kind: question
platforms: [app]
topics: [debug]
date: 2026-12-14
reviewed: 2026-12-14
answer: Missing Compliance 不是代码报错，而是这次上传的构建还没声明加密用途。AI 做的 App 只要联网走 HTTPS 就用到了系统加密，但不能一律盲目选“否”。先让 Claude / Codex 盘点功能和第三方组件是否只依赖系统内置加密，再由你在 App Store Connect 构建旁点“管理”或进详情页如实答题；确认结果后更新 Info.plist，避免每次上传重问。
steps:
  - who: me
    text: 记下后台显示 Missing Compliance 的版本号、构建号和准备分发的地区
  - who: ai
    text: 只读检查 App 代码、网络请求和第三方组件，列出实际用到的加密能力
  - who: me
    text: 登录 App Store Connect，在构建旁点“管理”或进构建详情页对照盘点结果如实完成合规问卷
  - who: ai
    text: 按确认结果更新最终构建对应的 Info.plist 加密声明并重新打包验证
  - who: check
    text: 确认构建状态离开 Missing Compliance，新上传的构建不再重复弹出出口合规问题
handoff:
  prepare:
    - 现有项目文件夹路径，以及 App 用了哪种方式开发（如原生 Xcode、Flutter、React Native 等）
    - 这版 App 的真实功能清单，例如是否只联网调接口、有没有登录、本地加密存储或音视频通话
    - App Store Connect 里提示 Missing Compliance 的版本号与构建号，以及计划上架哪些国家或地区（如是否包含法国）
    - 不向 AI 提供苹果账号密码、签名私钥或接口密钥
  prompts:
    - title: 先只读盘点 App 和第三方组件用到了哪些加密
      text: |-
        我不会编程，用 AI 做的 iOS App 上传到 TestFlight 后提示 Missing Compliance（缺少出口合规证明）。
        项目位置：[现有项目文件夹]。
        开发方式：[例如原生 Xcode / Flutter / React Native]。
        本次版本和构建号：[版本号与构建号]；计划分发地区：[例如仅中国区 / 全球含法国等]。
        请先只读排查，不要直接修改 Info.plist 或其他代码，也不要读取密钥或尝试上传。
        1. 盘点项目代码和所有直接、间接第三方依赖（包括网络请求、登录、本地数据库、统计、音视频或自建加密工具），列出哪些功能用到了加密。
        2. 区分清楚：哪些只是调用苹果系统自带的加密能力（例如通过 URLSession 走标准 HTTPS），哪些引入了独立于系统之外的第三方加密库或自定义加密算法。
        3. 检查当前构建目标最终使用的 Info.plist 里，是否已经设置了 ITSAppUsesNonExemptEncryption 和 ITSEncryptionExportComplianceCode，并写出具体配置文件路径与当前值。
        4. 不要直接替我决定填“是”还是“否”，把需要我对照 App Store Connect 问卷拍板的问题列出来。
    - title: 确认方案后更新 Info.plist 并核验最终构建包
      text: |-
        我已对照 App Store Connect 问卷核对清楚，确认本项目加密情况为：[说明仅使用系统内置 HTTPS 等豁免加密，或已取得 Apple 提供的合规代码]。
        请按最小改动更新项目配置，只处理当前准备提交的 iOS 构建目标：
        1. 更新对应构建目标实际生效的 Info.plist（设置 ITSAppUsesNonExemptEncryption，如有合规代码再填 ITSEncryptionExportComplianceCode）。
        2. 清理缓存并生成新的构建包后，直接检查最终打包产物（.app 或归档目录）内的 Info.plist，输出这两个字段的实际键值与所在路径，不要只看源码里的工程配置。
        3. 告诉我哪些检查已在本地完成，哪些需要我本人上传到 App Store Connect 后确认状态变化。
humanOnly:
  - text: 核对 AI 列出的功能清单与实际产品一致，确认是否包含第三方独立加密或自定义算法
  - text: 登录 App Store Connect，在 TestFlight 或 App 信息页面如实回答出口合规问卷或上传证明文档
  - text: 承担合规声明准确性责任，并确认构建状态已变为可测试或可提交审核
verify:
  - 在 App Store Connect 的 TestFlight 页面，当前构建的状态已离开 Missing Compliance（例如变为 Ready to Submit 或 Ready to Test）
  - 核对 AI 盘点清单，确认已把项目中引入的第三方库和 SDK 一并纳入检查，没有只看自己写的几行代码
  - 若更新了 Info.plist，确认检查的是最终打包产物里的键值，而不是只改了源码里未生效的副本
  - 上传新构建后，不再出现 Missing Compliance 拦截，也不再需要每次手动在后台补填同一组问题
troubleshoot:
  - symptom: 在 App Store Connect 找不到构建旁的“管理”或补填入口
    cause: 可能是当前账号权限不足，或者没有点进具体平台下的构建版本行
    say: 请帮我核对 Apple 官方文档对账号职能的要求；当前我在后台看到的角色是 [角色名称]，页面位置在 [截图或描述]，我该由谁操作或点哪一项？
  - symptom: AI 说已经在 Info.plist 里加了声明，重新上传还是提示 Missing Compliance
    cause: 跨平台工程或不同构建目标可能有多个 Info.plist，改动没有进入最终上传的安装包，或者上传的仍是旧构建
    say: 请核对这次上传的构建号，直接读取最终打包产物（.app 或归档包）里的 Info.plist 实际键值，查明是不是改错了文件或被构建脚本覆盖。
  - symptom: AI 盘点出某个第三方库自带加密算法，不确定能不能直接写不需要文档
    cause: 除系统内置加密外，独立引入的行业标准加密库或自定义加密算法可能涉及额外文档要求（例如在法国分发时的声明或 BIS 分类）
    say: 请列出这个第三方库的具体名字、在项目里承担什么功能、能否改用系统自带接口，先不要自行将 ITSAppUsesNonExemptEncryption 设为 NO。
  - symptom: 合规状态已经解除，但测试者还是装不到，或者随后又遇到别的审核卡点
    cause: 解除出口合规只是允许构建继续进入测试或提审流程，仍需完成 TestFlight 分发设置或应对其他审核项
    say: 当前构建状态已显示为 [最新状态]，但测试者仍无法安装或收到新提示 [原文]，请按对应环节排查下一步。
    link: testflight-beta
boundaries:
  - 不为省事未经盘点就让 AI 一律把 ITSAppUsesNonExemptEncryption 设为 NO
  - 不用其他不相关的应用说明或合规资料替代出口合规声明，需要提交文档时按后台指引上传对应加密文稿
  - 不把苹果账号密码、签名证书、私钥或接口密钥发进对话
  - 不替开发者在法律层面断定复杂加密是否豁免，拿不准的第三方加密先核对官方说明并联系 Apple 支持
sources:
  - title: Apple：Overview of export compliance
    url: https://developer.apple.com/help/app-store-connect/manage-app-information/overview-of-export-compliance
  - title: Apple：Provide export compliance information for beta builds
    url: https://developer.apple.com/help/app-store-connect/test-a-beta-version/provide-export-compliance-information-for-beta-builds/
  - title: Apple：Determine and upload app encryption documentation
    url: https://developer.apple.com/help/app-store-connect/manage-app-information/determine-and-upload-app-encryption-documentation/
  - title: Apple：Export compliance documentation for encryption
    url: https://developer.apple.com/help/app-store-connect/reference/app-information/export-compliance-documentation-for-encryption
  - title: Apple：App build statuses
    url: https://developer.apple.com/help/app-store-connect/reference/app-uploads/app-build-statuses/
  - title: Apple：Complying with Encryption Export Regulations
    url: https://developer.apple.com/documentation/security/complying-with-encryption-export-regulations
  - title: Apple：ITSAppUsesNonExemptEncryption
    url: https://developer.apple.com/documentation/bundleresources/information-property-list/itsappusesnonexemptencryption
  - title: Apple：ITSEncryptionExportComplianceCode
    url: https://developer.apple.com/documentation/bundleresources/information-property-list/itsencryptionexportcompliancecode
faq:
  - q: 我不是美国公司，做的 App 也只给国内或少量朋友测试，为什么也要填出口合规？
    a: Apple 说明，把构建上传到 TestFlight 或 App Store 时，安装包会上传到位于美国的服务器；只要在美加以外地区分发，无论你的主体或个人所在地在哪里，只要应用使用、访问、包含或集成了加密，就受美国出口合规要求约束。
  - q: 只用了 HTTPS 请求数据，到底算不算“使用了加密”？
    a: 算用到加密，但只要仅限于通过 URLSession 等调用苹果操作系统内置的加密能力，Apple 参考文档说明通常无需在 App Store Connect 上传加密证明文档。具体回答后台问题前，仍要让 AI 确认没有夹带其他第三方加密库。
  - q: 如果确认需要提交加密证明文档，Apple 审核大概要多久？
    a: Apple 文档说明出口合规审核按个案评估；在提供完整信息的前提下，预计大约两个工作日完成审核并放行。提交文档前需先填好 App 描述并设置好 App Store 销售范围。
  - q: 已经在后台点过“管理”清除了这个包的 Missing Compliance，为什么下一次传新包还要再问一次？
    a: 在网页后台补填只解决已上传的那次或当前提示，如果项目的 Info.plist 里没有配置 ITSAppUsesNonExemptEncryption，Apple 文档说明 App Store Connect 会在每次上传新版本时继续引导你走一遍合规问卷。
stuckNext: 出口合规状态解除后，就可以继续建立外部测试组邀请朋友试装，或准备正式提交 App Store 审核
next: testflight-beta
aiRun: true
sample: false
---

> 本文适用于用 AI 做好 iOS App 并上传到 App Store Connect，却在 TestFlight 里看到 `Missing Compliance`（中文界面显示「缺少出口合规证明」）的情况。规则和界面按钮以 Apple 当前官方文档及后台实际弹窗为准；**是否符合豁免条件及申报准确性需由你本人核对并承担责任**，本文不构成法律意见。

## <span class="role-tag me">🧑 你来做</span> 先判断：Missing Compliance 是不是代码出错，和隐私清单是一回事吗？

先看结论：**不是代码坏了，也不是你理解的那种程序报错，更和隐私清单不是一回事。**

不少非程序员第一次把包传上去，看到构建状态变成黄色提示 `Missing Compliance`（缺少出口合规证明），就以为要改代码或重打包。实际上，按照 Apple 官方构建状态说明，这是提示该构建缺少出口合规文档、需要你补充声明的正常卡点，解决的是应用加密出口与进口合规的申报问题。[来源：Apple：App build statuses](https://developer.apple.com/help/app-store-connect/reference/app-uploads/app-build-statuses/) [来源：Apple：Overview of export compliance](https://developer.apple.com/help/app-store-connect/manage-app-information/overview-of-export-compliance)

如果你实际遇到的不是构建列表里的 `Missing Compliance`，而是第三方 SDK 隐私清单相关问题，请改看 [ITMS-91061缺少隐私清单怎么办：定位并更新第三方 SDK](/articles/ios-privacy-manifest-missing/)；如果本身还在摸索怎么建测试组和发安装链接，先看 [TestFlight 怎么用：把 AI 做好的 iOS App 发给朋友测试](/articles/testflight-beta/)。

另外，为什么中国个人开发者也要管这件事？Apple 官方文档明确写明：无论是传 TestFlight 还是正式上架，构建包都会上传到美国服务器，只要你的 App 在美国和加拿大以外的地区分发，**无论开发者主体所在国家或地区在哪**，只要用到加密，就适用美国出口合规以及目标分发国家或地区的进口合规要求。[来源：Apple：Complying with Encryption Export Regulations](https://developer.apple.com/documentation/security/complying-with-encryption-export-regulations)

## TestFlight 显示 Missing Compliance 怎么办？先分清三种加密情况

按照 Apple 的官方构建状态说明，**Missing Compliance** 带有黄色状态指示（表示当前仍有流程由你或 Apple 处理中），说明该构建缺少出口合规文档、需要你采取操作，且内部测试与外部测试均尚未就绪。[来源：Apple：App build statuses](https://developer.apple.com/help/app-store-connect/reference/app-uploads/app-build-statuses/)

遇到这个状态，不要直接去网上搜一句「无脑选否」就点提交。Apple 在官方说明里特别提醒：**你有责任核对美国《出口管理条例》（EAR），误解法规或错误声明豁免产生的全部责任由你本人承担。**[来源：Apple：Overview of export compliance](https://developer.apple.com/help/app-store-connect/manage-app-information/overview-of-export-compliance)

Apple 把常见的加密情况分为三档，对应的后台要求完全不同：

| App 使用的加密情况 | 常见例子（对应官方说明） | App Store Connect 要求 |
| --- | --- | --- |
| 仅使用苹果操作系统内置加密 | 例如只通过 `URLSession` 等系统内置能力建立 HTTPS 连接 | 无需在 App Store Connect 上传证明文档 [来源：Apple：Export compliance documentation for encryption](https://developer.apple.com/help/app-store-connect/reference/app-information/export-compliance-documentation-for-encryption) [来源：Apple：Complying with Encryption Export Regulations](https://developer.apple.com/documentation/security/complying-with-encryption-export-regulations) |
| 使用非苹果操作系统提供的行业标准算法 | 例如第三方组件或项目代码引入了系统内置之外的行业标准加密算法 | 若在法国 App Store 分发，需上传法国加密声明 [来源：Apple：Export compliance documentation for encryption](https://developer.apple.com/help/app-store-connect/reference/app-information/export-compliance-documentation-for-encryption) |
| 使用未被国际标准机构采纳的专有或自定义加密算法 | 例如未获 IEEE、IETF、ITU 等国际标准机构采纳且未公开发布的专有加密算法或协议 | 需上传美国 BIS 的 CCATS 文件；若在法国 App Store 分发还需上传法国加密声明 [来源：Apple：Export compliance documentation for encryption](https://developer.apple.com/help/app-store-connect/reference/app-information/export-compliance-documentation-for-encryption) |

> [!NOTE]
> Apple 同时提醒，法国对涉及「安全存储」「安全通信」和「安全杀毒」的加密应用另有进口管制（银行与医疗应用有对应豁免），仅在法国 App Store 分发时才需要提交法国加密声明。[来源：Apple：Overview of export compliance](https://developer.apple.com/help/app-store-connect/manage-app-information/overview-of-export-compliance)

## AI 做的 App 用了 HTTPS，加密问题怎么填？先让 AI 盘点再回答

很多非程序员卡在这里：「我没写过加密代码，但我的 App 会联网查 AI 接口、连数据库，后台问我是不是用了加密，到底怎么选？」

先把关键判断记住：**只要用了 HTTPS 联网，技术上确实属于用到了加密**，但它通常属于「使用操作系统内置加密」那一档。Apple 官方文档明确举例：当 App 通过 `URLSession` 等系统内置能力建立 HTTPS 连接时，通常属于免除上传出口合规证明文档的情况。[来源：Apple：Complying with Encryption Export Regulations](https://developer.apple.com/documentation/security/complying-with-encryption-export-regulations)

但之所以不能靠猜直接填，是因为 AI 帮你写的 App 往往还装了第三方库或跨平台插件（比如网络请求库、本地加密存储、统计、登录或音视频组件）。Apple 规定：**判断时必须把 App 链接的所有第三方库一并算进去**。[来源：Apple：ITSAppUsesNonExemptEncryption](https://developer.apple.com/documentation/bundleresources/information-property-list/itsappusesnonexemptencryption)

正确做法是新建一个项目对话，把上面第一段「只读盘点」提示词发给 Claude / Codex，让它把项目里所有真实联网方式、本地存储和第三方依赖翻出来给你一份清单：

1. 如果清单显示项目只走了系统自带的网络连接和标准系统能力，没有引入独立加密库或自定义算法，你就能对照问卷如实说明情况，无需上传额外文档。
2. 如果清单里出现第三方独立加密库，先让 AI 查明它到底有没有在实际打包的 iOS 端启用、能不能改用系统自带能力；实在需要非豁免加密时，就按流程准备并上传合规文档，不硬填豁免。

此外，即使 App 仅使用豁免形式的加密，Apple 文档也提示开发者可能需要另行评估是否需向美国政府提交年度自分类报告（Year-end Self-Classification Report）；若使用非豁免加密并已向 Apple 提交文档，则无需提交该年度报告。[来源：Apple：Complying with Encryption Export Regulations](https://developer.apple.com/documentation/security/complying-with-encryption-export-regulations)

## App Store Connect 加密出口合规在哪里补？

盘点清楚项目情况后，如果当前已经有构建卡在 `Missing Compliance`，直接由你本人登录 App Store Connect 补填即可，不用因为这一次卡住就重头打包。

**先确认操作权限**：你的账号角色必须是 **Account Holder（账户持有人）**、**Admin（管理）** 或 **App Manager（App 管理）**，才有权填写或上传出口合规信息。[来源：Apple：Provide export compliance information for beta builds](https://developer.apple.com/help/app-store-connect/test-a-beta-version/provide-export-compliance-information-for-beta-builds/)

按 Apple 官方帮助页面的路径操作：

1. 打开 App Store Connect，进入 **Apps**（App），选中你的产品。
2. 点开顶部 **TestFlight** 标签页。
3. 在左侧栏 **Builds**（构建版本）下方选择对应平台（例如 iOS）。
4. 在右侧表格的 **Build**（构建版本）列找到缺少合规信息的构建，有两种进入方式（二选一）：
   - **从构建详情页进入**：点击该构建的 App 图标或构建号进入详情，再点击 **Provide Export Compliance Information**（提供出口合规证明信息），按你刚才盘点的真实情况回答必答问题。
   - **从构建列表快捷进入**：直接在列表该构建旁点击 **Manage**（管理）回答必答问题；如果你已有之前获批的文档，也可以点击 **Choose File** 上传。[来源：Apple：Provide export compliance information for beta builds](https://developer.apple.com/help/app-store-connect/test-a-beta-version/provide-export-compliance-information-for-beta-builds/)

接下来的结果分两种：

- **无需上传文档**：回答完毕后点击 **Save**（保存）即可。[来源：Apple：Provide export compliance information for beta builds](https://developer.apple.com/help/app-store-connect/test-a-beta-version/provide-export-compliance-information-for-beta-builds/)
- **需要上传文档**：点击界面引导的 **Go to App Encryption Page**（前往 App 加密页面），或直接从左侧栏 **App Information**（App 信息）→ **App Encryption Documentation**（App 加密文稿）旁的 `+` 号上传文件。注意在上传文稿前，需要先填好 App 描述（App Description）和 App Store 销售范围（Availability），否则 Apple 无法审核。信息完整时，Apple 预计约 **2 个工作日**完成审核，通过后会在后台提供一个合规代码。[来源：Apple：Determine and upload app encryption documentation](https://developer.apple.com/help/app-store-connect/manage-app-information/determine-and-upload-app-encryption-documentation/)

## iOS 每次上传都问加密用途，怎么核对项目声明？

在后台点完一次「管理」，只能放行当前那一次上传的构建。如果你发现每改一版重新上传到 TestFlight，都要重新回答一遍加密问题，说明项目安装包里的 `Info.plist` 还缺一条预先声明。[来源：Apple：ITSAppUsesNonExemptEncryption](https://developer.apple.com/documentation/bundleresources/information-property-list/itsappusesnonexemptencryption)

`Info.plist` 是每个 iOS App 安装包里用来登记基础身份和权限信息的清单文件。Apple 官方提供了两个专用键用来精简后续提交流程：

| `Info.plist` 键名 | 适用情况 | 怎么填 |
| --- | --- | --- |
| `ITSAppUsesNonExemptEncryption` | 不使用加密，或仅使用豁免出口合规文档的加密（包括所有第三方库） | 布尔值设为 `NO` [来源：Apple：ITSAppUsesNonExemptEncryption](https://developer.apple.com/documentation/bundleresources/information-property-list/itsappusesnonexemptencryption) |
| `ITSAppUsesNonExemptEncryption` + `ITSEncryptionExportComplianceCode` | 使用了非豁免加密，且已在后台上传文档并拿到 Apple 审核通过下发的代码 | 前者设为 `YES`，后者填入 Apple 提供的字符串代码 [来源：Apple：ITSEncryptionExportComplianceCode](https://developer.apple.com/documentation/bundleresources/information-property-list/itsencryptionexportcompliancecode) |

把上面第二段交接提示词发给 AI，让它把对应的配置写进**实际生效的构建目标**里。最容易踩的坑是：用 Flutter、React Native 或多目标工程时，项目文件夹里可能存在好几个 `Info.plist`，AI 改了其中一个没参与打包的副本，结果重新上传还是弹窗。因此务必让 AI 在重新打包后，直接读取**最终生成安装包（`.app` 或归档包）里面的 `Info.plist`**，确认这两个键的值确实打进去了。

## 补完之后，怎么确认构建已经可以测试或提审？

不要只听 AI 说「配置文件改好了」，也不要只看后台刚点完保存的那一秒，对照构建状态确认结果：

- 如果无需提交加密文档，保存后构建状态会离开 `Missing Compliance`，变成 **Ready to Submit**（黄色状态指示，表示可以分发给内部测试者，或提交到 TestFlight 外部测试审核 / App Store 正式审核）。[来源：Apple：App build statuses](https://developer.apple.com/help/app-store-connect/reference/app-uploads/app-build-statuses/)
- 如果你提交了加密文档，状态会显示为 **Waiting for Export Compliance Review** 或 **In Compliance Review**，此时无需你再操作，等待约 2 个工作日审核结果即可。[来源：Apple：App build statuses](https://developer.apple.com/help/app-store-connect/reference/app-uploads/app-build-statuses/)

当构建变成 **Ready to Submit** 或 **Ready to Test** 后，就可以回到 [TestFlight 怎么用：把 AI 做好的 iOS App 发给朋友测试](/articles/testflight-beta/)，把构建加进内部或外部测试组并发送邀请。如果在接下来的测试审核或 App Store 正式审核中被拒，再按拒审消息原文查看 [苹果审核被拒怎么办：让 AI 看懂拒审理由，改完再决定怎么提交](/articles/app-store-rejected/)。
