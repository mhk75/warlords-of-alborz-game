// The two things to change on this site.

// 1. With every new version: its number, date, sizes and checksums.
//    The download buttons themselves never change: they always take WarlordsOfAlborz_Setup.exe and
//    WarlordsOfAlborz_Mac.zip from the newest release, so BOTH files must be in it.
//    Checksum in PowerShell:  (Get-FileHash WarlordsOfAlborz_Setup.exe).Hash.ToLower()
window.RELEASE = {
  version: "0.6.0",
  date: "2026-12-30",
  megabytes: 39,
  sha256: "42eef49a2a5797865d33105577d5e3f2765f4c986bbeda25a206845688282cac",
  mac_megabytes: 65,
  mac_sha256: "6466294af38c9e69f4b189d2012a47cfd8848166742414ef7cb3cd97ebc83e5f",

  // 2. Once: the access key of the feedback form, from web3forms.com. See README.md.
  //    It looks like 1a2b3c4d-1a2b-1a2b-1a2b-1a2b3c4d5e6f and may be public. Not your email address.
  feedback: "0f3e1f01-7e80-4f95-b296-d99e26aee700"
};
