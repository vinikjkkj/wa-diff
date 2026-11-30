__d(
  "L1LiveReverseInteropStore",
  [
    "AdsAPIAdgroupRecord",
    "AdsAdgroupLiveStoreDataFields.experimental",
    "AdsDataAtom",
    "AdsDraftDraftPublishCompletedDataActionFlux",
    "AdsInsightsQueryFieldUtil",
    "AdsMgmtTableObjectFOR_TEST_ONLY_ActionFlux",
    "AdsObjectIDLevelRegistry",
    "AdsObjectTypes",
    "AdsPERefreshTableViewActionFlux",
    "AdsSelectorUtils",
    "AdsStoreReadIDLogger",
    "AdsStoreStrongIDUtils",
    "FBLogger",
    "L1LiveThreeTiersReverseInteropStoreSource",
    "LoadObject",
    "Random",
    "ReverseInteropLoadObjectUtils",
    "ReverseInteropStoreBase",
    "adsCampaignGroupBudgetBatchMutationSelector",
    "adsDraftGetIDsToInvalidateAfterPublish",
    "adsUEditorSlowSelectorsLogging",
    "err",
    "first",
    "gkx",
    "immutable",
    "memoizeWithArgsByKey",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = o("AdsInsightsQueryFieldUtil").toAPIFieldsMap(
        r("AdsAdgroupLiveStoreDataFields.experimental").cheapFields,
        !0,
      ),
      c = o("AdsInsightsQueryFieldUtil").normalizeFields(u),
      d = "FluxLoadObjectStore_RELAY.DATA_UPDATED.",
      m = "ad",
      p = o("Random").coinflip(10),
      _ = (function (t) {
        function n() {
          var e,
            n = new (r("L1LiveThreeTiersReverseInteropStoreSource"))();
          return (
            (e =
              t.call(this, n, d, {
                nameDataUpdatedDispatch: function (t) {
                  return function (n, r) {
                    t(n, r);
                  };
                },
                batchSize: 20,
                eagerLoad: !0,
              }) || this),
            (e.$L1LiveReverseInteropStore$p_1 = "adgroup"),
            (e.$L1LiveReverseInteropStore$p_2 = new Map()),
            (e.$L1LiveReverseInteropStore$p_14 = r("memoizeWithArgsByKey")(
              function (t) {
                return t.map(function (t) {
                  return e.$L1LiveReverseInteropStore$p_29(t);
                });
              },
            )),
            e
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.reduce = function (n, a) {
            var t = a.action;
            e: {
              var i = t;
              if (
                ((typeof i == "object" && i !== null) ||
                  typeof i == "function") &&
                "type" in i &&
                i.type ===
                  o("AdsDraftDraftPublishCompletedDataActionFlux").actionType &&
                "response" in i &&
                "ancestorIDs" in i
              ) {
                var l = i.response,
                  u = i.ancestorIDs;
                (s || (s = r("AdsDataAtom"))).waitFor(
                  (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
                    r("adsCampaignGroupBudgetBatchMutationSelector"),
                  ]),
                );
                var c = r("adsDraftGetIDsToInvalidateAfterPublish")({
                    response: l,
                    ancestorIDs: u,
                  }),
                  d = o("ReverseInteropLoadObjectUtils").filterWrongTypeIds(
                    c,
                    l,
                    m,
                  );
                return (this.$L1LiveReverseInteropStore$p_3(d), {});
                break e;
              }
              if (
                ((typeof i == "object" && i !== null) ||
                  typeof i == "function") &&
                "type" in i &&
                i.type === o("AdsPERefreshTableViewActionFlux").actionType &&
                "allLevels" in i &&
                "adLevel" in i
              ) {
                var p = i.allLevels,
                  _ = i.adLevel;
                return p === !0 || _ === this.$L1LiveReverseInteropStore$p_1
                  ? (this.$L1LiveReverseInteropStore$p_4(), {})
                  : n;
              }
              if (
                ((typeof i == "object" && i !== null) ||
                  typeof i == "function") &&
                "type" in i &&
                i.type ===
                  r("AdsMgmtTableObjectFOR_TEST_ONLY_ActionFlux").actionType
              ) {
                var f = i,
                  g = f.data,
                  h = f.level;
                return h === this.$L1LiveReverseInteropStore$p_1 && g != null
                  ? (this.__setData_FOR_TEST_ONLY(g), {})
                  : n;
              }
              return n;
            }
          }),
          (a.getLevel = function () {
            return this.$L1LiveReverseInteropStore$p_1;
          }),
          (a.get = function (t) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadID(i.id, "get", "weak"),
              this.$L1LiveReverseInteropStore$p_5(t)
            );
          }),
          (a.getWithID = function (t) {
            return t.type !== r("AdsObjectTypes").ADGROUP
              ? o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                  t,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                )
              : (o("AdsStoreReadIDLogger").logStoreReadID(
                  i.id,
                  "getWithID",
                  "strong",
                ),
                this.$L1LiveReverseInteropStore$p_5(t.fbid));
          }),
          (a.$L1LiveReverseInteropStore$p_5 = function (t) {
            var e = this.$L1LiveReverseInteropStore$p_6(t, c);
            return e;
          }),
          (a.getCached = function (t) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getCached",
                "weak",
              ),
              this.$L1LiveReverseInteropStore$p_7(t)
            );
          }),
          (a.getCachedWithID = function (t) {
            return t.type !== r("AdsObjectTypes").ADGROUP
              ? o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                  t,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                )
              : (o("AdsStoreReadIDLogger").logStoreReadID(
                  i.id,
                  "getCachedWithID",
                  "strong",
                ),
                this.$L1LiveReverseInteropStore$p_7(t.fbid));
          }),
          (a.$L1LiveReverseInteropStore$p_7 = function (t) {
            var e = this.$L1LiveReverseInteropStore$p_8(t, c);
            return e;
          }),
          (a.getAll = function (t, n) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAll",
                "weak",
                t,
              ),
              this.$L1LiveReverseInteropStore$p_9(t)
            );
          }),
          (a.getAllWithIDs = function (t, n) {
            var e = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                r("AdsObjectTypes").ADGROUP,
              ),
              a = e.fbids,
              l = e.rejected;
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllWithIDs",
                "strong",
                a,
              ),
              o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                this.$L1LiveReverseInteropStore$p_9(a),
                l,
                r("AdsObjectTypes").ADGROUP,
                i.id,
              )
            );
          }),
          (a.$L1LiveReverseInteropStore$p_9 = function (t) {
            var e = this.$L1LiveReverseInteropStore$p_10(t, c);
            return e;
          }),
          (a.getAllCached = function (t, n) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllCached",
                "weak",
                t,
              ),
              this.$L1LiveReverseInteropStore$p_11(t)
            );
          }),
          (a.getAllCachedWithIDs = function (t, n) {
            var e = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                r("AdsObjectTypes").ADGROUP,
              ),
              a = e.fbids,
              l = e.rejected;
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllCachedWithIDs",
                "strong",
                a,
              ),
              o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                this.$L1LiveReverseInteropStore$p_11(a),
                l,
                r("AdsObjectTypes").ADGROUP,
                i.id,
              )
            );
          }),
          (a.$L1LiveReverseInteropStore$p_11 = function (t) {
            var e = this.$L1LiveReverseInteropStore$p_12(t, c);
            return e;
          }),
          (a.getRecord = function (t) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getRecord",
                "weak",
              ),
              this.$L1LiveReverseInteropStore$p_13(t)
            );
          }),
          (a.getRecordWithID = function (t) {
            return t.type !== r("AdsObjectTypes").ADGROUP
              ? o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                  t,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                )
              : (o("AdsStoreReadIDLogger").logStoreReadID(
                  i.id,
                  "getRecordWithID",
                  "strong",
                ),
                this.$L1LiveReverseInteropStore$p_13(t.fbid));
          }),
          (a.$L1LiveReverseInteropStore$p_13 = function (t) {
            var e = this.$L1LiveReverseInteropStore$p_14(
              t,
              this.$L1LiveReverseInteropStore$p_5(t),
            );
            return e;
          }),
          (a.getCachedRecord = function (t) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getCachedRecord",
                "weak",
              ),
              this.$L1LiveReverseInteropStore$p_15(t)
            );
          }),
          (a.getCachedRecordWithID = function (t) {
            return t.type !== r("AdsObjectTypes").ADGROUP
              ? o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                  t,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                )
              : (o("AdsStoreReadIDLogger").logStoreReadID(
                  i.id,
                  "getCachedRecordWithID",
                  "strong",
                ),
                this.$L1LiveReverseInteropStore$p_15(t.fbid));
          }),
          (a.$L1LiveReverseInteropStore$p_15 = function (t) {
            var e = this.$L1LiveReverseInteropStore$p_14(
              t,
              this.$L1LiveReverseInteropStore$p_7(t),
            );
            return e;
          }),
          (a.getAllRecords = function (t, n) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllRecords",
                "weak",
                t,
              ),
              this.$L1LiveReverseInteropStore$p_16(t, c)
            );
          }),
          (a.getAllRecordsWithIDs = function (t, n) {
            var e = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                r("AdsObjectTypes").ADGROUP,
              ),
              a = e.fbids,
              l = e.rejected;
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllRecordsWithIDs",
                "strong",
                a,
              ),
              o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                this.$L1LiveReverseInteropStore$p_16(a, c),
                l,
                r("AdsObjectTypes").ADGROUP,
                i.id,
              )
            );
          }),
          (a.getAllCachedRecords = function (t, n) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllCachedRecords",
                "weak",
                t,
              ),
              this.$L1LiveReverseInteropStore$p_17(t, c)
            );
          }),
          (a.getAllCachedRecordsWithIDs = function (t, n) {
            var e = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                r("AdsObjectTypes").ADGROUP,
              ),
              a = e.fbids,
              l = e.rejected;
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllCachedRecordsWithIDs",
                "strong",
                a,
              ),
              o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                this.$L1LiveReverseInteropStore$p_17(a, c),
                l,
                r("AdsObjectTypes").ADGROUP,
                i.id,
              )
            );
          }),
          (a.getAllByFields = function (t, n, r) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllByFields",
                "weak",
                t,
              ),
              this.$L1LiveReverseInteropStore$p_10(t, n)
            );
          }),
          (a.getAllByFieldsWithIDs = function (t, n, a) {
            var e = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                r("AdsObjectTypes").ADGROUP,
              ),
              l = e.fbids,
              s = e.rejected;
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllByFieldsWithIDs",
                "strong",
                l,
              ),
              o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                this.$L1LiveReverseInteropStore$p_10(l, n),
                s,
                r("AdsObjectTypes").ADGROUP,
                i.id,
              )
            );
          }),
          (a.$L1LiveReverseInteropStore$p_10 = function (t, n) {
            var e = [],
              a = [];
            for (var l of t)
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                l,
                r("AdsObjectTypes").ADGROUP,
                "L1LiveReverseInteropStore",
              )
                ? a.push([
                    l,
                    r("LoadObject").withError(
                      r("err")(
                        "ID level mismatch: %s is not ADGROUP in L1LiveReverseInteropStore",
                        l,
                      ),
                      { creatorModuleID: i.id },
                    ),
                  ])
                : e.push(l);
            if (a.length > 0) {
              var s = this.$L1LiveReverseInteropStore$p_18(
                  "getAllByFields",
                  e,
                  n,
                ),
                u = this.$L1LiveReverseInteropStore$p_19(s);
              if (u != null)
                return o("adsUEditorSlowSelectorsLogging")
                  .checkAndLogAdgroupStoreOverfetching(u)
                  .merge(r("immutable").Map(a));
              var c = this.$L1LiveReverseInteropStore$p_20(e, n);
              return (
                this.$L1LiveReverseInteropStore$p_21(s, c),
                o("adsUEditorSlowSelectorsLogging")
                  .checkAndLogAdgroupStoreOverfetching(c)
                  .merge(r("immutable").Map(a))
              );
            }
            var d = this.$L1LiveReverseInteropStore$p_18(
                "getAllByFields",
                t,
                n,
              ),
              m = this.$L1LiveReverseInteropStore$p_19(d);
            if (m != null)
              return o(
                "adsUEditorSlowSelectorsLogging",
              ).checkAndLogAdgroupStoreOverfetching(m);
            var p = this.$L1LiveReverseInteropStore$p_20(t, n);
            return (
              this.$L1LiveReverseInteropStore$p_21(d, p),
              o(
                "adsUEditorSlowSelectorsLogging",
              ).checkAndLogAdgroupStoreOverfetching(p)
            );
          }),
          (a.getByFields = function (t, n, r) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getByFields",
                "weak",
              ),
              this.$L1LiveReverseInteropStore$p_6(t, n)
            );
          }),
          (a.getByFieldsWithID = function (t, n) {
            return t.type !== r("AdsObjectTypes").ADGROUP
              ? r("LoadObject").withError(
                  r("err")(
                    "Strong ID %s is %s, not ADGROUP, in %s",
                    t.fbid,
                    t.type,
                    i.id,
                  ),
                  { creatorModuleID: i.id },
                )
              : (o("AdsStoreReadIDLogger").logStoreReadID(
                  i.id,
                  "getByFieldsWithID",
                  "strong",
                ),
                this.$L1LiveReverseInteropStore$p_6(t.fbid, n));
          }),
          (a.$L1LiveReverseInteropStore$p_6 = function (t, n) {
            var e;
            if (
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                t,
                r("AdsObjectTypes").ADGROUP,
                "L1LiveReverseInteropStore",
              )
            )
              return r("LoadObject").withError(
                r("err")(
                  "ID level mismatch: %s is not ADGROUP in L1LiveReverseInteropStore",
                  t,
                ),
                { creatorModuleID: i.id },
              );
            var a = this.GetIdsWithFieldsMemoized(Array.from([t]), n, null),
              l = (e = r("first")(a)) == null ? void 0 : e.value;
            return l == null
              ? r("LoadObject").empty({ creatorModuleID: i.id })
              : (this.$L1LiveReverseInteropStore$p_22(t, l), l);
          }),
          (a.getCachedByFields = function (t, n) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getCachedByFields",
                "weak",
              ),
              this.$L1LiveReverseInteropStore$p_8(t, n)
            );
          }),
          (a.getCachedByFieldsWithID = function (t, n) {
            return t.type !== r("AdsObjectTypes").ADGROUP
              ? o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                  t,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                )
              : (o("AdsStoreReadIDLogger").logStoreReadID(
                  i.id,
                  "getCachedByFieldsWithID",
                  "strong",
                ),
                this.$L1LiveReverseInteropStore$p_8(t.fbid, n));
          }),
          (a.$L1LiveReverseInteropStore$p_8 = function (t, n) {
            var e;
            if (
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                t,
                r("AdsObjectTypes").ADGROUP,
                "L1LiveReverseInteropStore",
              )
            )
              return r("LoadObject").withError(
                r("err")(
                  "ID level mismatch: %s is not ADGROUP in L1LiveReverseInteropStore",
                  t,
                ),
                { creatorModuleID: i.id },
              );
            var a = this.GetCachedIdsWithFieldsMemoized(Array.from([t]), n),
              l = (e = r("first")(a)) == null ? void 0 : e.value;
            return l != null
              ? l
              : r("LoadObject").empty({ creatorModuleID: i.id });
          }),
          (a.getAllCachedByFields = function (t, n) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllCachedByFields",
                "weak",
                t,
              ),
              this.$L1LiveReverseInteropStore$p_12(t, n)
            );
          }),
          (a.getAllCachedByFieldsWithIDs = function (t, n) {
            var e = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                r("AdsObjectTypes").ADGROUP,
              ),
              a = e.fbids,
              l = e.rejected;
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllCachedByFieldsWithIDs",
                "strong",
                a,
              ),
              o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                this.$L1LiveReverseInteropStore$p_12(a, n),
                l,
                r("AdsObjectTypes").ADGROUP,
                i.id,
              )
            );
          }),
          (a.$L1LiveReverseInteropStore$p_12 = function (t, n) {
            var e = [],
              a = [];
            for (var l of t)
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                l,
                r("AdsObjectTypes").ADGROUP,
                "L1LiveReverseInteropStore",
              )
                ? a.push([
                    l,
                    r("LoadObject").withError(
                      r("err")(
                        "ID level mismatch: %s is not ADGROUP in L1LiveReverseInteropStore",
                        l,
                      ),
                      { creatorModuleID: i.id },
                    ),
                  ])
                : e.push(l);
            if (a.length > 0) {
              var s = this.$L1LiveReverseInteropStore$p_18(
                  "getAllCachedByFields",
                  e,
                  n,
                ),
                u = this.$L1LiveReverseInteropStore$p_19(s);
              if (u != null) return u.merge(r("immutable").Map(a));
              var c = this.$L1LiveReverseInteropStore$p_23(e, n);
              return (
                this.$L1LiveReverseInteropStore$p_21(s, c),
                this.$L1LiveReverseInteropStore$p_24(e, c),
                c.merge(r("immutable").Map(a))
              );
            }
            var d = this.$L1LiveReverseInteropStore$p_18(
                "getAllCachedByFields",
                t,
                n,
              ),
              m = this.$L1LiveReverseInteropStore$p_19(d);
            if (m != null) return m;
            var p = this.$L1LiveReverseInteropStore$p_23(t, n);
            return (
              this.$L1LiveReverseInteropStore$p_21(d, p),
              this.$L1LiveReverseInteropStore$p_24(t, p),
              p
            );
          }),
          (a.getSingleField = function (t, n) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getSingleField",
                "weak",
              ),
              this.$L1LiveReverseInteropStore$p_25(t, n)
            );
          }),
          (a.getSingleFieldWithID = function (t, n) {
            return t.type !== r("AdsObjectTypes").ADGROUP
              ? o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                  t,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                )
              : (o("AdsStoreReadIDLogger").logStoreReadID(
                  i.id,
                  "getSingleFieldWithID",
                  "strong",
                ),
                this.$L1LiveReverseInteropStore$p_25(t.fbid, n));
          }),
          (a.$L1LiveReverseInteropStore$p_25 = function (n, a) {
            if (
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                n,
                r("AdsObjectTypes").ADGROUP,
                "L1LiveReverseInteropStore",
              )
            )
              return r("LoadObject").withError(
                r("err")(
                  "ID level mismatch: %s is not ADGROUP in L1LiveReverseInteropStore",
                  n,
                ),
                { creatorModuleID: i.id },
              );
            var e = t.prototype.getSingleField.call(this, n, a);
            return (this.$L1LiveReverseInteropStore$p_22(n, e), e);
          }),
          (a.getCachedSingleField = function (n, r) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getCachedSingleField",
                "weak",
              ),
              t.prototype.getCachedSingleField.call(this, n, r)
            );
          }),
          (a.getCachedSingleFieldWithID = function (n, a) {
            return n.type !== r("AdsObjectTypes").ADGROUP
              ? o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                  n,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                )
              : (o("AdsStoreReadIDLogger").logStoreReadID(
                  i.id,
                  "getCachedSingleFieldWithID",
                  "strong",
                ),
                t.prototype.getCachedSingleField.call(this, n.fbid, a));
          }),
          (a.getRecordsByField = function (t, n, r) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getRecordsByField",
                "weak",
                t,
              ),
              this.$L1LiveReverseInteropStore$p_16(t, n)
            );
          }),
          (a.getRecordsByFieldWithIDs = function (t, n, a) {
            var e = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                r("AdsObjectTypes").ADGROUP,
              ),
              l = e.fbids,
              s = e.rejected;
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getRecordsByFieldWithIDs",
                "strong",
                l,
              ),
              o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                this.$L1LiveReverseInteropStore$p_16(l, n),
                s,
                r("AdsObjectTypes").ADGROUP,
                i.id,
              )
            );
          }),
          (a.$L1LiveReverseInteropStore$p_16 = function (t, n) {
            var e = this.$L1LiveReverseInteropStore$p_18(
                "getRecordsByField",
                t,
                n,
              ),
              r = this.$L1LiveReverseInteropStore$p_19(e);
            if (r != null) return r;
            var o = this.$L1LiveReverseInteropStore$p_26(t, n);
            return (this.$L1LiveReverseInteropStore$p_21(e, o), o);
          }),
          (a.getCachedRecordsByField = function (t, n, r) {
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getCachedRecordsByField",
                "weak",
                t,
              ),
              this.$L1LiveReverseInteropStore$p_17(t, n)
            );
          }),
          (a.getCachedRecordsByFieldWithIDs = function (t, n, a) {
            var e = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                r("AdsObjectTypes").ADGROUP,
              ),
              l = e.fbids,
              s = e.rejected;
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getCachedRecordsByFieldWithIDs",
                "strong",
                l,
              ),
              o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                this.$L1LiveReverseInteropStore$p_17(l, n),
                s,
                r("AdsObjectTypes").ADGROUP,
                i.id,
              )
            );
          }),
          (a.$L1LiveReverseInteropStore$p_17 = function (t, n) {
            var e = this.$L1LiveReverseInteropStore$p_18(
                "getCachedRecordsByField",
                t,
                n,
              ),
              r = this.$L1LiveReverseInteropStore$p_19(e);
            if (r != null) return r;
            var o = this.$L1LiveReverseInteropStore$p_27(t, n);
            return (this.$L1LiveReverseInteropStore$p_21(e, o), o);
          }),
          (a.__notifyPreProcessing = function () {
            this.$L1LiveReverseInteropStore$p_28();
          }),
          (a.$L1LiveReverseInteropStore$p_28 = function () {
            this.$L1LiveReverseInteropStore$p_2.clear();
          }),
          (a.$L1LiveReverseInteropStore$p_4 = function () {
            this.refetchAll();
          }),
          (a.$L1LiveReverseInteropStore$p_3 = function (t) {
            this.refetchKeys(t);
          }),
          (a.$L1LiveReverseInteropStore$p_29 = function (t) {
            if (t != null) return new (r("AdsAPIAdgroupRecord"))(t);
          }),
          (a.$L1LiveReverseInteropStore$p_18 = function (t, n, r) {
            return (
              t + ":" + Array.from(n).join(",") + ":" + Object.keys(r).join(",")
            );
          }),
          (a.$L1LiveReverseInteropStore$p_19 = function (t) {
            var e = this.$L1LiveReverseInteropStore$p_2.get(t);
            return e;
          }),
          (a.$L1LiveReverseInteropStore$p_21 = function (t, n) {
            this.$L1LiveReverseInteropStore$p_2.set(t, n);
          }),
          (a.$L1LiveReverseInteropStore$p_24 = function (t, n) {
            if (r("gkx")("8695")) {
              var e = n.some(function (e) {
                return e.hasError();
              });
              if (p && e) {
                var o = n
                    .filter(function (e) {
                      return e.hasError();
                    })
                    .map(function (e) {
                      return e.getError();
                    }),
                  a = o
                    .map(function (e) {
                      return e == null ? void 0 : e.message;
                    })
                    .join(",");
                this.$L1LiveReverseInteropStore$p_30(Array.from(t), a);
              }
            }
          }),
          (a.$L1LiveReverseInteropStore$p_22 = function (t, n) {
            if (r("gkx")("8695")) {
              var e = n.hasError();
              if (p && e) {
                var o;
                this.$L1LiveReverseInteropStore$p_30(
                  [t],
                  (o = n.getError()) == null ? void 0 : o.message,
                );
              }
            }
          }),
          (a.$L1LiveReverseInteropStore$p_30 = function (t, n) {
            r("FBLogger")("ads").warn(
              "Live AdObject Store %s returns error %s for ids %s",
              i.id,
              n,
              t.join(","),
            );
          }),
          (a.$L1LiveReverseInteropStore$p_20 = function (t, n, o) {
            var e = Array.from(t),
              a = this.GetIdsWithFieldsMemoized(e, n);
            return r("immutable").Map(
              a.map(function (e) {
                var t = e.key,
                  n = e.value;
                return [
                  t,
                  n != null
                    ? n
                    : r("LoadObject").empty({ creatorModuleID: i.id }),
                ];
              }),
            );
          }),
          (a.$L1LiveReverseInteropStore$p_23 = function (t, n) {
            var e = Array.from(t),
              o = this.GetCachedIdsWithFieldsMemoized(e, n);
            return r("immutable").Map(
              o.map(function (e) {
                var t = e.key,
                  n = e.value;
                return [
                  t,
                  n != null
                    ? n
                    : r("LoadObject").empty({ creatorModuleID: i.id }),
                ];
              }),
            );
          }),
          (a.$L1LiveReverseInteropStore$p_26 = function (t, n, o) {
            var e = this,
              a = Array.from(t),
              l = this.GetIdsWithFieldsMemoized(a, n),
              s = r("immutable").Map(
                l.map(function (t) {
                  var n = t.key,
                    o = t.value;
                  return [
                    n,
                    e.$L1LiveReverseInteropStore$p_14(
                      n,
                      o != null
                        ? o
                        : r("LoadObject").empty({ creatorModuleID: i.id }),
                    ),
                  ];
                }),
              );
            return s;
          }),
          (a.$L1LiveReverseInteropStore$p_27 = function (t, n, o) {
            var e = this,
              a = Array.from(t),
              l = this.GetCachedIdsWithFieldsMemoized(a, n),
              s = r("immutable").Map(
                l.map(function (t) {
                  var n = t.key,
                    o = t.value;
                  return [
                    n,
                    e.$L1LiveReverseInteropStore$p_14(
                      n,
                      o != null
                        ? o
                        : r("LoadObject").empty({ creatorModuleID: i.id }),
                    ),
                  ];
                }),
              );
            return s;
          }),
          n
        );
      })(r("ReverseInteropStoreBase"));
    _.__moduleID = i.id;
    var f = new _();
    l.default = f;
  },
  98,
);
