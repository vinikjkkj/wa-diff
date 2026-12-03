__d(
  "AdsMgmtCampaignGroupDynamicStore",
  [
    "AdsDraftDraftPublishCompletedDataActionFlux",
    "AdsMgmtCampaignGroupDynamicStoreSource",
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
      s = "AdsMgmtCampaignGroupDynamicStore.DATA_UPDATED",
      u = (function (t) {
        function n() {
          var e,
            n = new (r("AdsMgmtCampaignGroupDynamicStoreSource"))();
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
            (e.$AdsMgmtCampaignGroupDynamicStore$p_1 = new Map()),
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
              "AdsMgmtCampaignGroupDynamicStore.reduce.state",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.reduce.payload",
              ));
            var e = n.action;
            switch (e.type) {
              case o("AdsDraftDraftPublishCompletedDataActionFlux")
                .actionType: {
                var a = r("adsDraftGetIDsToInvalidateAfterPublish")({
                    response: e.response,
                    ancestorIDs: e.ancestorIDs,
                  }),
                  i = o("ReverseInteropLoadObjectUtils").filterWrongTypeIds(
                    a,
                    e.response,
                    "campaign",
                  );
                return (
                  this.$AdsMgmtCampaignGroupDynamicStore$p_2(i),
                  r("observeRuntimeType")(
                    {},
                    "AdsMgmtCampaignGroupDynamicStore.reduce.return",
                  )
                );
              }
              case o("AdsPERefreshTableViewActionFlux").actionType:
                return e.allLevels === !0 || e.adLevel === "campaignGroup"
                  ? (this.$AdsMgmtCampaignGroupDynamicStore$p_3(),
                    r("observeRuntimeType")(
                      {},
                      "AdsMgmtCampaignGroupDynamicStore.reduce.return",
                    ))
                  : r("observeRuntimeType")(
                      t,
                      "AdsMgmtCampaignGroupDynamicStore.reduce.return",
                    );
              default:
                return r("observeRuntimeType")(
                  t,
                  "AdsMgmtCampaignGroupDynamicStore.reduce.return",
                );
            }
          }),
          (a.getFields = function (t, n, a) {
            var e;
            return (
              (e = r("observeRuntimeType"))(
                t,
                "AdsMgmtCampaignGroupDynamicStore.getFields.id",
              ),
              e(n, "AdsMgmtCampaignGroupDynamicStore.getFields.fieldsMap"),
              e(a, "AdsMgmtCampaignGroupDynamicStore.getFields.extraParams"),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getFields",
                "weak",
              ),
              e(
                this.$AdsMgmtCampaignGroupDynamicStore$p_4(t, n, a),
                "AdsMgmtCampaignGroupDynamicStore.getFields.return",
              )
            );
          }),
          (a.getFieldsWithID = function (t, n, a) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignGroupDynamicStore.getFieldsWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.getFieldsWithID.fieldsMap",
              ),
              r("observeRuntimeType")(
                a,
                "AdsMgmtCampaignGroupDynamicStore.getFieldsWithID.extraParams",
              ),
              t.type !== r("AdsObjectTypes").CAMPAIGN_GROUP
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").CAMPAIGN_GROUP,
                      i.id,
                    ),
                    "AdsMgmtCampaignGroupDynamicStore.getFieldsWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getFieldsWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsMgmtCampaignGroupDynamicStore$p_4(t.fbid, n, a),
                    "AdsMgmtCampaignGroupDynamicStore.getFieldsWithID.return",
                  ))
            );
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_4 = function (t, n, a) {
            var e;
            if (
              (r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignGroupDynamicStore.#getFields.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.#getFields.fieldsMap",
              ),
              r("observeRuntimeType")(
                a,
                "AdsMgmtCampaignGroupDynamicStore.#getFields.extraParams",
              ),
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                t,
                r("AdsObjectTypes").CAMPAIGN_GROUP,
                "AdsMgmtCampaignGroupDynamicStore",
              ))
            )
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "ID level mismatch: %s is not CAMPAIGN_GROUP in AdsMgmtCampaignGroupDynamicStore",
                    t,
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsMgmtCampaignGroupDynamicStore.#getFields.return",
              );
            if (!this.isValidKey(t, this.__moduleID))
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "Invalid id: %s on level: CampaignGroup from %s",
                    t,
                    this.__moduleID,
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsMgmtCampaignGroupDynamicStore.#getFields.return",
              );
            var l = this.GetIdsWithFieldsMemoized(Array.from([t]), n, a),
              s = (e = r("first")(l)) == null ? void 0 : e.value;
            return s == null
              ? r("observeRuntimeType")(
                  r("LoadObject").empty({ creatorModuleID: i.id }),
                  "AdsMgmtCampaignGroupDynamicStore.#getFields.return",
                )
              : (this.$AdsMgmtCampaignGroupDynamicStore$p_5(t, s),
                r("observeRuntimeType")(
                  s,
                  "AdsMgmtCampaignGroupDynamicStore.#getFields.return",
                ));
          }),
          (a.getSingleField = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignGroupDynamicStore.getSingleField.key",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.getSingleField.field",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getSingleField",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$AdsMgmtCampaignGroupDynamicStore$p_6(t, n),
                "AdsMgmtCampaignGroupDynamicStore.getSingleField.return",
              )
            );
          }),
          (a.getSingleFieldWithID = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignGroupDynamicStore.getSingleFieldWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.getSingleFieldWithID.field",
              ),
              t.type !== r("AdsObjectTypes").CAMPAIGN_GROUP
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").CAMPAIGN_GROUP,
                      i.id,
                    ),
                    "AdsMgmtCampaignGroupDynamicStore.getSingleFieldWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getSingleFieldWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsMgmtCampaignGroupDynamicStore$p_6(t.fbid, n),
                    "AdsMgmtCampaignGroupDynamicStore.getSingleFieldWithID.return",
                  ))
            );
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_6 = function (n, a) {
            if (
              (r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.#getSingleField.key",
              ),
              r("observeRuntimeType")(
                a,
                "AdsMgmtCampaignGroupDynamicStore.#getSingleField.field",
              ),
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                n,
                r("AdsObjectTypes").CAMPAIGN_GROUP,
                "AdsMgmtCampaignGroupDynamicStore",
              ))
            )
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "ID level mismatch: %s is not CAMPAIGN_GROUP in AdsMgmtCampaignGroupDynamicStore",
                    n,
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsMgmtCampaignGroupDynamicStore.#getSingleField.return",
              );
            if (!this.isValidKey(n, this.__moduleID))
              return r("observeRuntimeType")(
                r("LoadObject").withError(
                  r("err")(
                    "Invalid id: %s on level: CampaignGroup from %s",
                    n,
                    this.__moduleID,
                  ),
                  { creatorModuleID: i.id },
                ),
                "AdsMgmtCampaignGroupDynamicStore.#getSingleField.return",
              );
            var e = t.prototype.getSingleField.call(this, n, a);
            return (
              this.$AdsMgmtCampaignGroupDynamicStore$p_5(n, e),
              r("observeRuntimeType")(
                e,
                "AdsMgmtCampaignGroupDynamicStore.#getSingleField.return",
              )
            );
          }),
          (a.getCachedSingleField = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignGroupDynamicStore.getCachedSingleField.key",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.getCachedSingleField.field",
              ),
              o("AdsStoreReadIDLogger").logStoreReadID(
                i.id,
                "getCachedSingleField",
                "weak",
              ),
              r("observeRuntimeType")(
                this.$AdsMgmtCampaignGroupDynamicStore$p_7(t, n),
                "AdsMgmtCampaignGroupDynamicStore.getCachedSingleField.return",
              )
            );
          }),
          (a.getCachedSingleFieldWithID = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignGroupDynamicStore.getCachedSingleFieldWithID.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.getCachedSingleFieldWithID.field",
              ),
              t.type !== r("AdsObjectTypes").CAMPAIGN_GROUP
                ? r("observeRuntimeType")(
                    o("AdsStoreStrongIDUtils").wrongLevelStrongIDError(
                      t,
                      r("AdsObjectTypes").CAMPAIGN_GROUP,
                      i.id,
                    ),
                    "AdsMgmtCampaignGroupDynamicStore.getCachedSingleFieldWithID.return",
                  )
                : (o("AdsStoreReadIDLogger").logStoreReadID(
                    i.id,
                    "getCachedSingleFieldWithID",
                    "strong",
                  ),
                  r("observeRuntimeType")(
                    this.$AdsMgmtCampaignGroupDynamicStore$p_7(t.fbid, n),
                    "AdsMgmtCampaignGroupDynamicStore.getCachedSingleFieldWithID.return",
                  ))
            );
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_7 = function (n, a) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.#getCachedSingleField.key",
              ),
              r("observeRuntimeType")(
                a,
                "AdsMgmtCampaignGroupDynamicStore.#getCachedSingleField.field",
              ),
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                n,
                r("AdsObjectTypes").CAMPAIGN_GROUP,
                "AdsMgmtCampaignGroupDynamicStore",
              )
                ? r("observeRuntimeType")(
                    r("LoadObject").withError(
                      r("err")(
                        "ID level mismatch: %s is not CAMPAIGN_GROUP in AdsMgmtCampaignGroupDynamicStore",
                        n,
                      ),
                      { creatorModuleID: i.id },
                    ),
                    "AdsMgmtCampaignGroupDynamicStore.#getCachedSingleField.return",
                  )
                : this.isValidKey(n, this.__moduleID)
                  ? r("observeRuntimeType")(
                      t.prototype.getCachedSingleField.call(this, n, a),
                      "AdsMgmtCampaignGroupDynamicStore.#getCachedSingleField.return",
                    )
                  : r("observeRuntimeType")(
                      r("LoadObject").withError(
                        r("err")(
                          "Invalid id: %s on level: CampaignGroup from %s",
                          n,
                          this.__moduleID,
                        ),
                        { creatorModuleID: i.id },
                      ),
                      "AdsMgmtCampaignGroupDynamicStore.#getCachedSingleField.return",
                    )
            );
          }),
          (a.getAllCached = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignGroupDynamicStore.getAllCached.ids",
              ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.getAllCached.fieldsMap",
              ),
              o("AdsStoreReadIDLogger").logStoreReadIDs(
                i.id,
                "getAllCached",
                "weak",
                t,
              ),
              r("observeRuntimeType")(
                this.$AdsMgmtCampaignGroupDynamicStore$p_8(t, n),
                "AdsMgmtCampaignGroupDynamicStore.getAllCached.return",
              )
            );
          }),
          (a.getAllCachedWithIDs = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStore.getAllCachedWithIDs.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.getAllCachedWithIDs.fieldsMap",
              ));
            var e = o("AdsStoreStrongIDUtils").partitionStrongIDs(
                t,
                r("AdsObjectTypes").CAMPAIGN_GROUP,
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
                  this.$AdsMgmtCampaignGroupDynamicStore$p_8(a, n),
                  l,
                  r("AdsObjectTypes").CAMPAIGN_GROUP,
                  i.id,
                ),
                "AdsMgmtCampaignGroupDynamicStore.getAllCachedWithIDs.return",
              )
            );
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_8 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStore.#getAllCached.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.#getAllCached.fieldsMap",
              ));
            var e = [],
              a = [];
            for (var l of t)
              o("AdsObjectIDLevelRegistry").shouldBlockOnIDMismatch(
                l,
                r("AdsObjectTypes").CAMPAIGN_GROUP,
                "AdsMgmtCampaignGroupDynamicStore",
              )
                ? a.push([
                    l,
                    r("LoadObject").withError(
                      r("err")(
                        "ID level mismatch: %s is not CAMPAIGN_GROUP in AdsMgmtCampaignGroupDynamicStore",
                        l,
                      ),
                      { creatorModuleID: i.id },
                    ),
                  ])
                : e.push(l);
            if (a.length > 0) {
              var s = this.$AdsMgmtCampaignGroupDynamicStore$p_9(e, n);
              return (
                this.$AdsMgmtCampaignGroupDynamicStore$p_10(e, s),
                r("observeRuntimeType")(
                  s.merge(r("immutable").Map(a)),
                  "AdsMgmtCampaignGroupDynamicStore.#getAllCached.return",
                )
              );
            }
            var u = this.$AdsMgmtCampaignGroupDynamicStore$p_9(t, n);
            return (
              this.$AdsMgmtCampaignGroupDynamicStore$p_10(t, u),
              r("observeRuntimeType")(
                u,
                "AdsMgmtCampaignGroupDynamicStore.#getAllCached.return",
              )
            );
          }),
          (a.getState = function () {
            return r("observeRuntimeType")(
              c,
              "AdsMgmtCampaignGroupDynamicStore.getState.return",
            );
          }),
          (a.toFluxStore = function () {
            return r("observeRuntimeType")(
              c,
              "AdsMgmtCampaignGroupDynamicStore.toFluxStore.return",
            );
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_9 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStore.#getAllCachedByFields.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.#getAllCachedByFields.fieldsMap",
              ));
            var e = this.$AdsMgmtCampaignGroupDynamicStore$p_11(
                "getAllCachedByFields",
                t,
                n,
              ),
              o = this.$AdsMgmtCampaignGroupDynamicStore$p_12(e);
            if (o != null)
              return r("observeRuntimeType")(
                o,
                "AdsMgmtCampaignGroupDynamicStore.#getAllCachedByFields.return",
              );
            var a = this.$AdsMgmtCampaignGroupDynamicStore$p_13(t, n);
            return (
              this.$AdsMgmtCampaignGroupDynamicStore$p_14(e, a),
              r("observeRuntimeType")(
                a,
                "AdsMgmtCampaignGroupDynamicStore.#getAllCachedByFields.return",
              )
            );
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_13 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStore.#getAllCachedByFieldsInternal.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.#getAllCachedByFieldsInternal.fieldsMap",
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
              "AdsMgmtCampaignGroupDynamicStore.#getAllCachedByFieldsInternal.return",
            );
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_11 = function (t, n, o) {
            var e;
            return (
              (e = r("observeRuntimeType"))(
                t,
                "AdsMgmtCampaignGroupDynamicStore.#getKeyed.prefix",
              ),
              e(n, "AdsMgmtCampaignGroupDynamicStore.#getKeyed.keys"),
              e(o, "AdsMgmtCampaignGroupDynamicStore.#getKeyed.fields"),
              e(
                t +
                  ":" +
                  Array.from(n).join(",") +
                  ":" +
                  Object.keys(o).join(","),
                "AdsMgmtCampaignGroupDynamicStore.#getKeyed.return",
              )
            );
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_12 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsMgmtCampaignGroupDynamicStore.#getCachedValue.key",
              ),
              this.$AdsMgmtCampaignGroupDynamicStore$p_1.get(t)
            );
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_14 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStore.#setCachedValue.key",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.#setCachedValue.value",
              ),
              this.$AdsMgmtCampaignGroupDynamicStore$p_1.set(t, n));
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_2 = function (t) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStore.#refetchIds.ids",
            ),
              this.refetchKeys(t));
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_3 = function () {
            this.refetchAll();
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_10 = function (n, o) {
            if (
              (r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.#logErrors.ids",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtCampaignGroupDynamicStore.#logErrors.result",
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
                this.$AdsMgmtCampaignGroupDynamicStore$p_15(Array.from(n), i);
              }
            }
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_5 = function (n, o) {
            if (
              (r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.#logSingleError.id",
              ),
              r("observeRuntimeType")(
                o,
                "AdsMgmtCampaignGroupDynamicStore.#logSingleError.result",
              ),
              r("gkx")("8695"))
            ) {
              var t = o.hasError();
              if (e && t) {
                var a;
                this.$AdsMgmtCampaignGroupDynamicStore$p_15(
                  [n],
                  (a = o.getError()) == null ? void 0 : a.message,
                );
              }
            }
          }),
          (a.$AdsMgmtCampaignGroupDynamicStore$p_15 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsMgmtCampaignGroupDynamicStore.#logError.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsMgmtCampaignGroupDynamicStore.#logError.errors",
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
