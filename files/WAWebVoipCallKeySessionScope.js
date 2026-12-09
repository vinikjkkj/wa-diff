__d(
  "WAWebVoipCallKeySessionScope",
  [
    "WALogger",
    "WAWebManageE2ESessionsJob",
    "WAWebPQGatingUtils",
    "WAWebSessionScope",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    async function u(t, n) {
      var r = _(n) ? t.filter(p) : [];
      if (r.length === 0) return new Set();
      try {
        var a = await o("WAWebManageE2ESessionsJob").getSignalSessionWids(r),
          i = a.pq;
        return new Set(i);
      } catch (t) {
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: PQ session lookup failed, using DEFAULT sessions",
              ])),
          ),
          new Set()
        );
      }
    }
    async function c(e, t) {
      var n = await u([e], t);
      return n.size > 0
        ? o("WAWebSessionScope").SessionScope.PQ
        : o("WAWebSessionScope").SessionScope.DEFAULT;
    }
    function d(e) {
      return e.keyBundle != null
        ? Promise.resolve(o("WAWebSessionScope").SessionScope.DEFAULT)
        : e.type === "voip_1x1_retry"
          ? c(e.from, !1)
          : e.type === "enc_rekey_retry"
            ? c(e.from, !0)
            : Promise.resolve(o("WAWebSessionScope").SessionScope.DEFAULT);
    }
    async function m(e, t) {
      if (t !== o("WAWebSessionScope").SessionScope.PQ) return !1;
      try {
        var n = await o("WAWebManageE2ESessionsJob").getSignalSessionWids([e]);
        return n.default.length === 0 && n.pq.length === 0;
      } catch (e) {
        return (
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: session lookup after retry repair failed, resending",
              ])),
          ),
          !1
        );
      }
    }
    function p(e) {
      return !e.isBot() && !e.isFbidBot() && !e.isHosted();
    }
    function _(e) {
      return e
        ? o("WAWebPQGatingUtils").isPqGroupCallEnabled()
        : o("WAWebPQGatingUtils").isPq1on1CallEnabled();
    }
    ((l.getCallKeyPqSessionWids = u),
      (l.resolveCallKeySessionScope = c),
      (l.resolveCallRetrySessionScope = d),
      (l.shouldHoldCallResend = m));
  },
  98,
);
