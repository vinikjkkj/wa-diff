__d(
  "MAIBAAdObjectDisplayedName",
  ["formatjs-intl-segmenter"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 30,
      s = new (r("formatjs-intl-segmenter").Segmenter)(void 0, {
        granularity: "grapheme",
      });
    function u(t) {
      var n = Array.from(s.segment(t), function (e) {
        return e.segment;
      });
      return n.length <= e ? t : n.slice(0, e - 1).join("") + "\u2026";
    }
    ((l.MAX_DISPLAYED_AD_OBJECT_NAME_CHARS = e),
      (l.getDisplayedAdObjectName = u));
  },
  98,
);
