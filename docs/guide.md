<a id="top"></a>

# Gmail 注册不了？Google 账号和 Antigravity 登录排查表

**Gmail SOS · 舅妈舅舅我**　由 [晓峰 Xiaofeng（FONGBEE）](https://www.dingxiaofeng.com/) 整理。42 种情况按页面提示分类，附官方帮助和技术文档。

**从报错开始**　[+86 手机号验证失败](#phone-rejected) · [Gmail 收不到验证码](#sms-missing) · [扫码后短信发不出去](#qr-send-failed) · [谷歌账号地区不对](#country-association) · [反重力能登录但不能用](#antigravity-unusable) · [Antigravity 登录转圈](#antigravity-login) · [not eligible](#antigravity-eligibility)

**以前有账号？** 先试试[找回登录邮箱](https://accounts.google.com/signin/usernamerecovery)或[恢复 Google 账号](https://accounts.google.com/signin/recovery)。仍有设备登录着时先不要退出。

资料核对日期 2026-12-17　·　[下载互动自查页](https://github.com/FONGBEE/gmail-sos/raw/refs/heads/main/downloads/gmail-sos-web.zip)　·　[复制给 AI](universal.md)　·　[安装与说明](../README.md)

**保护你的账号**　验证、登录和提交都在 Google 官方页面完成。不要把号码、验证码或扫码页面发给别人。

**注册与页面**

- [找不到「创建账号」，或不知道要不要新建 Gmail](#signup-entry)
- [注册页打不开、连接超时或一直转圈](#page-unreachable)
- [浏览器不受支持，或点「下一步」没反应](#browser-unsupported)
- [提示「不允许使用此用户名」或格式有误](#username-invalid)
- [用户名已被使用，加点后仍不能注册](#username-taken)
- [用了现有邮箱，却没收到验证邮件](#email-missing)
- [填完生日提示年龄不符，或要求家长协助](#age-requirement)

**手机号验证**

- [此电话号码无法用于进行验证](#phone-rejected)
- [此电话号码用于验证的次数过多](#phone-limit)
- [页面说已发送验证码，手机却没收到](#sms-missing)
- [号码格式无效，或不知道 +86 怎么填](#phone-format)
- [只提示「尝试次数过多」或「请稍后重试」](#retry-later)
- [注册 Gmail 能跳过手机号验证吗？](#phone-optional)

**扫码与主动短信**

- [电脑出现二维码，扫不出来或没有第二台设备](#qr-scan)
- [扫码后要我发短信，但发不出去](#qr-send-failed)
- [短信已发出，回到电脑仍显示未验证](#qr-pending)
- [有人发来二维码，或索要验证码帮我注册](#qr-suspicious)

**付款地址与账号地区**

- [同一国家内搬家，或只想改账单地址](#payments-address)
- [付款地址是中文，要改成英文或美国地址吗？](#payments-country)
- [条款页显示的国家或地区与实际居住地不符](#country-association)
- [已申请更正地区，仍在审核或显示原地区](#country-pending)
- [Play 商店国家不对，或无法更改购买地区](#play-country)

**找回旧账号、登录与服务**

- [能登录 Google，却没有 @gmail.com 邮箱](#add-gmail)
- [找不到旧账号，忘了 Gmail 地址或用户名](#forgot-email)
- [记得邮箱，但忘记密码或无法完成登录验证](#sign-in)
- [最近误删了自己的 Google 账号](#recently-deleted)
- [账号恢复请求已收到，提示暂缓处理](#recovery-pending)
- [怀疑账号被盗，密码或辅助信息被别人改了](#account-compromised)
- [登录时明确提示「您的账号已停用」](#account-disabled)
- [能用 Gmail，Gemini 却提示地区或账号不可用](#gemini)
- [AI Studio 打不开、提示 403 或跳到地区列表](#ai-studio)
- [一直提示「请验证您的身份」，验证完又回到原页](#verification-loop)
- [账号停用申诉审核中，或提示申诉未获批准](#disabled-appeal)
- [买号也不行，换账号还是用不了，能确定是网络问题吗？](#account-ownership)

**Antigravity 登录与验证**

- [Antigravity（反重力）能登录但不能用，发消息没反应](#antigravity-unusable)
- [Antigravity 登录转圈，浏览器成功但客户端没反应](#antigravity-login)
- [Antigravity 提示 not eligible、地区不支持或 Detected location CN](#antigravity-eligibility)
- [Antigravity 扫码、年龄或自拍视频验证过不去](#antigravity-verification)
- [Antigravity 登录显示 invalid_grant](#antigravity-grant)
- [Antigravity 登录或连接出现 EOF / unexpected EOF](#antigravity-eof)
- [Antigravity 显示 context deadline exceeded 或登录超时](#antigravity-timeout)
- [看到 Reset Onboarding，要不要重置登录引导？](#antigravity-reset)

## 注册与页面

<a id="signup-entry"></a>

### 找不到「创建账号」，或不知道要不要新建 Gmail

需要新邮箱收发邮件就选 Gmail，只想用 Google 服务也可以用现有邮箱注册。

1. 以前注册过吗？忘了邮箱先找回登录地址，记得邮箱但进不去就走账号恢复。若旧设备仍有登录状态，先保留它。确实需要新账号时再从官方入口创建。
2. 选「创建账号」，根据实际用途选择个人、孩子或工作。想要 @gmail.com 就选一个建议地址或自行创建。
3. 只需要 Google 账号时，可在页面提供时选「使用现有邮箱」，再去原邮箱验证。这个选项不会自动创建 Gmail 收件箱。

**下一步**　如果已有可用的 Google 账号，先登录确认是否已有 Gmail。页面要求电话验证时，按具体提示继续。

> 电脑、Android 和 iPhone 都有官方说明，未见 Google 公布哪一种更容易通过验证。

[创建 Google 账号](https://support.google.com/accounts/answer/27441?hl=zh-Hans) · [注册 Gmail 的步骤](https://support.google.com/mail/answer/56256?hl=zh-Hans) · [电话验证与两类号码限制](https://support.google.com/accounts/answer/114129?hl=zh-Hans) · [忘记邮箱？找回登录地址](https://accounts.google.com/signin/usernamerecovery) · [打开 Google 账号恢复页](https://accounts.google.com/signin/recovery)　[回到目录](#top)

<a id="page-unreachable"></a>

### 注册页打不开、连接超时或一直转圈

网页尚未正常加载，单凭转圈或连接失败无法判断号码是否被拒。

1. 在常用浏览器里分别打开一个平时能访问的网页和 accounts.google.com，看是否都打不开。
2. 如果都打不开，检查设备联网状态和是否需要先完成网络登录。如果仅 Google 页面失败，记下浏览器错误代码，按 Chrome 错误说明核对。
3. ERR_NAME_NOT_RESOLVED 先核对网址和域名解析。ERR_CONNECTION_TIMED_OUT 表示连接超时。ERR_NETWORK_CHANGED 表示连接发生变化。以上提示都不能单独证明账号被限制。
4. 若网络由公司或学校管理，请管理员确认是否允许访问。连接中断时，等网络恢复稳定再继续。
5. 不建议在来源不清的公用节点处理私人账号。使用自有 VPS 时先分清浏览器在本机还是远程桌面。需要对照时，在验证流程之外只比较同一设备、同一浏览器下的同一公开帮助页。

**下一步**　遇到证书或隐私警告，先停止输入个人信息。只有页面正常加载后，才按页面里的注册提示排查。

> Google 说明会分析 IP 和 Cookie 防范滥用，未公开可用于判断个人注册结果的 IP 分数。第三方评分无法证明失败原因。

[Chrome 网页错误代码](https://support.google.com/chrome/answer/95669?hl=zh-Hans) · [Google 隐私权政策](https://policies.google.com/privacy?hl=zh-CN) · [创建 Google 账号](https://support.google.com/accounts/answer/27441?hl=zh-Hans)　[回到目录](#top)

<a id="browser-unsupported"></a>

### 浏览器不受支持，或点「下一步」没反应

能打开表单但无法操作时，先检查浏览器兼容性和字段提示。

1. 看看输入框下方有无红字或遗漏的必填项。若从聊天软件内打开，请在最新版 Chrome、Safari、Firefox 或 Edge 中重新打开官方注册入口。
2. 确认浏览器允许 Google 页面运行 JavaScript。有权限时，可暂时停用影响该页面的扩展，重新加载一次，再恢复原设置。

**下一步**　受管理设备不允许修改时联系管理员。若已出现明确的号码、年龄或用户名报错，按那条报错处理。

> Google 的浏览器说明针对登录兼容性，不能据此判断注册风控原因或保证注册成功。

[Google 支持的浏览器](https://support.google.com/accounts/answer/7675428?hl=zh-Hans) · [创建 Google 账号](https://support.google.com/accounts/answer/27441?hl=zh-Hans)　[回到目录](#top)

<a id="username-invalid"></a>

### 提示「不允许使用此用户名」或格式有误

个人 Gmail 用户名有长度和字符限制。

1. 检查 @gmail.com 前面的部分，使用 6 至 30 个字符，只用英文字母 a–z、数字 0–9 和英文句点。
2. 去掉空格、下划线、连字符、加号和连续的点，开头和结尾也不要放点。试用页面建议的地址。

**下一步**　如果提示改为「已被使用」，换一个有明显差异的名字。

[Gmail 用户名格式](https://support.google.com/mail/answer/9211434?hl=zh-Hans) · [注册 Gmail 的步骤](https://support.google.com/mail/answer/56256?hl=zh-Hans)　[回到目录](#top)

<a id="username-taken"></a>

### 用户名已被使用，加点后仍不能注册

已使用、与现有名称过于接近、曾被删除或由 Google 保留的名字都可能不可用。

1. 个人 @gmail.com 地址中加减句点仍指向同一邮箱。改用明显不同的单词或数字组合，也可选 Google 推荐的地址。
2. 如果提示已使用的是你自己的第三方邮箱，先试着用它登录 Google。忘记凭据时走账号恢复。

**下一步**　不要尝试接管别人的用户名。确认是自己的旧账号后，停止新注册，转到找回流程。

[注册 Gmail 的步骤](https://support.google.com/mail/answer/56256?hl=zh-Hans) · [Gmail 地址中的点](https://support.google.com/mail/answer/7436150?hl=zh-Hans) · [创建 Google 账号](https://support.google.com/accounts/answer/27441?hl=zh-Hans) · [找回 Google 账号或 Gmail](https://support.google.com/accounts/answer/7682439?hl=zh-Hans) · [忘记邮箱？找回登录地址](https://accounts.google.com/signin/usernamerecovery) · [打开 Google 账号恢复页](https://accounts.google.com/signin/recovery)　[回到目录](#top)

<a id="email-missing"></a>

### 用了现有邮箱，却没收到验证邮件

使用第三方邮箱注册时，验证码会寄到你填写的原邮箱。

1. 在注册页自行核对邮箱拼写，打开对应邮箱，检查收件箱、垃圾邮件和群发邮件文件夹。
2. 按 Google 帮助将 account-verification-noreply@google.com 加入通讯簿。若页面显示「需要进行账号验证」，从原流程请求新邮件。
3. 仅在自己打开的 Google 验证页面输入邮件中的验证码。

**下一步**　若邮箱拼写有误，先更正。若单位邮箱拦截来信，请邮件管理员排查，别把验证码发给他人。

[验证现有电子邮箱](https://support.google.com/accounts/answer/63950?hl=zh-Hans) · [创建 Google 账号](https://support.google.com/accounts/answer/27441?hl=zh-Hans)　[回到目录](#top)

<a id="age-requirement"></a>

### 填完生日提示年龄不符，或要求家长协助

独立管理 Google 账号的最低年龄按国家或地区而异。

1. 自行核对年月日顺序和真实出生日期，再查看适用地区的最低年龄要求。
2. 未达到独立管理年龄时，由家长按官方 Family Link 说明处理。学校或单位发放的账号请联系管理员。

**下一步**　不要改填虚假生日。若已有账号被要求验证年龄，只在 Google 官方流程中处理。

[Google 账号年龄要求](https://support.google.com/accounts/answer/1350409?hl=zh-Hans) · [创建 Google 账号](https://support.google.com/accounts/answer/27441?hl=zh-Hans)　[回到目录](#top)

## 手机号验证

<a id="phone-rejected"></a>

### 此电话号码无法用于进行验证

Google 对每个号码能创建的账号数设有限制，无法仅凭这句提示查出具体原因。

1. 先在页面上核对号码所属国家或地区，确认没有多填一次区号或输错数字。
2. 号码无误且仍显示这句话时，Google 建议使用其他号码。可用你有权使用、能正常收信或接听的另一号码，也可选其他运营商。

**下一步**　没有合适的号码或页面提供的其他验证方式时，先停在这里。不要买号、租号或找人代收验证码。

> 未见 Google 公布 +86 号码的整体通过率，这条报错也无法证明当前 IP 存在问题。

[电话验证与两类号码限制](https://support.google.com/accounts/answer/114129?hl=zh-Hans)　[回到目录](#top)

<a id="phone-limit"></a>

### 此电话号码用于验证的次数过多

这句提示明确指出该号码的验证次数受限。

1. 确认报错特指「此电话号码」，并非整页仅提示「请稍后重试」。
2. 停止对这个号码重复发送。Google 建议改用其他号码，请只用获准使用的号码，并由本人完成验证。

**下一步**　没有合适号码时暂停。不要把重新发送、清缓存或等待到次日当成重置次数的办法。

> 官方帮助未公布次数上限或固定恢复时间。

[电话验证与两类号码限制](https://support.google.com/accounts/answer/114129?hl=zh-Hans)　[回到目录](#top)

<a id="sms-missing"></a>

### 页面说已发送验证码，手机却没收到

先看页面是否要求输入收到的数字码。短信有时会延迟几分钟。

1. 核对页面上的号码尾号、区号和手机所用的 SIM 卡。确认手机有信号，短信业务正常，并检查拦截箱。
2. iPhone 在「设置 → 蜂窝网络」确认所用号码已启用。Android 核对 SIM 卡、飞行模式和默认短信应用。双卡手机要看短信实际使用的卡。
3. 等几分钟。如果页面提供「接听电话」，可以选择语音来电。短信和电话费用以运营商套餐为准。
4. 仍没收到时，问运营商「这张卡能接收平台验证短信吗？刚才有没有拦截记录？」无需告诉任何人验证码。

**下一步**　如果手机打开短信编辑器要求你发出消息，转到「扫码与主动短信」。若出现次数限制，停止重发。

> 普通短信能收到，验证短信仍可能单独受影响。例如北京移动的短信应急防护在生效时可能拦截验证码。请向自己的运营商核查具体业务，无需关闭全部防护。

[电话验证与两类号码限制](https://support.google.com/accounts/answer/114129?hl=zh-Hans) · [Google 何时发送短信](https://support.google.com/accounts/answer/3367674?hl=zh-Hans) · [Google 信息收发排查](https://support.google.com/messages/answer/9077245?hl=zh-Hans) · [iPhone 短信与双卡检查（Apple）](https://support.apple.com/zh-cn/118433) · [北京移动的短信应急防护说明（示例）](https://service.bj.10086.cn/bjyd/web/service/yjfhpc/index.html)　[回到目录](#top)

<a id="phone-format"></a>

### 号码格式无效，或不知道 +86 怎么填

先看国家或地区代码是否已经由页面单独显示。

1. 按实际号码所属地区选区号。中国大陆手机号对应 +86，若页面已单列 +86，号码框里按示例填本机号码，避免重复区号。
2. 检查有无多余空格、全角数字或粘贴进来的符号。只在官方页面自行核对。

**下一步**　如果正确填写后变成「此电话号码无法用于进行验证」，停止改格式，按号码被拒处理。

> 这里只核对输入格式。页面是否提供相应区号、是否接受该号码，以当次界面为准。

[电话验证与两类号码限制](https://support.google.com/accounts/answer/114129?hl=zh-Hans) · [创建 Google 账号](https://support.google.com/accounts/answer/27441?hl=zh-Hans)　[回到目录](#top)

<a id="retry-later"></a>

### 只提示「尝试次数过多」或「请稍后重试」

一般性的重试提示没有指明某个手机号的验证次数已耗尽。

1. 先停下，别反复发送或刷新。页面若标出可重试的时间，按页面安排。
2. 若提示里特指「此电话号码」，请改查号码限制。若写的是账号停用，按停用通知处理。

**下一步**　稍后继续时，先看是否已经进入账号。没有明确时间就别反复刷新测试，单凭这条提示也无法判断 IP 被封。

> 这是按当前提示采取的保守做法。没有找到适用于所有注册失败的统一冷却时间。

[电话验证与两类号码限制](https://support.google.com/accounts/answer/114129?hl=zh-Hans) · [创建 Google 账号](https://support.google.com/accounts/answer/27441?hl=zh-Hans)　[回到目录](#top)

<a id="phone-optional"></a>

### 注册 Gmail 能跳过手机号验证吗？

先看页面是在邀请添加联系电话，还是明确要求完成验证。这两步容易看混。

1. 若标了「可选」或给出「跳过」「暂不」，按页面选择即可。以后可在账号设置里补充恢复方式。
2. 若提示必须验证才能继续，只选本次页面提供且你能使用的方法。换用现有邮箱创建 Google 账号也可能需要验证。
3. 没有可用选项时先暂停。曾经注册过的人可以先找回原账号，无需反复开新号。

**下一步**　没看到跳过按钮就不要反复刷新。别请人代扫或代收验证码，也没有保证免验证的设备或网络。

[创建 Google 账号](https://support.google.com/accounts/answer/27441?hl=zh-Hans) · [电话验证与两类号码限制](https://support.google.com/accounts/answer/114129?hl=zh-Hans) · [找回 Google 账号或 Gmail](https://support.google.com/accounts/answer/7682439?hl=zh-Hans)　[回到目录](#top)

## 扫码与主动短信

<a id="qr-scan"></a>

### 电脑出现二维码，扫不出来或没有第二台设备

先确认二维码来自你本人刚发起的 Google 流程，再看手机要做什么。

1. 保留电脑原页面。用自己手机的系统相机对准完整二维码，适当调亮电脑屏幕，擦净镜头并调整距离。
2. 按手机上的实际提示继续。如果写着用已登录设备确认身份，这是已有账号的登录验证。
3. 不能扫码时，查看原页面是否提供「试试其他方式」。没有第二台设备时也只选页面实际提供的选项。

**下一步**　没有可用方式时暂停，不要把二维码截图发给他人代扫。若手机打开短信编辑器，按发送状态继续排查。

> 官方资料介绍的是登录或两步验证中的扫码。新注册时是否出现二维码、下一步是否要发短信，以当次页面为准。

[登录时扫码帮助](https://support.google.com/accounts/answer/9283368?hl=zh-Hans) · [两步验证中的扫码与电话](https://support.google.com/accounts/answer/185839?hl=zh-Hans)　[回到目录](#top)

<a id="qr-send-failed"></a>

### 扫码后要我发短信，但发不出去

如果手机打开了短信编辑器，先确认本机能否向页面指定的目标发送短信。

1. 确认流程由你在官方页面发起。若来源不明、目标可疑或费用不清楚，先取消发送。
2. iPhone 在「设置 → 蜂窝网络」确认所用号码已启用。Android 核对 SIM 卡、飞行模式和默认短信应用。双卡手机要看短信实际使用的卡。
3. 双卡手机核对发信卡，检查信号、短信功能、套餐与余额。向运营商确认能否发送到该类号码，涉及国际短信或短码时先确认资费。
4. 只有在确认来源、用途及费用后，才按本次页面提示自行处理。不要改发到网上找到的号码。 不要改动本次流程预填的号码和正文。

**下一步**　运营商不支持或一直发送失败时停止重发，查看原页面有无其他方式。不要把短信正文或验证码发给别人。

> 这里依据手机实际出现的发送界面排查。并非每个二维码都会触发短信，也不能一概认定为国际短信。

[Google 信息收发排查](https://support.google.com/messages/answer/9077245?hl=zh-Hans) · [电话验证与两类号码限制](https://support.google.com/accounts/answer/114129?hl=zh-Hans) · [识别钓鱼请求](https://support.google.com/mail/answer/8253?hl=zh-Hans) · [iPhone 短信与双卡检查（Apple）](https://support.apple.com/zh-cn/118433)　[回到目录](#top)

<a id="qr-pending"></a>

### 短信已发出，回到电脑仍显示未验证

手机显示「已发送」只能说明发信端的状态，验证结果还要看原页面。

1. 回到最初发起验证的浏览器标签页，查看是否出现「继续」、成功提示或具体错误。
2. 如果手机随后提示未送达，按短信发送失败处理。若原页面明确提示已过期，只按当前官方页面提供的方式重新开始。
3. 若手机显示已发出但页面一直没确认，可向运营商核实该类短信的投递情况和可能费用。

**下一步**　没有新提示时别连续发送，也不要重复使用旧二维码。若页面提供其他验证方式，可由本人选择。

> 用发信状态区分卡点属于现场排查，无法从手机界面判断 Google 是否收到短信或为什么未通过。

[两步验证中的扫码与电话](https://support.google.com/accounts/answer/185839?hl=zh-Hans) · [Google 信息收发排查](https://support.google.com/messages/answer/9077245?hl=zh-Hans)　[回到目录](#top)

<a id="qr-suspicious"></a>

### 有人发来二维码，或索要验证码帮我注册

他人发来的验证请求可能会把你引向别人的登录或授权流程。

1. 停止扫码、发送短信或确认登录。不要交出验证码、密码、验证链接或二维码截图。
2. 自行打开 Google 账号页面，进入「安全性与登录」，查看近期安全事件和已登录设备。
3. 若已泄露密码或批准了陌生请求，立即按被盗账号帮助保护账号，必要时更改密码并移除陌生设备。

**下一步**　如果已经无法登录，直接使用官方账号恢复流程。任何作者或社群联系码都和 Google 验证无关。

[识别钓鱼请求](https://support.google.com/mail/answer/8253?hl=zh-Hans) · [保护可能被盗用的账号](https://support.google.com/accounts/answer/6294825?hl=zh-Hans) · [找回 Google 账号或 Gmail](https://support.google.com/accounts/answer/7682439?hl=zh-Hans) · [打开 Google 账号恢复页](https://accounts.google.com/signin/recovery)　[回到目录](#top)

## 付款地址与账号地区

<a id="payments-address"></a>

### 同一国家内搬家，或只想改账单地址

先分清你要改的是支付资料上的法定地址、银行卡账单地址，还是个人住址。

1. 同一国家内换城市或州，若要更新法定地址，在 Google 支付中心「设置」选对资料，点「地址」旁的修改，填写真实地址并保存。
2. 若只改某张卡的账单地址，进「付款方式」，找到该卡后点「修改」，按银行登记信息更新。
3. 若只改住址或工作地址，进 Google 账号「个人信息」的对应项目。它们主要用于个性化服务。

**下一步**　如需证明材料，只在 Google 官方页面处理。若涉及跨国搬迁和新购买，先查看支付资料国家。

[法定地址、国家与银行卡账单地址](https://support.google.com/googlepay/answer/7644076?hl=zh-Hans#changecountry) · [区分住址与法定地址](https://support.google.com/accounts/answer/13380972?hl=zh-Hans) · [支付中心设置（需登录）](https://payments.google.com/payments/home#settings)　[回到目录](#top)

<a id="payments-country"></a>

### 付款地址是中文，要改成英文或美国地址吗？

把地址从中文改写成英文，付款资料仍属于原来的国家。跨国后在当地新购买服务，需使用对应地区的付款资料。

1. 在「支付中心设置」确认选中的是哪份资料，先看「国家/地区」。如果担心反重力的地区资格，单独打开同一账号的服务条款看「国家/地区版本」。两者无需强行统一。
2. 因搬迁、旅行或暂居确需在当地购买新服务时，在「支付资料」的「国家/地区」旁点修改，选「创建新的支付资料」，再点「继续」。
3. 选择实际适用的国家或地区，按官方要求填写真实地址，自行核对后提交。新建资料不会自动转移现有服务的付款。

**下一步**　Google 公开资料未将新建支付资料列为注册 Gmail 或更正账号关联地区的前提。保留仍在使用的旧资料，切勿虚报地址。

> 例如搬到美国后确有当地购买需求，先查有无美国付款资料。只有服务器在美国时，不按机房位置填美国地址。若只是核对账号资格，不必新建付款资料。

[法定地址、国家与银行卡账单地址](https://support.google.com/googlepay/answer/7644076?hl=zh-Hans#changecountry) · [管理个人支付资料](https://support.google.com/googlepay/answer/7644003?hl=zh-Hans) · [账号关联地区的判定与更正](https://policies.google.com/faq?hl=zh-CN) · [支付中心设置（需登录）](https://payments.google.com/payments/home#settings) · [Google 条款与国家/地区版本](https://policies.google.com/terms?hl=zh-CN)　[回到目录](#top)

<a id="country-association"></a>

### 条款页显示的国家或地区与实际居住地不符

登录后查看的条款版本反映当前账号关联地区，退出时显示的是访问地对应的版本。

1. 登录要检查的账号，核对头像，再打开 Google 条款，查看顶部「国家/地区版本」。
2. 与实际居住地比较。新账号按创建时所在地关联，已满一年的账号通常看过去一年常在的地方。频繁旅行通常不影响关联。VPS 所在城市不能当作住址。
3. 确认关联错误且尚未提出申请，才打开官方更正入口。按实际居住地和真实原因填写。若页面要求州或其他信息，按实际情况选择，核对后由本人提交。

**下一步**　显示正确就停止改区。已提交就看回执。仅编辑地址或新建付款资料，不能证明更正申请已经提交。

> 公开说明未列出先建付款资料、先改 Play 或固定等待几天的前提。表单选项随登录后的页面而定。

[Google 条款与国家/地区版本](https://policies.google.com/terms?hl=zh-CN) · [账号关联地区的判定与更正](https://policies.google.com/faq?hl=zh-CN) · [申请更正关联地区（需登录）](https://policies.google.com/country-association-form)　[回到目录](#top)

<a id="country-pending"></a>

### 已申请更正地区，仍在审核或显示原地区

提交申请、收到处理结果和条款页显示更新是三个可以分别核对的状态。

1. 先看当时的提交确认或 Google 通知。区分支付资料已创建、地区更正申请已收到、已批准和未批准。
2. 确认查看的是同一账号，重新打开官方条款页核对「国家/地区版本」。若仍待处理，按回执里的时限和说明等待。
3. 若已拒绝或已批准但显示仍有差异，按官方通知给出的复核或帮助入口处理。若条款已正确而服务仍受限，改查该服务资格。

**下一步**　不要重复提交相同请求或反复创建支付资料。没有确认记录时，先核对原申请入口和账号，不能据此认定已通过。

> Google 提到迁居后系统自动更新可能需要约一年。这句话说的是自动更新。申请能否重提、何时重提，按你收到的通知和表单提示判断，不能据此推算一年只能申请一次或一小时内会获批。

[账号关联地区的判定与更正](https://policies.google.com/faq?hl=zh-CN) · [Google 条款与国家/地区版本](https://policies.google.com/terms?hl=zh-CN)　[回到目录](#top)

<a id="play-country"></a>

### Play 商店国家不对，或无法更改购买地区

Google Play 有单独的地区设置，受实际所在地、支付方式和家庭群组等条件限制。

1. 在 Android 的 Play 商店点头像，打开「设置」→「常规」→「账号和设备偏好设置」→「国家/地区和个人资料」。
2. 若确已迁居，核对是否身在新地区、拥有当地适用的支付方式、是否属于 Google 家人群组。首次设置或上次更改后至少需间隔 90 天。
3. 更改前先检查余额、积分和订阅的影响。若已更改，给 Play 约 48 小时更新，再核对结果。

**下一步**　仅在旅行或地区本来就正确却无法购买时，用 Play 帮助中的「与我们联系」。不要为注册 Gmail 改动家庭组或订阅。

> 这里的 90 天与 48 小时仅适用于 Play，不能用来估算账号关联地区申请的审核时间。

[Google Play 国家或地区](https://support.google.com/googleplay/answer/7431675?hl=zh-Hans) · [管理个人支付资料](https://support.google.com/googlepay/answer/7644003?hl=zh-Hans)　[回到目录](#top)

## 找回旧账号、登录与服务

<a id="add-gmail"></a>

### 能登录 Google，却没有 @gmail.com 邮箱

用其他邮箱创建的 Google 账号可以没有 Gmail 地址。

1. 登录目标账号，在 mail.google.com 核对当前头像。若已打开对应的收件箱，就可以直接使用。
2. 若提示添加 Gmail，先了解影响。添加后 Gmail 地址会成为主用户名，原邮箱会变成备用邮箱，部分第三方登录可能受影响。
3. 确定需要新地址时再按官方提示填写并验证。单位或学校账号请先向管理员确认 Gmail 是否已启用。

**下一步**　只想用原邮箱登录 Google 服务时可以保留现状。未决定是否接受主用户名变更前，先不要提交。

[给现有账号添加 Gmail](https://support.google.com/accounts/answer/76194?hl=zh-Hans) · [创建 Google 账号](https://support.google.com/accounts/answer/27441?hl=zh-Hans)　[回到目录](#top)

<a id="forgot-email"></a>

### 找不到旧账号，忘了 Gmail 地址或用户名

以前用过 Google 服务，可以先找回原来的登录地址。仅凭「找不到账号」无法判断账号是否已删除。

1. 先在自己仍登录的手机或浏览器里点头像，核对原来的登录邮箱。用其他邮箱注册的 Google 账号可能没有 @gmail.com 地址。不要先退出。
2. 若仍记不清，打开「找回登录地址」，由本人在 accounts.google.com 输入关联的电话号码或辅助邮箱，再按提示填写账号登记的全名并验证身份。
3. 出现匹配列表后，由本人选择自己的账号。找回邮箱后仍无法登录，再打开账号恢复页。公司或学校账号可联系管理员。

**下一步**　没有匹配结果时，先确认用的是当时绑定的资料。不要把姓名、号码、邮箱、验证码或匹配列表发给 AI 或他人。

[忘记邮箱？找回登录地址](https://accounts.google.com/signin/usernamerecovery) · [找回 Google 账号或 Gmail](https://support.google.com/accounts/answer/7682439?hl=zh-Hans) · [打开 Google 账号恢复页](https://accounts.google.com/signin/recovery)　[回到目录](#top)

<a id="sign-in"></a>

### 记得邮箱，但忘记密码或无法完成登录验证

先尝试恢复自己的原账号。若忘了邮箱地址，请先找回登录地址。

1. 在自己平时登录的设备、浏览器和地点，打开下方 Google 账号恢复页。仍有设备登录着时先不要退出。
2. 由本人在 accounts.google.com 输入登录邮箱或关联的电话号码，回答页面提出的问题。若询问旧密码，填写自己还记得的最近一次密码。无法使用旧手机时，只选择页面实际提供的其他方式。
3. 看到重置密码提示时，由本人设置从未用于此账号的强密码。能重新登录目标账号后，再核对辅助邮箱和手机。

**下一步**　恢复结果由 Google 判断。只收到验证码或恢复邮件，还不能确认登录成功。若明确提示账号停用，走停用申诉。

[打开 Google 账号恢复页](https://accounts.google.com/signin/recovery) · [提高找回账号机会的官方建议](https://support.google.com/accounts/answer/7299973?hl=zh-Hans) · [忘记邮箱？找回登录地址](https://accounts.google.com/signin/usernamerecovery) · [找回 Google 账号或 Gmail](https://support.google.com/accounts/answer/7682439?hl=zh-Hans)　[回到目录](#top)

<a id="recently-deleted"></a>

### 最近误删了自己的 Google 账号

近期删除的 Google 账号仍可能恢复。能否找回取决于 Google 的结果，时间过久可能无法恢复。

1. 先分清是从手机移除了账号，还是在 Google 账户中删除了整个账号。仅从设备移除时，先尝试正常登录。
2. 确实删除了整个账号时，尽快从账号恢复页开始，由本人在 Google 页面完成所有权验证。
3. 如果恢复成功，请设置新的专用强密码，并检查原来需要的邮件或资料是否可用。

**下一步**　不要把「找不到账号」或「用户名不可用」当成删除证明。无论是否能恢复，都不要向第三方提供登录资料。

[打开 Google 账号恢复页](https://accounts.google.com/signin/recovery) · [恢复最近删除的 Google 账号](https://support.google.com/accounts/answer/6236295?hl=zh-Hans) · [提高找回账号机会的官方建议](https://support.google.com/accounts/answer/7299973?hl=zh-Hans)　[回到目录](#top)

<a id="recovery-pending"></a>

### 账号恢复请求已收到，提示暂缓处理

Google 可能暂缓处理恢复请求。正在等待不等于账号已恢复，也不代表申请已被拒绝。

1. 先核对这次恢复是否由你发起。若并非本人操作，请直接按账号安全说明检查，不点击陌生邮件里的链接。
2. 由本人查看官方提示中的预计时间及接收通知的渠道。若预期邮件没到，可检查垃圾邮件。不要转发通知或恢复链接。
3. 若另有本人仍登录的常用设备，可按官方说明在该设备上尝试确认身份。

**下一步**　以本次 Google 提示为准，不承诺固定恢复时间，不要为催进度重复请求。

[为什么账号恢复请求会暂缓处理](https://support.google.com/accounts/answer/9412469?hl=zh-Hans) · [提高找回账号机会的官方建议](https://support.google.com/accounts/answer/7299973?hl=zh-Hans) · [保护可能被盗用的账号](https://support.google.com/accounts/answer/6294825?hl=zh-Hans)　[回到目录](#top)

<a id="account-compromised"></a>

### 怀疑账号被盗，密码或辅助信息被别人改了

如果出现非本人操作，请优先保护原账号。

1. 仍能登录时，从 Google 官方账号安全说明开始，检查近期安全事件、已登录的设备和辅助联系方式，移除陌生设备并更换密码。
2. 已无法登录时，在常用设备上自行打开 Google 账号恢复页，按提示确认身份。不要批准并非你发起的登录请求。
3. 恢复访问后，检查 Gmail 转发规则与过滤器，并核对其他使用相同密码的服务。

**下一步**　不要发出验证码、备用码或恢复链接。Google 不会打电话或发短信向你索取密码或验证码。

[保护可能被盗用的账号](https://support.google.com/accounts/answer/6294825?hl=zh-Hans) · [打开 Google 账号恢复页](https://accounts.google.com/signin/recovery) · [提高找回账号机会的官方建议](https://support.google.com/accounts/answer/7299973?hl=zh-Hans)　[回到目录](#top)

<a id="account-disabled"></a>

### 登录时明确提示「您的账号已停用」

先看限制的是整个 Google 账号，还是只有某一项服务。

1. 由账号所有者在浏览器中登录目标 Google 账号，查看具体停用说明。
2. 如果整个账号已停用且能看到「发起申诉」，按提示提供真实情况。若只有一个产品受限，使用该产品的帮助或申诉入口。
3. 申诉待处理时保留通知。若申诉被拒，先读可否再申诉和还缺什么。仅在入口允许、能补充真实新信息时再由本人处理。

**下一步**　提交后按通知处理。部分违规类型有申诉审核次数上限，不要反复提交相同内容。

[账号停用与申诉](https://support.google.com/accounts/answer/40695?hl=zh-Hans)　[回到目录](#top)

<a id="gemini"></a>

### 能用 Gmail，Gemini 却提示地区或账号不可用

Gemini 网页版和移动应用各有适用地区与账号条件，能登录 Gmail 只说明邮箱可用。

1. 确认是 gemini.google.com 网页版还是手机应用，核对头像，分清个人账号和单位、学校管理的 Workspace 账号。
2. 查对应的官方地区列表。截至 2026 年 12 月 16 日，网页版将中国大陆列为仅限 Workspace。支持简体中文不代表所有地区的个人账号都能用。
3. 手机端另查设备和年龄要求。单位或学校账号请管理员核对服务许可及访问权限。

**下一步**　若当前地区或账号不符合服务要求，停止重新注册。更改付款地址或提交地区更正都不保证获得访问资格。

[Gemini 网页版支持地区](https://support.google.com/gemini/answer/13575153?hl=zh-Hans) · [Gemini 移动应用支持范围](https://support.google.com/gemini/answer/14579026?hl=zh-Hans)　[回到目录](#top)

<a id="ai-studio"></a>

### AI Studio 打不开、提示 403 或跳到地区列表

打开 AI Studio 出现 403 时，先核对所在地区、服务条款和登录账号。年龄验证和项目验证各有单独提示。

1. 先看官方支持地区列表。截至 2026 年 12 月 16 日，Google AI Studio 和 Gemini API 的列表未列中国大陆。若所在地不在列表内，先停止注册尝试。
2. 在支持地区内，确认使用了正确的账号。AI Studio 要求年满 18 岁。若跳到年龄验证页，只通过官方流程核实年龄。
3. 若报错为组织未授权，联系 Workspace 管理员。若提示 FREE_TIER_VERIFICATION_REQUIRED，按项目页面完成所要求的验证。其他报错查官方排查表。

**下一步**　不要为消除 403 反复注册 Gmail，也不要向他人发送 API 密钥、身份证件或验证信息。

[AI Studio 与 Gemini API 支持地区](https://aistudio.google.com/docs/available-regions?hl=en) · [AI Studio 访问与报错排查](https://aistudio.google.com/docs/troubleshoot-ai-studio)　[回到目录](#top)

<a id="verification-loop"></a>

### 一直提示「请验证您的身份」，验证完又回到原页

先判断是登录不进去，还是已经登录、改设置时再次被要求验证。单看这句话无法判定账号已停用。

1. 还有设备登录着就保留它。确认是你发起的操作，陌生确认请求一律拒绝。
2. 卡在登录时，用常用设备和浏览器，看「尝试其他方式」里有没有自己已设置的方式。没有可用方式，再由本人走账号恢复。
3. 若能进入 Gmail，只有改密码、付款或其他敏感操作受阻，按那项操作的安全提示和期限处理。只有某个应用失败，转查那个应用。

**下一步**　停在重复出现的第一条提示，记下不含个人信息的原文和所在步骤。只有明确写着整个账号已停用才走停用申诉。

[两步验证常见问题](https://support.google.com/accounts/answer/185834?hl=zh-Hans) · [敏感操作时再次验证](https://support.google.com/accounts/answer/7162782?hl=zh-Hans) · [打开 Google 账号恢复页](https://accounts.google.com/signin/recovery) · [保护可能被盗用的账号](https://support.google.com/accounts/answer/6294825?hl=zh-Hans)　[回到目录](#top)

<a id="disabled-appeal"></a>

### 账号停用申诉审核中，或提示申诉未获批准

先看通知写的是整个 Google 账号、某一项产品，还是地区更正申请。只有第一种适用这里。

1. 由本人从浏览器进入 Google 账号，按停用说明查看申诉状态。若还在审核，保存确认信息，按通知等待。
2. 未获批准时先查看是否仍有申诉入口。部分违规最多只审核两次，具体以 Google 对这次申诉的提示为准。
3. 入口允许且有新信息时，说明实际时间、做过什么、看见什么，以及可核实的补充事实。不要编造原因，不要把通知原文、证件或登录资料贴给 AI。

**下一步**　若已达审核上限，停止重复提交。如页面允许下载部分数据，按官方说明由本人处理。单位或学校管理的账号请联系管理员。

[账号停用与申诉](https://support.google.com/accounts/answer/40695?hl=zh-Hans)　[回到目录](#top)

<a id="account-ownership"></a>

### 买号也不行，换账号还是用不了，能确定是网络问题吗？

两个账号都失败，只能说明现象重复。设备、客户端、网络、产品资格或服务状态都可能是共同因素。先别继续花钱。

1. 停止用来源不明的账号处理邮件、客户资料或付款。对方可能仍有恢复权限。不要把登录信息交给卖家或 AI，也不要尝试接管他人的账号。
2. 如果自己的密码曾给过别人或在别处重复使用，先在可信设备保护本人的账号，检查近期安全活动与登录设备。
3. 用本人掌控且符合产品要求的账号观察原报错。若无验证、限次或扣费风险，保持同一设备、客户端和操作，只换一条可信网络对照。没有条件对照就把网络记为未核实。

**下一步**　只在原线路失败，优先查该线路。两边都失败就按具体提示排查服务资格、配额或客户端。单凭换号失败无法判断 IP 信誉。

[保护可能被盗用的账号](https://support.google.com/accounts/answer/6294825?hl=zh-Hans) · [Antigravity App 登录排查](https://antigravity.google/docs/troubleshooting/) · [Antigravity 账号、年龄和可用地区](https://antigravity.google/docs/faq/)　[回到目录](#top)

## Antigravity 登录与验证

<a id="antigravity-unusable"></a>

### Antigravity（反重力）能登录但不能用，发消息没反应

先看原客户端有没有显示目标账号。若只有浏览器提示成功，回到登录窗口排查。客户端已有账号时，第一条失败提示最有用。

1. 没有明确提示时，保留当前会话。只用自己的账号，在允许使用且可信的网络上对照。保持设备、客户端、模型和操作一致，仅换网络。没有验证、限次或付费风险时，可在空白会话各试一次「只回复 OK」。
2. 只在原线路失败，优先查这条线路和客户端的网络设置。两边都失败，先查报错。自有 VPS 要确认应用实际运行在哪台机器。远程应用可能根本没换出口。能打开 Gmail 也不能证明模型请求能到达。
3. 看到 Model unavailable, retrying，先等自动重试。持续失败时可试同一套餐内可用的其他模型。若明确提示用量已达上限，按提示等恢复。遇到 not eligible 或地区提示，再核对年龄、账号类型和组织许可。
4. 需要排查地区时，让支持 Computer Use 的 GPT 经你授权核对支付中心的国家、同一账号的条款版本和申请回执。中文地址不能说明关联出错。只有关联确有误且未申请时才按真实情况更正，由本人最终提交。

**下一步**　仍不行也别着急。记录客户端版本、时间、脱敏提示和两条线路各自的结果，交给官方支持。不要用买号判断 IP 是否被封。

> 不建议在陌生共享节点上登录。想学习自建网络维护，可以在 YouTube 搜「自建 VPS 网络排障 DNS HTTPS 超时」。自管方便查配置，不能保证服务可用。不要照抄来历不明的脚本。

[Antigravity App 登录排查](https://antigravity.google/docs/troubleshooting/) · [Antigravity 账号、年龄和可用地区](https://antigravity.google/docs/faq/) · [Antigravity 官方支持](https://antigravity.google/support/) · [支付中心设置（需登录）](https://payments.google.com/payments/home#settings) · [法定地址、国家与银行卡账单地址](https://support.google.com/googlepay/answer/7644076?hl=zh-Hans#changecountry) · [Google 条款与国家/地区版本](https://policies.google.com/terms?hl=zh-CN) · [账号关联地区的判定与更正](https://policies.google.com/faq?hl=zh-CN)　[回到目录](#top)

<a id="antigravity-login"></a>

### Antigravity 登录转圈，浏览器成功但客户端没反应

先看哪一端停住了。浏览器显示授权完成，还要回到最初发起登录的客户端看账号是否出现。

1. 分清桌面 App、独立 IDE、编辑器扩展或命令行。先保存工作，核对当前版本和所选账号。企业账号还要确认客户端和组织授权。
2. 桌面 App 没打开浏览器时，若有 Copy sign-in link，只粘贴到自己可信的浏览器。不要把链接、回调地址或授权码发到聊天。
3. 若浏览器已成功，回到原窗口。桌面 App 仍在等且提供 Back 时，确认无频率限制后可退回并重新发起一次。独立 IDE 或扩展按自己的登录面板操作，尤其注意远程桌面和本机是否为同一会话。

**下一步**　以客户端显示目标账号且能继续为准。仍无变化就停下，记录客户端类型、版本、系统和脱敏提示，使用应用内登录帮助或官方支持。

[Antigravity App 登录排查](https://antigravity.google/docs/troubleshooting/) · [Antigravity 各客户端登录方式](https://antigravity.google/docs/install/) · [Antigravity 官方支持](https://antigravity.google/support/)　[回到目录](#top)

<a id="antigravity-eligibility"></a>

### Antigravity 提示 not eligible、地区不支持或 Detected location CN

先核对正在登录的账号和产品资格。已经付费，仍要满足该客户端的账号类型、年龄与地区要求。

1. 个人账号对照 Antigravity 官方可用地区，确认实际使用地、年龄资格和同一账号条款页的「国家/地区版本」。应用显示的检测位置与条款版本要分开记录。
2. 单位或学校账号请管理员确认支持的客户端、组织许可和服务开关。不要为排查重复订购会员。
3. 若条款关联与实际居住地确实不符，先核对有没有提交过更正，再按官方流程如实申请。仅付款地址是中文或 VPS 在别处，不构成申请依据。

**下一步**　若所在地区暂不支持，就停在资格这一步。若均符合但应用仍报错，保留脱敏的检测结果和时间向官方反馈。申请获批后仍要复测原服务。

[Antigravity 账号、年龄和可用地区](https://antigravity.google/docs/faq/) · [Google 条款与国家/地区版本](https://policies.google.com/terms?hl=zh-CN) · [账号关联地区的判定与更正](https://policies.google.com/faq?hl=zh-CN) · [Antigravity 官方支持](https://antigravity.google/support/)　[回到目录](#top)

<a id="antigravity-verification"></a>

### Antigravity 扫码、年龄或自拍视频验证过不去

先看页面要求确认登录、验证年龄，还是发送短信。二维码本身不能说明是哪一种验证。

1. 只处理自己刚在官方客户端发起的请求。若是登录确认，先核对登录账号、设备和请求，再由本人按手机提示操作。若进入短信编辑器，先确认来源与资费。
2. 若明确提示年龄，Antigravity 当前要求年满 18 岁。符合条件的用户从官方 FAQ 的年龄验证入口进入，仅选页面列出的本人可用方式。不符合年龄要求就停止。
3. 自拍、视频、证件和银行卡只在本人核实过的官方验证流程中处理。没有可接受的选项，可退出查看帮助，别把这些材料、二维码或验证码发给别人。

**下一步**　Google 显示验证完成后回到原客户端看结果。仍循环时只记录卡住的环节和脱敏提示，联系官方支持，不反复上传身份材料。

[Antigravity 账号、年龄和可用地区](https://antigravity.google/docs/faq/) · [Google 年龄验证方式](https://support.google.com/accounts/answer/10071085?hl=zh-Hans) · [登录时扫码帮助](https://support.google.com/accounts/answer/9283368?hl=zh-Hans) · [Antigravity 官方支持](https://antigravity.google/support/)　[回到目录](#top)

<a id="antigravity-grant"></a>

### Antigravity 登录显示 invalid_grant

这类 Google 授权错误可能涉及授权码或令牌失效、撤销或请求不匹配。仅凭错误名无法认定账号被封。

1. 确认错误发生在首次登录、浏览器返回时，还是原先已登录的客户端再次使用时。不要复制完整错误链接、令牌或日志。
2. 结束过期的登录流程。没有重试限制时，从原客户端用正确账号发起一次新的官方登录，只完成刚刚发起的那一次，别重复使用旧标签页的链接。

**下一步**　仍显示同一错误就停下。向官方支持说明客户端版本、发生阶段和错误名。组织账号一并向管理员核对权限，勿手改授权参数或清空凭据。

[Google 授权错误说明](https://developers.google.com/identity/openid-connect/reference) · [Antigravity App 登录排查](https://antigravity.google/docs/troubleshooting/) · [Antigravity 官方支持](https://antigravity.google/support/)　[回到目录](#top)

<a id="antigravity-eof"></a>

### Antigravity 登录或连接出现 EOF / unexpected EOF

EOF 表示读到输入结尾。若出现 unexpected EOF，表示读取比预期更早结束。先看它发生在哪一步，单个词无法定位网络、服务器或文件问题。

1. 只记出错动作和紧邻的脱敏文字。若在读取本地文件时报错，先确认文件或下载是否完整，保留原件。若发生在登录或网络请求时，再查连接。
2. 连接类问题先看同一台机器的浏览器能否加载官方帮助。公司网络请管理员核对客户端连接。远程桌面要在远端检查，避免拿手机结果替代。

**下一步**　浏览器能打开帮助页只说明该页可达。持续中断时把客户端版本、出错步骤、时间和错误词交给官方支持，勿发送原始日志、项目内容或凭据。

[Go 文档中的 EOF 含义](https://pkg.go.dev/io#EOF) · [Antigravity App 登录排查](https://antigravity.google/docs/troubleshooting/) · [Antigravity 官方支持](https://antigravity.google/support/)　[回到目录](#top)

<a id="antigravity-timeout"></a>

### Antigravity 显示 context deadline exceeded 或登录超时

这表示操作超过了等待期限。浏览器完成授权后，客户端与服务之间的请求仍可能超时。

1. 先分清浏览器还没打开、网页卡住，还是已经显示成功但 App 在等待。记下错误发生的时间和位置。
2. 保存工作，核对当前版本。公司网络或自有 VPS 上，由管理员或本人按官方网络说明核对应用实际使用的连接，浏览器和客户端的设置可能不同。
3. 结束正在进行的验证后，如有条件，用同一设备、同一浏览器、同一个公开帮助页在可信网络作一次对照，无需再次登录。

**下一步**　不要反复授权、关闭安全防护或猜测 IP 被封。连续超时请将产品版本、脱敏错误和对照结果交给管理员或官方支持。

[Go 文档中的超时含义](https://pkg.go.dev/context#DeadlineExceeded) · [Antigravity App 登录排查](https://antigravity.google/docs/troubleshooting/) · [Antigravity 官方支持](https://antigravity.google/support/)　[回到目录](#top)

<a id="antigravity-reset"></a>

### 看到 Reset Onboarding，要不要重置登录引导？

Reset Onboarding 是某些界面或教程提到的操作名。先确认原始错误，不能把它当作所有版本的通用修复。

1. 先记下产品是 App、独立 IDE 还是扩展，以及版本和最早的脱敏报错。年龄、地区或组织授权问题，先查资格，重置不能改变资格。
2. 只有桌面 App 停在登录等待页时，优先按官方说明查看 Back 或登录帮助。找不到同名命令，不必自己实现，也不需要删除配置目录。

**下一步**　当前版本官方资料没有说明该操作及影响时先停。保存工作，向官方支持核实适用版本与影响。不要让 AI 重置应用、删除资料或清理系统钥匙串。

[Antigravity App 登录排查](https://antigravity.google/docs/troubleshooting/) · [Antigravity 各客户端登录方式](https://antigravity.google/docs/install/) · [Antigravity 官方支持](https://antigravity.google/support/)　[回到目录](#top)
