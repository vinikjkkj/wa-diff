__d(
  "AdsEditingLiveCampaignGroupContext",
  [
    "AdsAPICampaignGroupRecord",
    "AdsEditingCampaignGroupContext",
    "AdsPECampaignGroupLiveSelectors",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsUEditorSlowSelectorsLogging",
    "isFalsey",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, t) || this),
            (n.campaignGroupSelector = s),
            (n.selectedCampaignGroupsSelector = r("adsCreateSelector")(
              [t, o("AdsPECampaignGroupLiveSelectors").getRecordSelector],
              function (t, n) {
                return t
                  .map(function (e) {
                    return n(e).getValue();
                  })
                  .filter(Boolean);
              },
              { name: i.id + ".selectedCampaignGroupsSelector" },
            )),
            (n.selectedCampaignGroupPlainObjectsSelector = r(
              "adsCreateSelector",
            )(
              [t, o("AdsPECampaignGroupLiveSelectors").getSelector],
              function (t, n) {
                return t
                  .map(function (e) {
                    return o("adsUEditorSlowSelectorsLogging")
                      .checkAndLogCampaignGroupError(n(e))
                      .getValue();
                  })
                  .filter(Boolean);
              },
              { name: i.id + ".selectedCampaignGroupPlainObjectsSelector" },
            )),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(r("AdsEditingCampaignGroupContext")),
      s = r("adsCreateSelector")(
        [
          r("adsCreateStoreSelector")(
            [],
            function (t) {
              return t;
            },
            { name: i.id },
          ),
          o("AdsPECampaignGroupLiveSelectors").getRecordSelector,
        ],
        function (t, n) {
          return r("isFalsey")(t) || n(t).getValue() == null
            ? new (r("AdsAPICampaignGroupRecord"))()
            : n(t).getValue();
        },
        { name: i.id + ".campaignGroupSelector" },
      );
    l.default = e;
  },
  98,
);
