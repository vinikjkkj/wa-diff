__d(
  "WAWebHatchFirstGrapheme",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = s();
    function l(t) {
      var n = t.trim();
      if (e == null) {
        var r;
        return (r = Array.from(n)[0]) != null ? r : "";
      }
      for (var o of e.segment(n)) {
        var a = o.segment;
        return a;
      }
      return "";
    }
    function s() {
      var e,
        t =
          (e = Object.getOwnPropertyDescriptor(Intl, "Segmenter")) == null
            ? void 0
            : e.value;
      return typeof t == "function"
        ? new t(void 0, { granularity: "grapheme" })
        : null;
    }
    i.getFirstGrapheme = l;
  },
  66,
);
