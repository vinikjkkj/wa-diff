__d(
  "AdsPEFilterAndSortReducer",
  [
    "ActionFilterUtils",
    "AdsAccountBatchLoadedDataActionFlux",
    "AdsAccountStore",
    "AdsAdgroupSelectionClearDataActionFlux",
    "AdsCampaignGroupSelectionClearDataActionFlux",
    "AdsCampaignSelectionClearDataActionFlux",
    "AdsDataAtom",
    "AdsDraftDraftPublishCompletedDataActionFlux",
    "AdsDraftSelectionStore",
    "AdsGenericFilter",
    "AdsGenericFilterSet",
    "AdsGenericFilterSetUtil",
    "AdsInsightsGroupCountDataManagerJSResource",
    "AdsInsightsGroupDimensionConfigTypes",
    "AdsInsightsTableToggleSortActionFlux",
    "AdsInterfacesRouteUpdateParamsDataActionFlux",
    "AdsInterfacesRouter",
    "AdsMgmtCurrentLevelSortInfoSelector",
    "AdsMgmtSelectedAncestorIDsSelectors",
    "AdsNavigationChangeNavigationStateDataActionFlux",
    "AdsPEAdgroupAvailableIDStore",
    "AdsPEAnomalyDetectionFilterUtil",
    "AdsPECampaignAvailableIDStore",
    "AdsPECampaignGroupAvailableIDStore",
    "AdsPEFilterAndSortProvider",
    "AdsPEFilterAppliedAction",
    "AdsPEFilterAppliedActionFlux",
    "AdsPEFilterChangedActionFlux",
    "AdsPEFilterFields",
    "AdsPEFilterLiveDataManager",
    "AdsPEFilterLoadErrorActionFlux",
    "AdsPEFilterUIStateSelectors",
    "AdsPEFluxAdTableSetSortKeyActionFlux",
    "AdsPEFluxCampaignGroupTableSetSortKeyActionFlux",
    "AdsPEFluxCampaignTableSetSortKeyActionFlux",
    "AdsPEGroupConstants",
    "AdsPERefreshTableViewActionFlux",
    "AdsPESortLiveUtils",
    "AdsPerfInteractionUtil",
    "AdsPerfInteractionsController",
    "AdsRevertAdObjectsDataActionFlux",
    "AdsRevertSelectedAdObjectsDataActionFlux",
    "Bootloader",
    "FBLogger",
    "QPLSharing",
    "adsMgmtCurrentLevelSelector",
    "adsMgmtFilterAdjustedForParentSelectionForCurrentLevelSelector",
    "adsMgmtIsStartYourDaySelectors",
    "adsMgmtLoadIDRequestViewSpecParamsSelector",
    "adsMgmtNeedToLoadAllFilteredIDsSelector",
    "adsMgmtPagingDataSelector",
    "adsMgmtViewportSelector",
    "adsPECustomLabelFilterUtils",
    "adsPEManageAdsSectionSelector",
    "areEqual",
    "getErrorSafe",
    "hasDateChangeRelatedSortOrFilter",
    "hasLabelFilter",
    "isFalsey",
    "objectKeys",
    "qex",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = [].concat(o("AdsPEFilterUIStateSelectors").getFilterSet.getStores()),
      c = Array.from(new Set(r("adsMgmtPagingDataSelector").getStores())),
      d = [].concat(
        o(
          "AdsMgmtSelectedAncestorIDsSelectors",
        ).adsMgmtRelevantSelectionsMapSelector.getStores(),
        o(
          "AdsMgmtSelectedAncestorIDsSelectors",
        ).adsMgmtSelectedAncestorIDsSelector.getStores(),
      ),
      m = [r("AdsAccountStore"), r("AdsDraftSelectionStore")].concat(
        o("AdsPEFilterUIStateSelectors").getFilterSet.getStores(),
        c,
        d,
        o(
          "AdsMgmtCurrentLevelSortInfoSelector",
        ).adsMgmtCurrentLevelSortInfoSelector.getStores(),
        r("adsPEManageAdsSectionSelector").getStores(),
        r("adsMgmtLoadIDRequestViewSpecParamsSelector").getStores(),
        r("adsMgmtNeedToLoadAllFilteredIDsSelector").getStores(),
        r("adsMgmtCurrentLevelSelector").getStores(),
      ),
      p = m.map(function (e) {
        return e && e.getDispatchToken();
      }),
      _ = function (t) {
        return (
          !!t &&
          (r("hasLabelFilter")(t) ||
            o("adsPECustomLabelFilterUtils").hasCustomLabelFilter(t))
        );
      },
      f = function () {
        return d.some(function (e) {
          return e.hasChanged();
        });
      },
      g = function (n) {
        var t = r("adsMgmtCurrentLevelSelector")();
        return (n.error != null && !n.areIDsLoading) ||
          !t ||
          !(e || (e = r("areEqual")))(
            n.selectedIDsMapByLevel[t],
            o(
              "AdsMgmtSelectedAncestorIDsSelectors",
            ).adsMgmtRelevantSelectionsMapSelector(t),
          )
          ? !0
          : r("qex")._("3872") !== !0;
      },
      h = function (t, n) {
        n === void 0 && (n = !1);
        var e = o(
          "AdsInsightsGroupDimensionConfigTypes",
        ).coerceGroupingDimension(t);
        if (e != null) {
          var a = r("AdsAccountStore").getSelectedAccountID(),
            i = r("adsMgmtCurrentLevelSelector")(),
            l =
              i === "campaignGroup"
                ? "campaign"
                : i === "campaign"
                  ? "ad_set"
                  : null;
          if (a != null && l != null) {
            var s,
              u =
                (s = r(
                  "adsMgmtFilterAdjustedForParentSelectionForCurrentLevelSelector",
                )()) != null
                  ? s
                  : o("AdsPEFilterUIStateSelectors").getFilterSet(),
              c = r("adsMgmtLoadIDRequestViewSpecParamsSelector")(),
              d = c.datePreset,
              m = c.dateTimeRange,
              p = r("adsMgmtViewportSelector")(),
              _ =
                p != null
                  ? p.rowInterval[1] +
                    o("AdsPEGroupConstants").GROUP_VIEWPORT_BUFFER
                  : void 0;
            (r("QPLSharing").emitPoint(
              "LOAD_TABLE",
              "GROUPING_BOOTLOAD_START",
              {
                data: {
                  string: {
                    already_loaded: String(
                      r(
                        "AdsInsightsGroupCountDataManagerJSResource",
                      ).getModuleIfRequireable() != null,
                    ),
                  },
                },
              },
            ),
              r("Bootloader").loadModules(
                ["AdsInsightsGroupCountDataManager"],
                function (t) {
                  (r("QPLSharing").emitPoint(
                    "LOAD_TABLE",
                    "GROUPING_BOOTLOAD_END",
                  ),
                    t.loadGroupCounts(e, a, l, u, n, m, d, _));
                },
                "AdsPEFilterAndSortReducer",
              ));
          }
        }
      },
      y = function () {
        var e = r("adsMgmtCurrentLevelSelector")();
        if (!e) return !1;
        var t = r("adsMgmtLoadIDRequestViewSpecParamsSelector")(),
          n = t.sortInfoMap;
        return !(
          o("AdsPESortLiveUtils").isSortByError(n[e]) ||
          o("AdsPESortLiveUtils").isSortByChanged(n[e])
        );
      },
      C = function (t) {
        return t.data.changedParamKeys.date
          ? r("hasDateChangeRelatedSortOrFilter")(
              o(
                "AdsMgmtCurrentLevelSortInfoSelector",
              ).adsMgmtCurrentLevelSortInfoSelector(),
              o("AdsPEFilterUIStateSelectors").getFilterSet(),
            )
          : !1;
      },
      b = function (t) {
        var e = function (t) {
          return t == null ? void 0 : t.hasChanged();
        };
        return (u.some(e) &&
          !o("AdsGenericFilterSetUtil").completeMatchesExactly(
            t.filterSet,
            o("AdsPEFilterUIStateSelectors").getFilterSet(),
          )) ||
          r("adsPEManageAdsSectionSelector").getStores().some(e) ||
          o("AdsMgmtCurrentLevelSortInfoSelector").SORT_STORES.some(e) ||
          (r("AdsDraftSelectionStore").hasChanged() && v(t)) ||
          (r("AdsAccountStore").hasChanged() &&
            t.accountID !== r("AdsAccountStore").getSelectedAccountID()) ||
          (c.some(e) && S(t))
          ? !0
          : f() && g(t);
      },
      v = function (t) {
        var e = r("AdsAccountStore").getSelectedAccountID();
        if (e == null) return !1;
        var n = r("AdsDraftSelectionStore").getCached(e);
        if (!n.hasValue()) return !1;
        var o = t.draftID;
        return o == null ? !0 : n.getValue() !== o.getValue();
      },
      S = function (t) {
        var e = r("adsMgmtCurrentLevelSelector")();
        if (!e) return !1;
        var n = r("adsMgmtPagingDataSelector")(e);
        return t.currentPageByLevel[e] !== n.currentPage;
      };
    function R(e) {
      var t = r("adsMgmtCurrentLevelSelector")();
      if (t) {
        var n = r("adsMgmtLoadIDRequestViewSpecParamsSelector")(),
          o = n.sortInfoMap,
          a = o[t];
        if (a != null) return e.set("previousSortInfo", a);
      }
      return e;
    }
    function L(e) {
      return (
        o("ActionFilterUtils").isRecommendationFilter(e) ||
        o("ActionFilterUtils").isAnomalyFilter(e)
      );
    }
    function E() {
      try {
        return r("qex")._("1010") === !0;
      } catch (e) {
        return (
          r("FBLogger")("am_speed", "rev_sort_loaded_base_qe_unavailable")
            .catching(r("getErrorSafe")(e))
            .warn("Loaded-sort reverse QE value never reached the client"),
          !1
        );
      }
    }
    function k(e, t) {
      var n,
        a,
        i,
        l,
        s = r("adsMgmtCurrentLevelSelector")(),
        u = r("adsMgmtLoadIDRequestViewSpecParamsSelector")(),
        c = u.sortInfoMap,
        d = s ? c[s] : null,
        m =
          s === "campaignGroup"
            ? r("AdsPECampaignGroupAvailableIDStore")
            : s === "campaign"
              ? r("AdsPECampaignAvailableIDStore")
              : s === "adgroup"
                ? r("AdsPEAdgroupAvailableIDStore")
                : null,
        p =
          e.isLoadedSortReverseGuardEnabled &&
          (e.accountID !== r("AdsAccountStore").getSelectedAccountID() ||
            e.areIDsLoading ||
            r("AdsPEFilterLiveDataManager").hasPendingLoad() ||
            e.error != null ||
            L(e.filterSet)),
        _ =
          !p &&
          e.pendingLoadedSortReverse == null &&
          o("AdsPESortLiveUtils").canReverseSort(d, e.previousSortInfo, m),
        f =
          t &&
          e.pendingLoadedSortReverse == null &&
          !_ &&
          e.previousSortInfo == null &&
          e.accountID === r("AdsAccountStore").getSelectedAccountID() &&
          !e.areIDsLoading &&
          !r("AdsPEFilterLiveDataManager").hasPendingLoad() &&
          e.error == null &&
          !L(e.filterSet) &&
          s != null &&
          ((n =
            d == null || (a = d.sort[0]) == null
              ? void 0
              : a.comparisonColumnType) != null
            ? n
            : null) ===
            ((i =
              (l = e.loadedSortInfoByLevel[s]) == null ||
              (l = l.sort[0]) == null
                ? void 0
                : l.comparisonColumnType) != null
              ? i
              : null) &&
          o("AdsPESortLiveUtils").canReverseSort(
            d,
            e.loadedSortInfoByLevel[s],
            m,
          ) &&
          E();
      return {
        canReverse: _ || f,
        currentLevel: s,
        isFromLoadedSort: f,
        levelStore: m,
        newSortInfo: d,
      };
    }
    function I(e, t, n, r) {
      return e == null
        ? "no_level_store"
        : t == null
          ? r
            ? "ids_loading"
            : "no_prev_sort"
          : o("AdsPESortLiveUtils").isReversingPreviousSort(n, t)
            ? "store_partial"
            : "prev_sort_mismatch";
    }
    function T(e, t) {
      r("QPLSharing").emitPoint("LOAD_TABLE", "REVERSE_SORT_DECISION", {
        data:
          t == null
            ? { string: { reason: e } }
            : {
                int: {
                  available_count: t.getAvailableCount(),
                  available_ids: t.getAvailableIDs().length,
                },
                string: { reason: e },
              },
      });
    }
    function D(e, t) {
      var n,
        o = e,
        a = t.data.changedParamKeys;
      if (
        ((C(t) || r("adsMgmtNeedToLoadAllFilteredIDsSelector")() || b(o)) &&
          (o = $(o, t.type, a, _(t.data.params.filter_set))),
        ((n = t.data) == null || (n = n.params) == null
          ? void 0
          : n.group_by) != null)
      ) {
        var i,
          l = (i = t.data) == null ? void 0 : i.changedParamKeys;
        ((l == null ? void 0 : l.group_by) != null ||
          (l == null ? void 0 : l.section) != null ||
          (l == null ? void 0 : l.filter_set) != null ||
          (l == null ? void 0 : l.date) != null) &&
          h(t.data.params.group_by);
      }
      return o;
    }
    function x(e, t) {
      var n,
        o,
        a = e,
        i = t.data.changedParamKeys,
        l =
          i != null &&
          typeof i == "object" &&
          r("objectKeys")(i).length === 1 &&
          i.sort === !0,
        s =
          (n = t.data.context) == null ? void 0 : n.tableSortToggleObjectLevel,
        u = (o = t.data.context) == null ? void 0 : o.tableSortToggleID,
        c =
          typeof u == "number" &&
          Number.isSafeInteger(u) &&
          u > a.lastTableSortToggleID;
      c && typeof u == "number" && (a = a.set("lastTableSortToggleID", u));
      var d =
        c &&
        (function (e) {
          return e === "campaignGroup"
            ? s === "campaign"
            : e === "campaign"
              ? s === "ad_set"
              : e === "adgroup"
                ? s === "ad"
                : !1;
        })(r("adsMgmtCurrentLevelSelector")());
      return l &&
        (d || !a.isLoadedSortReverseGuardEnabled) &&
        k(a, d).canReverse
        ? a
        : D(a, t);
    }
    var $ = function (t, n, a, i) {
        var e, l, s;
        i === void 0 && (i = !1);
        var u = t,
          c = r("AdsAccountStore").getSelectedAccountID();
        if (
          (u.pendingLoadedSortReverse != null &&
            (u = u
              .set("pendingLoadedSortReverse", null)
              .set("previousSortInfo", null)
              .set("areIDsLoading", !1)),
          u.accountID !== c &&
            (u.isLoadedSortReverseGuardEnabled &&
              (u = u.set("previousSortInfo", null)),
            (u = u
              .set("isLoadedSortReverseGuardEnabled", !1)
              .set("loadedSortInfoByLevel", {}))),
          o(
            "adsMgmtIsStartYourDaySelectors",
          ).adsMgmtIsStartYourDaySectionSelector() && r("qex")._("3020") === !0)
        )
          return u;
        var d = r("adsMgmtCurrentLevelSelector")();
        if (r("isFalsey")(c) || !d || d === "topline") return u;
        var m = r("adsMgmtLoadIDRequestViewSpecParamsSelector")(),
          p = m.comparisonDateTimeRange,
          _ = m.datePreset,
          f = m.dateTimeRange,
          g = m.sortInfoMap,
          h = m.timezoneID;
        u = u.set("accountID", c);
        var y = o("AdsPEFilterUIStateSelectors").getFilterSet();
        u = u.set("filterSet", y);
        var C = o(
          "AdsMgmtSelectedAncestorIDsSelectors",
        ).adsMgmtRelevantSelectionsMapSelector(d);
        u = u.set(
          "selectedIDsMapByLevel",
          babelHelpers.extends(
            {},
            u.selectedIDsMapByLevel,
            ((e = {}), (e[d] = C), e),
          ),
        );
        var b = r("AdsDraftSelectionStore").getCached(c);
        u = u.set("draftID", b);
        var v = r("adsMgmtPagingDataSelector")(d);
        u = u.set(
          "currentPageByLevel",
          babelHelpers.extends(
            {},
            u.currentPageByLevel,
            ((l = {}), (l[d] = v.currentPage), l),
          ),
        );
        var S = g[d];
        ((u = u.set(
          "loadedSortInfoByLevel",
          babelHelpers.extends(
            {},
            u.loadedSortInfoByLevel,
            ((s = {}),
            (s[d] =
              u.areIDsLoading && u.loadedSortInfoByLevel[d] !== S ? null : S),
            s),
          ),
        )),
          (u = u.set("areIDsLoading", !0)),
          n !==
            o("AdsNavigationChangeNavigationStateDataActionFlux").actionType &&
            (u = u.set("areCountsLoading", !0)));
        var R = y,
          L = r("AdsAccountStore").getSelectedAccount().getValue(),
          E =
            a != null &&
            typeof a == "object" &&
            r("objectKeys")(a).length === 1 &&
            a.sort === !0,
          k = E && o("AdsPEFilterUIStateSelectors").hasFilters(),
          I = function (t) {
            r("AdsPEFilterLiveDataManager").loadIDsForFilterSet(
              c,
              t,
              C,
              g,
              b,
              d,
              v,
              f,
              h,
              p,
              _,
              a,
              i,
              k,
            );
          };
        if (R != null && o("ActionFilterUtils").isRecommendationFilter(R))
          r("Bootloader").loadModules(
            ["adsMgmtRecommendationsFilterSelector"],
            function (e) {
              var t = e({ adAccount: L, filterSet: y });
              t.match({
                error: function () {
                  ((R = o("ActionFilterUtils").generateAdditionalActionFilter(
                    R,
                    [],
                  )),
                    I(R));
                },
                loading: function () {
                  ((R = o("ActionFilterUtils").generateAdditionalActionFilter(
                    R,
                    [],
                  )),
                    I(R));
                },
                loaded: function (t) {
                  ((R = o("ActionFilterUtils").generateAdditionalActionFilter(
                    R,
                    t,
                  )),
                    I(R));
                },
              });
            },
            "AdsPEFilterAndSortReducer",
          );
        else if (R != null && o("ActionFilterUtils").isAnomalyFilter(R)) {
          var T = o(
            "AdsPEAnomalyDetectionFilterUtil",
          ).extractAnomalyFilterFromAdsGenericFilterSet(R);
          T == null || T.value == null
            ? I(R)
            : r("Bootloader").loadModules(
                ["AdsAnomalyDetectionFilterCampaignsGraphQLDataLoader"],
                function (e) {
                  var t = {
                    since: f.start.substring(0, 10),
                    until: f.end.substring(0, 10),
                  };
                  if (L == null || L.account_id == null) {
                    ((R = o(
                      "ActionFilterUtils",
                    ).generateAdditionalAnomalyFilter(R, [])),
                      I(R));
                    return;
                  }
                  var n = Array.isArray(T.value) ? T.value : [String(T.value)];
                  e.load(L.account_id, n, t)
                    .then(function (e) {
                      T && e != null
                        ? ((R = o(
                            "ActionFilterUtils",
                          ).generateAdditionalAnomalyFilter(R, [
                            new (r("AdsGenericFilterSet"))([
                              new (r("AdsGenericFilter"))(
                                r("AdsPEFilterFields")
                                  .SEARCH_BY_CAMPAIGN_GROUP_IDS,
                                T.operator,
                                e,
                              ),
                            ]),
                          ])),
                          I(R))
                        : ((R = o(
                            "ActionFilterUtils",
                          ).generateAdditionalAnomalyFilter(R, [])),
                          I(R));
                    })
                    .catch(function (e) {
                      ((R = o(
                        "ActionFilterUtils",
                      ).generateAdditionalAnomalyFilter(R, [])),
                        I(R));
                    });
                },
                "AdsPEFilterAndSortReducer",
              );
        } else I(R);
        return u;
      },
      P = function (t, a) {
        var e,
          l,
          u = t;
        switch (((s || (s = r("AdsDataAtom"))).waitFor(p), a.type)) {
          case o("AdsPEFilterAppliedActionFlux").actionType:
            u = u
              .set("areCountsLoading", !1)
              .set("areIDsLoading", !1)
              .set("pendingLoadedSortReverse", null)
              .set("error", null);
            break;
          case o("AdsPEFilterLoadErrorActionFlux").actionType:
            u = u
              .set("areCountsLoading", !1)
              .set("areIDsLoading", !1)
              .set("pendingLoadedSortReverse", null)
              .set("error", a.error)
              .set("loadedSortInfoByLevel", {});
            break;
          case o("AdsDraftDraftPublishCompletedDataActionFlux").actionType:
            (((e =
              (l = o("AdsPerfInteractionUtil").getTracePolicy()) == null
                ? void 0
                : l.indexOf("edit")) != null
              ? e
              : -1) !== -1 &&
              r("AdsPerfInteractionsController").startInteraction(
                "am.editor.reload_in_same_level",
                i.id,
              ),
              (u = $(u, a.type, void 0, !0)));
            {
              var c,
                d =
                  (c = r("AdsInterfacesRouter").getOrNull()) == null
                    ? void 0
                    : c.getParams().group_by;
              d != null && h(d, !0);
            }
            u = u.set("previousSortInfo", null);
            break;
          case o("AdsAccountBatchLoadedDataActionFlux").actionType:
          case o("AdsRevertAdObjectsDataActionFlux").actionType:
          case o("AdsRevertSelectedAdObjectsDataActionFlux").actionType:
          case o("AdsAdgroupSelectionClearDataActionFlux").actionType:
          case o("AdsCampaignSelectionClearDataActionFlux").actionType:
          case o("AdsCampaignGroupSelectionClearDataActionFlux").actionType:
            u = $(u, a.type);
            {
              var m,
                _ =
                  (m = r("AdsInterfacesRouter").getOrNull()) == null
                    ? void 0
                    : m.getParams().group_by;
              _ != null && h(_);
            }
            u = u.set("previousSortInfo", null);
            break;
          case o("AdsPEFilterChangedActionFlux").actionType:
            break;
          case o("AdsInsightsTableToggleSortActionFlux").actionType: {
            var f = b(u),
              g = u.previousSortInfo,
              C = k(u, f),
              v = C.canReverse,
              S = C.currentLevel,
              L = C.isFromLoadedSort,
              E = C.levelStore,
              D = C.newSortInfo,
              P =
                u.areIDsLoading &&
                S != null &&
                u.loadedSortInfoByLevel[S] == null,
              N = f && v;
            u = R(u);
            var M = "stores_unchanged";
            if (N && S != null && E != null) {
              var w;
              M = L ? "reversed_loaded_base" : "reversed";
              var A = o("AdsPESortLiveUtils").reverseFilteredIDs(S, E, D),
                F = A.filteredIDs,
                O = A.totalCounts,
                B = u.isLoadedSortReverseGuardEnabled || L,
                W = B
                  ? { accountID: u.accountID, level: S, sortInfo: D }
                  : null;
              ((u = u
                .set("isLoadedSortReverseGuardEnabled", B)
                .set("pendingLoadedSortReverse", W)),
                B && (u = u.set("areIDsLoading", !0)),
                r("setTimeout")(function () {
                  (W != null &&
                    (n("AdsPEFilterAndSortProvider")()
                      .pendingLoadedSortReverse !== W ||
                      r("AdsAccountStore").getSelectedAccountID() !==
                        W.accountID ||
                      r("adsMgmtCurrentLevelSelector")() !== W.level)) ||
                    r("AdsPEFilterAppliedAction").dispatch(
                      { filteredIDs: F, totalCounts: O },
                      {
                        line: "901",
                        module: "AdsPEFilterAndSortReducer.js",
                        moduleID: i.id,
                      },
                    );
                }, 0),
                (u = u.set(
                  "loadedSortInfoByLevel",
                  babelHelpers.extends(
                    {},
                    u.loadedSortInfoByLevel,
                    ((w = {}), (w[S] = D), w),
                  ),
                )));
            } else f && ((M = I(E, g, D, P)), (u = $(u, a.type, { sort: !0 })));
            T(M, E);
            break;
          }
          case o("AdsPEFluxAdTableSetSortKeyActionFlux").actionType:
          case o("AdsPEFluxCampaignTableSetSortKeyActionFlux").actionType:
          case o("AdsPEFluxCampaignGroupTableSetSortKeyActionFlux")
            .actionType: {
            (y() && b(u) && (u = $(u, a.type, { sort: !0 })), (u = R(u)));
            break;
          }
          case o("AdsPERefreshTableViewActionFlux").actionType:
            (a.allLevels || a.adLevel === r("adsMgmtCurrentLevelSelector")()) &&
              (u = $(u, a.type));
            {
              var q,
                U =
                  (q = r("AdsInterfacesRouter").getOrNull()) == null
                    ? void 0
                    : q.getParams().group_by;
              U != null && h(U, !0);
            }
            break;
          case o("AdsInterfacesRouteUpdateParamsDataActionFlux").actionType: {
            u = x(u, a);
            break;
          }
          default:
            b(u) && (u = $(u, a.type));
        }
        return u;
      };
    l.reduce = P;
  },
  98,
);
