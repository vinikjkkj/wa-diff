__d(
  "AdsSettingsStore",
  [
    "AdsAccountSettingsSetTextLiquidityDefaultOptInActionFlux",
    "AdsDataAtom",
    "AdsInsightsCreateColumnPresetActionFlux",
    "AdsInsightsCreateColumnPresetSuccessActionFlux",
    "AdsInsightsDeleteColumnPresetSuccessActionFlux",
    "AdsLoadState_LEGACY",
    "AdsManagerCTConditionalFormattingSettingsActionsEnum",
    "AdsManagerCTConditionalFormattingSettingsPanelActionFlux",
    "AdsMgmtDefaultQuickViewsCreateActionFlux",
    "AdsMgmtQuickViewsUpdateHasUsedQuickViewsPanelActionFlux",
    "AdsMgmtQuickViewsUpdateRecentlyUsedActionFlux",
    "AdsMgmtSeeFooterRowToastActionFlux",
    "AdsMgmtSetFooterRowPreferenceActionFlux",
    "AdsReduceImmutableCPUExperiment",
    "AdsSettingsAdsSettingsLoadErrorActionFlux",
    "AdsSettingsAdsSettingsLoadedActionFlux",
    "AdsSettingsAdsSettingsUpdateActionFlux",
    "AdsSettingsDataDispatcher",
    "AdsSettingsSetAPlusCFeatureDefaultOnConfigActionFlux",
    "AdsTextGenerationHeadlineSetStickyOptOutActionFlux",
    "AdsTextGenerationSetPersonaStickyStatusActionFlux",
    "AdsTextGenerationSetStickyOptOutActionFlux",
    "AdsUEditorAdgroupApplyCFPChangeSetActionFlux",
    "AdsUEditorAdgroupApplyOptimizationChangeSetsActionFlux",
    "FluxReduceStore",
    "ImmutableRecordWithV4Types",
    "JSResource",
    "PerformanceSummaryConfirmChartSettingsActionFlux",
    "immutable",
    "justknobx",
    "nullthrows",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        saveAsDefaultId: null,
        accountIdToSettingsMap: r("immutable").Map(),
      },
      u = o("ImmutableRecordWithV4Types").Record(s),
      c = 8,
      d = new Set([
        o("AdsUEditorAdgroupApplyOptimizationChangeSetsActionFlux").actionType,
        r("AdsUEditorAdgroupApplyCFPChangeSetActionFlux").actionType,
      ]),
      m = new Set([
        r("AdsTextGenerationSetStickyOptOutActionFlux").actionType,
        r("AdsTextGenerationHeadlineSetStickyOptOutActionFlux").actionType,
        r("AdsTextGenerationSetPersonaStickyStatusActionFlux").actionType,
        r("AdsSettingsSetAPlusCFeatureDefaultOnConfigActionFlux").actionType,
      ]),
      p = 32,
      _ = 8,
      f = {};
    function g(e, t, n) {
      var o =
        t === "DEFAULT_OFF" ? "OPTED_OUT" : t === "STICKY" ? "OPTED_IN" : null;
      o != null &&
        r("promiseDone")(
          r("JSResource")("AdsAdAccountSettingsStore")
            .__setRef("AdsSettingsStore")
            .load()
            .then(function (t) {
              return t.updateFeatureStickyStatus(e, n, o);
            }),
        );
    }
    function h(e, t) {
      for (var n of e.entries)
        if (
          n.keys.length === t.length &&
          n.keys.every(function (e, n) {
            return e === t[n];
          })
        )
          return n.values;
      return null;
    }
    function y(e, t) {
      var n = {};
      return (
        e.forEach(function (e, r) {
          n[e] = t[r];
        }),
        n
      );
    }
    var C = (function (e) {
      function t(t) {
        var n;
        return (
          (n = e.call(this, t) || this),
          (n.$AdsSettingsStore$p_1 = {}),
          (n.$AdsSettingsStore$p_2 = 0),
          (n.$AdsSettingsStore$p_3 = new Map()),
          n
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.getInitialState = function () {
          return u();
        }),
        (n.__getActionTypes = function () {
          return [
            o("AdsSettingsAdsSettingsLoadedActionFlux").actionType,
            o("AdsSettingsAdsSettingsUpdateActionFlux").actionType,
            o("AdsSettingsAdsSettingsLoadErrorActionFlux").actionType,
            o("AdsInsightsCreateColumnPresetActionFlux").actionType,
            o("AdsInsightsCreateColumnPresetSuccessActionFlux").actionType,
            o("AdsInsightsDeleteColumnPresetSuccessActionFlux").actionType,
            o("AdsAccountSettingsSetTextLiquidityDefaultOptInActionFlux")
              .actionType,
            o("AdsUEditorAdgroupApplyOptimizationChangeSetsActionFlux")
              .actionType,
            r("AdsUEditorAdgroupApplyCFPChangeSetActionFlux").actionType,
            r("AdsTextGenerationSetStickyOptOutActionFlux").actionType,
            r("AdsTextGenerationHeadlineSetStickyOptOutActionFlux").actionType,
            r("AdsSettingsSetAPlusCFeatureDefaultOnConfigActionFlux")
              .actionType,
            r("AdsMgmtDefaultQuickViewsCreateActionFlux").actionType,
            r("AdsManagerCTConditionalFormattingSettingsPanelActionFlux")
              .actionType,
            r("AdsMgmtSetFooterRowPreferenceActionFlux").actionType,
            r("AdsMgmtSeeFooterRowToastActionFlux").actionType,
            r("AdsTextGenerationSetPersonaStickyStatusActionFlux").actionType,
            r("AdsMgmtQuickViewsUpdateRecentlyUsedActionFlux").actionType,
            r("AdsMgmtQuickViewsUpdateHasUsedQuickViewsPanelActionFlux")
              .actionType,
            r("PerformanceSummaryConfirmChartSettingsActionFlux").actionType,
          ];
        }),
        (n.reduce = function (t, n) {
          var e,
            a,
            i,
            l = n.action;
          if (d.has(l.type)) return this.$AdsSettingsStore$p_4(t, l);
          if (m.has(l.type)) return this.$AdsSettingsStore$p_5(t, l);
          switch (l.type) {
            case o("AdsSettingsAdsSettingsLoadedActionFlux").actionType:
              return this.$AdsSettingsStore$p_6(
                t,
                l.data.accountID,
                l.data.settings,
              );
            case o("AdsSettingsAdsSettingsUpdateActionFlux").actionType:
              return this.$AdsSettingsStore$p_7(
                t,
                l.data.accountID,
                l.data.settings,
              );
            case o("AdsSettingsAdsSettingsLoadErrorActionFlux").actionType:
              return this.$AdsSettingsStore$p_8(t, l);
            case o("AdsInsightsCreateColumnPresetActionFlux").actionType:
              return this.$AdsSettingsStore$p_9(t, l);
            case o("AdsInsightsCreateColumnPresetSuccessActionFlux").actionType:
              return this.$AdsSettingsStore$p_10(t, l);
            case o("AdsInsightsDeleteColumnPresetSuccessActionFlux").actionType:
              return this.$AdsSettingsStore$p_11(t, l);
            case o("AdsAccountSettingsSetTextLiquidityDefaultOptInActionFlux")
              .actionType:
              return this.$AdsSettingsStore$p_7(
                t,
                l.accountID,
                ((e = {}),
                (e.should_default_text_swapping_optimization = l.isEnabled),
                e),
              );
            case r("AdsMgmtDefaultQuickViewsCreateActionFlux").actionType:
              return this.$AdsSettingsStore$p_12(t, l);
            case r("AdsMgmtQuickViewsUpdateRecentlyUsedActionFlux").actionType:
              return this.$AdsSettingsStore$p_13(t, l);
            case r("AdsMgmtQuickViewsUpdateHasUsedQuickViewsPanelActionFlux")
              .actionType:
              return this.$AdsSettingsStore$p_14(t, l);
            case r("AdsManagerCTConditionalFormattingSettingsPanelActionFlux")
              .actionType:
              return this.$AdsSettingsStore$p_15(t, l);
            case r("AdsMgmtSetFooterRowPreferenceActionFlux").actionType:
              return this.$AdsSettingsStore$p_7(
                t,
                l.adAccountID,
                ((a = {}),
                (a.is_ads_manager_footer_row_shown = l.isFooterRowShown),
                (a.is_ads_manager_footer_row_preference_set = !0),
                a),
              );
            case r("AdsMgmtSeeFooterRowToastActionFlux").actionType:
              return this.$AdsSettingsStore$p_7(
                t,
                l.adAccountID,
                ((i = {}),
                (i.ads_manager_footer_row_toast_impressions = l.impressions),
                i),
              );
            case r("PerformanceSummaryConfirmChartSettingsActionFlux")
              .actionType:
              return this.$AdsSettingsStore$p_16(t, l);
            default:
              return t;
          }
        }),
        (n.$AdsSettingsStore$p_4 = function (t, n) {
          var e, a;
          switch (n.type) {
            case o("AdsUEditorAdgroupApplyOptimizationChangeSetsActionFlux")
              .actionType:
              if (
                n.cfpGlobalChangeSets != null &&
                ((e = n.cfpGlobalChangeSets.image_enhancement) == null
                  ? void 0
                  : e.enroll_status) != null
              ) {
                var i, l;
                return this.$AdsSettingsStore$p_7(
                  t,
                  n.accountID,
                  ((l = {}),
                  (l.should_default_image_auto_crop_optimization =
                    ((i = n.cfpGlobalChangeSets.image_enhancement) == null
                      ? void 0
                      : i.enroll_status) === "OPT_IN"),
                  l),
                );
              }
              return t;
            case r("AdsUEditorAdgroupApplyCFPChangeSetActionFlux").actionType:
              if (
                ((a = n.globalChangeSet.image_enhancement) == null
                  ? void 0
                  : a.enroll_status) != null
              ) {
                var s, u;
                return this.$AdsSettingsStore$p_7(
                  t,
                  n.accountID,
                  ((u = {}),
                  (u.should_default_image_auto_crop_optimization =
                    ((s = n.globalChangeSet.image_enhancement) == null
                      ? void 0
                      : s.enroll_status) === "OPT_IN"),
                  u),
                );
              }
              return t;
            default:
              return t;
          }
        }),
        (n.$AdsSettingsStore$p_5 = function (t, n) {
          var e, o, a;
          switch (n.type) {
            case r("AdsTextGenerationSetStickyOptOutActionFlux").actionType:
              return (
                this.$AdsSettingsStore$p_7(
                  t,
                  n.accountID,
                  ((e = {}),
                  (e.text_variations_opt_in_type = n.optInActionType),
                  (e.text_variations_opt_in_out_ts = n.optInOrOutTimestamp),
                  e),
                ),
                g(n.accountID, n.optInActionType, "text_generation"),
                t
              );
            case r("AdsTextGenerationHeadlineSetStickyOptOutActionFlux")
              .actionType:
              return (
                this.$AdsSettingsStore$p_7(
                  t,
                  n.accountID,
                  ((o = {}),
                  (o.text_variations_hl_opt_in_type = n.optInActionType),
                  (o.text_variations_hl_opt_in_out_ts = n.optInOrOutTimestamp),
                  o),
                ),
                r("justknobx")._("1638") &&
                  g(n.accountID, n.optInActionType, "text_generation:headline"),
                t
              );
            case r("AdsTextGenerationSetPersonaStickyStatusActionFlux")
              .actionType:
              return (
                this.$AdsSettingsStore$p_7(
                  t,
                  n.accountID,
                  ((a = {}),
                  (a.text_gen_persona_opt_in_type = n.optInActionType),
                  a),
                ),
                t
              );
            case r("AdsSettingsSetAPlusCFeatureDefaultOnConfigActionFlux")
              .actionType: {
              var i,
                l = { first_time_default_on: n.firstTimeDefaultOn };
              return (
                this.$AdsSettingsStore$p_7(
                  t,
                  n.accountID,
                  ((i = {}),
                  (i.advantage_plus_creative_feature_default_on_config = l),
                  i),
                ),
                t
              );
            }
            default:
              return t;
          }
        }),
        (n.$AdsSettingsStore$p_12 = function (t, n) {
          switch (n.createdDefaultQuickViewType) {
            case "active": {
              var e;
              return this.$AdsSettingsStore$p_7(
                t,
                n.adAccountID,
                ((e = {}), (e.active_ads_quick_view_created = !0), e),
              );
            }
            case "had_delivery": {
              var r;
              return this.$AdsSettingsStore$p_7(
                t,
                n.adAccountID,
                ((r = {}), (r.had_delivery_quick_view_created = !0), r),
              );
            }
            case "actions": {
              var o;
              return this.$AdsSettingsStore$p_7(
                t,
                n.adAccountID,
                ((o = {}), (o.actions_quick_view_created = !0), o),
              );
            }
            case "value_optimized": {
              var a;
              return this.$AdsSettingsStore$p_7(
                t,
                n.adAccountID,
                ((a = {}), (a.value_optimized_qv_created = !0), a),
              );
            }
            case "budget_pool": {
              var i;
              return this.$AdsSettingsStore$p_7(
                t,
                n.adAccountID,
                ((i = {}), (i.budget_pool_qv_created = !0), i),
              );
            }
            default:
              return t;
          }
        }),
        (n.$AdsSettingsStore$p_15 = function (t, n) {
          if (n.accountID == null) return t;
          switch (n.conditionalFormattingSettingsActionType) {
            case o("AdsManagerCTConditionalFormattingSettingsActionsEnum")
              .AdsManagerCTConditionalFormattingSettingsActions.SAVE_RULE:
            case o("AdsManagerCTConditionalFormattingSettingsActionsEnum")
              .AdsManagerCTConditionalFormattingSettingsActions.DELETE_RULE:
            case o("AdsManagerCTConditionalFormattingSettingsActionsEnum")
              .AdsManagerCTConditionalFormattingSettingsActions.REORDER_RULES:
            case o("AdsManagerCTConditionalFormattingSettingsActionsEnum")
              .AdsManagerCTConditionalFormattingSettingsActions
              .TOGGLE_RULE_VISIBILITY: {
              var e, r;
              return this.$AdsSettingsStore$p_7(
                t,
                n.accountID,
                ((r = {}),
                (r.conditional_formatting_rules =
                  (e = n.remainingItemIDs) != null ? e : []),
                r),
              );
            }
            default:
              return t;
          }
        }),
        (n.$AdsSettingsStore$p_16 = function (t, n) {
          var e, r;
          return n.accountID == null
            ? t
            : this.$AdsSettingsStore$p_7(
                t,
                n.accountID,
                ((r = {}),
                (r.ps_perf_charts_settings_config = {
                  is_view_history_toggle_on:
                    (e = n.isViewHistoryToggleSelected) != null ? e : !0,
                }),
                r),
              );
        }),
        (n.$AdsSettingsStore$p_9 = function (t, n) {
          return n.columnPreset.shouldSaveAsDefault
            ? t.set("saveAsDefaultId", n.columnPreset.id)
            : t;
        }),
        (n.$AdsSettingsStore$p_10 = function (t, n) {
          if (n.oldID && n.oldID === t.get("saveAsDefaultId")) {
            var e = {};
            return (
              (e.default_builtin_column_preset = void 0),
              (e.default_column_preset = { id: n.newID }),
              t.set("saveAsDefaultId", null),
              this.$AdsSettingsStore$p_7(t, n.accountID, e)
            );
          }
          return t;
        }),
        (n.$AdsSettingsStore$p_11 = function (t, n) {
          if (n.id) {
            var e;
            return (
              t.set("saveAsDefaultId", null),
              this.$AdsSettingsStore$p_7(
                t,
                n.accountID,
                ((e = {}), (e.default_column_preset = void 0), e),
              )
            );
          }
          return t;
        }),
        (n.$AdsSettingsStore$p_8 = function (t, n) {
          var e = n.data.accountID,
            o = n.data.apiFields,
            a = r("immutable").Map();
          return (
            t.accountIdToSettingsMap.has(e) &&
              (a = r("nullthrows")(t.accountIdToSettingsMap.get(e))),
            o.forEach(function (e) {
              a = a.set(e, r("AdsLoadState_LEGACY").ERROR);
            }),
            t.update("accountIdToSettingsMap", function (t) {
              return t.set(e, a);
            })
          );
        }),
        (n.$AdsSettingsStore$p_6 = function (t, n, r) {
          var e = this;
          return (
            Object.keys(r).forEach(function (t) {
              return e.$AdsSettingsStore$p_17(n, t);
            }),
            this.$AdsSettingsStore$p_18(t, n, r)
          );
        }),
        (n.$AdsSettingsStore$p_18 = function (t, n, o) {
          var e = r("immutable").Map();
          return (
            t.accountIdToSettingsMap.has(n) &&
              (e = r("nullthrows")(t.accountIdToSettingsMap.get(n))),
            Object.keys(o).forEach(function (t) {
              return (e = e.set(t, o[t]));
            }),
            t.update("accountIdToSettingsMap", function (t) {
              return t.set(n, e);
            })
          );
        }),
        (n.$AdsSettingsStore$p_19 = function (t, n) {
          var e,
            o =
              (e = this.$AdsSettingsStore$p_1[t]) == null || (e = e[n]) == null
                ? void 0
                : e.loadState;
          return o === r("AdsLoadState_LEGACY").LOADING;
        }),
        (n.$AdsSettingsStore$p_20 = function (t, n) {
          var e;
          this.$AdsSettingsStore$p_2++;
          var o = (e = this.$AdsSettingsStore$p_1[t]) != null ? e : {};
          (this.$AdsSettingsStore$p_1[t] == null &&
            (this.$AdsSettingsStore$p_1[t] = o),
            n.forEach(function (e) {
              o[e] = { loadState: r("AdsLoadState_LEGACY").LOADING };
            }));
        }),
        (n.$AdsSettingsStore$p_17 = function (t, n) {
          var e = this.$AdsSettingsStore$p_1[t];
          e != null && (this.$AdsSettingsStore$p_2++, delete e[n]);
        }),
        (n.$AdsSettingsStore$p_7 = function (t, n, o) {
          return (
            r("AdsSettingsDataDispatcher").updateSettings(n, o),
            this.$AdsSettingsStore$p_18(t, n, o)
          );
        }),
        (n.$AdsSettingsStore$p_21 = function (t, n) {
          var e = this;
          if (
            o("AdsReduceImmutableCPUExperiment").isReduceImmutableCPUEnabled()
          ) {
            var a = this.$AdsSettingsStore$p_22(t, n);
            if (a != null) return a;
          }
          var i = this.getState().accountIdToSettingsMap.get(t);
          if (i == null) {
            var l = n.filter(function (n) {
              return !e.$AdsSettingsStore$p_19(t, n);
            });
            return (
              l.length > 0 &&
                (this.$AdsSettingsStore$p_20(t, l),
                r("AdsSettingsDataDispatcher").loadSettings(t, n)),
              { loadState: r("AdsLoadState_LEGACY").LOADING }
            );
          } else {
            var s = [],
              u = !1,
              c = !1;
            if (
              (n.forEach(function (n) {
                var o,
                  a =
                    (o = e.$AdsSettingsStore$p_1[t]) == null ||
                    (o = o[n]) == null
                      ? void 0
                      : o.loadState;
                !i.has(n) &&
                (!Object.prototype.hasOwnProperty.call(
                  e.$AdsSettingsStore$p_1,
                  t,
                ) ||
                  a == null)
                  ? s.push(n)
                  : i.get(n) === r("AdsLoadState_LEGACY").ERROR
                    ? (u = !0)
                    : Object.prototype.hasOwnProperty.call(
                        e.$AdsSettingsStore$p_1,
                        t,
                      ) &&
                      a === r("AdsLoadState_LEGACY").LOADING &&
                      (c = !0);
              }),
              u)
            )
              return { loadState: r("AdsLoadState_LEGACY").ERROR };
            if (s.length)
              return (
                this.$AdsSettingsStore$p_20(t, s),
                r("AdsSettingsDataDispatcher").loadSettings(t, s),
                { loadState: r("AdsLoadState_LEGACY").LOADING }
              );
            if (c) return { loadState: r("AdsLoadState_LEGACY").LOADING };
            var d = {};
            return (
              n.forEach(function (e) {
                d[e] = i.get(e);
              }),
              d
            );
          }
        }),
        (n.$AdsSettingsStore$p_22 = function (t, n) {
          var e = this,
            o = this.getState().accountIdToSettingsMap,
            a = this.$AdsSettingsStore$p_3.get(t),
            i =
              a != null && a.accountIdToSettingsMap === o
                ? a.settingsObject
                : o.get(t);
          if (i == null) return null;
          if (
            a != null &&
            a.settingsObject === i &&
            a.loadingDataVersion === this.$AdsSettingsStore$p_2
          ) {
            a.accountIdToSettingsMap = o;
            var l = h(a, n);
            if (l != null) return y(n, l);
          }
          var s = [],
            u = n.every(function (n, o) {
              var a,
                l = i.get(n, f);
              return l === f ||
                l === r("AdsLoadState_LEGACY").ERROR ||
                ((a = e.$AdsSettingsStore$p_1[t]) == null || (a = a[n]) == null
                  ? void 0
                  : a.loadState) != null
                ? !1
                : ((s[o] = l), !0);
            });
          return u
            ? (this.$AdsSettingsStore$p_23(t, o, i, n, s), y(n, s))
            : null;
        }),
        (n.$AdsSettingsStore$p_23 = function (t, n, r, o, a) {
          var e = this.$AdsSettingsStore$p_3.get(t);
          if (
            e == null ||
            e.settingsObject !== r ||
            e.loadingDataVersion !== this.$AdsSettingsStore$p_2
          ) {
            if (
              ((e = {
                accountIdToSettingsMap: n,
                entries: [],
                loadingDataVersion: this.$AdsSettingsStore$p_2,
                settingsObject: r,
              }),
              this.$AdsSettingsStore$p_3.delete(t),
              this.$AdsSettingsStore$p_3.size >= _)
            ) {
              var i = this.$AdsSettingsStore$p_3.keys().next().value;
              i != null && this.$AdsSettingsStore$p_3.delete(i);
            }
            this.$AdsSettingsStore$p_3.set(t, e);
          }
          ((e.accountIdToSettingsMap = n),
            e.entries.length >= p && e.entries.shift(),
            e.entries.push({ keys: [].concat(o), values: a }));
        }),
        (n.$AdsSettingsStore$p_14 = function (t, n) {
          var e;
          return this.$AdsSettingsStore$p_7(
            t,
            n.adAccountID,
            ((e = {}), (e.has_used_quick_views_panel = !0), e),
          );
        }),
        (n.$AdsSettingsStore$p_13 = function (t, n) {
          var e,
            r,
            o = n.adAccountID,
            a = n.quickViewID,
            i = (e = this.getRecentlyUsedQuickViews(o)) != null ? e : [],
            l = [].concat(i),
            s = l.indexOf(a);
          return (
            s > -1 && l.splice(s, 1),
            n.removeQuickView !== !0 &&
              (l.unshift(a),
              l.length > this.$AdsSettingsStore$p_24() && l.pop()),
            this.$AdsSettingsStore$p_7(
              t,
              n.adAccountID,
              ((r = {}), (r.recently_used_quick_views = l), r),
            )
          );
        }),
        (n.$AdsSettingsStore$p_24 = function () {
          return c;
        }),
        (n.getByFields = function (t, n) {
          return this.$AdsSettingsStore$p_21(t, Array.from(n));
        }),
        (n.getExportSettings = function (t) {
          var e = [
            "ad_object_export_format",
            "export_deleted_items_with_delivery",
            "export_summary_row",
          ];
          return this.$AdsSettingsStore$p_21(t, e);
        }),
        (n.getRecentlyUsedQuickViews = function (t) {
          var e = ["recently_used_quick_views"];
          return this.$AdsSettingsStore$p_21(t, e).recently_used_quick_views;
        }),
        (n.getHasUsedQuickViewsPanel = function (t) {
          var e = ["has_used_quick_views_panel"];
          return this.$AdsSettingsStore$p_21(t, e).has_used_quick_views_panel;
        }),
        (n.getValueOptimizationColumnSuggestionsState = function (t) {
          var e = ["value_qv_nux_impressions", "value_suggested_column_status"];
          return {
            valueQVNuxImpression: this.$AdsSettingsStore$p_21(t, e)
              .value_qv_nux_impressions,
            valueSuggestedColumnsOptInStatus: this.$AdsSettingsStore$p_21(t, e)
              .value_suggested_column_status,
          };
        }),
        t
      );
    })(r("FluxReduceStore"));
    C.__moduleID = i.id;
    var b = new C(e || (e = r("AdsDataAtom")));
    l.default = b;
  },
  98,
);
