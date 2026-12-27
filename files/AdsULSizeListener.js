__d(
  "AdsULSizeListener",
  ["AdsULToggleBase", "adsULUtils", "formatFileSize"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 2500,
      s = (function (t) {
        function n(n, r) {
          var a, i;
          return (
            (i = t.call(this, r) || this),
            (i.$AdsULSizeListener$p_4 = n),
            (i.$AdsULSizeListener$p_1 = o("adsULUtils").listToLookupMap(
              r.eventBlocklistList || [],
            )),
            (i.$AdsULSizeListener$p_2 = o("adsULUtils").listToLookupMap(
              r.categoryBlocklistList || [],
            )),
            (i.$AdsULSizeListener$p_3 = (a = r.sizeThreshold) != null ? a : e),
            i
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var r = n.prototype;
        return (
          (r.getLoggerContext = function () {
            return this.$AdsULSizeListener$p_4;
          }),
          (r.getSizeThreshold = function () {
            return this.$AdsULSizeListener$p_3;
          }),
          (r.isEventBlocklisted = function (t) {
            return !!this.$AdsULSizeListener$p_1[t];
          }),
          (r.isCategoryBlocklisted = function (t) {
            return t != null ? !!this.$AdsULSizeListener$p_2[t] : !1;
          }),
          (r.listen = function (t, n, r) {
            !this.isEnabled() ||
              this.isEventBlocklisted(n) ||
              this.isCategoryBlocklisted(t);
          }),
          n
        );
      })(r("AdsULToggleBase"));
    l.default = s;
  },
  98,
);
