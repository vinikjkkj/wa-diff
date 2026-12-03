__d(
  "AdsPEBaseCombinedTableStore",
  [
    "AdsCombinedStoreUtils",
    "FBLogger",
    "FluxDerivedStore",
    "LoadObject",
    "Random",
    "adsCreateStoreThunkSelector",
    "memoizeMapImmutableMap",
    "memoizeWithArgsByKey",
    "observeRuntimeType",
    "shallowEqual",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("Random").coinflip(10),
      s = (function (t) {
        function n() {
          for (var e, n = arguments.length, o = new Array(n), a = 0; a < n; a++)
            o[a] = arguments[a];
          return (
            (e = t.call.apply(t, [this].concat(o)) || this),
            (e.$AdsPEBaseCombinedTableStore$p_1 = r("memoizeWithArgsByKey")(
              function (t) {
                return t.map(function (t) {
                  return e.__createRecord(t);
                });
              },
            )),
            (e.$AdsPEBaseCombinedTableStore$p_2 = r("memoizeMapImmutableMap")(
              e.$AdsPEBaseCombinedTableStore$p_1,
            )),
            (e.getAllRecordsSelector = r("adsCreateStoreThunkSelector")(
              babelHelpers.assertThisInitialized(e),
              function (t, n) {
                return e.getAllRecords(t, n);
              },
            )),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.getRecord = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseCombinedTableStore.getRecord.id",
              ),
              r("observeRuntimeType")(
                this.$AdsPEBaseCombinedTableStore$p_1(t, this.get(t)),
                "AdsPEBaseCombinedTableStore.getRecord.return",
              )
            );
          }),
          (a.getCachedRecord = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseCombinedTableStore.getCachedRecord.id",
              ),
              r("observeRuntimeType")(
                this.$AdsPEBaseCombinedTableStore$p_1(t, this.getCached(t)),
                "AdsPEBaseCombinedTableStore.getCachedRecord.return",
              )
            );
          }),
          (a.getAllRecords = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsPEBaseCombinedTableStore.getAllRecords.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseCombinedTableStore.getAllRecords.prev",
              ));
            var e = this.getAll(t);
            return r("observeRuntimeType")(
              this.$AdsPEBaseCombinedTableStore$p_2(e, n),
              "AdsPEBaseCombinedTableStore.getAllRecords.return",
            );
          }),
          (a.getAllCachedRecords = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsPEBaseCombinedTableStore.getAllCachedRecords.ids",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseCombinedTableStore.getAllCachedRecords.prev",
              ));
            var e = this.getAllCached(t);
            return r("observeRuntimeType")(
              this.$AdsPEBaseCombinedTableStore$p_2(e, n),
              "AdsPEBaseCombinedTableStore.getAllCachedRecords.return",
            );
          }),
          (a.getCachedByFields = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseCombinedTableStore.getCachedByFields.id",
              ),
              r("observeRuntimeType")(
                this.getCachedObject(t),
                "AdsPEBaseCombinedTableStore.getCachedByFields.return",
              )
            );
          }),
          (a.getByFields = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseCombinedTableStore.getByFields.id",
              ),
              r("observeRuntimeType")(
                this.getObject(t),
                "AdsPEBaseCombinedTableStore.getByFields.return",
              )
            );
          }),
          (a.getCachedSingleField = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseCombinedTableStore.getCachedSingleField.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseCombinedTableStore.getCachedSingleField.field",
              ),
              r("observeRuntimeType")(
                this.getCached(t).map(function (e) {
                  return e[n];
                }),
                "AdsPEBaseCombinedTableStore.getCachedSingleField.return",
              )
            );
          }),
          (a.getSingleField = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseCombinedTableStore.getSingleField.id",
              ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseCombinedTableStore.getSingleField.field",
              ),
              r("observeRuntimeType")(
                this.get(t).map(function (e) {
                  return e[n];
                }),
                "AdsPEBaseCombinedTableStore.getSingleField.return",
              )
            );
          }),
          (a.getCachedObject = function (n) {
            r("observeRuntimeType")(
              n,
              "AdsPEBaseCombinedTableStore.getCachedObject.id",
            );
            var t = this.getCached(n);
            if (e && t.hasError()) {
              var o;
              r("FBLogger")("ads").warn(
                "AdsPEBaseCombinedTableStore getCachedObject returns error %s for id %s, moduleID %s",
                (o = t.getError()) == null ? void 0 : o.message,
                n,
                this.__moduleID,
              );
            }
            return r("observeRuntimeType")(
              t,
              "AdsPEBaseCombinedTableStore.getCachedObject.return",
            );
          }),
          (a.getObject = function (n) {
            r("observeRuntimeType")(
              n,
              "AdsPEBaseCombinedTableStore.getObject.id",
            );
            var t = this.get(n);
            if (e && t.hasError()) {
              var o;
              r("FBLogger")("ads").warn(
                "AdsPEBaseCombinedTableStore getObject returns error %s for id %s, moduleID %s",
                (o = t.getError()) == null ? void 0 : o.message,
                n,
                this.__moduleID,
              );
            }
            return r("observeRuntimeType")(
              t,
              "AdsPEBaseCombinedTableStore.getObject.return",
            );
          }),
          (a.getAllObjects = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseCombinedTableStore.getAllObjects.ids",
              ),
              r("observeRuntimeType")(
                this.getAll(t),
                "AdsPEBaseCombinedTableStore.getAllObjects.return",
              )
            );
          }),
          (a.getAllCachedObjects = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseCombinedTableStore.getAllCachedObjects.ids",
              ),
              r("observeRuntimeType")(
                this.getAllCached(t),
                "AdsPEBaseCombinedTableStore.getAllCachedObjects.return",
              )
            );
          }),
          (a.getAllByFields = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseCombinedTableStore.getAllByFields.ids",
              ),
              r("observeRuntimeType")(
                this.getAll(t),
                "AdsPEBaseCombinedTableStore.getAllByFields.return",
              )
            );
          }),
          (a.getAllCachedByFields = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseCombinedTableStore.getAllCachedByFields.ids",
              ),
              r("observeRuntimeType")(
                this.getAllCached(t),
                "AdsPEBaseCombinedTableStore.getAllCachedByFields.return",
              )
            );
          }),
          (a.__getData = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseCombinedTableStore.__getData.id",
              ),
              r("observeRuntimeType")(
                this.$AdsPEBaseCombinedTableStore$p_3(t, !0),
                "AdsPEBaseCombinedTableStore.__getData.return",
              )
            );
          }),
          (a.__getCachedData = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseCombinedTableStore.__getCachedData.id",
              ),
              r("observeRuntimeType")(
                this.$AdsPEBaseCombinedTableStore$p_3(t, !1),
                "AdsPEBaseCombinedTableStore.__getCachedData.return",
              )
            );
          }),
          (a.__alwaysFetch = function () {
            return !1;
          }),
          (a.$AdsPEBaseCombinedTableStore$p_3 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsPEBaseCombinedTableStore.#getDataInternal.id",
            ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseCombinedTableStore.#getDataInternal.allowFetch",
              ));
            var e = this.__getDraftFragmentStore(),
              o = e.get(t),
              a;
            return (
              o.isLoading()
                ? (a = r("LoadObject").loading(
                    r("LoadObject").forwardMetadata(o, i.id),
                  ))
                : e.isNew(t)
                  ? (a = r("LoadObject").withValue(null, {
                      creatorModuleID: i.id,
                    }))
                  : ((a =
                      n || this.__alwaysFetch()
                        ? this.__getLiveTableStore().get(t)
                        : this.__getLiveTableStore().getCached(t)),
                    a.hasValue() &&
                      a.getValue() == null &&
                      r("FBLogger")("ads").warn(
                        "Live table store returns LoadObject with null value on id %s",
                        t,
                      )),
              r("observeRuntimeType")(
                { draftFragment: o, liveObject: a },
                "AdsPEBaseCombinedTableStore.#getDataInternal.return",
              )
            );
          }),
          (a.__areEqual = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPEBaseCombinedTableStore.__areEqual.one",
              ),
              r("observeRuntimeType")(
                n,
                "AdsPEBaseCombinedTableStore.__areEqual.two",
              ),
              r("observeRuntimeType")(
                r("shallowEqual")(t, n),
                "AdsPEBaseCombinedTableStore.__areEqual.return",
              )
            );
          }),
          (a.__computeResult = function (t, n) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsPEBaseCombinedTableStore.__computeResult.data",
              ),
              r("observeRuntimeType")(
                o("AdsCombinedStoreUtils").combineData(
                  n.liveObject,
                  n.draftFragment,
                ),
                "AdsPEBaseCombinedTableStore.__computeResult.return",
              )
            );
          }),
          n
        );
      })(r("FluxDerivedStore"));
    ((s.__moduleID = i.id), (l.default = s));
  },
  98,
);
