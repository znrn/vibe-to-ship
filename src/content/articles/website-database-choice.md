---
title: 用AI做网站数据库选什么好：本地、SQLite与Supabase怎么选
description: 用AI做网站或应用，别只靠内存假数据或浏览器缓存。单机小工具先用本地存储或SQLite，需登录、跨设备同步选Supabase免费版起步；注意Vercel不能存SQLite文件，Supabase免费版7天无访问会暂停。
intent: 用 AI 做网站或应用时，不知道用户数据该存浏览器本地、SQLite 文件还是云端数据库（如 Supabase），常遇到刷新或部署后数据丢失，想按是否联网、多用户共享和免费额度选好数据底子
keyword: 用AI做网站数据库选什么好
covers:
  - 不会编程做网站数据存Supabase还是本地
  - AI写的网页刷新或换设备数据没了怎么办
  - SQLite和Supabase个人开发用哪个好
  - 做个人小工具一定要接云数据库吗
  - 怎么让AI把Mock假数据改成真实数据库存储
stage: base
kind: question
platforms: [web, app, desktop]
topics: [tools]
date: 2026-12-17
reviewed: 2026-12-17
answer: 选数据库先看「要不要跨设备或多人共享」。只在当前设备或浏览器用的单机工具，先用浏览器本地存储（localStorage 每域上限 5 MiB）或本地 SQLite 文件；需要注册登录、换设备数据都在，直接用 Supabase 免费版（限 2 个活跃项目、每库 500 MB、2 GB 磁盘，7 天无活动会暂停，1 年内可恢复）。注意 Vercel 等无服务器平台不能持久存 SQLite 文件。
steps:
  - who: me
    text: 确定数据要不要联网同步：只留单机用，还是需要登录、换设备和多人共享
  - who: me
    text: 确定部署或运行方式：静态托管、Vercel 等无服务器平台、独立云服务器，还是桌面端
  - who: ai
    text: 打开新建或现有项目，让 Claude / Codex 排查页面里的假数据与当前存储位置，给出迁移方案
  - who: me
    text: 若接 Supabase，亲自注册账号、建项目并把环境变量填进本地与托管平台后台
  - who: check
    text: 分别测试刷新页面、无痕窗口、重新部署或换设备登录，核对数据保留和账号隔离
handoff:
  prepare:
    - 项目所在的本地文件夹位置（新项目就先新建一个空文件夹）
    - 产品形态（网站、App 还是桌面软件）以及部署平台（例如 Cloudflare Pages、Vercel、独立云服务器，或打包成桌面安装包）
    - 要保存哪些数据（用户账号、表单记录、个人设置还是上传的文件）
    - 这些数据是否需要跨设备同步、多人查看，还是只存在用户自己的设备里
    - 目前页面是不是还停留在 AI 写的 Mock 假数据或浏览器本地缓存阶段
  prompts:
    - title: 先查清现状，再帮我选数据底子
      text: |-
        我不会编程，在用 AI 做一个 [网站 / App / 桌面工具]，项目文件夹在 [文件夹路径，没有就先新建]。
        我打算把它放在 [部署平台或运行方式，例如 Vercel / 自己买的云服务器 / 打包成桌面软件]。
        需要保存的数据有：[列出数据类型]，这些数据 [需要 / 不需要] 注册登录、跨设备同步或多人共享。
        请先只读检查现有代码，不要直接改代码或读取密钥文件，按大白话告诉我：
        1）现在的数据到底是写死在页面里的假数据、存在浏览器本地，还是写进了本地文件；
        2）结合我的部署方式，在「浏览器本地存储」「SQLite 文件」「Supabase 云数据库」里哪一种最合适，为什么；
        3）如果选 SQLite，当前部署平台会不会在重启或重新部署后把数据清掉；
        4）改过去需要新建哪些平台账号、配置哪些环境变量，先列清单等我拍板。
    - title: 把 Mock 假数据或本地缓存改接到真实存储
      text: |-
        我确认采用 [浏览器本地存储 / SQLite / Supabase] 来存 [项目名称] 的数据，项目在 [文件夹路径]。
        请帮我把页面里现有的假数据或临时存储改成真实持久化保存，并遵守下面要求：
        1）列出所有需要建的数据表或存储结构，以及每项字段的用途；
        2）如果接 Supabase：为暴露给前端的表开启行级权限控制（RLS），只允许登录用户读写自己的数据，并把测试库与正式库的配置分开；
        3）如果用户数据里包含浏览器本地导出需求，顺便加一个「导出/导入备份」入口，避免清缓存丢失；
        4）不要把数据库管理员密钥（如 Service Role Key）写进前端代码或公开文件，环境变量名列给我让我自己去后台填写；
        5）改完后告诉我怎么用虚构数据在本地和上线后验收刷新、重开与权限隔离。
humanOnly:
  - text: 决定第一版是否真要用户登录和跨设备同步；只想先验证有人用，先选单机本地存储
  - text: 若使用 Supabase 或云服务器，亲自注册账号、创建项目并在控制台核对免费额度与计费限制
  - text: 亲自在本地配置和部署平台后台填写数据库连接串或 API 密钥，区分测试环境与正式环境
  - text: 在 Supabase 控制台检查数据表和行级权限开关是否生效，并定期手动或按方案做好数据备份
verify:
  - 在页面新增或修改一条记录后按刷新（F5）和关闭浏览器重开，记录依然存在，没有还原成初始示例数据
  - 触发一次代码修改并重新部署后，部署前保存的数据依然能正常读取
  - 若使用 Supabase：登录控制台的数据表页面，能直接看到刚才页面提交进去的记录
  - 用两个普通测试账号分别登录，各自只能查看和修改自己的数据，未登录请求不能读写他人记录
  - 若使用浏览器本地存储：在无痕窗口或清除站点数据后会重置，确认页面上有明确说明或导出备份按钮
troubleshoot:
  - symptom: 页面每次一刷新，刚才填的内容就变回初始示例
    cause: AI 第一版通常把示例写死在前端代码的 Mock 假数据数组里，并没有真正写入任何存储
    say: 请只读检查页面里哪些数据还是写死在前端代码里的假数据，先列出来，再按我确认的方案改成真实存储。
  - symptom: 部署到 Vercel 后功能看似正常，过一会儿或重新部署数据全没了
    cause: Vercel Functions 只有临时可写的 /tmp 空间（上限 500 MB），实例停止或跨实例就无法读取，SQLite 文件不能用来持久存数据
    say: 请检查项目是不是把 SQLite 文件写在了运行目录或 /tmp 下；我部署在 Vercel，请改成连接 Supabase 等托管数据库，不要继续写本地文件。
    link: uploaded-files-disappear-after-deploy
  - symptom: 换台手机或换个浏览器打开，之前存的内容全看不见了
    cause: 数据只存在 localStorage 等浏览器本地存储里，按域名、协议和设备隔离，不会自动同步到云端
    say: 请确认当前数据是不是只保存在浏览器本地；如果是，帮我评估把这部分数据迁到 Supabase 做账号同步需要改哪些地方。
  - symptom: 一段时间没打开，网站突然连不上 Supabase 数据库
    cause: Supabase 免费版项目在 7 天内没有足够数据库活动时会自动暂停，数据未删，需手动恢复
    say: 我先去 Supabase 控制台点击 Resume project 恢复项目；恢复后请帮我检查页面报错提示，并一起补好定期备份方案。
    link: website-data-backup
  - symptom: 接了 Supabase 后发现所有人都能看到或改别人的数据
    cause: 暴露给接口的数据表没有开启行级安全策略（RLS），或授权规则没有限定到本人账号
    say: 请立即检查所有数据表是否已开启 Row Level Security（RLS），把权限收紧到只允许登录用户读写本人记录，不要关闭权限检查。
    link: supabase-storage-upload-permission
boundaries:
  - 不把数据库密码、Supabase Service Role Key 等管理员密钥发给 AI 或放进前端代码、公开 Git 仓库
  - 不让 AI 把需要长期保存的用户数据写进 Vercel Functions 的 /tmp 临时目录
  - 不在未开启行级安全策略（RLS）的情况下，把含用户数据的 Supabase 表直接暴露给公网
  - 不让 AI 在未分开测试库和正式库之前，直接对正式数据库执行删表、清空或结构重置
aiRun: true
sources:
  - title: MDN Web Docs：Window.localStorage
    url: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
  - title: MDN Web Docs：Storage quotas and eviction criteria
    url: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria
  - title: SQLite：Appropriate Uses For SQLite
    url: https://sqlite.org/whentouse.html
  - title: Vercel：Runtimes (File system support)
    url: https://vercel.com/docs/functions/runtimes
  - title: Supabase：Free project pausing
    url: https://supabase.com/docs/guides/platform/free-project-pausing
  - title: Supabase：Understanding Database and Disk Size
    url: https://supabase.com/docs/guides/platform/database-size
  - title: Supabase：About billing on Supabase
    url: https://supabase.com/docs/guides/platform/billing-on-supabase
  - title: Supabase：Pricing & Fees
    url: https://supabase.com/pricing
  - title: Supabase：Database Backups
    url: https://supabase.com/docs/guides/platform/backups
  - title: Supabase：Row Level Security
    url: https://supabase.com/docs/guides/database/postgres/row-level-security
faq:
  - q: 做个人小工具一定要接云数据库吗？
    a: 不一定。如果工具只在用户自己的设备或当前浏览器里使用（例如计算器、本地待办、格式转换），不用接云数据库，用浏览器本地存储或桌面端本地 SQLite 文件就够了，既省钱又不用管账号系统。
  - q: AI 写的网页刷新或换设备数据没了怎么办？
    a: 先区分两种情况：一刷新就回到初始示例，多半是 AI 只写了内存里的 Mock 假数据；刷新还在、但换设备或清浏览器后没了，是存在 localStorage 等浏览器本地存储里。让 AI 查明写入位置，需要跨设备就迁到 Supabase 等云数据库。
  - q: 不会编程做网站，数据存 Supabase 还是本地？
    a: 第一版还在验证有没有人要，先存浏览器本地最快；一旦确定要做会员、用户登录、多端同步或保存所有人共享的数据，就改用 Supabase。
  - q: SQLite 和 Supabase 个人开发用哪个好？
    a: 做桌面软件、单机 App 或部署在自己租的独立云服务器上且流量不大，选 SQLite 更轻便；如果前端部署在 Vercel 等无服务器平台，或者需要自带注册登录和跨设备同步，选 Supabase，因为 Vercel 的临时目录无法持久保存 SQLite 文件。
  - q: 怎么让 AI 把 Mock 假数据改成真实数据库存储？
    a: 新建或打开原项目，先让 Claude / Codex 只读列出代码里哪些还是假数据，不要一上来就乱改；确定选用浏览器本地、SQLite 还是 Supabase 后，你负责建账号填环境变量，再让 AI 建表、替换读写逻辑并做好权限隔离。
  - q: Supabase 免费版 7 天不访问会丢数据吗？
    a: 不会立刻删数据。Supabase 官方说明免费项目若 7 天内数据库活动过少会自动暂停，但暂停后在 1 年内都可以到控制台点击「Resume project」恢复原状；升级到 Pro 付费版就不会因不活跃而暂停。
stuckNext: 选好数据库并接通后，上线前把测试库和正式库分开，并做好定期备份
next: website-data-backup
sample: false
---

> 本文涉及的存储限额、免费额度与暂停规则以 MDN、SQLite、Vercel 和 Supabase 2026 年官方文档为准；各平台套餐与限额可能调整，开通前请以官网当前页面为准。

## <span class="role-tag me">🧑 你来做</span> 先判断：你的工具需要「跨设备或多人共享」吗？

刚用 AI 做出第一版产品时，最容易踩的坑是**还没人用就先折腾一套复杂数据库**，或者反过来**把该长期保存的订单和账号写进了临时缓存**。

拍板前只看两个问题：数据要不要换台设备还能看到？不同用户之间要不要共享或登录？如果你还在验证「到底有没有人想要这个功能」，先按照 [第一个产品怎么做：先砍 5 刀，只做一个今天能上线的单页](/articles/single-page-first/) 把登录和云数据库先往后放，直接用浏览器本地存储最快。

| 存储方案 | 适合的产品和场景 | 换设备 / 多人共享 | 官方免费额度与限制 | 最容易踩的坑 |
| --- | --- | --- | --- | --- |
| 浏览器本地存储（`localStorage` / `IndexedDB`） | 单机小工具、个人记录、第一版验证单页 | 不支持，数据只留在当前设备和浏览器 | 免费无需服务器；`localStorage` 每域上限 **5 MiB**，与 `sessionStorage` 合计最多 **10 MiB** | 无痕窗口关闭就清，清缓存或换手机就没了 |
| SQLite 文件 | 桌面软件（Mac/Windows）、单机 App、或跑在**独立云服务器**上的中小站点 | 桌面端只留本机；放自己云服务器可多人访问 | 开源免费，单个文件无需另搭库服务；但同一时刻**只允许 1 个写入方** | 放进 Vercel 等无服务器平台会写进临时空间，重启就丢 |
| 云端数据库（如 Supabase） | 需要注册登录、手机电脑同步、多人协作的网站和 App | 支持，所有人读写同一份云端数据 | 免费版 **$0/月**：限 **2 个活跃项目**、每库 **500 MB** 配额、**2 GB** 固定磁盘、**50,000** 月活 | **7 天**活动过少会自动暂停；忘了开表权限会被别人读走 |

如果你做的是**微信小程序**，生态内有更贴合的内置选择，不必套用网页的选型逻辑，直接看 [小程序需要买服务器吗：微信云开发与自建服务器怎么选](/articles/miniprogram-cloudbase-vs-server/)。

## AI 写的网页刷新或换设备数据没了，通常卡在哪？

很多非程序员找 AI 做好页面后，自己测试时明明能点能存，一换环境数据就消失，常见原因有三种：

### 1. AI 只写了 Mock 假数据（一刷新就还原）

Mock 假数据，就是 AI 为了让页面先看起来能用，直接把几条示例写死在前端代码里。你在页面上新增一条记录，只是暂时记在浏览器内存里，**一按刷新就会还原成初始示例**。

### 2. 数据存在浏览器本地，换设备或过几天就没了

如果刷新还在、换一台手机或换个浏览器却变空了，说明数据存在浏览器本地存储里。按 MDN 文档说明：

- **按域名和协议隔离**：`localStorage` 只认当前网址（包括 `http` 与 `https` 区分），不同设备、不同浏览器互不相通；直接双击电脑上的 `file:` 本地 HTML 文件打开时，各浏览器行为没有统一保证，不应依赖它长期存数据。[MDN：Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- **容量与清理机制**：`localStorage` 每域上限 **5 MiB**，写满会报 `QuotaExceededError`；无痕/隐私模式下关闭最后一个隐私窗口就会清空。更大容量的 `IndexedDB` 默认处于「尽力而为（best-effort）」模式，设备磁盘吃紧时浏览器会按最近最少使用顺序整域清理；而在 Safari 开启防跨站跟踪时，**7 天内**没有点击交互的网站，其脚本写入的数据会被主动删除。[MDN：Storage quotas and eviction criteria](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)

因此，浏览器本地存储适合**不需要跨设备、不怕清缓存、或者页面提供导出文件按钮**的轻量工具。

### 3. 把 SQLite 放进了无服务器托管平台（部署或休眠后清空）

很多 AI 工具在本地写代码时，会顺手生成一个 `data.db` 这样的 SQLite 文件。在自己电脑上跑得好好的，一部署到 Vercel 就出问题。

Vercel 官方文档明确写了：Vercel Functions 的程序目录是只读的，唯一可写的 `/tmp` 临时空间上限 **500 MB**，且**仅属于单个运行实例**——其他实例读不到，实例停止后文件也会消失，因此 **SQLite 这类本地文件数据库不能在 Vercel Functions 上持久保存数据**。[Vercel：Runtimes (File system support)](https://vercel.com/docs/functions/runtimes)

如果除了数据库记录外，你还会让用户上传头像、图片或附件，同样不能写进托管平台的临时目录，排查与改造方法见 [网站重新部署后上传的图片丢失怎么办：让 AI 查存储位置](/articles/uploaded-files-disappear-after-deploy/)。

## SQLite 和 Supabase 个人开发用哪个好？

两者定位本来就不同：SQLite 是嵌在程序里的单文件本地数据库，Supabase 是带登录、权限和 API 的云端 Postgres 数据库。按你实际做的产品形态和部署方式二选一即可：

- **优先选 SQLite 的情况**：
  1. 你在做**桌面软件**或**单机版 App**，数据本身就应该存在用户自己的电脑或手机里，不用联网也能用。安装分发流程见 [软件怎么打包成安装包：让 AI 把桌面工具做成 exe 或 dmg](/articles/desktop-app-packaging/)。
  2. 你自己租了一台**独立的云服务器**（如轻量应用服务器），应用和数据库文件放在同一台机器上，而且是低到中等访问量。SQLite 官方说明，一般日均 **10 万次以下**请求且由单个应用服务器读写时，SQLite 完全够用，不用额外配数据库服务。[SQLite：Appropriate Uses For SQLite](https://sqlite.org/whentouse.html)
  3. **不适合 SQLite 的情况**：需要多个前端或服务器实例同时直连写库（SQLite 允许不限数量的并发读取，但同一时刻**只允许一个写入方**，跨网络共享文件系统锁还容易损坏文件），或者部署在 Vercel 这类没有持久磁盘的无服务器平台。[SQLite：Appropriate Uses For SQLite](https://sqlite.org/whentouse.html)

- **优先选 Supabase 的情况**：
  1. 前端部署在 Vercel、Cloudflare Pages 等托管平台，不想自己租服务器和搭后端。托管部署步骤见 [vercel部署：让 AI 准备项目，照着完成上线、更新和绑定域名](/articles/vercel-deploy/)。
  2. 需要用户邮箱/第三方登录、手机和电脑同步数据，或者多人协作。
  3. **开通前要看清免费版和付费版两条红线**：
     - **7 天不活跃会自动暂停**：Supabase 免费版项目如果在过去 **7 天**内没有足够的数据库活动，会被自动暂停以节省资源（提前约 1 周会发邮件提醒）。暂停不会删数据，**1 年内**登录控制台点击「Resume project」就能恢复；只有升级到付费版（Pro 从 **$25/月**起）才永远不会因闲置暂停。[Supabase：Free project pausing](https://supabase.com/docs/guides/platform/free-project-pausing)、[Supabase：Pricing & Fees](https://supabase.com/pricing)
     - **容量与只读限制**：免费版每个账号最多 **2 个活跃项目**（暂停的项目不占名额）、每项目 **500 MB** 数据库配额（按账期日均用量汇总，超限可能触发 HTTP 402 公平使用限制）和 **2 GB** 固定磁盘。磁盘用到 **95%** 时数据库会进入只读模式，彻底写满会停机直到升级。[Supabase：About billing on Supabase](https://supabase.com/docs/guides/platform/billing-on-supabase)、[Supabase：Understanding Database and Disk Size](https://supabase.com/docs/guides/platform/database-size)
     - **一定要开行级权限（RLS）**：Supabase 官方强调，暴露给外部接口的数据表如果不开启 Row Level Security（行级安全策略），任何拥有对应角色权限的请求都能读写整张表。[Supabase：Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) 具体排查权限报错的思路，可以参考 [Supabase上传文件403怎么办：让 AI 查头像权限](/articles/supabase-storage-upload-permission/)。

如果你打算把服务跑在自己买的独立服务器上（不管是放 SQLite 还是自建库），先核对地域、备案与续费成本，见 [个人网站服务器怎么选：先判断要不要买，再比较配置和续费](/articles/cloud-server-choice/)。

## 怎么让 AI 把 Mock 假数据改成真实数据库存储？

不要自己去背 SQL 语法，按「新建项目或打开原项目 → 说想法与边界 → 交给 Claude / Codex 处理 → 自己配账号与验收」的顺序推进：

1. **先只读摸底，不急着改代码**：把上面的第一条提示词发给 Claude / Codex，让它先查清现在的数据是写死在代码里的 Mock 数组、浏览器 `localStorage`，还是本地文件，并确认你的部署平台会不会丢数据。
2. **你来拍板并建好隔离环境**：如果确定接 Supabase，由你亲自去注册账号并创建两个独立项目——一个给开发预览试改用，一个给正式线上用户用，避免测试数据污染正式库，具体做法见 [网站测试环境和正式环境怎么分开：让 AI 分配置，用虚构数据验收](/articles/preview-production-data-isolation/)。
3. **让 AI 替换读写逻辑并做好备份**：把你创建的项目连接地址和公开密钥配进环境变量后，用第二条提示词让 AI 建表、开启 RLS 权限并替换假数据。记住 Supabase 免费版**不包含每日自动备份**（Pro 版才保留最近 7 天每日备份，且数据库备份均不包含 Storage 上传的文件本体），上线后务必按 [个人网站数据怎么备份：数据库和上传文件定期备份与恢复验证](/articles/website-data-backup/) 配好定期导出和恢复演练。[Supabase：Database Backups](https://supabase.com/docs/guides/platform/backups)
