__d(
  "WAWebContactsAndGroupsRequestPacers",
  ["WATimeUtils", "WAWebGroupAdminRequestPacer", "WAWebMexContactSyncGating"],
  function (t, n, r, o, a, i, l) {
    var e = 20,
      s = 6e3,
      u = 41,
      c = 1e4,
      d = 40,
      m = 3e5,
      p = 6e4,
      _ = o("WAWebGroupAdminRequestPacer").createRequestPacer(e, s),
      f = o("WAWebGroupAdminRequestPacer").createRequestPacer(u, c),
      g = b(),
      h = g.pacer;
    function y() {
      return g.getTurnsLeft();
    }
    function C(e) {
      return g.startBatch(e);
    }
    function b(e) {
      var t = v(m, e),
        n = v(p, e),
        r = function () {
          return o("WAWebMexContactSyncGating").isMexContactsDeltaSyncEnabled()
            ? n
            : t;
        },
        a = {
          waitForTurn: function () {
            return r().waitForTurn();
          },
        },
        i = 0;
      return {
        getTurnsLeft: function () {
          return r().getTurnsLeft() - i;
        },
        pacer: a,
        startBatch: function (t) {
          var e = t;
          return (
            (i += t),
            {
              end: function () {
                ((i -= e), (e = 0));
              },
              pacer: {
                waitForTurn: async function () {
                  (await a.waitForTurn(), e > 0 && ((e -= 1), (i -= 1)));
                },
              },
            }
          );
        },
      };
    }
    function v(e, t) {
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
      };
    }
    ((l.LEAVES_PER_WINDOW = e),
      (l.BLOCKS_PER_WINDOW = u),
      (l.DELETES_PER_WINDOW = d),
      (l.leaveGroupPacer = _),
      (l.blockContactPacer = f),
      (l.deleteContactPacer = h),
      (l.getDeleteTurnsLeft = y),
      (l.startDeleteBatch = C),
      (l.createDeleteContactPacing = b));
  },
  98,
);
