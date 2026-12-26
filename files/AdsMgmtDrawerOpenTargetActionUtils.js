__d(
  "AdsMgmtDrawerOpenTargetActionUtils",
  ["AdsAdObjectIDUtils", "FBLogger", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return t !== "ad" && t !== "ad_set" && t !== "campaign"
        ? {}
        : r("gkx")("24808")
          ? {
              strongIDs: o("AdsAdObjectIDUtils").fromFBIDsAndAdObjectLevel(
                e,
                t,
              ),
            }
          : {};
    }
    function s(e, t) {
      if (e.objectLevel !== t) return [];
      var n = e.strongIDs;
      return n == null || !r("gkx")("1574")
        ? Array.from(e.ids)
        : n.every(function (e) {
              return o("AdsAdObjectIDUtils").isStrongAdObjectIDAtLevel(e, t);
            })
          ? n.map(function (e) {
              return e.fbid;
            })
          : (r("FBLogger")("ads_table_cell_mismatch").warn(
              "strong IDs invalid for drawer open target: expectedLevel=%s actualTypes=%s",
              t,
              n
                .map(function (e) {
                  return e.type;
                })
                .join(","),
            ),
            []);
    }
    ((l.getDrawerOpenTargetStrongIDPayload = e),
      (l.getDrawerOpenTargetIDs = s));
  },
  98,
);
