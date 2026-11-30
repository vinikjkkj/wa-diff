__d(
  "setMessageMarketingPlacementAndDownstreamSettingsMutator",
  [
    "AdsAdgroupStoreUtils",
    "AdsDataAtom",
    "AdsUEditorAdgroupMessageMarketingSetDefaultSettingsAction",
    "promiseDone",
    "setMessageMarketingPlacementMutator",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n, a) {
      var l,
        s,
        u =
          ((l = t.targeting.subscriber_universe) == null ||
          (l = l.whatsapp_subscriber_pool) == null
            ? void 0
            : l.id) != null,
        c =
          (s = t.promoted_object) == null
            ? void 0
            : s.whats_app_business_phone_number_id;
      return !u && c == null
        ? t
        : ((e || (e = r("AdsDataAtom"))).addPostDispatchCallback(function () {
            r("promiseDone")(
              o("AdsAdgroupStoreUtils").loadAdgroupIDsInCampaigns([t.id]),
              function (e) {
                r(
                  "AdsUEditorAdgroupMessageMarketingSetDefaultSettingsAction",
                ).dispatch(
                  { adgroupIDs: e, hostID: n },
                  {
                    line: "41",
                    module:
                      "setMessageMarketingPlacementAndDownstreamSettingsMutator.js",
                    moduleID: i.id,
                  },
                );
              },
            );
          }),
          r("setMessageMarketingPlacementMutator")(t, a));
    }
    l.default = s;
  },
  98,
);
