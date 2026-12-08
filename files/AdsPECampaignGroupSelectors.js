__d(
  "AdsPECampaignGroupSelectors",
  [
    "AdsCampaignGroupCombinedStore",
    "AdsObjectTypes",
    "LoadObject",
    "adsCreateSelector",
    "adsCreateStoreThunkSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(e, t, n) {
      return r("AdsCampaignGroupCombinedStore").getByFields(e, t, i.id);
    }
    function c(e, t, n) {
      return r("AdsCampaignGroupCombinedStore").getCachedByFields(e, t, i.id);
    }
    function d(e, t, n) {
      return r("AdsCampaignGroupCombinedStore").getAllByFields(e, t, i.id);
    }
    var m = (e = r("adsCreateStoreThunkSelector"))(
        (s = r("AdsCampaignGroupCombinedStore")),
        s.getCachedObject.bind(s),
      ),
      p = e(s, s.getCachedRecord.bind(s)),
      _ = e(s, s.getObject.bind(s)),
      f = e(s, s.getRecord.bind(s)),
      g = r("adsCreateSelector")(
        [f],
        function (t) {
          return function (e) {
            return e.fbid == null ||
              e.type !== r("AdsObjectTypes").CAMPAIGN_GROUP
              ? r("LoadObject").empty({ creatorModuleID: i.id })
              : t(e.fbid);
          };
        },
        { name: i.id + ".getRecordStrongIDSelector" },
      ),
      h = e(s, function (e) {
        return r("AdsCampaignGroupCombinedStore").getRecordWithStrongID(e);
      }),
      y = e(s, s.getAllObjects.bind(s)),
      C = e(s, s.getAllCachedObjects.bind(s)),
      b = e(s, s.getAllRecords.bind(s)),
      v = e(s, u),
      S = e(s, c),
      R = r("adsCreateSelector")(
        [S],
        function (t) {
          return function (e, n, o) {
            return e.fbid == null ||
              e.type !== r("AdsObjectTypes").CAMPAIGN_GROUP
              ? r("LoadObject").empty({ creatorModuleID: i.id })
              : t(e.fbid, n, o);
          };
        },
        { name: i.id + ".getCachedByFieldsStrongIDSelector" },
      ),
      L = e(s, function (e, t) {
        return r("AdsCampaignGroupCombinedStore").getCachedByFieldsWithStrongID(
          e,
          t,
        );
      }),
      E = e(s, d),
      k = e(s, s.getAllCachedByFields.bind(s));
    ((l.getCachedSelector = m),
      (l.getCachedRecordSelector = p),
      (l.getSelector = _),
      (l.getRecordSelector = f),
      (l.getRecordStrongIDSelector = g),
      (l.getRecordWithStrongIDSelector = h),
      (l.getAllSelector = y),
      (l.getAllCachedSelector = C),
      (l.getAllRecordsSelector = b),
      (l.getByFieldsSelector = v),
      (l.getCachedByFieldsSelector = S),
      (l.getCachedByFieldsStrongIDSelector = R),
      (l.getCachedByFieldsWithStrongIDSelector = L),
      (l.getAllByFieldsSelector = E),
      (l.getAllCachedByFieldsSelector = k));
  },
  98,
);
