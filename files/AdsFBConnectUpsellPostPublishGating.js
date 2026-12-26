__d(
  "AdsFBConnectUpsellPostPublishGating",
  [
    "AdsAccountStore",
    "AdsInstagramAccountLinkedPageProvider",
    "AdsLoggedInInstagramAccountProvider",
    "TypeCoercionUtils",
    "URI",
    "adsIsIGLoginUtils",
    "cr:27538",
    "gkx",
    "ifRequired",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("requireDeferred")(
        "AdsFBConnectUpsellPostPublishDiagnostics",
      ).__setRef("AdsFBConnectUpsellPostPublishGating");
    function u() {
      var e = r("AdsInstagramAccountLinkedPageProvider")().get(),
        t = r("AdsLoggedInInstagramAccountProvider")().get();
      if (e.isLoading()) return { status: "linked_page_loading" };
      if (t.isLoading()) return { status: "instagram_loading" };
      var n = e.getValue(),
        o = t.getValue();
      return (n == null ? void 0 : n.is_instagram_account_backed_page) !== !0
        ? { status: "page_not_instagram_backed" }
        : (o == null ? void 0 : o.is_professional) !== !0
          ? { status: "instagram_not_professional" }
          : o.id == null ||
              o.id_v2 == null ||
              o.id === "0" ||
              o.id_v2 === "0" ||
              o.id.trim() === "" ||
              o.id_v2.trim() === ""
            ? { status: "instagram_ids_missing" }
            : {
                context: { instagramActorID: o.id, instagramUserV2ID: o.id_v2 },
                status: "loaded",
              };
    }
    function c() {
      var e = u();
      return e.status === "loaded" ? e.context : null;
    }
    function d(e) {
      return (
        (e.startsWith("business.") || e.startsWith("adsmanager.")) &&
        e.endsWith(".facebook.com")
      );
    }
    function m(e) {
      return e.endsWith(".facebook.com")
        ? e.startsWith("business.")
          ? "business"
          : e.startsWith("adsmanager.")
            ? "adsmanager"
            : e.startsWith("www.")
              ? "www"
              : "other"
        : "other";
    }
    function p() {
      try {
        return o("TypeCoercionUtils").coerceMaybeNumberToString(
          r("AdsAccountStore").getSelectedAccountID(),
        );
      } catch (e) {
        return null;
      }
    }
    function _(t) {
      var a = r("AdsAccountStore").getSelectedAccount();
      if (!o("adsIsIGLoginUtils").getIsIGLogin(a.getValue()))
        return { reason: a.isLoading() ? "account_loading" : "not_ig_login" };
      if (r("gkx")("16898") !== !0) return { reason: "rollout_gk_off" };
      var i = t != null ? t : (e || (e = r("URI"))).getRequestURI().getDomain();
      if (!d(i))
        return { details: { origin: m(i) }, reason: "unsupported_origin" };
      var l = u();
      if (l.status !== "loaded") return { reason: l.status };
      var s = l.context,
        p = o("TypeCoercionUtils").coerceMaybeNumberToString(
          r("AdsAccountStore").getSelectedAccountID(),
        );
      if (p == null || !/^[1-9]\d*$/.test(p))
        return { reason: "invalid_account_id" };
      var _ = n("cr:27538");
      return _ == null
        ? { reason: "preload_module_unavailable" }
        : (_.armFBConnectPostPublishPreload(p, function () {
            var e = r("AdsAccountStore").getSelectedAccount();
            if (
              o("TypeCoercionUtils").coerceMaybeNumberToString(
                r("AdsAccountStore").getSelectedAccountID(),
              ) !== p ||
              e.isLoading() ||
              !o("adsIsIGLoginUtils").getIsIGLogin(e.getValue())
            )
              return null;
            var t = c();
            return t != null &&
              t.instagramActorID === s.instagramActorID &&
              t.instagramUserV2ID === s.instagramUserV2ID
              ? t
              : null;
          }),
          { reason: "admitted" });
    }
    function f(e) {
      var t;
      try {
        t = _(e);
      } catch (e) {
        t = { reason: "error" };
        try {
          r("ifRequired")("FBLogger", function (e) {
            e("ads_fb_connect_upsell_post_publish").warn(
              "Facebook prompt admission failed; continuing with existing post-publish cards.",
            );
          });
        } catch (e) {}
      }
      var n = p();
      try {
        s.onReadyImmediately(function (e) {
          var r = e.logFBConnectPostPublishDiagnostic;
          return r("admission", t.reason, {
            adAccountID: n,
            details: t.details,
            shouldLogEvent: t.reason !== "not_ig_login",
          });
        });
      } catch (e) {}
      return t.reason === "admitted";
    }
    ((l.getFBConnectPostPublishContextStatus = u),
      (l.getLoadedFBConnectPostPublishContext = c),
      (l.isFBConnectPostPublishOriginSupported = d),
      (l.getIsFBConnectUpsellPostPublishEnabled = f));
  },
  98,
);
