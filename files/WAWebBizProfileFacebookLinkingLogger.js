__d(
  "WAWebBizProfileFacebookLinkingLogger",
  [
    "WAWebConnectedAccountsWamEvent",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebWamEnumCaEntryPoint",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 1,
      s = null,
      u = e;
    function c(t) {
      ((s = r("WAWebPonyfillsCryptoRandomUUID")()), (u = e), d(t));
    }
    function d(e) {
      new (o("WAWebConnectedAccountsWamEvent").ConnectedAccountsWamEvent)({
        caAction: e.action,
        caEntryPoint: o("WAWebWamEnumCaEntryPoint").CA_ENTRY_POINT
          .BUSINESS_PROFILE,
        caError: e.error != null ? f(e.error) : void 0,
        caExtra: e.extra != null ? _(e.extra) : void 0,
        caFlowId: p(),
        caScreen: e.screen,
        sequenceId: u++,
      }).commit();
    }
    function m(e) {
      return e <= 1 ? "1" : e <= 5 ? "2_5" : e <= 10 ? "6_10" : "11_plus";
    }
    function p() {
      return (s == null && (s = r("WAWebPonyfillsCryptoRandomUUID")()), s);
    }
    function _(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "page_count" &&
          "bucket" in e
        ) {
          var t = e.bucket;
          return "page_count:" + t;
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "row" &&
          "state" in e
        ) {
          var n = e.state;
          return "row:" + n;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function f(e) {
      var t = e.errorCode,
        n = e.reason;
      return t != null && t !== 0 ? n + ":" + t : n;
    }
    ((l.logFacebookLinkingFlowStart = c),
      (l.logFacebookLinkingEvent = d),
      (l.getFacebookPageCountBucket = m));
  },
  98,
);
