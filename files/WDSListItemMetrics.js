__d(
  "WDSListItemMetrics",
  ["WDSBasicListItemConfig.stylex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.descriptionLines,
        n = t === void 0 ? 0 : t,
        r = e.titleLines,
        a = r === void 0 ? 1 : r;
      return Math.max(
        o("WDSBasicListItemConfig.stylex").WDSBasicListItemMinHeight,
        o("WDSBasicListItemConfig.stylex").WDSBasicListItemPaddingBlock * 2 +
          o("WDSBasicListItemConfig.stylex").WDSBasicListItemLineHeight *
            (a + n),
      );
    }
    l.getWDSListItemRowHeight = e;
  },
  98,
);
