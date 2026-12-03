---
title: 网站Google登录报redirect_uri_mismatch怎么办
description: Google 登录本地正常，换正式域名后提示回调地址不匹配，先对照实际请求和授权后台。让 AI 查清登录方案、客户端和正式环境配置，你负责修改控制台，并用真实账号完成登录验收。
intent: 面向海外用户的 AI 网站本地能用 Google 登录，换到正式域名后提示回调地址不匹配，想核对授权后台和项目配置并恢复真实登录
keyword: 网站Google登录报redirect_uri_mismatch怎么办
covers:
  - Google登录本地正常上线后失败
  - 网站换域名后谷歌登录回调地址怎么改
  - Vercel部署后Google登录提示400
  - Google授权回调地址和网站地址不一致怎么处理
stage: deploy
kind: question
platforms: [web]
topics: [debug]
date: 2026-12-04
reviewed: 2026-12-04
answer: Google 登录报 redirect_uri_mismatch，表示请求的回调地址没有匹配该客户端登记的地址。让 Claude / Codex 查明登录方案，对照实际请求、Google 后台和正式环境配置，由你修改控制台。使用 Supabase 时，分清授权回调与登录后的返回地址；Vercel 环境变量改完需重新部署。最后从正式域名用真实账号登录，确认能使用需登录的功能。
steps:
  - who: me
    text: 保存正式网址、失败操作和错误原文，确认含有 redirect_uri_mismatch
  - who: ai
    text: 查明现有登录方案，列出实际 client_id、redirect_uri 和各自的配置位置
  - who: me
    text: 对照实际客户端修改 Google 授权后台，按需核对登录服务和正式环境设置
  - who: ai
    text: 修正已确认的项目配置问题，说明需要你执行的发布步骤和回退方法
  - who: check
    text: 从正式网址重新登录，刷新页面并完成一项需登录的功能
handoff:
  prepare:
    - 现有项目文件夹，以及上线前使用的本地网址、现在的正式网址
    - 触发失败的操作、错误原文和脱敏截图，说明是否刚换域名
    - 实际授权请求里的 client_id 和 redirect_uri；不会找就先说明缺少这项
    - Google 客户端的类型、客户端 ID 和已授权重定向 URI 截图，遮住密钥
    - 登录服务名称，以及部署环境是 Production 还是 Preview；不知道就让 AI 从项目判断
  prompts:
    - title: 查清正式网站的 Google 登录回调错在哪里
      text: |-
        我不会编程，用 AI 做的网站本地能用 Google 登录，上线后失败。
        项目位置：[现有项目文件夹]。
        本地网址：[地址]；正式网址：[地址]；是否刚换域名：[说明]。
        部署平台和环境：[例如 Vercel Production]；登录服务：[名称或不知道]。
        失败操作：[操作过程]；错误原文：[脱敏后的完整报错]。
        实际 client_id：[值或尚未找到]；实际 redirect_uri：[值或尚未找到]。
        授权后台配置：[已遮住密钥的截图]。
        请先只读检查现有登录方案，不要重写登录系统，不读取或输出密钥文件。
        如果缺少请求信息，请告诉我如何只提取需要的字段，不要让我上传整份登录记录。
        请列出对照表：请求实际值、Google 后台登记值、项目中生成该值的位置、建议改动。
        区分网站来源、Google 授权回调和登录后返回页面；不要猜通用回调路径或变量名。
        如果使用 Supabase，分别核对 Google provider 的回调、Site URL、Redirect URLs 和 redirectTo。
        如果使用 Vercel，核对正式环境的配置范围，并说明哪些改动需要重新部署。
        对确认的问题做最小本地修改，说明原值、新值和恢复方法；控制台修改和发布由我执行。
        不删除已有用户，不取消身份校验，不使用模拟登录冒充成功。
        最后列出从正式网址完成真实登录的验收步骤，区分已验证和未验证的部分。
humanOnly:
  - text: 登录自己管理的 Google Cloud 项目，确认所选客户端与失败请求中的 client_id 对应
  - text: 按核对表保存回调地址；涉及 Supabase 或 Vercel 时，在对应项目和环境中处理设置
  - text: 确认发布范围后执行必要的重新部署，并用自己的测试账号完成 Google 授权
verify:
  - 从面向用户的正式网址进入，重新点击 Google 登录，不沿用旧的报错页面
  - 完成授权后回到预期的网站，没有跳回本地地址或旧域名
  - 页面显示正确账号；刷新后仍能识别登录状态
  - 实际完成一项需登录的功能，例如保存自己的内容，再重新打开核对结果
  - 退出后重新登录仍能使用；只验证了本地或预览环境时，不记作正式网站修复成功
troubleshoot:
  - symptom: 后台加了地址，仍提示 redirect_uri_mismatch
    cause: 需要继续核对客户端是否选对，以及新请求和后台地址是否完全对应
    say: 请以这次失败请求为准重新做对照，指出具体不同的位置，不要继续猜回调路径。
  - symptom: Google 授权完成，却回到了 localhost 或旧域名
    cause: 排查重点转到登录后的返回地址；使用 Supabase 时检查 Site URL 和 redirectTo
    say: 请区分 Google 返回给登录服务的地址，以及登录服务返回给网站的地址，定位是哪一段仍在用旧值。
  - symptom: Vercel 后台改了变量，正式网站还是旧配置
    cause: 变量可能选错环境，或当前部署还没有应用修改后的值
    say: 请检查变量适用环境和当前正式部署，说明是否需要重新部署，不要只检查本地。
    link: vercel-deploy
  - symptom: 报错变了，或者已经回到网站却仍显示未登录
    cause: 需要按新的错误和实际登录结果重新定位，不能继续只改回调地址
    say: 请说明现在失败在哪一步，保留身份校验，检查授权结果是否已被网站正确处理。
    link: ai-error-messages
boundaries:
  - 不把 Client Secret、Cookie、令牌或完整授权记录贴进对话；只提供本次核对需要的信息
  - 不为消除错误随意登记不属于自己的回调地址，不把所有路径都放开
  - 不删除用户数据、不重建账号体系，不用取消登录校验或模拟账号掩盖失败
  - 不把本地成功、部署成功或出现头像单独当作正式网站登录验收通过
sources:
  - title: Google：Using OAuth 2.0 for Web Server Applications
    url: https://developers.google.com/identity/protocols/oauth2/web-server
  - title: Google：OpenID Connect
    url: https://developers.google.com/identity/openid-connect/openid-connect?hl=en
  - title: Google：Setup
    url: https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid
  - title: Chrome：Network features reference
    url: https://developer.chrome.com/docs/devtools/network/reference
  - title: Vercel：Environment variables
    url: https://vercel.com/docs/environment-variables
  - title: Vercel：Managing environment variables
    url: https://vercel.com/docs/environment-variables/managing-environment-variables
  - title: Supabase：Sign in with Google
    url: https://supabase.com/docs/guides/auth/social-sign-in/auth-google
  - title: Supabase：Redirect URLs
    url: https://supabase.com/docs/guides/auth/redirect-urls
faq:
  - q: Google 登录本地正常，上线后失败，要重新申请客户端吗？
    a: 先核对正式请求实际使用的客户端和回调地址。这个错误本身不足以说明需要重建客户端，让 AI 找出不一致的位置后再决定改哪项。
  - q: 网站换域名后，Google 回调地址一定要换成新域名吗？
    a: 不一定。直接由网站接收 Google 回调时，要核对新域名下的实际回调；若由 Supabase 接收，Google 后台应登记该项目提供的回调地址，网站返回地址另行核对。
  - q: 已授权 JavaScript 来源填了正式域名，为什么还报错？
    a: 来源和已授权重定向 URI 是不同字段。应检查本次请求的 redirect_uri 是否登记在对应客户端的重定向 URI 中，不能只补来源。
  - q: Vercel 预览网址登录成功，正式域名也就正常了吗？
    a: 不能据此判断。Vercel 的 Preview 和 Production 可使用不同环境变量，需从正式网址重新检查请求并完成登录。
  - q: 改完后台要等多久才能确定修好？
    a: 不用猜固定等待时间。先确认设置已经保存；若修改了 Vercel 环境变量，完成新的部署后再从正式网址发起登录，并核对新请求与真实功能。
stuckNext: 如果回调错误已消失但仍无法使用账号，整理新的报错和失败步骤，继续定位登录结果处理问题
next: ai-error-messages
aiRun: true
sample: false
---

> 本页处理自己用 AI 做的网站在上线或换域名后，Google 登录明确提示 `redirect_uri_mismatch` 的情况。匹配规则以 Google 官方文档为准；Vercel、Supabase 的部分只适用于使用这些服务的项目。

## <span class="role-tag me">🧑 你来做</span> 先判断：确实是回调地址不匹配吗？

先看错误原文是否包含 **`redirect_uri_mismatch`**。Google 用这个错误表示：请求里的 `redirect_uri` 没有匹配本次客户端登记的授权回调地址。**回调地址就是 Google 完成授权后，把结果送回的接收地址。**它不一定是网站首页。[Google：OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect?hl=en)

只有“400”或“登录失败”还不够，请保留后面的具体错误。让 AI 按原文定位；整理方式见 [看不懂报错怎么问 AI：照着整理错误原文和操作过程](/articles/ai-error-messages/)。如果连正式网站都打不开，先处理 [域名解析怎么设置：让 AI 列出 A 记录填法，排查域名打不开的原因](/articles/domain-dns-setup/)。

这次要修的是现有产品。打开 Claude / Codex，建立或进入对应项目，告诉它项目在哪里、从哪个网址点登录、在哪一步失败。先要求它查清登录方案，再使用本页的交接提示词。

## 实际回调地址去哪找，不能直接填首页吗？

请 AI 帮你取得**这次失败请求里的 `client_id` 和 `redirect_uri`**。前者是 Google 用来识别应用客户端的编号，后者是本次请求的接收地址；客户端 ID 与 Client Secret（客户端密钥）不要混淆。[Google：Using OAuth 2.0 for Web Server Applications](https://developers.google.com/identity/protocols/oauth2/web-server)

使用 Chrome 时，可以这样取需要的信息：

1. 在网站打开开发者工具的 **Network（网络）** 面板，勾选 **Preserve log（保留日志）**，再点击登录。
2. 找到发往 Google 的授权请求，打开 **Payload（载荷）**，查看 **Query String Parameters（查询参数）**。
3. 只提取上述字段。地址显示为带 `%` 的编码形式时，切换 **View decoded** 查看还原后的值。

Chrome 官方文档说明，保留日志可在页面跳转后保留请求，Payload 可查看和切换查询参数的编码显示。若登录另开窗口或找不到请求，把现象告诉 AI，让它指导你在发生请求的窗口查看，不要随便挑一条地址代替。[Chrome：Network features reference](https://developer.chrome.com/docs/devtools/network/reference)

不要上传整份网络记录或复制完整授权链接。截图只留核对区域，遮住密钥、Cookie、令牌和个人信息。

## 网站换域名后，Google 授权后台具体改哪里？

由你登录 Google Cloud 控制台，打开 **Clients（客户端）**，选中现有网站使用的 **Web application（Web 应用）** 客户端。先用请求里的 `client_id` 对照，避免改到另一个项目或客户端。Google 的设置文档允许使用已有的 Web 客户端。[Google：Setup](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid)

把 AI 给出的填写值和后台字段逐项对应：

| 核对项 | 它表示什么 | 应怎样处理 |
| --- | --- | --- |
| Authorized JavaScript origins（已授权 JavaScript 来源） | 网页来源，不是接收回调的完整路径 | 按项目接入方式核对网站来源，不把回调路径填进这里 |
| Authorized redirect URIs（已授权重定向 URI） | 接收 Google 返回结果的完整地址 | 登记当前客户端实际使用且确认正确的回调地址 |
| 项目或登录服务中的返回页面 | 用户登录后最终看到的网页 | 单独核对，不用它替代 Google 的授权回调 |

Google 对来源和重定向 URI 的定义不同：前者填写协议和主机名，后者还包含接收路径。[Google：Setup](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid)

**不要把错误请求直接加入后台就算结束。**如果 AI 查出请求仍在使用本地或旧域名，先确定正确目标，再修正生成该地址的项目配置。让 AI 交付“实际值、应有值、在哪里修改”的对照表。

假设项目真实回调是 `https://app.example.com/auth/callback`，只登记 `https://app.example.com` 就没有登记完整接收地址。这里的域名和路径只是示例，不能照抄；路径须由 AI 从你的项目或登录服务查明。

Google 要求请求值与登记值精确匹配，并明确提醒协议、大小写、末尾斜杠都要一致。让 AI 逐项比较，不凭“看起来是同一个网站”判断。[Google：Using OAuth 2.0 for Web Server Applications](https://developers.google.com/identity/protocols/oauth2/web-server)

## 用 Supabase 登录时，为什么回调不是自己的网站？

如果 AI 确认项目使用 **Supabase Auth**，也就是由 Supabase 提供登录服务，就分开检查下面的设置。

**Google 返回到 Supabase。**Supabase 官方要求在 Google 的已授权重定向 URI 中填写该 Supabase 项目的回调 URL，地址从 Supabase 后台的 Google provider 页面取得。不要因为网站换域名，就自行把这个地址替换成网站首页。[Supabase：Sign in with Google](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)

**Supabase 再返回你的网站。**在 Supabase 的 **URL Configuration** 中，`Site URL` 是没有指定 `redirectTo` 时的默认返回地址；项目指定了 `redirectTo` 时，该地址应符合 `Redirect URLs` 的配置。正式网站需要核对这些值是否仍指向本地或旧域名。[Supabase：Redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls)

因此，“Google 报回调不匹配”和“授权后回错网站”要分别定位。使用其他登录服务时，让 AI 查对应服务官方文档，不套用 Supabase 的字段。

## Vercel 部署后 Google 登录提示 400，环境变量怎么查？

环境变量是项目在运行或构建时读取的配置。你不必自己猜变量名，让 AI 从现有项目列出**哪个变量控制网站地址、哪个配置选择 Google 客户端，以及它们在哪个环境使用**。密钥值不要发给 AI。

打开 Vercel 对应项目的 **Environment Variables**，检查变量适用范围。`Production` 对应正式部署，`Preview` 对应预览部署；预览成功不能证明正式环境配置相同。[Vercel：Environment variables](https://vercel.com/docs/environment-variables)

**在 Vercel 保存变量，不会改变已有部署。**如果本次修改涉及这些变量，需要重新部署，让新部署使用修改后的值；如果只改 Google 授权后台，则不要把“改了后台”误说成“改了 Vercel 变量”。重新部署的操作衔接见 [vercel部署：让 AI 准备项目，照着完成上线、更新和绑定域名](/articles/vercel-deploy/)。[Vercel：Managing environment variables](https://vercel.com/docs/environment-variables/managing-environment-variables)

## 报错消失后，怎样才算恢复真实登录？

验收从你准备给用户使用的正式网址开始。退出网站账号，重新点击 Google 登录，完成授权后确认回到正确网站，再刷新页面。

接着做一项产品里真正需要登录的操作，例如保存一条自己的内容，离开再打开检查是否存在。这里的操作按你的产品替换，不要只看头像或“登录成功”提示。

如果回调错误没了，但账号仍无法使用，把**新的错误、返回的网址和失败动作**交给 AI 继续定位。要求它分别报告“Google 授权是否完成”“网站是否建立登录状态”“需登录功能是否验证”，不要把前一步完成当作全部修好。
