__d(
  "MAIBADefaultClientContextUtils",
  [
    "AdsAIContextLightweightUtils",
    "FBLogger",
    "MAIBALegacyDesktopCampaignPlanCapability",
    "MAIBAResponsePersonaEnabled",
    "MAIBAResponsePersonaMode",
    "MAIBAResponseStyleClientContextUtils",
    "Promise",
    "applyMAIBALegacyDesktopGACatalogChoiceCapability",
    "clearTimeout",
    "err",
    "gkx",
    "requireDeferred",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("requireDeferred")("MAIBAInlinedContext").__setRef(
        "MAIBADefaultClientContextUtils",
      ),
      u = r("requireDeferred")("getMAIBAClientContext").__setRef(
        "MAIBADefaultClientContextUtils",
      ),
      c = r("FBLogger")("axp_maiba_foundations_ux"),
      d = 5e3;
    function m(e) {
      return o("MAIBAResponseStyleClientContextUtils").addResponseStyleSignal(
        e,
        o("MAIBAResponsePersonaMode").getMAIBAResponseStyle(),
        o("MAIBAResponsePersonaEnabled").isMAIBAResponsePersonaEnabled(),
      );
    }
    var p = null;
    u.onReadyImmediately(function (e) {
      p = e;
    });
    function _(e, t) {
      var n = o(
          "AdsAIContextLightweightUtils",
        ).getAdsAIClientContextWithoutAssetsInfo(e),
        r = s.getModuleIfRequired(),
        a = null;
      return (
        r != null &&
          (a = r.getInlinedContext(
            babelHelpers.extends({}, e != null ? { ad_account_id: e } : null, {
              message_type: t,
            }),
          )),
        babelHelpers.extends({}, n, {
          context: { ad_spec: [], visual_context_surface_data: "{}" },
          inlined_context: a,
        })
      );
    }
    function f(e) {
      var t =
        "Failed to build full MAIBA client context, using minimal fallback";
      e instanceof Error ? c.catching(e).warn(t) : c.warn(t);
    }
    function g(t, o, a) {
      return new (e || (e = n("Promise")))(function (e, n) {
        var i = !1,
          l =
            a != null && r("gkx")("23173")
              ? r("setTimeout")(function () {
                  if (!i) {
                    i = !0;
                    try {
                      var l = _(t, o);
                      if (l.inlined_context == null) {
                        (a("timeout_unsent"),
                          n(
                            r("err")(
                              "MAIBA client context was not available after the timeout",
                            ),
                          ));
                        return;
                      }
                      (c.warn(
                        "MAIBA client context builder did not load in time, using minimal fallback",
                      ),
                        a("timeout"),
                        e(m(l)));
                    } catch (e) {
                      (f(e),
                        a("timeout_unsent"),
                        n(
                          e instanceof Error
                            ? e
                            : r("err")("MAIBA client context fallback failed"),
                        ));
                    }
                  }
                }, d)
              : null;
        u.onReadyImmediately(function (n) {
          if (((p = n), !i)) {
            ((i = !0), l != null && r("clearTimeout")(l));
            var s = null;
            try {
              s = n(t, o);
            } catch (e) {
              (f(e), a == null || a("error"), (s = _(t, o)));
            }
            e(m(s));
          }
        });
      });
    }
    var h = {
        getClientContext: function (o, a, i) {
          return r("gkx")("25503")
            ? g(o, a, i)
            : new (e || (e = n("Promise")))(function (e) {
                u.onReadyImmediately(function (t) {
                  ((p = t), e(m(t(o, a))));
                });
              });
        },
        getClientContextSync: function (t, n) {
          var e = p == null ? void 0 : p(t, n);
          return e == null ? null : m(e);
        },
        getMinimalClientContextSync: _,
        getPartialClientContextSync: function (t, n) {
          var e = null;
          try {
            e = p == null ? void 0 : p(t, n);
          } catch (e) {
            f(e);
          }
          return m(e != null ? e : _(t, n));
        },
        prepareCampaignPlanClientContext: function (t) {
          return r("applyMAIBALegacyDesktopGACatalogChoiceCapability")(
            o(
              "MAIBALegacyDesktopCampaignPlanCapability",
            ).prepareLegacyDesktopCampaignPlanClientContext(t),
          );
        },
      },
      y = h;
    l.default = y;
  },
  98,
);
