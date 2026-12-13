---
title: 域名状态显示clientHold无法解析怎么办：查清实名与邮箱锁定并解锁
description: 域名加了解析仍打不开且状态显示 clientHold，说明注册商暂停了解析，改 DNS 记录没用。先用 WHOIS 查状态和到期日，再登录注册商控制台与通知排查未实名、邮箱未验证、过期或违规，按对应方式解锁或续费整改。
intent: 域名买了也加了解析记录却一直打不开，查询状态显示 clientHold，想分清注册商实名或邮箱验证锁定与 DNS 解析的区别，在注册商处完成解锁并恢复访问
keyword: 域名状态显示clientHold无法解析怎么办
covers:
  - 域名解析设好了但因为未实名打不开怎么办
  - 域名实名审核未通过导致网站不能访问怎么处理
  - 新买域名邮箱没验证被暂停解析怎么恢复
  - 域名被clientHold锁定在DNS控制台修改有用吗
stage: domain
kind: question
platforms: [web, miniprogram, app]
topics: [debug]
date: 2026-12-13
answer: 域名状态显示 clientHold，说明注册商暂停了你的域名解析，去 DNS 控制台反复改 A 记录或 CNAME 没用。常见原因有四种：未完成实名认证或信息不完整、持有人邮箱未验证（含误用公共模板邮箱）、域名已过期，或违规与争议。先用 WHOIS 确认是否被锁定及到期日，再登录注册商控制台与通知查清原因，按情况补实名（通过后一般 1～2 个工作日解锁）、完成邮箱验证、续费或整改后联系售后申请解锁。
steps:
  - who: ai
    text: 用公开 WHOIS 和 DNS 查询确认域名是否处于 clientHold 或 serverHold 状态
  - who: me
    text: 登录买域名的注册商控制台，对照状态提示查清锁定原因
  - who: ai
    text: 如有实名驳回或违规提示，脱敏后交给 AI 翻译原因并列出要改的字段
  - who: me
    text: 在注册商控制台完成实名模板关联、邮箱验证链接点击、续费或联系售后
  - who: check
    text: 等状态恢复正常后，用电脑和手机流量分别验证网页或接口能否正常打开
handoff:
  prepare:
    - 打不开的完整域名（例如 example.com）和当前使用的产品形态（网站、小程序或 App 接口域名）
    - 买域名的注册商名称（如阿里云、腾讯云、Cloudflare）以及解析服务商名称
    - 注册商控制台域名「基本信息」或实名页面截图（遮住身份证号、手机号和账号信息）
    - 实名审核失败提示、邮箱退信或违规站内信原文（先去掉个人敏感信息）
  prompts:
    - title: 让 AI 分清是锁定问题还是 DNS 解析问题
      text: |-
        我买了一个域名 [你的域名]，用来做 [网站 / 小程序或 App 的后端接口]。
        我已经在 [解析服务商名称] 加了解析记录，但一直打不开，报错是 [页面或请求现象]。
        请帮我只读核查两件事，不要修改任何项目代码，也不需要我的账号密码：
        1. 查询这个域名的公开 WHOIS 状态，看有没有出现 clientHold、serverHold 或其他限制状态，说明它们是什么意思；
        2. 查询这个域名的实际 DNS 解析记录，对比我的目标地址 [服务器公网 IP 或目标域名]，判断当前卡在「注册商/注册局锁定」还是「DNS 记录没配对」。
        最后告诉我接下来我自己要去注册商控制台看哪几项。
    - title: 实名被驳回时让 AI 帮你逐项核对
      text: |-
        我的域名 [你的域名] 因为实名问题被暂停解析。注册商提示的失败原因是：
        [原样粘贴控制台的驳回提示，遮住证件号和姓名]
        请用大白话告诉我：
        1. 是证件图片规格问题、填写字段与证件不一致，还是新办证件还没同步；
        2. 我重新提交时要注意哪些坑，才能一次通过；
        3. 如果控制台还提示「信息模板」或「安全锁」，具体要先处理哪一步。
humanOnly:
  - text: 登录域名注册商控制台，查看真实的域名状态、到期时间与站内信通知
  - text: 拍摄并上传本人身份证或营业执照原件彩色图片，创建或修改信息模板并关联到域名
  - text: 登录注册邮箱点击验证链接，或在控制台改用自己能正常收信的邮箱完成验证
  - text: 域名过期时在控制台完成续费；涉及安全锁阻挡过户时先暂时关闭禁止转移锁和禁止更新锁，提交后再重新开启
  - text: 超过恢复等待时间仍未解锁，或涉及合规/纠纷通知时，通过注册商官方售后渠道（如阿里云「智能在线」）联系客服
verify:
  - 在域名注册商控制台或 WHOIS 中确认 clientHold、serverHold 状态已消失，域名状态恢复正常
  - 请 AI 再次查询该域名的 DNS 记录，确认能稳定返回预期的服务器公网 IP 或目标域名
  - 用电脑和手机移动网络分别打开网页，或在小程序/App 开发预览里测试接口域名，确认访问正常
troubleshoot:
  - symptom: 已经完成信息模板实名，但域名还是显示未实名或被暂停解析
    cause: 信息模板实名成功和域名实名认证是两步，没有把模板关联到具体域名，或刚关联还在审核中
    say: 我的信息模板已经实名成功了，但域名控制台里这个域名状态还是未实名或锁定，帮我对照阿里云的「信息模板关联域名」步骤检查我还缺哪一步。
    link: domain-register
  - symptom: clientHold 已经解除，但域名还是打不开网站
    cause: 域名解锁后，可能是 DNS 解析记录本身填错、DNS 服务器未指向当前解析商，或内地服务器还没完成 ICP 备案
    say: 我的域名状态已经恢复正常，不再显示 clientHold，但网页还是打不开，帮我排查现在的 DNS 解析记录、DNS 服务器设置以及是否还卡在网站配置或备案。
    link: domain-dns-setup
  - symptom: 实名和解锁都完成后，提交内地服务器备案还是报错不一致
    cause: 域名实名或过户刚通过，信息同步到工信部和通信管理局系统通常需要 2～3 天
    say: 我的域名刚完成实名或过户解锁，现在提交 ICP 备案提示信息不一致或未同步，帮我核对实名主体、证件号与等待时间。
    link: icp-filing-process
boundaries:
  - 不要把域名注册商的登录密码、手机短信验证码或账号密钥发给 AI
  - 不要让 AI 替你上传身份证照片、营业执照或代办过户操作
  - 不要因为打不开就反复删除重建 DNS 解析记录，锁定状态下改 DNS 不会生效
  - 不要使用来源不明的公共邮箱或他人身份信息给域名做实名认证
aiRun: true
sources:
  - title: 阿里云：解除域名锁定状态Clienthold、Serverhold
    url: https://help.aliyun.com/zh/dws/support/how-to-unlock-a-domain-name-that-is-in-the-serverhold-or-clienthold-state
  - title: 阿里云：实名认证相关FAQ
    url: https://help.aliyun.com/zh/dws/support/real-name-authentication-faq/
  - title: 阿里云：如何完成域名实名认证
    url: https://help.aliyun.com/zh/dws/user-guide/how-to-complete-domain-name-authentication
  - title: 阿里云：WHOIS查询详情
    url: https://help.aliyun.com/zh/dws/user-guide/whois-lookup-1
  - title: DNSPod：解析生效相关
    url: https://docs.dnspod.cn/dns/help-dns-effect/
  - title: Cloudflare：Registrar FAQ
    url: https://developers.cloudflare.com/registrar/faq/
  - title: Cloudflare：Registrant contact updates
    url: https://developers.cloudflare.com/registrar/account-options/domain-contact-updates/
  - title: ICANN：EPP Status Codes
    url: https://www.icann.org/resources/pages/epp-status-codes-2014-06-16-en
  - title: ICANN：About Verification of Contact Information
    url: https://www.icann.org/resources/pages/contact-verification-2013-05-03-en
reviewed: 2026-12-13
faq:
  - q: 域名被 clientHold 锁定了，在 DNS 控制台改 A 记录或换 TTL 有用吗？
    a: 没用。ICANN 的状态码说明写明，clientHold 是注册商通知注册局「不在 DNS 中激活该域名」。只要这把锁没解开，你在 DNSPod 或其他 DNS 控制台怎么改记录、怎么刷新缓存，外网都解析不到你的服务器。
  - q: 阿里云控制台提示用了公共邮箱 zyhl-admin@list.alibaba-inc.com 被锁定怎么办？
    a: 按阿里云文档说明，这类情况不能只验证外部邮箱，要在域名「基本信息」页点「更改（过户）」，选「快速过户」，勾选一个已经完成实名认证和邮箱验证的信息模板并提交，完成后等待状态恢复。
  - q: 邮箱验证一直收不到邮件，特别是 QQ 邮箱，怎么处理？
    a: 先检查垃圾箱、全部邮件分类和拒收/白名单设置。阿里云的实名认证 FAQ 明确提醒，QQ 邮箱可能无法接收到系统发送的验证邮件，建议更换其他常用邮箱重新提交验证。
  - q: 解锁 clientHold 后多久能恢复访问？
    a: 看触发原因。阿里云文档说明，完成持有人邮箱验证后邮箱即刻通过并自动解除锁定；因未实名认证被锁定的，实名审核通过后一般 1～2 个工作日左右解锁；通过过户处理的，数据同步一般需要等待 2～3 天；因过期续费恢复的，DNSPod 文档说明解析会在 0～48 小时内恢复。
  - q: clientHold 状态下能把域名转移到别的注册商吗？
    a: clientHold 限制的是域名在 DNS 中的解析，本身不是禁止转移状态码；ICANN 状态码说明中禁止转移注册商的是 clientTransferProhibited 和 serverTransferProhibited。不过阿里云文档提到过域名在转入阿里云前已被原注册商设为 clientHold 的情况，转入后仍需按要求提交材料解锁；Cloudflare 的 Registrar FAQ 也提示，如果账户邮箱未验证，发起域名转移可能会遇到问题，建议先按原注册商要求处理。
stuckNext: 域名解除锁定并能正常解析后，下一步是核对正式的解析记录与 HTTPS，或准备内地服务器的 ICP 备案
next: domain-dns-setup
sample: false
---

> 本文以 ICANN 域名状态码规范及阿里云、DNSPod、Cloudflare 截至 2026 年的官方帮助文档为准。各注册商控制台按钮名称和审核进度会有差异，**实际操作以你购买域名的注册商控制台提示为准**。

## <span class="role-tag me">🧑 你来做</span> 先分清：这是「注册商暂停解析」，不是 DNS 记录填错了

很多人买了域名，也在控制台加上了 A 记录或 CNAME，结果网站打不开，小程序和 App 连自己的后端接口域名也一直报超时或找不到地址，就开始反复删掉重加解析记录。

先用公开的 **WHOIS**（域名登记信息查询）看一眼域名状态。在标准域名状态里，最容易让人白忙活的就是 **`clientHold`** 和 **`serverHold`**。根据 ICANN 的 EPP 状态码说明，这两个状态的共同结果是：**注册局不会在 DNS（域名系统）里激活你的域名，域名会被暂停解析。** 只要有这两个状态之一，你的网站和接口都无法访问。[ICANN：EPP Status Codes](https://www.icann.org/resources/pages/epp-status-codes-2014-06-16-en)

| 状态或问题 | 谁设置的 | 它意味着什么 | 去 DNS 控制台改 A 记录有用吗 |
| --- | --- | --- | --- |
| `clientHold` | 域名注册商（你买域名的平台，如阿里云、腾讯云、Cloudflare） | 注册商因未实名、邮箱未验证、过期或违规等原因暂停解析 | **没用**，必须先在注册商处解锁 |
| `serverHold` | 域名注册局（顶级域管理机构，如管理 `.cn` 的 CNNIC） | 注册局暂停解析，国内域名常见于未在规定时间内通过实名或命名审核 | **没用**，需先通过注册商完成实名或向注册局申诉 |
| DNS 记录配置错误 | 你自己或解析服务商 | 域名本身状态正常（`ok`），只是指向的 IP 或目标域名不对，或 DNS 服务器没指对 | **有用**，在生效的 DNS 控制台修改即可 |

如果你连在哪里买域名、在哪里改解析还没分清，可以先对照 [域名在哪里购买：第一次买域名，选哪家、选什么后缀、怎么实名](/articles/domain-register/) 和 [域名解析怎么设置：让 AI 列出 A 记录填法，排查域名打不开的原因](/articles/domain-dns-setup/)。下面我们只解决已经确认遇到 `clientHold` 的情况。

## <span class="role-tag ai">🤖 交给 AI</span> 先查清到底卡在哪一关

在 Claude 或 Codex 里打开你正在做的产品项目（如果还没有项目文件夹，新建一个空白文件夹说明产品用途即可），把你的域名和注册商名称发给它，使用上面的提示词做一次只读核查。

AI 能替你做的是：
- 查公开 WHOIS 状态，告诉你域名当前是不是 `clientHold`、`serverHold` 还是正常；
- 查公开 DNS 解析结果，区分「域名被锁所以全网无解析」和「域名正常但记录填错了」；
- 帮你把控制台里晦涩的实名驳回提示、合规邮件翻译成大白话，列出具体要修改哪一项。

AI 不能替你做的是登录注册商账号、传身份证、点邮箱验证链接或付款续费。这些动作必须由你本人完成。

## 为什么会显示 clientHold？对照排查 4 类原因

登录你买域名的**注册商控制台**，点进这个域名的详情或「基本信息」页面，通常能看到一条明确的提示。不同原因对应不同的解锁路数：

### 1. 域名未完成实名认证，或实名信息不完整

根据阿里云文档，所有新注册域名都必须在注册成功后 **5 天内**提交实名资料审核，逾期未完成实名会被暂停解析；如果域名实名信息不完整或未认证，也可能被注册商设为 `clientHold`。[阿里云：WHOIS查询详情](https://help.aliyun.com/zh/dws/user-guide/whois-lookup-1) [阿里云：解除域名锁定状态Clienthold、Serverhold](https://help.aliyun.com/zh/dws/support/how-to-unlock-a-domain-name-that-is-in-the-serverhold-or-clienthold-state)

**怎么判断自己是不是这一类：**
- 在控制台域名列表里，看域名状态是不是写着「未实名认证」或「审核失败」；
- 或者看「基本信息」里的实名资料是否有缺失项。

**怎么处理（以阿里云为例，实名本身不收费）：**
1. **已有通过实名的信息模板**：很多人以为「信息模板实名成功」就等于域名实名了，其实这是两步。你还要点进目标域名，在「域名持有者实名认证 > 快速认证」里把已通过认证的模板**关联**到这个域名，或者在「基本信息」点「更改（过户）」选「快速过户」关联模板。[阿里云：如何完成域名实名认证](https://help.aliyun.com/zh/dws/user-guide/how-to-complete-domain-name-authentication)
2. **还没有信息模板**：先新建个人或企业信息模板并上传证件等待审核。信息模板和域名关联后的实名审核，阿里云写明通常需要 **1 个工作日**，部分情况 **3～5 个工作日**。
3. **遇到安全锁拦路**：如果提交过户或实名修改时提示「域名有信息安全锁」，按阿里云 FAQ 的指引，在域名「安全设置」里暂时关闭「禁止转移锁」和「禁止更新锁」，提交成功后再重新开启。[阿里云：实名认证相关FAQ](https://help.aliyun.com/zh/dws/support/real-name-authentication-faq/)

### 2. 域名实名审核未通过，网站一直不能访问

如果系统提示实名审核失败，对照阿里云《实名认证相关FAQ》里最常见的几类驳回原因逐项改好再重交：

| 常见驳回提示 | 通常是哪里出了问题 | 怎么改 |
| --- | --- | --- |
| 注册者证件不清晰、不完整或有水印 | 拍成了黑白件、复印件、电子身份证，或者缺少证件边框、加了水印 | 重新拍**实体证件原件**的彩色照片或扫描件，确保四个边角完整、无遮挡和水印，格式为 JPG、JPEG、PNG、BMP、HEIC 或 WebP，大小在 **55 KB～5 MB** 之间 |
| 证件电子信息核验不合格 / 信息不一致 | 填的姓名、单位名称、证件类型或证件号和证件对不上 | 核对名称（含括号全半角、圆点 `·`）与证件完全一致；留意数字 `0` 和字母 `O`、`1` 和 `I`、`8` 和 `B` 不要写混；企业选「工商营业执照」并填 18 位统一社会信用代码（不含副本号） |
| 不在实名库中 / 新颁发证件失败 | 刚拿到新身份证或新营业执照，数据还没同步到核验库 | 阿里云文档写明审核机构核验新颁发证件至少需要 **7～10 个自然日**，等满天数后再重新提交 |
| 联系人信息参数错误 | 国家代码填错了 | 中国内地国家代码填 `86`，不要把国内城市区号填进国家代码栏 |

实名审核通过后，阿里云文档说明域名一般会在 **1～2 个工作日**左右自动解锁；如果是通过「域名过户」来修正实名信息的，数据同步到注册商需要等待 **2～3 天**。[阿里云：解除域名锁定状态Clienthold、Serverhold](https://help.aliyun.com/zh/dws/support/how-to-unlock-a-domain-name-that-is-in-the-serverhold-or-clienthold-state)

### 3. 新买域名没验证邮箱，或误用了公共邮箱模板

按照 ICANN 的《2013 注册商委任协议》（RAA）规定，注册商需要校验并核实特定的 Whois 联系信息字段（可能通过电话、电子邮件或邮政信函联系你），对未按时完成核验的域名必须暂停或删除（suspend or delete）。[ICANN：About Verification of Contact Information](https://www.icann.org/resources/pages/contact-verification-2013-05-03-en)

日常最常撞上的是持有人邮箱未验证导致域名被暂停解析，不同注册商的解决路径不同，照你买域名的平台做：

- **阿里云（用自己的邮箱但「验证未通过」）**：登录阿里云域名控制台，在域名「基本信息」页点击「验证未通过」（或登录「控制台邮箱验证」页面），输入自己的常用邮箱提交，然后登录邮箱在 **3 天内**点击验证链接。点击后邮箱即刻通过验证，域名会自动解除 `clientHold`。如果一直收不到验证邮件，排查垃圾箱和拒收设置；阿里云 FAQ 特别提醒 **QQ 邮箱可能无法收到系统验证邮件**，遇到收不到时直接换一个邮箱验证。[阿里云：实名认证相关FAQ](https://help.aliyun.com/zh/dws/support/real-name-authentication-faq/)
- **阿里云（误用了公共邮箱 `zyhl-admin@list.alibaba-inc.com`）**：不要只点外部邮箱验证，要在域名「基本信息」页点击「更改（过户）」，选择「快速过户」，勾选一个**已完成实名认证和邮箱验证**的个人/企业信息模板提交。[阿里云：解除域名锁定状态Clienthold、Serverhold](https://help.aliyun.com/zh/dws/support/how-to-unlock-a-domain-name-that-is-in-the-serverhold-or-clienthold-state)
- **Cloudflare Registrar（海外注册商）**：Cloudflare 文档说明，如果注册人邮箱未验证或链接过期，注册商会被要求锁定域名，Cloudflare 还会临时把域名的名称服务器替换为停放（parking）服务器。解决办法是进入 **Manage Domains > 对应域名 > Contacts** 确认邮箱地址无误，再到邮箱验证设置里重发验证邮件（记得翻垃圾箱和推广文件夹）；点开邮件里的验证链接后，名称服务器会自动恢复。[Cloudflare：Registrar FAQ](https://developers.cloudflare.com/registrar/faq/)

另外提醒一句：在 Cloudflare 修改注册人的姓名、组织或邮箱时，Cloudflare 会发确认邮件，**7 天内**不确认会自动取消；改邮箱时**新旧两个邮箱都要点击确认**，且默认会触发 **60 天**禁止转出锁（原注册人确认页面里可以勾选不应用 60 天锁）。[Cloudflare：Registrant contact updates](https://developers.cloudflare.com/registrar/account-options/domain-contact-updates/)

### 4. 域名过期、违规或转入前已被锁定

如果实名和邮箱都显示正常，但还是 `clientHold`，按这三项排查：
- **域名已过期**：看控制台和 WHOIS 里的到期时间。DNSPod 文档说明，到期续费成功后解析将在 **0～48 小时**内恢复正常；Cloudflare 文档说明过期第 **1～30 天**为宽限期（仍可正常解析），第 **31～40 天**为暂停期（会显示停放暂停页），第 **41～70 天**进入高价赎回期，第 **71～75 天**进入待删除期，所以越早续费越省钱。[DNSPod：解析生效相关](https://docs.dnspod.cn/dns/help-dns-effect/) [Cloudflare：Registrar FAQ](https://developers.cloudflare.com/registrar/faq/)
- **收到违规或整改通知**：检查注册商账号的站内信、短信和邮箱。如果因网站存在违法违规信息被暂停解析，按阿里云文档说明，需按要求删除网站的违法违规信息，并承诺加强网站信息安全管理，完成整改后通过「智能在线」联系阿里云售后申请解锁域名。
- **在转入阿里云之前已经被锁定**：如果域名在转入阿里云前就已经处于 `clientHold` 或 `clientUpdateProhibited` 等状态，则可能被原注册商锁定，需要按照阿里云文档和控制台要求提交相关材料进行解锁。[阿里云：解除域名锁定状态Clienthold、Serverhold](https://help.aliyun.com/zh/dws/support/how-to-unlock-a-domain-name-that-is-in-the-serverhold-or-clienthold-state)

## 解锁之后还要检查什么？

看到 `clientHold` 消失、域名状态恢复正常后，别急着以为产品已经上线：

1. **重新核对解析是否指向你的服务器**：在等待解锁期间如果你动过 DNS 记录，解锁后让 AI 查一次实际的 A 记录或 CNAME，确认指向正确。
2. **用中国内地服务器还要记得 ICP 备案**：实名解锁只是让域名允许被解析；服务器放在中国内地时，还必须先完成备案才能对外开放访问。刚完成实名认证或过户的域名，信息同步到工信部备案系统需要 **2～3 天**，等够时间再按 [ICP 备案流程：个人网站首次域名备案 5 步与材料](/articles/icp-filing-process/) 提交申请。
3. **验证全部终端入口**：网页端分别测带 `www` 和不带 `www` 的网址；小程序和 App 端测试接口域名在真机移动网络下是否正常返回。
