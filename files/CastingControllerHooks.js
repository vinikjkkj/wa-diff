__d(
  "CastingControllerHooks",
  [
    "CastingContext",
    "CastingController",
    "CastingEventReporter",
    "CastingReceiverManager",
    "CurrentUser",
    "ExecutionEnvironment",
    "FBLogger",
    "Promise",
    "gkx",
    "guid",
    "justknobx",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = u || (u = o("react")),
      d = c.useContext,
      m = c.useEffect,
      p = c.useState,
      _ = null;
    function f() {
      if (_ != null) return _;
      var e = new (r("CastingReceiverManager"))("AAF8F49E"),
        t = r("guid")(),
        n = new (r("CastingController"))(e, t),
        o = new (r("CastingEventReporter"))(t);
      return (
        o.bindToCastingController(n),
        (_ = {
          castingController: n,
          castingEventReporter: o,
          castingReceiverManager: e,
        }),
        _
      );
    }
    function g() {
      if (
        (s || (s = r("ExecutionEnvironment"))).canUseDOM &&
        r("CurrentUser").isLoggedIn()
      )
        return f();
      throw new (e || (e = n("Promise")))(function () {});
    }
    function h() {
      return g();
    }
    function y() {
      var e = h(),
        t = e.castingController;
      return t;
    }
    function C() {
      return r("gkx")("20836") && r("justknobx")._("493");
    }
    function b() {
      return r("gkx")("20113") && r("gkx")("29419");
    }
    function v() {
      var e = d(o("CastingContext").SetCastingControllerContext),
        t = (e == null && C()) || b() ? null : g().castingReceiverManager,
        n = p(!1),
        r = n[0],
        a = n[1],
        i = p(!1),
        l = i[0],
        s = i[1];
      return (
        m(
          function () {
            if (t != null) {
              var e = t.onExperienceReady(function () {
                a(t.hasSupport() || !1);
              });
              return (
                a(t.hasSupport() || !1),
                function () {
                  return e.remove();
                }
              );
            }
          },
          [t],
        ),
        m(
          function () {
            if (t != null) {
              var e = t.onReceiverStatusChanged(function () {
                s(t.hasFoundReceiver() || !1);
              });
              return (
                s(t.hasFoundReceiver() || !1),
                function () {
                  return e.remove();
                }
              );
            }
          },
          [t],
        ),
        !(t == null || e == null || !r || !l)
      );
    }
    function S() {
      var e = y(),
        t = d(o("CastingContext").SetCastingControllerContext);
      if (t == null)
        throw r("FBLogger")("comet_cast_sender").mustfixThrow(
          "Casting has to be initialized inside CastingProvider.",
        );
      m(
        function () {
          t(e);
        },
        [t, e],
      );
    }
    ((l.useCastingController = y),
      (l.useIsCastAvailable = v),
      (l.useCastingInitializeIfNecessary = S));
  },
  98,
);
