__d(
  "AdsULFieldAllowlistMutator",
  ["AdsULToggleBase", "adsULUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t(t) {
        var n;
        return (
          (n = e.call(this, t) || this),
          (n.$AdsULFieldAllowlistMutator$p_1 = t.allowlistMap),
          n
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.getAllowlistMap = function () {
          return this.$AdsULFieldAllowlistMutator$p_1;
        }),
        (n.__traverse = function (t, n, r) {
          var e = this;
          Object.keys(t).forEach(function (a) {
            var i = r[a];
            if (i != null) {
              var l = t[a];
              if (i === !0) n[a] = l;
              else if (typeof l == "object" && !Array.isArray(l)) {
                var s = o("adsULUtils").emptyObject();
                ((n[a] = s),
                  l != null && typeof i == "object" && e.__traverse(l, s, i));
              }
            }
          });
        }),
        (n.mutate = function (t, n, r) {
          if (!this.isEnabled()) return r;
          var e = this.getAllowlistMap() || {},
            a = o("adsULUtils").emptyObject();
          return (this.__traverse(r, a, e), a);
        }),
        t
      );
    })(r("AdsULToggleBase"));
    l.default = e;
  },
  98,
);
