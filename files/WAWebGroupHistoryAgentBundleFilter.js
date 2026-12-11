__d(
  "WAWebGroupHistoryAgentBundleFilter",
  ["WAWebBotStaticProfiles", "WAWebBotUtils", "WAWebGroupHistoryGating"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        e.some(o("WAWebBotUtils").isWidGroupAgentFbidWid) &&
        o("WAWebGroupHistoryGating").isMuseGroupHistoryShareEnabled()
      );
    }
    function s(e) {
      return e.some(function (e) {
        return (
          o("WAWebBotUtils").isWidGroupAgentFbidWid(e) &&
          !o("WAWebBotStaticProfiles").isStaticProfile(e)
        );
      });
    }
    ((l.isAgentHistoryBundle = e), (l.isMuseAgentHistoryNotice = s));
  },
  98,
);
