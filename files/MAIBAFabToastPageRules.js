__d(
  "MAIBAFabToastPageRules",
  [
    "ExecutionEnvironment",
    "FBLogger",
    "JSResource",
    "MAIBADeeplinkTokenVerifier",
    "MAIBASignedChatActionParser",
    "getErrorSafe",
    "goURIOnWindow",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("JSResource")("openMAIBAFABOfferLandingPage").__setRef(
        "MAIBAFabToastPageRules",
      ),
      u = "ASAProactiveOnlineOffer";
    function c(e) {
      return /^\/(latest|adsmanager)\/billing_hub(\/|$)/.test(e);
    }
    var d = new Map([[u, c]]);
    function m(e, t) {
      var n = e == null ? null : d.get(e);
      return n == null || n(t);
    }
    function p(t) {
      return (e || (e = r("ExecutionEnvironment"))).canUseDOM
        ? m(t, window.location.pathname)
        : t == null || !d.has(t);
    }
    async function _(e) {
      var t;
      if (e == null) return null;
      var n;
      try {
        n = new URL(e, "https://www.facebook.com").searchParams.get(
          "maiba_actions",
        );
      } catch (e) {
        return null;
      }
      var a = n == null ? null : r("MAIBASignedChatActionParser")(n);
      if (a == null) return null;
      var i =
        (t = await o("MAIBADeeplinkTokenVerifier").verifyDeeplinkToken(a)) ==
        null
          ? void 0
          : t.expiresAt;
      return i == null ? null : i * 1e3;
    }
    var f = "asa_offer_expires_at",
      g = /^maiba_chat(\[[^\]]*\])*>open$/;
    function h(e) {
      if (e == null) return null;
      var t;
      try {
        t = new URL(e, "https://www.facebook.com").searchParams;
      } catch (e) {
        return null;
      }
      var n = t.get("maiba_actions"),
        r = t.get(f);
      return n == null ||
        !g.test(n) ||
        /\[dl_token=/i.test(n) ||
        r == null ||
        !/^[1-9]\d{0,10}$/.test(r)
        ? null
        : Number(r) * 1e3;
    }
    var y = 1e4;
    async function C(e) {
      var t;
      return (t = await _(e)) != null ? t : h(e);
    }
    function b(e, t) {
      r("promiseDone")(
        C(e.landingPageUrl).then(function (n) {
          n != null &&
            n - Date.now() >= y &&
            t(babelHelpers.extends({}, e, { expiresAtMs: n }));
        }),
      );
    }
    var v = new Set();
    function S(e, t, n) {
      if (!v.has(e)) {
        (v.add(e), n.logClick());
        var o = e.expiresAtMs,
          a = function () {
            v.delete(e);
          };
        r("promiseDone")(
          s
            .load()
            .then(
              function (e) {
                return e(t, {
                  expiresAtMs: o,
                  onBeforeOpenInPlace: n.onBeforeOpenChat,
                  onOpenInPlaceFailure: n.onOpenChatFailure,
                }).then(n.onDone);
              },
              function (e) {
                (r("FBLogger")("maiba_actionability")
                  .catching(r("getErrorSafe")(e))
                  .warn("Failed to load what a FAB offer button opens"),
                  o != null && Date.now() < o && r("goURIOnWindow")(window, t));
              },
            )
            .then(a, function (e) {
              (a(),
                r("FBLogger")("maiba_actionability")
                  .catching(r("getErrorSafe")(e))
                  .warn("Failed to open a FAB offer"));
            }),
        );
      }
    }
    ((l.ASA_PROACTIVE_ONLINE_OFFER_TOAST_TYPE = u),
      (l.isMAIBAFabBillingHubPage = c),
      (l.isMAIBAFabToastTypeAllowedOnPage = m),
      (l.isMAIBAFabToastTypeAllowedOnCurrentPage = p),
      (l.getMAIBAFabOfferSignedExpiryMs = _),
      (l.getMAIBAFabOfferUnsignedExpiryMs = h),
      (l.MAIBA_FAB_OFFER_MIN_TIME_LEFT_MS = y),
      (l.admitMAIBAFabOffer = b),
      (l.clickMAIBAFabOffer = S));
  },
  98,
);
