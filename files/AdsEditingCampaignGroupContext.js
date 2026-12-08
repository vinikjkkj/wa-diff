__d(
  "AdsEditingCampaignGroupContext",
  [
    "AdsAccountStore",
    "AdsAdObjectRelayIDUtils",
    "AdsAdgroupCombinedListStore",
    "AdsCampaignCombinedListStore",
    "AdsCampaignGroupDraftFragmentStore",
    "AdsEditingCampaignGroupContextUtil",
    "AdsLoadObjectUtils",
    "AdsLoadStateUtils_LEGACY",
    "AdsObjectIDLevelRegistry",
    "AdsObjectTypes",
    "AdsPEAdgroupSelectors",
    "AdsPECampaignGroupDraftSelectors",
    "AdsUEditorHostIDs",
    "FBLogger",
    "LoadObject",
    "accountErrorsDynamicSelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsEnforcePureGetStores",
    "adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsSelector",
    "adsStoreFlattenLists",
    "adsUEditorSlowSelectorsLogging",
    "campaignGroupCombinedErrorsDynamicSelector",
    "campaignGroupCrossValidationErrorsStoreThunkSelector",
    "campaignGroupPlainObjectStoreThunkSelector",
    "campaignGroupRecordStoreThunkSelector",
    "campaignIDsForCampaignGroupsStoreThunkSelector",
    "campaignRecordStoreThunkSelector",
    "immutable",
    "isFalsey",
    "memoize",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function () {
        function e(e) {
          var t = this;
          ((this.contextID = "unknown"),
            (this.hostID = r("AdsUEditorHostIDs").EDITING),
            (this.adObjectLevel = o(
              "AdsAdObjectRelayIDUtils",
            ).AdsUEditorAdObjectLevels.CAMPAIGN_GROUP),
            (this.campaignGroupSelector = d),
            (this.campaignGroupPlainObjectSelector = m),
            (this.selectedAdAccountSelector = p),
            this.constructor.name === "AdsEditingCampaignGroupContext" &&
              (this.contextID = i.id),
            r("setTimeout")(function () {
              t.contextID === "unknown" &&
                r("FBLogger")("relay_ads_manager").warn(
                  "Unknown context type detected in AdsEditingCampaignGroupContext",
                );
            }, 0),
            (this.selectedCampaignGroupIDsSelector = r(
              "adsEnforcePureGetStores",
            )(e)),
            (this.selectedCampaignGroupsSelector = r("adsEnforcePureGetStores")(
              r("adsCreateSelector")(
                [e, r("campaignGroupRecordStoreThunkSelector")],
                function (t, n) {
                  return t
                    .map(function (e) {
                      return (
                        o("AdsObjectIDLevelRegistry").checkIDLevel(
                          e,
                          r("AdsObjectTypes").CAMPAIGN_GROUP,
                          "AdsEditingCampaignGroupContext",
                        ),
                        o("adsUEditorSlowSelectorsLogging")
                          .checkAndLogCampaignGroupError(n(e))
                          .getValue()
                      );
                    })
                    .filter(Boolean);
                },
                i.id + ".selectedCampaignGroupsSelector",
              ),
            )),
            (this.selectedCampaignGroupPlainObjectsSelector = r(
              "adsEnforcePureGetStores",
            )(
              r("adsCreateSelector")(
                [e, r("campaignGroupPlainObjectStoreThunkSelector")],
                function (t, n) {
                  return t
                    .map(function (e) {
                      return (
                        o("AdsObjectIDLevelRegistry").checkIDLevel(
                          e,
                          r("AdsObjectTypes").CAMPAIGN_GROUP,
                          "AdsEditingCampaignGroupContext",
                        ),
                        n(e).getValue()
                      );
                    })
                    .filter(Boolean);
                },
                i.id + ".selectedCampaignGroupPlainObjectsSelector",
              ),
            )),
            (this.campaignGroupPublishStatusSelector = r(
              "adsEnforcePureGetStores",
            )(
              r("adsCreateSelector")(
                [
                  e,
                  r("AdsCampaignGroupDraftFragmentStore").getIsNewSelector,
                  r("AdsCampaignGroupDraftFragmentStore")
                    .getIsNewDraftFragmentWithoutPublishAttemptSelector,
                  r("AdsCampaignGroupDraftFragmentStore").getHasDraftSelector,
                  o("AdsPECampaignGroupDraftSelectors").getIsDirtySelector,
                  r("AdsCampaignGroupDraftFragmentStore").getIsDeletedSelector,
                  r("AdsCampaignGroupDraftFragmentStore")
                    .getChangedFieldsSelector,
                ],
                function (t, n, a, i, l, s, u) {
                  return r("immutable").Map(
                    t.map(function (e) {
                      return [
                        e,
                        o(
                          "AdsEditingCampaignGroupContextUtil",
                        ).campaignGroupPublishStatusSelectorLogic(
                          n(e),
                          a(e),
                          i(e),
                          l(e),
                          s(e),
                          u(e),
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
              [
                _,
                e,
                o("AdsAdgroupCombinedListStore").AdsAdgroupCombinedListStore
                  .getForCampaignGroupsSelector,
              ],
              function (t, n, a) {
                if (t == null)
                  return r("LoadObject").loading({ creatorModuleID: i.id });
                var e = a(t, n);
                if (o("AdsLoadStateUtils_LEGACY").anyLoading(e))
                  return r("LoadObject").loading({ creatorModuleID: i.id });
                var l = r("adsStoreFlattenLists")(e);
                return r("LoadObject").withValue(l, { creatorModuleID: i.id });
              },
              { name: i.id + ".adgroupIDsForSelectedCampaignGroupsSelector" },
            )),
            (this.adgroupsForSelectedCampaignGroupsSelector = r(
              "adsCreateSelector",
            )(
              [
                this.adgroupIDsForSelectedCampaignGroupsSelector,
                o("AdsPEAdgroupSelectors").getRecordSelector_LEGACY,
              ],
              function (t, n) {
                return t.match({
                  loaded: function (t) {
                    var e = t.map(function (e) {
                      return n(e);
                    });
                    return o("AdsLoadObjectUtils").all(e);
                  },
                  loading: function () {
                    return r("LoadObject").loading({ creatorModuleID: i.id });
                  },
                  error: function (t) {
                    return r("LoadObject").withError(t, {
                      creatorModuleID: i.id,
                    });
                  },
                });
              },
              { name: i.id + ".adgroupsForSelectedCampaignGroupsSelector" },
            )),
            (this.campaignIDsForSelectedCampaignGroupsSelector = r(
              "adsEnforcePureGetStores",
            )(
              r("adsCreateSelector")(
                [_, e, r("campaignIDsForCampaignGroupsStoreThunkSelector")],
                function (t, n, a) {
                  if (t == null)
                    return r("LoadObject").loading({ creatorModuleID: i.id });
                  var e = a(t, n);
                  if (o("AdsLoadStateUtils_LEGACY").anyLoading(e))
                    return r("LoadObject").loading({ creatorModuleID: i.id });
                  var l = r("adsStoreFlattenLists")(e);
                  return r("LoadObject").withValue(l, {
                    creatorModuleID: i.id,
                  });
                },
                i.id + ".campaignIDsForSelectedCampaignGroupsSelector",
              ),
            )),
            (this.campaignsForSelectedCampaignGroupsSelector = r(
              "adsCreateSelector",
            )(
              [
                this.campaignIDsForSelectedCampaignGroupsSelector,
                r("campaignRecordStoreThunkSelector"),
              ],
              f,
              { name: i.id + ".campaignsForSelectedCampaignGroupsSelector" },
            )),
            (this.adAccountErrorsSelector = r("adsCreateSelector")(
              [_, r("accountErrorsDynamicSelector")],
              function (t, n) {
                return t == null
                  ? r("immutable").Map()
                  : r("immutable").Map(
                      [t].map(function (e) {
                        return [e, n(e)];
                      }),
                    );
              },
              { name: i.id + ".adAccountErrorsSelector" },
            )),
            (this.campaignGroupCombinedErrorsSelector = r("adsCreateSelector")(
              [e, r("campaignGroupCombinedErrorsDynamicSelector")],
              function (t, n) {
                return n(t);
              },
              { name: i.id + ".campaignGroupCombinedErrorsSelector" },
            )),
            (this.campaignGroupCrossValidationErrorsSelector = r(
              "adsCreateSelector",
            )(
              [e, r("campaignGroupCrossValidationErrorsStoreThunkSelector")],
              function (t, n) {
                return n(t);
              },
              { name: i.id + ".campaignGroupCrossValidationErrorsSelector" },
            )));
        }
        var t = e.prototype;
        return (
          (t.getCheckedCampaignIDsForCampaignGroupsSelector = function () {
            return u();
          }),
          (t.getCheckedCampaignsForCampaignGroupSelectionSelector =
            function () {
              return g();
            }),
          e
        );
      })(),
      u = r("memoize")(function () {
        return r("adsCreateSelector")(
          [
            r("AdsCampaignCombinedListStore")
              .getForCheckedCampaignGroupsSelector,
            r("AdsAccountStore").getSelectedAccountID,
          ],
          function (t, n) {
            return o(
              "adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsSelector",
            ).adsMgmtGetLoadedChildrenCampaignIDs(t, n);
          },
          { name: i.id },
        );
      }),
      c = r("adsCreateStoreSelector")(
        [],
        function (t) {
          return t;
        },
        { name: i.id + ".campaignGroupIDSelector" },
      ),
      d = r("adsEnforcePureGetStores")(
        (e = r("adsCreateSelector"))(
          [c, r("campaignGroupRecordStoreThunkSelector")],
          function (t, n) {
            return r("isFalsey")(t)
              ? null
              : (o("AdsObjectIDLevelRegistry").checkIDLevel(
                  t,
                  r("AdsObjectTypes").CAMPAIGN_GROUP,
                  "AdsEditingCampaignGroupContext",
                ),
                n(t).getValue());
          },
          i.id + ".campaignGroupSelector",
        ),
      ),
      m = r("adsEnforcePureGetStores")(
        e(
          [c, r("campaignGroupPlainObjectStoreThunkSelector")],
          function (t, n) {
            return r("isFalsey")(t)
              ? null
              : (o("AdsObjectIDLevelRegistry").checkIDLevel(
                  t,
                  r("AdsObjectTypes").CAMPAIGN_GROUP,
                  "AdsEditingCampaignGroupContext",
                ),
                n(t).getValue());
          },
          i.id + ".campaignGroupPlainObjectSelector",
        ),
      ),
      p = r("adsEnforcePureGetStores")(
        e(
          [r("AdsAccountStore").getSelectedAccount],
          function (t) {
            return t.isLoading()
              ? {}
              : t.hasValueWithoutError()
                ? t.getValueEnforcing()
                : (r("FBLogger")("ads").warn(
                    "Account not available within AdsEditing*Context",
                  ),
                  {});
          },
          i.id + ".selectedAdAccountSelector",
        ),
      ),
      _ = e(
        [p],
        function (t) {
          return t.account_id;
        },
        { name: i.id + ".selectedAdAccountIDSelector" },
      );
    function f(e, t) {
      return e.match({
        loaded: function (n) {
          var e = n.map(function (e) {
            return t(e);
          });
          return o("AdsLoadObjectUtils").all(e);
        },
        loading: function () {
          return r("LoadObject").loading({ creatorModuleID: i.id });
        },
        error: function (t) {
          return r("LoadObject").withError(t, { creatorModuleID: i.id });
        },
      });
    }
    var g = r("memoize")(function () {
      return r("adsCreateSelector")(
        [
          _,
          r("AdsCampaignCombinedListStore")
            .getForAdmittedCampaignGroupSelectionSelector,
          r("campaignRecordStoreThunkSelector"),
        ],
        function (t, n, a) {
          return function (e) {
            if (t == null)
              return r("LoadObject").loading({ creatorModuleID: i.id });
            var l = n(t, e);
            if (l == null)
              return r("LoadObject").empty({ creatorModuleID: i.id });
            if (o("AdsLoadStateUtils_LEGACY").anyLoading(l))
              return r("LoadObject").loading({ creatorModuleID: i.id });
            var s = r("adsStoreFlattenLists")(l),
              u = r("LoadObject").withValue(s, { creatorModuleID: i.id });
            return f(u, a);
          };
        },
        { name: i.id },
      );
    });
    l.default = s;
  },
  98,
);
