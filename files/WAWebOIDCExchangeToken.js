__d(
  "WAWebOIDCExchangeToken",
  [
    "fbt",
    "FBLogger",
    "WAWebBizNativeAdsStoredFBIdentityStore",
    "WAWebCommonAdsTypes",
    "WAWebGetAccessTokenFromOIDCCode",
    "WAWebResolveAccountTypeAndAdPage",
    "WAWebToast.react",
    "WAWebToastManager",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    async function c(e, t, n, a) {
      try {
        var i = await r("WAWebGetAccessTokenFromOIDCCode")(e, t);
        if (
          (a == null || a.shouldCommit == null ? void 0 : a.shouldCommit()) ===
          !1
        )
          return;
        var l = o("WAWebCommonAdsTypes").asAdAccountToken({
          bp_id: i.bp_id,
          token: i.token,
          type: "FB",
        });
        (o("WAWebBizNativeAdsStoredFBIdentityStore").storeFBIdentity(l),
          o("WAWebResolveAccountTypeAndAdPage").clearSavedOIDCLoginPreference(
            l,
          ),
          n != null && n(l));
      } catch (e) {
        (r("FBLogger")("wa_ctwa_web")
          .catching(r("getErrorSafe")(e))
          .mustfix("OIDC flow failed to get access token"),
          o("WAWebToastManager").ToastManager.open(
            u.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
            o("WAWebToastManager").ToastPosition.LEFT,
          ));
      }
    }
    l.exchangeOIDCToken = c;
  },
  226,
);
