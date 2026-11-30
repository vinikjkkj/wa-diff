__d(
  "ReachFrequencyEstimatesClient",
  [
    "AdsAPIObjectives",
    "AdsGraphAPI",
    "AdsReachFrequencyCampaignSettingsDataSource",
    "AdsReachFrequencyPredictionFields",
    "AdsReachFrequencyUtils",
    "AdsScopeUtils",
    "adsReachFrequencyStateGetPredictionAPISpec",
    "justknobx",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "reachfrequencyestimates";
    function s(e, t, n) {
      _(e, t, n);
    }
    function u(e, t, n, r) {
      p(e, t, n, r);
    }
    function c(e, t, n, o) {
      var a = r("adsReachFrequencyStateGetPredictionAPISpec")(n, t, o),
        i = d(n, t, o),
        l = a.account_id;
      if (l == null)
        return e.onPredictionError({ error: "Failed to load account ID" }, a);
      u(
        l,
        i,
        function (t, n) {
          e.onPredictionSuccess(t, n);
        },
        function (t, n) {
          e.onPredictionError(t, n);
        },
      );
    }
    function d(e, t, n) {
      var a,
        i,
        l,
        s = r("adsReachFrequencyStateGetPredictionAPISpec")(e, t, n),
        u = (a = s.destination_ids.filter(Boolean)) != null ? a : [],
        c = s.interval_frequency_cap_reset_period || void 0,
        d = (i = s.objective) != null ? i : r("AdsAPIObjectives").NONE,
        p = o("AdsReachFrequencyUtils").getPredictionMode(
          s.prediction_mode.toLowerCase(),
        ),
        _ = babelHelpers.extends({}, s, {
          destination_ids: u,
          interval_frequency_cap_reset_period: c,
          objective: d,
          prediction_mode: p,
          fields: r("AdsReachFrequencyPredictionFields").join(","),
        }),
        f = (l = t.meta_moment_maker_spec) == null ? void 0 : l.saturation_mode,
        g =
          f === "STANDARD" || f === "MAX"
            ? o(
                "AdsReachFrequencyCampaignSettingsDataSource",
              ).getCurrentCampaignSettings(
                e,
                t.originalPredictionID,
                t.campaignGroupID,
              ).predictionID
            : null;
      g != null && (_.rf_prediction_id = g);
      var h = m(t.originalReservationID, s.reuse_estimate_id);
      return (h != null && (_.rf_prediction_id_to_share = h), _);
    }
    function m(e, t) {
      return e != null && e !== "" && r("justknobx")._("6086") ? e : t;
    }
    function p(e, t, n, a) {
      var l = o("AdsScopeUtils").getSelectedBusinessID();
      r("promiseDone")(
        o("AdsGraphAPI")
          .get(i.id)
          .adaccount(e)
          .edge("reachfrequencypredictions")
          .post(l != null ? babelHelpers.extends({}, t, { __bid: l }) : t),
        function (e) {
          n(e, t);
        },
        function (e) {
          a(e, t);
        },
      );
    }
    function _(t, n, a) {
      r("promiseDone")(
        o("AdsGraphAPI").get(i.id).root(e).get(t),
        function (e) {
          n(e, t);
        },
        function (e) {
          a(e, t);
        },
      );
    }
    ((l.quote = s),
      (l.quoteFromFlowStoreState = c),
      (l.getQuoteSharedOrderID = m));
  },
  98,
);
