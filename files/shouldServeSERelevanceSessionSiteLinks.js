__d(
  "shouldServeSERelevanceSessionSiteLinks",
  ["gkx", "isSEScaledAlphaEnabled"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        e === void 0 && (e = !1),
        e
          ? r("gkx")("12725") || r("isSEScaledAlphaEnabled")({ silent: !0 })
          : r("gkx")("17475") || r("isSEScaledAlphaEnabled")()
      );
    }
    l.default = e;
  },
  98,
);
