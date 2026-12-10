__d(
  "WAWebHatchJoinCtaOpen",
  [
    "WAWebHatchSignupLoggingLazy",
    "WAWebHatchUrl",
    "WAWebMuseCtaLinkOverride",
    "WAWebPonyfillsCryptoRandomUUID",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 64,
      s = /^[A-Za-z0-9_.-]+$/;
    function u(e) {
      if (
        !o("WAWebMuseCtaLinkOverride").isHatchJoinCtaUrl(e) ||
        o("WAWebMuseCtaLinkOverride").isTryMuseKillSwitchOn()
      )
        return null;
      var t = o("WAWebHatchUrl").getHatchJoinUrl();
      if (t == null) return null;
      var n = r("WAWebPonyfillsCryptoRandomUUID")(),
        a = c(e);
      return {
        url: o("WAWebHatchUrl").withHatchSignupFlow(t, n),
        logSignupStarted: function () {
          return o("WAWebHatchSignupLoggingLazy").logHatchSignupStarted(
            d(a),
            n,
            a,
          );
        },
      };
    }
    function c(t) {
      var n;
      try {
        n = new URL(t).searchParams.get("campaign");
      } catch (e) {
        return null;
      }
      return n != null && n.length <= e && s.test(n) ? n : null;
    }
    function d(e) {
      return (function (e) {
        {
          var t = e;
          if ((t == null ? void 0 : t.startsWith("chatpsa")) === !0)
            return "chat_psa";
        }
        {
          var n = e;
          if ((n == null ? void 0 : n.startsWith("statuspsa")) === !0)
            return "status_psa";
        }
        return "deep_link";
      })(e);
    }
    l.getHatchJoinCtaOpen = u;
  },
  98,
);
