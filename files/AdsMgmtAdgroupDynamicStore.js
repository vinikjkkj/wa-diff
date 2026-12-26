__d(
  "AdsMgmtAdgroupDynamicStore",
  [
    "AdsDraftDraftPublishCompletedDataActionFlux",
    "AdsMgmtAdgroupDynamicStoreSource",
    "AdsObjectIDLevelRegistry",
    "AdsObjectTypes",
    "AdsPERefreshAdgroupRowActionFlux",
    "AdsPERefreshTableViewActionFlux",
    "AdsStoreReadIDLogger",
    "AdsStoreStrongIDUtils",
    "FBLogger",
    "LoadObject",
    "Random",
    "ReverseInteropLoadObjectUtils",
    "ReverseInteropStoreBase",
    "adsCreateStoreThunkSelector",
    "adsDraftGetIDsToInvalidateAfterPublish",
    "err",
    "first",
    "gkx",
    "immutable",
    "memoize",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("Random").coinflip(10),
      s = "AdsMgmtAdgroupDynamicStore.DATA_UPDATED",
      u = (function (t) {
        function n() {
          var e,
            n = new (r("AdsMgmtAdgroupDynamicStoreSource"))();
          return (
            (e =
              t.call(this, n, s, {
                nameDataUpdatedDispatch: function (t) {
                  return function (n, r) {
                    t(n, r);
                  };
                },
                batchSize: 10,
              }) || this),
            (e.$AdsMgmtAdgroupDynamicStore$p_1 = new Map()),
            (e.toFluxSelector = r("memoize")(function () {
              return r("adsCreateStoreThunkSelector")(c, function () {
                return c;
              });
            })),
            e
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.reduce = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStore.reduce.state",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.reduce.payload",
              ));
            var e = n.action;
            e: {
              var a = e;
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type === r("AdsPERefreshAdgroupRowActionFlux").actionType &&
                "adgroupIds" in a
              ) {
                var i = a.adgroupIds;
                return (
                  this.$AdsMgmtAdgroupDynamicStore$p_2(i),
                  r("observeRuntimeType")(
                    {},
                    "AdsMgmtAdgroupDynamicStore.reduce.return",
                  )
                );
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsDraftDraftPublishCompletedDataActionFlux").actionType &&
                "response" in a &&
                "ancestorIDs" in a
              ) {
                var l = a.response,
                  s = a.ancestorIDs,
                  u = r("adsDraftGetIDsToInvalidateAfterPublish")({
                    response: l,
                    ancestorIDs: s,
                  }),
                  c = o("ReverseInteropLoadObjectUtils").filterWrongTypeIds(
                    u,
                    l,
                    "ad",
                  );
                return (
                  this.$AdsMgmtAdgroupDynamicStore$p_2(c),
                  r("observeRuntimeType")(
                    {},
                    "AdsMgmtAdgroupDynamicStore.reduce.return",
                  )
                );
                break e;
              }
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type === o("AdsPERefreshTableViewActionFlux").actionType &&
                "allLevels" in a &&
                "adLevel" in a
              ) {
                var d = a.allLevels,
                  m = a.adLevel;
                return d === !0 || m === "adgroup"
                  ? (this.$AdsMgmtAdgroupDynamicStore$p_3(),
                    r("observeRuntimeType")(
                      {},
                      "AdsMgmtAdgroupDynamicStore.reduce.return",
                    ))
                  : r("observeRuntimeType")(
                      t,
                      "AdsMgmtAdgroupDynamicStore.reduce.return",
                    );
              }
              return r("observeRuntimeType")(
                t,
                "AdsMgmtAdgroupDynamicStore.reduce.return",
              );
            }
          }),
          (a.getFields = function (t, n, a) {
            var e;
            return (
              (e = r("observeRuntimeType"))(
                t,
                "AdsMgmtAdgroupDynamicStore.getFields.id",
              ),
              e(n, "AdsMgmtAdgroupDynamicStore.getFields.fieldsMap"),
              e(a, "AdsMgmtAdgroupDynamicStore.getFields.extraParams"),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getFields",
                "weak",
              ),
              e(
                this.$AdsMgmtAdgroupDynamicStore$p_4(t, n, a),
                "AdsMgmtAdgroupDynamicStore.getFields.return",
              )
            );
          }),
          (a.getFieldsWithID = function (t, n, a) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtAdgroupDynamicStore.getFieldsWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.getFieldsWithID.fieldsMap",
              ),
              r("observeRuntimeType")(
                a,
                "AdsMgmtAdgroupDynamicStore.getFieldsWithID.extraParams",
              ),
              t.type !== r("AdsObjectTypes").ADGROUP
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").ADGROUP,
                      i.id,
                    ),
                    "AdsMgmtAdgroupDynamicStore.getFieldsWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getFieldsWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsMgmtAdgroupDynamicStore$p_4(t.fbid, n, a),
                    "AdsMgmtAdgroupDynamicStore.getFieldsWithID.return",
                  ))
            );
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_4 = function (t, n, a) {
            var e;
            if (
              (r("observeRuntimeType")(
                t,
                "AdsMgmtAdgroupDynamicStore.#getFields.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.#getFields.fieldsMap",
              ),
              r("observeRuntimeType")(
                a,
                "AdsMgmtAdgroupDynamicStore.#getFields.extraParams",
              ),
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                t,
                r("AdsObjectTypes").ADGROUP,
                "AdsMgmtAdgroupDynamicStore",
              ))
            )
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "ID level mismatch: %s is not ADGROUP in AdsMgmtAdgroupDynamicStore",
                    t,
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsMgmtAdgroupDynamicStore.#getFields.return",
              );
            if (!this.isValidKey(t, this.__moduleID))
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "Invalid id: %s on level: Adgroup from %s",
                    t,
                    this.__moduleID,
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsMgmtAdgroupDynamicStore.#getFields.return",
              );
            var l = this.GetIdsWithFieldsMemoized(Array.from([t]), n, a),
              s = (e = r("first")(l)) == null ? void 0 : e.value;
            return s == null
              ? r("observeRuntimeType")(
                  r("LoadObject").empty({ creatorModuleID: i.id }),
                  "AdsMgmtAdgroupDynamicStore.#getFields.return",
                )
              : (this.$AdsMgmtAdgroupDynamicStore$p_5(t, s),
                r("observeRuntimeType")(
                  s,
                  "AdsMgmtAdgroupDynamicStore.#getFields.return",
                ));
          }),
          (a.getSingleField = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtAdgroupDynamicStore.getSingleField.key",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.getSingleField.field",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getSingleField",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$AdsMgmtAdgroupDynamicStore$p_6(t, n),
                "AdsMgmtAdgroupDynamicStore.getSingleField.return",
              )
            );
          }),
          (a.getSingleFieldWithID = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtAdgroupDynamicStore.getSingleFieldWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.getSingleFieldWithID.field",
              ),
              t.type !== r("AdsObjectTypes").ADGROUP
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").ADGROUP,
                      i.id,
                    ),
                    "AdsMgmtAdgroupDynamicStore.getSingleFieldWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getSingleFieldWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsMgmtAdgroupDynamicStore$p_6(t.fbid, n),
                    "AdsMgmtAdgroupDynamicStore.getSingleFieldWithID.return",
                  ))
            );
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_6 = function (n, a) {
            if (
              (r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.#getSingleField.key",
              ),
              r("observeRuntimeType")(
                a,
                "AdsMgmtAdgroupDynamicStore.#getSingleField.field",
              ),
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                n,
                r("AdsObjectTypes").ADGROUP,
                "AdsMgmtAdgroupDynamicStore",
              ))
            )
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "ID level mismatch: %s is not ADGROUP in AdsMgmtAdgroupDynamicStore",
                    n,
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsMgmtAdgroupDynamicStore.#getSingleField.return",
              );
            if (!this.isValidKey(n, this.__moduleID))
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "Invalid id: %s on level: Adgroup from %s",
                    n,
                    this.__moduleID,
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsMgmtAdgroupDynamicStore.#getSingleField.return",
              );
            var e = t.prototype.getSingleField.call(this, n, a);
            return (
              this.$AdsMgmtAdgroupDynamicStore$p_5(n, e),
              r("observeRuntimeType")(
                e,
                "AdsMgmtAdgroupDynamicStore.#getSingleField.return",
              )
            );
          }),
          (a.getCachedSingleField = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtAdgroupDynamicStore.getCachedSingleField.key",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.getCachedSingleField.field",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getCachedSingleField",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$AdsMgmtAdgroupDynamicStore$p_7(t, n),
                "AdsMgmtAdgroupDynamicStore.getCachedSingleField.return",
              )
            );
          }),
          (a.getCachedSingleFieldWithID = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtAdgroupDynamicStore.getCachedSingleFieldWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.getCachedSingleFieldWithID.field",
              ),
              t.type !== r("AdsObjectTypes").ADGROUP
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").ADGROUP,
                      i.id,
                    ),
                    "AdsMgmtAdgroupDynamicStore.getCachedSingleFieldWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getCachedSingleFieldWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsMgmtAdgroupDynamicStore$p_7(t.fbid, n),
                    "AdsMgmtAdgroupDynamicStore.getCachedSingleFieldWithID.return",
                  ))
            );
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_7 = function (n, a) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.#getCachedSingleField.key",
              ),
              r("observeRuntimeType")(
                a,
                "AdsMgmtAdgroupDynamicStore.#getCachedSingleField.field",
              ),
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                n,
                r("AdsObjectTypes").ADGROUP,
                "AdsMgmtAdgroupDynamicStore",
              )
                ? r("observeRuntimeType")(
                    r("LoadObject").withError(
                      r("err")(
                        "ID level mismatch: %s is not ADGROUP in AdsMgmtAdgroupDynamicStore",
                        n,
                      ),
                      { creatorModuleID: i.id },
                    ),
                    "AdsMgmtAdgroupDynamicStore.#getCachedSingleField.return",
                  )
                : this.isValidKey(n, this.__moduleID)
                  ? r("observeRuntimeType")(
                      t.prototype.getCachedSingleField.call(this, n, a),
                      "AdsMgmtAdgroupDynamicStore.#getCachedSingleField.return",
                    )
                  : r("observeRuntimeType")(
                      r("LoadObject").withError(
                        r("err")(
                          "Invalid id: %s on level: Adgroup from %s",
                          n,
                          this.__moduleID,
                        ),
                        { creatorModuleID: i.id },
                      ),
                      "AdsMgmtAdgroupDynamicStore.#getCachedSingleField.return",
                    )
            );
          }),
          (a.getAllCached = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtAdgroupDynamicStore.getAllCached.ids",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.getAllCached.fieldsMap",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllCached",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.$AdsMgmtAdgroupDynamicStore$p_8(t, n),
                "AdsMgmtAdgroupDynamicStore.getAllCached.return",
              )
            );
          }),
          (a.getAllCachedWithIDs = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStore.getAllCachedWithIDs.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.getAllCachedWithIDs.fieldsMap",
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
                "getAllCachedWithIDs",
                "strong",
                a,
              ),
              r("observeRuntimeType")(
                o("AdsStoreStrongIDUtils").withWrongLevelStrongIDErrors(
                  this.$AdsMgmtAdgroupDynamicStore$p_8(a, n),
                  l,
                  r("AdsObjectTypes").ADGROUP,
                  i.id,
                ),
                "AdsMgmtAdgroupDynamicStore.getAllCachedWithIDs.return",
              )
            );
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_8 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStore.#getAllCached.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.#getAllCached.fieldsMap",
              ));
            var e = [],
              a = [];
            for (var l of t)
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                l,
                r("AdsObjectTypes").ADGROUP,
                "AdsMgmtAdgroupDynamicStore",
              )
                ? a.push([
                    l,
                    r("LoadObject").withError(
                      r("err")(
                        "ID level mismatch: %s is not ADGROUP in AdsMgmtAdgroupDynamicStore",
                        l,
                      ),
                      { creatorModuleID: i.id },
                    ),
                  ])
                : e.push(l);
            if (a.length > 0) {
              var s = this.$AdsMgmtAdgroupDynamicStore$p_9(e, n);
              return (
                this.$AdsMgmtAdgroupDynamicStore$p_10(e, s),
                r("observeRuntimeType")(
                  s.merge(r("immutable").Map(a)),
                  "AdsMgmtAdgroupDynamicStore.#getAllCached.return",
                )
              );
            }
            var u = this.$AdsMgmtAdgroupDynamicStore$p_9(t, n);
            return (
              this.$AdsMgmtAdgroupDynamicStore$p_10(t, u),
              r("observeRuntimeType")(
                u,
                "AdsMgmtAdgroupDynamicStore.#getAllCached.return",
              )
            );
          }),
          (a.getState = function () {
            return r("observeRuntimeType")(
              c,
              "AdsMgmtAdgroupDynamicStore.getState.return",
            );
          }),
          (a.toFluxStore = function () {
            return r("observeRuntimeType")(
              c,
              "AdsMgmtAdgroupDynamicStore.toFluxStore.return",
            );
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_9 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStore.#getAllCachedByFields.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.#getAllCachedByFields.fieldsMap",
              ));
            var e = this.$AdsMgmtAdgroupDynamicStore$p_11(
                "getAllCachedByFields",
                t,
                n,
              ),
              o = this.$AdsMgmtAdgroupDynamicStore$p_12(e);
            if (o != null)
              return r("observeRuntimeType")(
                o,
                "AdsMgmtAdgroupDynamicStore.#getAllCachedByFields.return",
              );
            var a = this.$AdsMgmtAdgroupDynamicStore$p_13(t, n);
            return (
              this.$AdsMgmtAdgroupDynamicStore$p_14(e, a),
              r("observeRuntimeType")(
                a,
                "AdsMgmtAdgroupDynamicStore.#getAllCachedByFields.return",
              )
            );
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_13 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStore.#getAllCachedByFieldsInternal.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.#getAllCachedByFieldsInternal.fieldsMap",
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
              "AdsMgmtAdgroupDynamicStore.#getAllCachedByFieldsInternal.return",
            );
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_11 = function (t, n, o) {
            var e;
            return (
              (e = r("observeRuntimeType"))(
                t,
                "AdsMgmtAdgroupDynamicStore.#getKeyed.prefix",
              ),
              e(n, "AdsMgmtAdgroupDynamicStore.#getKeyed.keys"),
              e(o, "AdsMgmtAdgroupDynamicStore.#getKeyed.fields"),
              e(
                t +
                  ":" +
                  Array.from(n).join(",") +
                  ":" +
                  Object.keys(o).join(","),
                "AdsMgmtAdgroupDynamicStore.#getKeyed.return",
              )
            );
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_12 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtAdgroupDynamicStore.#getCachedValue.key",
              ),
              this.$AdsMgmtAdgroupDynamicStore$p_1.get(t)
            );
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_14 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStore.#setCachedValue.key",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.#setCachedValue.value",
              ),
              this.$AdsMgmtAdgroupDynamicStore$p_1.set(t, n));
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_2 = function (t) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStore.#refetchIds.ids",
            ),
              this.refetchKeys(t));
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_3 = function () {
            this.refetchAll();
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_10 = function (n, o) {
            if (
              (r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.#logErrors.ids",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtAdgroupDynamicStore.#logErrors.result",
              ),
              r("gkx")("8695"))
            ) {
              var t = o.some(function (e) {
                return e.hasError();
              });
              if (e && t) {
                var a = o
                    .filter(function (e) {
                      return e.hasError();
                    })
                    .map(function (e) {
                      return e.getError();
                    }),
                  i = a
                    .map(function (e) {
                      return e == null ? void 0 : e.message;
                    })
                    .join(",");
                this.$AdsMgmtAdgroupDynamicStore$p_15(Array.from(n), i);
              }
            }
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_5 = function (n, o) {
            if (
              (r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.#logSingleError.id",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtAdgroupDynamicStore.#logSingleError.result",
              ),
              r("gkx")("8695"))
            ) {
              var t = o.hasError();
              if (e && t) {
                var a;
                this.$AdsMgmtAdgroupDynamicStore$p_15(
                  [n],
                  (a = o.getError()) == null ? void 0 : a.message,
                );
              }
            }
          }),
          (a.$AdsMgmtAdgroupDynamicStore$p_15 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtAdgroupDynamicStore.#logError.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtAdgroupDynamicStore.#logError.errors",
              ),
              r("FBLogger")("ads").warn(
                "Live AdObject Store %s returns error %s for ids %s",
                i.id,
                n,
                t.join(","),
              ));
          }),
          n
        );
      })(r("ReverseInteropStoreBase"));
    u.__moduleID = i.id;
    var c = new u(),
      d = c;
    l.default = d;
  },
  98,
);
