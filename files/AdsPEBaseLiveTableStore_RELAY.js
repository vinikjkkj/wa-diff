__d(
  "AdsPEBaseLiveTableStore_RELAY",
  [
    "AdsDataAtom",
    "AdsDraftDraftPublishCompletedDataActionFlux",
    "AdsMgmtTableObjectFOR_TEST_ONLY_ActionFlux",
    "AdsObjectIDLevelRegistry",
    "AdsObjectTypes",
    "AdsPERefreshTableViewActionFlux",
    "AdsSelectorUtils",
    "AdsStoreReadIDLogger",
    "AdsStoreStrongIDUtils",
    "FBLogger",
    "FluxLoadObjectStore_RELAY",
    "LoadObject",
    "Random",
    "adsCampaignGroupBudgetBatchMutationSelector",
    "adsDraftGetIDsToInvalidateAfterPublish",
    "err",
    "forEachObject",
    "immutable",
    "isValidID",
    "memoizeWithArgsByKey",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = r("Random").coinflip(10),
      c = {
        adgroup: r("AdsObjectTypes").ADGROUP,
        campaign: r("AdsObjectTypes").CAMPAIGN,
        campaignGroup: r("AdsObjectTypes").CAMPAIGN_GROUP,
      },
      d = (function (t) {
        function n(e) {
          var n;
          return (
            r("observeRuntimeType")(
              e,
              "AdsPEBaseLiveTableStore_RELAY.constructor.nameDataUpdatedDispatch",
            ),
            (n =
              t.call(this, s || (s = r("AdsDataAtom")), void 0, void 0, e) ||
              this),
            (n.$AdsPEBaseLiveTableStore_RELAY$p_9 = r("memoizeWithArgsByKey")(
              function (e) {
                return e.map(function (e) {
                  return n.__createRecord(e);
                });
              },
            )),
            (n.$AdsPEBaseLiveTableStore_RELAY$p_1 =
              r("immutable").OrderedSet()),
            (n.$AdsPEBaseLiveTableStore_RELAY$p_2 = new Map()),
            (n.$AdsPEBaseLiveTableStore_RELAY$p_3 = new Map()),
            n
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.get = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.get.id",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "get",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$AdsPEBaseLiveTableStore_RELAY$p_5(t),
                "AdsPEBaseLiveTableStore_RELAY.get.return",
              )
            );
          }),
          (a.getWithID = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getWithID.id",
              ),
              t.type !== this.$AdsPEBaseLiveTableStore_RELAY$p_6()
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
                      this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                    ),
                    "AdsPEBaseLiveTableStore_RELAY.getWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                    "getWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsPEBaseLiveTableStore_RELAY$p_5(t.fbid),
                    "AdsPEBaseLiveTableStore_RELAY.getWithID.return",
                  ))
            );
          }),
          (a.$AdsPEBaseLiveTableStore_RELAY$p_5 = function (n) {
            r("observeRuntimeType")(n, "AdsPEBaseLiveTableStore_RELAY.#get.id");
            var e = c[this.getLevel()];
            if (
              e != null &&
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                n,
                e,
                this.constructor.name,
              )
            )
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "ID level mismatch: %s is not %s in %s",
                    n,
                    e,
                    this.constructor.name,
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsPEBaseLiveTableStore_RELAY.#get.return",
              );
            if (!r("isValidID")(n)) {
              var a = this.getLevel();
              if (
                (r("FBLogger")("ads")
                  .blameToPreviousFrame()
                  .warn(
                    "AdsPEBaseLiveTableStore get called with invalid id: %s and level: %s from: %s",
                    n,
                    a,
                    this.__moduleID,
                  ),
                a === "campaignGroup" || a === "campaign" || a === "adgroup")
              )
                return r("observeRuntimeType")(
                  r("LoadObject").withError(
                    r("err")(
                      "Invalid id: %s on level: %s from %s",
                      n,
                      a,
                      this.__moduleID,
                    ),
                    { creatorModuleID: i.id },
                  ),
                  "AdsPEBaseLiveTableStore_RELAY.#get.return",
                );
            }
            var l = t.prototype.get.call(this, n);
            if (u && l.hasError()) {
              var s;
              r("FBLogger")("ads").warn(
                "AdsPEBaseLiveTableStore get returns error %s for id %s, level %s",
                (s = l.getError()) == null ? void 0 : s.message,
                n,
                this.getLevel(),
              );
            }
            return r("observeRuntimeType")(
              l,
              "AdsPEBaseLiveTableStore_RELAY.#get.return",
            );
          }),
          (a.getAll = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getAll.ids",
              ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.getAll.prev",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getAll",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.$AdsPEBaseLiveTableStore_RELAY$p_7(t, n),
                "AdsPEBaseLiveTableStore_RELAY.getAll.return",
              )
            );
          }),
          (a.getAllWithIDs = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsPEBaseLiveTableStore_RELAY.getAllWithIDs.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.getAllWithIDs.prev",
              ));
            var e = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
              ),
              a = e.fbids,
              i = e.rejected;
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getAllWithIDs",
                "strong",
                a,
              ),
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  this.$AdsPEBaseLiveTableStore_RELAY$p_7(a, n),
                  i,
                  this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
                  this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                ),
                "AdsPEBaseLiveTableStore_RELAY.getAllWithIDs.return",
              )
            );
          }),
          (a.$AdsPEBaseLiveTableStore_RELAY$p_7 = function (n, o) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.#getAll.ids",
              ),
              r("observeRuntimeType")(
                o,
                "AdsPEBaseLiveTableStore_RELAY.#getAll.prev",
              ),
              this.$AdsPEBaseLiveTableStore_RELAY$p_8(n),
              r("observeRuntimeType")(
                t.prototype.getAll.call(this, n, o),
                "AdsPEBaseLiveTableStore_RELAY.#getAll.return",
              )
            );
          }),
          (a.getAllCached = function (n, a) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.getAllCached.ids",
              ),
              r("observeRuntimeType")(
                a,
                "AdsPEBaseLiveTableStore_RELAY.getAllCached.prev",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getAllCached",
                "weak",
                n,
              ),
              r("observeRuntimeType")(
                t.prototype.getAllCached.call(this, n, a),
                "AdsPEBaseLiveTableStore_RELAY.getAllCached.return",
              )
            );
          }),
          (a.getAllCachedWithIDs = function (n, a) {
            (r("observeRuntimeType")(
              n,
              "AdsPEBaseLiveTableStore_RELAY.getAllCachedWithIDs.ids",
            ),
              r("observeRuntimeType")(
                a,
                "AdsPEBaseLiveTableStore_RELAY.getAllCachedWithIDs.prev",
              ));
            var e = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                n,
                this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
              ),
              i = e.fbids,
              l = e.rejected;
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getAllCachedWithIDs",
                "strong",
                i,
              ),
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  t.prototype.getAllCached.call(this, i, a),
                  l,
                  this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
                  this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                ),
                "AdsPEBaseLiveTableStore_RELAY.getAllCachedWithIDs.return",
              )
            );
          }),
          (a.$AdsPEBaseLiveTableStore_RELAY$p_8 = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsPEBaseLiveTableStore_RELAY.#logInvalidIDs.ids",
            );
            var e,
              n = !1;
            for (var o of t)
              if (!r("isValidID")(o)) {
                ((n = !0), (e = o));
                break;
              }
            n &&
              r("FBLogger")("ads")
                .blameToPreviousFrame()
                .warn(
                  "AdsPEBaseLiveTableStore getAll called with invalid id: %s",
                  e,
                );
          }),
          (a.getRecord = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getRecord.id",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getRecord",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$AdsPEBaseLiveTableStore_RELAY$p_9(
                  t,
                  this.$AdsPEBaseLiveTableStore_RELAY$p_5(t),
                ),
                "AdsPEBaseLiveTableStore_RELAY.getRecord.return",
              )
            );
          }),
          (a.getRecordWithID = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getRecordWithID.id",
              ),
              t.type !== this.$AdsPEBaseLiveTableStore_RELAY$p_6()
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
                      this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                    ),
                    "AdsPEBaseLiveTableStore_RELAY.getRecordWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                    "getRecordWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsPEBaseLiveTableStore_RELAY$p_9(
                      t.fbid,
                      this.$AdsPEBaseLiveTableStore_RELAY$p_5(t.fbid),
                    ),
                    "AdsPEBaseLiveTableStore_RELAY.getRecordWithID.return",
                  ))
            );
          }),
          (a.getAllRecords = function (t, n) {
            var e = this;
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getAllRecords.ids",
              ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.getAllRecords.prev",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getAllRecords",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.__getAllInternal(
                  t,
                  n,
                  function (t) {
                    return e.$AdsPEBaseLiveTableStore_RELAY$p_9(
                      t,
                      e.__getCachedInternal(t),
                    );
                  },
                  "getAllRecords",
                ),
                "AdsPEBaseLiveTableStore_RELAY.getAllRecords.return",
              )
            );
          }),
          (a.getAllRecordsWithIDs = function (t, n) {
            var e = this;
            (r("observeRuntimeType")(
              t,
              "AdsPEBaseLiveTableStore_RELAY.getAllRecordsWithIDs.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.getAllRecordsWithIDs.prev",
              ));
            var a = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
              ),
              i = a.fbids,
              l = a.rejected;
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getAllRecordsWithIDs",
                "strong",
                i,
              ),
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  this.__getAllInternal(
                    i,
                    n,
                    function (t) {
                      return e.$AdsPEBaseLiveTableStore_RELAY$p_9(
                        t,
                        e.__getCachedInternal(t),
                      );
                    },
                    "getAllRecords",
                  ),
                  l,
                  this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
                  this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                ),
                "AdsPEBaseLiveTableStore_RELAY.getAllRecordsWithIDs.return",
              )
            );
          }),
          (a.getCachedRecord = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getCachedRecord.id",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getCachedRecord",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$AdsPEBaseLiveTableStore_RELAY$p_9(
                  t,
                  this.__getCachedInternal(t),
                ),
                "AdsPEBaseLiveTableStore_RELAY.getCachedRecord.return",
              )
            );
          }),
          (a.getCachedRecordWithID = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getCachedRecordWithID.id",
              ),
              t.type !== this.$AdsPEBaseLiveTableStore_RELAY$p_6()
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
                      this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                    ),
                    "AdsPEBaseLiveTableStore_RELAY.getCachedRecordWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                    "getCachedRecordWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsPEBaseLiveTableStore_RELAY$p_9(
                      t.fbid,
                      this.__getCachedInternal(t.fbid),
                    ),
                    "AdsPEBaseLiveTableStore_RELAY.getCachedRecordWithID.return",
                  ))
            );
          }),
          (a.getAllCachedRecords = function (t, n) {
            var e = this;
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getAllCachedRecords.ids",
              ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.getAllCachedRecords.prev",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getAllCachedRecords",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.__getAllCachedInternal(
                  t,
                  n,
                  function (t) {
                    return e.$AdsPEBaseLiveTableStore_RELAY$p_9(
                      t,
                      e.__getCachedInternal(t),
                    );
                  },
                  "getAllRecords",
                ),
                "AdsPEBaseLiveTableStore_RELAY.getAllCachedRecords.return",
              )
            );
          }),
          (a.getAllCachedRecordsWithIDs = function (t, n) {
            var e = this;
            (r("observeRuntimeType")(
              t,
              "AdsPEBaseLiveTableStore_RELAY.getAllCachedRecordsWithIDs.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.getAllCachedRecordsWithIDs.prev",
              ));
            var a = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
              ),
              i = a.fbids,
              l = a.rejected;
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getAllCachedRecordsWithIDs",
                "strong",
                i,
              ),
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  this.__getAllCachedInternal(
                    i,
                    n,
                    function (t) {
                      return e.$AdsPEBaseLiveTableStore_RELAY$p_9(
                        t,
                        e.__getCachedInternal(t),
                      );
                    },
                    "getAllRecords",
                  ),
                  l,
                  this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
                  this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                ),
                "AdsPEBaseLiveTableStore_RELAY.getAllCachedRecordsWithIDs.return",
              )
            );
          }),
          (a.getByFields = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getByFields.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.getByFields.fieldsMap",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getByFields",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$AdsPEBaseLiveTableStore_RELAY$p_10(t, n),
                "AdsPEBaseLiveTableStore_RELAY.getByFields.return",
              )
            );
          }),
          (a.getByFieldsWithID = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getByFieldsWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.getByFieldsWithID.fieldsMap",
              ),
              t.type !== this.$AdsPEBaseLiveTableStore_RELAY$p_6()
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
                      this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                    ),
                    "AdsPEBaseLiveTableStore_RELAY.getByFieldsWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                    "getByFieldsWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsPEBaseLiveTableStore_RELAY$p_10(t.fbid, n),
                    "AdsPEBaseLiveTableStore_RELAY.getByFieldsWithID.return",
                  ))
            );
          }),
          (a.$AdsPEBaseLiveTableStore_RELAY$p_10 = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.#getByFields.id",
              ),
              r("observeRuntimeType")(
                this.$AdsPEBaseLiveTableStore_RELAY$p_5(t),
                "AdsPEBaseLiveTableStore_RELAY.#getByFields.return",
              )
            );
          }),
          (a.getAllByFields = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getAllByFields.ids",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getAllByFields",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.$AdsPEBaseLiveTableStore_RELAY$p_7(t),
                "AdsPEBaseLiveTableStore_RELAY.getAllByFields.return",
              )
            );
          }),
          (a.getAllByFieldsWithIDs = function (t, n) {
            r("observeRuntimeType")(
              t,
              "AdsPEBaseLiveTableStore_RELAY.getAllByFieldsWithIDs.ids",
            );
            var e = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
              ),
              a = e.fbids,
              i = e.rejected;
            return (
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getAllByFieldsWithIDs",
                "strong",
                a,
              ),
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  this.$AdsPEBaseLiveTableStore_RELAY$p_7(a),
                  i,
                  this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
                  this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                ),
                "AdsPEBaseLiveTableStore_RELAY.getAllByFieldsWithIDs.return",
              )
            );
          }),
          (a.getCachedByFields = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getCachedByFields.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.getCachedByFields.fieldsMap",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getCachedByFields",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$AdsPEBaseLiveTableStore_RELAY$p_11(t, n),
                "AdsPEBaseLiveTableStore_RELAY.getCachedByFields.return",
              )
            );
          }),
          (a.getCachedByFieldsWithID = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getCachedByFieldsWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.getCachedByFieldsWithID.fieldsMap",
              ),
              t.type !== this.$AdsPEBaseLiveTableStore_RELAY$p_6()
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
                      this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                    ),
                    "AdsPEBaseLiveTableStore_RELAY.getCachedByFieldsWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                    "getCachedByFieldsWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsPEBaseLiveTableStore_RELAY$p_11(t.fbid, n),
                    "AdsPEBaseLiveTableStore_RELAY.getCachedByFieldsWithID.return",
                  ))
            );
          }),
          (a.$AdsPEBaseLiveTableStore_RELAY$p_11 = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.#getCachedByFields.id",
              ),
              r("observeRuntimeType")(
                this.__getCachedInternal(t),
                "AdsPEBaseLiveTableStore_RELAY.#getCachedByFields.return",
              )
            );
          }),
          (a.$AdsPEBaseLiveTableStore_RELAY$p_6 = function () {
            return r("observeRuntimeType")(
              c[this.getLevel()],
              "AdsPEBaseLiveTableStore_RELAY.#expectedStrongType.return",
            );
          }),
          (a.$AdsPEBaseLiveTableStore_RELAY$p_4 = function () {
            var e;
            return r("observeRuntimeType")(
              (e = this.__moduleID) != null
                ? e
                : "AdsPEBaseLiveTableStore_RELAY",
              "AdsPEBaseLiveTableStore_RELAY.#getStoreName.return",
            );
          }),
          (a.getCached = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getCached.id",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                "getCached",
                "weak",
              ),
              r("observeRuntimeType")(
                this.__getCachedInternal(t),
                "AdsPEBaseLiveTableStore_RELAY.getCached.return",
              )
            );
          }),
          (a.getCachedWithID = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseLiveTableStore_RELAY.getCachedWithID.id",
              ),
              t.type !== this.$AdsPEBaseLiveTableStore_RELAY$p_6()
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      this.$AdsPEBaseLiveTableStore_RELAY$p_6(),
                      this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                    ),
                    "AdsPEBaseLiveTableStore_RELAY.getCachedWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    this.$AdsPEBaseLiveTableStore_RELAY$p_4(),
                    "getCachedWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.__getCachedInternal(t.fbid),
                    "AdsPEBaseLiveTableStore_RELAY.getCachedWithID.return",
                  ))
            );
          }),
          (a.__getCachedInternal = function (n) {
            r("observeRuntimeType")(
              n,
              "AdsPEBaseLiveTableStore_RELAY.__getCachedInternal.id",
            );
            var e = c[this.getLevel()];
            if (
              e != null &&
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                n,
                e,
                "AdsPEBaseLiveTableStore_RELAY",
              )
            )
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "ID level mismatch: %s is not %s in %s",
                    n,
                    e,
                    "AdsPEBaseLiveTableStore_RELAY",
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsPEBaseLiveTableStore_RELAY.__getCachedInternal.return",
              );
            var a = this.__getData_FOR_TEST_ONLY().get(n);
            if (a != null)
              return r("observeRuntimeType")(
                a,
                "AdsPEBaseLiveTableStore_RELAY.__getCachedInternal.return",
              );
            var l = this.__getDraftsMap().get(n);
            return l != null
              ? r("observeRuntimeType")(
                  l,
                  "AdsPEBaseLiveTableStore_RELAY.__getCachedInternal.return",
                )
              : r("observeRuntimeType")(
                  t.prototype.getCached.call(this, n),
                  "AdsPEBaseLiveTableStore_RELAY.__getCachedInternal.return",
                );
          }),
          (a.reduce = function (n, a) {
            var t = this;
            (r("observeRuntimeType")(
              n,
              "AdsPEBaseLiveTableStore_RELAY.reduce.state",
            ),
              r("observeRuntimeType")(
                a,
                "AdsPEBaseLiveTableStore_RELAY.reduce.payload",
              ));
            var l = a.action;
            e: {
              var u = l;
              if (
                ((typeof u == "object" && u !== null) ||
                  typeof u == "function") &&
                "type" in u &&
                u.type ===
                  o("AdsDraftDraftPublishCompletedDataActionFlux").actionType
              ) {
                var d = u;
                (s || (s = r("AdsDataAtom"))).waitFor(
                  (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
                    r("adsCampaignGroupBudgetBatchMutationSelector"),
                  ]),
                );
                var m = r("adsCampaignGroupBudgetBatchMutationSelector")(),
                  p = m.campaignIDsByCampaignGroupID,
                  _ =
                    this.getLevel() === "adgroup"
                      ? r("adsDraftGetIDsToInvalidateAfterPublish")({
                          response: d.response,
                          ancestorIDs: d.ancestorIDs,
                        })
                      : r("adsDraftGetIDsToInvalidateAfterPublish")(
                          { response: d.response, ancestorIDs: d.ancestorIDs },
                          p,
                        ),
                  f = this.$AdsPEBaseLiveTableStore_RELAY$p_12(_, d.response),
                  g = c[this.getLevel()],
                  h = f.filter(function (e) {
                    return !o(
                      "AdsObjectIDLevelRegistry",
                    ).shouldBlockOnIDMismatch(e, g, t.constructor.name);
                  });
                return (
                  this.__refetch(h),
                  h.forEach(function (e) {
                    (t.$AdsPEBaseLiveTableStore_RELAY$p_2.delete(e),
                      t.__deleteError(e),
                      t.markAsDirty(e));
                  }),
                  r("observeRuntimeType")(
                    {},
                    "AdsPEBaseLiveTableStore_RELAY.reduce.return",
                  )
                );
                break e;
              }
              if (
                ((typeof u == "object" && u !== null) ||
                  typeof u == "function") &&
                "type" in u &&
                u.type === o("AdsPERefreshTableViewActionFlux").actionType
              ) {
                var y = u;
                return y.allLevels === !0 || y.adLevel === this.getLevel()
                  ? (this.__refetchAll(),
                    this.$AdsPEBaseLiveTableStore_RELAY$p_2.clear(),
                    this.__clearErrors(),
                    r("observeRuntimeType")(
                      {},
                      "AdsPEBaseLiveTableStore_RELAY.reduce.return",
                    ))
                  : r("observeRuntimeType")(
                      n,
                      "AdsPEBaseLiveTableStore_RELAY.reduce.return",
                    );
              }
              if (
                ((typeof u == "object" && u !== null) ||
                  typeof u == "function") &&
                "type" in u &&
                u.type ===
                  r("AdsMgmtTableObjectFOR_TEST_ONLY_ActionFlux").actionType
              ) {
                var C = u,
                  b = C.data,
                  v = C.level;
                return v === this.getLevel() && b != null
                  ? (r("forEachObject")(b, function (e, n) {
                      t.$AdsPEBaseLiveTableStore_RELAY$p_3.set(
                        n,
                        r("LoadObject").withValue(e, { creatorModuleID: i.id }),
                      );
                    }),
                    r("observeRuntimeType")(
                      {},
                      "AdsPEBaseLiveTableStore_RELAY.reduce.return",
                    ))
                  : r("observeRuntimeType")(
                      n,
                      "AdsPEBaseLiveTableStore_RELAY.reduce.return",
                    );
              }
              return r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.reduce.return",
              );
            }
          }),
          (a.__getDraftsMap = function () {
            return r("observeRuntimeType")(
              this.$AdsPEBaseLiveTableStore_RELAY$p_2,
              "AdsPEBaseLiveTableStore_RELAY.__getDraftsMap.return",
            );
          }),
          (a.__getData_FOR_TEST_ONLY = function () {
            return r("observeRuntimeType")(
              this.$AdsPEBaseLiveTableStore_RELAY$p_3,
              "AdsPEBaseLiveTableStore_RELAY.__getData_FOR_TEST_ONLY.return",
            );
          }),
          (a.__queueLoadAll = function (n) {
            if (
              (r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.__queueLoadAll.keys",
              ),
              this.__eagerLoadAll())
            ) {
              var e = [];
              for (var o of n)
                this.$AdsPEBaseLiveTableStore_RELAY$p_1.has(o) || e.push(o);
              e.length > 0 &&
                ((this.$AdsPEBaseLiveTableStore_RELAY$p_1 =
                  this.$AdsPEBaseLiveTableStore_RELAY$p_1.union(e)),
                t.prototype.__queueLoadAll.call(this, e));
            } else t.prototype.__queueLoadAll.call(this, n);
          }),
          (a.__getChunkSize = function () {
            return 20;
          }),
          (a.__eagerLoadAll = function () {
            return !0;
          }),
          (a.__lazyRefetch = function () {
            return !1;
          }),
          (a.__startLoading = function (t) {
            (r("observeRuntimeType")(
              t,
              "AdsPEBaseLiveTableStore_RELAY.__startLoading.keys",
            ),
              this.__lazyRefetch() &&
                (this.$AdsPEBaseLiveTableStore_RELAY$p_1 =
                  this.$AdsPEBaseLiveTableStore_RELAY$p_1.subtract(t)));
          }),
          (a.getLoadedIDsCount = function () {
            return r("observeRuntimeType")(
              this.__getLoadedKeys().length,
              "AdsPEBaseLiveTableStore_RELAY.getLoadedIDsCount.return",
            );
          }),
          (a.$AdsPEBaseLiveTableStore_RELAY$p_12 = function (t, n) {
            var e,
              o = this;
            (r("observeRuntimeType")(
              t,
              "AdsPEBaseLiveTableStore_RELAY.#filterWrongTypeIds.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseLiveTableStore_RELAY.#filterWrongTypeIds.actionResponse",
              ));
            var a = {
                campaignGroup: "campaign",
                campaign: "ad_set",
                adgroup: "ad",
              },
              i =
                (e = n.fragment_statuses) == null ||
                (e = e.data) == null ||
                (e = e.filter(function (e) {
                  return e.ad_object_type !== a[o.getLevel()];
                })) == null
                  ? void 0
                  : e.map(function (e) {
                      return e.ad_object_id;
                    }),
              l = t.filter(function (e) {
                return !(i != null && i.includes(e));
              });
            return r("observeRuntimeType")(
              l,
              "AdsPEBaseLiveTableStore_RELAY.#filterWrongTypeIds.return",
            );
          }),
          n
        );
      })(r("FluxLoadObjectStore_RELAY"));
    ((d.__moduleID = i.id), (l.default = d));
  },
  98,
);
