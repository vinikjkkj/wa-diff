__d(
  "AdsFacebookAndInstagramLiveCreateCampaignDefaultsScheduler",
  ["JSResource", "promiseDone"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("JSResource")(
      "AdsFacebookAndInstagramLiveCreateCampaignDefaultsUEditorController",
    ).__setRef("AdsFacebookAndInstagramLiveCreateCampaignDefaultsScheduler");
    function s(t, n) {
      r("promiseDone")(e.load(), function (e) {
        e.scheduleCreatedCampaignDefaultsReconciliation(t, n);
      });
    }
    function u(t) {
      r("promiseDone")(e.load(), function (e) {
        e.scheduleCreatedAdDefaultsReconciliation(t);
      });
    }
    ((l.scheduleCreatedCampaignDefaultsReconciliation = s),
      (l.scheduleCreatedAdDefaultsReconciliation = u));
  },
  98,
);
