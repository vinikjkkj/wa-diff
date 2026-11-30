__d(
  "adsVideoPaddingClientAction",
  [],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map([["RATIO_9_16", "FULLSCREEN_VERTICAL"]]);
    function s(t) {
      return e.has(t.aspect_ratio)
        ? t.video_id == null || t.video_id === ""
          ? "refused_no_video_id"
          : t.status === "SUCCESS"
            ? "kept_ready"
            : t.status === "PROCESSING"
              ? "kept_encoding"
              : (t.status === "ERROR" || t.status === "INELIGIBLE",
                "refused_status")
        : "dropped_unknown_ratio";
    }
    ((l.ASPECT_RATIO_BY_VIDEO_RATIO = e), (l.getVideoPaddingClientAction = s));
  },
  98,
);
