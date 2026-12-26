__d(
  "AdsInsightsViewSpecStoreUtil",
  [
    "AdsInsightsAttributionWindows",
    "AdsInsightsColumnPresetStoreUtil",
    "AdsInsightsColumnPresetUtil",
    "AdsInsightsColumnUtil",
    "AdsInsightsFields",
    "AdsInsightsFilter",
    "AdsInsightsTimeRange",
    "AdsInsightsTimeRangeConfig",
    "AdsInsightsViewSpecUtil",
    "AdsLoadState_LEGACY",
    "AdsObjectTypes",
    "AdsSettingsDataLoader",
    "AdsSettingsStore",
    "StrSet",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        toInsightsEdgeQueryForExport: function (t) {
          r("observeRuntimeType")(
            t,
            "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.toInsightsEdgeQueryForExport.view",
          );
          var e = t.columns,
            n = t.sort,
            a = t.timeRange,
            i = t.breakdowns,
            l = t.filter,
            s = t.objectType,
            u = r("AdsInsightsColumnPresetStoreUtil").resolve(
              e,
              !1,
              t.attributionWindows,
            ),
            c = u.attributionWindows,
            d = u.ids,
            m = c.filter(
              o("AdsInsightsAttributionWindows").isSupportedForExport,
            ),
            p = o("AdsInsightsColumnUtil").getFieldsForExport(d, m, s, i);
          i.includes("action_carousel_card_name") &&
            (p = p.filter(function (e) {
              return (
                e !== "action_carousel_card_name" &&
                e !== "action_carousel_card_id" &&
                e !== "cost_per_action_type"
              );
            }));
          var _ = o("AdsInsightsFields").getAPIPropsMulti(p),
            f = _.actionTypes,
            g = _.apiFields;
          t.objectType === r("AdsObjectTypes").CREATIVE &&
            ((i = ["creative_fingerprint"]),
            (l = [
              {
                field: o("AdsInsightsFilter").fieldToUseFilterObjectType(
                  r("AdsObjectTypes").ACCOUNT,
                  "creative_fingerprint",
                ),
                operator: "NOT_IN",
                value: ["Unknown"],
              },
            ]),
            (s = r("AdsObjectTypes").ACCOUNT));
          var h = new (r("StrSet"))(Object.values(f).flat()).toArray();
          return r("observeRuntimeType")(
            {
              actionTypes: h,
              apiFields: g,
              attributionWindows: m,
              breakdowns: i,
              customTimeBreakdown: void 0,
              filter: l,
              objectType: s,
              sort: n,
              timeRange: a,
            },
            "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.toInsightsEdgeQueryForExport.return",
          );
        },
        resolveColumnPreset: function (t) {
          r("observeRuntimeType")(
            t,
            "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.resolveColumnPreset.view",
          );
          var e = r("AdsInsightsColumnPresetStoreUtil").resolve(t.columns),
            n = { attributionWindows: e.attributionWindows, ids: e.ids };
          return r("observeRuntimeType")(
            t.set({ columns: n }),
            "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.resolveColumnPreset.return",
          );
        },
        getUserSettingsView: function (t, n, a) {
          var e;
          return (
            (e = r("observeRuntimeType"))(
              t,
              "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsView.accountID",
            ),
            e(
              n,
              "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsView.objectType",
            ),
            e(
              a,
              "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsView.idClause",
            ),
            e(
              o("AdsInsightsViewSpecUtil")
                .getDefault(n, a)
                .set({
                  columns: { preset: s.getUserSettingsColumnSetID(t) },
                  timeRange: s.getUserSettingsTimeRange(t),
                }),
              "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsView.return",
            )
          );
        },
        getUserSettingsViewForAccount: function (t) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsViewForAccount.accountID",
            ),
            r("observeRuntimeType")(
              s.getUserSettingsView(
                t,
                r("AdsObjectTypes").CAMPAIGN_GROUP,
                o("AdsInsightsFilter").FilterClause.idIn(
                  r("AdsObjectTypes").ACCOUNT,
                  [t],
                ),
              ),
              "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsViewForAccount.return",
            )
          );
        },
        getUserSettingsColumnSetID: function (t) {
          r("observeRuntimeType")(
            t,
            "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsColumnSetID.accountID",
          );
          var e = r("AdsSettingsStore").getByFields(
            t,
            o("AdsSettingsDataLoader").getReportingFields(),
          );
          return e.loadState === r("AdsLoadState_LEGACY").LOADING
            ? r("observeRuntimeType")(
                o("AdsInsightsColumnPresetUtil").getDefault(),
                "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsColumnSetID.return",
              )
            : e.default_column_preset
              ? r("observeRuntimeType")(
                  e.default_column_preset.id,
                  "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsColumnSetID.return",
                )
              : r("observeRuntimeType")(
                  e.default_builtin_column_preset ||
                    o("AdsInsightsColumnPresetUtil").getDefault(),
                  "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsColumnSetID.return",
                );
        },
        getUserSettingsTimeRange: function (t) {
          r("observeRuntimeType")(
            t,
            "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsTimeRange.accountID",
          );
          var e = r("AdsSettingsStore").getByFields(
            t,
            o("AdsSettingsDataLoader").getReportingFields(),
          );
          return e.loadState === r("AdsLoadState_LEGACY").LOADING
            ? r("observeRuntimeType")(
                s.getDefaultPreset(),
                "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsTimeRange.return",
              )
            : e.default_nam_time_range
              ? r("observeRuntimeType")(
                  r("AdsInsightsTimeRange").preset(e.default_nam_time_range),
                  "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsTimeRange.return",
                )
              : r("observeRuntimeType")(
                  s.getDefaultPreset(),
                  "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getUserSettingsTimeRange.return",
                );
        },
        getDefaultPreset: function () {
          var e = r("AdsInsightsTimeRangeConfig").default_date_preset;
          return r("observeRuntimeType")(
            r("AdsInsightsTimeRange").preset(e),
            "AdsInsightsViewSpecStoreUtil.ViewSpecStoreUtil.getDefaultPreset.return",
          );
        },
      };
    ((s.getUserSettingsView.stores = [(e = r("AdsSettingsStore"))]),
      (s.getUserSettingsViewForAccount.stores = [e]),
      (s.getUserSettingsColumnSetID.stores = [e]),
      (s.getUserSettingsTimeRange.stores = [e]));
    var u = s;
    l.default = u;
  },
  98,
);
