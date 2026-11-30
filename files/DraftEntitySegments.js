__d(
  "DraftEntitySegments",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      getRemovalRange: function (t, n, r, o, a) {
        var e = r.split(" ");
        e = e.map(function (t, n) {
          if (a === "forward") {
            if (n > 0) return " " + t;
          } else if (n < e.length - 1) return t + " ";
          return t;
        });
        for (var i = o, l, s, u = null, c = null, d = 0; d < e.length; d++) {
          if (((s = e[d]), (l = i + s.length), t < l && i < n))
            (u !== null || (u = i), (c = l));
          else if (u !== null) break;
          i = l;
        }
        var m = o + r.length,
          p = u === o,
          _ = c === m;
        return (
          ((!p && _) || (p && !_)) &&
            (a === "forward" ? c !== m && c++ : u !== o && u--),
          { start: u, end: c }
        );
      },
    };
    a.exports = e;
  },
  null,
);
