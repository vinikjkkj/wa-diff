__d(
  "promisePool",
  ["Promise", "promiseDone"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, o) {
      o === void 0 && (o = 10);
      var a = t.reverse(),
        i = [],
        l = !1,
        s = 0,
        u = function (t, n, r) {
          (i.push(t), s--, c(n, r));
        },
        c = function (t, n) {
          if (!l)
            for (
              a.length === 0 && s === 0 && (t(i), (l = !0));
              a.length > 0 && s < o;
            ) {
              var e = a.pop();
              e != null &&
                (r("promiseDone")(
                  e()
                    .catch(function (e) {
                      l || (n(e), (l = !0));
                    })
                    .then(function (e) {
                      return u(e, t, n);
                    }),
                ),
                s++);
            }
        };
      return new (e || (e = n("Promise")))(function (e, t) {
        return c(e, t);
      });
    }
    l.default = s;
  },
  98,
);
