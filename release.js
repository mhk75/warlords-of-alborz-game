// The two things to change on this site.

// 1. With every new version: its number, date, sizes and checksums.
//    The download buttons themselves never change: they always take WarlordsOfAlborz_Setup.exe and
//    WarlordsOfAlborz_Mac.zip from the newest release, so BOTH files must be in it.
//    Checksum in PowerShell:  (Get-FileHash WarlordsOfAlborz_Setup.exe).Hash.ToLower()
window.RELEASE = {
  version: "0.4.2",
  date: "2026-12-30",
  megabytes: 39,
  sha256: "15e391dbfd3fc3d2bc10a478d6a4c149bcf83a3be2a40896a151e0e2c04296ab",
  mac_megabytes: 65,
  mac_sha256: "64090353161929d7dc116dfcab84026a5849f801cb5d7edc31f2bd1ffc02808f",

  // 2. Once: the access key of the feedback form, from web3forms.com. See README.md.
  //    It looks like 1a2b3c4d-1a2b-1a2b-1a2b-1a2b3c4d5e6f and may be public. Not your email address.
  feedback: "0f3e1f01-7e80-4f95-b296-d99e26aee700"
};
