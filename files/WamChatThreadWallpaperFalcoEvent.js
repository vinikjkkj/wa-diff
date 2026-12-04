__d(
  "WamChatThreadWallpaperFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9124"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamChatThreadWallpaperFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamChatThreadWallpaperFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChatThreadWallpaperFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChatThreadWallpaperFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_chat_thread_wallpaper", s, u),
      d = c;
    l.default = d;
  },
  98,
);
