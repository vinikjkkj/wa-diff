__d(
  "AdsPEBaseFieldGranularCombinedTableStore",
  [
    "AdsCombinedStoreUtils",
    "FieldGranularDerivedStore",
    "LoadObject",
    "abstractMethod",
    "adsCreateStoreThunkSelector",
    "memoizeMapImmutableMap",
    "memoizeWithArgsByKey",
    "observeRuntimeType",
    "shallowEqual",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t(t) {
        var n;
        return (
          r("observeRuntimeType")(
            t,
            "AdsPEBaseFieldGranularCombinedTableStore.constructor.dispatcher",
          ),
          (n = e.call(this, t) || this),
          (n.$AdsPEBaseFieldGranularCombinedTableStore$p_2 = r(
            "memoizeWithArgsByKey",
          )(function (e) {
            return e.map(function (e) {
              return n.__createRecord(e);
            });
          })),
          (n.$AdsPEBaseFieldGranularCombinedTableStore$p_3 = r(
            "memoizeMapImmutableMap",
          )(n.$AdsPEBaseFieldGranularCombinedTableStore$p_2)),
          (n.getAllRecordsSelector = r("adsCreateStoreThunkSelector")(
            n,
            function (e, t) {
              return r("observeRuntimeType")(
                n.getAllRecords(e, t),
                "AdsPEBaseFieldGranularCombinedTableStore.getAllRecordsSelector.return",
              );
            },
          )),
          (n.$AdsPEBaseFieldGranularCombinedTableStore$p_1 = new Map()),
          n
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.getRecord = function (t) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsPEBaseFieldGranularCombinedTableStore.getRecord.id",
            ),
            r("observeRuntimeType")(
              this.$AdsPEBaseFieldGranularCombinedTableStore$p_2(
                t,
                this.getObject(t),
              ),
              "AdsPEBaseFieldGranularCombinedTableStore.getRecord.return",
            )
          );
        }),
        (n.getCachedRecord = function (t) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsPEBaseFieldGranularCombinedTableStore.getCachedRecord.id",
            ),
            r("observeRuntimeType")(
              this.$AdsPEBaseFieldGranularCombinedTableStore$p_2(
                t,
                this.getCachedObject(t),
              ),
              "AdsPEBaseFieldGranularCombinedTableStore.getCachedRecord.return",
            )
          );
        }),
        (n.getAllRecords = function (t, n) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsPEBaseFieldGranularCombinedTableStore.getAllRecords.ids",
            ),
            r("observeRuntimeType")(
              n,
              "AdsPEBaseFieldGranularCombinedTableStore.getAllRecords.prev",
            ),
            r("observeRuntimeType")(
              this.$AdsPEBaseFieldGranularCombinedTableStore$p_3(
                this.getAllObjects(t),
                n,
              ),
              "AdsPEBaseFieldGranularCombinedTableStore.getAllRecords.return",
            )
          );
        }),
        (n.getAllCachedRecords = function (t, n) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsPEBaseFieldGranularCombinedTableStore.getAllCachedRecords.ids",
            ),
            r("observeRuntimeType")(
              n,
              "AdsPEBaseFieldGranularCombinedTableStore.getAllCachedRecords.prev",
            ),
            r("observeRuntimeType")(
              this.$AdsPEBaseFieldGranularCombinedTableStore$p_3(
                this.getAllCachedObjects(t),
                n,
              ),
              "AdsPEBaseFieldGranularCombinedTableStore.getAllCachedRecords.return",
            )
          );
        }),
        (n.$AdsPEBaseFieldGranularCombinedTableStore$p_4 = function (t) {
          var e;
          r("observeRuntimeType")(
            t,
            "AdsPEBaseFieldGranularCombinedTableStore.#getDraftData.id",
          );
          var n =
            (e = this.$AdsPEBaseFieldGranularCombinedTableStore$p_1.get(t)) !=
            null
              ? e
              : this.$AdsPEBaseFieldGranularCombinedTableStore$p_5(t);
          return (
            this.$AdsPEBaseFieldGranularCombinedTableStore$p_1.has(t) ||
              this.$AdsPEBaseFieldGranularCombinedTableStore$p_1.set(t, n),
            r("observeRuntimeType")(
              n,
              "AdsPEBaseFieldGranularCombinedTableStore.#getDraftData.return",
            )
          );
        }),
        (n.$AdsPEBaseFieldGranularCombinedTableStore$p_5 = function (t) {
          r("observeRuntimeType")(
            t,
            "AdsPEBaseFieldGranularCombinedTableStore.#fetchDraftData.id",
          );
          var e = this.__getDraftFragmentStore(),
            n = e.get(t),
            o = n.isLoading();
          return r("observeRuntimeType")(
            { draftFragment: n, draftIsLoading: o, isNew: !o && e.isNew(t) },
            "AdsPEBaseFieldGranularCombinedTableStore.#fetchDraftData.return",
          );
        }),
        (n.__getData = function (t, n) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsPEBaseFieldGranularCombinedTableStore.__getData.id",
            ),
            r("observeRuntimeType")(
              this.$AdsPEBaseFieldGranularCombinedTableStore$p_6(t, !0),
              "AdsPEBaseFieldGranularCombinedTableStore.__getData.return",
            )
          );
        }),
        (n.__getCachedData = function (t) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsPEBaseFieldGranularCombinedTableStore.__getCachedData.id",
            ),
            r("observeRuntimeType")(
              this.$AdsPEBaseFieldGranularCombinedTableStore$p_6(t, !1),
              "AdsPEBaseFieldGranularCombinedTableStore.__getCachedData.return",
            )
          );
        }),
        (n.$AdsPEBaseFieldGranularCombinedTableStore$p_6 = function (t, n) {
          (r("observeRuntimeType")(
            t,
            "AdsPEBaseFieldGranularCombinedTableStore.#getDataInternal.idFields",
          ),
            r("observeRuntimeType")(
              n,
              "AdsPEBaseFieldGranularCombinedTableStore.#getDataInternal.allowFetch",
            ));
          var e = this.__deserializeSingleFieldKey(t),
            o = e[0],
            a = e[1],
            l = this.__getAllLiveFields(),
            s = this.$AdsPEBaseFieldGranularCombinedTableStore$p_4(o),
            u = s.draftFragment,
            c = s.draftIsLoading,
            d = s.isNew,
            m;
          if (c) m = r("LoadObject").loading({ creatorModuleID: i.id });
          else if (d || !Object.prototype.hasOwnProperty.call(l, a))
            m = r("LoadObject").withValue(null, { creatorModuleID: i.id });
          else {
            var p = this.__getLiveTableStore(),
              _ = this.__getLevel();
            if (_ === "adgroup") {
              var f = this.__getLiveFieldGranularStore();
              m = n ? f.getSingleField(o, a) : f.getCachedSingleField(o, a);
            } else {
              var g = p.getState();
              m = n ? g.getSingleField(o, a) : g.getCachedSingleField(o, a);
            }
          }
          return r("observeRuntimeType")(
            { draftFragment: u, liveObject: m, field: a },
            "AdsPEBaseFieldGranularCombinedTableStore.#getDataInternal.return",
          );
        }),
        (n.__getLevel = function () {
          return null;
        }),
        (n.__areEqual = function (t, n) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsPEBaseFieldGranularCombinedTableStore.__areEqual.one",
            ),
            r("observeRuntimeType")(
              n,
              "AdsPEBaseFieldGranularCombinedTableStore.__areEqual.two",
            ),
            r("observeRuntimeType")(
              r("shallowEqual")(t, n),
              "AdsPEBaseFieldGranularCombinedTableStore.__areEqual.return",
            )
          );
        }),
        (n.__computeResult = function (t, n) {
          return (
            r("observeRuntimeType")(
              n,
              "AdsPEBaseFieldGranularCombinedTableStore.__computeResult.data",
            ),
            r("observeRuntimeType")(
              o("AdsCombinedStoreUtils").combineSingleFieldData(
                n.liveObject,
                n.draftFragment,
                n.field,
              ),
              "AdsPEBaseFieldGranularCombinedTableStore.__computeResult.return",
            )
          );
        }),
        (n.__invalidateCache = function () {
          (e.prototype.__invalidateCache.call(this),
            this.$AdsPEBaseFieldGranularCombinedTableStore$p_1.clear());
        }),
        (n.__getLiveFieldGranularStore = function () {
          return r("observeRuntimeType")(
            r("abstractMethod")(
              "AdsPEBaseFieldGranularCombinedTableStore",
              "__getLiveFieldGranularStore",
            ),
            "AdsPEBaseFieldGranularCombinedTableStore.__getLiveFieldGranularStore.return",
          );
        }),
        t
      );
    })(r("FieldGranularDerivedStore"));
    l.default = e;
  },
  98,
);
