__d(
  "AdsPEColumnsStore",
  [
    "fbt",
    "AdFLEXConfig",
    "AdsAccountStore",
    "AdsAgencyFeeUtils",
    "AdsApplicationUtils",
    "AdsColumnPresetNameByteUtils",
    "AdsCustomPresetLocalStorageUtil",
    "AdsDataAtom",
    "AdsExcelReportRefreshEditReportActionFlux",
    "AdsInsightsAttributionWindows",
    "AdsInsightsChangePageActionFlux",
    "AdsInsightsColumn",
    "AdsInsightsColumnPresetAction",
    "AdsInsightsColumnPresetDataDispatcher",
    "AdsInsightsColumnPresetStoreUtil",
    "AdsInsightsColumnPresetUtil",
    "AdsInsightsColumnUtil",
    "AdsInsightsCreateColumnPresetActionFlux",
    "AdsInsightsCreateColumnPresetSuccessActionFlux",
    "AdsInsightsDeleteColumnPresetActionFlux",
    "AdsInsightsFetchColumnPresetSuccessActionFlux",
    "AdsInsightsFieldDescriptor",
    "AdsInsightsSelectReportSpecActionFlux",
    "AdsInsightsTableAttributionComparisonColumnCollapseDataActionFlux",
    "AdsInsightsTableAttributionComparisonColumnExpandDataActionFlux",
    "AdsInsightsTableChangeColumnsDataActionFlux",
    "AdsInsightsTableComparisonColumnCollapseDataActionFlux",
    "AdsInsightsTableComparisonColumnExpandDataActionFlux",
    "AdsInsightsTableSelectColumnSetDataActionFlux",
    "AdsInsightsUpdateColumnPresetActionFlux",
    "AdsInterfacesLogger",
    "AdsInterfacesRouteUpdateParamsDataActionFlux",
    "AdsMgmtColumnPresetStoreWrapper",
    "AdsMgmtCprComparisonActionFlux",
    "AdsMgmtFlow11_1CustomColumnSaveGatingUtils",
    "AdsNavigationChangeNavigationStateDataActionFlux",
    "AdsPEColumnsStoreCustomPlaceholderMigrationUtils",
    "AdsPEColumnsStoreUtils",
    "AdsPEFluxStatsSetStatRangeActionFlux",
    "AdsPEManageCampaignsConstants",
    "AdsPERouterHelper",
    "AdsPEStatRangeUIStore",
    "AdsReportBuilderCompareAttributionWindowUtils",
    "AdsReportBuilderCustomMetricKey",
    "AdsReportBuilderCustomMetricsListDataProvider",
    "AdsReportBuilderScopeType",
    "AdsSelectorUtils",
    "AdsSettingsAdsSettingsLoadedActionFlux",
    "AdsSettingsStore",
    "AdsTableColumnGroupsSelectors",
    "AdsValidatorTests",
    "FBLogger",
    "FluxStore",
    "adsCreateStoreSelector",
    "adsMgmtColumnIdToType",
    "adsMgmtCprComparisonColumnUtils",
    "adsPENavStateSelector",
    "adsPEObjectTypeSelector",
    "getByPath",
    "getErrorSafe",
    "immutable",
    "justknobx",
    "observeRuntimeType",
    "requireWeak",
    "setImmediate",
    "shallowArrayEqual",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d;
    r("requireWeak")("AdsReportBuilderListStore", function (e) {
      d = e;
    });
    var m = [
        (c = r("AdsInsightsColumn")).RESULTS,
        c.COST_PER_RESULT,
        c.SPEND,
        o("adsMgmtColumnIdToType").forAttributionWindowType(
          c.RESULTS,
          o("AdsInsightsAttributionWindows").getDefault(),
        ),
        o("adsMgmtColumnIdToType").forAttributionWindowType(
          c.COST_PER_RESULT,
          o("AdsInsightsAttributionWindows").getDefault(),
        ),
      ],
      p = (function (t) {
        function n() {
          var e;
          return (
            (e = t.call(this, u || (u = r("AdsDataAtom"))) || this),
            (e.$AdsPEColumnsStore$p_5 = o(
              "adsMgmtCprComparisonColumnUtils",
            ).NO_BENCHMARK_COMPARISONS),
            (e.$AdsPEColumnsStore$p_6 = o(
              "adsMgmtCprComparisonColumnUtils",
            ).DEFAULT_CPR_HISTORICAL_RANGE),
            (e.$AdsPEColumnsStore$p_7 = o(
              "adsMgmtCprComparisonColumnUtils",
            ).DEFAULT_CPR_COLOR_FORMATTING),
            (e.getResolvedSelector = r("adsCreateStoreSelector")(
              [e],
              function () {
                return e.getResolved();
              },
              { name: i.id },
            )),
            (e.$AdsPEColumnsStore$p_3 = {}),
            (e.$AdsPEColumnsStore$p_4 = {}),
            (e.$AdsPEColumnsStore$p_8 = {}),
            (e.$AdsPEColumnsStore$p_9 = r("adsPENavStateSelector")().tool),
            (e.$AdsPEColumnsStore$p_10 = r("adsPENavStateSelector")().section),
            (e.$AdsPEColumnsStore$p_13 = !0),
            (e.$AdsPEColumnsStore$p_14 = !1),
            (e.$AdsPEColumnsStore$p_15 = !1),
            (e.$AdsPEColumnsStore$p_16 = !1),
            e
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.get = function () {
            var e,
              t =
                r("AdFLEXConfig") == null ||
                (e = r("AdFLEXConfig").get()) == null
                  ? void 0
                  : e.defaultColumnPreset;
            if (t != null)
              return r("observeRuntimeType")(t, "AdsPEColumnsStore.get.return");
            var n = this.$AdsPEColumnsStore$p_1,
              a = r("adsPENavStateSelector")().tool;
            return (
              this.$AdsPEColumnsStore$p_9 !== a &&
                (this.$AdsPEColumnsStore$p_9 === "REPORTING" &&
                  o(
                    "AdsPEManageCampaignsConstants",
                  ).MANAGE_CAMPAIGNS_TOOLS.includes(a) &&
                  (this.$AdsPEColumnsStore$p_1 = this.$AdsPEColumnsStore$p_2),
                (this.$AdsPEColumnsStore$p_9 = a)),
              this.$AdsPEColumnsStore$p_1 == null
                ? r("observeRuntimeType")(
                    { preset: o("AdsPEColumnsStoreUtils").getDefaultPreset() },
                    "AdsPEColumnsStore.get.return",
                  )
                : this.$AdsPEColumnsStore$p_1 !== n ||
                    !Array.isArray(this.$AdsPEColumnsStore$p_1.ids)
                  ? r("observeRuntimeType")(
                      babelHelpers.extends({}, this.$AdsPEColumnsStore$p_1),
                      "AdsPEColumnsStore.get.return",
                    )
                  : r("observeRuntimeType")(
                      babelHelpers.extends({}, this.$AdsPEColumnsStore$p_1, {
                        ids: this.$AdsPEColumnsStore$p_19(
                          this.$AdsPEColumnsStore$p_1.ids,
                        ),
                      }),
                      "AdsPEColumnsStore.get.return",
                    )
            );
          }),
          (a.$AdsPEColumnsStore$p_19 = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsPEColumnsStore.#filterColumnIds.ids",
            );
            var e = o("AdsInsightsColumnUtil").getColumnsInOrder(t),
              n =
                !r("AdsAccountStore").getSelectedAccount().isLoading() &&
                !o("AdsAgencyFeeUtils").canSeeAgencyFeeInsightsColumns(
                  r("AdsAccountStore").getSelectedAccount().getValue(),
                );
            return r("observeRuntimeType")(
              e.filter(function (e) {
                return !(
                  e === "undefined" ||
                  (n &&
                    o(
                      "AdsAgencyFeeUtils",
                    ).agencyFeeInsightsColumnsList.includes(e))
                );
              }),
              "AdsPEColumnsStore.#filterColumnIds.return",
            );
          }),
          (a.getResolved = function () {
            var e = this.get();
            return r("observeRuntimeType")(
              r("AdsInsightsColumnPresetStoreUtil").resolve(e),
              "AdsPEColumnsStore.getResolved.return",
            );
          }),
          (a.getBenchmarkDerivedColumnIDsOrNull = function () {
            var e = r("adsPEObjectTypeSelector")();
            return r("observeRuntimeType")(
              r("getByPath")(this.$AdsPEColumnsStore$p_3, [e]),
              "AdsPEColumnsStore.getBenchmarkDerivedColumnIDsOrNull.return",
            );
          }),
          (a.getBenchmarkComparisons = function () {
            return r("observeRuntimeType")(
              this.$AdsPEColumnsStore$p_5,
              "AdsPEColumnsStore.getBenchmarkComparisons.return",
            );
          }),
          (a.getCprHistoricalRange = function () {
            return r("observeRuntimeType")(
              this.$AdsPEColumnsStore$p_6,
              "AdsPEColumnsStore.getCprHistoricalRange.return",
            );
          }),
          (a.getCprColorFormatting = function () {
            return r("observeRuntimeType")(
              this.$AdsPEColumnsStore$p_7,
              "AdsPEColumnsStore.getCprColorFormatting.return",
            );
          }),
          (a.getCollapsedBenchmarkDerivedColumnIDsOrNull = function () {
            var e = r("adsPEObjectTypeSelector")();
            return r("observeRuntimeType")(
              r("getByPath")(this.$AdsPEColumnsStore$p_4, [e]),
              "AdsPEColumnsStore.getCollapsedBenchmarkDerivedColumnIDsOrNull.return",
            );
          }),
          (a.getCompareAttributionWindowsCollapsedColumnIDsOrNull =
            function () {
              var e = r("adsPEObjectTypeSelector")();
              return r("observeRuntimeType")(
                r("getByPath")(this.$AdsPEColumnsStore$p_8, [e]),
                "AdsPEColumnsStore.getCompareAttributionWindowsCollapsedColumnIDsOrNull.return",
              );
            }),
          (a.hasUserBeenColumnPresetDefaulted = function () {
            return r("observeRuntimeType")(
              this.$AdsPEColumnsStore$p_14,
              "AdsPEColumnsStore.hasUserBeenColumnPresetDefaulted.return",
            );
          }),
          (a.__getActionTypes = function () {
            return r("observeRuntimeType")(
              [
                o("AdsExcelReportRefreshEditReportActionFlux").actionType,
                o("AdsInsightsChangePageActionFlux").actionType,
                o("AdsInsightsCreateColumnPresetActionFlux").actionType,
                o("AdsInsightsCreateColumnPresetSuccessActionFlux").actionType,
                o("AdsInsightsDeleteColumnPresetActionFlux").actionType,
                o("AdsInsightsFetchColumnPresetSuccessActionFlux").actionType,
                o("AdsInsightsSelectReportSpecActionFlux").actionType,
                o("AdsInsightsTableChangeColumnsDataActionFlux").actionType,
                o("AdsInsightsTableComparisonColumnCollapseDataActionFlux")
                  .actionType,
                o("AdsInsightsTableComparisonColumnExpandDataActionFlux")
                  .actionType,
                o("AdsInsightsTableSelectColumnSetDataActionFlux").actionType,
                o("AdsInterfacesRouteUpdateParamsDataActionFlux").actionType,
                o("AdsMgmtCprComparisonActionFlux").actionType,
                o("AdsNavigationChangeNavigationStateDataActionFlux")
                  .actionType,
                o("AdsPEFluxStatsSetStatRangeActionFlux").actionType,
                o("AdsSettingsAdsSettingsLoadedActionFlux").actionType,
                o(
                  "AdsInsightsTableAttributionComparisonColumnCollapseDataActionFlux",
                ).actionType,
                o(
                  "AdsInsightsTableAttributionComparisonColumnExpandDataActionFlux",
                ).actionType,
                r("AdsInsightsUpdateColumnPresetActionFlux").actionType,
              ],
              "AdsPEColumnsStore.__getActionTypes.return",
            );
          }),
          (a.__getDependencyStores = function () {
            return r("observeRuntimeType")(
              [r("AdsSettingsStore")]
                .concat(
                  r("AdsMgmtColumnPresetStoreWrapper").getStores(),
                  [
                    r(
                      "AdsReportBuilderCustomMetricsListDataProvider",
                    ).toFluxStore(),
                  ],
                  r("adsPENavStateSelector").getStores(),
                )
                .filter(Boolean),
              "AdsPEColumnsStore.__getDependencyStores.return",
            );
          }),
          (a.$AdsPEColumnsStore$p_20 = function () {
            (u || (u = r("AdsDataAtom"))).waitFor(
              r("AdsMgmtColumnPresetStoreWrapper")
                .getStores()
                .map(function (e) {
                  return e.getDispatchToken();
                }),
            );
          }),
          (a.$AdsPEColumnsStore$p_21 = function (t) {
            (r("observeRuntimeType")(
              t,
              "AdsPEColumnsStore.#handleRouteUpdateParams.data",
            ),
              this.$AdsPEColumnsStore$p_20());
            var e = t.changedParamKeys,
              n = t.params;
            if (e.tool === !0 && n.tool === "REPORTING") {
              ((this.$AdsPEColumnsStore$p_2 = this.$AdsPEColumnsStore$p_1),
                this.__emitChange());
              return;
            }
            if (
              (((o(
                "AdsPEManageCampaignsConstants",
              ).MANAGE_CAMPAIGNS_TOOLS.includes(this.$AdsPEColumnsStore$p_9) &&
                this.$AdsPEColumnsStore$p_10 === "CREATIVES") ||
                this.$AdsPEColumnsStore$p_9 === "CREATIVE_REPORTING") &&
                d &&
                (u || (u = r("AdsDataAtom"))).waitFor([d.getDispatchToken()]),
              e.columns && n.columns)
            ) {
              var a,
                i = o("AdsInsightsColumnUtil").sanitizeColumnIDs(n.columns);
              ((this.$AdsPEColumnsStore$p_1 = babelHelpers.extends(
                {},
                this.$AdsPEColumnsStore$p_1,
                { ids: this.$AdsPEColumnsStore$p_22(i), preset: void 0 },
              )),
                ((a = this.get()) != null && a.attributionWindows) ||
                  (this.$AdsPEColumnsStore$p_1 = babelHelpers.extends(
                    {},
                    this.$AdsPEColumnsStore$p_1,
                    {
                      attributionWindows: o(
                        "AdsInsightsAttributionWindows",
                      ).getDefaultWindows(),
                    },
                  )),
                this.__emitChange());
            }
            (e.attribution_windows &&
              n.attribution_windows &&
              this.$AdsPEColumnsStore$p_1 &&
              this.$AdsPEColumnsStore$p_1.ids &&
              ((this.$AdsPEColumnsStore$p_1 = babelHelpers.extends(
                {},
                this.$AdsPEColumnsStore$p_1,
                {
                  attributionWindows: n.attribution_windows.filter(
                    function (e) {
                      return o(
                        "AdsInsightsAttributionWindows",
                      ).SUPPORTED_ATTRIBUTION_WINDOWS.includes(e);
                    },
                  ),
                },
              )),
              this.__emitChange()),
              e.column_preset &&
                n.column_preset &&
                (e.attribution_windows && n.attribution_windows
                  ? this.$AdsPEColumnsStore$p_23(
                      n.column_preset,
                      null,
                      n.attribution_windows,
                    )
                  : this.$AdsPEColumnsStore$p_23(n.column_preset),
                this.__emitChange()));
          }),
          (a.__onDispatch = function (n) {
            r("observeRuntimeType")(
              n,
              "AdsPEColumnsStore.__onDispatch.payload",
            );
            var t = n.action;
            ((u || (u = r("AdsDataAtom"))).waitFor([
              r("AdsSettingsStore").getDispatchToken(),
              r("AdsAccountStore").getDispatchToken(),
            ]),
              this.$AdsPEColumnsStore$p_16 &&
                !this.$AdsPEColumnsStore$p_15 &&
                r("AdsAccountStore")
                  .getSelectedAccount()
                  .hasValueWithoutError() &&
                o(
                  "AdsMgmtFlow11_1CustomColumnSaveGatingUtils",
                ).getIsAccountInFlow11_1CustomColumnSaveWithoutExposure() &&
                ((this.$AdsPEColumnsStore$p_16 = !1),
                this.$AdsPEColumnsStore$p_24()),
              this.$AdsPEColumnsStore$p_25(),
              (e || (e = o("AdsSelectorUtils"))).hasAnyStoreChanged([
                r("adsPENavStateSelector"),
              ]) &&
                ((this.$AdsPEColumnsStore$p_9 = r(
                  "adsPENavStateSelector",
                )().tool),
                (this.$AdsPEColumnsStore$p_10 = r(
                  "adsPENavStateSelector",
                )().section)));
            e: {
              var a = t;
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsSettingsAdsSettingsLoadedActionFlux").actionType
              ) {
                var i,
                  l,
                  s = a;
                this.$AdsPEColumnsStore$p_20();
                var c = r("AdsPERouterHelper")
                    .getRouteBuilder()
                    .getCurrentParams(),
                  d = !!c.column_preset || !!c.columns,
                  m = r("justknobx")._("4269");
                if (!this.$AdsPEColumnsStore$p_1 || !d) {
                  var p = this.$AdsPEColumnsStore$p_26(s),
                    _ = p.defaultBuiltInPreset,
                    f = p.defaultColumnPreset,
                    g = f != null ? f : _,
                    h = this.$AdsPEColumnsStore$p_27(g, m);
                  if (h) return;
                } else if (
                  m &&
                  (c == null ? void 0 : c.column_preset) ===
                    "CUSTOM_PLACEHOLDER" &&
                  !(
                    Array.isArray(
                      (i = this.$AdsPEColumnsStore$p_1) == null
                        ? void 0
                        : i.ids,
                    ) &&
                    ((l = this.$AdsPEColumnsStore$p_1) == null
                      ? void 0
                      : l.ids.length) > 0
                  )
                ) {
                  this.$AdsPEColumnsStore$p_28();
                  return;
                }
                if (
                  this.$AdsPEColumnsStore$p_13 &&
                  this.$AdsPEColumnsStore$p_9 === "MANAGE_ADS" &&
                  c.comparison_date
                ) {
                  var y;
                  ((this.$AdsPEColumnsStore$p_13 = !1),
                    r("AdsInterfacesLogger").log({
                      eventName: "ads_manager_date_time_picker_compare_v2",
                      data:
                        ((y = {}),
                        (y.status = !0),
                        (y.event_source = "am_initial_load"),
                        y),
                    }),
                    this.$AdsPEColumnsStore$p_29(),
                    this.__emitChange());
                }
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsInsightsCreateColumnPresetActionFlux").actionType &&
                "columnPreset" in a
              ) {
                var C = a.columnPreset;
                (o(
                  "AdsMgmtFlow11_1CustomColumnSaveGatingUtils",
                ).getIsAccountInFlow11_1CustomColumnSaveWithoutExposure() &&
                  this.$AdsPEColumnsStore$p_20(),
                  this.$AdsPEColumnsStore$p_17 !== C.id &&
                    (this.$AdsPEColumnsStore$p_1 = { preset: C.id }),
                  this.__emitChange());
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  r("AdsInsightsUpdateColumnPresetActionFlux").actionType &&
                "columnPreset" in a
              ) {
                var b = a.columnPreset;
                (o(
                  "AdsMgmtFlow11_1CustomColumnSaveGatingUtils",
                ).getIsAccountInFlow11_1CustomColumnSaveWithoutExposure() &&
                  this.$AdsPEColumnsStore$p_20(),
                  (this.$AdsPEColumnsStore$p_1 = { preset: b.id }),
                  this.__emitChange());
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsInsightsTableSelectColumnSetDataActionFlux")
                    .actionType &&
                "columnSetID" in a
              ) {
                var v = a.columnSetID;
                ((this.$AdsPEColumnsStore$p_1 = { preset: v }),
                  this.__emitChange());
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsInsightsSelectReportSpecActionFlux").actionType &&
                "id" in a
              ) {
                var S = a.id;
                if (o("AdsApplicationUtils").isFAME()) {
                  var R;
                  if (
                    (r("requireWeak")(
                      "adsInsightsSavedReportSelector",
                      function (e) {
                        R = e;
                      },
                    ),
                    R)
                  ) {
                    var L = R(S);
                    (this.$AdsPEColumnsStore$p_30(L.viewSpec),
                      this.__emitChange());
                  }
                }
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsExcelReportRefreshEditReportActionFlux").actionType &&
                "viewSpec" in a
              ) {
                var E = a.viewSpec;
                (this.$AdsPEColumnsStore$p_30(E), this.__emitChange());
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsInsightsCreateColumnPresetSuccessActionFlux")
                    .actionType &&
                "oldID" in a &&
                "newID" in a
              ) {
                var k = a.oldID,
                  I = a.newID;
                this.$AdsPEColumnsStore$p_31(k, I);
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsInsightsTableChangeColumnsDataActionFlux").actionType &&
                "columnIDs" in a &&
                "attributionWindows" in a
              ) {
                var T = a.columnIDs,
                  D = a.attributionWindows;
                ((this.$AdsPEColumnsStore$p_1 = {
                  ids: T,
                  attributionWindows: D,
                }),
                  this.__emitChange());
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type === o("AdsInsightsChangePageActionFlux").actionType &&
                "view" in a
              ) {
                var x = a.view;
                (this.$AdsPEColumnsStore$p_30(x),
                  this.$AdsPEColumnsStore$p_29(),
                  this.__emitChange());
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsNavigationChangeNavigationStateDataActionFlux")
                    .actionType
              ) {
                (this.$AdsPEColumnsStore$p_29(), this.__emitChange());
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsInsightsTableComparisonColumnCollapseDataActionFlux")
                    .actionType &&
                "derivedColumnID" in a
              ) {
                var $ = a.derivedColumnID,
                  P = a;
                (this.$AdsPEColumnsStore$p_32($, !1, P.shouldTrackCollapsed),
                  this.__emitChange());
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type === o("AdsMgmtCprComparisonActionFlux").actionType
              ) {
                var N = a,
                  M = N.comparison;
                if (M !== void 0) {
                  var w;
                  this.$AdsPEColumnsStore$p_5 = o(
                    "adsMgmtCprComparisonColumnUtils",
                  ).setBenchmarkComparison(
                    this.$AdsPEColumnsStore$p_5,
                    (w = N.columns) != null
                      ? w
                      : M == null
                        ? Object.keys(this.$AdsPEColumnsStore$p_5)
                        : o(
                            "adsMgmtCprComparisonColumnUtils",
                          ).getBenchmarkColumns(M),
                    M,
                  );
                }
                (N.historicalRange != null &&
                  (this.$AdsPEColumnsStore$p_6 = N.historicalRange),
                  N.colorFormatting != null &&
                    (this.$AdsPEColumnsStore$p_7 = N.colorFormatting),
                  this.__emitChange());
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsInsightsTableComparisonColumnExpandDataActionFlux")
                    .actionType &&
                "derivedColumnID" in a
              ) {
                var A = a.derivedColumnID,
                  F = a;
                (this.$AdsPEColumnsStore$p_32(A, !0, F.shouldTrackCollapsed),
                  this.__emitChange());
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o(
                    "AdsInsightsTableAttributionComparisonColumnCollapseDataActionFlux",
                  ).actionType &&
                "derivedColumnID" in a
              ) {
                var O = a.derivedColumnID;
                (this.$AdsPEColumnsStore$p_33(O, !1), this.__emitChange());
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o(
                    "AdsInsightsTableAttributionComparisonColumnExpandDataActionFlux",
                  ).actionType &&
                "derivedColumnID" in a
              ) {
                var B = a.derivedColumnID;
                (this.$AdsPEColumnsStore$p_33(B, !0), this.__emitChange());
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type === o("AdsPEFluxStatsSetStatRangeActionFlux").actionType
              ) {
                (this.$AdsPEColumnsStore$p_29(), this.__emitChange());
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsInterfacesRouteUpdateParamsDataActionFlux")
                    .actionType &&
                "data" in a
              ) {
                var W = a.data;
                this.$AdsPEColumnsStore$p_21(W);
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsInsightsFetchColumnPresetSuccessActionFlux")
                    .actionType &&
                "columnPresets" in a
              ) {
                var q = a.columnPresets;
                (this.$AdsPEColumnsStore$p_34(q),
                  this.$AdsPEColumnsStore$p_18 != null
                    ? this.$AdsPEColumnsStore$p_35()
                    : !this.$AdsPEColumnsStore$p_15 &&
                      o(
                        "AdsMgmtFlow11_1CustomColumnSaveGatingUtils",
                      ).getIsAccountInFlow11_1CustomColumnSaveWithoutExposure() &&
                      this.$AdsPEColumnsStore$p_24());
                break e;
              }
              return;
            }
          }),
          (a.$AdsPEColumnsStore$p_34 = function (t) {
            if (
              (r("observeRuntimeType")(
                t,
                "AdsPEColumnsStore.#handleColumnPresetsLoaded.columnPresets",
              ),
              this.$AdsPEColumnsStore$p_11 != null)
            ) {
              var e = this.$AdsPEColumnsStore$p_11,
                n;
              (t &&
              t.some(function (t) {
                return t.id === e;
              })
                ? (n = e)
                : ((n = o("AdsPEColumnsStoreUtils").getDefaultPreset()),
                  o("AdsPEColumnsStoreUtils").updateUrlPreset(n)),
                (this.$AdsPEColumnsStore$p_1 = babelHelpers.extends(
                  {},
                  this.$AdsPEColumnsStore$p_1,
                  { preset: n },
                )),
                (this.$AdsPEColumnsStore$p_11 = null),
                this.__emitChange());
            }
          }),
          (a.$AdsPEColumnsStore$p_25 = function () {
            var e;
            if (
              r("AdsReportBuilderCustomMetricsListDataProvider")
                .toFluxStore()
                .hasChanged()
            ) {
              var t =
                (e = this.$AdsPEColumnsStore$p_1) == null ? void 0 : e.ids;
              if (!(t == null || !this.$AdsPEColumnsStore$p_36(t))) {
                var n = this.$AdsPEColumnsStore$p_22(t);
                r("shallowArrayEqual")(n, t) ||
                  r("setImmediate")(function () {
                    r("AdsPERouterHelper")
                      .getRouteBuilder()
                      .addColumnIDs(n)
                      .navigate();
                  });
              }
            }
          }),
          (a.$AdsPEColumnsStore$p_22 = function (t) {
            if (
              (r("observeRuntimeType")(
                t,
                "AdsPEColumnsStore.#removeInvalidCustomMetricsColumns.columnIDs",
              ),
              this.$AdsPEColumnsStore$p_36(t))
            ) {
              var e = new (r("AdsReportBuilderCustomMetricKey"))({
                  scopeType: r("AdsReportBuilderScopeType").ACCOUNT,
                  scopeID: r("AdsAccountStore").getSelectedAccountIDX(),
                }),
                n = r("AdsReportBuilderCustomMetricsListDataProvider")(),
                a = n.get(e);
              if (a.hasValue()) {
                var i = a.getValueEnforcing();
                return r("observeRuntimeType")(
                  t.filter(function (e) {
                    var t = o("AdsInsightsFieldDescriptor").get(e),
                      n = t.customMetricID;
                    return n != null ? i.has(n) : !0;
                  }),
                  "AdsPEColumnsStore.#removeInvalidCustomMetricsColumns.return",
                );
              }
            }
            return r("observeRuntimeType")(
              t,
              "AdsPEColumnsStore.#removeInvalidCustomMetricsColumns.return",
            );
          }),
          (a.$AdsPEColumnsStore$p_29 = function () {
            var e,
              t = [r("AdsPEStatRangeUIStore")]
                .concat(r("adsPEObjectTypeSelector").getStores())
                .map(function (e) {
                  return e.getDispatchToken();
                });
            (u || (u = r("AdsDataAtom"))).waitFor(t);
            var n = r("adsPEObjectTypeSelector")(),
              a = r("AdsPEStatRangeUIStore").getComparisonOrNull();
            (!a &&
              this.$AdsPEColumnsStore$p_3[n] &&
              (this.$AdsPEColumnsStore$p_3[n] = r("immutable").Set()),
              a &&
                o(
                  "AdsReportBuilderCompareAttributionWindowUtils",
                ).hasNonDefaultAttributionWindows(
                  (e = this.get()) == null ? void 0 : e.attributionWindows,
                ) &&
                (this.$AdsPEColumnsStore$p_1 = babelHelpers.extends(
                  {},
                  this.$AdsPEColumnsStore$p_1,
                  {
                    attributionWindows: o(
                      "AdsInsightsAttributionWindows",
                    ).getDefaultWindows(),
                  },
                )),
              this.$AdsPEColumnsStore$p_9 === "MANAGE_ADS" &&
                (a
                  ? this.$AdsPEColumnsStore$p_37()
                  : (this.$AdsPEColumnsStore$p_4[n] = r("immutable").Set())));
          }),
          (a.$AdsPEColumnsStore$p_37 = function () {
            var e = this,
              t =
                this.getCollapsedBenchmarkDerivedColumnIDsOrNull() ||
                r("immutable").Set(),
              n = r("AdsTableColumnGroupsSelectors")
                .columnGroupsSpecSelector()
                .map(function (e) {
                  return e.columnGroup;
                }),
              a = m
                .map(function (r) {
                  return n && n.includes(r) && !t.has(r)
                    ? (e.$AdsPEColumnsStore$p_32(r, !0), r)
                    : null;
                })
                .filter(Boolean);
            if (a.length === 0)
              for (var i = 2; i < n.length; i++) {
                var l = n[i],
                  s = o("AdsInsightsColumnUtil").getDerivedColumnConfig(l);
                if (s != null && s.supportBenchmark) {
                  t.has(l) || (this.$AdsPEColumnsStore$p_32(l, !0), a.push(l));
                  break;
                }
              }
            if (a.length > 0) {
              var u;
              r("AdsInterfacesLogger").log({
                eventName: "insights_table_comparison_column_expand",
                data:
                  ((u = {}),
                  (u.event_source = "auto_expand"),
                  (u.current_insights_table_comparison_columns = a),
                  u),
              });
            }
          }),
          (a.$AdsPEColumnsStore$p_32 = function (t, n, o) {
            (o === void 0 && (o = !0),
              r("observeRuntimeType")(
                t,
                "AdsPEColumnsStore.#setComparisonColumnState.derivedColumnID",
              ),
              r("observeRuntimeType")(
                n,
                "AdsPEColumnsStore.#setComparisonColumnState.isExpanded",
              ),
              r("observeRuntimeType")(
                o,
                "AdsPEColumnsStore.#setComparisonColumnState.shouldTrackCollapsed",
              ));
            var e = r("adsPEObjectTypeSelector")(),
              a =
                this.getBenchmarkDerivedColumnIDsOrNull() ||
                r("immutable").Set();
            if (
              ((this.$AdsPEColumnsStore$p_3[e] = n ? a.add(t) : a.remove(t)),
              o && this.$AdsPEColumnsStore$p_9 === "MANAGE_ADS")
            ) {
              var i =
                this.getCollapsedBenchmarkDerivedColumnIDsOrNull() ||
                r("immutable").Set();
              this.$AdsPEColumnsStore$p_4[e] = n ? i.remove(t) : i.add(t);
            }
          }),
          (a.$AdsPEColumnsStore$p_33 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsPEColumnsStore.#setAttributionWindowsComparisonColumnState.derivedColumnID",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEColumnsStore.#setAttributionWindowsComparisonColumnState.isExpanded",
              ));
            var e = r("adsPEObjectTypeSelector")(),
              o =
                this.getCompareAttributionWindowsCollapsedColumnIDsOrNull() ||
                r("immutable").Set();
            this.$AdsPEColumnsStore$p_8[e] = n ? o.remove(t) : o.add(t);
          }),
          (a.$AdsPEColumnsStore$p_31 = function (t, n) {
            (r("observeRuntimeType")(t, "AdsPEColumnsStore.#created.oldID"),
              r("observeRuntimeType")(n, "AdsPEColumnsStore.#created.newID"),
              this.get().preset === t &&
                ((this.$AdsPEColumnsStore$p_1 = { preset: n }),
                (this.$AdsPEColumnsStore$p_12 = n),
                o("AdsPEColumnsStoreUtils").updateUrlPreset(n)),
              this.$AdsPEColumnsStore$p_17 === t &&
                ((this.$AdsPEColumnsStore$p_17 = null),
                r(
                  "AdsCustomPresetLocalStorageUtil",
                ).updateCustomPresetMetricsLocalStorage([])),
              this.__emitChange());
          }),
          (a.$AdsPEColumnsStore$p_30 = function (t) {
            (r("observeRuntimeType")(t, "AdsPEColumnsStore.#setFromView.view"),
              (this.$AdsPEColumnsStore$p_1 = babelHelpers.extends(
                {},
                t.columns,
              )));
          }),
          (a.$AdsPEColumnsStore$p_36 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEColumnsStore.#hasCustomMetricsColumns.columnIDs",
              ),
              r("observeRuntimeType")(
                t.some(function (e) {
                  return (
                    o("AdsInsightsFieldDescriptor").get(e).customMetricID !=
                    null
                  );
                }),
                "AdsPEColumnsStore.#hasCustomMetricsColumns.return",
              )
            );
          }),
          (a.$AdsPEColumnsStore$p_23 = function (t, n, a, i) {
            var e;
            ((e = r("observeRuntimeType"))(
              t,
              "AdsPEColumnsStore.#updateColumnPreset.columnPreset",
            ),
              e(n, "AdsPEColumnsStore.#updateColumnPreset.navSource"),
              e(
                a,
                "AdsPEColumnsStore.#updateColumnPreset.compareAttributionWindows",
              ),
              e(
                i,
                "AdsPEColumnsStore.#updateColumnPreset.shouldOverrideDefaultPreset",
              ));
            var l = this.$AdsPEColumnsStore$p_12;
            this.$AdsPEColumnsStore$p_12 = null;
            var s = { attributionWindows: a };
            if (
              (i === !0 &&
                ((this.$AdsPEColumnsStore$p_1 = babelHelpers.extends(
                  { preset: t },
                  s,
                )),
                o("AdsPEColumnsStoreUtils").updateUrlPreset(t, n)),
              o("AdsValidatorTests").isFBIDString(t).isValid)
            ) {
              var u,
                c = r("AdsAccountStore").getSelectedAccountIDX();
              if (
                t === l &&
                ((u = this.$AdsPEColumnsStore$p_1) == null
                  ? void 0
                  : u.preset) === t &&
                r("justknobx")._("7752") &&
                r("AdsMgmtColumnPresetStoreWrapper")
                  .getColumnPresetsOrEmpty(c)
                  .some(function (e) {
                    return e.id === t;
                  })
              ) {
                this.$AdsPEColumnsStore$p_11 = null;
                return;
              }
              (o("AdsInsightsColumnPresetDataDispatcher").loadColumnPresets(c),
                (this.$AdsPEColumnsStore$p_11 = t));
            } else if (
              o("AdsInsightsColumnPresetUtil").isBuiltinID(t) &&
              r("AdsMgmtColumnPresetStoreWrapper").getBuiltinOrNull(t) != null
            )
              ((this.$AdsPEColumnsStore$p_1 = babelHelpers.extends(
                { preset: t },
                s,
              )),
                this.__emitChange());
            else {
              var d = o("AdsPEColumnsStoreUtils").getDefaultPreset();
              ((this.$AdsPEColumnsStore$p_1 = babelHelpers.extends(
                { preset: d },
                s,
              )),
                o("AdsPEColumnsStoreUtils").updateUrlPreset(d, n));
            }
          }),
          (a.$AdsPEColumnsStore$p_38 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEColumnsStore.#getDefaultColumnPresetsFromAction.action",
              ),
              r("observeRuntimeType")(
                {
                  defaultColumnPreset: r("getByPath")(t, [
                    "data",
                    "settings",
                    "default_column_preset",
                    "id",
                  ]),
                  defaultBuiltInPreset: r("getByPath")(t, [
                    "data",
                    "settings",
                    "default_builtin_column_preset",
                  ]),
                },
                "AdsPEColumnsStore.#getDefaultColumnPresetsFromAction.return",
              )
            );
          }),
          (a.$AdsPEColumnsStore$p_26 = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsPEColumnsStore.#getDefaultColumnPresetSettings.action",
            );
            try {
              var e,
                n = r("AdsAccountStore").getSelectedAccountIDX(),
                o = r("AdsSettingsStore").getByFields(n, [
                  "default_column_preset",
                  "default_builtin_column_preset",
                ]);
              return r("observeRuntimeType")(
                {
                  defaultColumnPreset:
                    (e = o.default_column_preset) == null ? void 0 : e.id,
                  defaultBuiltInPreset: o.default_builtin_column_preset,
                },
                "AdsPEColumnsStore.#getDefaultColumnPresetSettings.return",
              );
            } catch (e) {
              var a = r("getErrorSafe")(e);
              return (
                r("FBLogger")("ads_pe_columns_store")
                  .catching(a)
                  .mustfix("Error fetching default column preset settings"),
                r("observeRuntimeType")(
                  this.$AdsPEColumnsStore$p_38(t),
                  "AdsPEColumnsStore.#getDefaultColumnPresetSettings.return",
                )
              );
            }
          }),
          (a.$AdsPEColumnsStore$p_28 = function () {
            var e = r(
              "AdsCustomPresetLocalStorageUtil",
            ).getCustomPresetMetricsLocalStorage();
            if (Array.isArray(e) && e.length > 0) {
              if (
                ((this.$AdsPEColumnsStore$p_1 = {
                  ids: e,
                  attributionWindows: o(
                    "AdsInsightsAttributionWindows",
                  ).getDefaultWindows(),
                  preset: void 0,
                }),
                this.__emitChange(),
                o(
                  "AdsMgmtFlow11_1CustomColumnSaveGatingUtils",
                ).getIsAccountInFlow11_1CustomColumnSaveWithoutExposure())
              ) {
                var t = r("AdsAccountStore").getSelectedAccount();
                if (t.hasValueWithoutError()) {
                  var n,
                    a = t.getValueEnforcing(),
                    i =
                      a == null || (n = a.user_settings) == null
                        ? void 0
                        : n.id;
                  if (i != null) {
                    var l = o(
                        "AdsInsightsAttributionWindows",
                      ).getDefaultWindows(),
                      s = r("AdsMgmtColumnPresetStoreWrapper").findByContent(
                        a.account_id,
                        e,
                        l,
                        !1,
                      );
                    s != null
                      ? (r(
                          "AdsCustomPresetLocalStorageUtil",
                        ).updateCustomPresetMetricsLocalStorage([]),
                        (this.$AdsPEColumnsStore$p_15 = !0))
                      : ((this.$AdsPEColumnsStore$p_18 = {
                          accountID: a.account_id,
                          attributionWindows: l,
                          columnIDs: e,
                          shouldSaveAsDefault: !0,
                          userSettingsID: i,
                        }),
                        this.$AdsPEColumnsStore$p_35());
                  }
                }
              }
            } else
              (this.$AdsPEColumnsStore$p_23(
                "PERFORMANCE",
                "user_settings_loaded",
                void 0,
                !0,
              ),
                this.__emitChange());
          }),
          (a.$AdsPEColumnsStore$p_35 = function () {
            var e = this,
              t = this.$AdsPEColumnsStore$p_18;
            t != null &&
              r("setImmediate")(function () {
                if (e.$AdsPEColumnsStore$p_18 != null)
                  try {
                    var n = r(
                      "AdsMgmtColumnPresetStoreWrapper",
                    ).makeTemporaryID();
                    ((e.$AdsPEColumnsStore$p_17 = n),
                      r("AdsInsightsColumnPresetAction").create({
                        accountID: t.accountID,
                        attributionWindows: t.attributionWindows,
                        columnIDs: t.columnIDs,
                        id: n,
                        name: o(
                          "AdsColumnPresetNameByteUtils",
                        ).truncateToMaxBytes(String(s._(/*BTDS*/ "")), 50),
                        shouldSaveAsDefault: t.shouldSaveAsDefault,
                        userSettingsID: t.userSettingsID,
                      }),
                      (e.$AdsPEColumnsStore$p_18 = null),
                      (e.$AdsPEColumnsStore$p_15 = !0));
                  } catch (e) {
                    r("FBLogger")("ads_pe_columns_store")
                      .catching(r("getErrorSafe")(e))
                      .warn("Failed to auto-migrate CUSTOM_PLACEHOLDER preset");
                  }
              });
          }),
          (a.$AdsPEColumnsStore$p_24 = function () {
            var e,
              t,
              n = r("AdsAccountStore").getSelectedAccount();
            if (!n.hasValueWithoutError()) {
              this.$AdsPEColumnsStore$p_16 = !0;
              return;
            }
            var a = n.getValueEnforcing(),
              i = a == null || (e = a.user_settings) == null ? void 0 : e.id;
            if (i != null) {
              var l = o("AdsInsightsAttributionWindows").getDefaultWindows(),
                s = o(
                  "AdsPEColumnsStoreCustomPlaceholderMigrationUtils",
                ).getCustomPlaceholderMigrationAction(
                  a.account_id,
                  l,
                  (t = this.$AdsPEColumnsStore$p_1) == null ? void 0 : t.preset,
                );
              if (s.type === "already_migrated") {
                this.$AdsPEColumnsStore$p_15 = !0;
                return;
              }
              s.type !== "skip" &&
                (s.shouldSaveAsDefault &&
                  ((this.$AdsPEColumnsStore$p_1 = {
                    ids: s.columnIDs,
                    attributionWindows: l,
                    preset: void 0,
                  }),
                  this.__emitChange()),
                (this.$AdsPEColumnsStore$p_18 = {
                  accountID: a.account_id,
                  attributionWindows: l,
                  columnIDs: s.columnIDs,
                  shouldSaveAsDefault: s.shouldSaveAsDefault,
                  userSettingsID: i,
                }),
                this.$AdsPEColumnsStore$p_35());
            }
          }),
          (a.$AdsPEColumnsStore$p_27 = function (t, n) {
            if (
              (r("observeRuntimeType")(
                t,
                "AdsPEColumnsStore.#handleUserSettingsColumnLoad.loadedUserSettingColumnSet",
              ),
              r("observeRuntimeType")(
                n,
                "AdsPEColumnsStore.#handleUserSettingsColumnLoad.shouldUseCustomPlaceholderPresetFix",
              ),
              t != null)
            ) {
              if (n && t === "CUSTOM_PLACEHOLDER")
                return (this.$AdsPEColumnsStore$p_28(), !0);
              (this.$AdsPEColumnsStore$p_23(t, "user_settings_loaded"),
                this.__emitChange());
            } else
              (o("AdsInsightsColumnPresetUtil").getDefault(!0),
                (this.$AdsPEColumnsStore$p_14 = !0));
            return !1;
          }),
          n
        );
      })(r("FluxStore"));
    p.__moduleID = i.id;
    var _ = new p();
    l.default = _;
  },
  226,
);
