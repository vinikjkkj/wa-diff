__d(
  "AdsInteractiveCTAStickerInteractiveComponentSelectorUtils",
  ["AdsAssetFeedFieldUtils", "AdsInteractiveComponentConstants", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      if (n != null && n.size > 0) {
        var o = u(n);
        return o;
      }
      if (e != null && e.size > 0) {
        var a = s(r("immutable").fromJS(e));
        if (a != null && a.size > 0) return a;
      }
      if (t != null && t.size > 0) {
        var i = s(r("immutable").fromJS(t));
        if (i != null && i.size > 0) return i;
      }
      return null;
    }
    function s(e) {
      var t = e.map(function (e) {
        var t = o("AdsAssetFeedFieldUtils").getAssetInteractiveComponents(e);
        return t != null && t.size > 0
          ? t.find(function (e) {
              return (
                e != null &&
                (e.get == null ? void 0 : e.get("type")) ===
                  o("AdsInteractiveComponentConstants").INTERACTIVE_CTA_STICKER
              );
            })
          : null;
      });
      return t == null
        ? void 0
        : t
            .filter(function (e) {
              return e != null;
            })
            .first();
    }
    function u(e) {
      var t;
      return (t =
        e == null
          ? void 0
          : e.find(function (e) {
              return (
                e != null &&
                (e.get == null ? void 0 : e.get("type")) ===
                  o("AdsInteractiveComponentConstants").INTERACTIVE_CTA_STICKER
              );
            })) != null
        ? t
        : null;
    }
    l.AdsInteractiveCTAStickerInteractiveComponentFn = e;
  },
  98,
);
