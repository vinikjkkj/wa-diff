__d(
  "WAWebContactsAndGroupsRequestPacers",
  [
    "WAPromiseDelays",
    "WATimeUtils",
    "WAWebGroupAdminRequestPacer",
    "WAWebMexContactSyncGating",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 20,
      s = 6e3,
      u = 41,
      c = 1e4,
      d = 40,
      m = 3e5,
      p = 6e4,
      _ = 500,
      f = o("WAWebGroupAdminRequestPacer").createRequestPacer(e, s),
      g = o("WAWebGroupAdminRequestPacer").createRequestPacer(u, c),
      h = {
        waitOut: function () {
          return o("WAPromiseDelays").delayMs(c + _);
        },
      },
      y = R(),
      C = y.pacer,
      b = {
        waitOut: function () {
          return y.waitOutRateLimit();
        },
      };
    function v() {
      return y.getTurnsLeft();
    }
    function S(e) {
      return y.startBatch(e);
    }
    function R(e) {
      var t,
        n = L(m, e),
        r = L(p, e),
        a = function () {
          return o("WAWebMexContactSyncGating").isMexContactsDeltaSyncEnabled()
            ? r
            : n;
        },
        i = {
          waitForTurn: function () {
            return a().waitForTurn();
          },
        },
        l =
          (t = e == null ? void 0 : e.delay) != null
            ? t
            : o("WAPromiseDelays").delayMs,
        s = 0;
      return {
        getTurnsLeft: function () {
          return a().getTurnsLeft() - s;
        },
        pacer: i,
        waitOutRateLimit: function () {
          return l(a().windowMs + _);
        },
        startBatch: function (t) {
          var e = t;
          return (
            (s += t),
            {
              end: function () {
                ((s -= e), (e = 0));
              },
              pacer: {
                waitForTurn: async function () {
                  (await i.waitForTurn(), e > 0 && ((e -= 1), (s -= 1)));
                },
              },
            }
          );
        },
      };
    }
    function L(e, t) {
      var n,
        r = o("WAWebGroupAdminRequestPacer").createRequestPacer(d, e, t),
        a =
          (n = t == null ? void 0 : t.now) != null
            ? n
            : o("WATimeUtils").monotonicTime,
        i = [];
      return {
        getTurnsLeft: function () {
          var t = a();
          return (
            (i = i.filter(function (n) {
              return t - n < e;
            })),
            d - i.length
          );
        },
        waitForTurn: async function () {
          (await r.waitForTurn(), i.push(a()));
        },
        windowMs: e,
      };
    }
    ((l.LEAVES_PER_WINDOW = e),
      (l.BLOCKS_PER_WINDOW = u),
      (l.DELETES_PER_WINDOW = d),
      (l.leaveGroupPacer = f),
      (l.blockContactPacer = g),
      (l.blockRateLimit = h),
      (l.deleteContactPacer = C),
      (l.deleteRateLimit = b),
      (l.getDeleteTurnsLeft = v),
      (l.startDeleteBatch = S),
      (l.createDeleteContactPacing = R));
  },
  98,
);
