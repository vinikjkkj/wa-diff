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
      d = 7,
      m = 5e3,
      p = f(u, c),
      _ = f(d, m);
    function f(t, n, r) {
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
    ((l.joinRequestDecisionPacer = p),
      (l.memberRemovalPacer = _),
      (l.createRequestPacer = f));
  },
  98,
);
