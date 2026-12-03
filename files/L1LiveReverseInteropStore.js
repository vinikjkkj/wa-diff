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
    "observeRuntimeType",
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
            (r("observeRuntimeType")(
              n,
              "L1LiveReverseInteropStore.reduce.state",
            ),
              r("observeRuntimeType")(
                a,
                "L1LiveReverseInteropStore.reduce.payload",
              ));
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
                return (
                  this.$L1LiveReverseInteropStore$p_3(d),
                  r("observeRuntimeType")(
                    {},
                    "L1LiveReverseInteropStore.reduce.return",
                  )
                );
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
                  ? (this.$L1LiveReverseInteropStore$p_4(),
                    r("observeRuntimeType")(
                      {},
                      "L1LiveReverseInteropStore.reduce.return",
                    ))
                  : r("observeRuntimeType")(
                      n,
                      "L1LiveReverseInteropStore.reduce.return",
                    );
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
                  ? (this.__setData_FOR_TEST_ONLY(g),
                    r("observeRuntimeType")(
                      {},
                      "L1LiveReverseInteropStore.reduce.return",
                    ))
                  : r("observeRuntimeType")(
                      n,
                      "L1LiveReverseInteropStore.reduce.return",
                    );
              }
              return r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.reduce.return",
              );
            }
          }),
          (a.getLevel = function () {
            return r("observeRuntimeType")(
              this.$L1LiveReverseInteropStore$p_1,
              "L1LiveReverseInteropStore.getLevel.return",
            );
          }),
          (a.get = function (t) {
            return (
              r("observeRuntimeType")(t, "L1LiveReverseInteropStore.get.id"),
              o("AdsStoreReadIDLogger").logStoreReadID(i.id, "get", "weak"),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_5(t),
                "L1LiveReverseInteropStore.get.return",
              )
            );
          }),
          (a.getWithID = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getWithID.id",
              ),
              t.type !== r("AdsObjectTypes").ADGROUP
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").ADGROUP,
                      i.id,
                    ),
                    "L1LiveReverseInteropStore.getWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$L1LiveReverseInteropStore$p_5(t.fbid),
                    "L1LiveReverseInteropStore.getWithID.return",
                  ))
            );
          }),
          (a.$L1LiveReverseInteropStore$p_5 = function (t) {
            r("observeRuntimeType")(t, "L1LiveReverseInteropStore.#get.id");
            var e = this.$L1LiveReverseInteropStore$p_6(t, c);
            return e;
          }),
          (a.getCached = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getCached.id",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getCached",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_7(t),
                "L1LiveReverseInteropStore.getCached.return",
              )
            );
          }),
          (a.getCachedWithID = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getCachedWithID.id",
              ),
              t.type !== r("AdsObjectTypes").ADGROUP
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").ADGROUP,
                      i.id,
                    ),
                    "L1LiveReverseInteropStore.getCachedWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getCachedWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$L1LiveReverseInteropStore$p_7(t.fbid),
                    "L1LiveReverseInteropStore.getCachedWithID.return",
                  ))
            );
          }),
          (a.$L1LiveReverseInteropStore$p_7 = function (t) {
            r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#getCached.id",
            );
            var e = this.$L1LiveReverseInteropStore$p_8(t, c);
            return e;
          }),
          (a.getAll = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getAll.ids",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAll",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_9(t),
                "L1LiveReverseInteropStore.getAll.return",
              )
            );
          }),
          (a.getAllWithIDs = function (t, n) {
            r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.getAllWithIDs.ids",
            );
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
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  this.$L1LiveReverseInteropStore$p_9(a),
                  l,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                ),
                "L1LiveReverseInteropStore.getAllWithIDs.return",
              )
            );
          }),
          (a.$L1LiveReverseInteropStore$p_9 = function (t) {
            r("observeRuntimeType")(t, "L1LiveReverseInteropStore.#getAll.ids");
            var e = this.$L1LiveReverseInteropStore$p_10(t, c);
            return e;
          }),
          (a.getAllCached = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getAllCached.ids",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllCached",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_11(t),
                "L1LiveReverseInteropStore.getAllCached.return",
              )
            );
          }),
          (a.getAllCachedWithIDs = function (t, n) {
            r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.getAllCachedWithIDs.ids",
            );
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
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  this.$L1LiveReverseInteropStore$p_11(a),
                  l,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                ),
                "L1LiveReverseInteropStore.getAllCachedWithIDs.return",
              )
            );
          }),
          (a.$L1LiveReverseInteropStore$p_11 = function (t) {
            r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#getAllCached.ids",
            );
            var e = this.$L1LiveReverseInteropStore$p_12(t, c);
            return e;
          }),
          (a.getRecord = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getRecord.id",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getRecord",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_13(t),
                "L1LiveReverseInteropStore.getRecord.return",
              )
            );
          }),
          (a.getRecordWithID = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getRecordWithID.id",
              ),
              t.type !== r("AdsObjectTypes").ADGROUP
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").ADGROUP,
                      i.id,
                    ),
                    "L1LiveReverseInteropStore.getRecordWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getRecordWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$L1LiveReverseInteropStore$p_13(t.fbid),
                    "L1LiveReverseInteropStore.getRecordWithID.return",
                  ))
            );
          }),
          (a.$L1LiveReverseInteropStore$p_13 = function (t) {
            r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#getRecord.id",
            );
            var e = this.$L1LiveReverseInteropStore$p_14(
              t,
              this.$L1LiveReverseInteropStore$p_5(t),
            );
            return r("observeRuntimeType")(
              e,
              "L1LiveReverseInteropStore.#getRecord.return",
            );
          }),
          (a.getCachedRecord = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getCachedRecord.id",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getCachedRecord",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_15(t),
                "L1LiveReverseInteropStore.getCachedRecord.return",
              )
            );
          }),
          (a.getCachedRecordWithID = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getCachedRecordWithID.id",
              ),
              t.type !== r("AdsObjectTypes").ADGROUP
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").ADGROUP,
                      i.id,
                    ),
                    "L1LiveReverseInteropStore.getCachedRecordWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getCachedRecordWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$L1LiveReverseInteropStore$p_15(t.fbid),
                    "L1LiveReverseInteropStore.getCachedRecordWithID.return",
                  ))
            );
          }),
          (a.$L1LiveReverseInteropStore$p_15 = function (t) {
            r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#getCachedRecord.id",
            );
            var e = this.$L1LiveReverseInteropStore$p_14(
              t,
              this.$L1LiveReverseInteropStore$p_7(t),
            );
            return r("observeRuntimeType")(
              e,
              "L1LiveReverseInteropStore.#getCachedRecord.return",
            );
          }),
          (a.getAllRecords = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getAllRecords.ids",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllRecords",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_16(t, c),
                "L1LiveReverseInteropStore.getAllRecords.return",
              )
            );
          }),
          (a.getAllRecordsWithIDs = function (t, n) {
            r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.getAllRecordsWithIDs.ids",
            );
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
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  this.$L1LiveReverseInteropStore$p_16(a, c),
                  l,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                ),
                "L1LiveReverseInteropStore.getAllRecordsWithIDs.return",
              )
            );
          }),
          (a.getAllCachedRecords = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getAllCachedRecords.ids",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllCachedRecords",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_17(t, c),
                "L1LiveReverseInteropStore.getAllCachedRecords.return",
              )
            );
          }),
          (a.getAllCachedRecordsWithIDs = function (t, n) {
            r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.getAllCachedRecordsWithIDs.ids",
            );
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
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  this.$L1LiveReverseInteropStore$p_17(a, c),
                  l,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                ),
                "L1LiveReverseInteropStore.getAllCachedRecordsWithIDs.return",
              )
            );
          }),
          (a.getAllByFields = function (t, n, a) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getAllByFields.ids",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getAllByFields.fieldsMap",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllByFields",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_10(t, n),
                "L1LiveReverseInteropStore.getAllByFields.return",
              )
            );
          }),
          (a.getAllByFieldsWithIDs = function (t, n, a) {
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.getAllByFieldsWithIDs.ids",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getAllByFieldsWithIDs.fieldsMap",
              ));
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
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  this.$L1LiveReverseInteropStore$p_10(l, n),
                  s,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                ),
                "L1LiveReverseInteropStore.getAllByFieldsWithIDs.return",
              )
            );
          }),
          (a.$L1LiveReverseInteropStore$p_10 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#getAllByFields.ids",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#getAllByFields.fieldsMap",
              ));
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
                return r("observeRuntimeType")(
                  o("adsUEditorSlowSelectorsLogging")
                    .checkAndLogAdgroupStoreOverfetching(u)
                    .merge(r("immutable").Map(a)),
                  "L1LiveReverseInteropStore.#getAllByFields.return",
                );
              var c = this.$L1LiveReverseInteropStore$p_20(e, n);
              return (
                this.$L1LiveReverseInteropStore$p_21(s, c),
                r("observeRuntimeType")(
                  o("adsUEditorSlowSelectorsLogging")
                    .checkAndLogAdgroupStoreOverfetching(c)
                    .merge(r("immutable").Map(a)),
                  "L1LiveReverseInteropStore.#getAllByFields.return",
                )
              );
            }
            var d = this.$L1LiveReverseInteropStore$p_18(
                "getAllByFields",
                t,
                n,
              ),
              m = this.$L1LiveReverseInteropStore$p_19(d);
            if (m != null)
              return r("observeRuntimeType")(
                o(
                  "adsUEditorSlowSelectorsLogging",
                ).checkAndLogAdgroupStoreOverfetching(m),
                "L1LiveReverseInteropStore.#getAllByFields.return",
              );
            var p = this.$L1LiveReverseInteropStore$p_20(t, n);
            return (
              this.$L1LiveReverseInteropStore$p_21(d, p),
              r("observeRuntimeType")(
                o(
                  "adsUEditorSlowSelectorsLogging",
                ).checkAndLogAdgroupStoreOverfetching(p),
                "L1LiveReverseInteropStore.#getAllByFields.return",
              )
            );
          }),
          (a.getByFields = function (t, n, a) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getByFields.id",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getByFields.fieldsMap",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getByFields",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_6(t, n),
                "L1LiveReverseInteropStore.getByFields.return",
              )
            );
          }),
          (a.getByFieldsWithID = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getByFieldsWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getByFieldsWithID.fieldsMap",
              ),
              t.type !== r("AdsObjectTypes").ADGROUP
                ? r("observeRuntimeType")(
                    r("LoadObject").withError(
                      r("err")(
                        "Strong ID %s is %s, not ADGROUP, in %s",
                        t.fbid,
                        t.type,
                        i.id,
                      ),
                      { creatorModuleID: i.id },
                    ),
                    "L1LiveReverseInteropStore.getByFieldsWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getByFieldsWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$L1LiveReverseInteropStore$p_6(t.fbid, n),
                    "L1LiveReverseInteropStore.getByFieldsWithID.return",
                  ))
            );
          }),
          (a.$L1LiveReverseInteropStore$p_6 = function (t, n) {
            var e;
            if (
              (r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.#getByFields.id",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#getByFields.fieldsMap",
              ),
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                t,
                r("AdsObjectTypes").ADGROUP,
                "L1LiveReverseInteropStore",
              ))
            )
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "ID level mismatch: %s is not ADGROUP in L1LiveReverseInteropStore",
                    t,
                  ),
                  { creatorModuleID: i.id },
                ),
                "L1LiveReverseInteropStore.#getByFields.return",
              );
            var a = this.GetIdsWithFieldsMemoized(Array.from([t]), n, null),
              l = (e = r("first")(a)) == null ? void 0 : e.value;
            return l == null
              ? r("observeRuntimeType")(
                  r("LoadObject").empty({ creatorModuleID: i.id }),
                  "L1LiveReverseInteropStore.#getByFields.return",
                )
              : (this.$L1LiveReverseInteropStore$p_22(t, l),
                r("observeRuntimeType")(
                  l,
                  "L1LiveReverseInteropStore.#getByFields.return",
                ));
          }),
          (a.getCachedByFields = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getCachedByFields.id",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getCachedByFields.fieldsMap",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getCachedByFields",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_8(t, n),
                "L1LiveReverseInteropStore.getCachedByFields.return",
              )
            );
          }),
          (a.getCachedByFieldsWithID = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getCachedByFieldsWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getCachedByFieldsWithID.fieldsMap",
              ),
              t.type !== r("AdsObjectTypes").ADGROUP
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").ADGROUP,
                      i.id,
                    ),
                    "L1LiveReverseInteropStore.getCachedByFieldsWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getCachedByFieldsWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$L1LiveReverseInteropStore$p_8(t.fbid, n),
                    "L1LiveReverseInteropStore.getCachedByFieldsWithID.return",
                  ))
            );
          }),
          (a.$L1LiveReverseInteropStore$p_8 = function (t, n) {
            var e;
            if (
              (r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.#getCachedByFields.id",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#getCachedByFields.fieldsMap",
              ),
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                t,
                r("AdsObjectTypes").ADGROUP,
                "L1LiveReverseInteropStore",
              ))
            )
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "ID level mismatch: %s is not ADGROUP in L1LiveReverseInteropStore",
                    t,
                  ),
                  { creatorModuleID: i.id },
                ),
                "L1LiveReverseInteropStore.#getCachedByFields.return",
              );
            var a = this.GetCachedIdsWithFieldsMemoized(Array.from([t]), n),
              l = (e = r("first")(a)) == null ? void 0 : e.value;
            return r("observeRuntimeType")(
              l != null ? l : r("LoadObject").empty({ creatorModuleID: i.id }),
              "L1LiveReverseInteropStore.#getCachedByFields.return",
            );
          }),
          (a.getAllCachedByFields = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getAllCachedByFields.ids",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getAllCachedByFields.fieldsMap",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllCachedByFields",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_12(t, n),
                "L1LiveReverseInteropStore.getAllCachedByFields.return",
              )
            );
          }),
          (a.getAllCachedByFieldsWithIDs = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.getAllCachedByFieldsWithIDs.ids",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getAllCachedByFieldsWithIDs.fieldsMap",
              ));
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
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  this.$L1LiveReverseInteropStore$p_12(a, n),
                  l,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                ),
                "L1LiveReverseInteropStore.getAllCachedByFieldsWithIDs.return",
              )
            );
          }),
          (a.$L1LiveReverseInteropStore$p_12 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#getAllCachedByFields.ids",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#getAllCachedByFields.fieldsMap",
              ));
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
              if (u != null)
                return r("observeRuntimeType")(
                  u.merge(r("immutable").Map(a)),
                  "L1LiveReverseInteropStore.#getAllCachedByFields.return",
                );
              var c = this.$L1LiveReverseInteropStore$p_23(e, n);
              return (
                this.$L1LiveReverseInteropStore$p_21(s, c),
                this.$L1LiveReverseInteropStore$p_24(e, c),
                r("observeRuntimeType")(
                  c.merge(r("immutable").Map(a)),
                  "L1LiveReverseInteropStore.#getAllCachedByFields.return",
                )
              );
            }
            var d = this.$L1LiveReverseInteropStore$p_18(
                "getAllCachedByFields",
                t,
                n,
              ),
              m = this.$L1LiveReverseInteropStore$p_19(d);
            if (m != null)
              return r("observeRuntimeType")(
                m,
                "L1LiveReverseInteropStore.#getAllCachedByFields.return",
              );
            var p = this.$L1LiveReverseInteropStore$p_23(t, n);
            return (
              this.$L1LiveReverseInteropStore$p_21(d, p),
              this.$L1LiveReverseInteropStore$p_24(t, p),
              r("observeRuntimeType")(
                p,
                "L1LiveReverseInteropStore.#getAllCachedByFields.return",
              )
            );
          }),
          (a.getSingleField = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getSingleField.id",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getSingleField.field",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getSingleField",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_25(t, n),
                "L1LiveReverseInteropStore.getSingleField.return",
              )
            );
          }),
          (a.getSingleFieldWithID = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getSingleFieldWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getSingleFieldWithID.field",
              ),
              t.type !== r("AdsObjectTypes").ADGROUP
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").ADGROUP,
                      i.id,
                    ),
                    "L1LiveReverseInteropStore.getSingleFieldWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getSingleFieldWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$L1LiveReverseInteropStore$p_25(t.fbid, n),
                    "L1LiveReverseInteropStore.getSingleFieldWithID.return",
                  ))
            );
          }),
          (a.$L1LiveReverseInteropStore$p_25 = function (n, a) {
            if (
              (r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#getSingleField.id",
              ),
              r("observeRuntimeType")(
                a,
                "L1LiveReverseInteropStore.#getSingleField.field",
              ),
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                n,
                r("AdsObjectTypes").ADGROUP,
                "L1LiveReverseInteropStore",
              ))
            )
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "ID level mismatch: %s is not ADGROUP in L1LiveReverseInteropStore",
                    n,
                  ),
                  { creatorModuleID: i.id },
                ),
                "L1LiveReverseInteropStore.#getSingleField.return",
              );
            var e = t.prototype.getSingleField.call(this, n, a);
            return (
              this.$L1LiveReverseInteropStore$p_22(n, e),
              r("observeRuntimeType")(
                e,
                "L1LiveReverseInteropStore.#getSingleField.return",
              )
            );
          }),
          (a.getCachedSingleField = function (n, a) {
            return (
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getCachedSingleField.id",
              ),
              r("observeRuntimeType")(
                a,
                "L1LiveReverseInteropStore.getCachedSingleField.field",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getCachedSingleField",
                "weak",
              ),
              r("observeRuntimeType")(
                t.prototype.getCachedSingleField.call(this, n, a),
                "L1LiveReverseInteropStore.getCachedSingleField.return",
              )
            );
          }),
          (a.getCachedSingleFieldWithID = function (n, a) {
            return (
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getCachedSingleFieldWithID.id",
              ),
              r("observeRuntimeType")(
                a,
                "L1LiveReverseInteropStore.getCachedSingleFieldWithID.field",
              ),
              n.type !== r("AdsObjectTypes").ADGROUP
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      n,
                      r("AdsObjectTypes").ADGROUP,
                      i.id,
                    ),
                    "L1LiveReverseInteropStore.getCachedSingleFieldWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getCachedSingleFieldWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    t.prototype.getCachedSingleField.call(this, n.fbid, a),
                    "L1LiveReverseInteropStore.getCachedSingleFieldWithID.return",
                  ))
            );
          }),
          (a.getRecordsByField = function (t, n, a) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getRecordsByField.ids",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getRecordsByField.fieldsMap",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getRecordsByField",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_16(t, n),
                "L1LiveReverseInteropStore.getRecordsByField.return",
              )
            );
          }),
          (a.getRecordsByFieldWithIDs = function (t, n, a) {
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.getRecordsByFieldWithIDs.ids",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getRecordsByFieldWithIDs.fieldsMap",
              ));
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
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  this.$L1LiveReverseInteropStore$p_16(l, n),
                  s,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                ),
                "L1LiveReverseInteropStore.getRecordsByFieldWithIDs.return",
              )
            );
          }),
          (a.$L1LiveReverseInteropStore$p_16 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#getRecordsByField.ids",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#getRecordsByField.fieldsMap",
              ));
            var e = this.$L1LiveReverseInteropStore$p_18(
                "getRecordsByField",
                t,
                n,
              ),
              o = this.$L1LiveReverseInteropStore$p_19(e);
            if (o != null)
              return r("observeRuntimeType")(
                o,
                "L1LiveReverseInteropStore.#getRecordsByField.return",
              );
            var a = this.$L1LiveReverseInteropStore$p_26(t, n);
            return (
              this.$L1LiveReverseInteropStore$p_21(e, a),
              r("observeRuntimeType")(
                a,
                "L1LiveReverseInteropStore.#getRecordsByField.return",
              )
            );
          }),
          (a.getCachedRecordsByField = function (t, n, a) {
            return (
              r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.getCachedRecordsByField.ids",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getCachedRecordsByField.fieldsMap",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getCachedRecordsByField",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.$L1LiveReverseInteropStore$p_17(t, n),
                "L1LiveReverseInteropStore.getCachedRecordsByField.return",
              )
            );
          }),
          (a.getCachedRecordsByFieldWithIDs = function (t, n, a) {
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.getCachedRecordsByFieldWithIDs.ids",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.getCachedRecordsByFieldWithIDs.fieldsMap",
              ));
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
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  this.$L1LiveReverseInteropStore$p_17(l, n),
                  s,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                ),
                "L1LiveReverseInteropStore.getCachedRecordsByFieldWithIDs.return",
              )
            );
          }),
          (a.$L1LiveReverseInteropStore$p_17 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#getCachedRecordsByField.ids",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#getCachedRecordsByField.fieldsMap",
              ));
            var e = this.$L1LiveReverseInteropStore$p_18(
                "getCachedRecordsByField",
                t,
                n,
              ),
              o = this.$L1LiveReverseInteropStore$p_19(e);
            if (o != null)
              return r("observeRuntimeType")(
                o,
                "L1LiveReverseInteropStore.#getCachedRecordsByField.return",
              );
            var a = this.$L1LiveReverseInteropStore$p_27(t, n);
            return (
              this.$L1LiveReverseInteropStore$p_21(e, a),
              r("observeRuntimeType")(
                a,
                "L1LiveReverseInteropStore.#getCachedRecordsByField.return",
              )
            );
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
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#refetchIds.ids",
            ),
              this.refetchKeys(t));
          }),
          (a.$L1LiveReverseInteropStore$p_29 = function (t) {
            if (
              (r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.#createRecord.data",
              ),
              t != null)
            )
              return new (r("AdsAPIAdgroupRecord"))(t);
          }),
          (a.$L1LiveReverseInteropStore$p_18 = function (t, n, o) {
            var e;
            return (
              (e = r("observeRuntimeType"))(
                t,
                "L1LiveReverseInteropStore.#getKeyed.prefix",
              ),
              e(n, "L1LiveReverseInteropStore.#getKeyed.keys"),
              e(o, "L1LiveReverseInteropStore.#getKeyed.fields"),
              e(
                t +
                  ":" +
                  Array.from(n).join(",") +
                  ":" +
                  Object.keys(o).join(","),
                "L1LiveReverseInteropStore.#getKeyed.return",
              )
            );
          }),
          (a.$L1LiveReverseInteropStore$p_19 = function (t) {
            r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#getCachedValue.key",
            );
            var e = this.$L1LiveReverseInteropStore$p_2.get(t);
            return e;
          }),
          (a.$L1LiveReverseInteropStore$p_21 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#setCachedValue.key",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#setCachedValue.value",
              ),
              this.$L1LiveReverseInteropStore$p_2.set(t, n));
          }),
          (a.$L1LiveReverseInteropStore$p_24 = function (t, n) {
            if (
              (r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.#logErrors.ids",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#logErrors.result",
              ),
              r("gkx")("8695"))
            ) {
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
            if (
              (r("observeRuntimeType")(
                t,
                "L1LiveReverseInteropStore.#logSingleError.id",
              ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#logSingleError.result",
              ),
              r("gkx")("8695"))
            ) {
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
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#logError.ids",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#logError.errors",
              ),
              r("FBLogger")("ads").warn(
                "Live AdObject Store %s returns error %s for ids %s",
                i.id,
                n,
                t.join(","),
              ));
          }),
          (a.$L1LiveReverseInteropStore$p_20 = function (t, n, o) {
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#getAllByFieldsInternal.ids",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#getAllByFieldsInternal.fieldsMap",
              ));
            var e = Array.from(t),
              a = this.GetIdsWithFieldsMemoized(e, n);
            return r("observeRuntimeType")(
              r("immutable").Map(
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
              ),
              "L1LiveReverseInteropStore.#getAllByFieldsInternal.return",
            );
          }),
          (a.$L1LiveReverseInteropStore$p_23 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#getAllCachedByFieldsInternal.ids",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#getAllCachedByFieldsInternal.fieldsMap",
              ));
            var e = Array.from(t),
              o = this.GetCachedIdsWithFieldsMemoized(e, n);
            return r("observeRuntimeType")(
              r("immutable").Map(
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
              ),
              "L1LiveReverseInteropStore.#getAllCachedByFieldsInternal.return",
            );
          }),
          (a.$L1LiveReverseInteropStore$p_26 = function (t, n, o) {
            var e = this;
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#getRecordsByFieldInternal.ids",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#getRecordsByFieldInternal.fieldsMap",
              ));
            var a = Array.from(t),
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
            return r("observeRuntimeType")(
              s,
              "L1LiveReverseInteropStore.#getRecordsByFieldInternal.return",
            );
          }),
          (a.$L1LiveReverseInteropStore$p_27 = function (t, n, o) {
            var e = this;
            (r("observeRuntimeType")(
              t,
              "L1LiveReverseInteropStore.#getCachedRecordsByFieldInternal.ids",
            ),
              r("observeRuntimeType")(
                n,
                "L1LiveReverseInteropStore.#getCachedRecordsByFieldInternal.fieldsMap",
              ));
            var a = Array.from(t),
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
            return r("observeRuntimeType")(
              s,
              "L1LiveReverseInteropStore.#getCachedRecordsByFieldInternal.return",
            );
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
