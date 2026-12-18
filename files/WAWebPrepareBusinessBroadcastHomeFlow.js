__d(
  "WAWebPrepareBusinessBroadcastHomeFlow",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBizBroadcastDeviceCapabilityCommon",
    "WAWebBizBroadcastProEligibilityEvent",
    "WAWebBizBroadcastProExposure",
    "WAWebBizBroadcastProOnboardingHistoryQuery",
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebBizBroadcastProOnboardingStatusType",
    "WAWebBusinessBroadcastHomeFlowLoadable",
    "WAWebBusinessBroadcastsGatingUtils",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebLoadingDrawer.react",
    "WAWebRefreshBusinessEligibility",
    "getErrorSafe",
    "react",
    "useWAWebBizBroadcastProEligibilityState",
    "useWAWebListener",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = c || (c = o("react")),
      m = c.useEffect,
      p = r("JSResourceForInteraction")(
        "WAWebBusinessBroadcastHomeFlow.react",
      ).__setRef("WAWebPrepareBusinessBroadcastHomeFlow"),
      _ = r("JSResourceForInteraction")(
        "WAWebPrepareBusinessBroadcastProHomeFlow",
      ).__setRef("WAWebPrepareBusinessBroadcastHomeFlow"),
      f = r("WAWebLazyLoadedRetriable")(
        async function () {
          var e = await _.load();
          return e.WAWebPrepareBusinessBroadcastProHomeFlow;
        },
        "BusinessBroadcastProHomeFlow",
        {
          onFinalFailure: function (n) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "Failed to load BB Pro Home",
                  ])),
              )
              .catching(r("getErrorSafe")(n))
              .sendLogs("bb-pro-home-load-failed");
          },
        },
      ),
      g = r("WAWebLoadable")({
        loader: f,
        loading: function (t) {
          return d.jsx(r("WAWebLoadingDrawer.react"), {
            error: !!t.error,
            retry: t.retry,
          });
        },
      });
    function h() {
      o(
        "WAWebBizBroadcastDeviceCapabilityCommon",
      ).isBizBroadcastProEntrypointEnabledForStatus(
        o(
          "WAWebBizBroadcastProOnboardingStatus",
        ).getBizBroadcastProNuxOnboardingStatus(),
        !0,
      );
    }
    async function y() {
      if (
        (o("WAWebBizBroadcastProExposure").logBizBroadcastProEntryExposure({
          refreshEligibility: o("WAWebRefreshBusinessEligibility")
            .refreshBusinessEligibilityIfNeeded,
        }),
        !o("WAWebBusinessBroadcastsGatingUtils").isBizBroadcastProEnabled())
      )
        return (await p.load(), b);
      var e = o(
        "WAWebBizBroadcastProOnboardingStatus",
      ).isBizBroadcastProNuxOnboardingStatusResolved();
      if (e)
        o("useWAWebBizBroadcastProEligibilityState")
          .forceRefreshWAWebBizBroadcastProEligibility()
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "Failed to refresh resolved BB Home product tier",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("bb-home-tier-refresh-failed");
          });
      else
        try {
          await o(
            "WAWebRefreshBusinessEligibility",
          ).refreshBusinessEligibilityIfNeeded({
            force: !1,
            rethrowOnFailure: !0,
          });
        } catch (e) {
          throw (
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "Failed to resolve BB Home product tier",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("bb-home-tier-resolution-failed"),
            e
          );
        }
      return o("WAWebBusinessBroadcastsGatingUtils").isBizBroadcastProUser()
        ? (await _.load(), b)
        : (await Promise.all([p.load(), C()]), b);
    }
    async function C() {
      var e = o(
        "WAWebBizBroadcastProOnboardingStatus",
      ).getBizBroadcastProNuxOnboardingStatus();
      e !==
        o("WAWebBizBroadcastProOnboardingStatusType").BBProOnboardingStatus
          .ELIGIBLE_TO_ONBOARD ||
        !o(
          "WAWebBizBroadcastDeviceCapabilityCommon",
        ).isBizBroadcastProEntrypointEnabledForStatus(e) ||
        o(
          "WAWebBizBroadcastProOnboardingStatus",
        ).getBizBroadcastProHasOnboardingHistory() != null ||
        (await r("WAWebBizBroadcastProOnboardingHistoryQuery")());
    }
    function b(e) {
      var t = e.entryPoint,
        n = e.initialTab,
        a = e.onClose,
        i = e.openBroadcastSettings,
        l = e.openComposer,
        s = e.openContactImport,
        u = e.openCustomerBasePanel,
        c = e.openDataSharingPanel,
        p = o(
          "useWAWebBizBroadcastProEligibilityState",
        ).useWAWebBizBroadcastProEligibilityState(),
        _ = p.onboardingStatus;
      (m(h, []),
        o("useWAWebListener").useListener(
          o("WAWebBizBroadcastProEligibilityEvent")
            .bizBroadcastProEligibilityEmitter,
          "change",
          h,
        ));
      var f = {
        entryPoint: t,
        initialTab: n,
        onClose: a,
        openBroadcastSettings: i,
        openCustomerBasePanel: u,
        openDataSharingPanel: c,
        openContactImport: s,
        openComposer: l,
      };
      return o(
        "WAWebBusinessBroadcastsGatingUtils",
      ).isBizBroadcastProEnabled() && _ == null
        ? d.jsx(r("WAWebLoadingDrawer.react"), { error: !1 })
        : o("WAWebBusinessBroadcastsGatingUtils").isBizBroadcastProEnabled() &&
            o("WAWebBusinessBroadcastsGatingUtils").isBizBroadcastProUser()
          ? d.jsx(g, babelHelpers.extends({}, f))
          : d.jsx(
              o("WAWebBusinessBroadcastHomeFlowLoadable")
                .WAWebBusinessBroadcastCoreHomeFlowLoadable,
              babelHelpers.extends({}, f),
            );
    }
    ((b.displayName = b.name + " [from " + i.id + "]"),
      (l.loadBusinessBroadcastHomeFlow = y));
  },
  98,
);
