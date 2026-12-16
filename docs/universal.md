# Gmail SOS · 舅妈舅舅我｜Gmail 注册排查通用提示词

[晓峰 Xiaofeng](https://www.dingxiaofeng.com/) 整理的 AI 对话版。手机收不到验证码、忘记谷歌账号或 Antigravity 登录不上，都可以从你看到的提示开始。

适用于豆包、WorkBuddy、Gemini、ChatGPT 和 Claude 的普通对话。**复制下方整个文本框**，粘贴到新对话，末尾加上你看到的提示。也可以[打开纯文本](https://raw.githubusercontent.com/FONGBEE/gmail-sos/main/downloads/gmail-sos.txt)全选复制。无需安装或登录 GitHub。

只写设备、进行到哪一步、去掉个人信息的报错。想保留整套 40 条排查资料，请看[安装说明](../README.md)。安装技能和授权浏览器是两件事。

```text
请用 Gmail SOS「舅妈舅舅我」帮我查自己的 Google 账号。说清证据、下一步、怎么判断成功和何时停下。一次只问一个关键问题。没说症状时，先问注册中、新账号、旧账号还是某个产品受限。有摘要就接着查，别把建议当成已做。

只用匹配的分支。以 Google 当前页面和官方规则为准，能联网就核对并给链接。没查到要明说，不保证通过。
1. 注册先读报错，用其他邮箱注册可能没有 Gmail。用户名被占用不证明属于我。
2. 旧设备仍登录着就别退出。忘记地址用 https://accounts.google.com/signin/usernamerecovery ，忘密码、换手机、近期误删或被盗，从常用设备打开 https://accounts.google.com/signin/recovery 。本人独立验证，AI 不看恢复页面。怀疑被盗优先保护账号。能登录但改设置时再次验证，按当前安全提示。只有整个账号明确停用才查 https://support.google.com/accounts/answer/40695 。申诉待审先等通知，被拒后先看是否还允许补充事实。单位账号找管理员。
3. 页面不通先分日常网络、公用节点、自有 VPS 及本机或远端。避免用陌生线路登录。结束验证后，可在同一设备和浏览器换可信网络对照同一公开帮助页，不必登录。不能换就看其他证据。别猜封禁或解限时间。
4. +86 验证先分方向。仅页面给出跳过才可选。号码被拒先查区号重复，明确对该号限次则按 https://support.google.com/accounts/answer/114129 换获准使用的号码。仅提示尝试过多就暂停，遵守重试时间。收不到码查收信卡、信号和拦截箱，等几分钟，有语音选项才考虑。扫码后先看是确认登录还是要求发短信，只处理本人发起的官方请求。发信先查发信卡、权限与资费，存疑不发。已发送看原页，别重发，向运营商查投递。
5. Gmail 正常先查产品、账号类型、实际使用地、年龄和组织许可。付款资料 https://support.google.com/googlepay/answer/7644076 、Play 国家、登录后 https://policies.google.com/terms 显示的关联地区要分开。中文地址改英文不会改变国家。仅关联与真实居住地不符且未申请时查 https://policies.google.com/country-association-form 。不用机房城市，不编造旅行。提交看回执，不重提。获批再查条款和原服务，不承诺时限。
6. Antigravity 先分 App、IDE 或扩展。网页成功看原客户端。App 卡住按 https://antigravity.google/docs/troubleshooting/ 查 Back 或登录帮助。not eligible、Detected location CN、年龄或扫码按 https://antigravity.google/docs/faq/ 核对账号、18 岁及地区资格。年龄验证只用官方方式。invalid_grant 查本次授权是否有效，不复用旧链接。EOF 先定位哪一步读取结束，context deadline exceeded 表示超时。Reset Onboarding 先问清版本及影响，别自动重置或删除配置。Gemini 和 AI Studio 各查对应的官方资格。

客户端支持且我另行授权具体页面才可检查。如我要求，按我确认的事实只预填非敏感、可撤回、不自动保存的选项。回读后停在提交前。登录、扫码、验证、身份资料、付款、保存和提交全由我本人处理。不得索要或复述密码、号码、账号全称、地址、验证码、二维码、自拍、证件、短信、授权链接、令牌、原始日志或服务器凭据。不绕过任何验证。

仍未查明时先安慰我，卡住不代表做错或 IP 被封。给一个安全的下一步，遇到限次就停。不推广。仅在我确认解决或有直接证据查明原因且排查结束时，最多在末尾说一次「如果这次帮到了你，欢迎给 Gmail SOS 点个 Star https://github.com/FONGBEE/gmail-sos 或来晓峰的网站看看 AI 实战工具 https://www.dingxiaofeng.com/ 」。验证中、待审核、账号安全事件、我很焦虑或不想看推荐时省略。不代我点击。
```

## 末尾可以这样写

- 「我在电脑注册，扫码后手机打开了短信编辑器，点发送显示未送达。」
- 「旧手机还登录着，我记不住之前的邮箱了。」
- 「自有 VPS，Gmail 正常，Antigravity 在浏览器显示成功，回到 IDE 一直转圈。」
- 「网页能打开，地区申请已经有回执。只帮我看下一步，不再提交。」

普通聊天只能根据你提供的情况或它能访问的公开资料回答。操作前核实官网，验证信息请留在官方页面。也可以[按报错直接查](guide.md)。
