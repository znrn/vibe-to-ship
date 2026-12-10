---
title: ITMS-91061缺少隐私清单怎么办：定位并更新第三方 SDK
description: 打包 iOS App 遇到 ITMS-91061 缺少隐私清单提示时，需排查包内第三方组件是否带有有效的 PrivacyInfo.xcprivacy。把报错原文交给 AI 定位并更新组件，核验安装包后再重新上传。
intent: 非程序员用 AI 打包 iOS App 后收到缺少隐私清单的邮件，想让 AI 按报错定位第三方组件、采用带有效清单的版本并核验最终安装包，再由本人重新上传
keyword: ITMS-91061缺少隐私清单怎么办
covers:
  - iOS上传提示Missing privacy manifest
  - 已经写隐私政策为什么苹果还说缺隐私清单
  - AI做的App第三方SDK没有PrivacyInfo.xcprivacy怎么办
  - 更新SDK后怎么确认App安装包包含隐私清单
stage: review
kind: question
platforms: [app]
topics: [debug]
date: 2026-12-10
reviewed: 2026-12-10
answer: 缺少隐私清单提示卡住的不是后台隐私政策网址，而是打包进 App 的第三方 SDK 缺少有效的 PrivacyInfo.xcprivacy 文件。自 2025 年 2 月 12 日起，提审 App 必须为常见第三方 SDK 包含有效隐私清单；第三方 SDK 须自带清单，不能由主工程代写。把报错原文交给 Claude / Codex 定位并更新组件版本，核对归档包后重新上传。
steps:
  - who: me
    text: 保存苹果邮件完整正文，记下提审版本号、构建号和打包方式
  - who: ai
    text: 对照报错里点名的组件检查项目依赖，定位缺少有效隐私清单的第三方 SDK
  - who: ai
    text: 升级或替换为带有效 PrivacyInfo.xcprivacy 的版本并清理重打包
  - who: check
    text: 在最终归档安装包里核对对应组件已包含有效隐私清单，确认无误
  - who: me
    text: 使用打包工具重新上传新构建版本，并确认不再收到报错提示
handoff:
  prepare:
    - 现有项目文件夹路径，以及 App 使用的开发路线（例如原生、Flutter、React Native 等）
    - 苹果邮件的完整原文，重点保留里面点名的框架或组件信息，不要只截错误编号
    - 这次上传的版本号、构建号，以及打包工具（例如本机 Xcode 或云端打包服务）
    - 以前是否手动往工程里添加过 PrivacyInfo.xcprivacy，或修改过第三方依赖配置
    - 不提供苹果账号密码、签名证书、私钥或任何第三方服务密钥
  prompts:
    - title: 先按报错定位缺少清单的第三方组件
      text: |-
        我不会编程，用 AI 做的 iOS App 在上传后收到缺少隐私清单（ITMS-91061 / Missing privacy manifest）的邮件。
        项目位置：[现有项目文件夹]。
        开发方式和打包工具：[例如 Flutter / 原生 Xcode / React Native，本地还是云端打包]。
        版本和构建号：[本次上传的版本与构建号]。
        苹果邮件原文：[粘贴完整邮件正文]。
        请先只读定位，不要直接改代码，也不要读取密钥或尝试上传。
        1. 对照报错里点名的组件或路径，查出是项目里哪个直接依赖或间接依赖引入了该组件，附具体配置文件和版本号依据。
        2. 核对官方或组件维护方是否已发布带有效 PrivacyInfo.xcprivacy 的版本；如果是外层插件引入的旧版组件，找出需要一起升级的上层插件。
        3. 给出处理方案对比：直接升级、替换组件或移除对应功能，说明各自影响；无法升级的老旧组件不要假装修好。
    - title: 升级组件并核验最终安装包里的隐私清单
      text: |-
        请按刚才确认的方案 [方案内容] 修改项目，只处理这次邮件指出的组件问题。
        完成后请：
        1. 更新依赖并刷新锁文件，清理旧缓存与构建产物后重新生成可上传的构建或归档包（Archive）。
        2. 检查最终生成的 App 安装包（.app 或归档目录）中，报错点名的每个组件包内是否已包含 PrivacyInfo.xcprivacy，给出具体包内路径。
        3. 运行 plutil -lint 检查对应 PrivacyInfo.xcprivacy 的格式是否有效，附上实际命令输出，不要只看源码里的配置文件或依赖版本号。
        4. 列出我需要亲自复测的核心功能，以及区分已完成定位、已更新构建和仍待我重新上传验收的事项。
humanOnly:
  - text: 当某个老旧组件已停止维护时，决定是删掉相关功能、换替代方案还是暂缓上架
  - text: 在真机或测试环境运行受影响的核心功能，确认升级组件后原有功能正常
  - text: 本人登录打包工具与 App Store Connect，上传新构建版本并查看邮件反馈
verify:
  - 核对邮件中点名的每一个组件路径，确认均已有对应处理方案，没有遗漏间接依赖
  - 打开最终归档（Archive）或 App 安装包内容，能在对应框架目录下看到 PrivacyInfo.xcprivacy 文件
  - 确认 AI 提供的 plutil -lint 检查结果为 OK，文件不是空文件或格式错误
  - 在手机上复测登录、统计、媒体选择等用到被更新组件的功能，确认没有闪退或失效
  - 本人上传新构建版本后，确认邮箱没有再次收到同一份缺少隐私清单邮件
troubleshoot:
  - symptom: 在自己主工程里建了 PrivacyInfo.xcprivacy，上传还是报同一个组件错
    cause: Apple 要求第三方 SDK 各自提供自己的隐私清单来声明数据收集和所需原因 API，主工程的清单不能替第三方组件申报
    say: 请核对报错点名的组件目录本身是否带有 PrivacyInfo.xcprivacy，不要再往主工程的清单里代写条目。
    link: app-privacy-policy
  - symptom: AI 说依赖版本号已经改高，重新上传依然报错
    cause: 锁文件、本地依赖缓存或旧构建产物没有更新，或者外层插件锁定了旧版子组件
    say: 请检查锁文件和最终安装包里实际打进去的组件版本与路径，不要只查看配置文件里的写法。
  - symptom: 点名的老组件早已无人维护，升级不到带隐私清单的版本
    cause: 无法从组件提供方获取包含有效隐私清单的更新版本，继续保留可能无法满足 App Store Connect 要求
    say: 请列出这个组件承担的具体功能，以及可替代的活跃方案或删除后的影响，由我决定怎么改。
    link: app-tech-choice
  - symptom: 隐私清单问题解决了，提交后又收到别的审核拒审消息
    cause: 隐私清单只是上架要求之一，App 仍须符合 App Store 审核指南（App Review Guidelines）等其他规定
    say: 这是新的拒审原文和本次提审版本，请按拒审类型逐项排查需要修改的地方。
    link: app-store-rejected
boundaries:
  - 不靠在主工程的 PrivacyInfo.xcprivacy 里代写第三方组件条款来规避检查
  - 不直接手动删改已签名归档包内的文件后就上传，改动会破坏归档签名
  - 不让 AI 未经你确认就删除核心功能、更换技术栈或擅自上传提交
  - 不把苹果账号密码、签名证书、私钥或 API 密钥粘贴到对话中
sources:
  - title: Apple：Third-party SDK requirements
    url: https://developer.apple.com/support/third-party-SDK-requirements/
  - title: Apple：Adding a privacy manifest to your app or third-party SDK
    url: https://developer.apple.com/documentation/bundleresources/adding-a-privacy-manifest-to-your-app-or-third-party-sdk
  - title: Apple：Privacy manifest files
    url: https://developer.apple.com/documentation/bundleresources/privacy-manifest-files
  - title: Apple：Describing data use in privacy manifests
    url: https://developer.apple.com/documentation/bundleresources/describing-data-use-in-privacy-manifests
  - title: Apple：Describing use of required reason API
    url: https://developer.apple.com/documentation/bundleresources/describing-use-of-required-reason-api
  - title: "Apple：TN3181: Debugging an invalid privacy manifest"
    url: https://developer.apple.com/documentation/technotes/tn3181-debugging-invalid-privacy-manifest
  - title: Apple：App privacy details on the App Store
    url: https://developer.apple.com/app-store/app-privacy-details/
faq:
  - q: iOS 上传提示 Missing privacy manifest，为什么能上传成功却还要处理隐私清单？
    a: 上传构建包后，App Store Connect 仍会对包内隐私清单做合规校验。Apple 文档明确说明，包含无效隐私清单或未申报所需原因 API 时会在上传后发邮件提示并拒绝审核；而自 2025 年 2 月 12 日起，提交审核的 App 也必须为常见第三方 SDK 包含有效隐私清单，问题不解决就无法通过审核。
  - q: 已经在 App Store Connect 填了隐私政策链接，为什么还说缺隐私清单？
    a: 隐私政策链接是给用户看的公开网页，而隐私清单是打包进 App 安装包和第三方组件里的 PrivacyInfo.xcprivacy 文件，两者用途不同，不能互相替代。
  - q: 自己做的简单小工具没接多少功能，为什么也会碰到第三方 SDK 报错？
    a: Apple 的第三方 SDK 要求页面明确写明，只要 App 中包含名单里的常见 SDK（任何版本），以及任何重新打包了名单内 SDK 的其他 SDK，都适用隐私清单要求。名单里包含 Flutter、Capacitor、Cordova、Alamofire、FirebaseCore 等常用组件，即使自己写的功能不多，间接带入这些依赖也会受影响。
  - q: 可以让 AI 手动复制一个 PrivacyInfo.xcprivacy 塞进第三方框架目录里吗？
    a: 不建议自己往第三方框架里手塞清单。Apple 文档说明第三方 SDK 需要由其自身提供隐私清单，遇到无效清单时应联系 SDK 开发者获取带有效清单的更新版本；同时名单中的 SDK 作为二进制依赖使用时还有签名要求，而且修改已归档应用内的清单会破坏签名，优先通过官方更新版本解决。
stuckNext: 隐私清单问题解决并重新上传后，如果后续审核遇到功能或资料拒审，再按拒审原文逐项排查
next: app-store-rejected
aiRun: true
sample: false
---

> 本文针对用 AI 开发并打包 iOS App 后，在上传到 App Store Connect 时收到缺少隐私清单（如 `ITMS-91061` / Missing privacy manifest）邮件的情况。规则以 Apple 当前官方文档及你收到的邮件原文为准。

## <span class="role-tag me">🧑 你来做</span> 先判断：已经写了隐私政策，为什么苹果还说缺隐私清单？

很多人在后台明明填好了公开的隐私政策网页，却还是收到这封报错邮件，原因在于这是**两套不同的检查**：

| 项目 | 面向谁、放在哪 | 解决什么问题 | 能不能互相替代 |
| --- | --- | --- | --- |
| 隐私政策链接 | 面向用户看的公开网页，网址填在 App Store Connect 后台 | 说明你的产品谁在运营、收集什么数据、怎么保存和删除 | 不能替代隐私清单 |
| 隐私清单文件（`PrivacyInfo.xcprivacy`） | 打包进安装包里的配置文件，给 Xcode 和苹果后台校验用 | 声明代码和第三方组件收集的数据类型，以及调用受限系统接口的原因 | 不能替代隐私政策 |

Apple 在 [App Store 隐私详情说明](https://developer.apple.com/app-store/app-privacy-details/) 里要求填公开可访问的隐私政策网址（Privacy Policy）；具体怎么盘点产品数据并做好网址和入口，看 [App 隐私政策怎么写：让 AI 查清数据用途，再做上架链接](/articles/app-privacy-policy/)。

而这次邮件报错卡住的，是**安装包内部**的 `PrivacyInfo.xcprivacy` 文件。`PrivacyInfo.xcprivacy` 是 Apple 规定必须使用的标准文件名，用来记录软件或第三方组件的数据收集情况以及受关注接口（Required Reason APIs）的使用原因。[来源：Apple 隐私清单文件说明](https://developer.apple.com/documentation/bundleresources/privacy-manifest-files)

## iOS 上传提示 Missing privacy manifest，错在哪个文件？

先把邮件完整保存下来，不要只盯着 `ITMS-91061` 这串编号。整理报错的方法也可以参考 [看不懂报错怎么问 AI：照着整理错误原文和操作过程](/articles/ai-error-messages/)。

如果上传的 App 包含键值或格式无效的 `PrivacyInfo.xcprivacy`，Apple 官方文档（[TN3181](https://developer.apple.com/documentation/technotes/tn3181-debugging-invalid-privacy-manifest) 与 [添加隐私清单指南](https://developer.apple.com/documentation/bundleresources/adding-a-privacy-manifest-to-your-app-or-third-party-sdk)）说明 App Store Connect 会拒收并在邮件中给出无效文件的名称和包内路径（官方示例为 `PrivacyInfo.xcprivacy`）；而当你收到提示第三方组件缺少清单的报错时，同样先从邮件正文里找到被点名的组件名称或路径。这说明问题通常不是你写的界面代码少了文件，而是**项目里引入的第三方 SDK 需要带上它自己的隐私清单**。

**第三方 SDK** 可以理解为别人写好、你拿来直接用的功能模块，比如登录、推送、统计、图片加载等组件。关于常见第三方 SDK 的要求，Apple 两份官方文档分别作了明确规定：按 [添加隐私清单指南](https://developer.apple.com/documentation/bundleresources/adding-a-privacy-manifest-to-your-app-or-third-party-sdk) 的要求，自 **2025 年 2 月 12 日**起，提交至 App Store Connect 审核的 App 必须为官方指定的一批常见第三方 SDK 包含有效的隐私清单文件；按 [第三方 SDK 要求](https://developer.apple.com/support/third-party-SDK-requirements/) 页面说明，提交包含名单内 SDK 的新 App，或在应用更新中新增名单内 SDK 时，必须包含隐私清单，当名单内 SDK 作为二进制依赖（binary dependencies）使用时还必须带有签名，且名单中 SDK 的任何版本以及重新打包这些 SDK 的其他 SDK 均适用该要求。

这里有一个最容易走偏的误区：**不能只在你自己的主 App 里新建一个 `PrivacyInfo.xcprivacy`，把第三方组件的声明代写进去。** Apple 的官方文档明确规定：

- 第三方 SDK 必须提供它们自己的隐私清单来记录自己收集的数据，你的 App 主清单不需要覆盖它们收集的数据。[来源：Apple 数据使用声明](https://developer.apple.com/documentation/bundleresources/describing-data-use-in-privacy-manifests)
- 第三方 SDK 使用了需要说明原因的接口时，也不能依赖宿主 App 的隐私清单来替它申报，包含相应可执行文件或动态库的组件包必须自带自己的隐私清单。[来源：Apple 所需原因接口说明](https://developer.apple.com/documentation/bundleresources/describing-use-of-required-reason-api)

## AI 做的 App 第三方 SDK 没有 PrivacyInfo.xcprivacy 怎么办？

新建一个项目对话，把项目文件夹和完整邮件原文交给 Claude 或 Codex，不要直接说「帮我修好隐私清单」，而要让它先只读定位出**这个组件到底是谁拉进来的**。不同情况的处理方式不同：

| AI 查出来的组件来源 | 通常的处理方向 | 需要你拍板确认什么 |
| --- | --- | --- |
| 直接引入的常见 SDK 版本太老 | 让 AI 升级到维护方已附带 `PrivacyInfo.xcprivacy` 的新版，并刷新锁文件 | 升级后核心功能是否还能正常用 |
| 跨平台插件间接引入了老组件 | 让 AI 找出外层插件，整体升级该插件或调整插件版本 | 如果外层插件没更新，是否更换别的插件 |
| 早已停止维护的老旧组件或私有组件 | 从项目里移除该功能，或换成仍在维护且带有效清单的替代品 | 决定删功能还是换组件，不强行保留旧包 |
| 以老式静态库（`.a`）形式打包的组件 | Apple 说明静态库不支持直接附带清单资源，需要改用 Xcode 15 及以上支持的静态框架形式打包资源 | 让 AI 评估能否换官方静态框架版，拿不到合规包就考虑替换 |

为什么自己没刻意接大厂统计，还是可能遇到第三方 SDK 的清单问题？因为 Apple 的 [第三方 SDK 名单](https://developer.apple.com/support/third-party-SDK-requirements/) 除了常见业务组件，也包含 `Flutter`、`Capacitor`、`Cordova`、`UnityFramework`、`Alamofire`、`FirebaseCore`、`SDWebImage`、`image_picker_ios`、`url_launcher` 等常用工具和框架组件，而且**任何重新打包了名单内 SDK 的其他 SDK 都在要求范围内**。只要项目使用的上层插件或框架把名单里的依赖带进了安装包，就需要包含有效清单。关于不同 App 技术路线在组件生态和打包维护上的差异，可以对照看 [不会编程做 App 用什么技术：原生、Flutter、React Native 和 uni-app 怎么选](/articles/app-tech-choice/)。

在动手改项目前，先把准备材料和上面两段交接提示词发给 AI：先跑第一段「定位组件」，等它把组件来源和方案对比列清楚、由你确认方案后，再发第二段让它修改并重打包。

## 更新 SDK 后，怎么确认 App 安装包包含隐私清单？

**不要只看配置文件里的版本号改高了，就以为问题解决了。** 很多时候锁文件、本地缓存或者旧的构建缓存没有清干净，打出来的包里其实还是旧组件。

让 AI 清理并重新打包后，务必核对**最终生成的安装包或归档包（Archive）**。Archive 是 Xcode 打包后用来上传到 App Store Connect 的完整归档文件。你可以请 AI 核验，也可以自己在 Mac 的 Xcode 里按 Apple 官方提供的路径看一眼：

1. 在 Xcode 菜单栏打开 `Window > Organizer`，点击 `Archives` 找到刚才新打的归档。
2. 右键（或按住 Control 点击）这条归档，选择 `Show in Finder` 打开所在目录。
3. 在 Finder 里右键归档文件，选择 `Show Package Contents`（显示包内容）一层层点进去查看。[来源：Apple 添加隐私清单指南](https://developer.apple.com/documentation/bundleresources/adding-a-privacy-manifest-to-your-app-or-third-party-sdk)

按 Apple [添加隐私清单指南](https://developer.apple.com/documentation/bundleresources/adding-a-privacy-manifest-to-your-app-or-third-party-sdk) 给出的 iOS 包结构示例，对应位置应当是：

- **iOS App 本体自己的清单**：位于应用包根目录，官方示例路径为 `Sample.app/PrivacyInfo.xcprivacy`。
- **iOS 第三方框架的清单**：位于对应框架包根目录，官方示例路径为 `SampleFramework.framework/PrivacyInfo.xcprivacy`（如果是 macOS 或 Mac Catalyst 框架，则在 `Versions/A/Resources/PrivacyInfo.xcprivacy`）。

看到文件还不够，还要确认它不是空文件或格式写坏的清单。可以让 AI 在终端用 Apple 官方技术说明里给出的命令检查一遍 plist 格式：

```zsh
plutil -lint /你的路径/PrivacyInfo.xcprivacy
```

只有返回 `: OK` 才代表这个文件格式有效；如果报错行号或格式问题，需要回退到合规的组件版本或按官方技术说明修正。[来源：Apple TN3181 调试无效隐私清单](https://developer.apple.com/documentation/technotes/tn3181-debugging-invalid-privacy-manifest)

还要注意：**千万不要自己在 Finder 里把归档包内的 `PrivacyInfo.xcprivacy` 删掉或手改完就直接上传。** Apple 明确提醒，修改或移除已归档应用里的隐私清单会破坏归档的代码签名，必须通过 Xcode 重新签名分发或重新干净打包。[来源：Apple 添加隐私清单指南](https://developer.apple.com/documentation/bundleresources/adding-a-privacy-manifest-to-your-app-or-third-party-sdk)

确认包里确实带上了有效的隐私清单，再在手机上复测被更新组件负责的功能（例如登录、统计上报或相册读取）一切正常，最后由你本人重新上传新构建版本。如果重新提交后遇到其他审核拒审，再按 [苹果审核被拒怎么办：让 AI 看懂拒审理由，改完再决定怎么提交](/articles/app-store-rejected/) 逐项排查即可。
