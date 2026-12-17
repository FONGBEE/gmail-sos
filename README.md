# Gmail SOS · 舅妈舅舅我｜Gmail 注册与谷歌账号找回

![晓峰的 Gmail SOS「舅妈舅舅我」开源排查工具](assets/gmail-sos.svg)

**Gmail 注册不了？** 看到「[此电话号码无法用于进行验证](docs/guide.md#phone-rejected)」，先查号码。页面让你输入验证码，就查[为什么收不到短信](docs/guide.md#sms-missing)。扫码后手机自动打开了短信编辑器？这次要查的是[短信为什么发不出去](docs/guide.md#qr-send-failed)。

我是[晓峰 Xiaofeng（FONGBEE）](https://github.com/FONGBEE)，做外贸，也做 [AI 实战工具](https://www.dingxiaofeng.com/)。Gmail SOS 是我做的免费开源 AI Skill，收录了 Google 账号注册、+86 手机验证、旧账号找回和 Antigravity 登录的 42 种常见问题。

**[复制通用版给 AI](docs/universal.md)**　豆包、WorkBuddy、Gemini、ChatGPT、Claude 都可以从普通对话开始。无需安装。

**[反重力能登录但不能用？](#antigravity-check)** 先对照网络，再查模型和账号资格。附[复制给 GPT 的 Computer Use 核对清单](#computer-use)。

**以前注册过？先试试找回旧账号。** [忘了邮箱地址](https://accounts.google.com/signin/usernamerecovery) · [记得邮箱，但登录不了](https://accounts.google.com/signin/recovery)

**[下载互动排查工具](https://github.com/FONGBEE/gmail-sos/raw/refs/heads/main/downloads/gmail-sos-web.zip)**　·　[按报错查 42 种情况](docs/guide.md)　·　[下载 AI Skill](https://github.com/FONGBEE/gmail-sos/raw/refs/heads/main/downloads/gmail-sos.zip)

下载互动版，解压后用浏览器打开 `gmail-sos.html`，跟着问题一步步选。自查在本机完成，无需安装 AI，也不会读取你的 Google 账号。打开官方链接需要联网。

本项目独立开源，与 Google 无隶属关系。**排查建议不保证解决问题。** 注册、验证、地区更正和服务资格均以 Google 官方要求及审核结果为准。

## Gmail 注册失败、账号登录不了，该查哪一步？

| 卡在哪一步 | 选最接近的情况 |
| --- | --- |
| 创建 Google 账号 | [注册页打不开](docs/guide.md#page-unreachable) · [下一步没反应](docs/guide.md#browser-unsupported) · [用户名已被使用](docs/guide.md#username-taken) |
| 手机号验证 | [+86 格式](docs/guide.md#phone-format) · [号码被拒](docs/guide.md#phone-rejected) · [验证次数过多](docs/guide.md#phone-limit) · [收不到验证码](docs/guide.md#sms-missing) · [能跳过吗](docs/guide.md#phone-optional) · [请稍后重试](docs/guide.md#retry-later) |
| 二维码与短信 | [扫不了码](docs/guide.md#qr-scan) · [扫码后短信发不出](docs/guide.md#qr-send-failed) · [已发送，电脑仍在等](docs/guide.md#qr-pending) |
| 地址与地区 | [付款资料国家](docs/guide.md#payments-country) · [账号关联地区](docs/guide.md#country-association) · [申请后仍未变更](docs/guide.md#country-pending) · [Play 商店](docs/guide.md#play-country) |
| 旧账号找回 | [忘了邮箱](docs/guide.md#forgot-email) · [密码或验证问题](docs/guide.md#sign-in) · [近期误删](docs/guide.md#recently-deleted) · [恢复请求待处理](docs/guide.md#recovery-pending) · [账号被盗](docs/guide.md#account-compromised) |
| 已有账号 | [没有 Gmail 收件箱](docs/guide.md#add-gmail) · [登录失败](docs/guide.md#sign-in) · [Gemini 不可用](docs/guide.md#gemini) · [AI Studio 提示 403](docs/guide.md#ai-studio) |
| 账号停用或验证循环 | [反复验证身份](docs/guide.md#verification-loop) · [账号已停用](docs/guide.md#account-disabled) · [申诉审核不通过](docs/guide.md#disabled-appeal) |
| 反重力能登录但不能用 | [发消息没反应、模型重试或额度用完](docs/guide.md#antigravity-unusable) · [买号也不行，能确定是 IP 的问题吗？](docs/guide.md#account-ownership) |
| Antigravity（反重力） | [浏览器成功但客户端还在转圈](docs/guide.md#antigravity-login) · [not eligible 或地区不支持](docs/guide.md#antigravity-eligibility) · [扫码或年龄验证](docs/guide.md#antigravity-verification) |
| Antigravity 报错 | [invalid_grant](docs/guide.md#antigravity-grant) · [EOF](docs/guide.md#antigravity-eof) · [context deadline exceeded](docs/guide.md#antigravity-timeout) · [Reset Onboarding](docs/guide.md#antigravity-reset) |

## 忘了 Gmail 邮箱地址或密码，怎么找回旧的 Google 账号？

- **忘了地址。** 旧手机如果还登录着，先点头像查看邮箱，别急着退出。仍然找不到，就在 Google 的[找回登录地址](https://accounts.google.com/signin/usernamerecovery)页面，用关联的手机号或辅助邮箱和登记的全名验证身份。
- **记得地址，忘了密码或换了手机。** 在常用设备、浏览器和地点打开[账号恢复页](https://accounts.google.com/signin/recovery)。最近误删的账号也可以尽快尝试，能否恢复以 Google 结果为准。
- **已经申请恢复。** 按[暂缓处理说明](https://support.google.com/accounts/answer/9412469?hl=zh-Hans)查看本次提示。看到匹配邮箱、收到邮件和能够重新登录是三个不同的结果。

只有你本人能完成身份验证。请勿向 AI、社群或任何代办人员发送验证码、旧密码、恢复链接或匹配列表。详见 [Google 恢复帮助](https://support.google.com/accounts/answer/7682439?hl=zh-Hans)。

## 谷歌账号注册一直转圈，怎么判断是不是网络或 VPS 的问题？

| 账号进度 | 先确认什么 |
| --- | --- |
| 注册中 | 页面有没有接受号码？下一步要你收验证码、扫码，还是主动发短信？ |
| 新账号 | 能登录 Google 吗？能否打开 Gmail 收件箱？用已有邮箱创建的 Google 账号可能还没有 Gmail 地址。 |
| 老账号 | 以前能用的哪一步现在失败了？若 Gmail 仍正常，先查出错的产品和当前登录的账号。 |

再看网络。可以选**公用网络、自有 VPS、日常网络**，拿不准就选**不清楚**。网页打不开时，先用原设备打开 Google 官方帮助页，看看是所有页面都打不开，还是只有注册页出错。无需提供 IP 地址。

**不建议用来源不清的公用节点登录或填资料。** 如果公开帮助页也打不开，结束本次验证后，保持浏览器和设备不变，换到可信的日常网络对照一次。暂时不换，线路影响就无法排除，号码、短信等明确提示仍能继续查。

**自有 VPS 的机房所在地不能当作你的住址。** 即使服务器只归你使用，也不能据此判断 Google 账号的关联地区或某项服务的使用资格。

## +86 手机号验证失败，为什么 Gmail 收不到验证码？

### 此电话号码无法用于进行验证

先核对国家或地区代码和号码。页面已经单列 `+86` 时，检查号码框里有没有重复填写区号。

号码无误、提示依旧时，[Google 的电话验证帮助](https://support.google.com/accounts/answer/114129?hl=zh-Hans)建议换一个你有权使用的号码。没有合适号码、页面也没提供其他方式时先停下。若只显示[「请稍后重试」](docs/guide.md#retry-later)，目前还无法判断号码是否已达验证上限。

### Google 提示已发送验证码，手机没收到短信

核对页面上的号码尾号、手机实际使用的收信卡和拦截箱，等几分钟。若页面提供「接听电话」，可以试用语音验证。

### 注册 Gmail 扫码后发不出短信，或已发送但电脑还在等

如果手机打开了短信编辑器，先确认是你刚在 Google 官方页面发起的流程，再核对发信卡、目标和资费。不确定就取消。若手机显示「已发送」，回到最初的电脑页面查看结果。页面还在等时，别连续重发。

**联系运营商时可以这样问**，选符合你情况的一句即可。

> 收不到短信时　「我在今天［填时间］申请了 Google 验证短信，能帮我查一下这张卡接收验证短信有没有限制或拦截记录吗？」
>
> 短信发不出时　「我的手机发送验证短信时显示未送达。能帮我查一下这张卡能否向这类号码发短信？如果涉及国际短信或短码，怎么收费？」

## 谷歌账号反复验证，算被封了吗？

先缓一缓。卡在验证这一步很折腾，也不代表你做错了什么。看看页面上最早出现的那句提示，再决定要不要继续。

- **想跳过手机号验证。** [创建账号时添加联系电话](https://support.google.com/accounts/answer/27441?hl=zh-Hans)可能是可选项。若当前页面明确要求[完成验证](https://support.google.com/accounts/answer/114129?hl=zh-Hans)，只用页面给出的方式。没有能用的选项就先暂停。
- **反复要求验证身份。** [先分清登录和修改设置](docs/guide.md#verification-loop)。若显示尝试过多，按提示暂停。仅凭失败次数没法判断 IP 被封。
- **明确写着账号已停用。** 从[官方停用说明](https://support.google.com/accounts/answer/40695?hl=zh-Hans)查看能否申诉。已提交就先看通知，部分违规的申诉审核有次数上限。

<a id="antigravity-check"></a>

## 反重力能登录但不能用，怎么查网络和账号地区？

先回到 **Antigravity 客户端**。如果只有浏览器提示登录成功，客户端还在等，请看[登录没有完成](docs/guide.md#antigravity-login)。客户端已经显示你的账号，就看发出第一条消息时的提示。

| 你看到的情况 | 先做这一件事 |
| --- | --- |
| 一直转圈，没有具体提示 | 按下方方法对照网络，保留当前登录 |
| Model unavailable, retrying | 等倒计时自动重试。持续失败且有套餐内可用的其他模型时，再试另一个模型。[官方排障](https://antigravity.google/docs/troubleshooting/) |
| 已达到用量上限或模型没有权限 | 按提示查额度、恢复时间和可用模型。单位账号请管理员核对许可 |
| not eligible、Detected location CN | 先对照[官方支持地区、年龄和账号类型](https://antigravity.google/docs/faq/)，再查同一账号的条款版本 |
| 已申请地区更正，功能仍不可用 | 先查回执。获批后分别核对条款是否更新、原操作是否恢复，别重复申请 |

### 第一步，分清哪台设备在使用网络

我不建议在来路不明的公用节点上登录或填表。自管网络方便检查配置。使用自有 VPS 时，先弄清客户端在本机还是远程桌面里运行。远程应用可能仍走原来的出口，换本机 Wi-Fi 不一定测得到。想学习自己维护，可以在 YouTube 搜「自建 VPS 网络排障 DNS HTTPS 超时」。视频仅供学习，不执行陌生脚本，不分享密钥。

**只换一个条件。** 如果没有验证、限次、自动重试、扣费或执行任务的风险，保留同一个人账号、设备、客户端和模型。以刚才的失败为对照，换一条可信且允许使用的网络，在无文件权限的空白会话试一次同样的简短请求，例如「只回复 OK」。不方便换就记录「网络未核实」。

- **只在原线路失败**，优先查该线路和客户端的网络设置。一次对照无法证明 IP 被封。
- **两条线路都失败**，回到最早的提示。仅凭 Gmail 能收信，无法判断模型请求是否成功。
- **换账号也失败**，先别继续花钱。卖家可能仍能找回账号，别在里面放客户资料或绑定付款方式。[已经买过账号怎么办](docs/guide.md#account-ownership)

<a id="computer-use"></a>

### 第二步，用 GPT 的 Computer Use 核对付款地址、账号关联和申请进度

只想确认账号地区，直接查已登录的[条款版本](https://policies.google.com/terms?hl=zh-CN)，无需开通付款。想一起核对付款地址，把下面整段复制给支持浏览器操作的助手。普通聊天可以按同一份清单指路。互动版选「反重力能登录但不能用」后，也能随时复制当前排查进度。

```text
请帮我排查 Antigravity 已登录却无法使用。先区分浏览器和客户端，只看首条脱敏提示。确认正在操作哪台设备。云浏览器不能代表我本机或 VPS 的网络。

在本人可信的设备、网络上，等我明确授权后，再用 Computer Use 只读核对以下页面。我本人登录并确认同一账号。不能查看时请写明未核实，告诉我自己看哪个字段。
1. 按 https://support.google.com/googlepay/answer/7644076?hl=zh-Hans#changecountry 核对 https://payments.google.com/payments/home#settings 中所选资料的国家。区分文字、法定地址和银行卡账单地址。不创建或关闭付款资料。
2. 在 https://policies.google.com/terms?hl=zh-CN 核对国家/地区版本，与我确认的真实居住地比较。确认是否已申请。有回执就先看状态，不重复提交。
3. 仅在关联确实有误、确认未提交且我另行同意时，打开 https://policies.google.com/country-association-form 。按我确认的事实辅助预填可撤回、非敏感且不会自动保存的选项，回读国家和理由，停在提交前。不要用服务器城市推定住所或代选旅行。
4. 私密资料、登录、验证、保存和提交交还给我。不要收集或复述完整地址、邮箱、付款信息、验证码、授权链接或令牌。按付款国家、账号关联、申请进度、原操作复测四项报告，分清页面实见、本人自述或未核实。最后给一个下一步。
```

例如，你确实移居美国，条款仍显示原居住地且尚未申请，才考虑按真实情况申请更正为美国。若只是洛杉矶的 VPS，保留真实资料即可。**提交后请认准确认页或通知。** 尚未收到结果就先歇一歇，不需要连续登录。获批后再测原来的操作。仍有问题可向 [Antigravity 支持](https://antigravity.google/support/)提供时间、版本、脱敏提示和对照结果。

## 谷歌账号怎么改地区？付款地址改成英文有用吗？

**把地址翻译成英文不会改变国家。** 如果 Gmail 能用，只有 Gemini、AI Studio 或 Antigravity 报地区错误，先确认是哪个产品、哪个账号在报错，再核对这些地方。

| 你要确认的事 | 去哪里看 |
| --- | --- |
| 付款资料的国家或账单地址 | [Google 付款资料说明](https://support.google.com/googlepay/answer/7644076?hl=zh-Hans#changecountry) |
| 账号关联地区 | 登录目标账号，在 [Google 服务条款](https://policies.google.com/terms?hl=zh-CN) 看「国家/地区版本」 |
| 提交过更正申请，有没有生效 | [按确认页或通知复查](docs/guide.md#country-pending)，再回原产品复测 |
| 只有 Google Play 商店国家不对 | [核对 Play 商店的设置和资格](docs/guide.md#play-country) |

仅当账号关联与真实居住地不符、确认没有待处理申请时，再看[官方更正流程](docs/guide.md#country-association)。不要按 VPS 的机房地址填表。AI 可在授权范围内协助核对，最后由你本人确认和提交。

## Gmail 正常，为什么 Antigravity（反重力）登录不上？

**浏览器提示成功，IDE 还在转圈。** 回到发起登录的那个窗口，确认客户端有没有显示目标账号。桌面 App 的 Back 按钮只在相应界面适用。独立 IDE、扩展或远程桌面先核对登录会话。不要把回调网址或授权码发给 AI。[查看登录排查](docs/guide.md#antigravity-login)

**开了会员仍显示 not eligible 或 Detected location CN。** 对照 [Antigravity 官方 FAQ](https://antigravity.google/docs/faq/) 核实可用地区、账号类型和年龄。当前要求年满 18 岁。再用同一账号查条款版本和真实居住地是否相符。已经申请更正，先看回执。仅将付款地址改写成英文不会改变账号关联地区。

**弹出二维码。** 先看要求确认登录、发送短信还是验证年龄。需要年龄验证时，由本人按页面说明选择可用方式。请勿将二维码、证件或自拍发送到聊天或讨论区。[查看具体操作](docs/guide.md#antigravity-verification)

## 如何在豆包、WorkBuddy、Gemini、ChatGPT 和 Claude 使用 Gmail SOS？

**最简单的用法**　打开[通用对话版](docs/universal.md)，复制整段文字，粘贴到任一平台，再加一句自己的情况。只写设备、步骤和脱敏报错。下载的互动工具里也能点「问 AI」复制。报错已经选好，就点「复制当前排查给 AI」，连同相关步骤和依据一起带走。

> 例如「我的电脑刚注册了 Google 账号。用自有 VPS，Gmail 能收信，但 Antigravity 显示 not eligible。先告诉我应该核对哪一项。」

**想反复使用**　有原生技能入口时，WorkBuddy 用下表专用包，其他平台用上方的 `gmail-sos.zip` 技能包，里面有 42 条排查、来源和浏览器协助说明。别选互动工具或 GitHub 整仓源码压缩包。入口以当前客户端、套餐和管理员设置为准。

| 平台 | 怎么用 |
| --- | --- |
| 豆包 | 直接[复制通用版](docs/universal.md)到对话。豆包的[技能规范](https://open.doubao.com/apps-plugin/docs/core-concepts/skill-guidelines)面向插件开发者，普通聊天不需要配置插件。 |
| [WorkBuddy](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market) | 下载 [WorkBuddy 专用包](https://github.com/FONGBEE/gmail-sos/raw/refs/heads/main/downloads/gmail-sos-workbuddy.zip)，在「技能 → 添加技能 → 上传技能」中选择它。包含[中英文说明和示例](https://open.workbuddy.cn/docs/skill)。 |
| [Gemini](https://support.google.com/gemini/answer/17094296?hl=zh-Hans) | 在 Skill 页面选择上传。先解压技能包，选直接包含 `SKILL.md` 的 `gmail-sos` 文件夹，一起带入参考文件。 |
| [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | 支持的工作区可从 Skills → Add → Upload from your computer 导入。没有入口就用通用对话版。 |
| [Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude) | 在 Skills 中选择上传自定义技能，选 `gmail-sos.zip` 后启用。需满足平台的工具与组织权限要求。 |

普通对话只在当前上下文中使用这些说明。复制前可预览，自己决定是否发给 AI。看不到浏览器时，AI 可以给你下一步操作和判断方法。

### 让 AI 核对账号地区，提交后再复查

这一步需要客户端具备浏览器协助能力，并能看到你授权的指定页面。使用 ChatGPT 时可先看[浏览器说明](https://help.openai.com/en/articles/20001280-using-cloud-browser-in-chatgpt)。你也可以自己查看，只告诉 AI 去掉个人信息的结果。

**能用 Gmail，但 Gemini 报地区错误**

```text
这个个人账号用了一段时间，Gmail 能收发邮件，网页版 Gemini 提示地区不可用。
我在［填实际使用的国家或地区］使用自有 VPS。先核对产品资格，别把机房当作住址。
我授权你查看我已登录并指定的 Google 服务条款页，核对国家或地区版本。
告诉我实际看到的结果和还缺的证据。不要打开邮箱、改付款资料或提交表单。
```

若[关联地区](docs/guide.md#country-association)确实有误，可请 AI 按你确认的事实协助预填可撤回、不会自动保存的选项。身份资料由你本人填写，保存或提交前由你核对并操作。

**已点提交，想知道申请到了哪一步**

```text
我已点过提交。请只查看我授权的确认页，区分已提交、审核中和已获批。
没有回执或明确提示时，告诉我结果待确认，不要重新提交。
等我确认获批并授权相关页面后，请核对同一账号的条款页，再复查网页版 Gemini。
把地区是否更新、服务是否恢复分开告诉我。
```

### 安装到 Codex 或 Claude Code

1. [下载独立 Skill 压缩包](https://github.com/FONGBEE/gmail-sos/raw/refs/heads/main/downloads/gmail-sos.zip)并解压，也可以从[源码目录](skills/gmail-sos/)取得。安装前先读 [SKILL.md](skills/gmail-sos/SKILL.md)。
2. 找到直接包含 `SKILL.md`、`references/` 和 `agents/` 的 `gmail-sos` 文件夹。把整个文件夹复制到下表对应的目录，保留里面的文件。目录不存在时可先新建。若已有同名文件夹，先核对版本并保留自己的修改。
3. 新开一个会话，按下表调用。把示例里的报错替换成你看到的提示。

| 本机工具 | 复制到 | 在对话框输入 |
| --- | --- | --- |
| [Codex CLI 或 IDE 扩展](https://learn.chatgpt.com/docs/build-skills) | `~/.agents/skills/` | `$gmail-sos 注册时提示此电话号码用于验证的次数过多` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/` | `/gmail-sos Gmail 能登录，Gemini 提示地区不可用` |

`~` 表示当前用户的主目录。以 Codex 为例，安装后应能找到 `~/.agents/skills/gmail-sos/SKILL.md`。如果工具找不到 Skill，先检查是否多套了一层同名目录，再用 `/skills` 查看列表。具体支持情况取决于客户端版本和工作区设置。

## 常见问题

**能查出 IP 风险分数，或者多久能恢复验证吗？**

不能。仅凭报错无法推算 Google 内部判断、号码剩余次数或固定恢复时间。页面明确给出重试时间时，按页面提示操作。

**Gmail 能用，为什么 Gemini 还是提示地区不可用？**

先核对[网页版 Gemini 的支持范围](https://support.google.com/gemini/answer/13575153?hl=zh-Hans)和账号资格。付款地址、Google 账号关联地区和 Play 商店国家有各自的规则。若账号关联与真实居住情况不符，再查看[官方说明与更正步骤](docs/guide.md#country-association)。

**账号地区一年只能改一次吗？**

[Google 说明](https://policies.google.com/faq?hl=zh-CN)提到搬家后系统自动更新关联地区可能需要约一年。不能据此推算手动更正每年只有一次机会。请以个人表单和通知里的限制、审批结果为准。不要反复提交。

**安装后会自动查看或更改我的 Google 账号吗？**

安装本身不授予浏览器权限。只有在客户端支持、你明确授权并指定页面时，AI 才能协助核对设置。登录、扫码、验证、保存和提交由你本人完成。详见[浏览器协助范围](skills/gmail-sos/references/browser.md)。

**请保护好账号。** 不要把手机号、密码、验证码、短信正文、验证链接、登录二维码或未打码的截图发到聊天、社群或 GitHub。这个项目不提供代注册、接码或绕过验证的服务。

## 关于作者晓峰（FONGBEE）

客户等着收报价，邮箱却登录不了，谁都会着急。我做 Gmail SOS，是希望你跟着页面上那一句报错，就能找到下一步。我还在分享怎么用 AI 做[海外客户背调](https://github.com/FONGBEE/osint-agent)和外贸获客。

帮你找到原因了？欢迎给 [Gmail SOS 点个 Star](https://github.com/FONGBEE/gmail-sos)，下次好找。想看我继续做哪些工具，可以在 [GitHub 关注晓峰](https://github.com/FONGBEE)，或来 [www.dingxiaofeng.com](https://www.dingxiaofeng.com/) 看 AI 和外贸实战。

<a href="assets/community.png"><img src="assets/community.png" alt="晓峰免费社群二维码，与 Google 验证无关" width="156"></a>

**晓峰的免费社群，自愿加入。** 这个二维码与 Google 验证无关，使用工具无需加群。手机上可以[打开二维码大图](assets/community.png)保存到相册，再用微信扫一扫从相册识别。

*Gmail SOS by Xiaofeng is an open-source AI skill for Gmail signup, phone verification, Google Account recovery and Antigravity sign-in.*

项目采用 [MIT 许可证](LICENSE)。发现页面有变化，欢迎提交去掉个人信息的报错原文和相关官方帮助链接。
