__d(
  "AdsEventsManagerModalLoadFlowQPLLogger",
  ["MMAQPLUserFlow", "QPLUserFlow", "QuickPerformanceLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 6e4;
    function u(e, t) {
      (t === void 0 && (t = {}),
        o("MMAQPLUserFlow").start(
          e,
          babelHelpers.extends(
            {
              cancelExisting: !0,
              cancelOnUnload: !0,
              timeoutInMs: s,
              trackedForLoss: !0,
            },
            t,
          ),
        ));
    }
    function c(t, n) {
      var o;
      n === void 0 && (n = {});
      var a =
        (e || (e = r("QuickPerformanceLogger"))).getMarker(
          t,
          (o = n.instanceKey) != null ? o : 0,
        ) != null;
      a || u(t, n);
    }
    function d(e, t) {
      o("MMAQPLUserFlow").endSuccess(e, { instanceKey: t });
    }
    function m(e, t, n) {
      (n === void 0 && (n = {}),
        o("MMAQPLUserFlow").endFailure(e, t, {
          error: n.error,
          instanceKey: n.instanceKey,
        }));
    }
    function p(e, t, n) {
      (n === void 0 && (n = {}),
        o("MMAQPLUserFlow").markError(e, t, {
          error: n.error,
          instanceKey: n.instanceKey,
        }));
    }
    function _(e, t, n) {
      r("QPLUserFlow").endCancel(e, { cancelReason: t, instanceKey: n });
    }
    ((l.startModalLoadFlow = u),
      (l.startModalLoadFlowIfNotOpen = c),
      (l.endModalLoadFlowSuccess = d),
      (l.endModalLoadFlowFailure = m),
      (l.markModalLoadFlowError = p),
      (l.endModalLoadFlowCancel = _));
  },
  98,
);
