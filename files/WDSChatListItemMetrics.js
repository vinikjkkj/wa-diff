__d(
  "WDSChatListItemMetrics",
  ["WDSChatListItemConfig.stylex", "WDSListItemConfig.stylex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = { comfortable: "medium", compact: "small" },
      s = { comfortable: 48, compact: 40 },
      u = 4,
      c = { comfortable: 8, compact: 8 },
      d = 4;
    function m(e) {
      var t = e.density,
        n = e.hasParentName,
        r = n === void 0 ? !1 : n,
        a = Math.max(
          s[t] + u * 2,
          o("WDSListItemConfig.stylex").WDSListItemMinAddOnHeight,
        ),
        i = r && t === "comfortable",
        l =
          o("WDSChatListItemConfig.stylex").WDSChatListItemTitleLineHeight +
          o("WDSChatListItemConfig.stylex").WDSChatListItemSubtitleLineHeight +
          (i
            ? o("WDSChatListItemConfig.stylex")
                .WDSChatListItemOverlineLineHeight +
              d * 2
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
      (l.getWDSChatListItemRowHeight = m));
  },
  98,
);
