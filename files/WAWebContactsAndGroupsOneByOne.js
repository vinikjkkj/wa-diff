__d(
  "WAWebContactsAndGroupsOneByOne",
  ["WALogger", "WAWebBackendErrors", "WAWebNoop", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 429,
      u = 0;
    function c(e, t, n, o) {
      return _(
        {
          items: e,
          onFailure: r("WAWebNoop"),
          pacer: n,
          run: t,
          waitOutRateLimit: o,
        },
        0,
        !1,
      );
    }
    async function d(e, t, n, r) {
      var o = null,
        a = await _(
          {
            items: e,
            onFailure: function (t) {
              o != null || (o = p(t));
            },
            pacer: n,
            run: t,
            waitOutRateLimit: r,
          },
          0,
          !1,
        );
      return m(e.length - a, o);
    }
    function m(e, t) {
      return { errorCode: e > 0 ? (t != null ? t : u) : null, failedCount: e };
    }
    function p(e) {
      return e instanceof o("WAWebBackendErrors").ServerStatusCodeError
        ? e.status
        : u;
    }
    async function _(t, n, a) {
      if (n >= t.items.length) return 0;
      try {
        var i;
        (await ((i = t.pacer) == null ? void 0 : i.waitForTurn()),
          await t.run(t.items[n]));
      } catch (i) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "runOneByOne: an item failed",
                ])),
            )
            .catching(r("getErrorSafe")(i)),
          f(t, n, a, i)
        );
      }
      return 1 + (await _(t, n + 1, !1));
    }
    async function f(e, t, n, r) {
      if (!g(r)) return (e.onFailure(r), _(e, t + 1, !1));
      var o = e.waitOutRateLimit;
      return o == null || n ? (e.onFailure(r), 0) : (await o(), _(e, t, !0));
    }
    function g(e) {
      return (
        e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
        e.status === s
      );
    }
    ((l.runOneByOne = c),
      (l.runOneByOneForResult = d),
      (l.getBulkActionResult = m),
      (l.getBulkErrorCode = p),
      (l.isRateLimited = g));
  },
  98,
);
