__d(
  "PERelevanceUtils",
  [
    "AdCreativeFeatureActionTypeUtils",
    "AdsAPIAdgroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAdgroupFormatTransformationMutators",
    "AdsAdgroupRecordAccessors",
    "AdsConnectedSourcesProductsOptOutUtils",
    "AdsCreativeEnrollmentDefaultOnStoreUtils",
    "AdsGovernedCreativeFeaturesMutators",
    "AdsMutators",
    "AdsPCAUnifiedFormatEligibilityUtils",
    "Instant",
    "PEMidFunnelLLMRelevanceUtils",
    "gkx",
    "immutable",
    "justknobx",
    "performanceAbsoluteNow",
    "shouldServeSERelevanceSessionSiteLinks",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      var t = e instanceof r("immutable").Map ? e.get("extension_type") : null;
      return typeof t == "string" && t.toLowerCase() === "product_extensions";
    }
    function u(e) {
      var t = null;
      return (
        (e instanceof r("immutable").List || e instanceof r("immutable").Map) &&
          (t = e.filterNot(s)),
        t == null || t.isEmpty() ? null : t
      );
    }
    function c(e) {
      var t, n;
      if (e instanceof r("immutable").Map) {
        var o = e.get("extension_specs");
        if (!(o instanceof r("immutable").List)) return null;
        for (var a of o)
          if (
            a instanceof r("immutable").Map &&
            a.get("extension_type") === "product_extensions"
          ) {
            var i = a.get("selected_strategy_id"),
              l = a.get("virtual_pset_id");
            return {
              extension_type: "product_extensions",
              selected_strategy_id: i != null ? String(i) : null,
              virtual_pset_id: l != null ? String(l) : null,
            };
          }
        return null;
      }
      return (t =
        e == null || (n = e.extension_specs) == null
          ? void 0
          : n.find(function (e) {
              return (
                (e == null ? void 0 : e.extension_type) === "product_extensions"
              );
            })) != null
        ? t
        : null;
    }
    function d(e) {
      return e === !0 ? !1 : r("gkx")("2898");
    }
    function m(e) {
      return e === !0 ? !1 : r("gkx")("1972");
    }
    function p() {
      return m() || r("gkx")("19674");
    }
    function _(e) {
      return e === !0 ? !1 : m(e) || d(e);
    }
    function f() {
      return r("justknobx")._("5814");
    }
    function g() {
      return r("justknobx")._("9236");
    }
    function h(e) {
      return e && f();
    }
    function y(e) {
      return r("gkx")("27429") ? m(e) : !1;
    }
    function C(e, t, n) {
      return m(e)
        ? (o("PEMidFunnelLLMRelevanceUtils").isPEMidFunnelLLMRelevanceObjective(
            n,
          ) &&
            t !== !0 &&
            o(
              "PEMidFunnelLLMRelevanceUtils",
            ).isPEMidFunnelLLMRelevancePopulation() &&
            o(
              "PEMidFunnelLLMRelevanceUtils",
            ).isPEMidFunnelLLMRelevanceEnabled()) ||
          r("gkx")("26739")
          ? !0
          : t === !0 && r("gkx")("27429")
        : !1;
    }
    function b(e, t, n, a) {
      return (e !== r("AdsAPIObjectives").OUTCOME_LEADS &&
        e !== r("AdsAPIObjectives").OUTCOME_ENGAGEMENT) ||
        !o("AdsPCAUnifiedFormatEligibilityUtils").isWebsiteConversionLocation(
          t,
        ) ||
        a === !0 ||
        n === !0
        ? !1
        : r("gkx")("2374");
    }
    function v() {
      return r("justknobx")._("3925");
    }
    function S(e) {
      var t,
        n,
        r =
          (t = e.creative) == null || (t = t.creative_sourcing_spec) == null
            ? void 0
            : t.ad_extensions_relevancy_spec;
      return p() && ((n = c(r)) == null ? void 0 : n.virtual_pset_id) != null;
    }
    function R(e, t) {
      var n,
        o,
        a,
        i =
          (n = e.creative) == null ||
          (n = n.degrees_of_freedom_spec) == null ||
          (n = n.creative_features_spec) == null
            ? void 0
            : n.product_extensions,
        l =
          t === "carousel"
            ? i == null || (o = i.customizations) == null
              ? void 0
              : o.pe_carousel
            : i;
      return (
        (l == null ? void 0 : l.enroll_status) === "OPT_OUT" &&
        (l == null || (a = l.action_metadata) == null ? void 0 : a.type) ===
          "MANUAL" &&
        r("justknobx")._("8587")
      );
    }
    function L(e) {
      var t, n, r;
      return p() &&
        (t =
          (n = c(
            (r = e.creative) == null || (r = r.creative_sourcing_spec) == null
              ? void 0
              : r.ad_extensions_relevancy_spec,
          )) == null
            ? void 0
            : n.virtual_pset_id) != null
        ? t
        : null;
    }
    function E(e) {
      var t, n, r;
      return (t =
        (n = c(
          (r = e.creative) == null || (r = r.creative_sourcing_spec) == null
            ? void 0
            : r.ad_extensions_relevancy_spec,
        )) == null
          ? void 0
          : n.selected_strategy_id) != null
        ? t
        : null;
    }
    function k(e) {
      var t;
      if (!p()) return !1;
      var n =
          e == null ||
          (t = e.creative) == null ||
          (t = t.creative_sourcing_spec) == null
            ? void 0
            : t.ad_extensions_relevancy_spec,
        r = c(n);
      return (
        (r == null ? void 0 : r.virtual_pset_id) != null ||
        (r == null ? void 0 : r.selected_strategy_id) != null
      );
    }
    function I(e) {
      var t,
        n,
        r =
          (t = e.creative) == null || (t = t.creative_sourcing_spec) == null
            ? void 0
            : t.ad_extensions_relevancy_spec;
      return ((n = c(r)) == null ? void 0 : n.selected_strategy_id) != null;
    }
    function T(e) {
      var t, n;
      return (t = (n = c(e)) == null ? void 0 : n.selected_strategy_id) != null
        ? t
        : null;
    }
    function D(e) {
      var t;
      if (!p()) return null;
      var n = c(e);
      return (n == null ? void 0 : n.virtual_pset_id) == null
        ? null
        : (t = n == null ? void 0 : n.selected_strategy_id) != null
          ? t
          : null;
    }
    function x(e) {
      var t, n;
      return p() &&
        (t = (n = c(e)) == null ? void 0 : n.virtual_pset_id) != null
        ? t
        : null;
    }
    function $(e) {
      return x(e) != null;
    }
    function P(e) {
      var t,
        n =
          (t = e.creative) == null || (t = t.creative_sourcing_spec) == null
            ? void 0
            : t.ad_extensions_relevancy_spec,
        o =
          n instanceof r("immutable").Map &&
          r("shouldServeSERelevanceSessionSiteLinks")()
            ? n
                .set(
                  "extension_specs",
                  n.get("se_ai_relevancy_ent_id") == null
                    ? null
                    : u(n.get("extension_specs")),
                )
                .filter(function (e, t) {
                  return e != null && t !== "ai_relevancy_ent_id";
                })
            : null;
      return o == null || o.isEmpty()
        ? r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.ad_extensions_relevancy_spec.delete(
            e,
          )
        : r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.ad_extensions_relevancy_spec.set(o)(
            e,
          );
    }
    function N(e) {
      return e === "MANUAL" ? "MANUAL" : "DEFAULT";
    }
    function M(e, t, n, r, a) {
      var i,
        l,
        s,
        u,
        c,
        d,
        m =
          (i = e.creative) == null ||
          (i = i.degrees_of_freedom_spec) == null ||
          (i = i.creative_features_spec) == null
            ? void 0
            : i.product_extensions,
        p =
          t === "carousel"
            ? m == null || (l = m.customizations) == null
              ? void 0
              : l.pe_carousel
            : m,
        _ =
          (s = e.creative) == null || (s = s.creative_sourcing_spec) == null
            ? void 0
            : s.catalog;
      return (
        ((_ == null ? void 0 : _.enroll_status) === "OPT_IN" ||
          ((_ == null ? void 0 : _.enroll_status) === "OPT_OUT" &&
            (_ == null || (u = _.action_metadata) == null ? void 0 : u.type) ===
              "DEFAULT" &&
            n !== "MANUAL" &&
            g()) ||
          (a &&
            (_ == null ? void 0 : _.enroll_status) === "OPT_OUT" &&
            (_ == null || (c = _.action_metadata) == null ? void 0 : c.type) ===
              "DEFAULT")) &&
        (p == null ? void 0 : p.enroll_status) === "OPT_OUT" &&
        o("AdCreativeFeatureActionTypeUtils").isExplicitAdvertiserActionType(
          p == null || (d = p.action_metadata) == null ? void 0 : d.type,
        ) &&
        (w() || C(void 0, o("AdsAPIAdgroupRecordUtils").isExistingPostAd(e), r))
      );
    }
    function w() {
      return r("justknobx")._("8799");
    }
    function A(e, t, a, i) {
      (t === void 0 && (t = "MANUAL"), i === void 0 && (i = !1));
      var l = n("AdsAdgroupFormatTransformationMutators"),
        s = l.adsAdgroupMixedCollageRelevanceOptInMutator,
        u = l.adsAdgroupReactiveControlOptionOptInWithBoundleMutationMutator;
      if (
        (t !== "MANUAL" &&
          o(
            "AdsGovernedCreativeFeaturesMutators",
          ).isCreativeSetupGovernanceEnabled() &&
          o(
            "AdsCreativeEnrollmentDefaultOnStoreUtils",
          ).isCreativeEnrollmentDefaultOnVetoedForSelectedAccount("catalog")) ||
        (t !== "MANUAL" &&
          o(
            "AdsConnectedSourcesProductsOptOutUtils",
          ).shouldSkipDefaultCatalogForStickyProductsOptOut(e))
      )
        return e;
      var c = N(t),
        d = o("AdsMutators").chain(
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.catalog.enroll_status.set("OPT_IN"),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.catalog.action_metadata.type.set(t),
        )(e);
      return (
        M(e, "sa_collection", t, a, i) ||
          (d = u(d, "sa_collection", "catalog", c)),
        r("justknobx")._("1114") &&
          !M(e, "carousel", t, a, i) &&
          (d = u(d, "carousel", "catalog", c)),
        (d = s(d)),
        d
      );
    }
    function F(e, t) {
      t === void 0 && (t = "MANUAL");
      var r = n("AdsAdgroupFormatTransformationMutators"),
        o = r.adsAdgroupReactiveControlOptionOptOutWithBoundleMutationMutator,
        a = N(t),
        i = o(e, "sa_collection", "catalog", void 0, a);
      return ((i = o(i, "carousel", "catalog", void 0, a)), i);
    }
    function O(e, t) {
      var n,
        a,
        i,
        l,
        s =
          (n = t.creative) == null ||
          (n = n.degrees_of_freedom_spec) == null ||
          (n = n.creative_features_spec) == null
            ? void 0
            : n.product_extensions,
        u = s == null || (a = s.action_metadata) == null ? void 0 : a.type,
        c =
          s == null ||
          (i = s.customizations) == null ||
          (i = i.pe_carousel) == null
            ? void 0
            : i.enroll_status,
        d =
          s == null ||
          (l = s.customizations) == null ||
          (l = l.pe_carousel) == null ||
          (l = l.action_metadata) == null
            ? void 0
            : l.type;
      return o("AdsMutators").chain.apply(
        o("AdsMutators"),
        ((s == null ? void 0 : s.enroll_status) === "OPT_OUT" &&
        u != null &&
        o("AdCreativeFeatureActionTypeUtils").isExplicitAdvertiserActionType(u)
          ? [
              r(
                "AdsAdgroupRecordAccessors",
              ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.action_metadata.type.set(
                u,
              ),
            ]
          : []
        ).concat(
          c === "OPT_OUT" &&
            d != null &&
            o(
              "AdCreativeFeatureActionTypeUtils",
            ).isExplicitAdvertiserActionType(d)
            ? [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.customizations.pe_carousel.enroll_status.set(
                  c,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.customizations.pe_carousel.action_metadata.type.set(
                  d,
                ),
              ]
            : [],
        ),
      )(e);
    }
    function B(e, t, n) {
      return e && !(t === 1 && y(n));
    }
    function W() {
      return r("justknobx")._("8513")
        ? o("Instant").now()
        : Math.floor((e || (e = r("performanceAbsoluteNow")))() / 1e3);
    }
    ((l.getProductExtensionsSpec = c),
      (l.isPEVisibleProductsAdexGKOrLLMGKEnabled = _),
      (l.isPENestedViewTransactionalSaveEnabled = f),
      (l.isCatalogSaveTurnsOffOptInWithoutProductSetEnabled = g),
      (l.isPEProductsToggleGatingEnabled = h),
      (l.isPELLMRelevanceEPAEnabled = y),
      (l.isPELLMProductsSectionInCreativeSetupEnabled = C),
      (l.isPEProductsSectionNoSessionEnabled = b),
      (l.isPEVisibleProductsRemoveProductsEnabled = v),
      (l.hasVirtualProductSetId = S),
      (l.isCatalogFormatOptedOutByHand = R),
      (l.getVirtualProductSetIdFromAdgroup = L),
      (l.getSelectedRelevancyStrategyIDFromAdgroup = E),
      (l.hasLLMRelevanceStrategySelected = k),
      (l.hasSelectedRelevancyStrategyIgnoringGK = I),
      (l.getSelectedRelevancyStrategyIDIgnoringGK = T),
      (l.getLLMStrategySelectionFromRelevancySpec = D),
      (l.getVirtualProductSetIDFromRelevancySpec = x),
      (l.hasVirtualProductSetIDFromRelevancySpec = $),
      (l.mayBeDeleteAdExtensionsRelevancySpecFromAdgroup = P),
      (l.applyVirtualPsetCatalogAndFormatOptIn = A),
      (l.applyVirtualPsetCatalogAndFormatOptOut = F),
      (l.keepFormatChoicesMadeByHand = O),
      (l.isExistingPostExcludedFromLLMRelevance = B),
      (l.getRelevanceCooldownStartSeconds = W));
  },
  98,
);
