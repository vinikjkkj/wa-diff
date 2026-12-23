__d(
  "WAWebBBCapDiscoveryDebugHooks",
  ["Promise", "WALogger", "WATimeUtils", "gkx"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = null,
      c = [],
      d = 0,
      m = !1;
    function p(t) {
      return !r("gkx")("16539") || u == null
        ? (s || (s = n("Promise"))).resolve(t)
        : (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[bb-cap-discovery] debug cap reply ",
                " replaces ",
                "",
              ])),
            u,
            t,
          ),
          u === "pending"
            ? new (s || (s = n("Promise")))(function (e) {
                c.push(e);
              })
            : (s || (s = n("Promise"))).resolve(u));
    }
    function _() {
      return r("gkx")("16539")
        ? o("WATimeUtils").unixTimeMs() + d
        : o("WATimeUtils").unixTimeMs();
    }
    function f() {
      return !r("gkx")("16539") || !m ? !1 : ((m = !1), !0);
    }
    function g(e) {
      u = e;
    }
    function h(e) {
      var t = c;
      return (
        (c = []),
        t.forEach(function (t) {
          return t(e);
        }),
        t.length
      );
    }
    function y(e) {
      d = Number.isFinite(e) ? e : 0;
    }
    function C() {
      m = !0;
    }
    ((l.overrideCapReply = p),
      (l.discoveryNowMs = _),
      (l.consumeEnqueueFailure = f),
      (l.setDebugCapReply = g),
      (l.resolvePendingCapReplies = h),
      (l.setDebugClockOffsetMs = y),
      (l.failNextEnqueue = C));
  },
  98,
);
