__d(
  "AdsPEStatRangeUIStore",
  [
    "AdsAccountStore",
    "AdsDataAtom",
    "AdsInsightsToggleTimeRangeSelectorPopoverActionFlux",
    "AdsInterfacesRouteUpdateParamsDataActionFlux",
    "AdsMgmt2025H1DatePickerLaunchUtils",
    "AdsNavigationChangeNavigationStateDataActionFlux",
    "AdsPEFluxStatsSetStatRangeActionFlux",
    "AdsPESortInfoDefaults",
    "AdsPEStatRangeUIProviderUtil",
    "AdsPEStatsUtils",
    "AdsReportDatePresetType",
    "DateTime",
    "FluxStore",
    "Timezone",
    "adsPEManageAdsSectionSelector",
    "isTruthy",
    "justknobx",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = ["CREATIVES"],
      u;
    function c() {
      if (u != null)
        return r("observeRuntimeType")(
          u,
          "AdsPEStatRangeUIStore.getTimezoneStringHack.return",
        );
      var e = r("DateTime")
        .now(r("AdsAccountStore").getTimezoneID())
        .toISOString()
        .split("-");
      return (
        (u = e[e.length - 1]),
        r("observeRuntimeType")(
          u,
          "AdsPEStatRangeUIStore.getTimezoneStringHack.return",
        )
      );
    }
    function d(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsPEStatRangeUIStore.attachedTimezoneHack.date",
        ),
        r("observeRuntimeType")(
          e + "T" + c(),
          "AdsPEStatRangeUIStore.attachedTimezoneHack.return",
        )
      );
    }
    var m = (function (t) {
      function n() {
        var n, a;
        return (
          (a = t.call(this, e || (e = r("AdsDataAtom"))) || this),
          (a.$AdsPEStatRangeUIStore$p_1 =
            (n = o(
              "AdsMgmt2025H1DatePickerLaunchUtils",
            ).getIsAccountInDatePickerImprovementsDateRangeDefault()) != null
              ? n
              : r("AdsPESortInfoDefaults").datePreset),
          (a.$AdsPEStatRangeUIStore$p_2 = null),
          (a.$AdsPEStatRangeUIStore$p_3 = null),
          (a.$AdsPEStatRangeUIStore$p_4 = null),
          (a.$AdsPEStatRangeUIStore$p_5 = !1),
          a
        );
      }
      babelHelpers.inheritsLoose(n, t);
      var a = n.prototype;
      return (
        (a.getState = function () {
          return r("observeRuntimeType")(
            {
              rangeType: this.$AdsPEStatRangeUIStore$p_1,
              statRange: this.$AdsPEStatRangeUIStore$p_2,
              comparisonTimeRange: this.$AdsPEStatRangeUIStore$p_3,
              comparePreset: this.$AdsPEStatRangeUIStore$p_4,
              showPopover: this.$AdsPEStatRangeUIStore$p_5,
            },
            "AdsPEStatRangeUIStore.getState.return",
          );
        }),
        (a.getRangeType = function () {
          return this.$AdsPEStatRangeUIStore$p_1 === "lifetime"
            ? r("observeRuntimeType")(
                "maximum",
                "AdsPEStatRangeUIStore.getRangeType.return",
              )
            : r("observeRuntimeType")(
                this.$AdsPEStatRangeUIStore$p_1,
                "AdsPEStatRangeUIStore.getRangeType.return",
              );
        }),
        (a.getShowPopover = function () {
          return r("observeRuntimeType")(
            this.$AdsPEStatRangeUIStore$p_5,
            "AdsPEStatRangeUIStore.getShowPopover.return",
          );
        }),
        (a.getStatRangeWithoutAccount = function () {
          return r("observeRuntimeType")(
            this.$AdsPEStatRangeUIStore$p_2,
            "AdsPEStatRangeUIStore.getStatRangeWithoutAccount.return",
          );
        }),
        (a.getStatRangeString = function (t) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsPEStatRangeUIStore.getStatRangeString.timezoneID",
            ),
            r("observeRuntimeType")(
              this.$AdsPEStatRangeUIStore$p_2 ||
                o("AdsPEStatsUtils").eventToRange(
                  { value: this.$AdsPEStatRangeUIStore$p_1 },
                  t != null ? t : o("Timezone").UTC,
                  r("AdsAccountStore").getCreatedTime(),
                ),
              "AdsPEStatRangeUIStore.getStatRangeString.return",
            )
          );
        }),
        (a.getComparisonOrNull = function () {
          return r("observeRuntimeType")(
            this.$AdsPEStatRangeUIStore$p_3,
            "AdsPEStatRangeUIStore.getComparisonOrNull.return",
          );
        }),
        (a.getStatRange = function (t) {
          r("observeRuntimeType")(
            t,
            "AdsPEStatRangeUIStore.getStatRange.timezoneID",
          );
          var e = this.getStatRangeString(t);
          return r("observeRuntimeType")(
            {
              start: r("DateTime").fromISOString(e.start, t),
              end: r("DateTime").fromISOString(e.end, t),
            },
            "AdsPEStatRangeUIStore.getStatRange.return",
          );
        }),
        (a.getComparePresetOrNull = function () {
          return r("observeRuntimeType")(
            this.$AdsPEStatRangeUIStore$p_4,
            "AdsPEStatRangeUIStore.getComparePresetOrNull.return",
          );
        }),
        (a.__getActionTypes = function () {
          return r("observeRuntimeType")(
            [
              o("AdsInsightsToggleTimeRangeSelectorPopoverActionFlux")
                .actionType,
              o("AdsInterfacesRouteUpdateParamsDataActionFlux").actionType,
              o("AdsNavigationChangeNavigationStateDataActionFlux").actionType,
              o("AdsPEFluxStatsSetStatRangeActionFlux").actionType,
            ],
            "AdsPEStatRangeUIStore.__getActionTypes.return",
          );
        }),
        (a.__getDependencyStores = function () {
          return r("observeRuntimeType")(
            [r("AdsAccountStore")].concat(
              r("adsPEManageAdsSectionSelector").getStores(),
            ),
            "AdsPEStatRangeUIStore.__getDependencyStores.return",
          );
        }),
        (a.__onDispatch = function (t) {
          r("observeRuntimeType")(
            t,
            "AdsPEStatRangeUIStore.__onDispatch.payload",
          );
          var e = t.action;
          this.getDispatcher().waitFor([
            r("AdsAccountStore").getDispatchToken(),
          ]);
          e: {
            var n = e;
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              "actionType" in n &&
              n.actionType ===
                o("AdsNavigationChangeNavigationStateDataActionFlux").actionType
            ) {
              (this.getDispatcher().waitFor(
                r("adsPEManageAdsSectionSelector")
                  .getStores()
                  .map(function (e) {
                    return e.getDispatchToken();
                  }),
              ),
                s.includes(r("adsPEManageAdsSectionSelector")()) &&
                  (this.$AdsPEStatRangeUIStore$p_3 ||
                    this.$AdsPEStatRangeUIStore$p_4) &&
                  this.$AdsPEStatRangeUIStore$p_6(
                    this.$AdsPEStatRangeUIStore$p_1,
                    this.$AdsPEStatRangeUIStore$p_2,
                    null,
                    null,
                  ));
              break e;
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              "actionType" in n &&
              n.actionType ===
                o("AdsInterfacesRouteUpdateParamsDataActionFlux").actionType &&
              "data" in n
            ) {
              var a = n.data,
                i = a.changedParamKeys,
                l = a.params,
                u = l.date,
                c = l.comparison_date;
              if (
                i.date &&
                u != null &&
                (typeof u == "object" || r("justknobx")._("3565"))
              ) {
                var m = u.rangeType;
                this.$AdsPEStatRangeUIStore$p_6(
                  Object.values(r("AdsReportDatePresetType")).includes(
                    u.rangeType,
                  )
                    ? m
                    : null,
                  u.statRange && {
                    start: d(u.statRange.start),
                    end: d(u.statRange.end),
                  },
                  c &&
                    c.statRange && {
                      start: d(c.statRange.start),
                      end: d(c.statRange.end),
                    },
                  c && c.rangeType,
                );
              }
              break e;
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              "actionType" in n &&
              n.actionType ===
                o("AdsPEFluxStatsSetStatRangeActionFlux").actionType
            ) {
              var p = n,
                _ = p.comparePreset,
                f = p.comparisonTimeRange,
                g = p.rangeType,
                h = p.statRange,
                y =
                  _ == null ||
                  _ === "NONE" ||
                  _ === "CUSTOM" ||
                  _ === "PREVIOUS_PERIOD" ||
                  _ === "PREVIOUS_MONTH" ||
                  _ === "PREVIOUS_YEAR"
                    ? _
                    : null;
              this.$AdsPEStatRangeUIStore$p_6(g, h, f, y);
              break e;
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              "actionType" in n &&
              n.actionType ===
                o("AdsInsightsToggleTimeRangeSelectorPopoverActionFlux")
                  .actionType &&
              "shown" in n
            ) {
              var C = n.shown;
              ((this.$AdsPEStatRangeUIStore$p_5 = C), this.__emitChange());
              break e;
            }
            break e;
          }
        }),
        (a.$AdsPEStatRangeUIStore$p_6 = function (t, n, a, i) {
          var e;
          if (
            ((e = r("observeRuntimeType"))(
              t,
              "AdsPEStatRangeUIStore.#setStatRange.rangeType",
            ),
            e(n, "AdsPEStatRangeUIStore.#setStatRange.statRange"),
            e(a, "AdsPEStatRangeUIStore.#setStatRange.comparisonTimeRange"),
            e(i, "AdsPEStatRangeUIStore.#setStatRange.comparePreset"),
            (this.$AdsPEStatRangeUIStore$p_1 = o(
              "AdsPEStatRangeUIProviderUtil",
            ).validateOrConvertRangeType(t)),
            (this.$AdsPEStatRangeUIStore$p_3 = a),
            (this.$AdsPEStatRangeUIStore$p_4 = i),
            r("isTruthy")(t))
          ) {
            var l = r("AdsAccountStore").getSelectedAccount(),
              s = r("AdsAccountStore").getCreatedTime();
            l.hasValueWithoutError() &&
              (this.$AdsPEStatRangeUIStore$p_2 = o(
                "AdsPEStatsUtils",
              ).eventToRange(
                { value: t },
                r("AdsAccountStore").getTimezoneID(),
                s,
              ));
          } else this.$AdsPEStatRangeUIStore$p_2 = n;
          this.__emitChange();
        }),
        n
      );
    })(r("FluxStore"));
    m.__moduleID = i.id;
    var p = new m();
    l.default = p;
  },
  98,
);
