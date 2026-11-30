__d(
  "AdsCMFilterSetUtil",
  [
    "invariant",
    "AdsCMFilter",
    "AdsCMFilterFieldConfig",
    "AdsCMFilterSet",
    "AdsCMFilterUtils",
    "AdsCMLogUtils",
    "AdsCMObjectUtils",
    "AdsGenericFilterField",
    "AdsGenericFilterFieldConfigUtil",
    "AdsGenericFilterFieldType",
    "AdsGenericFilterSetUtil",
    "AdsInsightsCurrencyUtils",
    "AdsInsightsUserFilterUtil",
    "AdsObjectTypes",
    "adsInsightsLegacyUserFilterFromUserFilter",
    "adsInsightsLegacyUserFilterToUserFilter",
    "err",
    "filterNulls",
    "isStringNullOrEmpty",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = {
        excludeFiltersArrayValueByField: (e = o("AdsGenericFilterSetUtil"))
          .excludeFiltersArrayValueByField,
        exclude: e.exclude,
        getFiltersByField: e.getFiltersByField,
        excludeFiltersByField: e.excludeFiltersByField,
        includeFiltersByFields: e.includeFiltersByFields,
        getFilterValueByField: e.getFilterValueByField,
        containsIncomplete: e.containsIncomplete,
        removeIncomplete: e.removeIncomplete,
        contains: function (t, n) {
          return o("AdsGenericFilterSetUtil").contains(
            r("nullthrows")(u.toAdObjectLevel(t)),
            r("nullthrows")(u.toAdObjectLevel(n)),
          );
        },
        matchesExactly: function (t, n) {
          return o("AdsGenericFilterSetUtil").matchesExactly(
            u.toAdObjectLevel(t),
            u.toAdObjectLevel(n),
          );
        },
        completeMatchesExactly: function (t, n) {
          return o("AdsGenericFilterSetUtil").completeMatchesExactly(
            u.toAdObjectLevel(t),
            u.toAdObjectLevel(n),
          );
        },
        createIDFilter: function (t, n) {
          return u.createIDsFilter(t, [n]);
        },
        createIDsFilter: function (t, n) {
          var e = r("AdsCMObjectUtils").toAPIFieldName(t);
          return r("isStringNullOrEmpty")(e) || !n.length
            ? null
            : new (r("AdsCMFilterSet"))([
                new (r("AdsCMFilter"))(
                  new (r("AdsGenericFilterField"))(
                    e,
                    r("AdsGenericFilterFieldType").STRING_SET,
                  ),
                  "IN",
                  n,
                ),
              ]);
        },
        createNavigationIDsFilter: function (t, n) {
          var e = u.objectTypeToNavigationIDFilterConfig(t);
          if (!n.length || !e) return null;
          var o = e.field;
          return new (r("AdsCMFilterSet"))([
            new (r("AdsCMFilter"))(o, "IN", n),
          ]);
        },
        createObjectTypeFilter: function (t) {
          return new (r("AdsCMFilterSet"))([
            new (r("AdsCMFilter"))(
              new (r("AdsGenericFilterField"))(
                "objectType",
                r("AdsGenericFilterFieldType").STRING,
              ),
              "EQUAL",
              t,
            ),
          ]);
        },
        getObjectType: function (t) {
          var e = t
            ? t.values.find(function (e) {
                return e.field.name === "objectType";
              })
            : void 0;
          return e ? e.value : void 0;
        },
        mergeByField: function (t, n) {
          return t && n
            ? o("AdsGenericFilterSetUtil").mergeByField(t, n, {
                fieldsConfig: r("AdsCMFilterFieldConfig"),
              })
            : t || n || null;
        },
        toAdObjectLevel: function (t) {
          if (t) {
            var e = r("filterNulls")(
              t.values.map(function (e) {
                return o("AdsCMFilterUtils").toAdObjectLevel(e);
              }),
            );
            return e.length ? new (r("AdsCMFilterSet"))(e) : null;
          }
        },
        getNextAvailableFilter: function (t, n) {
          var e = n && n.getCompleteFilters(),
            o = t.find(function (t) {
              return !r("AdsGenericFilterFieldConfigUtil").isFieldInFilterSet(
                t.field,
                e,
              );
            });
          if (!o) return null;
          var a = o.field,
            i = o.operators[0].operator,
            l = "";
          return (
            (i === "IN" || i === "NOT_IN") && (l = []),
            new (r("AdsCMFilter"))(a, i, l)
          );
        },
        fromAPI: function (t, n) {
          var e = [],
            a = r("filterNulls")(
              t.map(function (t) {
                var o;
                try {
                  o = r("AdsCMFilter").fromAPI(t, n);
                } catch (n) {
                  e.push(t);
                }
                return o;
              }),
            );
          return (
            e.length &&
              o("AdsCMLogUtils").logUserError(
                r("err")("Invalid filter clauses in AdsCMFilerSetUtil.fromAPI"),
                { invalidAPIFilters: JSON.stringify(e) },
              ),
            a.length ? new (r("AdsCMFilterSet"))(a) : void 0
          );
        },
        toInsightsUserFilter: function (t, n) {
          return (t ? t.values : []).map(function (e) {
            var t = e.field.name,
              r = e.operator,
              a = e.value,
              i = t,
              l = o("AdsInsightsUserFilterUtil").coerceValue(r, a);
            return (
              l !== void 0 || s(0, 4750, a),
              (i === "created_time" || i === "updated_time") &&
                (Array.isArray(l)
                  ? (l = l.map(function (e) {
                      return Number(e) / 1e3;
                    }))
                  : (l = Number(l) / 1e3)),
              (i === "cost_per" ||
                i === "cpa" ||
                i === "cpc" ||
                i === "cpm" ||
                i === "lifetime_spent") &&
                (r === "LESS_THAN" || r === "GREATER_THAN"
                  ? (!Array.isArray(l) || s(0, 26777),
                    (l = o("AdsInsightsCurrencyUtils").fromAPI(n, l)))
                  : (r === "IN_RANGE" || r === "NOT_IN_RANGE") &&
                    (Array.isArray(l) || s(0, 4751),
                    (l = l.map(function (e) {
                      return o("AdsInsightsCurrencyUtils").fromAPI(n, e);
                    })))),
              { field: i, operator: r, value: l }
            );
          });
        },
        fromInsightsUserFilter: function (t, n, r) {
          var e = t.map(function (e) {
            var t = e.field,
              n = e.operator,
              a = e.value,
              i = a;
            return (
              (t === "created_time" || t === "updated_time") &&
                (Array.isArray(i)
                  ? (i = i.map(function (e) {
                      return Number(e) * 1e3;
                    }))
                  : (i = Number(i) * 1e3)),
              Array.isArray(i)
                ? (i = i.map(function (e) {
                    return String(e);
                  }))
                : (i = String(i)),
              (t === "cost_per" ||
                t === "cpa" ||
                t === "cpc" ||
                t === "cpm" ||
                t === "lifetime_spent") &&
                (n === "LESS_THAN" || n === "GREATER_THAN"
                  ? (!Array.isArray(i) || s(0, 26777),
                    (i = o("AdsInsightsCurrencyUtils").toAPI(r, i)))
                  : (n === "IN_RANGE" || n === "NOT_IN_RANGE") &&
                    (Array.isArray(i) || s(0, 4751),
                    (i = i.map(function (e) {
                      return o("AdsInsightsCurrencyUtils").toAPI(r, e);
                    })))),
              { field: t, operator: n, value: i }
            );
          });
          return u.fromAPI(e, n);
        },
        toInsightsFilter: function (t, n, o) {
          var e = u.toInsightsUserFilter(t, o);
          return r("adsInsightsLegacyUserFilterFromUserFilter")(e, n);
        },
        fromInsightsFilter: function (t, n, o) {
          var e = r("adsInsightsLegacyUserFilterToUserFilter")(t, n);
          return u.fromInsightsUserFilter(e, n, o);
        },
        objectTypeToNavigationIDFilterConfig: function (t) {
          return t === r("AdsObjectTypes").ADGROUP
            ? r("AdsCMFilterFieldConfig").NAVIGATION_ADGROUP_ID
            : t === r("AdsObjectTypes").CAMPAIGN
              ? r("AdsCMFilterFieldConfig").NAVIGATION_CAMPAIGN_ID
              : t === r("AdsObjectTypes").CAMPAIGN_GROUP
                ? r("AdsCMFilterFieldConfig").NAVIGATION_CAMPAIGN_GROUP_ID
                : null;
        },
      },
      c = u;
    l.default = c;
  },
  98,
);
