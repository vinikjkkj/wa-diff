__d(
  "AdsWhatsAppLoggingUtils",
  [
    "AdsWhatsAppConstants",
    "ApiClient",
    "ClickToMessengerGrowthTypedLogger",
    "ClickToWhatsAppAdsUnifiedEventsTypedLogger",
    "QE2Logger",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, o, a, i) {
      var l = r("ApiClient").getClientID();
      new (r("ClickToWhatsAppAdsUnifiedEventsTypedLogger"))()
        .setAdAccountID(i)
        .setEvent(a)
        .setObjective(null)
        .setPageID(e)
        .setPostID(null)
        .setSourceAppID(l)
        .setWhatsappCountryCode(t)
        .setWhatsappNumber(o)
        .setWhatsappNumberType(null)
        .setWhatsappPhoneNumber(n)
        .log();
    }
    var s = function () {
      o("QE2Logger").logExposureForUser(
        o("AdsWhatsAppConstants").CTWA_INTENT_TARGETING_UNIVERSE,
      );
    };
    function u(e, t) {
      new (r("ClickToMessengerGrowthTypedLogger"))()
        .setEvent("am_existing_post_default_messages_objective")
        .setObjective(t)
        .setAccountID(e == null ? void 0 : e.account_id)
        .addToExtraData("objective_str", t)
        .addToExtraData("pass_qe", "")
        .log();
    }
    ((l.logClickToWhatsAppAdsUnifiedEvent = e),
      (l.logWhatsAppExposuresWhenCTAIsClickedOnLWI = s),
      (l.logCTXDefaultingEvent = u));
  },
  98,
);
