__d(
  "adsPECrepePackageConfigForAdObjectIDSelector",
  [
    "AdsAdObjectIDUtils",
    "AdsPEAdgroupSelectors",
    "AdsPECampaignSelectors",
    "AdsSelectionLevelSelectors",
    "adsCreateDynamicSelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsPECrepePackageConfigForCampaignGroupIDSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateDynamicSelector")(
        r("adsCreateSelector")(
          [
            r("adsCreateStoreSelector")(
              [],
              function (t) {
                var e = t.objectID;
                return e;
              },
              { name: i.id },
            ),
            r("adsCreateStoreSelector")(
              [],
              function (t) {
                var e = t.objectLevel;
                return e;
              },
              { name: i.id },
            ),
            r("adsCreateStoreSelector")(
              [],
              function (t) {
                var e = t.strongAdObjectID;
                return e;
              },
              { name: i.id },
            ),
            o("AdsSelectionLevelSelectors").adsEditorLevelSelector,
            r("adsPECrepePackageConfigForCampaignGroupIDSelector"),
            o("AdsPECampaignSelectors").getCachedByFieldsSelector,
            o("AdsPEAdgroupSelectors").getCachedByFieldsSelector,
            o("AdsPECampaignSelectors").getCachedByFieldsStrongIDSelector,
            o("AdsPEAdgroupSelectors").getCachedByFieldsStrongIDSelector,
          ],
          function (t, n, r, a, i, l, s, u, c) {
            var e, d, m, p;
            if (a == null) return null;
            var _ = n != null ? n : a,
              f;
            if (r != null)
              switch (_) {
                case "campaign":
                  o("AdsAdObjectIDUtils").isStrongAdObjectIDAtLevel(
                    r,
                    "campaign",
                  ) && (f = r.fbid);
                  break;
                case "ad_set":
                  f =
                    (e = u(r, { campaign_id: null }).getValue()) == null
                      ? void 0
                      : e.campaign_id;
                  break;
                case "ad":
                  f =
                    (d = c(r, { campaign_id: null }).getValue()) == null
                      ? void 0
                      : d.campaign_id;
                  break;
              }
            else if (t != null)
              switch (_) {
                case "campaign":
                  f = t;
                  break;
                case "ad_set":
                  f =
                    (m = l(t, { campaign_id: null }).getValue()) == null
                      ? void 0
                      : m.campaign_id;
                  break;
                case "ad":
                  f =
                    (p = s(t, { campaign_id: null }).getValue()) == null
                      ? void 0
                      : p.campaign_id;
                  break;
              }
            return f == null ? null : i(f);
          },
          { name: i.id },
        ),
      ),
      s = e;
    l.default = s;
  },
  98,
);
