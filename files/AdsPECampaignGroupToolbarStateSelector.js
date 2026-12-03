__d(
  "AdsPECampaignGroupToolbarStateSelector",
  [
    "fbt",
    "AdDraftFragmentSource",
    "AdsAccountCreationUtils",
    "AdsAccountStore",
    "AdsActionEligibilitySelectors",
    "AdsAutomatedAdsUtils",
    "AdsCampaignGroupBulkStore",
    "AdsClipboardActionSources",
    "AdsClipboardStrings",
    "AdsClipboardUtils",
    "AdsCopyQuickDuplicateDataAction",
    "AdsCopyToClipboardAction",
    "AdsDeprecationSelectors",
    "AdsDeprecationUtils",
    "AdsDraftSelectionStore",
    "AdsDuplicationUpgradePasteMenuItemWrapper.react",
    "AdsDuplicationUpgradeQuickDuplicateMenuItemWrapper.react",
    "AdsEditingCampaignGroupEditorContext",
    "AdsManagerPersonalizedViewLoggingDeferred",
    "AdsObjectTypes",
    "AdsPECrepeUnsupportedFeatureContent",
    "AdsPEMenuItemShortcut.react",
    "AdsPEShortcuts",
    "AdsPEToolbarActionTypes",
    "AdsPEToolbarQuickDuplicateUtils",
    "AdsPasteFromClipboardAction",
    "AdsProgressiveDisclosureUtils",
    "AdsQuickDuplicateDisabledReasonStrings",
    "AdsReservationDisabledCreationMessages",
    "AdsTargetingPGDIndividualSettingConstants",
    "AdsUEditorCampaignGroupsArePreUnificationASCSelectors",
    "CometPlaceholder.react",
    "GeoGlimmer.react",
    "GeoMenuItem.react",
    "GeoText.react",
    "GeoTooltip.react",
    "adsClipboardCopiedDataSelector",
    "adsClipboardLevelSelector",
    "adsCreateSelector",
    "adsMgmtCampaignGroupSelectedIdsSelector",
    "adsPECreationStartDuplicatingCampaignGroups",
    "adsPECrepeUnsupportedToolbarActionMessageSelector",
    "adsUEditorRollbackPGDExp5And6ForE2EEligibilitySelector",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = r("adsCreateSelector")(
        [r("AdsCampaignGroupBulkStore").getBulkSpec],
        function (t) {
          return o("AdsAutomatedAdsUtils").isAutomatedAdsCampaignGroupBulkSpec(
            t,
          );
        },
        { name: i.id + ".hasRestrictedAutomatedAdsSelector" },
      );
    function p() {
      o("AdsManagerPersonalizedViewLoggingDeferred").logTableValueAction(
        "duplicate_ad_object",
        "campaign",
      );
    }
    function _() {
      p();
      var e = o(
          "adsMgmtCampaignGroupSelectedIdsSelector",
        ).adsMgmtCampaignGroupSelectedIdsSelector(),
        t = r("AdsAccountStore").getSelectedAccountIDX(),
        n = r("AdsObjectTypes").CAMPAIGN_GROUP,
        a = !1,
        l = o(
          "AdsActionEligibilitySelectors",
        ).campaignGroupMMDuplicationUpsellEligibleIDsSelector(
          r("AdsEditingCampaignGroupEditorContext"),
        );
      r("AdsCopyQuickDuplicateDataAction").dispatch(
        {
          accountID: t,
          draftID: r("AdsDraftSelectionStore").getOrThrow(t),
          ids: e,
          objectType: n,
          extraData: {
            isEligibleForBAUToPGDStandardDuplication: a,
            campaignIDsEligibleForMMDuplicationUpsell: l,
          },
          requestID: 0,
          source: r("AdDraftFragmentSource").QUICK_DUPLICATE_FROM_TOOLBAR,
        },
        {
          line: "122",
          module: "AdsPECampaignGroupToolbarStateSelector.js",
          moduleID: i.id,
        },
      );
    }
    function f() {
      r("AdsCopyToClipboardAction").dispatch(
        {
          actionSource: r("AdsClipboardActionSources").TOOLBAR,
          copiedIDs: o(
            "adsMgmtCampaignGroupSelectedIdsSelector",
          ).adsMgmtCampaignGroupSelectedIdsSelector(),
          level: "campaign",
        },
        {
          line: "138",
          module: "AdsPECampaignGroupToolbarStateSelector.js",
          moduleID: i.id,
        },
      );
    }
    function g() {
      (p(),
        r("AdsPasteFromClipboardAction").dispatch(
          {
            actionSource: r("AdsClipboardActionSources").TOOLBAR,
            level: "campaign",
            newParentIDs: o(
              "adsMgmtCampaignGroupSelectedIdsSelector",
            ).adsMgmtCampaignGroupSelectedIdsSelector(),
          },
          {
            line: "147",
            module: "AdsPECampaignGroupToolbarStateSelector.js",
            moduleID: i.id,
          },
        ));
    }
    var h = r("adsCreateSelector")(
        [
          o("AdsActionEligibilitySelectors")
            .campaignGroupActionEligibilitySelector,
          m,
          r("AdsAccountStore").getSelectedAccount,
          o("AdsDeprecationSelectors")
            .shouldDisableDuplicateL3ForDeprecatedObjectiveSelector,
          o("adsMgmtCampaignGroupSelectedIdsSelector")
            .adsMgmtCampaignGroupSelectedIdsSelector,
          r("adsPECrepeUnsupportedToolbarActionMessageSelector"),
          o("adsUEditorRollbackPGDExp5And6ForE2EEligibilitySelector")
            .shouldDisableDuplicateForE2EExp5And6RollbackEligibleSelector,
          o("AdsUEditorCampaignGroupsArePreUnificationASCSelectors")
            .AdsUEditorAreCampaignGroupsBulkPreUnificationASCSelector,
        ],
        function (t, n, a, i, l, s, u, m) {
          var e = t.canDuplicate,
            p = t.hasRF,
            _ = t.isMetaMomentMaker,
            f = s({ toolbarAction: r("AdsPEToolbarActionTypes").DUPLICATE });
          if (f != null) return f;
          if (n === !0) return d;
          if (_ === !0)
            return o("AdsReservationDisabledCreationMessages")
              .MMM_CANNOT_DUPLICATE_IN_ADS_MANAGER;
          if (p === !0) return c;
          if (i === !0)
            return l.length > 1
              ? o("AdsDeprecationUtils")
                  .BLOCK_BULK_DUPLICATE_DEPRECATED_OBJECTIVE_TOOLTIP
              : o("AdsDeprecationUtils")
                  .BLOCK_DUPLICATE_DEPRECATED_OBJECTIVE_TOOLTIP;
          if (u)
            return o(
              "AdsTargetingPGDIndividualSettingConstants",
            ).campaignGroupDuplicateDisabledReasonForPGDExp5And6Rollback();
          if (
            o(
              "AdsProgressiveDisclosureUtils",
            ).getIsPGDVariationEligibleForUnificationPackage(
              o(
                "AdsProgressiveDisclosureUtils",
              ).getProgressiveDisclosureUnifiedAppSalesVariationWithoutLog(),
            ) &&
            m
          )
            return o(
              "AdsPECrepeUnsupportedFeatureContent",
            ).getUnsupportedMessage(
              "campaign",
              r("AdsPEToolbarActionTypes").DUPLICATE,
            );
          if (!e)
            return o(
              "AdsAccountCreationUtils",
            ).getAccountHasNoPublishPermissionDisabledReason(a.getValue());
        },
        { name: i.id + ".cannotDuplicateTooltipLabelSelector" },
      ),
      y = r("adsCreateSelector")(
        [
          o("AdsActionEligibilitySelectors")
            .campaignGroupActionEligibilitySelector,
        ],
        function (t) {
          return (
            t.hasLegacyObjective ||
            (t.odaxCompatibleObjectives != null &&
              t.odaxCompatibleObjectives.length > 0)
          );
        },
        { name: i.id + ".quickDuplicateOpensDuplicationDialogSelector" },
      ),
      C = r("adsCreateSelector")(
        [
          o("AdsActionEligibilitySelectors")
            .campaignGroupActionEligibilitySelector,
          y,
        ],
        function (t, n) {
          var e = null;
          return (
            t.canQuickDuplicate ||
              (e = o(
                "AdsQuickDuplicateDisabledReasonStrings",
              ).getQuickDuplicateDisabledReasonText(
                t.disableQuickDuplicateReasonCode,
                "campaign",
              )),
            {
              disabledReason: e,
              isDisabled: o(
                "AdsPEToolbarQuickDuplicateUtils",
              ).isToolbarQuickDuplicateDisabled(e),
              onClick: o(
                "AdsPEToolbarQuickDuplicateUtils",
              ).getToolbarQuickDuplicateOnClick({
                hasReservationBuyingType: t.hasRF,
                level: "campaign",
                logDuplicateValueAction: p,
                onQuickDuplicate: _,
                shouldOpenDuplicationDialog: n,
                startDuplicating: r(
                  "adsPECreationStartDuplicatingCampaignGroups",
                ),
              }),
            }
          );
        },
        { name: i.id + ".quickDuplicateSelector" },
      ),
      b = r("adsCreateSelector")(
        [
          o("AdsActionEligibilitySelectors")
            .campaignGroupActionEligibilitySelector,
          r("adsClipboardLevelSelector"),
          o("adsMgmtCampaignGroupSelectedIdsSelector")
            .adsMgmtCampaignGroupSelectedIdsSelector,
          r("adsClipboardCopiedDataSelector"),
          C,
          y,
        ],
        function (t, n, a, l, c, d) {
          var e = t.hasRF;
          if (e) return {};
          var m = { duplicate: { groupLabel: s._(/*BTDS*/ ""), items: {} } },
            h = c.disabledReason,
            y = s._(/*BTDS*/ "");
          d
            ? (m.duplicate.items.quickDuplicate = u.jsx(
                r("GeoMenuItem.react"),
                {
                  "data-testid": void 0,
                  isDisabled: c.isDisabled,
                  label:
                    c.isDisabled && h != null
                      ? u.jsx(r("GeoTooltip.react"), {
                          content: h,
                          position: "right",
                          children: y,
                        })
                      : y,
                  logging: { surface: "pe_duplicate_quick_duplicate_button" },
                  onClick: c.onClick,
                  rightContent: u.jsx(r("AdsPEMenuItemShortcut.react"), {
                    shortcut:
                      r("AdsPEShortcuts").getShortcutByName("quick_duplicate"),
                  }),
                },
                String(y),
              ))
            : (m.duplicate.items.quickDuplicate = u.jsx(
                r("CometPlaceholder.react"),
                {
                  fallback: u.jsx(r("GeoGlimmer.react"), {
                    height: 36,
                    loggingName: i.id,
                  }),
                  name: i.id,
                  children: u.jsx(
                    r(
                      "AdsDuplicationUpgradeQuickDuplicateMenuItemWrapper.react",
                    ),
                    {
                      duplicationEntrypointSource: r("AdDraftFragmentSource")
                        .QUICK_DUPLICATE_UPGRADE_FROM_TOOLBAR,
                      hasReservationBuyingType: t.hasRF,
                      isDisabled: c.isDisabled,
                      label:
                        c.isDisabled && h != null
                          ? u.jsx(r("GeoTooltip.react"), {
                              content: h,
                              position: "right",
                              children: y,
                            })
                          : u.jsx(r("GeoText.react"), { children: y }),
                      onClick: _,
                      onClickBeforeDUModalRender: p,
                      rightContent: u.jsx(r("AdsPEMenuItemShortcut.react"), {
                        shortcut:
                          r("AdsPEShortcuts").getShortcutByName(
                            "quick_duplicate",
                          ),
                      }),
                    },
                  ),
                },
                String(y),
              ));
          var C = {},
            b = o("AdsClipboardStrings").getCopyDisabledReasonText(
              t.disableCopyReasonCode,
              "campaign",
              a.length,
              "inverted",
            ),
            v = s._(/*BTDS*/ "");
          C.copy = u.jsx(
            r("GeoMenuItem.react"),
            {
              "data-testid": void 0,
              isDisabled: b != null && b !== "",
              label:
                b != null && b !== ""
                  ? u.jsx(r("GeoTooltip.react"), {
                      content: b,
                      position: "right",
                      children: v,
                    })
                  : v,
              logging: { surface: "pe_clipboard_copy_button" },
              onClick: f,
              rightContent: u.jsx(r("AdsPEMenuItemShortcut.react"), {
                shortcut: r("AdsPEShortcuts").getShortcutByName("copy"),
              }),
            },
            String(v),
          );
          var S = o("AdsClipboardStrings").getPasteDisabledReasonText(
              t.disablePasteReasonCode,
              t.disableQuickDuplicateReasonCode,
              "campaign",
              n,
              a.length,
              "inverted",
            ),
            R = s._(/*BTDS*/ ""),
            L = {
              "data-testid": "pe_clipboard_paste_button",
              isDisabled: S != null && S !== "",
              label:
                S != null && S !== ""
                  ? u.jsx(r("GeoTooltip.react"), {
                      content: S,
                      position: "right",
                      children: R,
                    })
                  : u.jsx(r("GeoText.react"), { children: R }),
              rightContent: u.jsx(r("AdsPEMenuItemShortcut.react"), {
                shortcut: r("AdsPEShortcuts").getShortcutByName("paste"),
              }),
              onClick: g,
            };
          return (
            t.disablePasteReasonCode ===
              o("AdsClipboardStrings").PasteDisabledReasons.UseQuickDuplicate &&
            l != null &&
            l.hasLegacyObjective
              ? ((L.onClick = function () {
                  (p(),
                    r("adsPECreationStartDuplicatingCampaignGroups")(
                      r("AdDraftFragmentSource").COPY_PASTE_REDIRECT,
                    ));
                }),
                (C.paste = u.jsx(
                  r("GeoMenuItem.react"),
                  babelHelpers.extends({}, L, {
                    logging: { surface: "pe_clipboard_paste_button" },
                  }),
                  String(R),
                )))
              : t.isPasteToOriginalParent
                ? (C.paste = u.jsx(
                    r("CometPlaceholder.react"),
                    {
                      fallback: u.jsx(r("GeoGlimmer.react"), {
                        height: 36,
                        loggingName: i.id,
                      }),
                      name: i.id,
                      children: u.jsx(
                        r("AdsDuplicationUpgradePasteMenuItemWrapper.react"),
                        babelHelpers.extends(
                          {
                            duplicationEntrypointSource: r(
                              "AdDraftFragmentSource",
                            ).DUPLICATE_UPGRADE_CAMPAIGN_GROUP_FROM_CLIPBOARD,
                            onClickBeforeDUModalRender: p,
                          },
                          L,
                        ),
                        String(R),
                      ),
                    },
                    String(R),
                  ))
                : (C.paste = u.jsx(
                    r("GeoMenuItem.react"),
                    babelHelpers.extends({}, L, {
                      logging: { surface: "pe_clipboard_paste_button" },
                    }),
                    String(R),
                  )),
            (C.viewClipboard = o("AdsClipboardUtils").getViewClipboardMenuItem(
              t.disableViewClipboardReason,
            )),
            (m.clipboard = { groupLabel: s._(/*BTDS*/ ""), items: C }),
            m
          );
        },
        { name: i.id + ".duplicateMenuSelector" },
      ),
      v = r("adsCreateSelector")(
        [
          o("AdsActionEligibilitySelectors")
            .campaignGroupToolbarActionEligibilitySelector,
          b,
          r("AdsAccountStore").getSelectedAccount,
          h,
          C,
        ],
        function (t, n, r, a, i) {
          var e = t.auto2PlaceholderSelectedIDs,
            l = t.canDelete,
            s = t.canDuplicate,
            u = t.canRevert,
            c = t.hasOnlyDrafts,
            d = t.hasRF,
            m = t.isLocked,
            p = t.isProcessingSlideshow,
            _ = t.isUploadingVideo,
            f = o(
              "AdsAccountCreationUtils",
            ).getAccountHasNoPublishPermissionDisabledReason(r.getValue()),
            g = s;
          return (
            d && (g = !1),
            {
              canDelete: l,
              canDuplicate: g,
              canRevert: u,
              cannotDuplicateTooltipLabel: a,
              cannotDeleteTooltipLabel: f,
              duplicateMenu: n,
              isLocked: m,
              isProcessingSlideshow: p,
              isUploadingVideo: _,
              auto2PlaceholderSelectedIDs: e,
              hasOnlyDrafts: c,
              quickDuplicate: i,
            }
          );
        },
        { name: i.id + ".AdsPECampaignGroupToolbarStateSelector" },
      ),
      S = v;
    l.default = S;
  },
  226,
);
