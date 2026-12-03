__d(
  "AdsPECampaignToolbarActions",
  [
    "AdDraftFragmentSource",
    "AdsAccountStore",
    "AdsAdgroupStoreUtils",
    "AdsCopyQuickDuplicateDataAction",
    "AdsDraftSelectionStore",
    "AdsInsightsMessagingMetricsEngagementUtil",
    "AdsManagerPersonalizedViewLoggingDeferred",
    "AdsObjectTypes",
    "AdsPEAudienceActions",
    "AdsPECBOMidflightDialogQueuedAction",
    "AdsPEDeleteConfirmDialogToggleAction",
    "AdsPEDeletionActions",
    "AdsPEExportActionUtils",
    "AdsPEExportConstants",
    "AdsPEExportSelectedCampaignsCustomizedAction",
    "AdsPEExportShowFileFormatDialogAction",
    "AdsPEImportDownloadTemplateAction",
    "AdsPERevertActions",
    "AdsPEServerImportActions",
    "AdsPEToolbarActionsTypes",
    "MidflightActionTypes",
    "Promise",
    "adsMgmtCampaignSelectedIdsSelector",
    "adsPECreationStartDuplicatingCampaigns",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        onDuplicate: function () {
          var e,
            t = r("AdsAccountStore").getSelectedAccountIDX();
          (o("AdsInsightsMessagingMetricsEngagementUtil").logTableActionClick(
            t,
            "TABLE_ACTION_DUPLICATE",
            "CAMPAIGN",
            (e = o("adsMgmtCampaignSelectedIdsSelector")
              .adsMgmtCampaignSelectedIdsSelector()
              .toString()) != null
              ? e
              : "",
          ),
            r("adsPECreationStartDuplicatingCampaigns")(
              r("AdDraftFragmentSource").CLICK_CAMPAIGN_DUPLICATE_FROM_TOOLBAR,
            ));
        },
        onQuickDuplicate: function () {
          o("AdsManagerPersonalizedViewLoggingDeferred").logTableValueAction(
            "duplicate_ad_object",
            "ad_set",
          );
          var e = r("AdsAccountStore").getSelectedAccountIDX();
          r("AdsCopyQuickDuplicateDataAction").dispatch(
            {
              accountID: e,
              draftID: r("AdsDraftSelectionStore").getOrThrow(e),
              ids: o(
                "adsMgmtCampaignSelectedIdsSelector",
              ).adsMgmtCampaignSelectedIdsSelector(),
              objectType: r("AdsObjectTypes").CAMPAIGN,
              requestID: 0,
              source: r("AdDraftFragmentSource").QUICK_DUPLICATE_FROM_TOOLBAR,
            },
            {
              line: "63",
              module: "AdsPECampaignToolbarActions.js",
              moduleID: i.id,
            },
          );
        },
        onRevert: function (t, n) {
          (o("AdsPERevertActions").start(),
            r("promiseDone")(
              o("AdsAdgroupStoreUtils").loadAdgroupIDsInCampaigns(t),
              function (e) {
                o("AdsPERevertActions").revertBatch(n != null ? n : [], t, e);
              },
            ));
        },
        onDelete: function (t) {
          (o("AdsPEDeletionActions").campaignDeleteClicked(t),
            t.length > 1
              ? r("AdsPEDeleteConfirmDialogToggleAction").dispatch(
                  { dialogShown: !0 },
                  {
                    line: "95",
                    module: "AdsPECampaignToolbarActions.js",
                    moduleID: i.id,
                  },
                )
              : r("AdsPECBOMidflightDialogQueuedAction").dispatch(
                  {
                    campaignID: t[0],
                    midflightActionType: r("MidflightActionTypes").DELETE,
                  },
                  {
                    line: "97",
                    module: "AdsPECampaignToolbarActions.js",
                    moduleID: i.id,
                  },
                ));
        },
        onServerImport: function () {
          var e = r("AdsAccountStore").getSelectedAccountIDX();
          e != null &&
            o("AdsPEServerImportActions").dispatch(
              new (o("AdsPEServerImportActions").OpenDialog)(e),
            );
        },
        onCustomExport: function () {
          r("AdsPEExportSelectedCampaignsCustomizedAction").dispatch(
            {},
            {
              line: "114",
              module: "AdsPECampaignToolbarActions.js",
              moduleID: i.id,
            },
          );
        },
        onDownloadTemplate: function () {
          r("AdsPEImportDownloadTemplateAction").dispatch(
            {},
            {
              line: "118",
              module: "AdsPECampaignToolbarActions.js",
              moduleID: i.id,
            },
          );
        },
        onExportAll: function () {
          r("AdsPEExportShowFileFormatDialogAction").dispatch(
            {
              level: "ad_set",
              mode: o("AdsPEToolbarActionsTypes").ExportMode.All,
            },
            {
              line: "122",
              module: "AdsPECampaignToolbarActions.js",
              moduleID: i.id,
            },
          );
        },
        onExportSelected: function (t, n) {
          r("AdsPEExportShowFileFormatDialogAction").dispatch(
            {
              level: "ad_set",
              mode: o("AdsPEToolbarActionsTypes").ExportMode.Selected,
              fieldOrder: t,
              presetID: n,
            },
            {
              line: "129",
              module: "AdsPECampaignToolbarActions.js",
              moduleID: i.id,
            },
          );
        },
        onExportSelectedAsText: function (t) {
          o("AdsPEExportActionUtils").AdsPEExportAdObjectsByLevel(
            "ad_set",
            "selected",
            {
              fileFormat: "TEXT",
              fieldOrder: t,
              userOptions: o("AdsPEExportConstants").DEFAULT_USER_OPTIONS,
            },
            "export_selected_as_text",
          );
        },
        onExportAllInFormat: function (t, n) {
          o("AdsPEExportActionUtils").AdsPEExportAdObjectsByLevel(
            "ad_set",
            "all",
            { fileFormat: t, userOptions: n },
            "export_all_in_format",
          );
        },
        onExportSelectedInFormat: function (t, n, r, a) {
          o("AdsPEExportActionUtils").AdsPEExportAdObjectsByLevel(
            "ad_set",
            "selected",
            { fileFormat: t, fieldOrder: n, presetID: r, userOptions: a },
            "export_selected_in_format",
          );
        },
        onSaveAudience: function () {
          o("AdsPEAudienceActions").createAudience();
        },
        getExportIDs: function (r) {
          return (e || (e = n("Promise"))).resolve(r);
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
