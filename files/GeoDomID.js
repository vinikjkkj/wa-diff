__d(
  "GeoDomID",
  ["GeoSSRSafeIdsContext", "react", "useShallowEqualMemo"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = s.useContext,
      c = s.useMemo,
      d = new Map([["htmlFor", "for"]]);
    function m(e, t) {
      var n = { ref: null };
      if (t)
        n.ref = function (n) {
          if (n != null)
            for (var t of e.entries()) {
              var r,
                o = t[0],
                a = t[1],
                i = Array.from(a).join(" ");
              if (i != null) {
                var l = (r = d.get(o)) != null ? r : o;
                n.setAttribute(l, i);
              }
            }
        };
      else
        for (var r of e.entries()) {
          var o = r[0],
            a = r[1],
            i = Array.from(a).join(" ");
          i != null && (n[o] = i);
        }
      return n;
    }
    function p(e) {
      var t = u(r("GeoSSRSafeIdsContext")),
        n = r("useShallowEqualMemo")(e);
      return c(
        function () {
          for (
            var e = new Map(), r = Object.keys(n), o = 0;
            o < r.length;
            o++
          ) {
            var a = r[o];
            if (Object.prototype.hasOwnProperty.call(n, a)) {
              var i = n[a];
              i != null && e.set(a, new Set([i]));
            }
          }
          return m(e, t);
        },
        [t, n],
      );
    }
    l.useApplyGeoDomIDsDirectly = p;
  },
  98,
);
