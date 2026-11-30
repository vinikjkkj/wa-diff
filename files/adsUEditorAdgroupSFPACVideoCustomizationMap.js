__d(
  "adsUEditorAdgroupSFPACVideoCustomizationMap",
  ["AdsVideoEnhancementUtils", "first", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var a = r("immutable")
        .Map()
        .withMutations(function (r) {
          for (var a of Object.keys(n != null ? n : {}))
            if (!e.has(a)) {
              var i = o("AdsVideoEnhancementUtils").getAdoptedPaddedVideo(
                a,
                n,
                t,
              );
              i != null &&
                r.set(a, {
                  videoID: i.videoID,
                  videoThumbnailURI: i.thumbnailURL,
                });
            }
        });
      return e
        .map(function (e, a) {
          var i,
            l = e.type === "video" ? e : null;
          if (l == null) return null;
          var s = o("AdsVideoEnhancementUtils").getAdoptedPaddedVideo(a, n, t);
          if (s != null)
            return { videoID: s.videoID, videoThumbnailURI: s.thumbnailURL };
          var u = e.crops != null && r("first")(Object.values(e.crops)) != null;
          return u
            ? null
            : {
                videoID: l.id,
                videoThumbnailURI:
                  (i = l.asset) == null || (i = i.preferredThumbnail) == null
                    ? void 0
                    : i.uri,
              };
        })
        .filter(Boolean)
        .merge(a);
    }
    l.default = e;
  },
  98,
);
