__d(
  "AdsUEditorAdditionalOptionsIsDefaultSelectors",
  ["AdsBulkValueUtils", "AdsMixedValue", "adsCreateSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      return r("adsCreateSelector")(
        [e, t],
        function (t, a) {
          if (t instanceof r("AdsMixedValue")) return !1;
          var e = o("AdsBulkValueUtils").getUniformValue(t);
          return e == a || (n != null && e != null && n(e, a));
        },
        { name: i.id },
      );
    }
    function s(e, t, n) {
      return r("adsCreateSelector")(
        [e],
        function (a) {
          if (a instanceof r("AdsMixedValue")) return !1;
          var e = o("AdsBulkValueUtils").getUniformValue(a);
          return e == t || (n != null && e != null && n(e, t));
        },
        { name: i.id },
      );
    }
    ((l.getForDynamicDefault = e), (l.getForStaticDefault = s));
  },
  98,
);
