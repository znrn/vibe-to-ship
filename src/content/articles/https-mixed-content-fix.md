---
title: HTTPS网站图片或接口报Mixed Content怎么办：改协议或转发
description: 网站配上 HTTPS 后图片不显示或接口被拦截，多因页面仍请求 http 资源。先在浏览器找出报错地址，再分清资源归属让 Claude / Codex 改为 HTTPS、相对路径或由自有服务转发，并回原页面验收。
intent: 网站已配上 HTTPS 小锁，但部分图片显示不出来或接口请求被浏览器拦截，控制台报 Mixed Content 混合内容，想让 AI 统一改为 HTTPS 或代理路径并验收
keyword: HTTPS网站图片或接口报Mixed Content怎么办
covers:
  - 网站开启HTTPS后部分图片加载不出来怎么办
  - HTTPS网页请求HTTP接口被浏览器拦截怎么改
  - 控制台报blocked mixed content怎么让AI修复
  - 旧图床或第三方接口只有HTTP怎么在HTTPS网站使用
stage: deploy
kind: question
platforms: [web]
topics: [debug]
date: 2026-12-12
reviewed: 2026-12-12
answer: 网站开了 HTTPS 仍报 Mixed Content，是因为页面里夹着 http:// 图片或接口请求。浏览器会尝试把部分图片升为 HTTPS（不支持就裂图），而脚本和 fetch 接口会被直接拦截。把报错和项目交给 Claude / Codex：先找全 http 地址，自己的资源改相对路径、HTTPS 或自有转发；第三方先测能否用 HTTPS，仅支持 HTTP 的图片合规转存，接口评估后端转发，最后回原页验收。
steps:
  - who: me
    text: 在浏览器开发者工具找出报 Mixed Content 的页面、报错文字和所有 http 地址
  - who: me
    text: 分清这些地址属于自己的网站、支持 HTTPS 的第三方，还是只有 HTTP 的旧服务
  - who: ai
    text: 让 AI 在代码和配置里找出全部 http 引用，按归属改成相对路径、HTTPS 或自有转发路径
  - who: me
    text: 检查数据库或后台里历史保存的 http 图片链接，必要时确认替换或重传范围
  - who: check
    text: 回到原网址打开控制台重新走一遍加载图片、登录和提交功能，确认不再拦截
handoff:
  prepare:
    - 原项目文件夹、部署方式（如自己服务器加 Nginx、Vercel 或其他托管平台）
    - 出错的完整 HTTPS 网址，以及在哪些页面、做什么操作时出现异常
    - 浏览器 Issues 面板、Console（控制台）或 Network（网络）里列出的 http 资源和报错原文（遮掉个人资料与令牌）
    - 用新标签页试过把报错地址改成 https:// 后的结果：能打开还是打不开
    - 涉及旧图床或第三方服务时，说明资源归谁所有、能否更换或是否允许转存
  prompts:
    - title: 先查清所有 http 引用，再按归属统一修复
      text: |-
        我不会编程，用 AI 做的网站已经配上 HTTPS，但页面加载或操作时出现 Mixed Content（混合内容）问题。
        项目位置：[文件夹路径]；部署方式：[Nginx 服务器/Vercel/其他/不知道]。
        出错网址：[HTTPS 网址]；触发操作：[打开首页/查看列表/点击提交等]。
        浏览器报错与受影响地址：[附上已脱敏的 Console / Issues / Network 记录]。
        第三方地址改 https:// 测试结果：[能打开/打不开/还不清楚]。
        请先只读检查，不要修改线上服务、不读取密钥、不提交 Git、不部署。
        1. 在整个项目（代码、环境变量、静态模板、配置）里搜索所有硬编码的 http:// 引用，区分开页面跳转链接（<a>）和真正被加载的图片、脚本、样式、字体、iframe 与 fetch/XHR 接口请求。
        2. 把这些地址按归属分成三类：我自己的域名或服务器、支持 HTTPS 的第三方、确实不支持 HTTPS 的第三方或 IP 地址。
        3. 给出最小修复方案：我自己的资源尽量改用相对路径或 HTTPS；若是自己的后端 HTTP 服务或 IP 端口，优先评估绑上有效 HTTPS 域名，或由同源的 Nginx proxy_pass 等自有网关路径转发（后端已有 https:// 域名且前端托管在 Vercel 时，也可用 Vercel rewrites 做同域转发）；第三方支持 HTTPS 的改成 https://；确实只有 HTTP 的旧资源，分别列出替换、合规转存或由自有后端转发的方案和限制。
        4. 不要用关闭浏览器安全检查、取消 HTTPS、或直接套用 upgrade-insecure-requests 来掩盖目标不支持 HTTPS 的问题。
        经我确认方案后完成本地修改，说明改了哪些文件、是否需要同步处理数据库里的历史 http 链接，以及正式环境怎么验证。
humanOnly:
  - text: 用浏览器在新标签页打开报错的 http 图片或资源，把地址手动改成 https://，确认第三方到底支不支持 HTTPS
  - text: 确认旧图床图片或第三方内容是否允许下载转存到自己的空间，不搬运无权使用的素材
  - text: 如果网站后台或数据库里存了以前上传的 http:// 图片网址，核对 AI 给出的清理范围后再决定替换或重传
  - text: 需要修改托管平台转发规则、Cloudflare 设置或重新部署上线时，由你登录控制台核对后执行
verify:
  - 用正常浏览器打开原 HTTPS 网址（未关闭任何安全限制），地址栏保持安全小锁状态
  - 打开 Chrome 开发者工具的 Issues 面板，确认不再出现 Mixed content 提示；在 Network 筛选 scheme:http 与 mixed-content:all 结果为空
  - 不仅看首页，把列表页、详情页、弹窗图片以及登录后才能进入的页面都点开检查一遍
  - 原来被拦截的接口操作（如查询、登录、上传、提交）能拿到真实数据并保存成功，不只是控制台没了红字
  - 分别在本地预览和正式 HTTPS 网址复测；只在本地通过时，不要当作线上已经修好
troubleshoot:
  - symptom: 代码里已经改了，数据库或文章里的老图片还是显示不出来
    cause: 旧内容或上传记录在数据库里保存了带 http:// 的完整地址，只改前端模板不会动到历史数据
    say: 请检查数据库字段、富文本内容或接口返回的数据里，是不是还存着 http:// 图片网址；先列出受影响数量和备份方案，我确认后再处理。
  - symptom: 开了 Cloudflare Automatic HTTPS Rewrites 或加了 upgrade-insecure-requests，还是加载失败
    cause: upgrade-insecure-requests 把请求改写为 https:// 后，若原服务不支持 HTTPS 会直接请求失败且不退回 HTTP；Cloudflare Automatic HTTPS Rewrites 在目标不支持 HTTPS 时不会改写，且由 JS/CSS 加载的资源及不在规则列表里的被动内容也不会被改写
    say: 请核对这个地址本身是否真的支持 HTTPS，不要再只靠自动升级标头硬顶；如果它只支持 HTTP，请给出替换、转存或自有转发方案。
  - symptom: 以前接口报 Mixed Content，改成 https:// 后又报 CORS 跨域错误
    cause: 请求不再在协议层被拦截后，浏览器开始按跨源规则检查接口响应头
    say: 接口已经改用 HTTPS，现在出现新的跨域报错：[脱敏报错原文]。请按同源代理或服务端允许来源排查，不要改回 HTTP。
    link: cors-error-fix
  - symptom: 自己的接口改成 https:// 后提示证书无效或连接失败
    cause: 接口所在域名或端口还没有配好有效的 HTTPS 证书
    say: 请检查这个接口域名和端口的证书配置与监听状态，确认是否缺少有效证书，先给出原因不要忽略证书错误。
    link: free-ssl-https
boundaries:
  - 不把关闭浏览器混合内容拦截、降低安全设置或让用户改浏览器选项当作产品解决方案
  - 不在前端网页代码里直接写 http://IP:端口 请求后端接口
  - 不使用来路不明的公共免费代理去转发自己的业务接口和用户数据
  - 不在未核实授权的情况下批量爬取并转存第三方网站的图片或文件
  - 不把本地预览（localhost）能访问当作正式 HTTPS 网站已经没有混合内容
sources:
  - title: MDN：Mixed content
    url: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content
  - title: "MDN：Content-Security-Policy: upgrade-insecure-requests directive"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/upgrade-insecure-requests
  - title: web.dev：What is mixed content?
    url: https://web.dev/articles/what-is-mixed-content
  - title: web.dev：Fixing mixed content
    url: https://web.dev/articles/fixing-mixed-content
  - title: "Chrome：Issues: Find and fix problems"
    url: https://developer.chrome.com/docs/devtools/issues
  - title: Chrome：Network features reference
    url: https://developer.chrome.com/docs/devtools/network/reference
  - title: Chrome：Console features reference
    url: https://developer.chrome.com/docs/devtools/console/reference
  - title: Cloudflare：Automatic HTTPS Rewrites
    url: https://developers.cloudflare.com/ssl/edge-certificates/additional-options/automatic-https-rewrites/
  - title: NGINX：Beginner’s Guide
    url: https://nginx.org/en/docs/beginners_guide.html
  - title: Vercel：Rewrites on Vercel
    url: https://vercel.com/docs/rewrites
faq:
  - q: 网站开启 HTTPS 后部分图片加载不出来，为什么有的图能显示有的图不行？
    a: 现代浏览器会自动把通过 img src 等加载的 http 图片尝试升级成 https 请求；支持 HTTPS 的图床升级后就能显示，不支持 HTTPS 的服务器升级后会直接加载失败。此外，用 IP 地址写的图片链接或 srcset、picture 标签里的 http 地址也会被直接拦截。
  - q: HTTPS 网页请求 HTTP 接口被浏览器拦截，为什么本地预览时好好的？
    a: MDN 说明混合内容只在安全上下文（如 https:// 页面）加载非安全来源（普通 http://）时触发：如果你本地是用普通 http:// 页面测 http:// 接口，两边都不是安全来源，浏览器不会按混合内容拦截；或者本地调用的是 http://localhost、http://127.0.0.1 这类被视为安全来源的回环地址，而上线后换成了没配 HTTPS 的公网 http:// 地址或 IP，在 https:// 网页里就会被直接挡掉。
  - q: 控制台报 blocked mixed content，能不能只在网页加一行 upgrade-insecure-requests 解决？
    a: 这条 CSP 指令只适合在大量旧页面改造期间帮浏览器把 http 请求提前改写成 https。MDN 和 web.dev 都明确指出，如果目标服务器本身不支持 HTTPS，改写后的请求依然会失败，不会退回 HTTP，所以仍要核实并处理不支持 HTTPS 的资源。
  - q: 旧图床或第三方接口确实只有 HTTP，怎么在 HTTPS 网站里用？
    a: 图片等静态资源在有使用授权的前提下，可以改换支持 HTTPS 的托管位置，或下载放到你自己的 HTTPS 网站上；确实只有 HTTP 的第三方接口，不能由浏览器直接请求，需要评估让 AI 通过你自己的后端或托管网关转发，或换用支持 HTTPS 的服务。
  - q: 普通超链接写成 http:// 会触发 Mixed Content 吗？
    a: 通常用于跳转到别的页面的 a 标签 href 不会触发混合内容错误。但 web.dev 提醒两类例外：某些图片画廊脚本会把 a 标签里的 http 地址直接加载到当前页面弹窗里；MDN 也提到带 download 属性的 http 下载链接（混合下载）默认会被浏览器拦截。
stuckNext: 如果改为 HTTPS 后接口开始报跨域或证书错误，先按对应报错修通接口配置，再回来把所有页面走一遍
next: cors-error-fix
aiRun: true
sample: false
---

> 本文依据 MDN、web.dev、Chrome DevTools、Cloudflare、NGINX 与 Vercel 官方文档整理。不同浏览器对混合内容的提示位置略有差异，实际拦截与升级行为以你面向用户的浏览器当前表现为准。

## <span class="role-tag me">🧑 你来做</span> 先分清：图片不显示和接口被拦截，处理思路不一样

网站已经有 HTTPS 小锁，但页面里残缺一块或按钮点不动，先别让 AI 把整个前端推倒重来。**Mixed Content（混合内容）指的是网页本身用 `https://` 打开，但页面里又去加载 `http://` 的资源或接口。**[MDN：Mixed content](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content)

同样是 `http://` 地址，浏览器对不同资源的处理方式不一样，先对照看你遇到的是哪一类：

| 页面现象 | 常见涉及的资源 | 浏览器怎么处理 | 下一步方向 |
| --- | --- | --- | --- |
| 部分图片、音视频加载不出来 | `<img>`、`src` 写的图片、音频、视频 | 浏览器会尝试把 `http://` 自动升级成 `https://`；对方不支持 HTTPS、或者链接写的是 IP 地址、`srcset` / `<picture>` 时就会失败 | 先测对方支不支持 HTTPS；不支持就换托管、合规转存或改路径 |
| 点击登录、查询、提交没反应，控制台红字报错 | `fetch()`、`XMLHttpRequest` 接口、脚本、样式表、`<iframe>`、字体 | 直接拦截（blockable），请求根本发不出去，避免页面被中间篡改 | 自己的接口配 HTTPS 或走同源转发；第三方不支持 HTTPS 时评估后端转发 |
| 下载文件按钮被浏览器警告或拦下 | 带 `download` 属性的 `http://` 下载链接 | 属于混合下载（Mixed downloads），浏览器默认拦截并提醒风险 | 把下载文件改放到 HTTPS 地址或使用相对路径 |

先去浏览器里确认两件事，再交给 AI 改：

1. **是图片/静态文件问题，还是接口问题。**
2. **出问题的 `http://` 地址归谁管**：是你自己的域名或服务器，还是别人家的图床和接口。

## 控制台报 `blocked mixed content`，先用浏览器把地址找全

如果还没配好网站主域名的 HTTPS，先看 [免费SSL证书申请：网站显示「不安全」，让 AI 配上免费证书和自动续期](/articles/free-ssl-https/)。如果主站已经是 `https://` 了，按下面步骤在 Chrome 里把混入的 `http://` 地址一次收集齐：

1. 打开出错的 HTTPS 网页，按 `Control+Shift+J`（Mac 按 `Command+Option+J`）打开开发者工具的 Console 面板。[Chrome：Console features reference](https://developer.chrome.com/docs/devtools/console/reference)
2. 点右上角设置齿轮旁的 **Issues** 图标（或从 More tools 里打开 **Issues** 面板），刷新页面。Chrome 会把 Mixed content 问题归类汇总，并直接在 **AFFECTED RESOURCES** 里列出受影响的资源，点击就能跳到对应请求。[Chrome：Issues: Find and fix problems](https://developer.chrome.com/docs/devtools/issues)
3. 切到 **Network（网络）** 面板刷新页面，在筛选框里输入 `scheme:http` 或 `mixed-content:all`，就能把页面发出的不安全请求和被拦截的混合内容过滤出来。[Chrome：Network features reference](https://developer.chrome.com/docs/devtools/network/reference)
4. 切到 **Console（控制台）** 复制完整的红字或黄字提示。注意 Console 默认在跳转新页面后会清空，可以在控制台设置里勾选 **Preserve Log**，或者把关键页面逐个点一遍保存记录。[web.dev：Fixing mixed content](https://web.dev/articles/fixing-mixed-content)、[Chrome：Console features reference](https://developer.chrome.com/docs/devtools/console/reference)

不知道怎么把大段英文报错整理给 AI，可以直接照着 [看不懂报错怎么问 AI：照着整理错误原文和操作过程](/articles/ai-error-messages/) 的格式发给 Claude / Codex。记住把地址里的密钥、用户令牌先遮掉。

## 网站开启 HTTPS 后部分图片加载不出来怎么办？

图片属于最常见的一类问题，按「先查代码，再查历史内容」的顺序让 AI 处理：

- **自己网站上的图片（Logo、图标、上传目录）**：按照 MDN 和 web.dev 的建议，同域名的资源优先改成**相对路径**（例如把 `http://example.com/logo.png` 改成 `/logo.png`）或直接写成 `https://`。相对路径会自动跟着当前页面的协议走，以后换域名也不容易再出混合内容。[MDN：Mixed content](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content)、[web.dev：Fixing mixed content](https://web.dev/articles/fixing-mixed-content)
- **第三方图床或外部图片**：先由你自己把报错的 `http://` 图片网址复制到浏览器新标签页，手动把开头改成 `https://` 回车试一下。能正常打开，就让 AI 在项目里把这类地址统一改写为 `https://`。[web.dev：Fixing mixed content](https://web.dev/articles/fixing-mixed-content)
- **写成了 IP 地址或 `srcset` / `<picture>` 的图片**：MDN 明确写到，链接主机名是 IP 地址（例如 `http://1.2.3.4/a.png`）或写在 `srcset`、`<picture>` 里的 `http://` 图片，浏览器不会自动升级而是直接拦截。这类不能靠浏览器自己补救，必须换成绑定了 HTTPS 的域名地址或相对路径。[MDN：Mixed content](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content)
- **代码里没搜到，但页面还是裂图**：web.dev 专门提醒，如果你用了内容管理系统或数据库（比如以前发过的文章、商品详情、用户上传记录），`http://` 图片地址可能存在数据库内容里，而不是前端代码文件里。让 AI 先帮你在数据库或接口返回里排查，确认范围后再由你决定批量替换还是重新上传。[web.dev：Fixing mixed content](https://web.dev/articles/fixing-mixed-content)

## HTTPS 网页请求 HTTP 接口被浏览器拦截怎么改？

接口请求（`fetch`、`XMLHttpRequest`）属于可拦截内容，浏览器一旦发现 `https://` 网页去请求 `http://` 接口，会直接拦下来，所以登录、列表查询、提交表单会彻底失效。[MDN：Mixed content](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content)、[web.dev：What is mixed content?](https://web.dev/articles/what-is-mixed-content)

和图片不同，接口常见有两种原因：

1. **自己的后端只跑在 HTTP 端口或公网 IP 上**。例如前端已经通过 `https://yourdomain.com` 打开，但代码里写死了请求 `http://服务器IP:3000/api/...`。**不要在正式网页里直接请求 `http://IP:端口`**。两条正路选一条：
   - **更推荐的做法（同源代理路径）**：让前端统一请求自己域名下的相对路径（例如 `/api/...`），再由你自己的服务端网关把请求转给后端服务。比如自己用服务器部署的，让 AI 在 Nginx 里用 `proxy_pass` 把 `/api/` 转发到本机端口（如 `http://localhost:...`）。这样做浏览器全程只和 `https://yourdomain.com` 通信，既解决 Mixed Content，也顺带减少跨源麻烦。[NGINX：Beginner’s Guide](https://nginx.org/en/docs/beginners_guide.html)
   - **独立接口域名（或 Vercel 同域转发）**：给后端单独配一个子域名（如 `api.yourdomain.com`）并申请有效 SSL 证书，再把前端请求地址改成 `https://api.yourdomain.com`。如果前端托管在 Vercel、又想继续请求同域路径（如 `/api/...`），在后端已有 `https://` 域名后，也可以用 `vercel.json` 的 `rewrites` 把同域路径转发到该 `https://` 接口域名。[Vercel：Rewrites on Vercel](https://vercel.com/docs/rewrites) 配完独立域名后记得顺手检查跨源设置，具体排查见 [CORS 跨域错误怎么解决：把报错交给 AI，改对接口配置](/articles/cors-error-fix/)。
2. **代码或环境变量里留着非回环的 `http://` 测试地址**：按 MDN 的规则，`http://localhost/` 和 `http://127.0.0.1/` 这类本地回环地址本身被视为安全来源，从安全上下文加载它们不会触发混合内容拦截；但如果你在本地普通 `http://` 预览页测接口时两边都不是安全来源，或者上线前把环境变量换成了未配 HTTPS 的公网 `http://` 域名或服务器 IP，一放到正式 `https://` 域名下就会立刻被浏览器拦截。[MDN：Mixed content](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content)

## 旧图床或第三方接口只有 HTTP，怎么在 HTTPS 网站使用？

有时你测过把 `http://` 改成 `https://`，结果打不开或提示证书错误，说明对方服务确实只提供 HTTP。这种情况**没有魔法开关可以“强行让浏览器放行”**，按资源类型这样处理：

- **旧图床里的静态图片、音视频**：按照 web.dev 的建议，如果对方不支持 HTTPS，有三条路：换一个支持 HTTPS 的图片源；在你有合法使用权的前提下，把文件下载下来放到你自己的 HTTPS 网站或对象存储上；如果是非必需素材，直接去掉。[web.dev：Fixing mixed content](https://web.dev/articles/fixing-mixed-content)
- **只有 HTTP 的第三方接口**：浏览器不允许 HTTPS 网页直接调它。如果确实必须对接，让 AI 评估用**你自己的后端服务或同域网关路径**去中转请求：浏览器先把请求发给你的 HTTPS 路径，再由服务端去向第三方取数据并转回前端。上线前要确认两点：第三方服务条款是否允许服务端代转，以及传输的数据是否敏感（因为网关到那家第三方之间仍是 HTTP，敏感凭据不要这样传）。如果只是想图省事找网上的公共代理地址，不要用，用户数据会经过陌生服务器。

顺便避开两个常见的半吊子办法：

- **只靠加 `Content-Security-Policy: upgrade-insecure-requests`**：MDN 和 web.dev 都写得很清楚，这条指令的作用是让浏览器在发请求前把 `http://` 改写成 `https://`；**如果目标服务器根本不支持 HTTPS，改写后的请求依然会失败，不会退回 HTTP**。它适合作为大量旧链接改造期的兜底，不能救活只支持 HTTP 的旧图床，也不会把普通的第三方跳转链接 `<a href="http://...">` 升级。[MDN：upgrade-insecure-requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/upgrade-insecure-requests)、[web.dev：Fixing mixed content](https://web.dev/articles/fixing-mixed-content)
- **只打开 Cloudflare 的 Automatic HTTPS Rewrites**：Cloudflare 官方文档明确指出，这个开关只对**本身支持 HTTPS** 的资源有效；对方不支持 HTTPS 时无法改写，而且由 JavaScript 或 CSS 动态加载的部分 HTTP 资源仍会触发混合内容警告。[Cloudflare：Automatic HTTPS Rewrites](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/automatic-https-rewrites/)

## 改完怎么验收，才算真正修好？

不要只听 AI 说「我已经把 `http://` 都替换了」，一定用正常浏览器回正式网址做下面四步确认：

1. **换页全走一遍**：因为 Console 切页会清空，把首页、商品或内容列表、详情页、需要登录的个人中心都打开看一次，确认没有裂图和报错。[web.dev：Fixing mixed content](https://web.dev/articles/fixing-mixed-content)
2. **看两个面板**：Chrome 开发者工具里，**Issues** 面板里没有 Mixed content；**Network** 面板筛选 `scheme:http` 和 `mixed-content:all` 都没有残留请求。[Chrome：Issues: Find and fix problems](https://developer.chrome.com/docs/devtools/issues)、[Chrome：Network features reference](https://developer.chrome.com/docs/devtools/network/reference)
3. **做一次真实操作**：之前被拦截的查询、登录、上传或表单提交，重新完整走一遍，确认能收到真实返回并保存成功。
4. **注意后续新出现的报错**：如果原来报 Mixed Content 的接口改成 HTTPS 后，控制台变成提示 `CORS` 或证书报错，说明协议拦截这关已经过了，接着去修跨域或证书即可。
