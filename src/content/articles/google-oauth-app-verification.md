---
title: 自己的网站Google授权提示应用未经验证怎么办：盘点权限与验证材料
description: 网站在 Google 授权时出现未验证警告或新用户受限，先区分只做登录还是读取用户数据。让 AI 盘点项目实际请求的权限并删掉多余项，你准备首页、隐私政策并完成域名所有权验证，按权限等级提交品牌验证或应用验证。
intent: 面向海外用户的 AI 网站接入 Google 用户数据后出现未验证应用警告或新用户授权受限，个人开发者想让 AI 盘点实际权限，由本人准备网站与隐私材料完成适用的 OAuth 验证
keyword: 自己的网站Google授权提示应用未经验证怎么办
covers:
  - Google OAuth应用验证需要准备什么材料
  - 网站Google授权提示Sign-in temporarily disabled
  - Google应用测试正常为什么正式用户授权受限
  - 网站只用Google登录和读取用户数据的验证要求一样吗
stage: review
kind: question
platforms: [web]
topics: [debug]
date: 2026-12-14
reviewed: 2026-12-14
answer: 出现「应用未经验证」或新用户授权受限，是因为网站在正式状态下请求了敏感或受限的 Google 用户数据权限且未通过验证；未验证应用在项目生命周期内有 100 名新用户上限，用满后新用户授权会被停用。先让 Claude / Codex 盘点代码实际请求的权限范围，只用基础登录可免应用验证；确需读取数据，由你准备首页、隐私政策、Search Console 域名验证和演示视频并提交审核。
steps:
  - who: me
    text: 保存授权警告或报错截图，在 Google Cloud Console 查看当前发布状态和已登记权限
  - who: ai
    text: 盘点网站代码与登录组件实际请求的 Google scope，标出多余或可降级的权限
  - who: ai
    text: 按确认结果删掉多余权限，补齐首页功能说明、隐私政策页面和域名验证文件
  - who: me
    text: 完成 Search Console 域名所有权验证、上传品牌资料或录制英语演示视频并提交审核
  - who: check
    text: 用未加白名单的普通 Google 账号从正式域名授权，确认无未验证警告且功能可用
handoff:
  prepare:
    - 现有网站项目文件夹路径，以及面向用户的正式域名
    - 出现未验证提示或 Sign-in with Google temporarily disabled 的截图或报错原文
    - Google Cloud Console 里 OAuth consent screen / Audience / Branding 页面的配置截图（遮住密钥与个人隐私）
    - 网站实际需要从 Google 获取哪些信息（仅登录识别身份，还是读取日历、邮件、云盘等）
    - 是否使用第三方登录服务（如 Supabase Auth、NextAuth 等）或通过 IMAP/SMTP 收发邮件
  prompts:
    - title: 先盘点网站实际请求了哪些 Google 权限
      text: |-
        我不会编程，用 AI 做的海外网站在 Google 授权时提示应用未经验证，或新用户登录受限。
        项目位置：[现有项目文件夹]。
        正式域名：[正式网址]。
        当前现象：[贴出提示原文或脱敏截图]。
        网站真实需要的功能：[例如只需要 Google 登录，或需要读取用户 Google 日历]。
        请先只读检查，不要改动登录逻辑，不要读取或输出 Client Secret 等密钥文件。
        1. 查出项目中所有发起 Google OAuth 登录或调用 Google API 的位置，列出实际请求的 scope 列表和引入它们的组件。
        2. 对照我需要的功能，区分哪些属于基础登录权限（openid、email、profile），哪些是多余或过宽的用户数据权限。
        3. 检查是否使用了 IMAP/SMTP 接入 Gmail；如果有，说明它触发的权限影响和替代思路。
        4. 给出权限精简建议和需要我在 Google 后台核对的清单，等我确认后再修改。
    - title: 精简多余权限并补齐网站首页与隐私政策页面
      text: |-
        请按刚才确认的方案处理：[只保留基础登录权限 / 保留指定必需权限]。
        同时需要为 Google OAuth 验证准备网站材料：
        1. 移除已确认不需要的 scope，核对代码里请求的权限与我在后台登记的权限完全一致。
        2. 检查正式域名首页：确保不只有一个登录按钮，清楚说明产品名称和核心功能，并在显著位置放上隐私政策链接。
        3. 准备公开可访问的隐私政策页面（放在同一正式域名下），如实写入 Google 用户数据的获取、使用、存储、共享方式，以及遵守 Google API Services User Data Policy（含 Limited Use 要求）的声明；不要虚构未实现的功能或合规承诺。
        4. 如果我需要在 Google Search Console 用 HTML 标签或验证文件证明域名归属，请按我提供的代码或文件名帮我放到首页或根目录。
        完成后请列出所有改动文件、本地或线上检查方法，由我亲自部署并在控制台提交。
humanOnly:
  - text: 在 Google Cloud Console 核对项目发布状态、OAuth user cap 用量，并按产品真实需求决定保留哪些权限
  - text: 用同一 Google Cloud 项目的 Owner 或 Editor 账号，在 Google Search Console 完成授权域名所有权验证
  - text: 在 Audience 页面核对用户类型与发布状态，在 Branding 页面配置应用名称、Logo、支持邮箱、开发者联系邮箱以及公开可打开的首页和隐私政策链接
  - text: 若保留敏感或受限权限，按要求录制左下角语言切到 English 的端到端功能演示视频并提交审核；若涉及受限权限，配合后续安全评估
verify:
  - 用非测试名单里的普通 Google 账号，从正式域名发起登录或授权，确认不再弹出未验证应用警告页
  - 核对授权同意页面显示的权限范围与产品当前功能一致，没有多余的数据读取项
  - 在未登录的隐身窗口打开正式首页和隐私政策链接，确认两者在同一域名下正常访问且链接一致
  - 授权回到网站后，实际使用一次对应功能（例如登录保存数据或读取指定信息），确认不是只停留在按钮可点
  - 在 Google Cloud Console 的 Verification Center 核对品牌验证与权限验证状态已通过并生效（OAuth user cap 页面仍会显示上限数字，只要仅请求已获批权限就不会再受该上限限制）
troubleshoot:
  - symptom: 测试账号都能正常授权，换正式用户就报错或提示数量达到上限
    cause: 项目仍处于 Testing 模式（限 100 名测试用户且授权 7 天过期），或处于未验证状态请求敏感/受限权限，耗尽了项目生命周期内 100 名新用户上限
    say: 请检查代码请求的 scope 是否属于敏感或受限权限，并确认哪些功能真的需要这些权限，帮我整理可删减项。
  - symptom: 已经通过一次验证，后来还是弹出未验证警告
    cause: 代码请求了未列入后台已批准列表的新增敏感/受限权限，或变更了已验证的品牌信息、回调地址后未重新完成审核
    say: 请对比项目代码当前发出的 scope 和我在后台已批准的 scope，找出不一致的那一项。
  - symptom: Search Console 验证失败，OAuth 审核提示域名未验证
    cause: 验证域名的账号不是 Google Cloud 项目的 Owner 或 Editor，或验证文件/标签未生效、首页需要登录才能打开
    say: 请帮我检查首页或验证文件在未登录状态下能否直接访问，确认验证标签是否正确放在首页代码里。
    link: domain-dns-setup
  - symptom: 授权时直接报错 redirect_uri_mismatch，根本没到未验证提示这一步
    cause: 请求里的回调地址和 Google 客户端配置不一致，属于接入配置错误而非权限验证问题
    say: 这是回调地址不匹配的报错原文和正式域名，请先帮我对照客户端和项目配置修好登录回调。
    link: google-login-redirect-mismatch
  - symptom: 不确定隐私政策里怎么写 Google 用户数据的用途和 Limited Use 说明
    cause: 隐私政策没有如实写清接口数据的存取范围，或漏掉了在首页放置公开链接
    say: 请先盘点项目实际获取、保存和传输的 Google 数据清单，再按清单帮我起草对应隐私政策段落。
    link: app-privacy-policy
boundaries:
  - 不把 Client Secret、授权令牌、用户隐私数据或完整登录记录发给 AI
  - 不为绕过审核而保留无关的敏感/受限权限，或引导正式用户点击「不安全」继续授权
  - 不把个人模式（Personal mode）误用于公开产品；该模式创建后无法转为 External，且仅限创建者本人账号使用
  - 不使用 Google 用户数据训练或改进通用模型、基础模型或前沿模型（也不得与基础模型一起存储）
  - 不把只验证了测试白名单或预览环境的结果，当作正式域名已通过公开授权验收
sources:
  - title: Google：OAuth App Verification Help Center
    url: https://support.google.com/cloud/answer/13463073?hl=en
  - title: Google：Unverified apps
    url: https://support.google.com/cloud/answer/7454865?hl=en
  - title: Google：Frequently Asked Questions
    url: https://support.google.com/cloud/answer/13463817?hl=en
  - title: Google：When is verification not needed
    url: https://support.google.com/cloud/answer/13464323?hl=en
  - title: Google：Verification requirements
    url: https://support.google.com/cloud/answer/13464321?hl=en
  - title: Google：Submitting your app for verification
    url: https://support.google.com/cloud/answer/13461325?hl=en
  - title: Google：Manage App Audience
    url: https://support.google.com/cloud/answer/15549945?hl=en
  - title: Google：Manage OAuth App Branding
    url: https://support.google.com/cloud/answer/10311615?hl=en
  - title: Google：Verify your site ownership
    url: https://support.google.com/webmasters/answer/9008080?hl=en
faq:
  - q: 网站只用 Google 登录和读取用户数据的验证要求一样吗？
    a: 不一样。只请求基础登录与个人资料（openid、userinfo.email、userinfo.profile 等非敏感权限）时，不强制完成完整的应用验证；若想在正式同意页面展示自定义应用名称和 Logo，只需走更轻量的品牌验证。一旦请求敏感或受限权限来读取用户数据，就必须提交功能用途说明、演示视频等完整验证。
  - q: 为什么会提示 Sign-in with Google temporarily disabled？
    a: 常见原因是应用在未完成验证的情况下请求了敏感或受限权限，累计触发并耗尽了项目生命周期内 100 名新用户的上限。该上限无法重置或直接修改，必须先移除多余的高权限请求，或补齐材料完成对应的 OAuth 验证。
  - q: Google 应用测试期间一切正常，为什么发布后正式用户授权受限？
    a: 在 Testing 状态时只有测试名单里的用户（最多 100 人）可以使用，且除基础登录权限外授权 7 天过期。对外开放后如果没有完成必需的验证，未验证警告页和新用户 100 人上限就会生效；另外如果代码请求的 scope 和后台已批准列表不一致，也会触发拦截。
  - q: Google OAuth 应用验证收费吗？
    a: Google 官方文档未说明品牌验证和敏感权限验证是否收费，仅明确说明「Google 不向开发者收取安全评估费用」。若应用请求了受限权限（例如部分 Gmail、Drive 高权限或通过 IMAP/SMTP 接入）并需要完成 CASA 安全评估，符合免费 Tier 2 评估范围的应用可选择自行扫描；若选择或依等级需要委托独立授权评估机构，评估费用由开发者与评估机构直接商定。
  - q: 通过验证后，以后改了网站名称或新增权限还要重审吗？
    a: 会。修改已验证的应用名称、Logo、应用网址，或在代码里新增回调地址、JavaScript 来源以及新的敏感或受限权限，通常都需要重新提交品牌或权限验证；请先保留旧版审核信息，再让 AI 核对改动影响。
stuckNext: 完成 Google OAuth 验证并确认新用户授权畅通后，可以继续核对产品里的收款与上线前隐私细节
next: app-privacy-policy
aiRun: true
sample: false
---

> 本文针对面向海外用户的网站在接入 Google 登录或 Google 用户数据时，遇到「Google hasn't verified this app（应用未经验证）」警告或新用户授权被停用的情况。规则、时限与配额以 Google Cloud 官方帮助中心当前原文为准。

## <span class="role-tag me">🧑 你来做</span> 先判断：网站只用 Google 登录和读取用户数据的验证要求一样吗？

不一样。Google Cloud Console 会把你添加的 API 权限（`scope`）自动分成三类：**非敏感（non-sensitive）**、**敏感（sensitive）** 和 **受限（restricted）**，不同类别的审核要求完全不同。[Google：OAuth App Verification Help Center](https://support.google.com/cloud/answer/13463073?hl=en)

你可以先按下面这张表对号入座：

| 权限类别 | 典型网站用途 | 正式上线要过哪种验证 | 官方预计耗时 | 额外材料或要求 |
| --- | --- | --- | --- | --- |
| 非敏感权限 | 仅使用基础 Google 登录（`openid`、`userinfo.email`、`userinfo.profile`） | 不强制应用验证；要展示应用名称和 Logo 需品牌验证 | 品牌验证约 2～3 个工作日 | 首页、隐私政策、域名验证等品牌资料 |
| 敏感权限 | 读取或操作后台标注为「敏感」的 Google 用户数据权限 | 品牌验证 + 敏感权限验证 | 约 10 个工作日 | 权限用途说明、英语界面的功能演示视频 |
| 受限权限 | 高权限读取邮件、云盘，或用 IMAP/SMTP 连 Gmail | 品牌验证 + 受限权限验证 | 约 6 周 | 年度复审 + 安全评估（如 CASA，依评估等级自评或由独立授权机构评估） |

注：上述耗时为 Google 官方 FAQ 中的预计参考时间，实际会因开发者回复速度而变化，不作固定承诺。[Google：Frequently Asked Questions](https://support.google.com/cloud/answer/13463817?hl=en)

在决定送审前，还要先排除以下**不需要提交公开验证**的情形：[Google：When is verification not needed](https://support.google.com/cloud/answer/13464323?hl=en)

- **只给自己用**：可以在创建时选用 **Personal mode（个人模式）**，不显示未验证警告也不受 7 天测试过期限制；但该模式一旦选定就不能改为公开外部应用，且其他 Google 账号登录会报 `client_user_mismatch`。[Google：Manage App Audience](https://support.google.com/cloud/answer/15549945?hl=en)
- **仅限同一公司内部**：把项目归入 Google Workspace 组织并设为 **Internal（内部）**，仅限同组织成员使用，免验证。[Google：When is verification not needed](https://support.google.com/cloud/answer/13464323?hl=en)
- **小范围内部测试或少于 100 名用户**：明确只给不到 100 名熟人使用，未验证应用允许用户手动点击警告页继续；但只要打算面向更多公众用户开放，就必须提前过审。[Google：When is verification not needed](https://support.google.com/cloud/answer/13464323?hl=en)

如果用户点击登录时连警告页都没看到，而是直接报 `redirect_uri_mismatch`，那属于回调网址配置错误，请先看 [网站Google登录报redirect_uri_mismatch怎么办](/articles/google-login-redirect-mismatch/)。

## 为什么测试时正常，正式用户却看到警告或提示 Sign-in temporarily disabled？

很多个人开发者在开发阶段用自己账号测试一切顺利，一推到正式环境就卡住，通常卡在下面两个机制上：

**第一，测试状态（Testing）和正式发布（In Production）规则不同。** 创建外部（External）应用时默认处于 **Testing** 状态，最多只能添加 **100 名测试用户**到白名单里。除了只请求基础姓名、邮箱和头像（`userinfo.email`、`userinfo.profile`、`openid` 或 Sign in with Google）的情况外，测试用户的授权（包括离线访问拿到的刷新令牌）**会在 7 天后过期**，需要重新授权。[Google：Manage App Audience](https://support.google.com/cloud/answer/15549945?hl=en)

**第二，未验证应用有「100 名新用户上限」，用满后直接停用。** 只要应用在未通过验证的情况下请求敏感或受限权限，系统就会弹出未验证警告页，并触发 **整个项目生命周期内 100 名新用户** 的上限。**这个 100 人上限无法重置或清零**；一旦第 101 个新用户尝试授权，就会出现类似 `Sign-in with Google temporarily disabled` 的受限提示。[Google：Frequently Asked Questions](https://support.google.com/cloud/answer/13463817?hl=en)

你可以在 Google Cloud Console 的 **APIs & Services → OAuth Consent Screen → OAuth user cap** 查看当前项目已经用掉多少名额。[Google：Frequently Asked Questions](https://support.google.com/cloud/answer/13463817?hl=en)

另外要注意两点：

1. **已过审项目也可能弹警告**：只要代码里请求了后台未批准的新增敏感或受限权限，同样会触发未验证警告和 100 人上限。[Google：Unverified apps](https://support.google.com/cloud/answer/7454865?hl=en)
2. **测试项目和正式项目分开建**：Google 官方明确建议为开发/测试环境和正式上线环境分别建立独立的 Google Cloud 项目，只在正式项目点击 **Publish app** 切换为 **In Production** 并送审。[Google：Submitting your app for verification](https://support.google.com/cloud/answer/13461325?hl=en) 关于网站测试与正式环境隔离的思路，也可参考 [网站测试环境和正式环境怎么分开：让 AI 分配置，用虚构数据验收](/articles/preview-production-data-isolation/)。

## 怎么让 AI 先盘点实际权限，再由你决定是否删掉多余权限

先别急着填长长的审核表。打开 Claude / Codex 进入现有网站项目，让 AI **先只读盘点代码里实际向 Google 请求了哪些 `scope`**。

Google 要求所有应用遵循**最小权限原则（narrowest scopes）**：不需要的数据不要请求，**尚未上线的未来功能也不要提前申请权限**；只要实际请求的权限超出功能所需，审核就会被驳回或要求收窄。[Google：Verification requirements](https://support.google.com/cloud/answer/13464321?hl=en)

非程序员用 AI 写网站时，最容易出现下面两种「误伤」：

- **只做账号登录，却多请求了数据权限**：让 AI 检查登录组件或配置，确认是否只保留 `openid`、`userinfo.email`、`userinfo.profile`。删掉多余权限后，往往只需轻量品牌验证，不必走几周的数据审核。
- **用 IMAP / SMTP 接了用户 Gmail**：Google 官方 FAQ 说明，应用使用 IMAP 或 SMTP 协议接入邮箱需要用到高风险的 `https://mail.google.com/` 权限，会直接触发**受限权限验证**（还要过年度安全评估）。如果只是发邮件或做常见邮件操作，通常需要按官方要求迁到权限更窄的 Gmail API（例如只发信改用敏感级别的 `gmail.send`）。[Google：Frequently Asked Questions](https://support.google.com/cloud/answer/13463817?hl=en)

如果你做的是面向海外用户的 **AI 网站**，还要特别核对 Google 的 **Limited Use（有限使用）** 政策：Google 禁止将获取的 Google 用户数据用于训练或改进通用模型、基础模型或前沿模型，也不得与基础模型一起存储（即使获得用户同意也不允许）；在 AI/机器学习场景下，Google 用户数据只能用于**不与其他用户或组织混用的个性化模型，以执行用户可见的功能或用户直接指定的合规用途**，且用于训练个性化模型时必须取得用户明确同意并在演示视频中拍出同意流程。[Google：Frequently Asked Questions](https://support.google.com/cloud/answer/13463817?hl=en) [Google：Verification requirements](https://support.google.com/cloud/answer/13464321?hl=en)

## Google OAuth 应用验证需要准备什么材料？

确定要保留的权限后，由你对照下面的清单准备材料。如果你只做品牌验证，准备第 1 到第 4 项；如果包含敏感或受限权限，还要补齐第 5、6 项。[Google：Verification requirements](https://support.google.com/cloud/answer/13464321?hl=en)

### 1. 应用首页（App Homepage）

- 必须部署在你自己名下、**已完成验证的域名**上，且无需登录即可公开访问。
- 必须准确标识你的应用或品牌，并**说明网站具体提供什么功能**——**不能只有一个孤零零的登录页面**。
- 首页必须放上**隐私政策链接**，且链接地址必须和 OAuth 同意屏幕后台填写的完全一致。[Google：Verification requirements](https://support.google.com/cloud/answer/13464321?hl=en)

### 2. 隐私政策页面与产品内提示

- 隐私政策必须放在与首页**同一个域名**下，在首页容易找到，并与后台填写的 URL 一致。
- 内容必须如实披露网站如何获取、使用、存储和共享 Google 用户数据，并符合 **Limited Use** 要求（官方举例可在公开说明或 FAQ 中写明遵守 *Google API Services User Data Policy, including the Limited Use requirements*）。
- 应用界面内也要有明显的隐私说明入口，且改动数据用途时同步更新。[Google：Verification requirements](https://support.google.com/cloud/answer/13464321?hl=en) 具体怎么让 AI 对照项目真实数据用途起草条款，见 [App 隐私政策怎么写：让 AI 查清数据用途，再做上架链接](/articles/app-privacy-policy/)。

### 3. 授权域名在 Google Search Console 完成所有权验证

所有填写在 **Authorized domains** 里的域名（包含首页、隐私政策、服务条款和回调地址所用域名），都必须先在 **Google Search Console** 验证归属。[Google：Manage OAuth App Branding](https://support.google.com/cloud/answer/10311615?hl=en)

关键卡点在于账号权限：**在 Search Console 验证域名所有权的账号，必须是这个 Google Cloud 项目的 Owner（所有者）或 Editor（编辑者）**，两者对不上就无法通过审核。[Google：Verification requirements](https://support.google.com/cloud/answer/13464321?hl=en)

Search Console 支持上传 HTML 验证文件、首页 `<meta>` 标签或域名解析商（DNS）记录等验证方式。[Google：Verify your site ownership](https://support.google.com/webmasters/answer/9008080?hl=en) 如果网站还没连好域名或需要添加 DNS 验证记录，可参考 [域名解析怎么设置：让 AI 列出 A 记录填法，排查域名打不开的原因](/articles/domain-dns-setup/)。

### 4. 应用名称、Logo、联系邮箱与按钮规范

- **应用名称**：明确代表你的产品，不能使用可能与 Google 或其他机构品牌混淆的名称，也不要把 Google 产品名与 `app`、`mobile` 等通用词简单组合（例如 `Google Photo App` 不合要求，而 `PDF Viewer for Google Drive` 等明确说明服务于相关产品的名称在官方示例里属于合格名称）。
- **应用 Logo**：支持 JPG、PNG、BMP 格式，文件不超过 1 MB，建议 120×120 像素正方形，且确实代表你的应用。
- **邮箱信息**：准备有效的用户支持邮箱（User support email，必须对应当前登录的 Google 账号或由其管理的 Google Group）和开发者联系邮箱（Developer contact information）；Google 审核团队会通过邮件联系项目 Owner/Editor，并向开发者联系邮箱发送项目重要变更通知。[Google：Manage OAuth App Branding](https://support.google.com/cloud/answer/10311615?hl=en) [Google：Submitting your app for verification](https://support.google.com/cloud/answer/13461325?hl=en)
- **按钮外观**：触发 Google 登录或授权的按钮须符合 Google 品牌展示规范。[Google：Verification requirements](https://support.google.com/cloud/answer/13464321?hl=en)

### 5. 敏感与受限权限额外材料：用途说明 + 英语演示视频

- **权限用途说明（Scope Justification）**：逐项解释为什么必需这个权限、为什么更窄的权限无法实现，只描述当前已上线的真实功能。[Google：Verification requirements](https://support.google.com/cloud/answer/13464321?hl=en)
- **功能演示视频（Demo Video）**：录制一条可访问的视频，展示从点击登录到实际使用权限的完整端到端流程。视频里必须出现与提交一致的应用名称和品牌、完整的 OAuth 同意屏幕以及被申请的精确权限，并且**必须把同意屏幕左下角的语言切换为 `English`**；如果涉及允许的个性化 AI 功能，还要拍出用户明确授权同意的画面。[Google：Verification requirements](https://support.google.com/cloud/answer/13464321?hl=en)

### 6. 仅受限权限需要：年度安全评估

请求受限权限时，除上述材料外，还必须按审核团队通知完成年度安全评估（如 CASA），且每年需要重新验证与安全评估。Google 本身不向开发者收取安全评估费用；根据应用评估等级，处于免费 Tier 2 范围的应用可选择自行扫描，若选择或需要委托独立授权评估机构，具体外部评估服务费由开发者与评估机构直接商定。[Google：Frequently Asked Questions](https://support.google.com/cloud/answer/13463817?hl=en)

## 提交验证和验收：你做控制台操作，AI 帮你补网站页面

准备工作分成两条线同步推进：

1. **AI 负责改网站和核对代码**：精简多余 `scope`，把首页介绍、隐私政策页面、Search Console 验证标签或文件更新并上线。
2. **你负责操作 Google 后台**：
   - 先在 **Audience** 页面点击 **Publish app**，把发布状态从 **Testing** 切换为 **In Production**；应用处于 Testing、Personal 或 Internal 模式时无需也无法验证，Branding 页面只会提示不需要验证。[Google：Manage OAuth App Branding](https://support.google.com/cloud/answer/10311615?hl=en) [Google：Submitting your app for verification](https://support.google.com/cloud/answer/13461325?hl=en)
   - 切到正式发布状态后，在 **Branding** 页面填好名称、Logo、邮箱、首页与隐私政策链接并确认授权域名已登记，点击 **Verify Branding** 完成品牌验证；品牌评估通过变为 **Ready to publish** 后，务必在 **7 天内**点击 **Publish branding**，超时会退回重新验证状态。[Google：Manage OAuth App Branding](https://support.google.com/cloud/answer/10311615?hl=en)
   - 若请求了敏感或受限权限，在品牌验证发布之后，再进入验证流程填写用途说明和演示视频链接并提交数据访问（权限）验证。[Google：Manage OAuth App Branding](https://support.google.com/cloud/answer/10311615?hl=en) [Google：Submitting your app for verification](https://support.google.com/cloud/answer/13461325?hl=en)

注意一个常见坑：在正式品牌验证发布之前，无法直接申请数据访问（权限）验证；如果在审核期间或过审后又在代码里新增敏感/受限权限，或者改动应用名称、Logo、网址，都要重新触发对应验证。[Google：Manage OAuth App Branding](https://support.google.com/cloud/answer/10311615?hl=en)

审核通过后，请先到 **Verification Center** 核对品牌验证与数据访问（权限）验证均已通过并发布（注意 **OAuth user cap** 页面在过审后仍会显示上限数字，只要代码只请求已获批权限就不会再受该上限限制），再用**一个不在测试白名单里的普通 Google 账号**，从正式域名亲自走一遍登录和授权：确认没有「应用未经验证」警告、用户数据功能正常跑通，才算完成。[Google：Manage App Audience](https://support.google.com/cloud/answer/15549945?hl=en) [Google：Manage OAuth App Branding](https://support.google.com/cloud/answer/10311615?hl=en)
