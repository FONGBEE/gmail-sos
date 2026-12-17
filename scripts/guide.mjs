import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const path = file => new URL("../" + file, import.meta.url);
const {groups, checked, sources} = JSON.parse(readFileSync(path("skills/gmail-sos/references/cases.json"),"utf8"));
const seen = new Set(), used = new Set();
const count = groups.reduce((sum, group) => sum + group.cases.length, 0);
const guide = ["# Gmail 注册不了？Google 账号和 Antigravity 登录排查表", "**Gmail SOS · 舅妈舅舅我**　由 [晓峰 Xiaofeng（FONGBEE）](https://www.dingxiaofeng.com/) 整理。"+count+" 种情况按页面提示分类，附官方帮助和技术文档。", "资料核对日期 " + checked + "　·　[下载互动自查页](https://github.com/FONGBEE/gmail-sos/raw/refs/heads/main/downloads/gmail-sos-web.zip)　·　[复制给 AI](universal.md)　·　[安装与说明](../README.md)", "**保护你的账号**　验证、登录和提交都在 Google 官方页面完成。不要把号码、验证码或扫码页面发给别人。"];
assert.equal(sources.recovery.url,"https://accounts.google.com/signin/recovery");
assert.equal(sources["find-email"].url,"https://accounts.google.com/signin/usernamerecovery");
guide.splice(2,0,"**从报错开始**　[+86 手机号验证失败](#phone-rejected) · [Gmail 收不到验证码](#sms-missing) · [扫码后短信发不出去](#qr-send-failed) · [谷歌账号地区不对](#country-association) · [反重力能登录但不能用](#antigravity-unusable) · [Antigravity 登录转圈](#antigravity-login) · [not eligible](#antigravity-eligibility)","**以前有账号？** 先试试[找回登录邮箱]("+sources["find-email"].url+")或[恢复 Google 账号]("+sources.recovery.url+")。仍有设备登录着时先不要退出。");
assert.match(checked, /^\d{4}-\d{2}-\d{2}$/);
assert.deepEqual(groups.map(g=>g.id),["start","phone","qr","region","access","antigravity"]);
for(const group of groups){
  assert(group.cases.length && group.title && group.hint);
  guide.push("**"+group.title+"**\n\n"+group.cases.map(c=>"- ["+c.title+"](#"+c.id+")").join("\n"));
}
for(const group of groups){
  guide.push("## "+group.title);
  for (const c of group.cases) {
    assert.match(c.id, /^[a-z][a-z0-9-]*$/);
    assert(!seen.has(c.id),c.id);
    seen.add(c.id);
    assert(c.title && c.summary && c.stop && c.aliases.length && c.steps.length && c.sources.length, c.id);
    const links=c.sources.map(k=>{
      const s=sources[k];
      assert(s?.label && (["https://antigravity.google/docs/faq/","https://antigravity.google/docs/troubleshooting/","https://antigravity.google/docs/install/","https://antigravity.google/support/","https://pkg.go.dev/io#EOF","https://pkg.go.dev/context#DeadlineExceeded","https://support.apple.com/zh-cn/118433","https://service.bj.10086.cn/bjyd/web/service/yjfhpc/index.html"].includes(s.url) || /^https:\/\/[a-z]+\.google\.com\//.test(s.url)),k);
      used.add(k);
      return "["+s.label+"]("+s.url+")";
    });
    guide.push('<a id="'+c.id+'"></a>\n\n### '+c.title,c.summary,c.steps.map((s,i)=>(i+1)+". "+s).join("\n"),"**下一步**　"+c.stop);
    if(c.note)guide.push("> "+c.note);
    guide.push(links.join(" · ")+"　[回到目录](#top)");
  }
}
assert.deepEqual([...used].sort(),Object.keys(sources).sort());
for(const id of ["account-ownership","antigravity-unusable","forgot-email","sign-in","recently-deleted","recovery-pending","account-compromised","sms-missing","phone-rejected","phone-limit","qr-send-failed","qr-pending","country-association","country-pending","payments-country","gemini","ai-studio","phone-optional","verification-loop","disabled-appeal","antigravity-login","antigravity-eligibility","antigravity-verification","antigravity-grant","antigravity-eof","antigravity-timeout","antigravity-reset"])assert(seen.has(id),id);
const content = '<a id="top"></a>\n\n'+guide.join("\n\n")+"\n";
const chat = readFileSync(path("docs/universal.md"),"utf8");
const parts = chat.split("```");
assert.equal(parts.length,3);
assert(parts[1].startsWith("text\n"));
const prompt = parts[1].slice(5).trim()+"\n";
for (const k of ["recovery","find-email","request","ag-fix","ag-faq"]) assert(prompt.includes(sources[k].url),k);
for (const name of ["豆包","WorkBuddy","Gemini","ChatGPT","Claude"]) assert(chat.includes(name));
for(const [file,body] of [["docs/guide.md",content],["downloads/gmail-sos.txt",prompt]]){
  if(process.argv.includes("--check")) assert(readFileSync(path(file),"utf8")===body,"Run node scripts/guide.mjs to refresh "+file);
  else writeFileSync(path(file),body);
}
console.log(seen.size+" cases / "+used.size+" references / "+prompt.length+" prompt characters");
