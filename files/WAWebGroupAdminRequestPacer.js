__d(
  "WAWebGroupAdminRequestPacer",
  ["WAPromiseDelays", "WATimeUtils"],
  function (t, n, r, o, a, i, l) {
    var e = {
        delay: o("WAPromiseDelays").delayMs,
        now: o("WATimeUtils").monotonicTime,
      },
      s = 500,
      u = 4,
      c = 5e3,
      d = m(u, c);
    function m(t, n, r) {
      r === void 0 && (r = e);
      var o = n + s,
        a = [],
        i = Promise.resolve(),
        l = async function () {
          var e = r.now();
          if (
            ((a = a.filter(function (t) {
              return e - t < o;
            })),
            a.length < t)
          ) {
            a.push(e);
            return;
          }
          return (await r.delay(o - (e - a[0])), l());
        };
      return {
        waitForTurn: function () {
          var e = i.then(l);
          return ((i = e), e);
        },
      };
    }
    ((l.joinRequestDecisionPacer = d), (l.createRequestPacer = m));
  },
  98,
);
