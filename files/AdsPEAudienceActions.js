__d(
  "AdsPEAudienceActions",
  ["AdsConvergenceReminderDialogUtils", "AdsPERouterHelper"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e = function () {
        r("AdsPERouterHelper")
          .getRouteBuilder()
          .tool("AUDIENCES")
          .navSource("create_from_manage_ads")
          .navigate();
      };
      o("AdsConvergenceReminderDialogUtils").executeCallbackOnEditorClosed(e);
    }
    l.createAudience = e;
  },
  98,
);
