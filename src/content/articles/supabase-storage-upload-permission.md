---
title: Supabase上传文件403怎么办：让 AI 查头像权限
description: 用 AI 做的产品接了 Supabase，上传或更换头像时报权限错误，先核对请求中的登录身份、文件路径和新增或覆盖操作。让 AI 把权限限定到本人文件，再用两个测试账号检查能上传、能更换，也不能改动别人的文件。
intent: 用 AI 做的产品接了 Supabase，用户上传或更换头像时提示403和权限策略错误，想让 AI 核对登录身份及文件权限，只允许本人操作自己的文件并用两个测试账号验收
keyword: Supabase上传文件403怎么办
covers:
  - Supabase上传头像提示没有权限
  - Supabase上传报new row violates row-level security policy
  - Supabase能上传新图片却不能替换旧头像
  - AI接的Supabase存储怎么配置用户自己的文件权限
stage: build
kind: question
platforms: [web, app]
topics: [debug]
date: 2026-12-03
reviewed: 2026-12-03
answer: Supabase 上传头像报 403 和权限策略错误，先让 Claude / Codex 核对请求的登录身份、存储桶和文件路径，再区分新增还是覆盖。新增上传需要允许写入；使用 upsert 覆盖还需要读取和更新权限，并限定到本人文件。不要关闭权限检查或把私有桶改公开。修好后，用两个普通测试账号分别上传、更换头像，再交叉尝试改动对方文件；本人操作成功、越权操作没有生效，才算验收通过。
steps:
  - who: me
    text: 保存报错原文和失败操作，说明是首次上传还是更换头像
  - who: me
    text: 确认头像是否公开可看，准备自己控制的两个普通测试账号
  - who: ai
    text: 核对请求身份、目标存储桶、实际路径及新增或覆盖方式
  - who: ai
    text: 按本人文件范围修复所需权限，列清控制台变更和恢复方法
  - who: check
    text: 验证本人上传与更换成功，另一账号和未登录请求不能越权改动文件
handoff:
  prepare:
    - 原项目文件夹、网站或 App、出错环境；说明是本地预览还是正式版本
    - 从登录到上传失败的操作过程，以及脱敏后的完整报错
    - 存储桶名称、公开或私有设置、失败文件的路径；不知道就让 AI 从项目中定位
    - 当前相关权限策略的脱敏内容，以及旧头像是用户上传还是在管理后台放入的
    - 头像展示要求和两个普通测试账号的代号 A、B；不提供密码、登录令牌或密钥
  prompts:
    - title: 查明头像上传权限，再按本人文件修复
      text: |-
        我不会编程，用 AI 做的 [网站/App] 接了 Supabase。
        项目位置：[路径]；出错环境：[本地/测试/正式]。
        操作过程：[登录后点击什么]；报错原文：[脱敏内容]。
        是首次上传还是替换旧图：[情况]；旧图来源：[用户上传/管理后台/不知道]。
        存储桶与文件路径：[已知内容或不知道]。
        头像要求：[公开可看但只能本人修改/只有本人可看可改]。
        请先只读检查，确认失败的是文件上传、覆盖，还是上传后保存头像地址的请求。
        核对实际请求是否携带有效用户身份，识别到的用户是否与目标路径和策略一致；不要仅凭页面显示已登录判断。
        确认使用的是 upload、upsert 还是其他更新方法，按当前官方文档检查对应权限。
        如果是 upsert，检查 INSERT、SELECT、UPDATE 是否都覆盖同一位用户的目标文件；如果只是新路径上传，不要无故打开覆盖。
        检查 storage.objects 上相关现有策略，说明如何限制到目标桶及当前用户自己的文件；需要删旧图时也要单独核对权限。
        不能把“所有已登录用户”当成“本人”，不能只靠网页隐藏按钮保护文件。
        保留原策略，给出最小修改、影响范围和恢复方法；完成授权范围内的本地修改，线上控制台操作列给我确认。
        不读取或输出密钥，不关闭 RLS，不扩大公开读取范围，不用 service_role 管理员身份替普通用户通过测试。
        请给我 A、B 两个普通测试账号的验收步骤：各自上传、更换；互相尝试覆盖、删除及向对方路径上传；退出登录再试写入。
        越权测试只使用我自己的测试文件，检查文件是否实际被改动，不以按钮隐藏或没有报错作为通过依据。
        私有文件还要验证 B 不能以自己的身份读取 A 的文件；不要用 A 分享出的签名链接当作身份隔离测试。
        最后列出已核实原因、修改内容、实测结果和未验证项；若上传成功但头像没变，继续核对头像地址保存与缓存。
humanOnly:
  - text: 决定头像是否允许别人查看；私人附件不要因为上传失败就改成公开
  - text: 登录自己的 Supabase 控制台，核对项目、存储桶和 AI 提供的变更说明；保存原策略后再执行已确认的修改
  - text: 自己登录两个普通测试账号，用可丢弃图片完成测试；不要拿真实用户的文件试删除
verify:
  - A、B 分别从产品页面上传头像，刷新或重新打开后仍显示各自的图片
  - A、B 分别更换已有头像，确认新图已保存且没有改变另一账号的头像
  - 让 AI 用当前普通账号的身份发起跨账号写入测试；向对方路径上传、覆盖或删除均不能实际生效
  - 退出登录后再尝试写入，确认没有新增、覆盖或删除任何测试文件
  - 选择私有文件时，用 B 的身份请求 A 的文件应无法取得内容；选择公开头像时，能看到对方图片不算写权限失败
  - 本地和正式版本分别记录结果；仅在本地测试成功，不写成正式版已经修复
troubleshoot:
  - symptom: 页面显示已登录，上传仍报 403
    cause: 要核对失败请求实际携带的身份，以及该身份是否满足文件权限策略
    say: 请说明上传请求识别到哪个测试用户、目标路径是什么、命中了什么权限条件，不要输出登录令牌。
  - symptom: 新图片能上传，更换旧头像报权限错误
    cause: 如果使用 upsert，要同时核对读取和更新权限；旧图也可能不在当前策略允许的本人范围内
    say: 请确认更换头像调用的方法，对照旧文件的路径和归属检查所需权限，不要把全桶文件都开放。
  - symptom: 管理后台上传的默认头像，用户无法替换
    cause: 后台创建的对象没有自动设置用户 owner_id，需检查是否与按所有者判断的策略不匹配
    say: 请先查旧文件归属，优先评估让用户上传自己的新文件并更新头像地址，不要让用户修改共享默认图。
  - symptom: 权限错误消失了，头像仍是旧图
    cause: 需要区分文件是否上传成功、产品是否保存了新地址，以及同路径覆盖后的缓存
    say: 请逐项给出结果，确认是哪一步没更新，不要继续放宽权限。
  - symptom: 报错明确出现 CORS 或跨域提示
    cause: 需要先确认失败发生在浏览器跨域检查还是存储权限检查，不能只凭请求失败套用同一改法
    say: 请核对完整报错和失败请求，确认是否需要转查跨域配置。
    link: cors-error-fix
boundaries:
  - 不关闭 RLS，不给整个桶添加不区分用户的写入许可
  - 不把 service_role 或其他服务端管理密钥放进网页、App 或对话；管理权限测试不能代替普通用户验收
  - 不把私有桶改公开作为上传修复，不只依赖前端隐藏按钮限制操作
  - 不先删除旧头像来掩盖替换失败；先确认新图保存成功，旧文件清理由明确的本人权限控制
  - 不擅自清空存储桶、删除真实用户文件或批量改写历史文件归属
sources:
  - title: Supabase：Storage error codes
    url: https://supabase.com/docs/guides/storage/debugging/error-codes
  - title: Supabase：Storage Access Control
    url: https://supabase.com/docs/guides/storage/security/access-control
  - title: "Supabase：Storage error: 403 Forbidden: 'new row violates row-level security policy' on upload"
    url: https://supabase.com/kb/troubleshooting/storage-error-403-forbidden-new-row-violates-row-level-security-policy-on-upload-a94384
  - title: Supabase：Storage buckets
    url: https://supabase.com/docs/guides/storage/buckets/fundamentals
  - title: Supabase：Storage ownership
    url: https://supabase.com/docs/guides/storage/security/ownership
  - title: Supabase：Standard Uploads
    url: https://supabase.com/docs/guides/storage/uploads/standard-uploads
  - title: Supabase：Row Level Security
    url: https://supabase.com/docs/guides/database/postgres/row-level-security
faq:
  - q: Supabase 上传报 new row violates row-level security policy，一定是没登录吗？
    a: 不一定。身份、路径和策略都要核对；官方还说明，开启 upsert 后，即使登录凭据有效、插入策略正确，缺少匹配的 SELECT 策略也可能报这个错误。
  - q: 把存储桶改成公开，就能解决上传权限吗？
    a: 不能据此判断上传权限已修好。公开桶允许持有文件地址的人读取图片，上传、删除等操作仍受访问控制。
  - q: 只允许 authenticated，是否就只能操作自己的文件？
    a: 不是。它表示请求属于已认证角色，还要让权限条件限制到当前用户自己的路径或文件归属，并验证其他账号无法越权写入。
  - q: 有 owner_id 就会自动阻止别人改文件吗？
    a: 不会。owner_id 记录归属，本身不提供访问控制；需要相应权限策略。管理后台或服务密钥创建的对象不会自动设置用户所有者。
  - q: 两个账号测试是 Supabase 强制规定吗？
    a: 不是，这是本页建议的验收办法。自己的账号能上传，只验证了允许的操作；还要检查另一个账号不能改动你的文件。
  - q: 上传成功后仍显示旧头像，要继续加权限吗？
    a: 先让 AI 核对新文件和头像地址是否保存。官方提醒同路径覆盖可能受 CDN 缓存传播影响，可以评估上传到新路径，再由产品保存新地址。
stuckNext: 若仍失败，把本轮请求结果和修改记录整理好，再交给 AI 继续定位
next: ai-error-messages
aiRun: true
sample: false
---

> 本页处理自己用 AI 做的网站或 App 接入 Supabase 后，用户上传、更换头像被权限拒绝的情况。权限规则以 Supabase 当前官方文档为准；下面的账号测试是建议的验收方法，不代表你的项目已经实测通过。

## <span class="role-tag me">🧑 你来做</span> 先判断：别人能不能看你的头像？

先把要求说清楚：**公开头像可以让别人看，但只能本人上传、更换和删除；私人图片连读取也要限制。** 这是产品选择，由你决定，再交给 AI 配置。

Supabase Storage 是保存图片等文件的服务。Bucket（存储桶）可以理解为一组文件的容器。公开桶里的文件，持有地址的人可以读取；私有桶的读取也受权限控制，还可以通过签名链接临时分享。签名链接就是附带访问许可的地址，不能当成只有本人才能打开的普通地址。[Supabase：Storage buckets](https://supabase.com/docs/guides/storage/buckets/fundamentals)

因此，**把桶改公开不是上传权限的修复办法**。公开只改变读取方式，上传、删除等操作仍要检查权限。不要为了让头像显示出来，把同桶里的私人附件一起公开。

## Supabase 上传头像提示没有权限，先给 AI 什么？

在 Claude / Codex 中打开原项目；需要新建 AI 项目时，先说明现有项目的位置和“登录后上传头像失败”这个目标。给它失败操作和报错原文，不要直接要求“把权限全部打开”。

请 AI 列出这次请求的检查结果：

| 要核对的内容 | 你可以提供的信息 | AI 应查清什么 |
| --- | --- | --- |
| 哪一步失败 | 首次上传、更换旧图，还是点保存资料 | 被拒绝的是文件请求，还是后续保存头像地址的请求 |
| 用的是谁的身份 | 测试账号 A 或 B、是否刚登录 | 上传请求实际识别到的用户，而不只是页面显示的昵称 |
| 文件要放哪里 | 桶名称和文件路径，不知道就说不知道 | 路径是否落在当前用户被允许的范围 |
| 要执行什么操作 | 新增图片，还是替换已有图片 | 所用方法与所需权限是否一致 |

Supabase 官方对存储权限错误的排查同时列出 **RLS 策略**和用户 **Authorization 请求头**。RLS 是“按每条记录判断谁能操作”的权限规则；Authorization 是请求携带身份凭据的位置。截图可以保留名称，但要遮住凭据的值。[Supabase：Storage error codes](https://supabase.com/docs/guides/storage/debugging/error-codes)

`auth.uid()` 是策略取得请求用户 ID 的方式。请求没有可识别的用户 ID 时，它会得到空值；因此页面看起来已登录，还不足以证明上传请求带对了身份。[Supabase：Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)

不会整理现场，照着 [看不懂报错怎么问 AI：照着整理错误原文和操作过程](/articles/ai-error-messages/) 准备材料。若完整错误指向浏览器跨域，再按 [CORS 跨域错误怎么解决：把报错交给 AI，改对接口配置](/articles/cors-error-fix/) 排查，不要把所有失败请求都当成存储权限问题。

## 为什么能上传新图片，却不能替换旧头像？

让 AI 先确认：**更换头像时，是向新路径上传，还是覆盖原路径？** `upsert` 是“文件不存在就新增，存在就覆盖”的选项。按钮都叫“上传”，背后可能做的是不同操作。

| 实际操作 | 官方权限要求 | 让 AI 检查什么 |
| --- | --- | --- |
| 新路径上传，不开启覆盖 | 文件记录的 INSERT，也就是新增权限 | 当前用户是否可以向这个桶、这个路径写入 |
| 使用 upsert 覆盖 | 除 INSERT 外，还需要 SELECT 和 UPDATE，也就是读取和更新权限 | 所需权限是否都覆盖当前用户的目标文件 |

这些文件策略配置在 `storage.objects`，也就是存储文件记录的表上。你不用自己写规则，把表名和操作交给 AI 核对即可。[Supabase：Storage Access Control](https://supabase.com/docs/guides/storage/security/access-control)

官方专门说明了一个容易漏查的情况：开启 `upsert` 后，即使用户凭据有效、允许新增，缺少匹配的读取策略仍可能报 `new row violates row-level security policy`。**这是需要检查的原因之一，不代表所有同名报错都只缺读取权限。**[Supabase：上传时的 RLS 错误](https://supabase.com/kb/troubleshooting/storage-error-403-forbidden-new-row-violates-row-level-security-policy-on-upload-a94384)

如果产品本来每次都用新路径，就不必为了上传打开覆盖。反过来，只关掉覆盖却继续上传到已有路径，也不是修复：默认会遇到 `Asset Already Exists`，即文件已存在。[Supabase：Standard Uploads](https://supabase.com/docs/guides/storage/uploads/standard-uploads)

## AI 接的 Supabase 存储，怎么限制为用户自己的文件？

把验收目标说成具体行为：“A 能换自己的头像，B 不能往 A 的位置上传，也不能覆盖或删除 A 的图片。”不要只说“登录后就能上传”。

可以让 AI 按官方示例评估**目标桶加用户 ID 文件夹**的方案。例如，假设头像桶叫 `avatars`，文件路径采用 `[当前用户ID]/avatar.png`。方括号内容要由真实登录身份生成；策略也要核对路径属于当前请求用户，不能只相信网页传来的文件名。官方提供了按用户 ID 文件夹限制上传的示例。[Supabase：Storage Access Control](https://supabase.com/docs/guides/storage/security/access-control)

已有项目也可能按 `owner_id`，即文件所有者字段来判断。**记录了所有者，不等于已经限制访问。** AI 要检查实际策略；管理后台或服务密钥创建的旧图没有自动设置用户所有者，不能假定它属于当前登录用户。[Supabase：Storage ownership](https://supabase.com/docs/guides/storage/security/ownership)

如果旧头像是所有用户共用的默认图，本页建议保留它，让用户上传自己的新文件，再更新自己的头像地址。让 AI 同时核对地址保存这一步；不要为了换头像给用户修改共享图片的权限。

## 怎么用两个账号确认“修好了，也没开放给别人”？

准备自己控制的普通账号 A、B 和可丢弃的测试图片。先让两个账号分别上传、更换，重新打开个人资料页，确认各自新图保存成功。

接着让 AI 在你的测试范围内，**使用 B 的普通身份尝试操作 A 的测试路径**，再交换账号验证。测试要包含向对方路径新增文件、覆盖已有图和删除已有图。你不需要自己构造请求，但应让 AI 列出请求身份、目标路径、返回结果和操作后文件状态。页面没有按钮，不能代替服务端拒绝越权的证据。

最后退出登录，再试写入。公开头像可以被别人看到，但不能被别人改动；私有图片还要验证 B 无法以自己的身份读取 A 的内容。不要拿 A 已分享的签名链接测试这一点，因为它本来就附带临时访问许可。[Supabase：Storage buckets](https://supabase.com/docs/guides/storage/buckets/fundamentals)

不要让 AI 用 `service_role` 管理密钥演示“已成功”：服务密钥可绕过 RLS，不能证明普通用户权限正确，也不能放进网页或 App。[Supabase：Storage Access Control](https://supabase.com/docs/guides/storage/security/access-control)

如果文件请求已成功但头像仍没变，先查产品是否保存了新地址，再查缓存。Supabase 提醒，同路径覆盖可能因 CDN（把图片缓存到不同地点的分发服务）传播更新而短暂显示旧内容，建议尽可能上传到新路径。此时让 AI 评估“新路径上传后保存新地址”，不要继续扩大权限，也不要先删掉可用的旧头像。[Supabase：Standard Uploads](https://supabase.com/docs/guides/storage/uploads/standard-uploads)
