__d(
  "WAWebMinimalChatWallpaperOverrides",
  ["gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "#161717",
      s = "#FFFFFF",
      u = "22, 23, 23",
      c = "255, 255, 255",
      d = "#242626",
      m = "#EEEEEE",
      p = "36, 38, 38",
      _ = "238, 238, 238",
      f = "#242626",
      g = "rgba(238, 238, 238, 0.9)";
    function h(t) {
      var n = t.effectiveMinimalMode,
        o = t.isDarkTheme,
        a = t.isMinimalScheme,
        i = t.showStockWallpaper;
      if (!n && !a) return {};
      var l = {
        "--WAWeb-minimal-addon-bubble-shadow": "none",
        "--WAWeb-minimal-msg-bubble-shadow": "none",
        "--WAWeb-minimal-system-bubble-bg": o ? f : g,
        "--WAWeb-minimal-system-bubble-shadow": "none",
        "--WAWeb-minimal-tail-shadow-opacity": "0",
      };
      return (
        r("gkx")("1444") && (l["--WDS-systems-bubble-outline"] = "transparent"),
        n &&
          !a &&
          ((l["--WDS-systems-bubble-surface-incoming"] = o ? d : m),
          (l["--WDS-systems-bubble-surface-incoming-RGB"] = o ? p : _)),
        n &&
          !a &&
          !i &&
          ((l["--WDS-systems-chat-background-wallpaper"] = o ? e : s),
          (l["--WDS-systems-chat-background-wallpaper-RGB"] = o ? u : c)),
        l
      );
    }
    l.getMinimalModeOverrides = h;
  },
  98,
);
