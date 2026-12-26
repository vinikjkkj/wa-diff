__d(
  "AdsPEAdgroupAvailableIDStore",
  [
    "AdsAdObjectIDUtils",
    "AdsAdgroupDraftFragmentStore",
    "AdsPEAdgroupSortLiveSelectors",
    "AdsPEBaseAvailableIDStore",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.$AdsPEAdgroupAvailableIDStore$p_1 = new WeakMap()),
            (t.getAvailableStrongIDs = function () {
              var e = t.getAvailableIDs(),
                n = t.$AdsPEAdgroupAvailableIDStore$p_1.get(e);
              if (n != null) return n;
              var r = e.map(o("AdsAdObjectIDUtils").fromAdgroupFBID);
              return (t.$AdsPEAdgroupAvailableIDStore$p_1.set(e, r), r);
            }),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.__getAdLevel = function () {
            return "adgroup";
          }),
          (n.__getIDKey = function () {
            return "adgroupIDs";
          }),
          (n.__getObjectLevel = function () {
            return r("observeRuntimeType")(
              "ad",
              "AdsPEAdgroupAvailableIDStore.__getObjectLevel.return",
            );
          }),
          (n.__getDraftFragmentStore = function () {
            return r("observeRuntimeType")(
              r("AdsAdgroupDraftFragmentStore"),
              "AdsPEAdgroupAvailableIDStore.__getDraftFragmentStore.return",
            );
          }),
          (n.__getSortInfoSelector = function () {
            return r("observeRuntimeType")(
              o("AdsPEAdgroupSortLiveSelectors").getSortInfo,
              "AdsPEAdgroupAvailableIDStore.__getSortInfoSelector.return",
            );
          }),
          (n.__getCombinedErrorsForAdAccountSelector = function () {
            return null;
          }),
          (n.__handleDeletionStart = function (t) {
            (r("observeRuntimeType")(
              t,
              "AdsPEAdgroupAvailableIDStore.__handleDeletionStart.action",
            ),
              t.adgroupIDs && this.__updateDeletedIDList(t.adgroupIDs));
          }),
          t
        );
      })(r("AdsPEBaseAvailableIDStore")),
      s = new e();
    l.default = s;
  },
  98,
);
