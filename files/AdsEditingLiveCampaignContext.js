__d(
  "AdsEditingLiveCampaignContext",
  [
    "AdsAPICampaignRecord",
    "AdsEditingLiveCampaignGroupContext",
    "AdsPECampaignLiveSelectors",
    "LoadObject",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsEnforcePureGetStores",
    "distinctArray",
    "immutable",
    "isFalsey",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function (t) {
        function n(n) {
          var a,
            l = r("adsCreateSelector")(
              [n, o("AdsPECampaignLiveSelectors").getRecordSelector],
              function (t, n) {
                return t.map(function (e) {
                  var t = n(e).getValue();
                  return t == null ? new (r("AdsAPICampaignRecord"))() : t;
                });
              },
              { name: i.id + ".selectedCampaignsSelector" },
            ),
            s = r("adsCreateSelector")(
              [n, o("AdsPECampaignLiveSelectors").getSelector],
              function (t, n) {
                return t.map(function (e) {
                  var t = n(e).getValue();
                  return t == null ? {} : t;
                });
              },
              { name: i.id + ".selectedCampaignPlainObjectsSelector" },
            ),
            d = r("adsCreateSelector")(
              [l],
              function (n) {
                return (e || (e = r("distinctArray")))(
                  n.filter(Boolean).map(function (e) {
                    return e.campaign_id;
                  }),
                );
              },
              { name: i.id + ".selectedCampaignGroupIDsSelector" },
            );
          return (
            (a = t.call(this, d) || this),
            (a.campaignSelector = u),
            (a.campaignPlainObjectSelector = c),
            (a.adgroupIDsForSelectedCampaignsSelector = r(
              "adsEnforcePureGetStores",
            )(
              r("adsCreateSelector")(
                [],
                function () {
                  return r("LoadObject").empty({ creatorModuleID: i.id });
                },
                i.id + ".adgroupIDsForSelectedCampaignsSelector",
              ),
            )),
            (a.adgroupsForSelectedCampaignsSelector = r("adsCreateSelector")(
              [],
              function () {
                return r("LoadObject").empty({ creatorModuleID: i.id });
              },
              { name: i.id + ".adgroupsForSelectedCampaignsSelector" },
            )),
            (a.campaignCombinedErrorsSelector = r("adsCreateSelector")(
              [],
              function () {
                return r("immutable").Map();
              },
              { name: i.id + ".campaignCombinedErrorsSelector" },
            )),
            (a.campaignErrorsSelector = r("adsCreateSelector")(
              [],
              function () {
                return [];
              },
              { name: i.id + ".campaignErrorsSelector" },
            )),
            (a.campaignPublishStatusSelector = r("adsEnforcePureGetStores")(
              r("adsCreateSelector")(
                [],
                function () {
                  return r("immutable").Map();
                },
                i.id + ".campaignPublishStatusSelector",
              ),
            )),
            (a.selectedCampaignIDsSelector = n),
            (a.selectedCampaignsSelector = l),
            (a.selectedCampaignPlainObjectsSelector = s),
            (a.selectedRawCampaignsSelector = r("adsEnforcePureGetStores")(
              r("adsCreateSelector")(
                [],
                function () {
                  return [];
                },
                i.id + ".selectedRawCampaignsSelector",
              ),
            )),
            a
          );
        }
        return (babelHelpers.inheritsLoose(n, t), n);
      })(r("AdsEditingLiveCampaignGroupContext")),
      u = r("adsCreateSelector")(
        [
          r("adsCreateStoreSelector")(
            [],
            function (t) {
              return t;
            },
            { name: i.id },
          ),
          o("AdsPECampaignLiveSelectors").getRecordSelector,
        ],
        function (t, n) {
          return r("isFalsey")(t) || n(t).getValue() == null
            ? new (r("AdsAPICampaignRecord"))()
            : n(t).getValue();
        },
        { name: i.id + ".campaignSelector" },
      ),
      c = r("adsCreateSelector")(
        [
          r("adsCreateStoreSelector")(
            [],
            function (t) {
              return t;
            },
            { name: i.id },
          ),
          o("AdsPECampaignLiveSelectors").getSelector,
        ],
        function (t, n) {
          return r("isFalsey")(t) || n(t).getValue() == null
            ? {}
            : n(t).getValue();
        },
        { name: i.id + ".campaignPlainObjectSelector" },
      );
    l.default = s;
  },
  98,
);
