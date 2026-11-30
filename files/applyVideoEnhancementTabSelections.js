__d(
  "applyVideoEnhancementTabSelections",
  ["AdsVideoEnhancementUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "smart_padding",
      u =
        ((e = {}),
        (e.FULLSCREEN_VERTICAL = "vertical"),
        (e.HORIZONTAL = "horizontal"),
        (e.SQUARE = "square"),
        (e.VERTICAL = "vertical"),
        e);
    function c(e, t, n) {
      switch (t) {
        case "vertical":
          return babelHelpers.extends({}, e, { vertical: n });
        case "square":
          return babelHelpers.extends({}, e, { square: n });
        case "horizontal":
          return babelHelpers.extends({}, e, { horizontal: n });
      }
    }
    function d(e, t, n) {
      var r = e;
      for (var a of Object.keys(t)) {
        var i = u[a];
        if (i != null) {
          var l = o("AdsVideoEnhancementUtils").VideoEnhancementTab.cast(t[a]);
          l === o("AdsVideoEnhancementUtils").VideoEnhancementTab.ADJUSTED &&
          o("AdsVideoEnhancementUtils").isPaddingChoiceRecordable(n.get(a))
            ? (r = c(r, i, s))
            : l === o("AdsVideoEnhancementUtils").VideoEnhancementTab.CROPPED &&
              (r = c(r, i, null));
        }
      }
      return r;
    }
    l.default = d;
  },
  98,
);
