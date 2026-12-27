__d(
  "AdsAppStore",
  [
    "AdsAppBatchLoadErrorDataActionFlux",
    "AdsAppBatchLoadedDataActionFlux",
    "AdsAppDataManager",
    "AdsBaseDataStore_LEGACY",
    "AdsLoadStateUtils_LEGACY",
    "AdsLoadState_LEGACY",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getDataManager = function () {
            return r("AdsAppDataManager");
          }),
          (n.getAllLoadObjects = function (t) {
            var e = this.getAll(t),
              n = new Map();
            for (var r of e) {
              var a = r[0],
                i = r[1];
              n.set(a, o("AdsLoadStateUtils_LEGACY").toLoadObject(i));
            }
            return n;
          }),
          (n.__getActionTypes = function () {
            return [
              o("AdsAppBatchLoadErrorDataActionFlux").actionType,
              o("AdsAppBatchLoadedDataActionFlux").actionType,
            ];
          }),
          (n.__onDispatch = function (t) {
            var e = t.action;
            switch (e.actionType) {
              case o("AdsAppBatchLoadedDataActionFlux").actionType:
                this.__handleData(e.apps, r("AdsLoadState_LEGACY").LOADED);
                break;
              case o("AdsAppBatchLoadErrorDataActionFlux").actionType:
                this.__handleData(e.errors, r("AdsLoadState_LEGACY").ERROR);
                break;
            }
          }),
          t
        );
      })(r("AdsBaseDataStore_LEGACY")),
      s = new e();
    l.default = s;
  },
  98,
);
