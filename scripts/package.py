"""Build the standard and WorkBuddy Skill downloads with the Python standard library."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills/gmail-sos"
DOWNLOADS = ROOT / "downloads"
FIELDS = """display_name: Gmail SOS · 舅妈舅舅我
display_name_en: Gmail SOS
description_zh: 按报错排查 Gmail 注册、找回旧账号、手机号验证、地区及反重力能登录但不能用的问题。
description_en: Diagnose Gmail signup, recovery, phone verification, account region and Antigravity sign-in and model access issues.
version: 1.2.0
author: 晓峰 (FONGBEE)
examples_zh:
  - "注册 Gmail 时收不到验证码，怎么判断是收信还是发信？"
  - "记不清以前的邮箱，能找回旧账号吗？"
  - "反重力能登录但不能用，帮我区分网络、模型和地区问题。"
  - "Gmail 能登录，但 Antigravity 显示 not eligible。"
examples_en:
  - "Why is the SMS code missing during Gmail signup?"
  - "I forgot my old Gmail address. Which recovery page should I use?"
  - "I signed in to Antigravity but cannot send a message."
  - "Antigravity says not eligible even though Gmail works."
"""


def files(workbuddy=False):
    names = ["SKILL.md", "references/browser.md", "references/cases.json"]
    if not workbuddy:
        names.append("agents/openai.yaml")
    for name in sorted(names):
        source = SKILL / name
        if not source.is_file() or source.resolve() != source:
            raise ValueError(name)
        content = source.read_bytes()
        if workbuddy and name == "SKILL.md":
            text = content.decode("utf-8")
            header, body = text.split("\n---\n", 1)
            body = body.replace("`references/", "`@references/")
            content = (header + "\n" + FIELDS + "---\n" + body).encode("utf-8")
        yield "gmail-sos/" + name, content


def build(workbuddy=False):
    name = "gmail-sos-workbuddy.zip" if workbuddy else "gmail-sos.zip"
    archive = DOWNLOADS / name
    if archive.resolve() != archive:
        raise ValueError(name)
    DOWNLOADS.mkdir(exist_ok=True)
    entries = dict(files(workbuddy))
    with ZipFile(archive, "w") as z:
        for key, raw in entries.items():
            entry = ZipInfo(key, (2026, 12, 16, 0, 0, 0))
            entry.compress_type = ZIP_DEFLATED
            entry.external_attr = 0o100644 << 16
            z.writestr(entry, raw)
    with ZipFile(archive) as z:
        if z.testzip() or {k: z.read(k) for k in z.namelist()} != entries:
            raise ValueError(name)
    print(name, len(entries), "files")


if __name__ == "__main__":
    build()
    build(workbuddy=True)
