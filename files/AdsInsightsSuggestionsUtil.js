__d(
  "AdsInsightsSuggestionsUtil",
  [
    "AdFLEXConfig",
    "AdsColumnSuggestionsConfigs",
    "AdsMgmtColumn",
    "AdsObjectTypes",
    "AdsReportingCreativeInsightsUtils",
    "StrSet",
    "getByPath",
    "nullthrows",
    "observeRuntimeType",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "breakdowns:",
      s = new RegExp(e, "g");
    function u(t) {
      return (
        r("observeRuntimeType")(
          t,
          "AdsInsightsSuggestionsUtil.isBreakdownColumn.column",
        ),
        r("observeRuntimeType")(
          t.id.startsWith(e),
          "AdsInsightsSuggestionsUtil.isBreakdownColumn.return",
        )
      );
    }
    function c(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsSuggestionsUtil.getBreakdown.column",
        ),
        r("vulture")("cqgvE56GRVTLUThHryyi4u7_jic="),
        r("observeRuntimeType")(
          e.id.replace(s, ""),
          "AdsInsightsSuggestionsUtil.getBreakdown.return",
        )
      );
    }
    function d(e) {
      var t;
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsSuggestionsUtil.isColumnSuggestionsSupportedInLevel.objectType",
        ),
        r("observeRuntimeType")(
          [
            (t = r("AdsObjectTypes")).ACCOUNT,
            t.CAMPAIGN_GROUP,
            t.CAMPAIGN,
            t.ADGROUP,
            t.CREATIVE,
          ].includes(e),
          "AdsInsightsSuggestionsUtil.isColumnSuggestionsSupportedInLevel.return",
        )
      );
    }
    function m() {
      return r("observeRuntimeType")(
        ["PERFORMANCE"],
        "AdsInsightsSuggestionsUtil.getSupportedPresets.return",
      );
    }
    function p(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsSuggestionsUtil.isColumnSuggestionsSupportedInPreset.preset",
        ),
        r("observeRuntimeType")(
          m().includes(e),
          "AdsInsightsSuggestionsUtil.isColumnSuggestionsSupportedInPreset.return",
        )
      );
    }
    function _(e) {
      var t, n;
      r("observeRuntimeType")(
        e,
        "AdsInsightsSuggestionsUtil.getSuggestionsToggleID.objectType",
      );
      var o =
        (t =
          r("AdFLEXConfig") == null || (n = r("AdFLEXConfig").get()) == null
            ? void 0
            : n.hasInsightsColumnSuggestions) != null
          ? t
          : d(e);
      return r("observeRuntimeType")(
        o ? [r("AdsMgmtColumn").SUGGESTIONS_TOGGLE] : [],
        "AdsInsightsSuggestionsUtil.getSuggestionsToggleID.return",
      );
    }
    function f(e) {
      return (
        e === "format" ||
        e === "objective" ||
        e === "explanations" ||
        e === "optimization_goals"
      );
    }
    function g(e) {
      return e.filter(f);
    }
    function h(e) {
      switch (
        (r("observeRuntimeType")(
          e,
          "AdsInsightsSuggestionsUtil.getSuggestionTypeByLevel.level",
        ),
        e)
      ) {
        case r("AdsObjectTypes").ACCOUNT:
          return r("observeRuntimeType")(
            g(r("AdsColumnSuggestionsConfigs")[r("AdsObjectTypes").ACCOUNT]),
            "AdsInsightsSuggestionsUtil.getSuggestionTypeByLevel.return",
          );
        case r("AdsObjectTypes").CAMPAIGN_GROUP:
          return r("observeRuntimeType")(
            g(
              r("AdsColumnSuggestionsConfigs")[
                r("AdsObjectTypes").CAMPAIGN_GROUP
              ],
            ),
            "AdsInsightsSuggestionsUtil.getSuggestionTypeByLevel.return",
          );
        case r("AdsObjectTypes").CAMPAIGN:
          return r("observeRuntimeType")(
            g(r("AdsColumnSuggestionsConfigs")[r("AdsObjectTypes").CAMPAIGN]),
            "AdsInsightsSuggestionsUtil.getSuggestionTypeByLevel.return",
          );
        case r("AdsObjectTypes").ADGROUP:
          return r("observeRuntimeType")(
            g(r("AdsColumnSuggestionsConfigs")[r("AdsObjectTypes").ADGROUP]),
            "AdsInsightsSuggestionsUtil.getSuggestionTypeByLevel.return",
          );
      }
      return r("observeRuntimeType")(
        g(r("AdsColumnSuggestionsConfigs").default),
        "AdsInsightsSuggestionsUtil.getSuggestionTypeByLevel.return",
      );
    }
    function y(e) {
      r("observeRuntimeType")(
        e,
        "AdsInsightsSuggestionsUtil.getSuggestionsFromAPI.response",
      );
      var t = r("getByPath")(e, ["suggestions", "data", "0"], {}),
        n = new (r("StrSet"))();
      return (
        ["objective", "format", "optimization_goals"].forEach(function (e) {
          t[e] && n.addAll(t[e]);
        }),
        r("observeRuntimeType")(
          n.map(function (e) {
            return b(t, e);
          }),
          "AdsInsightsSuggestionsUtil.getSuggestionsFromAPI.return",
        )
      );
    }
    function C(e) {
      r("observeRuntimeType")(
        e,
        "AdsInsightsSuggestionsUtil.getMRSSuggestionsFromAPI.response",
      );
      var t = r("getByPath")(e, ["suggestions"], []);
      return Array.isArray(t)
        ? r("observeRuntimeType")(
            t
              .filter(function (e) {
                return typeof e == "string";
              })
              .map(function (e) {
                return { id: e, explanations: { type: "", value: "" } };
              }),
            "AdsInsightsSuggestionsUtil.getMRSSuggestionsFromAPI.return",
          )
        : r("observeRuntimeType")(
            [],
            "AdsInsightsSuggestionsUtil.getMRSSuggestionsFromAPI.return",
          );
    }
    function b(e, t) {
      var n = { id: t, explanations: { type: "", value: "" } },
        a = t.replace(/:/g, "__"),
        i = r("getByPath")(e, ["explanations", a], null);
      return (
        (i == null &&
          o("AdsReportingCreativeInsightsUtils").isHookOrHoldRateMetric(t)) ||
          (n.explanations = r("nullthrows")(i).reduce(function (e, t) {
            return ((e[t.key] = t.value), e);
          }, {})),
        n
      );
    }
    ((l.isBreakdownColumn = u),
      (l.getBreakdown = c),
      (l.isColumnSuggestionsSupportedInLevel = d),
      (l.getSupportedPresets = m),
      (l.isColumnSuggestionsSupportedInPreset = p),
      (l.getSuggestionsToggleID = _),
      (l.getSuggestionTypeByLevel = h),
      (l.getSuggestionsFromAPI = y),
      (l.getMRSSuggestionsFromAPI = C));
  },
  98,
);
