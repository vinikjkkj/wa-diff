__d(
  "AdsAdgroupCombinedStore",
  [
    "AdsAPIAdgroupRecord",
    "AdsAdgroupDraftFragmentStore",
    "AdsAdgroupFieldSetMap",
    "AdsAdgroupLiveStoreDataFields.experimental",
    "AdsDataAtom",
    "AdsInsightsQueryFieldUtil",
    "AdsObjectIDLevelRegistry",
    "AdsObjectTypes",
    "AdsPEBaseFieldGranularCombinedTableStore",
    "AdsStrongIDRejectionLogger",
    "L1LiveReverseInteropStore",
    "LoadObject",
    "adsCreateStoreThunkSelector",
    "adsUEditorSlowSelectorsLogging",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = (s = o("AdsInsightsQueryFieldUtil")).normalizeFields(
        s.toAPIFieldsMap(Object.keys(r("AdsAdgroupFieldSetMap").all_cheap)),
      ),
      c = s.normalizeFields(
        s.toAPIFieldsMap(
          r("AdsAdgroupLiveStoreDataFields.experimental").cheapFields,
          !0,
        ),
      ),
      d = (function (e) {
        function t() {
          for (var t, n = arguments.length, o = new Array(n), a = 0; a < n; a++)
            o[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(o)) || this),
            (t.getSelector = r("adsCreateStoreThunkSelector")(
              babelHelpers.assertThisInitialized(t),
              function (e) {
                return t.get(e);
              },
            )),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getByFields = function (n, a, i) {
            var t;
            return (
              (t = r("observeRuntimeType"))(
                n,
                "AdsAdgroupCombinedStore.getByFields.id",
              ),
              t(a, "AdsAdgroupCombinedStore.getByFields.fieldsMap"),
              t(i, "AdsAdgroupCombinedStore.getByFields.module"),
              o("AdsObjectIDLevelRegistry").checkIDLevel(
                n,
                r("AdsObjectTypes").ADGROUP,
                "AdsAdgroupCombinedStore",
              ),
              t(
                e.prototype.getByFields.call(this, n, a, i),
                "AdsAdgroupCombinedStore.getByFields.return",
              )
            );
          }),
          (n.getCachedByFields = function (n, a) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsAdgroupCombinedStore.getCachedByFields.id",
              ),
              r("observeRuntimeType")(
                a,
                "AdsAdgroupCombinedStore.getCachedByFields.fieldsMap",
              ),
              o("AdsObjectIDLevelRegistry").checkIDLevel(
                n,
                r("AdsObjectTypes").ADGROUP,
                "AdsAdgroupCombinedStore",
              ),
              r("observeRuntimeType")(
                e.prototype.getCachedByFields.call(this, n, a),
                "AdsAdgroupCombinedStore.getCachedByFields.return",
              )
            );
          }),
          (n.getCachedByFieldsWithStrongID = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "AdsAdgroupCombinedStore.getCachedByFieldsWithStrongID.id",
            ),
              r("observeRuntimeType")(
                n,
                "AdsAdgroupCombinedStore.getCachedByFieldsWithStrongID.fieldsMap",
              ));
            var e = t.fbid,
              a = t.type;
            if (
              typeof e != "string" ||
              e === "" ||
              a !== r("AdsObjectTypes").ADGROUP
            ) {
              var l = (function (e) {
                {
                  var t = e;
                  if (typeof t != "string")
                    return o("AdsStrongIDRejectionLogger")
                      .StrongIDRejectionReason.InvalidFBIDType;
                }
                return e === ""
                  ? o("AdsStrongIDRejectionLogger").StrongIDRejectionReason
                      .EmptyFBID
                  : o("AdsStrongIDRejectionLogger").StrongIDRejectionReason
                      .WrongLevel;
              })(e);
              return (
                o("AdsStrongIDRejectionLogger").logStrongIDRejection(
                  o("AdsStrongIDRejectionLogger").StrongIDReadAPI
                    .AdCachedFields,
                  l,
                ),
                r("observeRuntimeType")(
                  r("LoadObject").empty({ creatorModuleID: i.id }),
                  "AdsAdgroupCombinedStore.getCachedByFieldsWithStrongID.return",
                )
              );
            }
            return r("observeRuntimeType")(
              this.getCachedByFields(e, n),
              "AdsAdgroupCombinedStore.getCachedByFieldsWithStrongID.return",
            );
          }),
          (n.getSingleField = function (n, a) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsAdgroupCombinedStore.getSingleField.id",
              ),
              r("observeRuntimeType")(
                a,
                "AdsAdgroupCombinedStore.getSingleField.field",
              ),
              o("AdsObjectIDLevelRegistry").checkIDLevel(
                n,
                r("AdsObjectTypes").ADGROUP,
                "AdsAdgroupCombinedStore",
              ),
              r("observeRuntimeType")(
                e.prototype.getSingleField.call(this, n, a),
                "AdsAdgroupCombinedStore.getSingleField.return",
              )
            );
          }),
          (n.getCachedSingleField = function (n, a) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsAdgroupCombinedStore.getCachedSingleField.id",
              ),
              r("observeRuntimeType")(
                a,
                "AdsAdgroupCombinedStore.getCachedSingleField.field",
              ),
              o("AdsObjectIDLevelRegistry").checkIDLevel(
                n,
                r("AdsObjectTypes").ADGROUP,
                "AdsAdgroupCombinedStore",
              ),
              r("observeRuntimeType")(
                e.prototype.getCachedSingleField.call(this, n, a),
                "AdsAdgroupCombinedStore.getCachedSingleField.return",
              )
            );
          }),
          (n.getAllByFields = function (n, a, i) {
            var t;
            return (
              (t = r("observeRuntimeType"))(
                n,
                "AdsAdgroupCombinedStore.getAllByFields.ids",
              ),
              t(a, "AdsAdgroupCombinedStore.getAllByFields.fieldsMap"),
              t(i, "AdsAdgroupCombinedStore.getAllByFields.module"),
              t(
                o(
                  "adsUEditorSlowSelectorsLogging",
                ).checkAndLogAdgroupStoreOverfetching(
                  e.prototype.getAllByFields.call(this, n, a, i),
                ),
                "AdsAdgroupCombinedStore.getAllByFields.return",
              )
            );
          }),
          (n.__getStores = function () {
            return r("observeRuntimeType")(
              [r("AdsAdgroupDraftFragmentStore"), this.__getLiveTableStore()],
              "AdsAdgroupCombinedStore.__getStores.return",
            );
          }),
          (n.__getDraftFragmentStore = function () {
            return r("observeRuntimeType")(
              r("AdsAdgroupDraftFragmentStore"),
              "AdsAdgroupCombinedStore.__getDraftFragmentStore.return",
            );
          }),
          (n.__getLiveTableStore = function () {
            return r("L1LiveReverseInteropStore");
          }),
          (n.__getLiveFieldGranularStore = function () {
            return r("observeRuntimeType")(
              r("L1LiveReverseInteropStore"),
              "AdsAdgroupCombinedStore.__getLiveFieldGranularStore.return",
            );
          }),
          (n.__createRecord = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsAdgroupCombinedStore.__createRecord.data",
              ),
              new (r("AdsAPIAdgroupRecord"))(t)
            );
          }),
          (n.__getAllFields = function () {
            return r("observeRuntimeType")(
              u,
              "AdsAdgroupCombinedStore.__getAllFields.return",
            );
          }),
          (n.__getAllLiveFields = function () {
            return r("observeRuntimeType")(
              c,
              "AdsAdgroupCombinedStore.__getAllLiveFields.return",
            );
          }),
          (n.__getLevel = function () {
            return "adgroup";
          }),
          t
        );
      })(r("AdsPEBaseFieldGranularCombinedTableStore"));
    d.__moduleID = i.id;
    var m = new d(e || (e = r("AdsDataAtom")));
    l.default = m;
  },
  98,
);
