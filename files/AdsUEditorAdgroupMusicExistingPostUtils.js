__d(
  "AdsUEditorAdgroupMusicExistingPostUtils",
  ["gkx", "isTruthy"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      return e == null ? !1 : r("isTruthy")(t) ? c(e) : u(e, n);
    }
    function s(e, t) {
      var n, r;
      return (n = t
        ? e.type
        : (r = e.attachments) == null || (r = r.data[0]) == null
          ? void 0
          : r.type) != null
        ? n
        : "";
    }
    function u(e, t) {
      if (e == null) return !1;
      var n = s(e, !1);
      return t
        ? n === "share" ||
            ((n === "album" || n === "photo") && r("gkx")("12519"))
        : n === "photo";
    }
    function c(e) {
      if (e == null) return !1;
      var t = s(e, !0);
      return t === "photo";
    }
    ((l.isSupportedPostForMusic = e), (l.getByPathForFBIGPost = s));
  },
  98,
);
