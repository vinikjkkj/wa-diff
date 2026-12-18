__d(
  "getMAIBAAddedMediaReason",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t = e == null ? "media" : e ? "video" : "image";
      return String(
        s._(/*BTDS*/ "", [
          s._enum(t, { image: "image", media: "media", video: "video" }),
        ]),
      );
    }
    l.default = e;
  },
  226,
);
