__d(
  "WAWebResolveAccountTypeAndAdPage",
  [
    "FBLogger",
    "WAWebBizNativeAdsGatingUtils",
    "WAWebBizUseLinkedPageForAdsUserPrefs",
    "WAWebCreateWhatsAppAdsIdentity",
    "WAWebFetchAdAccountToken",
    "WAWebGetAccountNonce",
    "WAWebGetFBAccountPages",
    "WAWebLinkedAccountsJob",
    "WAWebRelayClient",
    "WAWebResolveAccountTypeAndAdPageMutation.graphql",
    "WAWebResolveAccountTypeAndAdPageQuery.graphql",
    "WAWebUserPrefsCTWA",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new Set();
    async function c(e) {
      if (e === "FB") {
        var t = o("WAWebUserPrefsCTWA").getFBIdentity();
        if (t != null && t.token != null) return t;
      } else if (e === "WAA") {
        var n = await o("WAWebFetchAdAccountToken").fetchToken();
        if (n.type === "success" && n.token != null) return n.token;
      }
      return null;
    }
    async function d(t, r) {
      var a,
        i,
        l =
          e !== void 0
            ? e
            : (e = n("WAWebResolveAccountTypeAndAdPageQuery.graphql")),
        s = await o("WAWebRelayClient").fetchQuery(
          l,
          { pageId: r },
          { accessToken: t.token, environmentType: "facebook" },
        ),
        u =
          s == null || (a = s.page) == null ? void 0 : a.can_viewer_do_actions;
      return (i = u == null ? void 0 : u.includes("CREATE_ADS")) != null
        ? i
        : !1;
    }
    async function m(e) {
      var t =
        s !== void 0
          ? s
          : (s = n("WAWebResolveAccountTypeAndAdPageMutation.graphql"));
      await o("WAWebRelayClient").commitMutation(
        t,
        {},
        { accessToken: e.token, environmentType: "facebook" },
      );
    }
    async function p(e, t) {
      var n =
          t != null
            ? t
            : await o("WAWebLinkedAccountsJob").queryLinkedPagesInfo(),
        a = _(e.type, n, await f(e, n));
      if (a != null)
        return (
          e.type === "WAA" &&
            o(
              "WAWebBizNativeAdsGatingUtils",
            ).nativeAdsWAAAdsIdentityUpsertEnabled() &&
            g(e, a.pageId),
          a
        );
      var i = await o("WAWebFetchAdAccountToken").fetchToken(),
        l = r("nullthrows")(i.token),
        s = await r("WAWebGetAccountNonce")(l),
        u = await r("WAWebCreateWhatsAppAdsIdentity")(e, s);
      return { pageId: u, pageType: "wa_ads_identity_page" };
    }
    function _(e, t, n) {
      var r = n.canCreateAdsOnWAPage,
        o = n.fbAccountPages,
        a = n.prefersWAAdsIdentityPage,
        i = t.fbPageId,
        l = t.waPageId;
      return e === "WAA"
        ? l != null
          ? { pageId: l, pageType: "wa_ads_identity_page" }
          : null
        : i != null && !a
          ? (o == null
              ? void 0
              : o.some(function (e) {
                  return e.id === i;
                })) === !0
            ? { pageId: i, pageType: "linked_fb_page" }
            : null
          : l != null && r === !0
            ? { pageId: l, pageType: "wa_ads_identity_page" }
            : null;
    }
    async function f(e, t) {
      if (e.type === "WAA")
        return {
          canCreateAdsOnWAPage: null,
          fbAccountPages: null,
          prefersWAAdsIdentityPage: !1,
        };
      var n =
        t.fbPageId != null &&
        o(
          "WAWebBizUseLinkedPageForAdsUserPrefs",
        ).prefersWhatsAppAdsIdentityPageForAds(t.waAdsIdentityPageHasCreatedAd);
      return t.fbPageId != null && !n
        ? {
            canCreateAdsOnWAPage: null,
            fbAccountPages: await r("WAWebGetFBAccountPages")(e),
            prefersWAAdsIdentityPage: n,
          }
        : t.waPageId != null
          ? {
              canCreateAdsOnWAPage: await d(e, t.waPageId),
              fbAccountPages: null,
              prefersWAAdsIdentityPage: n,
            }
          : {
              canCreateAdsOnWAPage: null,
              fbAccountPages: null,
              prefersWAAdsIdentityPage: n,
            };
    }
    async function g(e, t) {
      if (!u.has(t)) {
        u.add(t);
        try {
          var n = await r("WAWebGetAccountNonce")(e);
          await r("WAWebCreateWhatsAppAdsIdentity")(e, n);
        } catch (e) {
          (u.delete(t),
            r("FBLogger")("wa_ctwa_web")
              .catching(r("getErrorSafe")(e))
              .warn("Failed to ensure WAA admin on WA ads identity page"));
        }
      }
    }
    ((l.resolveIdentityForAccountType = c),
      (l.clearSavedOIDCLoginPreference = m),
      (l.resolveAdsPage = p),
      (l.selectAdsPage = _),
      (l.fetchAdsPageSelectionInputs = f));
  },
  98,
);
