__d(
  "AdsEditorCampaignStructureStore",
  [
    "AdDraftFragmentSource",
    "AdFLEXConfig",
    "AdsAdgroupListBatchLoadedDataActionFlux",
    "AdsApplicationUtils",
    "AdsCampaignListBatchLoadedActionFlux",
    "AdsCopyCopyCompletedDataActionFlux",
    "AdsCreateCompletedActionFlux",
    "AdsCrepeNavigationUtils",
    "AdsDataAtom",
    "AdsDraftGroupByUtils",
    "AdsDuplicationOpenHiddenEditorActionFlux",
    "AdsDuplicationPreloadEditorOnHoverExperimentUtils",
    "AdsEditingAdgroupEditorContext",
    "AdsEditingCampaignEditorContext",
    "AdsEditingCampaignGroupEditorContext",
    "AdsExperimentsToolbarTestButtonModalActionFlux",
    "AdsInterfacesRouteUpdateParamsDataActionFlux",
    "AdsMgmtDrawerToggleDataActionFlux",
    "AdsMgmtDrawerToggleTabActionFlux",
    "AdsPEAdgroupSelectionSelectAllActionFlux",
    "AdsPECampaignGroupSelectionSelectAllActionFlux",
    "AdsPECampaignSelectionSelectAllActionFlux",
    "AdsPEFluxAdSelectionIdClickedActionFlux",
    "AdsPEFluxCampaignGroupSelectionIdClickedActionFlux",
    "AdsPEFluxCampaignSelectionIdClickedActionFlux",
    "AdsPERouterHelper",
    "AdsSelectorUtils",
    "FluxReduceStore",
    "distinctArray",
    "gkx",
    "immutable",
    "isAdsSimpleCreateSurface",
    "isEmpty",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = "campaignGroupIDs",
      p = "selectedIDs",
      _ = "currentLevel",
      f = "packageID",
      g = r("immutable").Record(
        ((e = {}),
        (e[m] = r("immutable").List([])),
        (e[p] = []),
        (e[_] = "L3"),
        (e[f] = r("immutable").List([])),
        e),
      ),
      h = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getInitialState = function () {
            return r("observeRuntimeType")(
              g(),
              "AdsEditorCampaignStructureStore.getInitialState.return",
            );
          }),
          (n.__getActionTypes = function () {
            return r("observeRuntimeType")(
              [
                o("AdsAdgroupListBatchLoadedDataActionFlux").actionType,
                o("AdsCampaignListBatchLoadedActionFlux").actionType,
                o("AdsCopyCopyCompletedDataActionFlux").actionType,
                o("AdsCreateCompletedActionFlux").actionType,
                o("AdsInterfacesRouteUpdateParamsDataActionFlux").actionType,
                o("AdsMgmtDrawerToggleDataActionFlux").actionType,
                o("AdsMgmtDrawerToggleTabActionFlux").actionType,
                o("AdsPEAdgroupSelectionSelectAllActionFlux").actionType,
                o("AdsPECampaignGroupSelectionSelectAllActionFlux").actionType,
                o("AdsPECampaignSelectionSelectAllActionFlux").actionType,
                o("AdsPEFluxAdSelectionIdClickedActionFlux").actionType,
                o("AdsPEFluxCampaignGroupSelectionIdClickedActionFlux")
                  .actionType,
                o("AdsPEFluxCampaignSelectionIdClickedActionFlux").actionType,
                o("AdsExperimentsToolbarTestButtonModalActionFlux").actionType,
                o("AdsDuplicationOpenHiddenEditorActionFlux").actionType,
              ],
              "AdsEditorCampaignStructureStore.__getActionTypes.return",
            );
          }),
          (n.__getDependencyStores = function () {
            return [];
          }),
          (n.reduce = function (t, n) {
            var e = n.action;
            switch (
              (r("observeRuntimeType")(
                t,
                "AdsEditorCampaignStructureStore.reduce.state",
              ),
              (d || (d = r("AdsDataAtom"))).isDispatching() &&
                this.getDispatcher().waitFor(
                  this.getDependencyDispatchTokens(),
                ),
              e.type)
            ) {
              case o("AdsCampaignListBatchLoadedActionFlux").actionType:
              case o("AdsAdgroupListBatchLoadedDataActionFlux").actionType: {
                var a = r("AdsPERouterHelper").getRouter().getParams();
                if (r("isAdsSimpleCreateSurface")())
                  return r("observeRuntimeType")(
                    E(t),
                    "AdsEditorCampaignStructureStore.reduce.return",
                  );
                if (a.tray) {
                  var i = v(t);
                  return (
                    (i = i.set(_, x(a.section))),
                    r("observeRuntimeType")(
                      k(i, e),
                      "AdsEditorCampaignStructureStore.reduce.return",
                    )
                  );
                }
                return r("observeRuntimeType")(
                  t,
                  "AdsEditorCampaignStructureStore.reduce.return",
                );
              }
              case o("AdsExperimentsToolbarTestButtonModalActionFlux")
                .actionType:
                return e.showModal
                  ? r("observeRuntimeType")(
                      v(t),
                      "AdsEditorCampaignStructureStore.reduce.return",
                    )
                  : r("observeRuntimeType")(
                      t,
                      "AdsEditorCampaignStructureStore.reduce.return",
                    );
              case o("AdsDuplicationOpenHiddenEditorActionFlux").actionType:
                return o(
                  "AdsDuplicationPreloadEditorOnHoverExperimentUtils",
                ).isEligibleForPreloadEditorOnHoverSilent() ||
                  o(
                    "AdsDuplicationPreloadEditorOnHoverExperimentUtils",
                  ).isEligibleForPreloadEditorOnSelectSilent()
                  ? e.fromInitialLoad === !0
                    ? r("observeRuntimeType")(
                        b(t),
                        "AdsEditorCampaignStructureStore.reduce.return",
                      )
                    : r("observeRuntimeType")(
                        v(t),
                        "AdsEditorCampaignStructureStore.reduce.return",
                      )
                  : r("observeRuntimeType")(
                      t,
                      "AdsEditorCampaignStructureStore.reduce.return",
                    );
              case o("AdsMgmtDrawerToggleTabActionFlux").actionType:
                return r("observeRuntimeType")(
                  t.set(p, D(t)),
                  "AdsEditorCampaignStructureStore.reduce.return",
                );
              case o("AdsMgmtDrawerToggleDataActionFlux").actionType:
              case o("AdsPEFluxCampaignGroupSelectionIdClickedActionFlux")
                .actionType:
              case o("AdsPECampaignGroupSelectionSelectAllActionFlux")
                .actionType:
                return r("observeRuntimeType")(
                  S(t),
                  "AdsEditorCampaignStructureStore.reduce.return",
                );
              case o("AdsPEFluxCampaignSelectionIdClickedActionFlux")
                .actionType:
              case o("AdsPEFluxAdSelectionIdClickedActionFlux").actionType:
              case o("AdsPECampaignSelectionSelectAllActionFlux").actionType:
              case o("AdsPEAdgroupSelectionSelectAllActionFlux").actionType:
                return r("observeRuntimeType")(
                  R(t),
                  "AdsEditorCampaignStructureStore.reduce.return",
                );
              case o("AdsInterfacesRouteUpdateParamsDataActionFlux")
                .actionType: {
                var l,
                  s = e.data || {},
                  u = s.context || {},
                  c = (l = u.shouldEditorBeHidden) != null ? l : !1;
                return r("observeRuntimeType")(
                  L(t, c),
                  "AdsEditorCampaignStructureStore.reduce.return",
                );
              }
              case o("AdsCopyCopyCompletedDataActionFlux").actionType:
                return r("observeRuntimeType")(
                  r("isAdsSimpleCreateSurface")() ? t : T(t, e),
                  "AdsEditorCampaignStructureStore.reduce.return",
                );
              case o("AdsCreateCompletedActionFlux").actionType:
                return r("observeRuntimeType")(
                  r("isAdsSimpleCreateSurface")() ? t : I(t, e),
                  "AdsEditorCampaignStructureStore.reduce.return",
                );
              default:
                return r("observeRuntimeType")(
                  t,
                  "AdsEditorCampaignStructureStore.reduce.return",
                );
            }
          }),
          t
        );
      })(r("FluxReduceStore"));
    h.__moduleID = i.id;
    function y() {
      return (
        (d || (d = r("AdsDataAtom"))).waitFor(
          (s || (s = o("AdsSelectorUtils"))).getStoreDispatchTokens(
            [
              r("AdsEditingCampaignEditorContext")
                .selectedCampaignGroupIDsSelector,
            ],
            r("AdsEditingCampaignEditorContext"),
          ),
        ),
        d.waitFor(
          s.getStoreDispatchTokens(
            [
              r("AdsEditingAdgroupEditorContext")
                .selectedCampaignGroupIDsSelector,
            ],
            r("AdsEditingAdgroupEditorContext"),
          ),
        ),
        (u || (u = r("distinctArray")))(
          r("AdsEditingCampaignEditorContext")
            .selectedCampaignGroupIDsSelector(
              r("AdsEditingCampaignEditorContext"),
            )
            .concat(
              r(
                "AdsEditingAdgroupEditorContext",
              ).selectedCampaignGroupIDsSelector(
                r("AdsEditingAdgroupEditorContext"),
              ),
            ),
        )
      );
    }
    function C() {
      var e;
      return (
        (d || (d = r("AdsDataAtom"))).waitFor(
          (s || (s = o("AdsSelectorUtils"))).getStoreDispatchTokens(
            [
              r("AdsEditingCampaignGroupEditorContext")
                .selectedCampaignGroupsSelector,
            ],
            r("AdsEditingCampaignGroupEditorContext"),
          ),
        ),
        Array(
          (e = r("AdsEditingCampaignGroupEditorContext")
            .selectedCampaignGroupsSelector(
              r("AdsEditingCampaignGroupEditorContext"),
            )
            .at(0)) == null || (e = e.ad_creation_package_config) == null
            ? void 0
            : e.id,
        )
      );
    }
    function b(e) {
      r("observeRuntimeType")(
        e,
        "AdsEditorCampaignStructureStore.handleEditorInitWithSelectedIDs.state",
      );
      var t = r("AdsPERouterHelper").getRouter().getParams(),
        n = t.selected_campaign_ids;
      return (
        n && n.size === 0 && (n = y()),
        r("observeRuntimeType")(
          e.set(m, r("immutable").List(n)).set(p, D(e)),
          "AdsEditorCampaignStructureStore.handleEditorInitWithSelectedIDs.return",
        )
      );
    }
    function v(e) {
      r("observeRuntimeType")(
        e,
        "AdsEditorCampaignStructureStore.handleEditorInit.state",
      );
      var t = e.campaignGroupIDs;
      return t.size === 0
        ? r("observeRuntimeType")(
            S(e),
            "AdsEditorCampaignStructureStore.handleEditorInit.return",
          )
        : r("observeRuntimeType")(
            e,
            "AdsEditorCampaignStructureStore.handleEditorInit.return",
          );
    }
    function S(e) {
      (r("observeRuntimeType")(
        e,
        "AdsEditorCampaignStructureStore.handleCampaignGroupSelectionIDClicked.state",
      ),
        (d || (d = r("AdsDataAtom"))).waitFor(
          (s || (s = o("AdsSelectorUtils"))).getStoreDispatchTokens(
            [
              r("AdsEditingCampaignGroupEditorContext")
                .selectedCampaignGroupIDsSelector,
            ],
            r("AdsEditingCampaignGroupEditorContext"),
          ),
        ));
      var t = r(
          "AdsEditingCampaignGroupEditorContext",
        ).selectedCampaignGroupIDsSelector(
          r("AdsEditingCampaignGroupEditorContext"),
        ),
        n = C();
      return r("observeRuntimeType")(
        e
          .set(m, r("immutable").List(t))
          .set(f, r("immutable").List(n))
          .set(p, D(e)),
        "AdsEditorCampaignStructureStore.handleCampaignGroupSelectionIDClicked.return",
      );
    }
    function R(e) {
      r("observeRuntimeType")(
        e,
        "AdsEditorCampaignStructureStore.handleCampaignAdgroupSelectionIDClicked.state",
      );
      var t = e.get(m);
      return r("observeRuntimeType")(
        e.set(m, r("immutable").List(t.concat(y()).toSet())).set(p, D(e)),
        "AdsEditorCampaignStructureStore.handleCampaignAdgroupSelectionIDClicked.return",
      );
    }
    function L(e, t) {
      (r("observeRuntimeType")(
        e,
        "AdsEditorCampaignStructureStore.handleRouteChange.state",
      ),
        r("observeRuntimeType")(
          t,
          "AdsEditorCampaignStructureStore.handleRouteChange.shouldEditorBeHidden",
        ));
      var n = e;
      if (o("AdsApplicationUtils").isPowerEditor()) {
        if (r("isAdsSimpleCreateSurface")())
          return r("observeRuntimeType")(
            E(e),
            "AdsEditorCampaignStructureStore.handleRouteChange.return",
          );
        var a = r("AdsPERouterHelper").getRouter().getParams(),
          i = o("AdsCrepeNavigationUtils").isInCreationPackageFlow(a.section);
        if (!a.tray && !i)
          return r("observeRuntimeType")(
            g(),
            "AdsEditorCampaignStructureStore.handleRouteChange.return",
          );
        if (a.selected_campaign_ids && a.selected_campaign_ids.size > 0)
          if (t) n = e.set(m, r("immutable").List([]));
          else {
            var l = e.get(m);
            n = e.set(
              m,
              i
                ? a.selected_campaign_ids
                : l.concat(
                    r("immutable").List(
                      a.selected_campaign_ids.filter(function (e) {
                        return !l.includes(e);
                      }),
                    ),
                  ),
            );
          }
        n = n.set(_, x(a.section));
      }
      return r("observeRuntimeType")(
        n.set(p, D(n)),
        "AdsEditorCampaignStructureStore.handleRouteChange.return",
      );
    }
    function E(e) {
      var t, n, o;
      r("observeRuntimeType")(
        e,
        "AdsEditorCampaignStructureStore.handleSimpleCreateRouteChange.state",
      );
      var a = r("AdsPERouterHelper").getRouter().getParams(),
        i = a.selected_ad_ids,
        l = a.selected_adset_ids,
        s = a.selected_campaign_ids,
        u = (t = i == null ? void 0 : i.toArray()) != null ? t : [],
        c = (n = l == null ? void 0 : l.toArray()) != null ? n : [],
        d = (o = s == null ? void 0 : s.toArray()) != null ? o : [],
        f = d,
        g = "campaign";
      return (
        u.length > 0
          ? ((f = u), (g = "ad"))
          : c.length > 0 && ((f = c), (g = "ad_set")),
        r("observeRuntimeType")(
          e.set(m, r("immutable").List(d)).set(_, g).set(p, f),
          "AdsEditorCampaignStructureStore.handleSimpleCreateRouteChange.return",
        )
      );
    }
    function k(e, t) {
      (r("observeRuntimeType")(
        e,
        "AdsEditorCampaignStructureStore.removeDeletedCampaigns.state",
      ),
        r("observeRuntimeType")(
          t,
          "AdsEditorCampaignStructureStore.removeDeletedCampaigns.action",
        ));
      var n = function (t) {
          return t == null || t.length === 0;
        },
        o = new Set();
      for (var a of t.responses) {
        var i = a[0],
          l = a[1];
        e.campaignGroupIDs.contains(i) && n(l) && o.add(i);
      }
      return o.size > 0
        ? e.set(
            m,
            e.campaignGroupIDs.filter(function (e) {
              return !o.has(e);
            }),
          )
        : e;
    }
    function I(e, t) {
      var n;
      if (
        (r("observeRuntimeType")(
          e,
          "AdsEditorCampaignStructureStore.handleCreationComplete.state",
        ),
        r("observeRuntimeType")(
          t,
          "AdsEditorCampaignStructureStore.handleCreationComplete.action",
        ),
        t.campaignGroupIDs)
      ) {
        var o =
            t.creationSource ===
              r("AdDraftFragmentSource").CLICK_QUICK_CREATE ||
            t.creationSource ===
              r("AdDraftFragmentSource").CAMPAIGN_TEMPLATE_CREATION,
          a = o
            ? r("immutable").List(t.campaignGroupIDs)
            : e.get(m).concat(t.campaignGroupIDs);
        return r("observeRuntimeType")(
          e.set(m, a),
          "AdsEditorCampaignStructureStore.handleCreationComplete.return",
        );
      }
      var i = t.parentCampaignGroupID;
      return t.creationSource ===
        r("AdDraftFragmentSource").CLICK_QUICK_CREATE &&
        i != null &&
        (r("AdFLEXConfig") == null || (n = r("AdFLEXConfig").get()) == null
          ? void 0
          : n.shouldGetMessageMarketingCampaignGroup) !== !0 &&
        r("gkx")("23634")
        ? r("observeRuntimeType")(
            e.set(m, r("immutable").List([i])),
            "AdsEditorCampaignStructureStore.handleCreationComplete.return",
          )
        : r("observeRuntimeType")(
            e.set(m, e.get(m).concat(r("immutable").List(y()))),
            "AdsEditorCampaignStructureStore.handleCreationComplete.return",
          );
    }
    function T(e, t) {
      (r("observeRuntimeType")(
        e,
        "AdsEditorCampaignStructureStore.handleDuplicationComplete.state",
      ),
        r("observeRuntimeType")(
          t,
          "AdsEditorCampaignStructureStore.handleDuplicationComplete.action",
        ));
      var n = o("AdsDraftGroupByUtils").groupAdObjectIDsByLevel(t.fragments),
        a = [];
      if ((c || (c = r("isEmpty")))(n.campaign)) {
        var i = t.newParentCampaignGroupIds;
        a = i != null && i.length > 0 ? i : y();
      } else a = n.campaign;
      return t.shouldKeepOriginalsInCampaignTree
        ? r("observeRuntimeType")(
            e.set(
              m,
              r("immutable").List(
                (u || (u = r("distinctArray")))(e.get(m).toArray().concat(a)),
              ),
            ),
            "AdsEditorCampaignStructureStore.handleDuplicationComplete.return",
          )
        : r("observeRuntimeType")(
            e.set(m, r("immutable").List(a)),
            "AdsEditorCampaignStructureStore.handleDuplicationComplete.return",
          );
    }
    function D(e) {
      if (
        (r("observeRuntimeType")(
          e,
          "AdsEditorCampaignStructureStore.deriveSelectedIDs.state",
        ),
        o("AdsApplicationUtils").isPowerEditor())
      ) {
        var t,
          n,
          a,
          i = r("AdsPERouterHelper").getRouter().getParams(),
          l = i.section,
          s = i.selected_ad_ids,
          u = i.selected_adset_ids,
          c = i.selected_campaign_ids,
          d = (t = s == null ? void 0 : s.toArray()) != null ? t : [],
          m = (n = u == null ? void 0 : u.toArray()) != null ? n : [],
          p = (a = c == null ? void 0 : c.toArray()) != null ? a : [];
        if (l === "CAMPAIGN_OVERVIEW") {
          if (d.length > 0)
            return r("observeRuntimeType")(
              d,
              "AdsEditorCampaignStructureStore.deriveSelectedIDs.return",
            );
          if (m.length > 0)
            return r("observeRuntimeType")(
              m,
              "AdsEditorCampaignStructureStore.deriveSelectedIDs.return",
            );
          if (p.length > 0)
            return r("observeRuntimeType")(
              p,
              "AdsEditorCampaignStructureStore.deriveSelectedIDs.return",
            );
        }
        return r("observeRuntimeType")(
          l === "L3" ? p : l === "L2" ? m : l === "L1" ? d : e.selectedIDs,
          "AdsEditorCampaignStructureStore.deriveSelectedIDs.return",
        );
      }
      return r("observeRuntimeType")(
        e.selectedIDs,
        "AdsEditorCampaignStructureStore.deriveSelectedIDs.return",
      );
    }
    function x(e) {
      if (
        (r("observeRuntimeType")(
          e,
          "AdsEditorCampaignStructureStore.fromNavSectionToObjectLevel.section",
        ),
        e === "CAMPAIGN_OVERVIEW")
      ) {
        var t = r("AdsPERouterHelper").getRouter().getParams(),
          n = t.selected_ad_ids,
          o = t.selected_adset_ids,
          a = t.selected_campaign_ids;
        if ((n == null ? void 0 : n.size) > 0)
          return r("observeRuntimeType")(
            "ad",
            "AdsEditorCampaignStructureStore.fromNavSectionToObjectLevel.return",
          );
        if ((o == null ? void 0 : o.size) > 0)
          return r("observeRuntimeType")(
            "ad_set",
            "AdsEditorCampaignStructureStore.fromNavSectionToObjectLevel.return",
          );
        if ((a == null ? void 0 : a.size) > 0)
          return r("observeRuntimeType")(
            "campaign",
            "AdsEditorCampaignStructureStore.fromNavSectionToObjectLevel.return",
          );
      }
      switch (e) {
        case "L3":
          return r("observeRuntimeType")(
            "campaign",
            "AdsEditorCampaignStructureStore.fromNavSectionToObjectLevel.return",
          );
        case "L2":
          return r("observeRuntimeType")(
            "ad_set",
            "AdsEditorCampaignStructureStore.fromNavSectionToObjectLevel.return",
          );
        case "L1":
          return r("observeRuntimeType")(
            "ad",
            "AdsEditorCampaignStructureStore.fromNavSectionToObjectLevel.return",
          );
      }
      return r("observeRuntimeType")(
        "campaign",
        "AdsEditorCampaignStructureStore.fromNavSectionToObjectLevel.return",
      );
    }
    var $ = new h(d || (d = r("AdsDataAtom")));
    l.default = $;
  },
  98,
);
