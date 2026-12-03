__d(
  "AdsMgmtCampaignDynamicStore",
  [
    "AdsDraftDraftPublishCompletedDataActionFlux",
    "AdsMgmtCampaignDynamicStoreSource",
    "AdsObjectIDLevelRegistry",
    "AdsObjectTypes",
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
      s = "AdsMgmtCampaignDynamicStore.DATA_UPDATED",
      u = (function (t) {
        function n() {
          var e,
            n = new (r("AdsMgmtCampaignDynamicStoreSource"))();
          return (
            (e =
              t.call(this, n, s, {
                nameDataUpdatedDispatch: function (t) {
                  return function (n, r) {
                    t(n, r);
                  };
                },
                batchSize: 10,
                eagerLoad: !1,
              }) || this),
            (e.$AdsMgmtCampaignDynamicStore$p_1 = new Map()),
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
              "AdsMgmtCampaignDynamicStore.reduce.state",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.reduce.payload",
              ));
            var e = n.action;
            e: {
              var a = e;
              if (
                ((typeof a == "object" && a !== null) ||
                  typeof a == "function") &&
                "type" in a &&
                a.type ===
                  o("AdsDraftDraftPublishCompletedDataActionFlux").actionType &&
                "response" in a &&
                "ancestorIDs" in a
              ) {
                var i = a.response,
                  l = a.ancestorIDs,
                  s = r("adsDraftGetIDsToInvalidateAfterPublish")({
                    response: i,
                    ancestorIDs: l,
                  }),
                  u = o("ReverseInteropLoadObjectUtils").filterWrongTypeIds(
                    s,
                    i,
                    "ad_set",
                  );
                return (
                  this.$AdsMgmtCampaignDynamicStore$p_2(u),
                  r("observeRuntimeType")(
                    {},
                    "AdsMgmtCampaignDynamicStore.reduce.return",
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
                var c = a.allLevels,
                  d = a.adLevel;
                return c === !0 || d === "campaign"
                  ? (this.$AdsMgmtCampaignDynamicStore$p_3(),
                    r("observeRuntimeType")(
                      {},
                      "AdsMgmtCampaignDynamicStore.reduce.return",
                    ))
                  : r("observeRuntimeType")(
                      t,
                      "AdsMgmtCampaignDynamicStore.reduce.return",
                    );
              }
              return r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStore.reduce.return",
              );
            }
          }),
          (a.getFields = function (t, n, a) {
            var e;
            return (
              (e = r("observeRuntimeType"))(
                t,
                "AdsMgmtCampaignDynamicStore.getFields.id",
              ),
              e(n, "AdsMgmtCampaignDynamicStore.getFields.fieldsMap"),
              e(a, "AdsMgmtCampaignDynamicStore.getFields.extraParams"),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getFields",
                "weak",
              ),
              e(
                this.$AdsMgmtCampaignDynamicStore$p_4(t, n, a),
                "AdsMgmtCampaignDynamicStore.getFields.return",
              )
            );
          }),
          (a.getFieldsWithID = function (t, n, a) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStore.getFieldsWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.getFieldsWithID.fieldsMap",
              ),
              r("observeRuntimeType")(
                a,
                "AdsMgmtCampaignDynamicStore.getFieldsWithID.extraParams",
              ),
              t.type !== r("AdsObjectTypes").CAMPAIGN
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").CAMPAIGN,
                      i.id,
                    ),
                    "AdsMgmtCampaignDynamicStore.getFieldsWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getFieldsWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsMgmtCampaignDynamicStore$p_4(t.fbid, n, a),
                    "AdsMgmtCampaignDynamicStore.getFieldsWithID.return",
                  ))
            );
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_4 = function (t, n, a) {
            var e;
            if (
              (r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStore.#getFields.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.#getFields.fieldsMap",
              ),
              r("observeRuntimeType")(
                a,
                "AdsMgmtCampaignDynamicStore.#getFields.extraParams",
              ),
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                t,
                r("AdsObjectTypes").CAMPAIGN,
                "AdsMgmtCampaignDynamicStore",
              ))
            )
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "ID level mismatch: %s is not CAMPAIGN in AdsMgmtCampaignDynamicStore",
                    t,
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsMgmtCampaignDynamicStore.#getFields.return",
              );
            if (!this.isValidKey(t, this.__moduleID))
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "Invalid id: %s on level: Campaign from %s",
                    t,
                    this.__moduleID,
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsMgmtCampaignDynamicStore.#getFields.return",
              );
            var l = this.GetIdsWithFieldsMemoized(Array.from([t]), n, a),
              s = (e = r("first")(l)) == null ? void 0 : e.value;
            return s == null
              ? r("observeRuntimeType")(
                  r("LoadObject").empty({ creatorModuleID: i.id }),
                  "AdsMgmtCampaignDynamicStore.#getFields.return",
                )
              : (this.$AdsMgmtCampaignDynamicStore$p_5(t, s),
                r("observeRuntimeType")(
                  s,
                  "AdsMgmtCampaignDynamicStore.#getFields.return",
                ));
          }),
          (a.getSingleField = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStore.getSingleField.key",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.getSingleField.field",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getSingleField",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$AdsMgmtCampaignDynamicStore$p_6(t, n),
                "AdsMgmtCampaignDynamicStore.getSingleField.return",
              )
            );
          }),
          (a.getSingleFieldWithID = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStore.getSingleFieldWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.getSingleFieldWithID.field",
              ),
              t.type !== r("AdsObjectTypes").CAMPAIGN
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").CAMPAIGN,
                      i.id,
                    ),
                    "AdsMgmtCampaignDynamicStore.getSingleFieldWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getSingleFieldWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsMgmtCampaignDynamicStore$p_6(t.fbid, n),
                    "AdsMgmtCampaignDynamicStore.getSingleFieldWithID.return",
                  ))
            );
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_6 = function (n, a) {
            if (
              (r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.#getSingleField.key",
              ),
              r("observeRuntimeType")(
                a,
                "AdsMgmtCampaignDynamicStore.#getSingleField.field",
              ),
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                n,
                r("AdsObjectTypes").CAMPAIGN,
                "AdsMgmtCampaignDynamicStore",
              ))
            )
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "ID level mismatch: %s is not CAMPAIGN in AdsMgmtCampaignDynamicStore",
                    n,
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsMgmtCampaignDynamicStore.#getSingleField.return",
              );
            if (!this.isValidKey(n, this.__moduleID))
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "Invalid id: %s on level: Campaign from %s",
                    n,
                    this.__moduleID,
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsMgmtCampaignDynamicStore.#getSingleField.return",
              );
            var e = t.prototype.getSingleField.call(this, n, a);
            return (
              this.$AdsMgmtCampaignDynamicStore$p_5(n, e),
              r("observeRuntimeType")(
                e,
                "AdsMgmtCampaignDynamicStore.#getSingleField.return",
              )
            );
          }),
          (a.getCachedSingleField = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStore.getCachedSingleField.key",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.getCachedSingleField.field",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getCachedSingleField",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$AdsMgmtCampaignDynamicStore$p_7(t, n),
                "AdsMgmtCampaignDynamicStore.getCachedSingleField.return",
              )
            );
          }),
          (a.getCachedSingleFieldWithID = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStore.getCachedSingleFieldWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.getCachedSingleFieldWithID.field",
              ),
              t.type !== r("AdsObjectTypes").CAMPAIGN
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").CAMPAIGN,
                      i.id,
                    ),
                    "AdsMgmtCampaignDynamicStore.getCachedSingleFieldWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getCachedSingleFieldWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsMgmtCampaignDynamicStore$p_7(t.fbid, n),
                    "AdsMgmtCampaignDynamicStore.getCachedSingleFieldWithID.return",
                  ))
            );
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_7 = function (n, a) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.#getCachedSingleField.key",
              ),
              r("observeRuntimeType")(
                a,
                "AdsMgmtCampaignDynamicStore.#getCachedSingleField.field",
              ),
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                n,
                r("AdsObjectTypes").CAMPAIGN,
                "AdsMgmtCampaignDynamicStore",
              )
                ? r("observeRuntimeType")(
                    r("LoadObject").withError(
                      r("err")(
                        "ID level mismatch: %s is not CAMPAIGN in AdsMgmtCampaignDynamicStore",
                        n,
                      ),
                      { creatorModuleID: i.id },
                    ),
                    "AdsMgmtCampaignDynamicStore.#getCachedSingleField.return",
                  )
                : this.isValidKey(n, this.__moduleID)
                  ? r("observeRuntimeType")(
                      t.prototype.getCachedSingleField.call(this, n, a),
                      "AdsMgmtCampaignDynamicStore.#getCachedSingleField.return",
                    )
                  : r("observeRuntimeType")(
                      r("LoadObject").withError(
                        r("err")(
                          "Invalid id: %s on level: Campaign from %s",
                          n,
                          this.__moduleID,
                        ),
                        { creatorModuleID: i.id },
                      ),
                      "AdsMgmtCampaignDynamicStore.#getCachedSingleField.return",
                    )
            );
          }),
          (a.getAllCached = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStore.getAllCached.ids",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.getAllCached.fieldsMap",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllCached",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.$AdsMgmtCampaignDynamicStore$p_8(t, n),
                "AdsMgmtCampaignDynamicStore.getAllCached.return",
              )
            );
          }),
          (a.getAllCachedWithIDs = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStore.getAllCachedWithIDs.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.getAllCachedWithIDs.fieldsMap",
              ));
            var e = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                r("AdsObjectTypes").CAMPAIGN,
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
                  this.$AdsMgmtCampaignDynamicStore$p_8(a, n),
                  l,
                  r("AdsObjectTypes").CAMPAIGN,
                  i.id,
                ),
                "AdsMgmtCampaignDynamicStore.getAllCachedWithIDs.return",
              )
            );
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_8 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStore.#getAllCached.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.#getAllCached.fieldsMap",
              ));
            var e = [],
              a = [];
            for (var l of t)
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                l,
                r("AdsObjectTypes").CAMPAIGN,
                "AdsMgmtCampaignDynamicStore",
              )
                ? a.push([
                    l,
                    r("LoadObject").withError(
                      r("err")(
                        "ID level mismatch: %s is not CAMPAIGN in AdsMgmtCampaignDynamicStore",
                        l,
                      ),
                      { creatorModuleID: i.id },
                    ),
                  ])
                : e.push(l);
            if (a.length > 0) {
              var s = this.$AdsMgmtCampaignDynamicStore$p_9(e, n);
              return (
                this.$AdsMgmtCampaignDynamicStore$p_10(e, s),
                r("observeRuntimeType")(
                  s.merge(r("immutable").Map(a)),
                  "AdsMgmtCampaignDynamicStore.#getAllCached.return",
                )
              );
            }
            var u = this.$AdsMgmtCampaignDynamicStore$p_9(t, n);
            return (
              this.$AdsMgmtCampaignDynamicStore$p_10(t, u),
              r("observeRuntimeType")(
                u,
                "AdsMgmtCampaignDynamicStore.#getAllCached.return",
              )
            );
          }),
          (a.getState = function () {
            return r("observeRuntimeType")(
              c,
              "AdsMgmtCampaignDynamicStore.getState.return",
            );
          }),
          (a.toFluxStore = function () {
            return r("observeRuntimeType")(
              c,
              "AdsMgmtCampaignDynamicStore.toFluxStore.return",
            );
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_9 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStore.#getAllCachedByFields.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.#getAllCachedByFields.fieldsMap",
              ));
            var e = this.$AdsMgmtCampaignDynamicStore$p_11(
                "getAllCachedByFields",
                t,
                n,
              ),
              o = this.$AdsMgmtCampaignDynamicStore$p_12(e);
            if (o != null)
              return r("observeRuntimeType")(
                o,
                "AdsMgmtCampaignDynamicStore.#getAllCachedByFields.return",
              );
            var a = this.$AdsMgmtCampaignDynamicStore$p_13(t, n);
            return (
              this.$AdsMgmtCampaignDynamicStore$p_14(e, a),
              r("observeRuntimeType")(
                a,
                "AdsMgmtCampaignDynamicStore.#getAllCachedByFields.return",
              )
            );
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_13 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStore.#getAllCachedByFieldsInternal.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.#getAllCachedByFieldsInternal.fieldsMap",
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
              "AdsMgmtCampaignDynamicStore.#getAllCachedByFieldsInternal.return",
            );
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_11 = function (t, n, o) {
            var e;
            return (
              (e = r("observeRuntimeType"))(
                t,
                "AdsMgmtCampaignDynamicStore.#getKeyed.prefix",
              ),
              e(n, "AdsMgmtCampaignDynamicStore.#getKeyed.keys"),
              e(o, "AdsMgmtCampaignDynamicStore.#getKeyed.fields"),
              e(
                t +
                  ":" +
                  Array.from(n).join(",") +
                  ":" +
                  Object.keys(o).join(","),
                "AdsMgmtCampaignDynamicStore.#getKeyed.return",
              )
            );
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_12 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignDynamicStore.#getCachedValue.key",
              ),
              this.$AdsMgmtCampaignDynamicStore$p_1.get(t)
            );
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_14 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStore.#setCachedValue.key",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.#setCachedValue.value",
              ),
              this.$AdsMgmtCampaignDynamicStore$p_1.set(t, n));
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_2 = function (t) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStore.#refetchIds.ids",
            ),
              this.refetchKeys(t));
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_3 = function () {
            this.refetchAll();
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_10 = function (n, o) {
            if (
              (r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.#logErrors.ids",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtCampaignDynamicStore.#logErrors.result",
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
                this.$AdsMgmtCampaignDynamicStore$p_15(Array.from(n), i);
              }
            }
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_5 = function (n, o) {
            if (
              (r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.#logSingleError.id",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtCampaignDynamicStore.#logSingleError.result",
              ),
              r("gkx")("8695"))
            ) {
              var t = o.hasError();
              if (e && t) {
                var a;
                this.$AdsMgmtCampaignDynamicStore$p_15(
                  [n],
                  (a = o.getError()) == null ? void 0 : a.message,
                );
              }
            }
          }),
          (a.$AdsMgmtCampaignDynamicStore$p_15 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignDynamicStore.#logError.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignDynamicStore.#logError.errors",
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
