__d(
  "openWAWebBizBroadcastVerifyOnPhoneModal",
  [
    "WALogger",
    "WAWebBizBroadcastProWebOnboardingGating",
    "WAWebBizBroadcastProWebOnboardingModalLoadable",
    "WAWebBizBroadcastVerifyOnPhoneModalLoadable",
    "WAWebBusinessBroadcastUserJourneyLogger",
    "WAWebModalManager",
    "WAWebWamEnumBbTierType",
    "WDSDialogBridge",
    "getErrorSafe",
    "react",
    "useWAWebBizBroadcastProEligibilityState",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react"));
    function c(e, t, n) {
      if (
        (o(
          "WAWebBusinessBroadcastUserJourneyLogger",
        ).BusinessBroadcastUserJourneyLogger.advancedToolsToggleClicked(
          t,
          e,
          n,
          o("WAWebWamEnumBbTierType").BB_TIER_TYPE.PRO,
        ),
        e === "TURN_ON" &&
          o(
            "WAWebBizBroadcastProWebOnboardingGating",
          ).isBizBroadcastProWebOnboardingEnabled())
      ) {
        var r = !1,
          a = o("WDSDialogBridge").openWDSDialogWithLifetime(
            u.jsx(
              o("WAWebBizBroadcastProWebOnboardingModalLoadable")
                .WAWebBizBroadcastProWebOnboardingModalLoadable,
              {
                entryPoint: t,
                onClose: function () {
                  return a.close();
                },
                onPhoneFallback: function () {
                  ((r = !0), a.close(), d(e, t));
                },
              },
            ),
            function () {
              r || m();
            },
          );
        return;
      }
      d(e, t);
    }
    function d(e, t) {
      var n = !1,
        r = function () {
          n ||
            ((n = !0),
            o("WAWebModalManager").ModalManager.off("close_modal", r),
            o("WAWebModalManager").closeModalManager(),
            m());
        };
      (o("WAWebModalManager").ModalManager.open(
        u.jsx(
          o("WAWebBizBroadcastVerifyOnPhoneModalLoadable")
            .WAWebBizBroadcastVerifyOnPhoneModalLoadable,
          { entryPoint: t, onClose: r, settingsAction: e },
        ),
      ),
        o("WAWebModalManager").ModalManager.on("close_modal", r));
    }
    function m() {
      o("useWAWebBizBroadcastProEligibilityState")
        .forceRefreshWAWebBizBroadcastProEligibility({ bypassThrottle: !0 })
        .catch(function (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to refresh BB Pro eligibility after closing phone handoff",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bb-pro-settings-eligibility-refresh-error");
        });
    }
    l.default = c;
  },
  98,
);
