__d(
  "AdsUEditorAdgroupPageSelectorsUtils",
  ["AdsBulkValueUtils", "AdsEmptyValue", "AdsUniformValue", "isFalsey"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return e instanceof r("AdsEmptyValue")
        ? r("AdsEmptyValue").instance()
        : o("AdsBulkValueUtils").aggregate(t);
    }
    function s(e, t) {
      var n = e instanceof r("AdsUniformValue") ? e.getValue() : null;
      return r("isFalsey")(n) ? null : t(n);
    }
    ((l.bulkPageLogic = e), (l.pageCreatingAdLogic = s));
  },
  98,
);
