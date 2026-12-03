__d(
  "WAWebDebugWebLab",
  [
    "WAWebLabDataSource",
    "WAWebLabDemoDataSource",
    "WAWebNux",
    "WAWebNuxAction",
    "WAWebUserPrefsNuxPreferences",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return o("WAWebNuxAction").resetNux(o("WAWebNux").NUX.WEB_LAB_WELCOME);
    }
    e.doc =
      "Mark the Lab welcome card as unanswered so it shows again for a member.";
    function s() {
      return (r("WAWebLabDemoDataSource").resetDemoState(), e());
    }
    s.doc =
      "Return this device to a fresh, auto-enrolled Lab member: every feature on and the welcome card unanswered.";
    function u() {
      var e = o("WAWebLabDataSource").getWebLabDataSource().getState(),
        t = e.disabledFeatureIds,
        n = e.isMember;
      return {
        disabledFeatureIds: Array.from(t),
        isMember: n,
        isWelcomeDue: o("WAWebUserPrefsNuxPreferences").shouldShowNUX(
          o("WAWebNux").NUX.WEB_LAB_WELCOME,
        ),
      };
    }
    u.doc =
      "Show Lab membership, switched-off features, and whether the welcome card is still due to show.";
    var c = { webLab: { resetAll: s, resetWelcome: e, status: u } };
    l.default = c;
  },
  98,
);
