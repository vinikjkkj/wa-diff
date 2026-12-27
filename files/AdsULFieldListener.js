__d(
  "AdsULFieldListener",
  ["AdsULToggleBase"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t(t, n) {
        var r;
        return (
          (r = e.call(this, n) || this),
          (r.$AdsULFieldListener$p_2 = t),
          (r.$AdsULFieldListener$p_1 = n.allowlistMap),
          r
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.getLoggerContext = function () {
          return this.$AdsULFieldListener$p_2;
        }),
        (n.getFieldAllowlistMap = function () {
          return this.$AdsULFieldListener$p_1;
        }),
        (n.__traverse = function (t, n, r) {
          this.$AdsULFieldListener$p_3(t, [], n, r);
        }),
        (n.$AdsULFieldListener$p_3 = function (t, n, r, o) {
          var e = this,
            a = this.getLoggerContext();
          Object.keys(r != null ? r : {}).forEach(function (i) {
            var l = o[i],
              s = n.concat(i);
            if (l) {
              var u = r[i];
              typeof u == "object" &&
                !Array.isArray(u) &&
                e.$AdsULFieldListener$p_3(t, s, u, l);
            } else {
              var c = s.join(".");
              a.warn(
                'The path-fields "%s" are being used by "%s", but have not been defined on the back-end. This WILL NOT WORK and these fields are just going to be ignored and waste bandwidth. If you need them, add them to your logger on the back-end. Otherwise, remove them from your log call.',
                c,
                t,
              );
            }
          });
        }),
        (n.listen = function (t, n, r) {
          this.isEnabled();
        }),
        t
      );
    })(r("AdsULToggleBase"));
    l.default = e;
  },
  98,
);
