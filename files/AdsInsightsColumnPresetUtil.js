__d(
  "AdsInsightsColumnPresetUtil",
  [
    "AdsAgencyFeeUtils",
    "AdsAudienceDirectConfig",
    "AdsCustomPresetLocalStorageUtil",
    "AdsInsightsAttributionWindows",
    "AdsInsightsBuiltinColumnPreset",
    "AdsInsightsColumnUtil",
    "AdsInterfacesLogger",
    "AdsMgmtColumn",
    "AdsMgmtColumnPresetStoreWrapper",
    "AdsMgmtColumns",
    "AdsRecentlyUsedColumnsPresetLocalStorage",
    "IGFAGraduationColumnDefaultPresetUtils",
    "getObjectValues",
    "gkx",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getObjectValues")(r("AdsInsightsBuiltinColumnPreset"));
    function s() {
      return e;
    }
    function u(e) {
      return (
        e === void 0 && (e = !1),
        r("observeRuntimeType")(
          e,
          "AdsInsightsColumnPresetUtil.getDefault.enableIGFAGraduationDefaultColumnPresetLogging",
        ),
        r("AdsAudienceDirectConfig").isDirectDealsUser
          ? r("observeRuntimeType")(
              "AUDIENCE_DIRECT",
              "AdsInsightsColumnPresetUtil.getDefault.return",
            )
          : r("observeRuntimeType")(
              o(
                "IGFAGraduationColumnDefaultPresetUtils",
              ).isEligibleForIGFAGraduationDefaultColumnPreset(e)
                ? "PERFORMANCE_LEGACY"
                : "PERFORMANCE",
              "AdsInsightsColumnPresetUtil.getDefault.return",
            )
      );
    }
    function c(e) {
      return (
        s().find(function (t) {
          return t === e;
        }) != null
      );
    }
    function d(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsColumnPresetUtil.isTemporaryID.id",
        ),
        Number.isNaN(parseInt(e, 10))
      );
    }
    function m(e) {
      if (!Array.isArray(e))
        return r("observeRuntimeType")(
          {
            attributionWindows: o(
              "AdsInsightsAttributionWindows",
            ).getDefaultWindows(),
          },
          "AdsInsightsColumnPresetUtil.sanitizeAttributionWindows.return",
        );
      var t = [],
        n = {},
        a = [];
      return (
        e.forEach(function (e) {
          typeof e != "string" || !o("AdsInsightsAttributionWindows").isValid(e)
            ? t.push({ message: "Invalid attribution window", value: e })
            : n[e]
              ? t.push({ message: "Duplicate attribution window", value: e })
              : e === "7d_view" || e === "28d_view"
                ? t.push({
                    message: "Should not have deprecated Xd_view",
                    value: e,
                  })
                : (a.push(e), (n[e] = !0));
        }),
        t.length > 0 &&
          r("AdsInterfacesLogger").log({
            eventName: "am_has_deprecated_attribution_in_preset",
            data: {
              attribution_windows: t.map(function (e) {
                return e.value;
              }),
              message: JSON.stringify({ errors: t }),
            },
          }),
        a.sort(),
        a.length === 0
          ? r("observeRuntimeType")(
              {
                attributionWindows: o(
                  "AdsInsightsAttributionWindows",
                ).getDefaultWindows(),
              },
              "AdsInsightsColumnPresetUtil.sanitizeAttributionWindows.return",
            )
          : r("observeRuntimeType")(
              { attributionWindows: a },
              "AdsInsightsColumnPresetUtil.sanitizeAttributionWindows.return",
            )
      );
    }
    function p(e) {
      var t = o("AdsInsightsColumnUtil").getStickyColumnIDs();
      if (!Array.isArray(e)) {
        var n =
          e !== void 0
            ? [{ message: "Column IDs must be an array", value: e }]
            : [];
        return r("observeRuntimeType")(
          { columnIDs: [], errors: n },
          "AdsInsightsColumnPresetUtil.sanitizeColumnIDs.return",
        );
      }
      var a = [],
        i = {},
        l = [];
      return (
        e.forEach(function (e) {
          if (typeof e != "string") {
            a.push({ message: "Column ID must be a string", value: e });
            return;
          }
          var n = o("AdsMgmtColumns").getConfigOrNull(e);
          n
            ? i[n.id]
              ? a.push({ message: "Duplicate column", value: n.id })
              : t.indexOf(n.id) !== -1
                ? a.push({ message: "Columns must not be sticky", value: n.id })
                : (l.push(n.id), (i[n.id] = !0))
            : a.push({ message: "No config for column", value: e });
        }),
        (l = o("AdsInsightsColumnUtil").sanitizeColumnIDs(l)),
        r("observeRuntimeType")(
          { columnIDs: l, errors: a },
          "AdsInsightsColumnPresetUtil.sanitizeColumnIDs.return",
        )
      );
    }
    function _(e, t, n) {
      var o;
      (r("observeRuntimeType")(
        e,
        "AdsInsightsColumnPresetUtil.fromAPI.apiPreset",
      ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsColumnPresetUtil.fromAPI.accountID",
        ),
        r("observeRuntimeType")(
          n,
          "AdsInsightsColumnPresetUtil.fromAPI.userSettingsID",
        ));
      var a = m(e.attribution_windows),
        i = a.attributionWindows,
        l = p(
          ((o = e.columns) != null ? o : []).map(function (e) {
            return e.column_id;
          }),
        ),
        s = l.columnIDs;
      return (
        s.indexOf(r("AdsMgmtColumn").NAME) === -1 &&
          s.unshift(r("AdsMgmtColumn").NAME),
        r("observeRuntimeType")(
          {
            accountID: t,
            attributionWindows: i,
            columnIDs: s,
            id: e.id,
            name: e.name,
            userSettingsID: n,
          },
          "AdsInsightsColumnPresetUtil.fromAPI.return",
        )
      );
    }
    function f(e) {
      r("observeRuntimeType")(e, "AdsInsightsColumnPresetUtil.toAPI.preset");
      var t = e.attributionWindows,
        n = e.columnIDs,
        o = e.name;
      return r("observeRuntimeType")(
        {
          attribution_windows: t,
          columns: n.map(function (e) {
            return { column_id: e, width: 0 };
          }),
          name: o,
        },
        "AdsInsightsColumnPresetUtil.toAPI.return",
      );
    }
    var g = [
      "PERFORMANCE",
      "PERFORMANCE_LEGACY",
      "ENGAGEMENT",
      "DELIVERY",
      "VALIDATION_VIEW",
      "VIDEO_ENGAGEMENT",
    ];
    function h(e) {
      var t = r("AdsMgmtColumnPresetStoreWrapper").getBuiltinOrNull(e);
      return t == null ? r("AdsMgmtColumnPresetStoreWrapper").get(e) : t;
    }
    function y(e, t, n) {
      (r("observeRuntimeType")(
        e,
        "AdsInsightsColumnPresetUtil.getRecentlyUsedColumnPresets.adAccount",
      ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsColumnPresetUtil.getRecentlyUsedColumnPresets.defaultColumnPresetID",
        ),
        r("observeRuntimeType")(
          n,
          "AdsInsightsColumnPresetUtil.getRecentlyUsedColumnPresets.columnPresets",
        ));
      var a = C(e, t);
      if (
        o("AdsRecentlyUsedColumnsPresetLocalStorage") != null &&
        o("AdsRecentlyUsedColumnsPresetLocalStorage").LIST_LENGTH &&
        a.length <
          (o("AdsRecentlyUsedColumnsPresetLocalStorage") == null
            ? void 0
            : o("AdsRecentlyUsedColumnsPresetLocalStorage").LIST_LENGTH)
      ) {
        var i = n.filter(function (e) {
            return !c(e.id);
          }),
          l = i.filter(function (e) {
            return !a.includes(e);
          });
        return r("observeRuntimeType")(
          a
            .concat(l)
            .slice(
              0,
              o("AdsRecentlyUsedColumnsPresetLocalStorage") == null
                ? void 0
                : o("AdsRecentlyUsedColumnsPresetLocalStorage").LIST_LENGTH,
            ),
          "AdsInsightsColumnPresetUtil.getRecentlyUsedColumnPresets.return",
        );
      } else
        return r("observeRuntimeType")(
          a,
          "AdsInsightsColumnPresetUtil.getRecentlyUsedColumnPresets.return",
        );
    }
    function C(e, t) {
      var n =
        o("AdsRecentlyUsedColumnsPresetLocalStorage") == null
          ? void 0
          : o(
              "AdsRecentlyUsedColumnsPresetLocalStorage",
            ).getLocalStorageRecentlyUsedColumnPresets();
      if (n !== void 0) {
        if (n.length === 0) return t != null ? [h(t)] : [];
        var a = [],
          i = new Set();
        return (
          n.forEach(function (t) {
            if (
              r("AdsMgmtColumnPresetStoreWrapper").getBuiltinOrNull(t) !=
                null ||
              r("AdsMgmtColumnPresetStoreWrapper").getOrNull(t) != null ||
              t === "CUSTOM_PLACEHOLDER"
            )
              if (
                t === "CROSS_DEVICE" ||
                t === "BIDDING_AND_OPTIMIZATION" ||
                t === "TARGETING_AND_CREATIVE" ||
                (t === "AGENCY_FEE" &&
                  !o("AdsAgencyFeeUtils").canSeeAgencyFeeInsightsColumns(e))
              )
                o("AdsRecentlyUsedColumnsPresetLocalStorage") == null ||
                  o(
                    "AdsRecentlyUsedColumnsPresetLocalStorage",
                  ).deleteLocalStorageRecentlyUsedColumnPresets(t);
              else {
                var n,
                  l = r("AdsMgmtColumnPresetStoreWrapper").getOrNull(t),
                  s = (n = l == null ? void 0 : l.id) != null ? n : t;
                i.has(s)
                  ? o("AdsRecentlyUsedColumnsPresetLocalStorage") == null ||
                    o(
                      "AdsRecentlyUsedColumnsPresetLocalStorage",
                    ).deleteLocalStorageRecentlyUsedColumnPresets(t)
                  : (i.add(s), a.push(t));
              }
            else
              o("AdsRecentlyUsedColumnsPresetLocalStorage") == null ||
                o(
                  "AdsRecentlyUsedColumnsPresetLocalStorage",
                ).deleteLocalStorageRecentlyUsedColumnPresets(t);
          }),
          a.map(function (e) {
            return h(e);
          })
        );
      }
      return [];
    }
    function b(e, t) {
      (r("observeRuntimeType")(
        e,
        "AdsInsightsColumnPresetUtil.getPopularColumnPresetsLightWeightActionBar.adAccount",
      ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsColumnPresetUtil.getPopularColumnPresetsLightWeightActionBar.recentlyUsedColumnPresets",
        ));
      var n = g.map(function (e) {
        return r("AdsMgmtColumnPresetStoreWrapper").getBuiltin(e);
      });
      return (
        r("gkx")("16847") &&
          n.unshift(
            r("AdsMgmtColumnPresetStoreWrapper").getBuiltin(
              "MESSAGING_ENGAGEMENT",
            ),
          ),
        o("AdsAgencyFeeUtils").canSeeAgencyFeeInsightsColumns(e) &&
          n.unshift(
            r("AdsMgmtColumnPresetStoreWrapper").getBuiltin("AGENCY_FEE"),
          ),
        r("observeRuntimeType")(
          n.filter(function (e) {
            return !t.includes(e);
          }),
          "AdsInsightsColumnPresetUtil.getPopularColumnPresetsLightWeightActionBar.return",
        )
      );
    }
    function v(e) {
      if (
        (r("observeRuntimeType")(
          e,
          "AdsInsightsColumnPresetUtil.getColumnsToEdit.presetIDToEdit",
        ),
        e === "CUSTOM_PLACEHOLDER")
      )
        return r("observeRuntimeType")(
          r(
            "AdsCustomPresetLocalStorageUtil",
          ).getCustomPresetMetricsLocalStorage(),
          "AdsInsightsColumnPresetUtil.getColumnsToEdit.return",
        );
      var t = r("AdsMgmtColumnPresetStoreWrapper").getOrNull(e);
      return r("observeRuntimeType")(
        t == null ? void 0 : t.columnIDs,
        "AdsInsightsColumnPresetUtil.getColumnsToEdit.return",
      );
    }
    ((l.getDefault = u),
      (l.isBuiltinID = c),
      (l.isTemporaryID = d),
      (l.sanitizeAttributionWindows = m),
      (l.sanitizeColumnIDs = p),
      (l.fromAPI = _),
      (l.toAPI = f),
      (l.getRecentlyUsedColumnPresets = y),
      (l.getPopularColumnPresetsLightWeightActionBar = b),
      (l.getColumnsToEdit = v));
  },
  98,
);
