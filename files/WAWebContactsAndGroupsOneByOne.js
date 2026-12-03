__d(
  "WAWebContactsAndGroupsOneByOne",
  ["WALogger", "WAWebBackendErrors", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 429,
      u = 0;
    function c(e, t, n) {
      return _(e, t, n, 0);
    }
    async function d(e, t, n) {
      var r = null,
        o = await c(
          e,
          async function (e) {
            try {
              await t(e);
            } catch (e) {
              throw (r != null || (r = p(e)), e);
            }
          },
          n,
        );
      return m(e.length - o, r);
    }
    function m(e, t) {
      return { errorCode: e > 0 ? (t != null ? t : u) : null, failedCount: e };
    }
    function p(e) {
      return e instanceof o("WAWebBackendErrors").ServerStatusCodeError
        ? e.status
        : u;
    }
    async function _(t, n, a, i) {
      if (i >= t.length) return 0;
      try {
        (await (a == null ? void 0 : a.waitForTurn()), await n(t[i]));
      } catch (l) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "runOneByOne: an item failed",
                ])),
            )
            .catching(r("getErrorSafe")(l)),
          f(l) ? 0 : _(t, n, a, i + 1)
        );
      }
      return 1 + (await _(t, n, a, i + 1));
    }
    function f(e) {
      return (
        e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
        e.status === s
      );
    }
    ((l.runOneByOne = c),
      (l.runOneByOneForResult = d),
      (l.getBulkActionResult = m),
      (l.getBulkErrorCode = p),
      (l.isRateLimited = f));
  },
  98,
);
