__d(
  "WDSChatListItemMetrics",
  ["WDSChatListItemConfig.stylex", "WDSListItemConfig.stylex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = { comfortable: "medium", compact: "small", singleLine: "xxSmall" },
      s = { comfortable: 48, compact: 40, singleLine: 24 },
      u = 4,
      c = { comfortable: 8, compact: 8, singleLine: 4 },
      d = {
        comfortable: o("WDSListItemConfig.stylex").WDSListItemMinAddOnHeight,
        compact: o("WDSListItemConfig.stylex").WDSListItemMinAddOnHeight,
        singleLine: 0,
      },
      m = 4;
    function p(e) {
      var t = e.density,
        n = e.hasParentName,
        r = n === void 0 ? !1 : n,
        a = Math.max(s[t] + u * 2, d[t]),
        i = r && t === "comfortable",
        l =
          o("WDSChatListItemConfig.stylex").WDSChatListItemTitleLineHeight +
          (t === "singleLine"
            ? 0
            : o("WDSChatListItemConfig.stylex")
                .WDSChatListItemSubtitleLineHeight) +
          (i
            ? o("WDSChatListItemConfig.stylex")
                .WDSChatListItemOverlineLineHeight +
              m * 2
            : 0);
      return (
        Math.max(a, l) +
        c[t] * 2 +
        o("WDSChatListItemConfig.stylex").WDSChatListItemRowGap
      );
    }
    ((l.WDSChatListItemAvatarSize = e),
      (l.WDSChatListItemAvatarPx = s),
      (l.WDSChatListItemRowGapPx = o(
        "WDSChatListItemConfig.stylex",
      ).WDSChatListItemRowGap),
      (l.getWDSChatListItemRowHeight = p));
  },
  98,
);
