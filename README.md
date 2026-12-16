# Gmail SOS · 舅妈舅舅我

![Gmail SOS「舅妈舅舅我」—— Gmail 注册与 Google 账号排查助手](assets/gmail-sos.svg)

**Gmail 注册不了？** 先看卡在哪一步。Gmail SOS 帮你分清是 +86 号码被拒、验证码收不到，还是扫码后短信发不出去。已经能用 Gmail，也可以查 Google 账号地区和 Gemini、AI Studio 的使用条件。

**以前注册过？先试试找回旧账号。** [忘了邮箱地址](https://accounts.google.com/signin/usernamerecovery) · [记得邮箱，但登录不了](https://accounts.google.com/signin/recovery)

**[下载互动排查工具](https://github.com/FONGBEE/gmail-sos/raw/refs/heads/main/downloads/gmail-sos-web.zip)**　·　[按报错查 30 种情况](docs/guide.md)　·　[下载 AI Skill](https://github.com/FONGBEE/gmail-sos/raw/refs/heads/main/downloads/gmail-sos.zip)

**不知道从哪查**，下载互动版，解压后用浏览器打开 `gmail-sos.html`，跟着问题一步步选。自查在本机完成，无需安装 AI，也不会读取你的 Google 账号。打开官方链接需要联网。

**已有明确报错**，直接点下表。想请 AI 接着查，可把自查摘要交给它。在支持浏览器操作的客户端里，你还可以授权 AI 实际核对指定的设置页。

本项目独立开源，与 Google 无隶属关系。**排查建议不保证解决问题。** 注册、验证、地区更正和服务资格均以 Google 官方要求及审核结果为准。

## 先找你看见的提示

| 卡在哪一步 | 选最接近的情况 |
| --- | --- |
| 创建 Google 账号 | [注册页打不开](docs/guide.md#page-unreachable) · [下一步没反应](docs/guide.md#browser-unsupported) · [用户名已被使用](docs/guide.md#username-taken) |
| 手机号验证 | [+86 格式](docs/guide.md#phone-format) · [号码被拒](docs/guide.md#phone-rejected) · [验证次数过多](docs/guide.md#phone-limit) · [收不到验证码](docs/guide.md#sms-missing) |
| 二维码与短信 | [扫不了码](docs/guide.md#qr-scan) · [扫码后短信发不出](docs/guide.md#qr-send-failed) · [已发送，电脑仍在等](docs/guide.md#qr-pending) |
| 地址与地区 | [付款资料国家](docs/guide.md#payments-country) · [账号关联地区](docs/guide.md#country-association) · [申请后仍未变更](docs/guide.md#country-pending) · [Play 商店](docs/guide.md#play-country) |
| 旧账号找回 | [忘了邮箱](docs/guide.md#forgot-email) · [密码或验证问题](docs/guide.md#sign-in) · [近期误删](docs/guide.md#recently-deleted) · [恢复请求待处理](docs/guide.md#recovery-pending) · [账号被盗](docs/guide.md#account-compromised) |
| 已有账号 | [没有 Gmail 收件箱](docs/guide.md#add-gmail) · [登录失败](docs/guide.md#sign-in) · [Gemini 不可用](docs/guide.md#gemini) · [AI Studio 提示 403](docs/guide.md#ai-studio) |

## 还记得以前的邮箱吗？

- **忘了地址。** 旧手机如果还登录着，先点头像查看邮箱，别急着退出。仍然找不到，就在 Google 的[找回登录地址](https://accounts.google.com/signin/usernamerecovery)页面，用关联的手机号或辅助邮箱和登记的全名验证身份。
- **记得地址，忘了密码或换了手机。** 在常用设备、浏览器和地点打开[账号恢复页](https://accounts.google.com/signin/recovery)。最近误删的账号也可以尽快尝试，能否恢复以 Google 结果为准。
- **已经申请恢复。** 按[暂缓处理说明](https://support.google.com/accounts/answer/9412469?hl=zh-Hans)查看本次提示。看到匹配邮箱、收到邮件和能够重新登录是三个不同的结果。

只有你本人能完成身份验证。请勿向 AI、社群或任何代办人员发送验证码、旧密码、恢复链接或匹配列表。详见 [Google 恢复帮助](https://support.google.com/accounts/answer/7682439?hl=zh-Hans)。

## 先分清账号进度和网络环境

| 账号进度 | 先确认什么 |
| --- | --- |
| 注册中 | 页面有没有接受号码？下一步要你收验证码、扫码，还是主动发短信？ |
| 新账号 | 能登录 Google 吗？能否打开 Gmail 收件箱？用已有邮箱创建的 Google 账号可能还没有 Gmail 地址。 |
| 老账号 | 以前能用的哪一步现在失败了？若 Gmail 仍正常，先查出错的产品和当前登录的账号。 |

再看网络。可以选**公用网络、自有 VPS、日常网络**，拿不准就选**不清楚**。网页打不开时，先用原设备打开 Google 官方帮助页，看看是所有页面都打不开，还是只有注册页出错。无需提供 IP 地址。

**不建议用来源不清的公用节点登录或填资料。** 如果公开帮助页也打不开，结束本次验证后，保持浏览器和设备不变，换到可信的日常网络对照一次。暂时不换，线路影响就无法排除，号码、短信等明确提示仍能继续查。

**自有 VPS 的机房所在地不能当作你的住址。** 即使服务器只归你使用，也不能据此判断 Google 账号的关联地区或某项服务的使用资格。

## 手机验证卡住了，先看短信方向

**还没发就被拒。** 如果提示「此电话号码无法用于进行验证」，先核对国家或地区代码和号码。页面已经单列 `+86` 时，检查号码框里有没有重复填写区号。

号码无误、提示依旧时，[Google 的电话验证帮助](https://support.google.com/accounts/answer/114129?hl=zh-Hans)建议换一个你有权使用的号码。没有合适号码、页面也没提供其他方式时先停下。若只显示[「请稍后重试」](docs/guide.md#retry-later)，目前还无法判断号码是否已达验证上限。

**页面让你输入验证码。** 在自己手机上核对收信卡和拦截箱，等几分钟。若页面提供「接听电话」，可以试用语音验证。

**扫码后打开了短信编辑器。** 先确认是你刚在 Google 官方页面发起的流程，再核对发信卡、目标和资费。不确定就取消。若手机显示「已发送」，回到最初的电脑页面查看结果。页面还在等时，别连续重发。

**联系运营商时可以这样问**，选符合你情况的一句即可。

> 收不到短信时　「我在今天［填时间］申请了 Google 验证短信，能帮我查一下这张卡接收验证短信有没有限制或拦截记录吗？」
>
> 短信发不出时　「我的手机发送验证短信时显示未送达。能帮我查一下这张卡能否向这类号码发短信？如果涉及国际短信或短码，怎么收费？」

## 想用 AI 一步步查

### 不装 Skill，直接问 ChatGPT

如果没有安装 Skill 的入口，可以复制下面这段，把第一行换成自己的情况。只写设备、步骤和去掉个人信息的提示。普通对话未必能读取本仓库，你也可以把[自查表](docs/guide.md)里对应的那一条一起贴进去。

```text
我正在用电脑注册 Gmail，用的是公用网络。扫码后手机打开短信编辑器，发送后显示「未送达」。
请根据这一步和 Google 官方帮助排查。信息不够时，每次只问一个问题。
先给我一个可执行的检查，说明预期看到什么、何时该停，并附官方出处。
如果无法打开官方资料，请明确告诉我哪些还没核实。
请勿索要个人信息、验证码或二维码，也不要替我登录或提交。
```

### 让 AI 核对账号地区，提交后再复查

如果你的 ChatGPT 工作区支持[安装 Skill](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)，可以在技能设置中上传下方的独立压缩包。请先确认客户端具备[浏览器协助能力](https://help.openai.com/en/articles/20001280-using-cloud-browser-in-chatgpt)。没有浏览器权限时，AI 只能指导你自己查看。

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

**安装后会自动查看或更改我的 Google 账号吗？**

安装本身不授予浏览器权限。只有在客户端支持、你明确授权并指定页面时，AI 才能协助核对设置。登录、扫码、验证、保存和提交由你本人完成。详见[浏览器协助范围](skills/gmail-sos/references/browser.md)。

**请保护好账号。** 不要把手机号、密码、验证码、短信正文、验证链接、登录二维码或未打码的截图发到聊天、社群或 GitHub。这个项目不提供代注册、接码或绕过验证的服务。

## 作者

我是[晓峰](https://github.com/FONGBEE)，做外贸，也做 AI 工具。我把这些报错分开整理，希望你遇到问题时能找到具体的下一步，少做几次无效尝试。

[看我的其他开源工具](https://github.com/FONGBEE)　·　[访问 www.dingxiaofeng.com](https://www.dingxiaofeng.com/)

<a href="assets/community.png"><img src="assets/community.png" alt="晓峰免费社群二维码，与 Google 验证无关" width="156"></a>

**晓峰的免费社群，自愿加入。** 这个二维码与 Google 验证无关，使用工具无需加群。手机上可以[打开二维码大图](assets/community.png)保存到相册，再用微信扫一扫从相册识别。

项目采用 [MIT 许可证](LICENSE)。发现页面有变化，欢迎提交去掉个人信息的报错原文和相关官方帮助链接。
