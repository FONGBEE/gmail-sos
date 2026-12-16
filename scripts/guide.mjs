import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const path = file => new URL("../" + file, import.meta.url);
const {groups, checked, sources} = JSON.parse(readFileSync(path("skills/gmail-sos/references/cases.json"),"utf8"));
const seen = new Set(), used = new Set();
const guide = ["# Gmail SOS · 舅妈舅舅我", "**Gmail 注册与 Google 账号地区自查表**　按屏幕提示点选。每条建议后面都附有官方资料。界面可能因产品、账号和设备而异。", "资料核对日期 " + checked + "　·　[下载互动自查页](https://github.com/FONGBEE/gmail-sos/raw/refs/heads/main/downloads/gmail-sos-web.zip)　·　[安装与说明](../README.md)", "**保护你的账号**　验证、登录和提交都在 Google 官方页面完成。不要把号码、验证码或扫码页面发给别人。"];
assert.equal(sources.recovery.url,"https://accounts.google.com/signin/recovery");
assert.equal(sources["find-email"].url,"https://accounts.google.com/signin/usernamerecovery");
guide.splice(2,0,"**以前有账号？** 先试试[找回登录邮箱]("+sources["find-email"].url+")或[恢复 Google 账号]("+sources.recovery.url+")。仍有设备登录着时先不要退出。");
assert.match(checked, /^\d{4}-\d{2}-\d{2}$/);
assert.deepEqual(groups.map(g=>g.id),["start","phone","qr","region","access"]);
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
      assert(s?.label && (["https://support.apple.com/zh-cn/118433","https://service.bj.10086.cn/bjyd/web/service/yjfhpc/index.html"].includes(s.url) || /^https:\/\/[a-z]+\.google\.com\//.test(s.url)),k);
      used.add(k);
      return "["+s.label+"]("+s.url+")";
    });
    guide.push('<a id="'+c.id+'"></a>\n\n### '+c.title,c.summary,c.steps.map((s,i)=>(i+1)+". "+s).join("\n"),"**下一步**　"+c.stop);
    if(c.note)guide.push("> "+c.note);
    guide.push(links.join(" · ")+"　[回到目录](#top)");
  }
}
assert.deepEqual([...used].sort(),Object.keys(sources).sort());
for(const id of ["forgot-email","sign-in","recently-deleted","recovery-pending","account-compromised","sms-missing","phone-rejected","phone-limit","qr-send-failed","qr-pending","country-association","country-pending","payments-country","gemini","ai-studio"])assert(seen.has(id),id);
const content = '<a id="top"></a>\n\n'+guide.join("\n\n")+"\n";
if(process.argv.includes("--check")) assert.equal(readFileSync(path("docs/guide.md"),"utf8") === content, true, "Run node scripts/guide.mjs after updating cases.json");
else writeFileSync(path("docs/guide.md"),content);
console.log(seen.size+" cases / "+used.size+" official sources");
