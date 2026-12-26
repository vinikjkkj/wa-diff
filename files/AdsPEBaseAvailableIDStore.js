__d(
  "AdsPEBaseAvailableIDStore",
  [
    "AdDraftPublishStatuses",
    "AdsAccountStore",
    "AdsAdgroupDraftFragmentStore",
    "AdsCampaignDraftFragmentStore",
    "AdsCampaignGroupDraftFragmentStore",
    "AdsDataAtom",
    "AdsDraftDraftPublishCompletedDataActionFlux",
    "AdsDraftDraftPublishFailedErrorDataActionFlux",
    "AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils",
    "AdsPEAvailableIDStoreUtil",
    "AdsPEFilterAppliedActionFlux",
    "AdsPEFilteredDraftFragmentStore",
    "AdsPEInstantDeleteActionFlux",
    "AdsPESortLiveUtils",
    "AdsSettingsAdsSettingsLoadedActionFlux",
    "AdsSettingsAdsSettingsUpdatedActionFlux",
    "DateConsts",
    "DateTime",
    "FluxStore",
    "Instant",
    "adsCreateStoreSelector",
    "adsMgmtPinnedAdObjectIDsExperimentSelector",
    "expectationViolation",
    "immutable",
    "justknobx",
    "nullthrows",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 200,
      u = 21;
    function c(e) {
      r("observeRuntimeType")(
        e,
        "AdsPEBaseAvailableIDStore.collectAccountDraftEdits.accountID",
      );
      var t = [
          ["campaignGroup", r("AdsCampaignGroupDraftFragmentStore")],
          ["campaign", r("AdsCampaignDraftFragmentStore")],
          ["adgroup", r("AdsAdgroupDraftFragmentStore")],
        ],
        n = [],
        o = function () {
          var t = a[0],
            r = a[1];
          r.getFragmentsInDraftFor(e).forEach(function (e, r) {
            if (e.hasValue()) {
              var o = e.getValueEnforcing();
              n.push({
                level: t,
                objectID: r,
                parentID: o.parentAdObjectID,
                timeUpdated: o.timeUpdated,
              });
            }
          });
        };
      for (var a of t) o();
      return r("observeRuntimeType")(
        n,
        "AdsPEBaseAvailableIDStore.collectAccountDraftEdits.return",
      );
    }
    var d = (function (t) {
      function n() {
        var n;
        return (
          (n = t.call(this, e || (e = r("AdsDataAtom"))) || this),
          (n.getAvailableIDs = r("adsCreateStoreSelector")(
            [n],
            function () {
              return n.__getAvailableIDsImpl();
            },
            { name: i.id },
          )),
          (n.getAvailableCount = r("adsCreateStoreSelector")(
            [n],
            function () {
              return n.__getAvailableCountImpl();
            },
            { name: i.id },
          )),
          (n.getCreatedCount = r("adsCreateStoreSelector")(
            [n],
            function () {
              return n.$AdsPEBaseAvailableIDStore$p_2.size;
            },
            { name: i.id },
          )),
          n.$AdsPEBaseAvailableIDStore$p_16(),
          n
        );
      }
      babelHelpers.inheritsLoose(n, t);
      var a = n.prototype;
      return (
        (a.$AdsPEBaseAvailableIDStore$p_17 = function () {
          if (this.$AdsPEBaseAvailableIDStore$p_14 == null) {
            var e,
              t,
              n = this.__getSortInfoSelector().getStores(),
              o =
                (e =
                  (t = this.__getCombinedErrorsForAdAccountSelector()) == null
                    ? void 0
                    : t.getStores()) != null
                  ? e
                  : [];
            this.$AdsPEBaseAvailableIDStore$p_14 = [
              r("AdsAccountStore").getDispatchToken(),
              r("AdsPEFilteredDraftFragmentStore").getDispatchToken(),
              r("AdsCampaignGroupDraftFragmentStore").getDispatchToken(),
              r("AdsCampaignDraftFragmentStore").getDispatchToken(),
              r("AdsAdgroupDraftFragmentStore").getDispatchToken(),
            ]
              .concat(
                n.map(function (e) {
                  return e.getDispatchToken();
                }),
                o.map(function (e) {
                  return e.getDispatchToken();
                }),
                r("adsMgmtPinnedAdObjectIDsExperimentSelector")
                  .getStores()
                  .map(function (e) {
                    return e.getDispatchToken();
                  }),
              )
              .filter(Boolean);
          }
          return r("observeRuntimeType")(
            this.$AdsPEBaseAvailableIDStore$p_14,
            "AdsPEBaseAvailableIDStore.#getTokens.return",
          );
        }),
        (a.$AdsPEBaseAvailableIDStore$p_16 = function () {
          var e;
          ((this.$AdsPEBaseAvailableIDStore$p_1 = (e =
            r("immutable")).OrderedSet()),
            (this.$AdsPEBaseAvailableIDStore$p_2 = e.OrderedSet()),
            (this.$AdsPEBaseAvailableIDStore$p_3 = e.Set()),
            (this.$AdsPEBaseAvailableIDStore$p_5 = e.Set()),
            (this.$AdsPEBaseAvailableIDStore$p_4 = !1),
            (this.$AdsPEBaseAvailableIDStore$p_7 = e.OrderedSet()),
            (this.$AdsPEBaseAvailableIDStore$p_8 = null),
            (this.$AdsPEBaseAvailableIDStore$p_9 = null),
            (this.$AdsPEBaseAvailableIDStore$p_11 = 0),
            (this.$AdsPEBaseAvailableIDStore$p_12 = !1),
            (this.$AdsPEBaseAvailableIDStore$p_6 = 0),
            (this.$AdsPEBaseAvailableIDStore$p_10 = null),
            (this.$AdsPEBaseAvailableIDStore$p_13 = null));
        }),
        (a.$AdsPEBaseAvailableIDStore$p_18 = function () {
          var e = this.$AdsPEBaseAvailableIDStore$p_10,
            t =
              this.$AdsPEBaseAvailableIDStore$p_2.size > 0 &&
              o("AdsPESortLiveUtils").isSortByDeliveryInfoDescending(e) &&
              o(
                "AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils",
              ).getDraftBehaviorVariantForAccount() !==
                o("AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils")
                  .AdsInsightsDraftBehaviorVariant.CONTROL,
            n;
          if (t)
            n = this.$AdsPEBaseAvailableIDStore$p_1
              .union(this.$AdsPEBaseAvailableIDStore$p_7)
              .union(this.$AdsPEBaseAvailableIDStore$p_2.reverse())
              .subtract(this.$AdsPEBaseAvailableIDStore$p_3);
          else {
            var a = this.$AdsPEBaseAvailableIDStore$p_19(),
              i = a.oldDrafts,
              l = a.recentDrafts;
            n = l
              .reverse()
              .union(this.$AdsPEBaseAvailableIDStore$p_7)
              .union(this.$AdsPEBaseAvailableIDStore$p_1)
              .union(i.reverse())
              .subtract(this.$AdsPEBaseAvailableIDStore$p_3);
          }
          var s = this.__getDraftFragmentStore(),
            u = this.__getCombinedErrorsForAdAccountSelector();
          (this.__getAdLevel() !== "adgroup" &&
            this.__getAdLevel() !== "campaign" &&
            ((!s && u) || (s && !u)) &&
            r("expectationViolation")(
              "Should define both DraftFragementStore and combinedErrorsForSelector",
            ),
            e &&
              s &&
              u &&
              (n = o("AdsPEAvailableIDStoreUtil").sortDraftFragments(
                this.$AdsPEBaseAvailableIDStore$p_13,
                e,
                n,
                s,
                u,
              )),
            (this.$AdsPEBaseAvailableIDStore$p_15 = n),
            (n = this.$AdsPEBaseAvailableIDStore$p_20(
              n,
              this.$AdsPEBaseAvailableIDStore$p_5,
            )),
            (this.$AdsPEBaseAvailableIDStore$p_8 = n.toArray()));
        }),
        (a.$AdsPEBaseAvailableIDStore$p_19 = function () {
          return (
            this.$AdsPEBaseAvailableIDStore$p_9 == null &&
              (this.$AdsPEBaseAvailableIDStore$p_9 =
                this.$AdsPEBaseAvailableIDStore$p_21()),
            r("observeRuntimeType")(
              this.$AdsPEBaseAvailableIDStore$p_9,
              "AdsPEBaseAvailableIDStore.#partitionCreatedIDsByAge.return",
            )
          );
        }),
        (a.$AdsPEBaseAvailableIDStore$p_21 = function () {
          var e = this.__getDraftFragmentStore(),
            t = this.$AdsPEBaseAvailableIDStore$p_13;
          if (
            this.$AdsPEBaseAvailableIDStore$p_2.size === 0 ||
            e == null ||
            t == null ||
            !o(
              "AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils",
            ).getIsAccountInDraftAgeSplit()
          )
            return r("observeRuntimeType")(
              {
                oldDrafts: r("immutable").OrderedSet(),
                recentDrafts: this.$AdsPEBaseAvailableIDStore$p_2,
              },
              "AdsPEBaseAvailableIDStore.#computeDraftPartition.return",
            );
          var n = r("AdsAccountStore").getTimezoneID(),
            a = r("DateTime").create(
              o("Instant").now() - u * o("DateConsts").SEC_PER_DAY,
              n,
            );
          return r("observeRuntimeType")(
            o(
              "AdsPEAvailableIDStoreUtil",
            ).partitionDraftsByCampaignFamilyRecency(
              this.$AdsPEBaseAvailableIDStore$p_2,
              c(t),
              a,
            ),
            "AdsPEBaseAvailableIDStore.#computeDraftPartition.return",
          );
        }),
        (a.getCreatedIDsPartitionedByAge = function () {
          return r("observeRuntimeType")(
            this.$AdsPEBaseAvailableIDStore$p_19(),
            "AdsPEBaseAvailableIDStore.getCreatedIDsPartitionedByAge.return",
          );
        }),
        (a.$AdsPEBaseAvailableIDStore$p_20 = function (t, n) {
          (r("observeRuntimeType")(
            t,
            "AdsPEBaseAvailableIDStore.#movePinnedIDsToTop.availableIDs",
          ),
            r("observeRuntimeType")(
              n,
              "AdsPEBaseAvailableIDStore.#movePinnedIDsToTop.pinnedIDs",
            ));
          var e = t;
          if (!n.isEmpty()) {
            var o = e.intersect(n);
            e = o.concat(e);
          }
          return r("observeRuntimeType")(
            e,
            "AdsPEBaseAvailableIDStore.#movePinnedIDsToTop.return",
          );
        }),
        (a.__getAvailableIDsImpl = function () {
          return (
            this.$AdsPEBaseAvailableIDStore$p_8 ||
              this.$AdsPEBaseAvailableIDStore$p_18(),
            r("observeRuntimeType")(
              r("nullthrows")(this.$AdsPEBaseAvailableIDStore$p_8),
              "AdsPEBaseAvailableIDStore.__getAvailableIDsImpl.return",
            )
          );
        }),
        (a.__getAvailableCountImpl = function () {
          return r("observeRuntimeType")(
            this.$AdsPEBaseAvailableIDStore$p_11 +
              this.$AdsPEBaseAvailableIDStore$p_2.size +
              this.$AdsPEBaseAvailableIDStore$p_7.size -
              this.$AdsPEBaseAvailableIDStore$p_6,
            "AdsPEBaseAvailableIDStore.__getAvailableCountImpl.return",
          );
        }),
        (a.getCreatedIDSet = function () {
          return r("observeRuntimeType")(
            this.$AdsPEBaseAvailableIDStore$p_2,
            "AdsPEBaseAvailableIDStore.getCreatedIDSet.return",
          );
        }),
        (a.getPinnedAdObjectIDs = function () {
          return r("observeRuntimeType")(
            this.$AdsPEBaseAvailableIDStore$p_5,
            "AdsPEBaseAvailableIDStore.getPinnedAdObjectIDs.return",
          );
        }),
        (a.__onDispatch = function (n) {
          var t, a;
          r("observeRuntimeType")(
            n,
            "AdsPEBaseAvailableIDStore.__onDispatch.payload",
          );
          var i = n.action,
            l = this.__getSortInfoSelector().getStores(),
            s =
              (t =
                (a = this.__getCombinedErrorsForAdAccountSelector()) == null
                  ? void 0
                  : a.getStores()) != null
                ? t
                : [];
          switch (
            ((e || (e = r("AdsDataAtom"))).waitFor(
              this.$AdsPEBaseAvailableIDStore$p_17(),
            ),
            i.type)
          ) {
            case o("AdsPEFilterAppliedActionFlux").actionType:
              this.$AdsPEBaseAvailableIDStore$p_22(
                i.filteredIDs,
                i.totalCounts,
              );
              break;
            case o("AdsPEInstantDeleteActionFlux").actionType:
              this.__handleDeletionStart(i);
              break;
            case o("AdsDraftDraftPublishCompletedDataActionFlux").actionType:
              (i.response && this.$AdsPEBaseAvailableIDStore$p_23(i.response),
                this.$AdsPEBaseAvailableIDStore$p_24());
              break;
            case o("AdsDraftDraftPublishFailedErrorDataActionFlux").actionType:
              this.$AdsPEBaseAvailableIDStore$p_25();
              break;
            case r("AdsSettingsAdsSettingsLoadedActionFlux").actionType:
            case r("AdsSettingsAdsSettingsUpdatedActionFlux").actionType:
              this.$AdsPEBaseAvailableIDStore$p_26();
              break;
          }
          (r("AdsAccountStore").hasChanged() ||
            this.$AdsPEBaseAvailableIDStore$p_13 == null) &&
            this.$AdsPEBaseAvailableIDStore$p_27();
          var u = !1;
          (r("AdsPEFilteredDraftFragmentStore").hasChanged() &&
            (u = this.$AdsPEBaseAvailableIDStore$p_28()),
            !u &&
              (r("AdsCampaignGroupDraftFragmentStore").hasChanged() ||
                r("AdsCampaignDraftFragmentStore").hasChanged() ||
                r("AdsAdgroupDraftFragmentStore").hasChanged()) &&
              this.$AdsPEBaseAvailableIDStore$p_2.size > 0 &&
              o(
                "AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils",
              ).getIsAccountInDraftAgeSplit() &&
              (this.$AdsPEBaseAvailableIDStore$p_29(), this.__emitChange()),
            l.some(function (e) {
              return e.hasChanged();
            }) && this.$AdsPEBaseAvailableIDStore$p_30(),
            s.some(function (e) {
              return e.hasChanged();
            }) &&
              this.$AdsPEBaseAvailableIDStore$p_10 != null &&
              o("AdsPESortLiveUtils").isSortByError(
                this.$AdsPEBaseAvailableIDStore$p_10,
              ) &&
              (this.$AdsPEBaseAvailableIDStore$p_29(), this.__emitChange()));
        }),
        (a.__updateDeletedIDList = function (t) {
          r("observeRuntimeType")(
            t,
            "AdsPEBaseAvailableIDStore.__updateDeletedIDList.deletingIDList",
          );
          var e = r("immutable").Set(t);
          this.$AdsPEBaseAvailableIDStore$p_3.equals(e) ||
            (this.$AdsPEBaseAvailableIDStore$p_31(),
            (this.$AdsPEBaseAvailableIDStore$p_3 =
              this.$AdsPEBaseAvailableIDStore$p_3.concat(e)),
            this.$AdsPEBaseAvailableIDStore$p_32(),
            this.$AdsPEBaseAvailableIDStore$p_29(),
            this.__emitChange());
        }),
        (a.$AdsPEBaseAvailableIDStore$p_27 = function () {
          var e = r("AdsAccountStore").getSelectedAccountID();
          e !== this.$AdsPEBaseAvailableIDStore$p_13 &&
            (this.$AdsPEBaseAvailableIDStore$p_16(),
            (this.$AdsPEBaseAvailableIDStore$p_13 = e),
            this.__emitChange());
        }),
        (a.$AdsPEBaseAvailableIDStore$p_30 = function () {
          var e = this.__getSortInfoSelector()();
          r("immutable").is(this.$AdsPEBaseAvailableIDStore$p_10, e) ||
            (this.$AdsPEBaseAvailableIDStore$p_10 == null &&
              !o("AdsPESortLiveUtils").isSortByError(e) &&
              !o("AdsPESortLiveUtils").isSortByChanged(e) &&
              !(
                o("AdsPESortLiveUtils").isSortByDeliveryInfoDescending(e) &&
                o(
                  "AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils",
                ).getDraftBehaviorVariantForAccount() !==
                  o("AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils")
                    .AdsInsightsDraftBehaviorVariant.CONTROL
              )) ||
            ((this.$AdsPEBaseAvailableIDStore$p_10 = e),
            this.$AdsPEBaseAvailableIDStore$p_29(),
            this.__emitChange());
        }),
        (a.$AdsPEBaseAvailableIDStore$p_28 = function () {
          var e = this.__getAdLevel(),
            t = !1,
            n = r("AdsPEFilteredDraftFragmentStore").getFilteredDraftIDsByLevel(
              e,
            ),
            o = r(
              "AdsPEFilteredDraftFragmentStore",
            ).getNonDraftParentIDsByLevel(e);
          return (
            this.$AdsPEBaseAvailableIDStore$p_2.equals(n) ||
              ((this.$AdsPEBaseAvailableIDStore$p_2 = n), (t = !0)),
            this.$AdsPEBaseAvailableIDStore$p_7.equals(o) ||
              ((this.$AdsPEBaseAvailableIDStore$p_7 = o), (t = !0)),
            t && (this.$AdsPEBaseAvailableIDStore$p_29(), this.__emitChange()),
            r("observeRuntimeType")(
              t,
              "AdsPEBaseAvailableIDStore.#updateCreatedIDs.return",
            )
          );
        }),
        (a.$AdsPEBaseAvailableIDStore$p_29 = function () {
          ((this.$AdsPEBaseAvailableIDStore$p_8 = null),
            (this.$AdsPEBaseAvailableIDStore$p_9 = null),
            (this.$AdsPEBaseAvailableIDStore$p_15 = null));
        }),
        (a.$AdsPEBaseAvailableIDStore$p_32 = function () {
          var e = this;
          this.$AdsPEBaseAvailableIDStore$p_6 =
            this.$AdsPEBaseAvailableIDStore$p_3.filter(function (t) {
              return e.$AdsPEBaseAvailableIDStore$p_1
                .union(e.$AdsPEBaseAvailableIDStore$p_2)
                .union(e.$AdsPEBaseAvailableIDStore$p_7)
                .contains(t);
            }).size;
        }),
        (a.$AdsPEBaseAvailableIDStore$p_22 = function (t, n) {
          (r("observeRuntimeType")(
            t,
            "AdsPEBaseAvailableIDStore.#updateAppliedFilteredIDs.filteredIDs",
          ),
            r("observeRuntimeType")(
              n,
              "AdsPEBaseAvailableIDStore.#updateAppliedFilteredIDs.totalCounts",
            ));
          var e = !1,
            o = !1,
            a = this.$AdsPEBaseAvailableIDStore$p_33(t) || [],
            i = this.$AdsPEBaseAvailableIDStore$p_34(n);
          (!(a.length === 0 && i != null && i > 0) || n == null) &&
            (e = this.$AdsPEBaseAvailableIDStore$p_35(a));
          var l = i;
          if (r("justknobx")._("1079"))
            if (i != null) {
              var u = i < a.length ? Math.max(i, new Set(a).size) : i;
              ((this.$AdsPEBaseAvailableIDStore$p_12 = u > i && i <= s),
                (l = u));
            } else
              this.$AdsPEBaseAvailableIDStore$p_12 &&
                ((this.$AdsPEBaseAvailableIDStore$p_12 = !1), (l = a.length));
          ((o = this.$AdsPEBaseAvailableIDStore$p_36(l, a)),
            (e || o) && this.__emitChange());
        }),
        (a.$AdsPEBaseAvailableIDStore$p_34 = function (t) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsPEBaseAvailableIDStore.#getTotalCountFromObject.obj",
            ),
            r("observeRuntimeType")(
              t[this.__getAdLevel()],
              "AdsPEBaseAvailableIDStore.#getTotalCountFromObject.return",
            )
          );
        }),
        (a.$AdsPEBaseAvailableIDStore$p_33 = function (t) {
          r("observeRuntimeType")(
            t,
            "AdsPEBaseAvailableIDStore.#getIDsFromObject.obj",
          );
          var e = this.__getObjectLevel(),
            n = this.__getIDKey();
          return Object.prototype.hasOwnProperty.call(t, e)
            ? r("observeRuntimeType")(
                t[e],
                "AdsPEBaseAvailableIDStore.#getIDsFromObject.return",
              )
            : Object.prototype.hasOwnProperty.call(t, n)
              ? r("observeRuntimeType")(
                  t[n],
                  "AdsPEBaseAvailableIDStore.#getIDsFromObject.return",
                )
              : r("observeRuntimeType")(
                  null,
                  "AdsPEBaseAvailableIDStore.#getIDsFromObject.return",
                );
        }),
        (a.$AdsPEBaseAvailableIDStore$p_35 = function (t) {
          r("observeRuntimeType")(
            t,
            "AdsPEBaseAvailableIDStore.#updateIDList.filteredIDList",
          );
          var e = r("immutable").OrderedSet(t);
          return this.$AdsPEBaseAvailableIDStore$p_1.equals(e)
            ? !1
            : (this.$AdsPEBaseAvailableIDStore$p_4 ||
                this.$AdsPEBaseAvailableIDStore$p_37(),
              (this.$AdsPEBaseAvailableIDStore$p_1 = e),
              this.$AdsPEBaseAvailableIDStore$p_32(),
              this.$AdsPEBaseAvailableIDStore$p_29(),
              !0);
        }),
        (a.$AdsPEBaseAvailableIDStore$p_36 = function (t, n) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsPEBaseAvailableIDStore.#updateTotalCount.count",
            ),
            r("observeRuntimeType")(
              n,
              "AdsPEBaseAvailableIDStore.#updateTotalCount.ids",
            ),
            t === this.$AdsPEBaseAvailableIDStore$p_11
              ? !1
              : t == null
                ? n.length <= s || this.$AdsPEBaseAvailableIDStore$p_11 <= s
                  ? ((this.$AdsPEBaseAvailableIDStore$p_11 = n.length), !0)
                  : !1
                : ((this.$AdsPEBaseAvailableIDStore$p_11 = t), !0)
          );
        }),
        (a.$AdsPEBaseAvailableIDStore$p_23 = function (t) {
          r("observeRuntimeType")(
            t,
            "AdsPEBaseAvailableIDStore.#handlePublishComplete.response",
          );
          var e = t.status;
          e === r("AdDraftPublishStatuses").FAILED
            ? this.$AdsPEBaseAvailableIDStore$p_25()
            : this.$AdsPEBaseAvailableIDStore$p_24();
        }),
        (a.$AdsPEBaseAvailableIDStore$p_25 = function () {
          (this.$AdsPEBaseAvailableIDStore$p_24(),
            this.$AdsPEBaseAvailableIDStore$p_37(),
            this.$AdsPEBaseAvailableIDStore$p_29(),
            this.__emitChange());
        }),
        (a.$AdsPEBaseAvailableIDStore$p_31 = function () {
          this.$AdsPEBaseAvailableIDStore$p_4 ||
            (this.$AdsPEBaseAvailableIDStore$p_4 = !0);
        }),
        (a.$AdsPEBaseAvailableIDStore$p_24 = function () {
          this.$AdsPEBaseAvailableIDStore$p_4 &&
            (this.$AdsPEBaseAvailableIDStore$p_4 = !1);
        }),
        (a.$AdsPEBaseAvailableIDStore$p_37 = function () {
          this.$AdsPEBaseAvailableIDStore$p_3.size !== 0 &&
            ((this.$AdsPEBaseAvailableIDStore$p_3 = r("immutable").Set()),
            this.$AdsPEBaseAvailableIDStore$p_32());
        }),
        (a.$AdsPEBaseAvailableIDStore$p_26 = function () {
          var e = r("adsMgmtPinnedAdObjectIDsExperimentSelector")(),
            t = this.$AdsPEBaseAvailableIDStore$p_5;
          if (!t.equals(e)) {
            this.$AdsPEBaseAvailableIDStore$p_5 = e;
            var n = this.$AdsPEBaseAvailableIDStore$p_15;
            if (n != null && e.subtract(t).size === 1) {
              var o = this.$AdsPEBaseAvailableIDStore$p_20(
                n,
                this.$AdsPEBaseAvailableIDStore$p_5,
              );
              this.$AdsPEBaseAvailableIDStore$p_8 = o.toArray();
            } else this.$AdsPEBaseAvailableIDStore$p_29();
            this.__emitChange();
          }
        }),
        n
      );
    })(r("FluxStore"));
    ((d.__moduleID = i.id), (l.default = d));
  },
  98,
);
