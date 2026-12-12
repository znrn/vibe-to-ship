---
title: 云服务器关闭终端网站就停了怎么办：让 AI 配好后台运行与开机自启
description: 在云服务器上启动了 AI 做的网站或接口，关掉终端窗口就打不开，是因为程序还挂在当前终端会话里。让 Claude / Codex 改用 systemd 或 PM2 配好后台常驻与开机自启，你亲自断开连接并重启服务器后验收。
intent: 在云服务器上跑起了 AI 做的网站或接口，但一关掉终端窗口网站就打不开，想让 AI 配好后台持久运行和开机自启，并在断开连接与重启后验收
keyword: 云服务器关闭终端网站就停了怎么办
covers:
  - SSH断开后服务器上运行的网站就打不开怎么办
  - 云服务器怎么让程序一直在后台运行
  - AI部署的网站怎么用systemd或PM2开机自启
  - 服务器重启后网站没有自动启动怎么排查
stage: deploy
kind: question
platforms: [web, miniprogram, app]
topics: [debug]
date: 2026-12-12
reviewed: 2026-12-12
answer: 关闭终端窗口网站就停，是因为程序当时随终端会话一起启动；关闭终端触发连接挂断、Shell 收到 SIGHUP 退出时，会把进程一并停掉。临时用 nohup 或 screen 能顶过断开终端，但服务器重启后不会自己拉起。正确做法是在原项目里交给 Claude / Codex，改用 systemd 或 PM2 配好后台常驻、崩溃自启与开机自启。完成后你要亲自验收：先彻底关掉终端再访问，再重启服务器等几分钟用手机流量重测核心功能。
steps:
  - who: me
    text: 记下现在怎么启动网站的、用的是哪台 Linux 服务器，以及访问地址和最近改动
  - who: ai
    text: 让 AI 用 SSH 密钥连上服务器只读核查，确认程序语言、当前启动方式和是否已有 Nginx
  - who: ai
    text: 选定 systemd 或 PM2，让 AI 配好后台运行、失败自动重启与开机自启，并写进部署说明
  - who: me
    text: 确认停旧进程与重启服务器的时机，必要时自己在云厂商控制台点重启实例
  - who: check
    text: 先关掉终端窗口再访问，再重启服务器等几分钟后用手机流量重测网页或接口
handoff:
  prepare:
    - 原项目文件夹路径、服务器公网 IP、系统名称（如 Ubuntu）和已有部署说明
    - 出问题时的现象：是关闭终端后立刻打不开，还是服务器重启后没恢复
    - 你当时或 AI 当时用来启动网站的说法或记录（不知道具体命令就如实说明）
    - 对外访问的网址或接口地址（网址里的令牌和用户信息先遮掉）
    - 确认这台服务器现在能不能接受几秒钟中断或重启（如果已有真实用户，先避开高峰）
  prompts:
    - title: 先只读检查当前怎么跑的，不要直接改
      text: |-
        我在云服务器上跑起了产品服务，但一关掉终端窗口网站或接口就打不开。
        项目位置：[本机项目文件夹]；服务器 IP：[服务器公网IP]；登录用户：[如 root]；部署说明：[文件路径或没有]。
        出问题的访问地址：[已脱敏的网址或接口]；当前现象：[关闭终端就停 / 重启后没自启]。
        请用已配好的 SSH 密钥连上服务器先做只读核查，不要修改文件或重启服务：
        1. 这个服务现在是怎么启动的，是不是还挂在终端前台、nohup 或 screen 里；
        2. 项目用的是什么运行环境（如 Node.js、Python 或可执行文件），是否已经配了 Nginx 转发；
        3. 服务器上目前是 systemd 管理，还是已经装过 PM2，有没有冲突的旧配置。
        用大白话告诉我核查结果，并建议用 systemd 还是 PM2 做后台常驻和开机自启，说明理由和停掉旧进程的影响，等我确认再改。
        不要输出密码、私钥或密钥内容，不要关闭防火墙。
    - title: 按确认的方案配后台常驻与开机自启
      text: |-
        我确认采用你建议的 [systemd / PM2] 方案，把 [服务名称或项目路径] 配成后台持久运行和开机自启。
        请按以下要求处理：
        1. 如果现在还有挂在终端、nohup 或 screen 里的旧进程，先说清楚怎么平滑停掉再切换，避免端口被占；
        2. 用 systemd 时，配置合理的失败自动重启策略，执行 daemon-reload 和 enable --now，再检查 status 和日志；
        3. 用 PM2 时，启动并命名进程，运行 pm2 startup（如有需要我确认的 sudo 命令请明确列出），并在确认运行正常后执行 pm2 save；
        4. 检查程序重启后实际监听的地址和端口，确认和 Nginx 转发目标一致；
        5. 把服务名称、启动方式、查看状态和看日志的方法写进项目里的「部署说明.md」。
        完成后告诉我每一步做了什么，以及我该如何做「关闭终端」和「重启服务器」两轮验收。
humanOnly:
  - text: 提供服务器公网 IP、项目路径和能接受重启的时间窗口，自己不把密码、私钥贴进对话
  - text: 确认要采用 systemd 还是 PM2，决定是否停掉旧的临时进程
  - text: 若选择 PM2 且需要你在控制台或终端确认提权命令，核对 AI 说明后再放行
  - text: 在云控制台点击重启服务器（或确认由 AI 执行重启），并在重启后亲自用手机流量验收
verify:
  - 彻底关闭电脑上的终端窗口和 AI 会话窗口后，用浏览器打开原网址或调用接口仍正常响应
  - 在控制台或确认后重启一次服务器，等待几分钟，不手动登录启动，原网址仍能自己恢复
  - 关掉手机 Wi-Fi，用移动流量打开网站并走完一次登录、查询或提交等真实操作
  - 让 AI 重新连上服务器核对一次服务状态与启动后日志，确认没有反复报错重启
  - 检查项目里的「部署说明.md」，确认记录了服务名字、怎么看状态、怎么看日志和怎么重启
troubleshoot:
  - symptom: 关掉终端就能访问了，但服务器重启后又打不开
    cause: 用了 nohup 或 screen，或者配了 systemd 忘了 enable、配了 PM2 忘了执行 pm2 startup 和 pm2 save
    say: 关掉终端现在不会停了，但服务器重启后网站没有自动拉起。请先只读检查服务的开机自启状态和系统启动后的日志，确认是没设开机自启、没保存进程列表，还是启动顺序或环境变量失败，先说原因再修。
  - symptom: 重启后服务显示在跑，但打开网站提示 502 Bad Gateway
    cause: 后台服务刚重启还没就绪、监听端口变了，或者 Nginx 转发目标与后台服务不匹配
    say: 服务器重启后网站提示 502。请对照服务状态、实际监听端口和 Nginx 日志排查，看是程序没起来、端口对不上还是 Nginx 没自启，先给检查证据再改。
    link: website-502-bad-gateway
  - symptom: 配置完以后用 SSH 密钥连不上服务器或权限报错
    cause: 登录用户不对、密钥没对齐，或需要检查本地 SSH 私钥与服务器公钥绑定情况
    say: 现在连服务器做检查时提示认证失败。请只读检查当前连接用的用户名和私钥文件路径，别改服务器配置，告诉我需要我在控制台核对什么。
    link: ssh-key-login
  - symptom: 服务反复启动又很快退出，日志一直在刷错
    cause: 启动目录、运行环境路径或必需的配置变量没带进守护进程环境里
    say: 请查看这次启动后的完整服务日志，对比终端里能跑起来时的目录、命令和环境变量名（不要输出密钥值），找出服务一启动就退出的具体原因。
boundaries:
  - 不要把云厂商账号密码、服务器 root 密码或 SSH 私钥贴给 AI，连接只走本地配好的密钥
  - 不要在没先只读排查前让 AI 反复强杀进程或直接重装系统
  - 不要为了「省事」一直用临时窗口或关闭防火墙、开放全部端口来绕开问题
  - 不要在没写进「部署说明.md」的情况下就结束配置，否则下次更新或出故障时不知道服务叫什么
  - 不要只看「关掉终端那一刻还能打开」就当完成，必须再做一次重启服务器后的实测
aiRun: true
sources:
  - title: GNU：Signals (Bash Reference Manual)
    url: https://www.gnu.org/software/bash/manual/html_node/Signals.html
  - title: 阿里云：Linux系统下如何保持进程在SSH客户端断开后仍继续运行？
    url: https://help.aliyun.com/zh/ecs/configure-linux-to-keep-the-process-running-after-the-ssh-client-is-disconnected
  - title: systemd：systemd.service
    url: https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html
  - title: systemd：systemctl
    url: https://www.freedesktop.org/software/systemd/man/latest/systemctl.html
  - title: systemd：journalctl
    url: https://www.freedesktop.org/software/systemd/man/latest/journalctl.html
  - title: PM2：Quick Start
    url: https://pm2.keymetrics.io/docs/usage/quick-start/
  - title: PM2：Startup Script
    url: https://pm2.keymetrics.io/docs/usage/startup/
faq:
  - q: nohup 和 screen 能让网站一直在后台运行吗？
    a: 它们能解决「断开 SSH 后进程不停」，但只是会话级或单次后台运行。服务器重启、系统更新或程序意外退出时，它们不会自动把网站重新拉起来，长期上线服务仍应交给 systemd 或 PM2。
  - q: systemd 和 PM2 该选哪一个？
    a: Node.js 项目如果习惯用 pm2 list 看状态、pm2 logs 看日志，可以用 PM2；如果是 Python、Go、可执行文件，或者想少装一层工具、直接用 Ubuntu 等 Linux 系统自带的服务管理，选 systemd 更直接。不确定时让 AI 先看项目再建议。
  - q: 为什么我用 PM2 跑起来了，服务器一重启还是全没了？
    a: PM2 开机自启需要两步配合：先执行 pm2 startup（并运行它生成的系统注册命令），再在应用都跑起来后执行 pm2 save 保存进程列表。少做其中一步，或后来新增了服务却忘了重新 pm2 save，重启后都不会自动恢复。
  - q: 小程序后端和 App 接口也要配开机自启吗？
    a: 要。只要你的网站页面、微信小程序后端接口或 App 服务端部署在自己的云服务器上，运行方式都受同一个终端会话规则影响。不配守护进程和开机自启，关掉终端或服务器重启后接口就会中断。
  - q: 不会 Linux 命令，可以全程让 AI 配好吗？
    a: 可以。你不用自己记命令或手写配置文件，只需要准备好服务器 IP 和项目路径，让 Claude / Codex 通过 SSH 密钥连上去先查后改；你负责确认方案、批准重启时机，并在断开终端和重启后亲自打开页面验收。
stuckNext: 后台守护进程配好后，如果网站访问仍报错 502，继续核对程序与 Nginx 转发是否对上
next: website-502-bad-gateway
sample: false
---

> 本文依据 GNU Bash（2025 年版手册）、阿里云 ECS（2025 年 11 月更新）、systemd（systemd 262 手册）与 PM2（2026 年文档）整理，适用于 Ubuntu 等常见 Linux 云服务器。不同云厂商和系统版本的具体命令细节，以你服务器上的实际环境与官方文档为准。

这是[服务器和部署](/flow/deploy/)流程里最容易被漏掉的一环：本地和刚部署完时都能打开，一关掉电脑上的终端窗口，网站、小程序接口或 App 后端就跟着停了。

## <span class="role-tag me">🧑 你来做</span> 先判断：你遇到的是哪种情况

先看清楚自己卡在哪一步，不要急着重装环境或重新部署整套代码：

| 现象 | 常见原因 | 下一步怎么处理 |
| --- | --- | --- |
| 终端开着时网站正常，一关窗口就打不开 | 程序挂在当前终端会话里，断开时收到挂断信号退出了 | 让 AI 改用 `systemd` 或 `PM2` 托管 |
| 关掉终端还能打开，但服务器重启后就停了 | 当时只用了 `nohup` / `screen`，或开机自启没配完整 | 让 AI 检查开机自启配置并补齐保存 |
| 重启后服务进程在跑，但网页报错 502 | 后台还没就绪、监听端口变了，或 Nginx 转发对不上 | 按 502 排障顺序核对程序与 Nginx |
| 还没用密钥连上服务器 | 连接阶段卡在密码或密钥认证 | 先完成 SSH 密钥连接配置 |

如果你还没配好无密码连接，先看 [ssh密钥配置：AI 生成密钥，你导入公钥，服务器不用密码登录](/articles/ssh-key-login/)；如果是网站出现 502 报错，可以直接看 [网站502怎么解决：让 AI 查清程序、Nginx 和源站，再恢复访问](/articles/website-502-bad-gateway/)。

## SSH 断开后服务器上运行的网站就打不开怎么办？

在 Linux 服务器上，通过 SSH 连上去直接敲命令启动网站（比如启动开发预览或直接运行服务脚本），这个程序就成了当前终端会话的子进程。

根据 [GNU Bash 官方手册](https://www.gnu.org/software/bash/manual/html_node/Signals.html) 的说明，Shell 收到 `SIGHUP`（挂断信号）后默认会退出，而交互式 Shell 在因此退出前会把 `SIGHUP` 重新发送给名下所有运行中或已暂停的作业，导致这些进程一并退出；如果开启了 `huponexit` 选项，交互式登录 Shell 在正常退出时也会向作业发送 `SIGHUP`。

**所以问题通常不是代码坏了，也不是服务器到期，而是程序没有交给后台守护进程接管。** 所谓的「守护进程」，可以理解为由操作系统或进程管理器在后台专门看管的长期服务，不依赖你电脑上开着哪个终端窗口。

## 云服务器怎么让程序一直在后台运行：`nohup`、`screen` 和守护进程怎么选？

很多人第一次遇到这个问题，搜到的办法往往是 `nohup` 或 `screen`。在 [阿里云官方文档](https://help.aliyun.com/zh/ecs/configure-linux-to-keep-the-process-running-after-the-ssh-client-is-disconnected) 里，确实介绍了这两种在 SSH 断开后保持任务运行的方案：

- **`nohup` 与 `&` 命令**：`nohup` 可使命令在终端关闭后继续运行，`&` 可将进程置于后台运行，并把输出和错误重定向到指定日志文件，适合执行一次性的、无交互的自动化脚本或命令。
- **`screen` 工具**：创建独立会话并执行任务后，按 `Ctrl+A+D` 分离会话，此时进程在 SSH 客户端断开后仍可继续运行，适合需要长时间运行、调试或随时恢复交互操作的命令。

但**上线给用户用的网站、小程序后端或 App 接口，不要只靠 `nohup` 或 `screen`**：

| 方式 | 关掉终端会停吗 | 程序崩溃会自动拉起吗 | 服务器重启会自动启动吗 | 适合什么场景 |
| --- | --- | --- | --- | --- |
| 直接在终端运行 | 会停 | 不会 | 不会 | 临时测试几分钟 |
| `nohup` / `screen` | 不会停 | 不会 | 不会 | 一次性脚本或临时观察输出 |
| `systemd` | 不会停 | 可配置自动重启 | 开启 `enable` 后会 | 各类网站、API、Python / Go / 二进制服务 |
| `PM2` | 不会停 | 默认守护并自动重启 | 配好 `startup` 和 `save` 后会 | Node.js 网站或统一看日志的多进程服务 |

冬瓜的做法是：全权交给 Claude 或 Codex 通过 SSH 去做，不用自己背命令，也不要用 `nohup` 凑合上线；直接让 AI 按项目技术栈选 `systemd` 或 `PM2` 配成正式服务。

## AI 部署的网站怎么用 systemd 或 PM2 开机自启？

你不需要自己写配置文件，也不需要记命令参数，但要知道 AI 必须做对哪几步，验收时才不会被假象骗过去。

### 选 systemd：Linux 系统原生自带，适合大多数后台服务

`systemd` 是 Ubuntu 16 及以上、CentOS 7 及以上、Debian 7 及以上等主流 Linux 系统自带的服务管理器。让 AI 帮你写一个 `.service` 服务配置文件，通常要确保三件事（依据 [systemd.service 手册](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html) 与 [systemctl 手册](https://www.freedesktop.org/software/systemd/man/latest/systemctl.html)）：

1. **写清启动命令**：在 `.service` 服务文件的 `[Service]` 段里用 `ExecStart=` 写明启动服务时要执行的命令（非 `Type=oneshot` 的服务按手册要求应配置一条明确的 `ExecStart=` 命令）。
2. **设置异常退出自动拉起**：`Restart=` 默认是 `no`（不自动重启）；长期运行的服务，官方文档推荐设为 `Restart=on-failure`（异常退出或超时时自动拉起，手动执行 `systemctl stop` 时不会重新拉起）。
3. **重载配置并开启开机自启**：新建或改过服务文件后，要先运行 `systemctl daemon-reload` 让系统重新读取配置；然后用 `systemctl enable --now` 同时完成「开机自启」和「立即启动」——要注意，单跑 `systemctl enable` 只会创建开机自启所需的链接并重载配置，**不会立刻把服务启动起来**。

### 选 PM2：Node.js 网站常用，看状态和日志很顺手

如果你的网站或接口是 Node.js 写的，或者你想用统一的清单查看运行状态，可以让 AI 安装并使用 PM2（[PM2 Quick Start](https://pm2.keymetrics.io/docs/usage/quick-start/)）。它也能启动脚本、Python 程序或可执行文件，但最关键的是**开机自启必须做完两步**（依据 [PM2 Startup Script 官方文档](https://pm2.keymetrics.io/docs/usage/startup/)）：

1. **生成并执行开机启动脚本**：运行 `pm2 startup`（不带 `sudo`），PM2 会自动识别系统的初始化管理方式（如 Ubuntu 16 及以上系统的 `systemd`），并在终端打印一条带 `sudo` 的完整命令，必须复制执行那条命令才算注册好开机钩子。
2. **保存当前运行列表**：确认你的网站和接口都已经在 PM2 里跑起来之后，再运行 `pm2 save`，把当前进程清单存下来，这样重启后才会按清单恢复。

如果之后升级了服务器上的 Node.js 版本，PM2 官方文档也提醒需要先 `pm2 unstartup` 再重新 `pm2 startup`，否则开机脚本还会去找旧版本路径。

## <span class="role-tag ai">🤖 交给 AI</span> 先查清现状，再让 AI 切换到常驻服务

把上面「交给 AI」里的两段提示词按顺序发给 Claude 或 Codex。

**第一步一定要先让它只读核查**：很多人在终端里已经跑着一个进程，如果不先查清就再配一套 `systemd` 或 `PM2`，两个进程会抢同一个端口，导致新服务起不来、旧服务还在终端里占着坑。

**第二步再让它动手切换**：让 AI 先停掉旧的临时进程，再切到 `systemd` 或 `PM2`，顺便核对它监听的端口和 Nginx 转发目标是否一致，最后把服务名字、查看状态和查看日志的方法写进项目里的 `部署说明.md`。

## <span class="role-tag me">🧑 你来做</span> 断开连接与重启服务器后，怎么亲自验收

AI 说「已经配好后台运行和开机自启了」，不要只听它口头汇报，你自己按这两轮做真实验收：

1. **第一轮：彻底断开终端后再试**。关掉电脑上所有连着服务器的终端窗口和 AI 窗口，等半分钟，再拿起手机**关掉 Wi-Fi，用移动流量**打开你的正式网址或测试一次接口功能。
2. **第二轮：真正重启一次服务器**。避开用户高峰，自己在云服务商控制台点一次「重启实例」（或者确认让 AI 执行重启）。等待 2～3 分钟，不要手动登录启动任何东西，再用手机流量打开网址，走完一次登录、查询或提交操作。

两轮都不用人去手动救火、页面和核心功能照常工作，才算真正通过。

## 服务器重启后网站没有自动启动怎么排查？

如果重启服务器后还是打不开，让 AI 按下面这张表只读排查日志和状态，不要盲目删掉重来：

| 常见漏项 | 为什么会出问题 | 让 AI 怎么查 |
| --- | --- | --- |
| `systemd` 忘了 `enable` | 手动 `start` 时能跑，重启时系统不会自动拉起 | 查服务状态是否显示 `enabled`，用 `journalctl -u 服务名 -b` 看本次开机日志 |
| 改了服务文件忘了 `daemon-reload` | 磁盘文件改了，但系统内存里还是旧规则 | 运行 `systemctl daemon-reload` 后重测重启 |
| `PM2` 忘了 `pm2 save` 或漏执行打印出的 `sudo` 命令 | 开机钩子没注册，或恢复清单是空的 | 核对 `pm2 list`、`systemctl list-units` 与 `journalctl -u pm2-<用户名>` |
| 后续加了新项目没重新 `pm2 save` | 重启后只恢复了最初保存的旧服务 | 把新服务加进清单后补一次 `pm2 save` |
| 后台进程在，但 Nginx 转发失败 | 服务重启顺序慢几秒、端口变了或 Nginx 本身没自启 | 核对服务监听端口与 Nginx 配置，详见 502 排障文章 |

依据 [systemd journalctl 手册](https://www.freedesktop.org/software/systemd/man/latest/journalctl.html)，用 `-u` 指定服务名、用 `-b` 只看当前这次开机以来的日志，可以最快看到服务在开机后的启动输出与报错记录。查出原因后，记得让 AI 把处理经过补进项目里的 `部署说明.md`。
