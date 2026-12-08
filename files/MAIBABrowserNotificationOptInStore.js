__d(
  "MAIBABrowserNotificationOptInStore",
  [
    "FBLogger",
    "MAIBABrowserNotification",
    "MAIBABrowserNotificationEligibility",
    "WebStorage",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "maiba_browser_notification_opt_in_answered",
      u = null,
      c = !1,
      d = !1,
      m = new Set();
    function p() {
      for (var e of m) e();
    }
    function _() {
      var t;
      return (
        ((t = (e || (e = r("WebStorage"))).getLocalStorageForRead()) == null
          ? void 0
          : t.getItem(s)) != null
      );
    }
    function f() {
      var t = (e || (e = r("WebStorage"))).getLocalStorage();
      t != null && (e || (e = r("WebStorage"))).setItemGuarded(t, s, "1");
    }
    function g(e) {
      if (
        !(u != null || d) &&
        o(
          "MAIBABrowserNotificationEligibility",
        ).isMAIBABrowserNotificationEligible() &&
        o("MAIBABrowserNotification").getBrowserNotificationPermission() ===
          o("MAIBABrowserNotification").PERMISSION_DEFAULT &&
        !_()
      ) {
        var t = r("qex")._("2135") === !0;
        t && ((u = e), (c = !1), p());
      }
    }
    function h(e) {
      try {
        g(e);
      } catch (e) {
        r("FBLogger")("axp_maiba_foundations_ux").warn(
          "MAIBA browser notification opt-in failed: %s",
          String(e),
        );
      }
    }
    function y() {
      u != null && (f(), (u = null), p());
    }
    function C() {
      u != null && ((d = !0), (u = null), p());
    }
    function b() {
      return u == null || c ? !1 : ((c = !0), !0);
    }
    function v() {
      return u;
    }
    function S(e) {
      return (
        m.add(e),
        function () {
          m.delete(e);
        }
      );
    }
    ((l.noteMAIBAMessageSentForBrowserNotificationOptIn = h),
      (l.dismissMAIBABrowserNotificationOptIn = y),
      (l.closeMAIBABrowserNotificationOptInForPageLoad = C),
      (l.markMAIBABrowserNotificationOptInImpressionLogged = b),
      (l.getMAIBABrowserNotificationOptInConversationId = v),
      (l.subscribeMAIBABrowserNotificationOptIn = S));
  },
  98,
);
