__d(
  "WAWebBizNativeAdsIdentityRequestHelpers",
  [
    "FBLogger",
    "WAWebBizAdCreationResolveStoredIdentity",
    "WAWebBizNativeAdsIdentityLogger",
    "WAWebBizNativeAdsStoredFBIdentityStore",
    "WAWebFetchAdAccountToken",
    "WAWebOIDCFlow.react",
    "WAWebResolveAccountTypeAndAdPage",
    "WAWebUserPrefsGeneral",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      if (t == null && e === "FB") {
        o("WAWebOIDCFlow.react").launchOIDCFlow();
        return;
      }
      (n(t),
        t != null && o("WAWebUserPrefsGeneral").setLastUsedAdAccountType(e));
    }
    function s(e) {
      var t = e.isWAAEligible,
        n = e.logoutEvent,
        a = e.publishBundle,
        i = e.resolveAndSetIdentity,
        l = e.setIsSwitching,
        s = o(
          "WAWebBizAdCreationResolveStoredIdentity",
        ).resolveStoredIdentityForAccountType("FB");
      s != null &&
        (o("WAWebBizNativeAdsIdentityLogger").logManageAdsIdentityEvent(n),
        l(!0),
        o("WAWebResolveAccountTypeAndAdPage")
          .clearSavedOIDCLoginPreference(s)
          .catch(function (e) {
            var t = r("getErrorSafe")(e);
            o("WAWebFetchAdAccountToken").hasGraphQLAuthError(t)
              ? r("FBLogger")("wa_ctwa_web").warn(
                  "Failed to clear OIDC login preference (auth error)",
                )
              : r("FBLogger")("wa_ctwa_web")
                  .catching(t)
                  .warn("Failed to clear OIDC login preference");
          })
          .finally(function () {
            (o(
              "WAWebBizNativeAdsStoredFBIdentityStore",
            ).clearStoredFBIdentity(),
              t ? i("WAA") : (a(null), l(!1)));
          }));
    }
    ((l.completeIdentitySwitch = e), (l.logoutFacebookIdentity = s));
  },
  98,
);
