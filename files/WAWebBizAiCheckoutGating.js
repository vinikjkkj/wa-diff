__d(
  "WAWebBizAiCheckoutGating",
  [
    "WAWebBizAICheckoutQEConfig",
    "WAWebBizAIQEEventBus",
    "WAWebBizAIQELoadable",
    "WAWebBizAiAgentGating",
    "WAWebCmd",
    "react",
    "useWAWebEventTargetValue",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e || (e = o("react"))).useEffect,
      u = ["updated", "on_ab_props_update_from_bridge"],
      c = !1;
    function d() {
      return (
        o("WAWebBizAiAgentGating").isCheckoutEnabled() &&
        o("WAWebBizAIQELoadable").getLoadedBizAIQEValue(
          o("WAWebBizAICheckoutQEConfig").CHECKOUT_QE_PARAM,
        ) === !0
      );
    }
    function m() {
      return o("WAWebBizAiAgentGating").isCheckoutPartnersEnabled() && d();
    }
    function p(e) {
      d() && e();
    }
    function _() {
      c ||
        !h() ||
        ((c = !0),
        queueMicrotask(function () {
          return o("WAWebBizAIQELoadable").requestBizAIQEExposure(
            o("WAWebBizAICheckoutQEConfig").CHECKOUT_QE_PARAM,
          );
        }));
    }
    function f(e) {
      var t = r("useWAWebEventTargetValue")(
        [o("WAWebBizAIQEEventBus").BizAIQEEventBus, o("WAWebCmd").Cmd],
        u,
        h,
      );
      s(
        function () {
          e && t && _();
        },
        [e, t],
      );
    }
    function g() {
      c = !1;
    }
    function h() {
      return (
        o("WAWebBizAiAgentGating").isCheckoutEnabled() &&
        o("WAWebBizAIQELoadable").getLoadedBizAIQEValue(
          o("WAWebBizAICheckoutQEConfig").CHECKOUT_QE_PARAM,
        ) != null
      );
    }
    ((l.isCheckoutEnabled = d),
      (l.isCheckoutPartnersEnabled = m),
      (l.runCheckoutAction = p),
      (l.requestCheckoutExposure = _),
      (l.useCheckoutExposure = f),
      (l.resetCheckoutExposureForTest = g));
  },
  98,
);
