__d(
  "logMetaProEngagementSubmit",
  ["requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")(
      "SbgEngagementEntryPointSubmitFalcoEvent",
    ).__setRef("logMetaProEngagementSubmit");
    function s(t, n, r) {
      e.onReady(function (e) {
        return e.log(function () {
          return {
            event_data: {
              entry_point: t.entryPoint,
              event_target: n,
              lead_source: t.leadSource,
              sub_lead_source: t.subLeadSource,
              surface: t.surface,
            },
            extra_data: r,
          };
        });
      });
    }
    l.default = s;
  },
  98,
);
