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
    var f = 1e4;
    function g(e, t) {
      r("promiseDone")(
        _(e.landingPageUrl).then(function (n) {
          n != null &&
            n - Date.now() >= f &&
            t(babelHelpers.extends({}, e, { expiresAtMs: n }));
        }),
      );
    }
    var h = new Set();
    function y(e, t, n) {
      if (!h.has(e)) {
        (h.add(e), n.logClick());
        var o = e.expiresAtMs,
          a = function () {
            h.delete(e);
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
      (l.MAIBA_FAB_OFFER_MIN_TIME_LEFT_MS = f),
      (l.admitMAIBAFabOffer = g),
      (l.clickMAIBAFabOffer = y));
  },
  98,
);
