__d(
  "WAWebBizNativeAdsIdentityBundleBuilders",
  ["WAWebBizNativeAdsPreparePreloads", "WAWebCommonAdsTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      if (e == null || t === "") return null;
      if (e.pageId == null) {
        var r = e.adManagementQueryVariables.pageId1 === "";
        return babelHelpers.extends({}, e, {
          adManagementQueryRef: r
            ? null
            : o("WAWebBizNativeAdsPreparePreloads").prepareAdManagementQuery(e),
        });
      }
      return s(e, t, n);
    }
    function s(e, t, n) {
      var r = u(e);
      return babelHelpers.extends({}, e, {
        adCreationEntrypointReference: o(
          "WAWebBizNativeAdsPreparePreloads",
        ).prepareAdCreationEntrypoint(e, t, {
          boostId: n == null ? void 0 : n.boostId,
          draftId: n == null ? void 0 : n.draftId,
        }),
        adManagementQueryRef: o(
          "WAWebBizNativeAdsPreparePreloads",
        ).prepareAdManagementQuery(
          babelHelpers.extends({}, e, { adManagementQueryVariables: r }),
        ),
        adManagementQueryVariables: r,
      });
    }
    function u(e) {
      var t = e.adManagementQueryVariables;
      if (t.pageId1 !== "" || e.pageId == null) return t;
      var n = String(e.pageId);
      return { draftPageId: n, pageId1: n, pageId2: null };
    }
    function c(e, t, n) {
      return babelHelpers.extends({}, e, {
        adAccountId: n,
        adCreationEntrypointReference: o(
          "WAWebBizNativeAdsPreparePreloads",
        ).prepareAdCreationEntrypoint(e, t, { adAccountId: n }),
      });
    }
    function d(e, t) {
      return e == null ? null : e.hasWeakToken ? t : e.relayEnvironment;
    }
    function m(e) {
      return (
        e.type === "WAA" &&
        e.tokenStrength ===
          o("WAWebCommonAdsTypes").WAAIdentityTokenStrengthEnum.WEAK
      );
    }
    ((l.buildBundleForReload = e),
      (l.buildBundleForAdAccount = c),
      (l.getStrongRelayEnvironment = d),
      (l.isWeakWAAToken = m));
  },
  98,
);
