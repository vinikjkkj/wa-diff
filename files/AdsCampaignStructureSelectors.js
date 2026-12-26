__d(
  "AdsCampaignStructureSelectors",
  [
    "AdsAccountStore",
    "AdsAdObjectLevelToPESelectors",
    "AdsAdgroupCombinedIDNameStore",
    "AdsAdgroupDraftFragmentStore",
    "AdsCampaignCombinedIDNameStore",
    "AdsCampaignCombinedListStore",
    "AdsCampaignDraftFragmentStore",
    "AdsCampaignGroupDraftFragmentStore",
    "AdsCampaignStructureCollapseNodeProvider",
    "AdsCampaignStructureSearchAndFilterDataProvider",
    "AdsCampaignStructureTreeExperiments",
    "AdsCampaignStructureUtils",
    "AdsDynamicAdObjectsSelectors",
    "AdsEditorCampaignStructureStore",
    "AdsFluxHooks",
    "AdsLoadObjectUtils",
    "AdsLoadStateUtils_LEGACY",
    "AdsObjectTypeUtils",
    "AdsObjectTypes",
    "AdsObjectUtils",
    "AdsPECampaignGroupSelectors",
    "AdsPECampaignSelectors",
    "Laminar",
    "LoadObject",
    "adsCampaignStructureCurrentLevelSelector",
    "adsCampaignStructureSelectedIDsSelector",
    "adsCreateBranchSelector",
    "adsCreateDynamicSelector",
    "adsCreateSelector",
    "adsCreateSelectorsByLevel",
    "adsCreateStoreSelector",
    "adsPECrepeIsPackageSelector",
    "adsPEManageAdsSectionSelector",
    "adsUEditorCrepeCurrentLevelIDsSelector",
    "adsUEditorInjectEditingCampaignGroupContext",
    "cr:13012",
    "cr:16723",
    "createMapBy",
    "err",
    "filterNulls",
    "gkx",
    "immutable",
    "isFalsey",
    "isTruthy",
    "only",
    "react",
    "useAdsGatedMemo",
    "useIsCreativeTestingCampaignGroupSelection",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = (s || (s = o("react"))).useCallback,
      c = (e = n("cr:16723")) != null ? e : n("cr:13012"),
      d = [],
      m = r("adsCreateSelector")(
        [
          r("AdsAdgroupDraftFragmentStore").getFragmentsInDraftForSelector,
          r("AdsCampaignDraftFragmentStore").getFragmentsInDraftForSelector,
          r("AdsCampaignGroupDraftFragmentStore")
            .getFragmentsInDraftForSelector,
        ],
        function (t, n, o) {
          var e = r("AdsAccountStore").getSelectedAccountIDX();
          return [
            { objectType: r("AdsObjectTypes").ADGROUP, fragments: t(e) },
            { objectType: r("AdsObjectTypes").CAMPAIGN, fragments: n(e) },
            { objectType: r("AdsObjectTypes").CAMPAIGN_GROUP, fragments: o(e) },
          ];
        },
        { name: i.id + ".adsDraftFragmentGroupsSelector" },
      ),
      p = r("adsCreateSelectorsByLevel")(function (e) {
        return r("adsCreateSelector")(
          [
            o("AdsAdObjectLevelToPESelectors").getAllByFieldsSelectorMap.get(
              e,
              o("AdsPECampaignGroupSelectors").getAllByFieldsSelector,
            ),
            r("adsCreateBranchSelector")(
              r("adsPECrepeIsPackageSelector"),
              r("adsUEditorInjectEditingCampaignGroupContext")(
                r("adsUEditorCrepeCurrentLevelIDsSelector"),
              ),
              r("adsCampaignStructureSelectedIDsSelector"),
            ),
          ],
          function (n, a) {
            switch (e) {
              case "ad_set":
                return r("LoadObject").withValue(a, { creatorModuleID: i.id });
              case "ad":
                return o("AdsLoadObjectUtils")
                  .allByKey(n(a, { adset_id: null }))
                  .map(function (e) {
                    return Array.from(
                      e.reduce(function (e, t) {
                        return e.add(t.adset_id);
                      }, new Set()),
                    );
                  });
              default:
                return r("LoadObject").withValue([], { creatorModuleID: i.id });
            }
          },
          { name: i.id },
        );
      }),
      _ = r("adsCreateSelectorsByLevel")(function (e) {
        return r("adsCreateSelector")(
          [
            o("AdsAdObjectLevelToPESelectors").getAllByFieldsSelectorMap.get(
              e,
              o("AdsPECampaignGroupSelectors").getAllByFieldsSelector,
            ),
            r("adsCreateBranchSelector")(
              r("adsPECrepeIsPackageSelector"),
              r("adsUEditorInjectEditingCampaignGroupContext")(
                r("adsUEditorCrepeCurrentLevelIDsSelector"),
              ),
              r("adsCampaignStructureSelectedIDsSelector"),
            ),
          ],
          function (n, a) {
            switch (e) {
              case "campaign":
                return r("LoadObject").withValue(a, { creatorModuleID: i.id });
              case "ad_set":
                return o("AdsLoadObjectUtils")
                  .allByKey(n(a, { campaign_id: null }))
                  .map(function (e) {
                    return Array.from(
                      e.reduce(function (e, t) {
                        return e.add(t.campaign_id);
                      }, new Set()),
                    );
                  });
              case "ad":
                return o("AdsLoadObjectUtils")
                  .allByKey(n(a, { campaign_id: null }))
                  .map(function (e) {
                    return Array.from(
                      e.reduce(function (e, t) {
                        return e.add(t.campaign_id);
                      }, new Set()),
                    );
                  });
              default:
                return r("LoadObject").withValue([], { creatorModuleID: i.id });
            }
          },
          { name: i.id },
        );
      }),
      f = r("adsCreateSelectorsByLevel")(function (e) {
        return r("adsCreateBranchSelector")(
          r("adsPECrepeIsPackageSelector"),
          _[e],
          r("adsCreateStoreSelector")(
            [r("AdsEditorCampaignStructureStore")].concat(
              _.campaign.getStores("campaign"),
              _.ad_set.getStores("ad_set"),
              _.ad.getStores("ad"),
            ),
            function () {
              var e = r("AdsEditorCampaignStructureStore").getState()
                .currentLevel;
              switch (e) {
                case "campaign":
                  return _.campaign("campaign");
                case "ad_set":
                  return _.ad_set("campaign");
                case "ad":
                  return _.ad("campaign");
                default:
                  return r("LoadObject").withValue(d, {
                    creatorModuleID: i.id,
                  });
              }
            },
            { name: i.id },
          ),
        );
      }),
      g = r("adsCreateStoreSelector")(
        [r("AdsEditorCampaignStructureStore")].concat(
          _.campaign.getStores("campaign"),
          _.ad_set.getStores("ad_set"),
          _.ad.getStores("ad_set"),
        ),
        function () {
          return h(r("AdsEditorCampaignStructureStore"));
        },
        { name: i.id + ".campaignStructureSelectedCampaignGroupIDsSelector" },
      ),
      h = function (t) {
        var e = t.getState().campaignGroupIDs.toArray(),
          n = t.getState().selectedIDs,
          o = r("gkx")("11126");
        if (n.length !== 0 && (o || e.length === 0)) {
          var a = t.getState().currentLevel,
            i = _[a];
          if (i == null) return d;
          var l = i("campaign");
          return l.hasValue() ? l.getValueEnforcing() : d;
        }
        return e;
      },
      y = function (t, n, r) {
        var e;
        return t != null
          ? { isNew: n(t), selectionIndex: (e = r.get(t)) != null ? e : 0 }
          : null;
      };
    function C(e, t, n, r) {
      var o = y(e, r, n),
        a = y(t, r, n);
      return o == null || a == null
        ? 0
        : (o.isNew && a.isNew) || (!o.isNew && !a.isNew)
          ? o.selectionIndex - a.selectionIndex
          : o.isNew && !a.isNew
            ? -1
            : 1;
    }
    var b = r("adsCreateSelector")(
        [g, r("AdsCampaignGroupDraftFragmentStore").getIsNewSelector],
        function (t, n) {
          var e = Array.from(new Set(t)),
            r = e.reduce(function (e, t, n) {
              return e.set(t, n);
            }, new Map());
          return e.toSorted(function (e, t) {
            return C(e, t, r, n);
          });
        },
        { name: i.id + ".getCampaignGroupsIDsSelector" },
      ),
      v =
        c == null
          ? r("adsCreateSelector")(
              [],
              function () {
                return !1;
              },
              { name: i.id },
            )
          : r("adsCreateSelector")(
              [
                b,
                r("AdsCampaignGroupDraftFragmentStore").getIsNewSelector,
                c.fluxGetIsCreativeTestingSelector(),
              ],
              function (t, n, o) {
                var e = r("only")(t);
                return e != null && !n(e) && o(e).getValue() === !0;
              },
              { name: i.id },
            ),
      S = o("AdsDynamicAdObjectsSelectors").getAdsDynamicCampaignGroupSelector(
        "campaign_structure_tree",
      ),
      R = r("adsCreateSelector")(
        [b, r("adsCreateDynamicSelector")(S)],
        function (t, n) {
          return t.map(n);
        },
        { name: i.id + ".getCampaignStructureTreeSelector" },
      ),
      L = function (t) {
        return r("adsCreateSelector")(
          [r("adsCreateDynamicSelector")(S)],
          function (n) {
            return t == null || t === ""
              ? r("LoadObject").withError(
                  r("err")("No campaign group ID provided"),
                  { creatorModuleID: i.id },
                )
              : n(t);
          },
          { name: i.id },
        );
      },
      E = r("adsCreateStoreSelector")(
        [r("AdsCampaignCombinedListStore")].concat(
          r("AdsAccountStore").getSelectedAccount.getStores(),
          g.getStores(),
        ),
        function () {
          var e = r("AdsAccountStore").getSelectedAccount().getValue();
          return r("isFalsey")(e)
            ? new Map()
            : r("AdsCampaignCombinedListStore").getForCampaignGroups(
                e.account_id,
                g(),
              );
        },
        { name: i.id + ".campaignListStoreSelector" },
      ),
      k = r("adsCreateStoreSelector")(
        [r("AdsCampaignCombinedIDNameStore")].concat(
          r("AdsAccountStore").getSelectedAccount.getStores(),
        ),
        function (t) {
          var e = r("AdsAccountStore").getSelectedAccount().getValue();
          return !t || !t.length || r("isFalsey")(e)
            ? new Map()
            : r("AdsCampaignCombinedIDNameStore").getForCampaignGroups(
                e.account_id,
                t,
              );
        },
        { name: i.id + ".campaignIDNameListStoreSelector" },
      ),
      I = r("adsCreateSelector")(
        [g, k],
        function (t) {
          return T(t);
        },
        { name: i.id + ".campaignIDNameListLoadedSelector" },
      ),
      T = function (t) {
        return r("immutable").Map(k(t));
      },
      D = r("adsCreateSelector")(
        [I],
        function (t) {
          return x(t);
        },
        { name: i.id + ".flattenedCampaignListSelector" },
      ),
      x = function (t) {
        var e = [];
        return (
          t.forEach(function (t) {
            var n = t.getValue();
            if (n && n.length) {
              var r = n.map(function (e) {
                return e.id;
              });
              e = e.concat(r);
            }
          }),
          e
        );
      },
      $ = r("adsCreateStoreSelector")(
        [r("AdsAdgroupCombinedIDNameStore")].concat(
          r("AdsAccountStore").getSelectedAccount.getStores(),
        ),
        function (t) {
          var e = r("AdsAccountStore").getSelectedAccount().getValue();
          return !t || !t.length || r("isFalsey")(e)
            ? new Map()
            : r("AdsAdgroupCombinedIDNameStore").getForCampaigns(
                e.account_id,
                t,
              );
        },
        { name: i.id + ".adgroupIDNameListStoreSelector" },
      ),
      P = r("adsCreateSelector")(
        [D, $],
        function (t) {
          var e = $(t);
          return r("immutable").Map(e);
        },
        { name: i.id },
      ),
      N = r("adsCreateSelector")(
        [
          o("AdsPECampaignGroupSelectors").getAllByFieldsSelector,
          g,
          r("AdsCampaignGroupDraftFragmentStore").getIsNewSelector,
        ],
        function (t, n, r) {
          return w(t, n, r);
        },
        { name: i.id + ".campaignGroupIDAndNamesSelector" },
      ),
      M = r("adsCreateSelector")(
        [
          o("AdsPECampaignGroupSelectors").getAllByFieldsSelector,
          g,
          r("AdsCampaignGroupDraftFragmentStore").getIsNewSelector,
        ],
        function (t, n, r) {
          return o("AdsLoadObjectUtils").getLoadedValues(w(t, n, r));
        },
        { name: i.id + ".campaignGroupIDAndNamesLoadedSelector" },
      ),
      w = function (t, n, r) {
        var e = n.reduce(function (e, t, n) {
            return e.set(t, n);
          }, new Map()),
          a = t(n, { id: null, name: null }),
          i = a.sort(function (t, n) {
            var o, a;
            return C(
              (o = t.getValue()) == null ? void 0 : o.id,
              (a = n.getValue()) == null ? void 0 : a.id,
              e,
              r,
            );
          });
        return o("AdsLoadObjectUtils").getValuesFromMap(i);
      },
      A = r("adsCreateSelector")(
        [E, o("AdsPECampaignSelectors").getAllByFieldsSelector],
        function (t, n) {
          var e = o("AdsLoadStateUtils_LEGACY")
              .getLoadedValues(t)
              .reduce(function (e, t) {
                return e.concat(t.list);
              }, []),
            r = n(e, { id: null, name: null });
          return o("AdsLoadObjectUtils").getLoadedValuesFromMap(r);
        },
        { name: i.id },
      ),
      F = r("adsCreateSelector")(
        [P],
        function (t) {
          return o("AdsLoadObjectUtils")
            .getLoadedValuesFromMap(t)
            .reduce(function (e, t) {
              return e.concat(t);
            }, []);
        },
        { name: i.id },
      ),
      O = r("adsCreateSelector")(
        [M, I, P],
        function (t, n, r) {
          var e = 0;
          n.map(function (t) {
            t.hasValue() && (e += t.getValueEnforcing().length);
          });
          var o = 0;
          return (
            r.map(function (e) {
              e.hasValue() && (o += e.getValueEnforcing().length);
            }),
            {
              campaignGroupsCount: t.length,
              campaignsCount: e,
              adgroupsCount: o,
            }
          );
        },
        { name: i.id },
      ),
      B = r("adsCreateSelector")(
        [M, I, P],
        function (t, n, r) {
          return W(t, n, r);
        },
        { name: i.id },
      ),
      W = function (t, n, a) {
        var e = o("AdsLoadObjectUtils").getLoadedValuesByKey(n),
          i = o("AdsLoadObjectUtils").getLoadedValuesByKey(a),
          l = o("AdsCampaignStructureUtils").getFlatNodeProcessor(e, i);
        return t.map(function (e) {
          return l(r("AdsObjectTypes").CAMPAIGN_GROUP, {
            id: e.id,
            name: e.name,
          });
        });
      };
    function q(e) {
      return e === r("AdsObjectTypes").CAMPAIGN_GROUP
        ? r("AdsObjectTypes").CAMPAIGN
        : r("AdsObjectTypes").ADGROUP;
    }
    function U(e, t, n, o) {
      var a,
        i = e.children
          ? e.children.map(function (r) {
              return U(r, q(t), n, e.id);
            })
          : [];
      if (n.has(e.id)) {
        var l = n.get(e.id);
        l && (i = V(i, l));
      }
      var s = e.name,
        u = !1,
        c = !1,
        d = e.status,
        m =
          (a = n.get(r("AdsAccountStore").getSelectedAccountIDX())) == null
            ? void 0
            : a.find(function (t) {
                return t.id === e.id;
              });
      return (
        m != null &&
          ((s = m.hasFragmentName === !0 ? m.name : e.name),
          (u = !0),
          (c = m.isNew === !0),
          (d = m.status)),
        {
          id: e.id,
          isCollapsed: !1,
          fragmentID: e.fragmentID,
          packageConfigID: e.packageConfigID,
          isDraft: u,
          isNew: c,
          name: s,
          objectType: t,
          parentID: o != null ? o : void 0,
          hasChildren: i.length > 0,
          status: d,
          children: i,
        }
      );
    }
    function V(e, t) {
      var n = r("createMapBy")(t, function (e) {
          return e.id;
        }),
        o = r("createMapBy")(e, function (e) {
          return e.id;
        });
      return (
        o.forEach(function (e, t) {
          var r = n.get(t);
          r != null
            ? ((r.children = V(e.children, r.children)),
              (r.hasChildren = r.children.length > 0),
              r.hasFragmentName !== !0 && (r.name = e.name))
            : n.set(t, e);
        }),
        Array.from(n.values())
      );
    }
    var H = r("adsCreateSelector")(
        [o("AdsPECampaignGroupSelectors").getByFieldsSelector, g],
        function (t, n) {
          var e;
          return (
            new Set(n).size === 0 ||
            !r("isTruthy")(
              (e = t(n[0], { ad_creation_package_config: null }).getValue()) ==
                null || (e = e.ad_creation_package_config) == null
                ? void 0
                : e.id,
            )
          );
        },
        { name: i.id + ".canUseFastTreeSelector" },
      ),
      G = function (t) {
        return r("adsCreateSelector")(
          [m, L(t)],
          function (n, r) {
            return te(n, [t], [r]);
          },
          { name: i.id },
        );
      },
      z = function (t) {
        return r("adsCreateSelector")(
          [G(t)],
          function (t) {
            return t.hasValue() ? t.getValueEnforcing() : [];
          },
          { name: i.id },
        );
      },
      j = r("adsCreateSelector")(
        [m, b, R],
        function (t, n, r) {
          return te(t, n, r);
        },
        { name: i.id },
      ),
      K = r("adsCreateSelector")(
        [j],
        function (t) {
          return t.hasValue() ? t.getValueEnforcing() : [];
        },
        { name: i.id },
      ),
      Q = r("adsCreateBranchSelector")(
        H,
        K,
        B,
        !0,
        i.id + ".getFlatTreeItemsSelector",
      ),
      X = r("adsCreateSelector")(
        [Q, r("AdsCampaignStructureCollapseNodeProvider").toFluxSelector()],
        function (t, n) {
          return o("AdsCampaignStructureUtils").flattenNodeTreeMutable(
            t,
            n,
            !1,
            o(
              "AdsCampaignStructureTreeExperiments",
            ).shouldUseEfficientCSTRendering(),
          );
        },
        { name: i.id + ".getFlatTreeItemsRawSelector" },
      ),
      Y = function (t, n) {
        return o("AdsCampaignStructureUtils").flattenNodeTreeMutable(
          t,
          n,
          !0,
          o(
            "AdsCampaignStructureTreeExperiments",
          ).shouldUseEfficientCSTRendering(),
        );
      },
      J = r("adsCreateSelector")(
        [Q, r("AdsCampaignStructureCollapseNodeProvider").toFluxSelector()],
        function (t, n) {
          return Y(t, n);
        },
        { name: i.id },
      ),
      Z = r("adsCreateSelector")(
        [Q],
        function (t) {
          var e = t.length,
            n = 0,
            r = 0;
          return (
            t.forEach(function (e) {
              ((n += e.children.length),
                e.children.forEach(function (e) {
                  r += e.children.length;
                }));
            }),
            { campaignGroupsCount: e, campaignsCount: n, adgroupsCount: r }
          );
        },
        { name: i.id },
      ),
      ee = r("adsCreateBranchSelector")(
        H,
        Z,
        O,
        !0,
        i.id + ".getTreeItemsV3CountSelector",
      ),
      te = function (t, n, a) {
        var e,
          l = o("AdsLoadObjectUtils").allForceWithValues(a),
          s = new Map(),
          u = [];
        for (var c of t) {
          var d = c.fragments,
            m = c.objectType;
          for (var p of d.entries()) {
            var _ = p[0],
              f = p[1];
            if (f.hasValueWithoutError()) {
              var g,
                h = f.getValueEnforcing(),
                y = (g = h.values.get("name")) == null ? void 0 : g.newValue,
                C = h.fragmentID;
              m === "CAMPAIGN_GROUP" && u.push(h);
              var b = h.parentAdObjectID;
              if (b == null && m === "CAMPAIGN_GROUP")
                b = r("AdsAccountStore").getSelectedAccountIDX();
              else if (b == null && m === "CAMPAIGN") {
                var v,
                  S =
                    (v = h.values.get("campaign_id")) == null
                      ? void 0
                      : v.newValue;
                S != null && (b = S);
              }
              if (o("AdsCampaignStructureUtils").isFBID(C)) {
                var R,
                  L,
                  E,
                  k = (R = s.get(b)) != null ? R : [],
                  I = (L = s.get(_)) != null ? L : [];
                (k.push({
                  children: I,
                  hasChildren: I.length > 0,
                  hasFragmentName: y != null,
                  fragmentID: C,
                  id: _,
                  isCollapsed: !1,
                  isDraft: !0,
                  isNew: h.action === "add",
                  name: y != null ? y : "",
                  objectType: m,
                  parentID: b,
                  status:
                    (E = h.values.get("status")) == null ? void 0 : E.newValue,
                }),
                  s.set(b, k));
              }
            }
          }
        }
        if (l.hasError())
          return r("LoadObject").withError(l.getErrorEnforcing(), {
            creatorModuleID: i.id,
          });
        if (l.hasValue() && l.getValueEnforcing() == null) {
          var T,
            D =
              (T = s.get(r("AdsAccountStore").getSelectedAccountIDX())) == null
                ? void 0
                : T.find(function (e) {
                    return e.id === n[0];
                  });
          if (D == null)
            return r("LoadObject").withError(
              r("err")(
                "Campaign structure tree missing draft, non-draft top-level campaign group",
              ),
              { creatorModuleID: i.id },
            );
        }
        return r("LoadObject").withValue(
          r("filterNulls")(
            ((e = l.getValue()) != null ? e : []).map(function (e, t) {
              var o,
                a,
                i = u.find(function (e) {
                  return e.objectID === n[t];
                });
              return e == null && i == null
                ? null
                : U(
                    e != null
                      ? e
                      : {
                          id: n[t],
                          fragmentID: i == null ? void 0 : i.fragmentID,
                          packageConfigID:
                            i == null || (o = i.adCreationPackageConfig) == null
                              ? void 0
                              : o.id,
                          children: [],
                          name: "",
                          status:
                            i == null || (a = i.values.get("status")) == null
                              ? void 0
                              : a.newValue,
                        },
                    r("AdsObjectTypes").CAMPAIGN_GROUP,
                    s,
                    null,
                  );
            }),
          ),
          { creatorModuleID: i.id },
        );
      };
    function ne() {
      var e = o("AdsFluxHooks").useAdsSelector(Q),
        t = o("Laminar").useProvider(
          r("AdsCampaignStructureCollapseNodeProvider"),
        ),
        n = o("AdsFluxHooks").useAdsSelector(b),
        a = r("useIsCreativeTestingCampaignGroupSelection")(n),
        i = u(
          function () {
            var n = Y(e, t);
            return a
              ? n.filter(function (e) {
                  return e.objectType !== r("AdsObjectTypes").CAMPAIGN;
                })
              : n;
          },
          [e, t, a],
        );
      return r("useAdsGatedMemo")(
        o(
          "AdsCampaignStructureTreeExperiments",
        ).shouldUseEfficientCSTRendering(),
        i,
      );
    }
    function re(e, t) {
      var n = new Map();
      return (
        e.forEach(function (e, t) {
          n.has(e.id) || n.set(e.id, t);
        }),
        r("filterNulls")(
          t.map(function (e) {
            return n.get(e);
          }),
        )
          .sort(function (e, t) {
            return e - t;
          })
          .map(function (t) {
            return e[t];
          })
      );
    }
    var oe = r("adsCreateSelector")(
        [X, r("adsCampaignStructureSelectedIDsSelector")],
        function (t, n) {
          return o(
            "AdsCampaignStructureTreeExperiments",
          ).shouldUseEfficientCSTRendering()
            ? re(t, n)
            : n
                .map(function (e) {
                  return t.find(function (t) {
                    return t.id === e;
                  });
                })
                .filter(Boolean)
                .sort(function (e, n) {
                  return t.indexOf(e) - t.indexOf(n);
                });
        },
        { name: i.id },
      ),
      ae = function (t, n) {
        return t.filter(function (e) {
          return o("AdsObjectTypeUtils").toObjectLevel(e.objectType) === n;
        });
      },
      ie = r("adsCreateSelector")(
        [X, r("adsCampaignStructureCurrentLevelSelector")],
        function (t, n) {
          return ae(t, n);
        },
        { name: i.id + ".getFlattenedCurrentLevel" },
      ),
      le = r("adsCreateSelector")(
        [Q],
        function (t) {
          return ae(t, "campaign");
        },
        { name: i.id + ".getFlattenedCampaignGroups" },
      ),
      se = r("adsCreateSelector")(
        [Q],
        function (t) {
          return ae(t, "campaign").map(function (e) {
            var t = e.id;
            return t;
          });
        },
        { name: i.id },
      ),
      ue = r("adsCreateSelector")(
        [X],
        function (t) {
          return ae(t, "ad_set").map(function (e) {
            var t = e.id;
            return t;
          });
        },
        { name: i.id },
      ),
      ce = r("adsCreateSelector")(
        [X],
        function (t) {
          return ae(t, "ad").map(function (e) {
            var t = e.id;
            return t;
          });
        },
        { name: i.id },
      ),
      de = r("adsCreateSelector")(
        [ie],
        function (t) {
          return t.map(function (e) {
            var t = e.id;
            return t;
          });
        },
        { name: i.id },
      ),
      me = r("adsCreateSelector")(
        [N, I, P],
        function (t, n, r) {
          var e = o("AdsLoadObjectUtils").anyLoadingOrEmpty(t.values()),
            a = n.toArray().some(function (e) {
              return e.isLoading() || !e.hasValue();
            }),
            i = r.toArray().some(function (e) {
              return e.isLoading() || !e.hasValue();
            });
          return t.length === 0 || e || a || i;
        },
        { name: i.id + ".getTreeItemsIsLoadingSelector_SLOW" },
      ),
      pe = r("adsCreateSelector")(
        [R],
        function (t) {
          return o("AdsLoadObjectUtils").anyLoadingOrEmpty(t);
        },
        { name: i.id },
      ),
      _e = r("adsCreateBranchSelector")(
        H,
        pe,
        me,
        !0,
        i.id + ".getTreeItemsIsLoadingSelector",
      ),
      fe = r("adsCreateStoreSelector")(
        [r("AdsCampaignStructureSearchAndFilterDataProvider").toFluxStore()],
        function () {
          return r("AdsCampaignStructureSearchAndFilterDataProvider")
            .toFluxStore()
            .getState().queryString;
        },
        { name: i.id + ".queryStringStoreSelector" },
      ),
      ge = r("adsCreateSelector")(
        [fe, M, A, F],
        function (t, n, r, a) {
          return o(
            "AdsCampaignStructureUtils",
          ).formatAdObjectsForDisplayInSearchAndFilterMutableResult(t, n, r, a);
        },
        { name: i.id },
      );
    function he(e) {
      return e.map(function (e) {
        return { id: e.id, name: e.name };
      });
    }
    var ye = r("adsCreateSelector")(
        [fe, J],
        function (t, n) {
          return o(
            "AdsCampaignStructureUtils",
          ).formatAdObjectsForDisplayInSearchAndFilterMutableResult(
            t,
            he(ae(n, "campaign")),
            he(ae(n, "ad_set")),
            he(ae(n, "ad")),
          );
        },
        { name: i.id },
      ),
      Ce = r("adsCreateBranchSelector")(
        H,
        ye,
        ge,
        !0,
        i.id + ".getSearchAndFilterResultSelector",
      ),
      be = r("adsCreateSelector")(
        [r("adsPEManageAdsSectionSelector")],
        function (t) {
          return t ? r("AdsObjectUtils").getObjectTypeFromNavSection(t) : null;
        },
        { name: i.id + ".getSelectedObjectTypeSelector" },
      );
    ((l.adsDraftFragmentGroupsSelector = m),
      (l.parentCampaignIDsSelector = p),
      (l.parentCampaignGroupIDsSelector = _),
      (l.parentCampaignGroupIDsSelectorNew = f),
      (l.getCampaignGroupsIDsSelector = b),
      (l.isPublishedCreativeTestingSelector = v),
      (l.getDynamicCampaignStructureTreeSelector = S),
      (l.campaignIDNameListStoreSelector = k),
      (l.getFlatTreeItemsFastPreloadSelector = z),
      (l.getFlatTreeItemsSelector = Q),
      (l.getFlatTreeItemsWithCollapsedSelector = J),
      (l.getTreeItemsV3CountSelector = ee),
      (l.getFlatTreeItemsFastLoadSelectorLogic = te),
      (l.useGetFlatTreeItemsWithCollapsedSelector = ne),
      (l.getSelectedFlatTreeItemsSelectorLogic = re),
      (l.getSelectedFlatTreeItemsSelector = oe),
      (l.getFlattenedCampaignGroups = le),
      (l.getFlattenedCampaignGroupIDs = se),
      (l.getFlattenedCampaignIDs = ue),
      (l.getFlattenedAdgroupIDs = ce),
      (l.getFlattenedCurrentLevelIDs = de),
      (l.getTreeItemsIsLoadingSelector = _e),
      (l.getSearchAndFilterResultSelector = Ce),
      (l.getSelectedObjectTypeSelector = be));
  },
  98,
);
