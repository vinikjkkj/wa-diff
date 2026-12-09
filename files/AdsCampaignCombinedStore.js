__d(
  "AdsCampaignCombinedStore",
  [
    "AdsAPICampaignRecord",
    "AdsDataAtom",
    "AdsLoadObjectUtils",
    "AdsObjectIDLevelRegistry",
    "AdsObjectTypes",
    "AdsPECampaignPlacementStore",
    "AdsPECampaignRawCombinedTableStore",
    "AdsStrongIDRejectionLogger",
    "FBLogger",
    "FluxDerivedStore",
    "LoadObject",
    "Random",
    "adsCreateStoreThunkSelector",
    "adsUEditorSlowSelectorsLogging",
    "memoizeMapImmutableMap",
    "memoizeWithArgsByKey",
    "mergeDeep",
    "mergeHelpers",
    "observeRuntimeType",
    "shallowEqual",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t) {
      var n = e.fbid,
        a = e.type,
        i;
      if (typeof n != "string")
        i = o("AdsStrongIDRejectionLogger").StrongIDRejectionReason
          .InvalidFBIDType;
      else if (n === "")
        i = o("AdsStrongIDRejectionLogger").StrongIDRejectionReason.EmptyFBID;
      else if (a !== r("AdsObjectTypes").CAMPAIGN)
        i = o("AdsStrongIDRejectionLogger").StrongIDRejectionReason.WrongLevel;
      else return n;
      return (o("AdsStrongIDRejectionLogger").logStrongIDRejection(t, i), null);
    }
    var u = (function (e) {
      function t() {
        for (var t, n = arguments.length, o = new Array(n), a = 0; a < n; a++)
          o[a] = arguments[a];
        return (
          (t = e.call.apply(e, [this].concat(o)) || this),
          (t.$AdsCampaignCombinedStore$p_1 = r("memoizeWithArgsByKey")(
            function (e) {
              return e.map(function (e) {
                return new (r("AdsAPICampaignRecord"))(e);
              });
            },
          )),
          (t.$AdsCampaignCombinedStore$p_2 = r("memoizeMapImmutableMap")(
            t.$AdsCampaignCombinedStore$p_1,
          )),
          (t.getSelector = r("adsCreateStoreThunkSelector")(
            babelHelpers.assertThisInitialized(t),
            function (e) {
              return t.get(e);
            },
          )),
          (t.getCachedSelector = r("adsCreateStoreThunkSelector")(
            babelHelpers.assertThisInitialized(t),
            function (e) {
              return t.getCached(e);
            },
          )),
          (t.getAllRecordsSelector = r("adsCreateStoreThunkSelector")(
            babelHelpers.assertThisInitialized(t),
            function (e, n) {
              return t.getAllRecords(e, n);
            },
          )),
          (t.getAllCachedRecordsSelector = r("adsCreateStoreThunkSelector")(
            babelHelpers.assertThisInitialized(t),
            function (e, n) {
              return t.getAllCachedRecords(e, n);
            },
          )),
          (t.getAllSelector = r("adsCreateStoreThunkSelector")(
            babelHelpers.assertThisInitialized(t),
            function (e, n) {
              return t.getAll(e, n);
            },
          )),
          babelHelpers.assertThisInitialized(t) ||
            babelHelpers.assertThisInitialized(t)
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.getRecord = function (t) {
          return (
            r("observeRuntimeType")(t, "AdsCampaignCombinedStore.getRecord.id"),
            r("observeRuntimeType")(
              this.$AdsCampaignCombinedStore$p_1(t, this.get(t)),
              "AdsCampaignCombinedStore.getRecord.return",
            )
          );
        }),
        (n.getCachedRecord = function (t) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsCampaignCombinedStore.getCachedRecord.id",
            ),
            r("observeRuntimeType")(
              this.$AdsCampaignCombinedStore$p_1(t, this.getCached(t)),
              "AdsCampaignCombinedStore.getCachedRecord.return",
            )
          );
        }),
        (n.getAllRecords = function (t, n) {
          (r("observeRuntimeType")(
            t,
            "AdsCampaignCombinedStore.getAllRecords.ids",
          ),
            r("observeRuntimeType")(
              n,
              "AdsCampaignCombinedStore.getAllRecords.prev",
            ));
          var e = o(
            "adsUEditorSlowSelectorsLogging",
          ).checkAndLogCampaignStoreOverfetching(this.getAll(t));
          return r("observeRuntimeType")(
            this.$AdsCampaignCombinedStore$p_2(e, n),
            "AdsCampaignCombinedStore.getAllRecords.return",
          );
        }),
        (n.getAllCachedRecords = function (t, n) {
          (r("observeRuntimeType")(
            t,
            "AdsCampaignCombinedStore.getAllCachedRecords.ids",
          ),
            r("observeRuntimeType")(
              n,
              "AdsCampaignCombinedStore.getAllCachedRecords.prev",
            ));
          var e = this.getAllCached(t);
          return r("observeRuntimeType")(
            this.$AdsCampaignCombinedStore$p_2(e, n),
            "AdsCampaignCombinedStore.getAllCachedRecords.return",
          );
        }),
        (n.getCachedByFields = function (t, n) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsCampaignCombinedStore.getCachedByFields.id",
            ),
            t == null &&
              r("Random").coinflip(1e3) &&
              r("FBLogger")("ads").warn(
                "AdsCampaignCombinedStore.getCachedByFields called without an ID",
              ),
            r("observeRuntimeType")(
              this.getCachedObject(t),
              "AdsCampaignCombinedStore.getCachedByFields.return",
            )
          );
        }),
        (n.getCachedByFieldsWithStrongID = function (t, n) {
          var e = s(
            t,
            o("AdsStrongIDRejectionLogger").StrongIDReadAPI.AdSetCachedFields,
          );
          return e == null
            ? r("LoadObject").empty({ creatorModuleID: i.id })
            : this.getCachedByFields(e, n);
        }),
        (n.getByFields = function (t, n) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsCampaignCombinedStore.getByFields.id",
            ),
            r("observeRuntimeType")(
              this.getObject(t),
              "AdsCampaignCombinedStore.getByFields.return",
            )
          );
        }),
        (n.getCachedSingleField = function (t, n) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsCampaignCombinedStore.getCachedSingleField.id",
            ),
            r("observeRuntimeType")(
              n,
              "AdsCampaignCombinedStore.getCachedSingleField.field",
            ),
            r("observeRuntimeType")(
              this.getCached(t).map(function (e) {
                return e[n];
              }),
              "AdsCampaignCombinedStore.getCachedSingleField.return",
            )
          );
        }),
        (n.getSingleField = function (t, n) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsCampaignCombinedStore.getSingleField.id",
            ),
            r("observeRuntimeType")(
              n,
              "AdsCampaignCombinedStore.getSingleField.field",
            ),
            r("observeRuntimeType")(
              this.get(t).map(function (e) {
                return e[n];
              }),
              "AdsCampaignCombinedStore.getSingleField.return",
            )
          );
        }),
        (n.getCachedObject = function (t) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsCampaignCombinedStore.getCachedObject.id",
            ),
            r("observeRuntimeType")(
              this.getCached(t),
              "AdsCampaignCombinedStore.getCachedObject.return",
            )
          );
        }),
        (n.getCachedObjectWithStrongID = function (t) {
          var e = s(
            t,
            o("AdsStrongIDRejectionLogger").StrongIDReadAPI.AdSetCachedObject,
          );
          return e == null
            ? r("LoadObject").empty({ creatorModuleID: i.id })
            : this.getCachedObject(e);
        }),
        (n.getObject = function (t) {
          return (
            r("observeRuntimeType")(t, "AdsCampaignCombinedStore.getObject.id"),
            r("observeRuntimeType")(
              this.get(t),
              "AdsCampaignCombinedStore.getObject.return",
            )
          );
        }),
        (n.getAllObjects = function (t) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsCampaignCombinedStore.getAllObjects.ids",
            ),
            r("observeRuntimeType")(
              o(
                "adsUEditorSlowSelectorsLogging",
              ).checkAndLogCampaignStoreOverfetching(this.getAll(t)),
              "AdsCampaignCombinedStore.getAllObjects.return",
            )
          );
        }),
        (n.getAllCachedObjects = function (t) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsCampaignCombinedStore.getAllCachedObjects.ids",
            ),
            r("observeRuntimeType")(
              this.getAllCached(t),
              "AdsCampaignCombinedStore.getAllCachedObjects.return",
            )
          );
        }),
        (n.getAllByFields = function (t, n) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsCampaignCombinedStore.getAllByFields.ids",
            ),
            r("observeRuntimeType")(
              o(
                "adsUEditorSlowSelectorsLogging",
              ).checkAndLogCampaignStoreOverfetching(this.getAll(t)),
              "AdsCampaignCombinedStore.getAllByFields.return",
            )
          );
        }),
        (n.getAllCachedByFields = function (t, n) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsCampaignCombinedStore.getAllCachedByFields.ids",
            ),
            r("observeRuntimeType")(
              this.getAllCached(t),
              "AdsCampaignCombinedStore.getAllCachedByFields.return",
            )
          );
        }),
        (n.__getStores = function () {
          return r("observeRuntimeType")(
            [
              r("AdsPECampaignPlacementStore"),
              r("AdsPECampaignRawCombinedTableStore"),
            ],
            "AdsCampaignCombinedStore.__getStores.return",
          );
        }),
        (n.__areEqual = function (t, n) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsCampaignCombinedStore.__areEqual.one",
            ),
            r("observeRuntimeType")(
              n,
              "AdsCampaignCombinedStore.__areEqual.two",
            ),
            r("observeRuntimeType")(
              r("shallowEqual")(t, n),
              "AdsCampaignCombinedStore.__areEqual.return",
            )
          );
        }),
        (n.__getData = function (t) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsCampaignCombinedStore.__getData.key",
            ),
            o("AdsObjectIDLevelRegistry").checkIDLevel(
              t,
              r("AdsObjectTypes").CAMPAIGN,
              "AdsCampaignCombinedStore",
            ),
            r("observeRuntimeType")(
              this.$AdsCampaignCombinedStore$p_3(t, !0),
              "AdsCampaignCombinedStore.__getData.return",
            )
          );
        }),
        (n.__getCachedData = function (t) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsCampaignCombinedStore.__getCachedData.key",
            ),
            o("AdsObjectIDLevelRegistry").checkIDLevel(
              t,
              r("AdsObjectTypes").CAMPAIGN,
              "AdsCampaignCombinedStore",
            ),
            r("observeRuntimeType")(
              this.$AdsCampaignCombinedStore$p_3(t, !1),
              "AdsCampaignCombinedStore.__getCachedData.return",
            )
          );
        }),
        (n.$AdsCampaignCombinedStore$p_3 = function (t, n) {
          (r("observeRuntimeType")(
            t,
            "AdsCampaignCombinedStore.#getDataInternal.key",
          ),
            r("observeRuntimeType")(
              n,
              "AdsCampaignCombinedStore.#getDataInternal.allowFetch",
            ));
          var e = n
              ? r("AdsPECampaignRawCombinedTableStore").getObject(t)
              : r("AdsPECampaignRawCombinedTableStore").getCachedObject(t),
            o = n
              ? r("AdsPECampaignPlacementStore").get(t)
              : r("AdsPECampaignPlacementStore").getCached(t);
          return r("observeRuntimeType")(
            { rawSpecLoadObject: e, placementSpecLoadObject: o },
            "AdsCampaignCombinedStore.#getDataInternal.return",
          );
        }),
        (n.__computeResult = function (t, n) {
          r("observeRuntimeType")(
            n,
            "AdsCampaignCombinedStore.__computeResult.data",
          );
          var e = n.placementSpecLoadObject,
            a = n.rawSpecLoadObject;
          return r("observeRuntimeType")(
            o("AdsLoadObjectUtils")
              .all([a, e])
              .map(function (e) {
                var t = e[0],
                  n = e[1],
                  o = babelHelpers.extends({}, n),
                  a = t.placement
                    ? { placement: n, targeting: o }
                    : { targeting: o };
                return r("mergeDeep")(
                  t,
                  a,
                  r("mergeHelpers").ArrayStrategies.Clobber,
                );
              }),
            "AdsCampaignCombinedStore.__computeResult.return",
          );
        }),
        t
      );
    })(r("FluxDerivedStore"));
    u.__moduleID = i.id;
    var c = new u(e || (e = r("AdsDataAtom")));
    l.default = c;
  },
  98,
);
