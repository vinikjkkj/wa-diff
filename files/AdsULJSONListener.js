__d(
  "AdsULJSONListener",
  ["AdsULToggleBase"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t(t, n) {
        var r;
        return (
          (r = e.call(this, n) || this),
          (r.$AdsULJSONListener$p_1 = t),
          r
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.getLoggerContext = function () {
          return this.$AdsULJSONListener$p_1;
        }),
        (n.isComplexObject = function (t) {
          return Array.isArray(t) || (typeof t == "object" && t != null);
        }),
        (n.isComplexEntryInList = function (t) {
          for (var e of t) if (this.isComplexObject(e)) return !0;
          return !1;
        }),
        (n.isComplexAndDeepObject = function (t) {
          if (!t) return !1;
          if (Array.isArray(t)) return this.isComplexEntryInList(t);
          if (t != null && typeof t == "object") {
            var e = t;
            return this.isComplexEntryInList(
              Object.keys(e).map(function (t) {
                return e[t];
              }),
            );
          }
          return !1;
        }),
        (n.isComplexJSONString = function (t) {
          if (typeof t == "string") {
            try {
              var e = JSON.parse(t);
              return this.isComplexObject(e);
            } catch (e) {}
            return !1;
          } else return !1;
        }),
        (n.listen = function (t, n, r) {
          var e = this;
          this.isEnabled();
        }),
        t
      );
    })(r("AdsULToggleBase"));
    l.default = e;
  },
  98,
);
