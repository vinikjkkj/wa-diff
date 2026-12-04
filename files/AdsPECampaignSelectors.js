__d(
  "AdsPECampaignSelectors",
  [
    "AdsCampaignCombinedStore",
    "AdsObjectTypes",
    "LoadObject",
    "adsCreateSelector",
    "adsCreateStoreThunkSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = (e = r("adsCreateStoreThunkSelector"))(
        (s = r("AdsCampaignCombinedStore")),
        function (e) {
          return r("AdsCampaignCombinedStore").getCachedObject(e);
        },
      ),
      c = e(s, function (e) {
        return r("AdsCampaignCombinedStore").getCachedObjectWithStrongID(e);
      }),
      d = e(s, function (e) {
        return r("AdsCampaignCombinedStore").getCachedRecord(e);
      }),
      m = e(s, function (e) {
        return r("AdsCampaignCombinedStore").getObject(e);
      }),
      p = e(s, function (e) {
        return r("AdsCampaignCombinedStore").getRecord(e);
      }),
      _ = e(s, function (e) {
        return r("AdsCampaignCombinedStore").getAllObjects(e);
      }),
      f = e(s, function (e) {
        return r("AdsCampaignCombinedStore").getAllCachedObjects(e);
      }),
      g = e(s, function (e, t) {
        return r("AdsCampaignCombinedStore").getAllRecords(e, t);
      }),
      h = e(s, function (e, t) {
        return r("AdsCampaignCombinedStore").getByFields(e, t, i.id);
      }),
      y = e(s, s.getCachedByFields.bind(s)),
      C = r("adsCreateSelector")(
        [y],
        function (t) {
          return function (e, n, o) {
            return e.fbid == null || e.type !== r("AdsObjectTypes").CAMPAIGN
              ? r("LoadObject").empty({ creatorModuleID: i.id })
              : t(e.fbid, n, o);
          };
        },
        { name: i.id + ".getCachedByFieldsStrongIDSelector" },
      ),
      b = e(s, function (e, t) {
        return r("AdsCampaignCombinedStore").getCachedByFieldsWithStrongID(
          e,
          t,
        );
      }),
      v = e(s, function (e, t) {
        return r("AdsCampaignCombinedStore").getAllByFields(e, t, i.id);
      });
    ((l.getCachedSelector = u),
      (l.getCachedWithStrongIDSelector = c),
      (l.getCachedRecordSelector = d),
      (l.getSelector = m),
      (l.getRecordSelector = p),
      (l.getAllSelector = _),
      (l.getAllCachedSelector = f),
      (l.getAllRecordsSelector = g),
      (l.getByFieldsSelector = h),
      (l.getCachedByFieldsSelector = y),
      (l.getCachedByFieldsStrongIDSelector = C),
      (l.getCachedByFieldsWithStrongIDSelector = b),
      (l.getAllByFieldsSelector = v));
  },
  98,
);
