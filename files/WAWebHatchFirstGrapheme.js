__d(
  "WAWebHatchFirstGrapheme",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = u(),
      l =
        /^(?:[\0- \x7F-\xA0\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u1680\u180E\u2000-\u200F\u2028-\u202F\u205F-\u2064\u2066-\u206F\u3000\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F])+/;
    function s(t) {
      var n = t.replace(l, "");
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
    function u() {
      var e,
        t =
          (e = Object.getOwnPropertyDescriptor(Intl, "Segmenter")) == null
            ? void 0
            : e.value;
      return typeof t == "function"
        ? new t(void 0, { granularity: "grapheme" })
        : null;
    }
    i.getFirstGrapheme = s;
  },
  66,
);
