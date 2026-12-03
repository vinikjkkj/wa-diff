__d(
  "AdsUEditorAdgroupAppProductPageIdsMutators",
  ["AdsAdgroupRecordAccessors", "AdsAssetFeedUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = (t = e.creative) == null ? void 0 : t.asset_feed_spec;
      return (
        (n == null ? void 0 : n.app_product_page_id) != null &&
        o("AdsAssetFeedUtils").getAssetFeedValueKeyCount(n) === 1
      );
    }
    function s(e) {
      var t;
      return (t = e.creative) == null || (t = t.asset_feed_spec) == null
        ? void 0
        : t.app_product_page_id;
    }
    function u(e, t) {
      if (t == null) return e;
      var n = e;
      return (
        (n = r(
          "AdsAdgroupRecordAccessors",
        ).creative.asset_feed_spec.app_product_page_id.set(t, n)),
        n
      );
    }
    ((l.isAdgroupUsingOnlyAppProductPageId = e),
      (l.getAppProductPageIdSpecField = s),
      (l.updateAppProductPageIdSpecField = u));
  },
  98,
);
