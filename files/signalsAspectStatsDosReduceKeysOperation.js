__d(
  "signalsAspectStatsDosReduceKeysOperation",
  ["signalsAspectStatsDosIsKeyMatchToSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var o = Array(e.length).fill(null),
        a = Object.keys(n)
          .map(function (e) {
            return { existingIndex: t.indexOf(e), keyName: e };
          })
          .sort(function (e, t) {
            return e.existingIndex < t.existingIndex ? -1 : 1;
          }),
        i = [];
      return (
        e.forEach(function (e, l) {
          var s = r("signalsAspectStatsDosIsKeyMatchToSelector")(e, t, n);
          if (s) {
            var u = a.map(function (t) {
                var n = t.existingIndex;
                return e[n];
              }),
              c = i.findIndex(function (e) {
                return e.every(function (e, t) {
                  return u[t] === e;
                });
              });
            (c === -1 && ((c = i.length), i.push(u)), (o[l] = c));
          }
        }),
        {
          keyReductionMap: o,
          outKeyNames: a.map(function (e) {
            var t = e.keyName;
            return t;
          }),
          outKeys: i,
        }
      );
    }
    function* s(e, t, n) {
      var r = new Array(t);
      for (var o of e) {
        var a = o.counts,
          i = o.time;
        (r.fill(null),
          a.forEach(function (e, t) {
            var o;
            if (e != null) {
              var a = n[t];
              a != null && (r[a] = ((o = r[a]) != null ? o : 0) + e);
            }
          }),
          yield { counts: r, time: i });
      }
    }
    ((s.getKeyReductionMap = e), (l.default = s));
  },
  98,
);
