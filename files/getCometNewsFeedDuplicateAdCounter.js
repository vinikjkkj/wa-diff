__d(
  "getCometNewsFeedDuplicateAdCounter",
  ["FBLogger", "LRUMap", "ODS", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = String(5),
      u = new (r("LRUMap"))({ limit: 100 });
    function c(e) {
      r("FBLogger")("comet_ads")
        .catching(r("getErrorSafe")(e))
        .warn("Failed to count a duplicate Comet feed ad");
    }
    function d(t) {
      (e || (e = o("ODS"))).bumpEntityKey(144, "feed_ads", t);
    }
    function m(e) {
      return e.getValue("min_gap_type_index_string") === s;
    }
    function p(e, t) {
      if (typeof e != "string") return null;
      var n = new Set();
      try {
        var r,
          o = (r = u.get(e)) != null ? r : new Set();
        (u.set(e, o),
          t.forEach(function (e, t) {
            e != null &&
              !o.has(t) &&
              (o.add(t), n.add(t), m(e) && d("comet_ads_tail_ad_received"));
          }));
      } catch (e) {
        return (c(e), null);
      }
      return function (e, t) {
        try {
          n.has(t) && m(e) && d("comet_ads_duplicate_ad_dropped");
        } catch (e) {
          c(e);
        }
      };
    }
    l.default = p;
  },
  98,
);
