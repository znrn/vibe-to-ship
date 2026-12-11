---
title: 小程序获取头像昵称变成微信用户怎么办：让 AI 改用填写能力并分步验收
description: AI 写的小程序显示灰色头像和「微信用户」，是因为使用了已调整的 open-data 或已回收的旧接口。让 Claude / Codex 拆开静默登录与资料填写，改用头像选择和昵称输入框，上传头像到服务器并声明隐私后用真机验收。
intent: 非程序员让 AI 写的小程序运行时获取到的头像全是灰色、昵称全显示微信用户，想让 AI 把已回收的旧接口改成官方头像昵称填写能力并分步验收
keyword: 小程序获取头像昵称变成微信用户怎么办
covers:
  - AI写的小程序getUserProfile获取不到头像昵称
  - 小程序获取用户头像全是灰色怎么改
  - 微信小程序头像昵称填写能力怎么接入
  - 小程序静默登录和用户修改头像昵称怎么分开做
stage: build
kind: question
platforms: [miniprogram]
topics: [debug]
date: 2026-12-11
reviewed: 2026-12-11
answer: 小程序页面显示灰色头像和「微信用户」，常见原因是 AI 使用了已调整规则的 open-data 组件，或沿用了已被标记回收的 wx.getUserProfile、wx.getUserInfo 等旧接口。现在需要让 Claude / Codex 把身份登录和资料填写分开：用 wx.login 识别用户身份，改用官方头像昵称填写能力，把头像上传到开发者服务器并在后台声明隐私，再用真机验收。
steps:
  - who: me
    text: 确定产品是否真的需要展示头像昵称，还是只需要区分用户身份
  - who: ai
    text: 检查项目里的旧用户信息调用，先拆出静默登录获取用户标识
  - who: ai
    text: 改用官方头像选择按钮和昵称输入框，并把拿到的头像上传到开发者服务器保存
  - who: me
    text: 在微信公众平台的用户隐私保护指引里补充「收集你的昵称、头像」声明
  - who: check
    text: 用真机分别测试跳过完善资料、隐私提示、选头像、填昵称和重进后回显
handoff:
  prepare:
    - 小程序项目文件夹位置，以及出现灰色头像和「微信用户」的页面截图
    - 开发者工具里的完整提示或报错原文（如有），先遮住真实用户信息和密钥
    - 你的产品决策：哪些页面必须展示用户头像昵称，哪些操作只需静默识别用户
    - 现有项目是否已经准备好用于上传图片和保存用户资料的开发者服务器接口
  prompts:
    - title: 先排查旧接口，把静默登录和资料填写拆开
      text: |-
        我不会编程，用 Claude / Codex 做的微信小程序在 [项目文件夹]，现在获取到的头像全是灰色、昵称全显示「微信用户」。
        请先只检查项目代码，不要修改文件，也不要读取密钥或真实用户数据。
        找出所有还在调用 wx.getUserProfile、wx.getUserInfo、button open-type="getUserInfo"/"userInfo" 或 open-data 展示头像昵称的地方。
        对照微信官方《小程序登录》和《头像昵称填写》文档说明：
        1. 哪些地方其实只需要静默登录（wx.login 获取 code 后由服务端调用 auth.code2Session 换取 OpenID 区分用户），不必让用户填头像昵称；
        2. 哪些页面才真正需要展示和修改头像昵称（例如 [个人中心 / 资料页]）；
        3. 当前项目有没有上传图片和保存用户资料的服务端接口，基础库版本配置是多少。
        先给我排查清单和改动计划，等我确认后再动手改代码。
    - title: 改成官方头像昵称填写能力并保存临时头像
      text: |-
        我确认按这份方案改：登录只用来识别用户身份，不在一进小程序时强制要头像昵称；在 [个人资料/设置页] 接入微信官方的头像昵称填写能力。
        请按微信官方《头像昵称填写》文档实现：
        1. 头像使用 button 组件并设置 open-type="chooseAvatar"，通过 bindchooseavatar 回调拿到头像临时路径，再用 wx.uploadFile 上传到我的开发者服务器保存并返回可访问地址，不要只把本地临时路径直接存进数据库；
        2. 昵称使用放在 form 里的 input 组件并设置 type="nickname"，用 form-type="submit" 的按钮收集提交结果；
        3. 检查基础库兼容（2.21.2 起支持头像昵称填写，2.24.4 起微信侧接入内容安全检测，图片未通过不会触发回调、昵称未通过失焦会被清空），做好空值和未通过时的提示；
        4. 按《小程序隐私协议开发指南》处理基础库 2.32.3 起支持的隐私授权同步：注意用户未同意隐私协议时，input type="nickname" 聚焦不会触发 onNeedPrivacyAuthorization，而是降级为普通 input type="text"，请结合 wx.getPrivacySetting 或 wx.requirePrivacyAuthorize 做好授权引导与拒绝兜底；
        5. 检查 session_key 只保留在服务端，绝不下发到小程序前端；
        6. 列出我需要在微信公众平台《用户隐私保护指引》里声明的项目，以及真机验收步骤。
        不要替我关闭安全校验，不要自行提交审核或发布。
humanOnly:
  - text: 决定产品哪些功能必须用到头像昵称，哪些页面用默认头像和默认称呼就能继续使用
  - text: 登录微信公众平台，在现网或提审入口的《用户隐私保护指引》中如实声明「收集你的昵称、头像」及用途
  - text: 若需要开发者服务器来接收和保存上传后的头像文件，亲自完成服务器接口、域名或权限确认
  - text: 用自己的手机真机走完登录、选头像、填昵称、关闭重开和拒绝隐私授权的全部检查
verify:
  - 首次打开小程序时，不用先授权头像昵称也能正常进入核心功能，静默登录已能区分用户记录
  - 点击头像按钮后可以选择微信头像或手机相册图片，页面能正常显示所选头像，不再是灰色默认图
  - 点击昵称输入框时键盘上方会提示微信昵称，选择或手动输入后点提交，能正常保存并显示
  - 保存资料并重新进入小程序个人资料页，刚才上传保存的头像和昵称依然能从服务端正常加载显示
  - 在清除授权缓存后触发项目接入的隐私授权检查时，能看到隐私协议提示；同意后可正常选头像和填昵称，拒绝后不会卡死页面
  - AI 说明了开发者工具预览与真机测试的差异，且已用真机完成上述检查
troubleshoot:
  - symptom: 改完后提示 api scope is not declared in the privacy agreement（错误码 112）
    cause: 用了 chooseAvatar 或 nickname 组件，但后台《用户隐私保护指引》里还没有声明「收集你的昵称、头像」
    say: 请核对项目用到的隐私能力清单，告诉我后台还缺哪一项声明；我会在公众平台补填并等官方生效后再测。
  - symptom: 提审或运行时报错 appid privacy api banned
    cause: 提交审核时可能勾选了未采集隐私，或者未声明隐私协议导致接口权限被回收
    say: 请帮我查清是哪个接口触发了该报错，并核对这次提审版本的隐私声明需要补齐哪些内容。
  - symptom: 选完头像在本机页面上能看到，保存后换台设备或重新进入却加载不出来
    cause: bindchooseavatar 回调拿到的是本地临时路径，没有通过 wx.uploadFile 上传到开发者服务器保存
    say: 请检查头像选择后的保存逻辑，确认它已经通过 wx.uploadFile 上传到开发者服务器，并把服务器返回的可访问地址存进用户资料里。
  - symptom: 在电脑端开发者工具里点昵称输入框，键盘上方不出现微信昵称推荐，或者头像保存异常
    cause: 开发者工具的 input 是模拟实现的，部分场景不能完全还原真机表现
    say: 请给我真机调试或体验版二维码，我用手机直接测试选头像和填昵称，再把真机报错发给你。
  - symptom: 选了某张图片后头像没变化，或者刚填好的昵称突然被清空了
    cause: 从基础库 2.24.4 起，未通过微信侧内容安全检测的图片不会触发回调，未通过检测的昵称在失焦后会被清空
    say: 请检查头像回调和表单提交逻辑，补充「图片或昵称未通过安全检测，请更换后再试」的页面提示。
boundaries:
  - 不要把 wx.login 的 session_key 下发到小程序前端，也不要把 AppSecret 贴给 AI
  - 不要在用户刚打开小程序时强制弹窗逼着填头像昵称，先让用户用上核心功能
  - 不要只把 chooseAvatar 返回的本地临时路径直接存进数据库，应通过 wx.uploadFile 上传到开发者服务器后再保存地址
  - 不要为了图省事在提审时勾选「未采集隐私」，却在代码里保留 chooseAvatar 或 nickname 组件
  - 不要只看电脑端开发者工具能跑就认为验收通过，头像昵称能力必须上真机复测
aiRun: true
sources:
  - title: 微信开放文档：头像昵称填写
    url: https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/userProfile.html
  - title: 微信开放文档：wx.getUserProfile
    url: https://developers.weixin.qq.com/miniprogram/dev/api/open-api/user-info/wx.getUserProfile.html
  - title: 微信开放文档：open-data
    url: https://developers.weixin.qq.com/miniprogram/dev/component/open-data.html
  - title: 微信开放文档：小程序登录
    url: https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/login.html
  - title: 微信开放文档：小程序用户隐私保护指引内容介绍
    url: https://developers.weixin.qq.com/miniprogram/dev/framework/user-privacy/miniprogram-intro.html
  - title: 微信开放文档：小程序隐私协议开发指南
    url: https://developers.weixin.qq.com/miniprogram/dev/framework/user-privacy/PrivacyAuthorize.html
  - title: 微信开放文档：wx.uploadFile
    url: https://developers.weixin.qq.com/miniprogram/dev/api/network/upload/wx.uploadFile.html
faq:
  - q: 为什么 AI 写的 getUserProfile 或 open-data 获取不到真实头像和昵称？
    a: 微信在《小程序用户隐私保护指引内容介绍》中已将 wx.getUserProfile、wx.getUserInfo 和 <button open-type="userInfo"> 标注为「已回收」，《wx.getUserProfile》文档也说明获取规则已调整、wx.getUserInfo 不再弹窗并返回匿名信息；<open-data> 文档则明确说明不再返回真实头像和昵称，直接展示灰色头像和「微信用户」。
  - q: 改用新版头像昵称填写能力后，还能一进小程序就自动拿到微信头像和昵称吗？
    a: 不能。现在必须把头像选择按钮和昵称输入框放到页面里，由用户主动点击选择或填写，无法在后台静默拉取。
  - q: 只把 chooseAvatar 返回的临时路径存进数据库可以吗？
    a: 不可以当作服务端用户资料地址使用。chooseAvatar 回调给的是本地临时路径，需要通过 wx.uploadFile 向开发者服务器发起 HTTPS POST 请求上传保存，再把服务器返回的地址存入用户资料；如果产品不需要展示和同步头像，可以先不收集。
  - q: 接入头像昵称填写能力后，对小程序基础库版本有什么要求？
    a: 微信开放文档说明，头像昵称填写能力从基础库 2.21.2 开始支持；从基础库 2.24.4 起，组件已接入内容安全检测；如果使用官方的隐私授权查询等新接口，则从基础库 2.32.3 起支持。
  - q: 用户在官方隐私弹窗点拒绝后，再点头像按钮为什么直接报错不弹窗？
    a: 微信《小程序隐私协议开发指南》提到，为了避免过度弹窗打扰用户，若用户拒绝后不足 10 秒再次调用隐私相关能力，不会再弹出官方隐私弹窗，而是直接返回拒绝报错。
stuckNext: 头像昵称改好并真机验证后，把涉及的隐私声明和提审入口一起对齐，避免提交审核时被拦截
next: miniprogram-privacy-guide
sample: false
---

> 本文针对微信小程序。旧接口规则、基础库版本要求和隐私声明项以微信开放文档当前说明为准；下面的改造顺序适合与 Claude / Codex 协作完成，但最终表现必须用手机真机复测确认。

## <span class="role-tag me">🧑 你来做</span> 先判断：你的小程序真的需要拿头像和昵称吗？

先看自己的产品到底要不要展示头像和昵称，再决定怎么让 AI 改。

很多新手按 [不会编程怎么做小程序：把想法交给 AI，从手机预览走到发布](/articles/miniprogram-without-coding/) 起步时，一上来就跟 AI 说“我要微信一键登录并显示头像昵称”。AI 往往会照着老模板写进旧接口，结果一运行，头像全变成灰色默认图，昵称全显示“微信用户”。

如果你做的是工具、记录或预约类小程序，其实很多时候**根本不需要一进来就拿头像昵称**。你真正需要的是“记住这个人是谁，下次打开还能看到他自己的记录”。这件事靠静默登录就能完成，页面上先给一个默认头像和默认称呼，把选择权留到“个人中心”里，反而更容易过审，也少打扰用户。

## AI 写的小程序 `getUserProfile` 获取不到头像昵称，为什么变成灰色？

因为 AI 沿用了已调整规则的 `open-data` 组件，或已被标记回收的旧用户信息接口。

微信开放文档在《小程序用户隐私保护指引内容介绍》中将 `wx.getUserProfile`、`wx.getUserInfo`、`<button open-type="userInfo">` 标注为「已回收」，`wx.getUserProfile` 文档也提示用户头像昵称获取规则已调整（`wx.getUserInfo` 不再弹窗并直接返回匿名信息）；[来源：微信开放文档 wx.getUserProfile](https://developers.weixin.qq.com/miniprogram/dev/api/open-api/user-info/wx.getUserProfile.html) 而用 `open-data` 展示用户资料时，头像不再返回真实图片而是展示灰色头像，昵称不再返回真实昵称而是展示「微信用户」，性别和地区等字段也会展示为空。[来源：微信开放文档 open-data](https://developers.weixin.qq.com/miniprogram/dev/component/open-data.html)

也就是说，这不是你少配置了什么权限，而是旧路已经走不通。想拿到真实头像和昵称，必须换成微信现在的「头像昵称填写能力」，让用户自己点、自己选。[来源：微信开放文档 头像昵称填写](https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/userProfile.html)

| 你在代码里看到的旧写法 | 官方文档里的当前说明 | 应该让 AI 改成什么 |
| --- | --- | --- |
| `wx.getUserProfile` / `wx.getUserInfo` / `<button open-type="userInfo">` | 在隐私指引对照表中标注「已回收」，获取规则已调整（`wx.getUserInfo` 返回匿名信息） | 识别身份改用 `wx.login`；资料填写改用新组件 |
| `<open-data>` 展示头像和昵称 | 不再返回真实资料，头像展示灰色头像，昵称展示「微信用户」 | 改成用户主动提交并保存后的资料展示 |
| 一进小程序弹窗要求授权资料 | 无法靠旧写法拿到真实头像昵称，还容易卡住流程 | 进首页静默登录，在个人资料页提供主动填写 |

## 小程序静默登录和用户修改头像昵称怎么分开做？

把“认出你是谁”和“设置你的头像昵称”拆成两件事。

在微信的官方设计里，这两步本来就不是同一个接口：

1. **静默登录负责认出用户**：小程序调用 `wx.login()` 拿到一个临时登录凭证 `code`（只能使用一次），传给你的开发者服务器。服务器调用 `auth.code2Session` 接口，换回这个用户在这个小程序里的唯一标识 `OpenID`（若小程序绑定了微信开放平台账号还能拿到 `UnionID`）和会话密钥 `session_key`，以此建立你自己的登录状态。其中 `session_key` 只能留在服务端，绝不能下发到小程序前端。[来源：微信开放文档 小程序登录](https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/login.html)
2. **头像昵称填写只负责展示资料**：微信官方文档专门注明，`wx.getUserProfile` 的加密数据里本来就不包含 `openId` 和 `unionId`。[来源：微信开放文档 wx.getUserProfile](https://developers.weixin.qq.com/miniprogram/dev/api/open-api/user-info/wx.getUserProfile.html) 所以用新版的头像昵称填写能力时，只把用户选好的头像和填好的昵称，挂到已经登录出来的 `OpenID` 名下保存即可。

如果你是刚新建项目起步，或者正在改现有项目，都可以直接告诉 Claude / Codex：“先接 `wx.login` 拿后台 `OpenID` 当作用户标识，把头像昵称做成一个随时可以跳过、也可以在个人中心再改的可选资料页。”

## <span class="role-tag ai">🤖 交给 AI</span> 微信小程序头像昵称填写能力怎么接入？

让 AI 按照官方的「头像昵称填写能力」改完前端组件，并把后端保存和隐私声明一起补齐。

微信开放文档说明，头像昵称填写能力从基础库 `2.21.2` 开始支持，具体做法由两部分组成：[来源：微信开放文档 头像昵称填写](https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/userProfile.html)

| 资料项 | 官方组件写法 | 你要让 AI 顺手处理的关键点 |
| --- | --- | --- |
| 用户头像 | `<button open-type="chooseAvatar">` 配合 `bindchooseavatar` | 回调拿到的是**临时路径**，要通过 `wx.uploadFile` 上传到开发者服务器保存 |
| 用户昵称 | 放在 `form` 里的 `<input type="nickname">` | 配合 `form-type="submit"` 的提交按钮收集内容，方便等安全检测完成后一并提交 |

这里有三个新手最容易漏掉、但必须让 AI 一起检查的细节：

1. **临时头像要上传到开发者服务器**：`chooseAvatar` 回调拿到的是头像信息的临时路径（本地路径），不是可直接跨设备访问的网络图片地址。需要让 AI 用 `wx.uploadFile` 向你的开发者服务器地址发起 HTTPS POST 请求，把本地图片上传保存后再把服务器返回的地址存进用户资料。[来源：微信开放文档 wx.uploadFile](https://developers.weixin.qq.com/miniprogram/dev/api/network/upload/wx.uploadFile.html)
2. **内容安全检测没过时的处理**：从基础库 `2.24.4` 版本起，微信侧已为这两个能力接入内容安全检测。如果用户选的图片没通过检测，不会触发 `bindchooseavatar` 回调；如果昵称在失去焦点后的异步检测里没通过，微信会清空输入框里的内容。让 AI 在页面上做好空值判断和重新填写提示，别让用户点完没反应还不知道原因。[来源：微信开放文档 头像昵称填写](https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/userProfile.html)
3. **补齐后台隐私声明**：在微信《小程序用户隐私保护指引内容介绍》的表格里，`<button open-type="chooseAvatar">` 和 `<input type="nickname">` 明确对应**「收集你的昵称、头像」**这一项。[来源：微信开放文档 小程序用户隐私保护指引内容介绍](https://developers.weixin.qq.com/miniprogram/dev/framework/user-privacy/miniprogram-intro.html) 没在后台声明就直接调用，会遇到 `api scope is not declared in the privacy agreement`（错误码 `112`，补充声明后 5 分钟生效）；如果在提审时误勾了未采集隐私，还会被禁掉接口（`appid privacy api banned`）。[来源：微信开放文档 小程序隐私协议开发指南](https://developers.weixin.qq.com/miniprogram/dev/framework/user-privacy/PrivacyAuthorize.html)

后台具体去哪里填、现网和提审入口怎么区分，直接按 [小程序用户隐私保护指引怎么填：按实际功能写用途，分清现网和提审入口](/articles/miniprogram-privacy-guide/) 操作即可。

## <span class="role-tag check">✅ 你来验收</span> 小程序获取用户头像全是灰色，改完后怎么用手机分步验收？

改完后一定要用真机测试，不能只看电脑上的开发者工具。

微信官方在《头像昵称填写》文档里专门提醒：在开发者工具上，`input` 是用网页组件模拟的，部分情况下不能很好地还原真机表现，涉及原生组件时尽量在真机上调试。[来源：微信开放文档 头像昵称填写](https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/userProfile.html)

你可以按下面 5 步在自己的手机上亲自验一遍：

1. **先验不填资料能不能用**：打开刚编译的开发版或体验版，不点设置头像昵称，直接去用你的核心功能，确认不会卡在登录弹窗上。
2. **再验隐私提示的同意和拒绝**：在开发者工具里「清除模拟器缓存-清除授权数据」（或从「微信下拉-最近-最近使用的小程序」中删除该小程序）后重新进入，触发项目接入的隐私授权检查（如 `wx.requirePrivacyAuthorize` 或已声明的隐私接口调用）查看是否弹出隐私提示；注意用户未同意隐私协议时，直接聚焦 `<input type="nickname">` 不会触发 `onNeedPrivacyAuthorization` 事件，而是直接降级为 `<input type="text">`。先点一次拒绝，确认页面有提示且不会卡死（注意官方隐私弹窗在用户拒绝后不足 10 秒内再次调用隐私相关接口时不会重复弹窗，而是直接返回拒绝报错），再按引导同意后继续选头像和填昵称。[来源：微信开放文档 小程序隐私协议开发指南](https://developers.weixin.qq.com/miniprogram/dev/framework/user-privacy/PrivacyAuthorize.html)
3. **验选头像**：点击头像按钮，分别试一次“使用微信头像”和“从相册选择”，看页面上能不能正常替换显示。
4. **验填昵称**：点击昵称输入框，看键盘上方有没有弹出微信昵称推荐；点一下自动填入，再点提交按钮，看资料有没有保存成功。
5. **验保存和重新进入后的显示**：提交保存后把小程序彻底关掉，重新打开进入个人资料页，确认刚才保存的头像和昵称依然能从服务端正常加载并显示。

如果真机测试时遇到一大串看不懂的英文报错，先把报错原文和你的操作步骤复制下来，按 [看不懂报错怎么问 AI：照着整理错误原文和操作过程](/articles/ai-error-messages/) 的方法丢回给 AI 定位，让它只修那一处，别整页重写。
