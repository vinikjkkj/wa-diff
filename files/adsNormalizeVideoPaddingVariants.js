__d(
  "adsNormalizeVideoPaddingVariants",
  ["adsVideoPaddingClientAction", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e === "SUCCESS"
        ? "success"
        : e === "PROCESSING"
          ? "processing"
          : e === "INELIGIBLE"
            ? "ineligible"
            : "error";
    }
    function s(t, n) {
      var a = r("immutable").Map();
      for (var i of t) {
        var l,
          s,
          u,
          c = o("adsVideoPaddingClientAction").ASPECT_RATIO_BY_VIDEO_RATIO.get(
            i.aspect_ratio,
          ),
          d = i.variants[0];
        if (!(c == null || d == null)) {
          var m = e(d.status),
            p = (l = d.video_id) != null ? l : "",
            _ = (s = d.playable_url) != null ? s : "";
          a = a.set(
            c,
            n === "preview"
              ? {
                  previewPlayableURL: _,
                  previewStatus: m,
                  previewVideoID: p,
                  shouldDefaultOn: d.should_default_on,
                }
              : {
                  playableURL: _,
                  shouldDefaultOn: d.should_default_on,
                  status: m,
                  thumbnailURL: (u = d.thumbnail_url) != null ? u : "",
                  videoID: p,
                },
          );
        }
      }
      return a;
    }
    l.default = s;
  },
  98,
);
