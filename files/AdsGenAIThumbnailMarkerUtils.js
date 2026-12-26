__d(
  "AdsGenAIThumbnailMarkerUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = ["videos"];
    function l(e) {
      return (
        e.get("source") == null && e.get("thumbnail_gen_ai_metadata") != null
      );
    }
    function s(t) {
      if (t == null || typeof t != "object") return !1;
      var n = t.videos,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e);
      return (
        Object.values(r).every(function (e) {
          return e == null;
        }) &&
        Array.isArray(n) &&
        n.length > 0 &&
        n.every(function (e) {
          return (
            e != null &&
            typeof e == "object" &&
            e.source == null &&
            e.thumbnail_gen_ai_metadata != null
          );
        })
      );
    }
    function u(e, t) {
      if (t == null || e == null || typeof e != "object") return null;
      var n = e.videos;
      if (!Array.isArray(n)) return null;
      for (var r of n)
        if (
          r != null &&
          typeof r == "object" &&
          r.video_id === t &&
          r.source == null
        ) {
          var o = r.thumbnail_gen_ai_metadata;
          if (o != null && typeof o == "object" && o.image_variation_id != null)
            return String(o.image_variation_id);
        }
      return null;
    }
    ((i.isGenAIThumbnailMarkerRow = l),
      (i.isOnlyGenAIThumbnailMarkers = s),
      (i.getGenAIThumbnailMarkerVariationID = u));
  },
  66,
);
