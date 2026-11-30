__d(
  "adsUEditorAnySelectedAdgroupsAreReminderAdgroupsSelector",
  [
    "adsCreateSelector",
    "adsUEditorCampaignDerivedPromotedObjectTypeSelector",
    "useAdsUEditorAnySelectedAdgroupsAreReminderAdgroups",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("adsUEditorCampaignDerivedPromotedObjectTypeSelector")],
        function (t) {
          return o(
            "useAdsUEditorAnySelectedAdgroupsAreReminderAdgroups",
          ).arePromotedObjectsReminders(t);
        },
        {
          name:
            i.id + ".adsUEditorAnySelectedAdgroupsAreReminderAdgroupsSelector",
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
