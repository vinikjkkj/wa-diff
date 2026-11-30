__d(
  "AdsCFCampaignGroupContext",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAccountStore",
    "AdsAdObjectRelayIDUtils",
    "AdsCFCampaignGroupRecordProvider",
    "AdsEditingCampaignGroupContextUtil",
    "AdsUEditorHostIDs",
    "ExecutionEnvironment",
    "FBLogger",
    "LoadObject",
    "VultureJSDeadSelector",
    "adsCFActiveAdgroupIDsSelector",
    "adsCFActiveAdgroupsSelector",
    "adsCFActiveCampaignIDSelector",
    "adsCFCampaignStateSelector",
    "adsConvertAdObjectRecordToPlainJS",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsEnforcePureGetStores",
    "adsStoreToSelector",
    "immutable",
    "isFalsey",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("AdsCFCampaignGroupRecordProvider").toFluxStore(),
      u = function t(n) {
        var a = this;
        ((this.contextID = "unknown"),
          (this.hostID = r("AdsUEditorHostIDs").CREATION),
          (this.adObjectLevel = o(
            "AdsAdObjectRelayIDUtils",
          ).AdsUEditorAdObjectLevels.CAMPAIGN_GROUP),
          (this.campaignGroupCrossValidationErrorsSelector = c),
          (this.selectedAdAccountSelector = d),
          (this.adAccountErrorsSelector = r("VultureJSDeadSelector")(
            i.id,
            "adAccountErrorsSelector",
          )),
          (this.campaignGroupCombinedErrorsSelector = r(
            "VultureJSDeadSelector",
          )(i.id, "campaignGroupCombinedErrorsSelector")),
          this instanceof t && (this.contextID = i.id),
          (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
            window.setTimeout(function () {
              a.contextID === "unknown" &&
                r("FBLogger")("relay_ads_manager").warn(
                  "Unknown context type detected in AdsCFCampaignGroupContext",
                );
            }, 0),
          (this.selectedCampaignGroupIDsSelector = r("adsEnforcePureGetStores")(
            n,
          )),
          (this.selectedCampaignGroupsSelector = r("adsCreateSelector")(
            [n, r("adsStoreToSelector")(s)],
            function (t, n) {
              return t
                .map(function (e) {
                  var t;
                  return (t = n.get(e)) == null ? void 0 : t.getValue();
                })
                .filter(Boolean);
            },
            { name: i.id + ".selectedCampaignGroupsSelector" },
          )),
          (this.selectedCampaignGroupPlainObjectsSelector = r(
            "adsCreateSelector",
          )(
            [n, r("adsStoreToSelector")(s)],
            function (t, n) {
              return t
                .map(function (e) {
                  var t;
                  return r("adsConvertAdObjectRecordToPlainJS")(
                    (t = n.get(e)) == null ? void 0 : t.getValue(),
                  );
                })
                .filter(Boolean);
            },
            { name: i.id + ".selectedCampaignGroupPlainObjectsSelector" },
          )),
          (this.campaignGroupSelector = r("adsCreateSelector")(
            [
              r("adsCreateStoreSelector")(
                [],
                function (t) {
                  return t;
                },
                { name: i.id },
              ),
              r("adsStoreToSelector")(s),
              n,
            ],
            function (t, n, o) {
              var e = r("isTruthy")(t) ? t : o[0];
              if (r("isFalsey")(e)) return null;
              var a = n.get(e);
              return a && a.getValue();
            },
            { name: i.id + ".campaignGroupSelector" },
          )),
          (this.campaignGroupPlainObjectSelector = r("adsCreateSelector")(
            [
              r("adsCreateStoreSelector")(
                [],
                function (t) {
                  return t;
                },
                { name: i.id },
              ),
              r("adsStoreToSelector")(s),
              n,
            ],
            function (t, n, o) {
              var e = r("isTruthy")(t) ? t : o[0];
              if (r("isFalsey")(e)) return null;
              var a = n.get(e);
              return a && r("adsConvertAdObjectRecordToPlainJS")(a.getValue());
            },
            { name: i.id + ".campaignGroupPlainObjectSelector" },
          )),
          (this.campaignGroupPublishStatusSelector = r(
            "adsEnforcePureGetStores",
          )(
            r("adsCreateSelector")(
              [n],
              function (t) {
                return r("immutable").Map(
                  t.map(function (e) {
                    return [
                      e,
                      o(
                        "AdsEditingCampaignGroupContextUtil",
                      ).campaignGroupPublishStatusSelectorLogic(
                        o(
                          "AdsAPICampaignGroupRecordUtils",
                        ).isNewCampaignGroupID(e),
                        o(
                          "AdsAPICampaignGroupRecordUtils",
                        ).isNewCampaignGroupID(e),
                        o(
                          "AdsAPICampaignGroupRecordUtils",
                        ).isNewCampaignGroupID(e),
                        !1,
                        !1,
                        r("immutable").Set(),
                      ),
                    ];
                  }),
                );
              },
              i.id + ".campaignGroupPublishStatusSelector",
            ),
          )),
          (this.adgroupIDsForSelectedCampaignGroupsSelector = r(
            "adsCreateSelector",
          )(
            [r("adsCFActiveAdgroupIDsSelector")],
            function (t) {
              return r("LoadObject").withValue(t, { creatorModuleID: i.id });
            },
            { name: i.id + ".adgroupIDsForSelectedCampaignGroupsSelector" },
          )),
          (this.adgroupsForSelectedCampaignGroupsSelector = r(
            "adsCreateSelector",
          )(
            [r("adsCFActiveAdgroupsSelector")],
            function (t) {
              return r("LoadObject").withValue([].concat(t), {
                creatorModuleID: i.id,
              });
            },
            { name: i.id + ".adgroupsForSelectedCampaignGroupsSelector" },
          )),
          (this.campaignIDsForSelectedCampaignGroupsSelector = r(
            "adsCreateSelector",
          )(
            [r("adsCFActiveCampaignIDSelector")],
            function (t) {
              return r("LoadObject").withValue(t.ids.toArray(), {
                creatorModuleID: i.id,
              });
            },
            { name: i.id + ".campaignIDsForSelectedCampaignGroupsSelector" },
          )),
          (this.campaignsForSelectedCampaignGroupsSelector = r(
            "adsCreateSelector",
          )(
            [
              r("adsCFActiveCampaignIDSelector"),
              r("adsCFCampaignStateSelector"),
            ],
            function (t, n) {
              return r("LoadObject").withValue(
                t.ids.toArray().map(function (e) {
                  var t = n.get(e);
                  return t && t.getValue();
                }),
                { creatorModuleID: i.id },
              );
            },
            { name: i.id + ".campaignsForSelectedCampaignGroupsSelector" },
          )));
      },
      c = r("VultureJSDeadSelector")(
        i.id,
        "campaignGroupCrossValidationErrorsSelector",
      ),
      d = r("adsCreateSelector")(
        [r("AdsAccountStore").getSelectedAccount],
        function (t) {
          return t.hasValueWithoutError()
            ? t.getValueEnforcing()
            : (r("FBLogger")("ads").warn(
                "Account not available within AdsCF*Context",
              ),
              {});
        },
        { name: i.id + ".selectedAdAccountSelector" },
      );
    l.default = u;
  },
  98,
);
