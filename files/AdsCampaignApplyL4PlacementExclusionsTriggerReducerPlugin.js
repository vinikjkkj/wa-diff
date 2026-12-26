__d(
  "AdsCampaignApplyL4PlacementExclusionsTriggerReducerPlugin",
  [
    "AdsAccountLevelPlacementExclusionsUtils",
    "AdsAccountStore",
    "AdsDraftFragmentStoreStateApplyChangesMutators",
    "AdsDraftFragmentStoreStateUtils",
    "AdsPECampaignGroupSelectors",
    "AdsPECampaignRawCombinedTableStore",
    "AdsPlacementRawSpecUtils",
    "AdsPlacementsNSGatingUtils",
    "FBLogger",
    "Laminar",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r) {
      if (n == null || r.length === 0) return e;
      var a = new Set(r),
        i = n.filter(function (e) {
          return !a.has(e);
        });
      return i.length === n.length
        ? e
        : o("AdsDraftFragmentStoreStateApplyChangesMutators").setPath(
            e,
            ["targeting", "publisher_platforms"],
            [t],
            i,
          );
    }
    function s(e, t) {
      var n = o("AdsDraftFragmentStoreStateUtils").getFragmentsInDraftFor(e, t);
      return n.isEmpty()
        ? []
        : n
            .keySeq()
            .toArray()
            .filter(function (e) {
              var t = r("AdsPECampaignRawCombinedTableStore").getCachedObject(
                e,
              );
              return t != null && t.isDone() && t.hasValue();
            });
    }
    function u(t, n, a, i) {
      var l,
        s =
          (l = r("AdsPECampaignRawCombinedTableStore").getCachedObject(n)) ==
          null
            ? void 0
            : l.getValue(),
        u = s == null ? void 0 : s.targeting;
      if (
        u == null ||
        o("AdsPlacementRawSpecUtils").isRawPlacementSpecAutomatic(u)
      )
        return t;
      var c = s == null ? void 0 : s.campaign_id,
        d =
          c != null
            ? i(c, { buying_type: null, objective: null }).getValue()
            : null;
      if (d == null) return t;
      var m = d.buying_type,
        p = d.objective;
      if (
        o("AdsPlacementsNSGatingUtils").isAdAccountEligibleForNSL2Changes(p, m)
      )
        return t;
      var _ = t,
        f = [];
      for (var g of a) {
        var h = g[0],
          y = g[1],
          C = y.excludedPositions,
          b = y.getPositions,
          v = y.positionsPath,
          S = b(u);
        if (S != null) {
          var R = Array.isArray(S) ? S : S.toArray(),
            L = o("AdsAccountLevelPlacementExclusionsUtils").filterPositions(
              R,
              C,
            );
          L.length !== R.length &&
            ((_ = o("AdsDraftFragmentStoreStateApplyChangesMutators").setPath(
              _,
              ["targeting", v],
              [n],
              L,
            )),
            L.length === 0 &&
              R.length > 0 &&
              h === "audience_network" &&
              f.push(h));
        }
      }
      return f.length === 0 ? _ : e(_, n, u.publisher_platforms, f);
    }
    var c = {
        reduce: o("Laminar").withFluxSelectors(
          {
            account: r("AdsAccountStore").getSelectedAccount,
            getCampaignGroupCachedByFields: o("AdsPECampaignGroupSelectors")
              .getCachedByFieldsSelector,
          },
          function (e, t, n) {
            var a,
              i = n.account,
              l = n.getCampaignGroupCachedByFields;
            if (!r("gkx")("25345")) return e;
            var c = i.getValue();
            if (c == null) return e;
            var d = c.account_id,
              m = t.getLoadedValue(d),
              p =
                m == null || (a = m.placement_controls) == null
                  ? void 0
                  : a.placement_exclusions;
            if (p == null || p.length === 0) return e;
            var _ = r("FBLogger")("ads", "placement_l4_exclusions"),
              f = o(
                "AdsAccountLevelPlacementExclusionsUtils",
              ).getAccountLevelPlacementExclusionsPerPlatform(p);
            if (f.size === 0)
              return (
                _.warn(
                  "Account-level exclusions exist for account %s but none map to FB or AN positions",
                  d,
                ),
                e
              );
            var g = s(e, d);
            if (g.length === 0) return e;
            _.info(
              "Applying L4 placement exclusions to %s campaigns for account %s (%s platform groups)",
              g.length,
              d,
              f.size,
            );
            var h = e;
            for (var y of g) h = u(h, y, f, l);
            return h;
          },
        ),
      },
      d = c;
    l.default = d;
  },
  98,
);
