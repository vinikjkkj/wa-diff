__d(
  "AdsPEFilteredDraftFragmentStore",
  [
    "ActionFilterUtils",
    "AdFLEXPreloaderFilterConfig",
    "AdsAccountStore",
    "AdsAdObjectLevelToPESelectors",
    "AdsAdgroupDraftFragmentStore",
    "AdsCampaignDraftFragmentStore",
    "AdsCampaignGroupDraftFragmentStore",
    "AdsDataAtom",
    "AdsDraftSelectionStore",
    "AdsGenericFilterSet",
    "AdsGenericFilterSetUtil",
    "AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils",
    "AdsPEAdgroupNewlyCreatedIDStore",
    "AdsPECampaignGroupNewlyCreatedIDStore",
    "AdsPECampaignNewlyCreatedIDStore",
    "AdsPEFilterAndSortProvider",
    "AdsPEFilterIdsVerifiedActionFlux",
    "AdsPEFilterLiveDataManager",
    "AdsPEFilterSetToAPIUtil",
    "AdsReduceImmutableCPUExperiment",
    "AdsTableInteractionStartActionFlux",
    "FluxStore",
    "adsCreateStoreSelector",
    "adsMgmtFilterAdjustedForParentSelectionForCurrentLevelSelector",
    "adsPEManageAdsSectionSelector",
    "applyFilterFunctionsToAdObjects",
    "createLevelFiltersFromFilterSet",
    "filterObjectsWithoutChildren",
    "filterObjectsWithoutParents",
    "forEachObject",
    "gkx",
    "immutable",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("AdsPEFilterAndSortProvider").toFluxStore(),
      u = ["campaignGroup", "campaign", "adgroup"],
      c = [
        r("AdsAccountStore"),
        r("AdsAdgroupDraftFragmentStore"),
        r("AdsCampaignDraftFragmentStore"),
        r("AdsCampaignGroupDraftFragmentStore"),
        r("AdsPEAdgroupNewlyCreatedIDStore"),
        r("AdsPECampaignNewlyCreatedIDStore"),
        r("AdsPECampaignGroupNewlyCreatedIDStore"),
      ],
      d = c.map(function (e) {
        return e.getDispatchToken();
      }),
      m = r("immutable").Map([
        [
          "campaignGroup",
          o("AdsAdObjectLevelToPESelectors").getAllCachedSelectorMap.get(
            "campaign",
          ),
        ],
        [
          "campaign",
          o("AdsAdObjectLevelToPESelectors").getAllCachedSelectorMap.get(
            "ad_set",
          ),
        ],
        [
          "adgroup",
          o("AdsAdObjectLevelToPESelectors").getAllCachedSelectorMap.get("ad"),
        ],
      ]),
      p = r("immutable").Map([
        ["campaignGroup", r("AdsPECampaignGroupNewlyCreatedIDStore")],
        ["campaign", r("AdsPECampaignNewlyCreatedIDStore")],
        ["adgroup", r("AdsPEAdgroupNewlyCreatedIDStore")],
      ]),
      _ = r("immutable").Map([
        ["campaignGroup", r("AdsCampaignGroupDraftFragmentStore")],
        ["campaign", r("AdsCampaignDraftFragmentStore")],
        ["adgroup", r("AdsAdgroupDraftFragmentStore")],
      ]),
      f = [
        "CAMPAIGN_GROUP_DELIVERY_STATUS",
        "CAMPAIGN_DELIVERY_STATUS",
        "ADGROUP_DELIVERY_STATUS",
      ],
      g = (function (t) {
        function n() {
          var n;
          return (
            (n = t.call(this, e || (e = r("AdsDataAtom"))) || this),
            (n.$AdsPEFilteredDraftFragmentStore$p_6 = new Map()),
            (n.getFilteredDraftIDs = r("adsCreateStoreSelector")(
              [n],
              function () {
                return n.$AdsPEFilteredDraftFragmentStore$p_2;
              },
              { name: i.id },
            )),
            (n.$AdsPEFilteredDraftFragmentStore$p_2 =
              n.$AdsPEFilteredDraftFragmentStore$p_7()),
            (n.$AdsPEFilteredDraftFragmentStore$p_3 =
              n.$AdsPEFilteredDraftFragmentStore$p_7()),
            (n.$AdsPEFilteredDraftFragmentStore$p_1 =
              n.$AdsPEFilteredDraftFragmentStore$p_7()),
            (n.$AdsPEFilteredDraftFragmentStore$p_4 = r(
              "adsMgmtFilterAdjustedForParentSelectionForCurrentLevelSelector",
            )()),
            (n.$AdsPEFilteredDraftFragmentStore$p_5 = r(
              "adsPEManageAdsSectionSelector",
            )()),
            n
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.getFilteredDraftIDsByLevel = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEFilteredDraftFragmentStore.getFilteredDraftIDsByLevel.level",
              ),
              r("observeRuntimeType")(
                this.$AdsPEFilteredDraftFragmentStore$p_2[t] ||
                  r("immutable").OrderedSet(),
                "AdsPEFilteredDraftFragmentStore.getFilteredDraftIDsByLevel.return",
              )
            );
          }),
          (a.getNonDraftParentIDsByLevel = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEFilteredDraftFragmentStore.getNonDraftParentIDsByLevel.level",
              ),
              r("observeRuntimeType")(
                this.$AdsPEFilteredDraftFragmentStore$p_3[t] ||
                  r("immutable").OrderedSet(),
                "AdsPEFilteredDraftFragmentStore.getNonDraftParentIDsByLevel.return",
              )
            );
          }),
          (a.__onDispatch = function (n) {
            r("observeRuntimeType")(
              n,
              "AdsPEFilteredDraftFragmentStore.__onDispatch.payload",
            );
            var t = n.action;
            if (t.type !== o("AdsTableInteractionStartActionFlux").actionType) {
              if (t.type === o("AdsPEFilterIdsVerifiedActionFlux").actionType) {
                this.reconcileFilteredDrafts(
                  t.idsByLevel,
                  t.partiallyFilteredObjects,
                );
                return;
              }
              (e || (e = r("AdsDataAtom"))).waitFor(d);
              var a = r("AdsAccountStore").getSelectedAccountID();
              a == null ||
                a === "" ||
                (this.$AdsPEFilteredDraftFragmentStore$p_8(a) &&
                  this.$AdsPEFilteredDraftFragmentStore$p_9(a));
            }
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_10 = function (t, n) {
            var e = this;
            (r("observeRuntimeType")(
              t,
              "AdsPEFilteredDraftFragmentStore.#areIDsEqual.oldValues",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEFilteredDraftFragmentStore.#areIDsEqual.newValues",
              ));
            var a = ["campaignGroup", "campaign", "adgroup"];
            return o(
              "AdsReduceImmutableCPUExperiment",
            ).isReduceImmutableCPUEnabled()
              ? r("observeRuntimeType")(
                  a.every(function (r) {
                    return e.$AdsPEFilteredDraftFragmentStore$p_11(
                      r,
                      t[r],
                      n[r],
                    );
                  }),
                  "AdsPEFilteredDraftFragmentStore.#areIDsEqual.return",
                )
              : r("observeRuntimeType")(
                  a.every(function (e) {
                    return t[e].equals(n[e]);
                  }),
                  "AdsPEFilteredDraftFragmentStore.#areIDsEqual.return",
                );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_11 = function (t, n, o) {
            (r("observeRuntimeType")(
              t,
              "AdsPEFilteredDraftFragmentStore.#areIDSetsEqual.level",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEFilteredDraftFragmentStore.#areIDSetsEqual.oldIDs",
              ),
              r("observeRuntimeType")(
                o,
                "AdsPEFilteredDraftFragmentStore.#areIDSetsEqual.newIDs",
              ));
            var e = this.$AdsPEFilteredDraftFragmentStore$p_6.get(t);
            return e != null && e[0] === n && e[1] === o
              ? !0
              : n.equals(o)
                ? (this.$AdsPEFilteredDraftFragmentStore$p_6.set(t, [n, o]), !0)
                : !1;
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_12 = function (t) {
            if (
              (r("observeRuntimeType")(
                t,
                "AdsPEFilteredDraftFragmentStore.#getFiltersForDrafts.filterSet",
              ),
              !t)
            )
              return r("observeRuntimeType")(
                [],
                "AdsPEFilteredDraftFragmentStore.#getFiltersForDrafts.return",
              );
            var e =
              t == null
                ? void 0
                : t.values.filter(function (e) {
                    return (
                      (f.includes(e.field.name) && e.operator === "NOT_IN") ||
                      e.field.name === "IS_MESSAGE_CAMPAIGN" ||
                      (o("ActionFilterUtils").ACTION_FILTER_TYPES_LIST.includes(
                        e.field.name,
                      ) &&
                        e.operator === "ANY" &&
                        Array.isArray(e.value) &&
                        e.value.length === 1 &&
                        o("ActionFilterUtils").RECOMMENDATION_FILTER_VALUES.has(
                          e.value[0],
                        ))
                    );
                  });
            return r("observeRuntimeType")(
              e,
              "AdsPEFilteredDraftFragmentStore.#getFiltersForDrafts.return",
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_9 = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsPEFilteredDraftFragmentStore.#filterDrafts.accountID",
            );
            var e = this.$AdsPEFilteredDraftFragmentStore$p_13(t),
              n,
              a,
              i,
              l = null;
            if (
              o(
                "AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils",
              ).getDraftBehaviorVariantForAccount() ===
              o("AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils")
                .AdsInsightsDraftBehaviorVariant.MOVE_AND_FILTER_DRAFTS
            )
              l = this.$AdsPEFilteredDraftFragmentStore$p_4;
            else {
              var s = this.$AdsPEFilteredDraftFragmentStore$p_12(
                this.$AdsPEFilteredDraftFragmentStore$p_4,
              );
              (s == null ? void 0 : s.length) > 0 &&
                (l = new (r("AdsGenericFilterSet"))(s));
            }
            if (!l) {
              this.$AdsPEFilteredDraftFragmentStore$p_10(
                this.$AdsPEFilteredDraftFragmentStore$p_2,
                e,
              ) ||
                ((this.$AdsPEFilteredDraftFragmentStore$p_2 = e),
                this.__emitChange());
              return;
            }
            var u = this.$AdsPEFilteredDraftFragmentStore$p_14(e),
              c = r("createLevelFiltersFromFilterSet")(l),
              d = this.$AdsPEFilteredDraftFragmentStore$p_15(u, c),
              m = r("filterObjectsWithoutChildren")(
                d.campaignGroup,
                d.campaign,
                d.adgroup,
                c,
              );
            ((i = m.filteredAdgroups),
              (n = m.filteredCampaignGroups),
              (a = m.filteredCampaigns));
            var p = this.$AdsPEFilteredDraftFragmentStore$p_16(n, a, i, u);
            ((i = p.filteredAdgroups),
              (n = p.filteredCampaignGroups),
              (a = p.filteredCampaigns));
            var _ = this.$AdsPEFilteredDraftFragmentStore$p_17(n, a, i);
            (r("AdsPEFilterLiveDataManager").checkFilteredIDs(
              t,
              r("AdsDraftSelectionStore").getCached(t),
              c,
              l,
              _,
              { campaignGroup: n, campaign: a, adgroup: i },
            ),
              this.__emitChange());
          }),
          (a.reconcileFilteredDrafts = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsPEFilteredDraftFragmentStore.reconcileFilteredDrafts.idsByLevel",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEFilteredDraftFragmentStore.reconcileFilteredDrafts.partiallyFilteredObjects",
              ));
            var e = n.campaignGroup,
              o = n.campaign,
              a = n.adgroup;
            ((t.campaign = this.$AdsPEFilteredDraftFragmentStore$p_18(t, a)),
              (e = e.concat(t.campaignGroup || [])),
              (o = o.concat(t.campaign || [])));
            var i = r("filterObjectsWithoutParents")(e, o, a);
            ((a = i.filteredAdgroups),
              (e = i.filteredCampaignGroups),
              (o = i.filteredCampaigns));
            var l = this.$AdsPEFilteredDraftFragmentStore$p_19(e, o);
            ((e = l.filteredCampaignGroups),
              (o = l.filteredCampaigns),
              (this.$AdsPEFilteredDraftFragmentStore$p_3 =
                this.$AdsPEFilteredDraftFragmentStore$p_20(t, o, a)));
            var s = this.$AdsPEFilteredDraftFragmentStore$p_16(e, o, a, n);
            ((a = s.filteredAdgroups),
              (e = s.filteredCampaignGroups),
              (o = s.filteredCampaigns),
              this.$AdsPEFilteredDraftFragmentStore$p_21(e, o, a),
              this.__emitChange());
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_16 = function (t, n, o, a) {
            var e;
            return (
              (e = r("observeRuntimeType"))(
                t,
                "AdsPEFilteredDraftFragmentStore.#addMissedNewlyCreatedDrafts.filteredCampaignGroups",
              ),
              e(
                n,
                "AdsPEFilteredDraftFragmentStore.#addMissedNewlyCreatedDrafts.filteredCampaigns",
              ),
              e(
                o,
                "AdsPEFilteredDraftFragmentStore.#addMissedNewlyCreatedDrafts.filteredAdgroups",
              ),
              e(
                a,
                "AdsPEFilteredDraftFragmentStore.#addMissedNewlyCreatedDrafts.unfilteredDataByLevels",
              ),
              e(
                {
                  filteredCampaignGroups:
                    this.$AdsPEFilteredDraftFragmentStore$p_22(
                      t,
                      a.campaignGroup,
                      "campaignGroup",
                    ),
                  filteredCampaigns: this.$AdsPEFilteredDraftFragmentStore$p_22(
                    n,
                    a.campaign,
                    "campaign",
                  ),
                  filteredAdgroups: this.$AdsPEFilteredDraftFragmentStore$p_22(
                    o,
                    a.adgroup,
                    "adgroup",
                  ),
                },
                "AdsPEFilteredDraftFragmentStore.#addMissedNewlyCreatedDrafts.return",
              )
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_22 = function (t, n, o) {
            var e;
            (r("observeRuntimeType")(
              t,
              "AdsPEFilteredDraftFragmentStore.#addMissedNewlyCreatedDraftsForLevel.filteredItems",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEFilteredDraftFragmentStore.#addMissedNewlyCreatedDraftsForLevel.unfilteredItems",
              ),
              r("observeRuntimeType")(
                o,
                "AdsPEFilteredDraftFragmentStore.#addMissedNewlyCreatedDraftsForLevel.level",
              ));
            var a = (e = p.get(o)) == null ? void 0 : e.getNewlyCreatedIDs();
            if (a == null || a.size === 0)
              return r("observeRuntimeType")(
                t,
                "AdsPEFilteredDraftFragmentStore.#addMissedNewlyCreatedDraftsForLevel.return",
              );
            var i = t.map(function (e) {
                return e.id;
              }),
              l = a.subtract(i);
            if (l.size === 0)
              return r("observeRuntimeType")(
                t,
                "AdsPEFilteredDraftFragmentStore.#addMissedNewlyCreatedDraftsForLevel.return",
              );
            var s = _.get(o),
              u = n.filter(function (e) {
                return l.has(e.id);
              });
            return r("observeRuntimeType")(
              t.concat(u).sort(function (e, t) {
                return s.getRaw(e.id).timeUpdated > s.getRaw(t.id).timeUpdated
                  ? 1
                  : -1;
              }),
              "AdsPEFilteredDraftFragmentStore.#addMissedNewlyCreatedDraftsForLevel.return",
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_15 = function (t, n) {
            (r("observeRuntimeType")(
              n,
              "AdsPEFilteredDraftFragmentStore.#applyFiltersPerLevel.filters",
            ),
              r("observeRuntimeType")(
                t,
                "AdsPEFilteredDraftFragmentStore.#applyFiltersPerLevel.newDraftSpecs",
              ));
            var e = {};
            return (
              u.forEach(function (o) {
                e[o] = r("applyFilterFunctionsToAdObjects")(
                  t[o],
                  n.getFiltersFor(o),
                );
              }),
              r("observeRuntimeType")(
                e,
                "AdsPEFilteredDraftFragmentStore.#applyFiltersPerLevel.return",
              )
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_17 = function (t, n, o) {
            var e;
            ((e = r("observeRuntimeType"))(
              t,
              "AdsPEFilteredDraftFragmentStore.#getNonDraftParentIDsByLevel.campaignGroups",
            ),
              e(
                n,
                "AdsPEFilteredDraftFragmentStore.#getNonDraftParentIDsByLevel.campaigns",
              ),
              e(
                o,
                "AdsPEFilteredDraftFragmentStore.#getNonDraftParentIDsByLevel.adgroups",
              ));
            var a = new Set(),
              i = new Set();
            return (
              n.forEach(function (e) {
                e.campaign_id && a.add(e.campaign_id);
              }),
              o.forEach(function (e) {
                (e.campaign_id && a.add(e.campaign_id),
                  e.adset_id && i.add(e.adset_id));
              }),
              t.forEach(function (e) {
                return a.delete(e.id);
              }),
              n.forEach(function (e) {
                return i.delete(e.id);
              }),
              e(
                { campaignGroup: a, campaign: i },
                "AdsPEFilteredDraftFragmentStore.#getNonDraftParentIDsByLevel.return",
              )
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_19 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsPEFilteredDraftFragmentStore.#removeNonDraftObjects.campaignGroups",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEFilteredDraftFragmentStore.#removeNonDraftObjects.campaigns",
              ));
            var e = t.filter(function (e) {
                return r("AdsCampaignGroupDraftFragmentStore").isNew(e.id);
              }),
              o = n.filter(function (e) {
                return r("AdsCampaignDraftFragmentStore").isNew(e.id);
              });
            return r("observeRuntimeType")(
              { filteredCampaignGroups: e, filteredCampaigns: o },
              "AdsPEFilteredDraftFragmentStore.#removeNonDraftObjects.return",
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_18 = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEFilteredDraftFragmentStore.#addCampaignGroupIDsToNonDraftCampaigns.idsByLevel",
              ),
              r("observeRuntimeType")(
                n,
                "AdsPEFilteredDraftFragmentStore.#addCampaignGroupIDsToNonDraftCampaigns.filteredAdGroups",
              ),
              r("observeRuntimeType")(
                t.campaign.map(function (e) {
                  var t = n.find(function (t) {
                    return t.adset_id === e.id;
                  });
                  return t != null
                    ? babelHelpers.extends({}, e, {
                        campaign_id: t.campaign_id,
                      })
                    : e;
                }),
                "AdsPEFilteredDraftFragmentStore.#addCampaignGroupIDsToNonDraftCampaigns.return",
              )
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_20 = function (t, n, o) {
            var e;
            ((e = r("observeRuntimeType"))(
              t,
              "AdsPEFilteredDraftFragmentStore.#calculateNonDraftParentsIDs.idsByLevel",
            ),
              e(
                n,
                "AdsPEFilteredDraftFragmentStore.#calculateNonDraftParentsIDs.campaigns",
              ),
              e(
                o,
                "AdsPEFilteredDraftFragmentStore.#calculateNonDraftParentsIDs.adgroups",
              ));
            var a = new Set(),
              i = new Set();
            (t.campaignGroup.forEach(function (e) {
              a.add(e.id);
            }),
              t.campaign.forEach(function (e) {
                i.add(e.id);
              }));
            var l = new Set(),
              s = new Set();
            (t.campaignGroupMultiLevel.forEach(function (e) {
              l.add(e.id);
            }),
              t.campaignMultiLevel.forEach(function (e) {
                s.add(e.id);
              }));
            var u = new Set(),
              c = new Set();
            return (
              n.forEach(function (e) {
                r("AdsCampaignGroupDraftFragmentStore").isNew(e.campaign_id) ||
                  u.add(e.campaign_id);
              }),
              o.forEach(function (e) {
                (r("AdsCampaignGroupDraftFragmentStore").isNew(e.campaign_id) ||
                  u.add(e.campaign_id),
                  r("AdsCampaignDraftFragmentStore").isNew(e.adset_id) ||
                    c.add(e.adset_id));
              }),
              e(
                {
                  campaignGroup: r("immutable")
                    .OrderedSet(a)
                    .subtract(l)
                    .intersect(u),
                  campaign: r("immutable")
                    .OrderedSet(i)
                    .subtract(s)
                    .intersect(c),
                },
                "AdsPEFilteredDraftFragmentStore.#calculateNonDraftParentsIDs.return",
              )
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_21 = function (t, n, o) {
            (r("observeRuntimeType")(
              t,
              "AdsPEFilteredDraftFragmentStore.#setFilteredDraftIDs.campaignGroups",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEFilteredDraftFragmentStore.#setFilteredDraftIDs.campaigns",
              ),
              r("observeRuntimeType")(
                o,
                "AdsPEFilteredDraftFragmentStore.#setFilteredDraftIDs.adgroups",
              ),
              (this.$AdsPEFilteredDraftFragmentStore$p_2 = {
                campaignGroup: r("immutable").OrderedSet(
                  t.map(function (e) {
                    return e.id;
                  }),
                ),
                campaign: r("immutable").OrderedSet(
                  n.map(function (e) {
                    return e.id;
                  }),
                ),
                adgroup: r("immutable").OrderedSet(
                  o.map(function (e) {
                    return e.id;
                  }),
                ),
              }));
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_8 = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsPEFilteredDraftFragmentStore.#shouldUpdate.accountID",
            );
            var e =
                r("AdsAccountStore").hasChanged() ||
                this.$AdsPEFilteredDraftFragmentStore$p_23() ||
                this.$AdsPEFilteredDraftFragmentStore$p_24() ||
                this.$AdsPEFilteredDraftFragmentStore$p_25(),
              n = this.$AdsPEFilteredDraftFragmentStore$p_13(t),
              a = !this.$AdsPEFilteredDraftFragmentStore$p_10(
                this.$AdsPEFilteredDraftFragmentStore$p_1,
                n,
              );
            if ((a && (this.$AdsPEFilteredDraftFragmentStore$p_1 = n), e)) {
              var i,
                l = r(
                  "adsMgmtFilterAdjustedForParentSelectionForCurrentLevelSelector",
                )(),
                s =
                  r("AdFLEXPreloaderFilterConfig") == null ||
                  (i = r("AdFLEXPreloaderFilterConfig").get()) == null
                    ? void 0
                    : i.toolBasedFilter;
              (s != null &&
                r("gkx")("21201") &&
                (l = o("AdsPEFilterSetToAPIUtil").addFilterToFilterSet(s, l)),
                (this.$AdsPEFilteredDraftFragmentStore$p_4 = l),
                (this.$AdsPEFilteredDraftFragmentStore$p_5 = r(
                  "adsPEManageAdsSectionSelector",
                )()));
            }
            return r("observeRuntimeType")(
              e || a,
              "AdsPEFilteredDraftFragmentStore.#shouldUpdate.return",
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_25 = function () {
            return r("observeRuntimeType")(
              r("AdsPECampaignGroupNewlyCreatedIDStore").hasChanged() ||
                r("AdsPECampaignNewlyCreatedIDStore").hasChanged() ||
                r("AdsPEAdgroupNewlyCreatedIDStore").hasChanged(),
              "AdsPEFilteredDraftFragmentStore.#hasNewlyCreatedIDStoreChanged.return",
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_24 = function () {
            var e = r("adsPEManageAdsSectionSelector")();
            return r("observeRuntimeType")(
              this.$AdsPEFilteredDraftFragmentStore$p_5 !== e &&
                (e === "L1" || e === "L2" || e === "L3"),
              "AdsPEFilteredDraftFragmentStore.#hasNavigationStoreChangedMeaningfully.return",
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_23 = function () {
            var e = r(
                "adsMgmtFilterAdjustedForParentSelectionForCurrentLevelSelector",
              )(),
              t = o("ActionFilterUtils").isRecommendationFilter(e),
              n = o("ActionFilterUtils").isDeliveryStatusNotInDraftsFilter(e),
              a = o("ActionFilterUtils").isDeliveryStatusNotInDraftsFilter(
                this.$AdsPEFilteredDraftFragmentStore$p_4,
              ),
              i = a && !n;
            return t
              ? r("observeRuntimeType")(
                  s.getState().error == null,
                  "AdsPEFilteredDraftFragmentStore.#hasFilterChanged.return",
                )
              : i || n
                ? r("observeRuntimeType")(
                    !0,
                    "AdsPEFilteredDraftFragmentStore.#hasFilterChanged.return",
                  )
                : o(
                      "AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils",
                    ).getDraftBehaviorVariantForAccountWithoutExposure() ===
                    o("AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils")
                      .AdsInsightsDraftBehaviorVariant.MOVE_AND_FILTER_DRAFTS
                  ? r("observeRuntimeType")(
                      e === null ||
                        !o("AdsGenericFilterSetUtil").completeMatchesExactly(
                          this.$AdsPEFilteredDraftFragmentStore$p_4,
                          e,
                        ),
                      "AdsPEFilteredDraftFragmentStore.#hasFilterChanged.return",
                    )
                  : r("observeRuntimeType")(
                      e === null ||
                        (s.hasChanged() &&
                          s.getState().error == null &&
                          !o("AdsGenericFilterSetUtil").completeMatchesExactly(
                            this.$AdsPEFilteredDraftFragmentStore$p_4,
                            e,
                          )),
                      "AdsPEFilteredDraftFragmentStore.#hasFilterChanged.return",
                    );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_26 = function () {
            return r("observeRuntimeType")(
              { campaignGroup: [], campaign: [], adgroup: [] },
              "AdsPEFilteredDraftFragmentStore.#getEmptyDraftSpecsRecord.return",
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_14 = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsPEFilteredDraftFragmentStore.#getNewDraftSpecs.newDraftIDs",
            );
            var e = this.$AdsPEFilteredDraftFragmentStore$p_26();
            return (
              r("forEachObject")(t, function (t, n) {
                var r = m.get(n);
                r != null &&
                  (e[n] = r()(t.toArray())
                    .map(function (e) {
                      return e.getValue();
                    })
                    .filter(Boolean)
                    .toArray());
              }),
              r("observeRuntimeType")(
                e,
                "AdsPEFilteredDraftFragmentStore.#getNewDraftSpecs.return",
              )
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_13 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEFilteredDraftFragmentStore.#getNewDraftIDs.accountID",
              ),
              r("observeRuntimeType")(
                {
                  campaignGroup: r(
                    "AdsCampaignGroupDraftFragmentStore",
                  ).getNewIDsFor(t),
                  campaign: r("AdsCampaignDraftFragmentStore").getNewIDsFor(t),
                  adgroup: r("AdsAdgroupDraftFragmentStore").getNewIDsFor(t),
                },
                "AdsPEFilteredDraftFragmentStore.#getNewDraftIDs.return",
              )
            );
          }),
          (a.$AdsPEFilteredDraftFragmentStore$p_7 = function () {
            return r("observeRuntimeType")(
              {
                campaignGroup: r("immutable").OrderedSet(),
                campaign: r("immutable").OrderedSet(),
                adgroup: r("immutable").OrderedSet(),
              },
              "AdsPEFilteredDraftFragmentStore.#getEmptyOrderedSetsByLevel.return",
            );
          }),
          n
        );
      })(r("FluxStore"));
    g.__moduleID = i.id;
    var h = new g();
    l.default = h;
  },
  98,
);
