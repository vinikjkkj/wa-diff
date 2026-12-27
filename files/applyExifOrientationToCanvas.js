__d(
  "applyExifOrientationToCanvas",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t, n, r) {
      var o = r.height,
        a = r.width;
      switch (
        (n > 4 &&
          ((e.width = o),
          (e.height = a),
          (e.style.width = o + "px"),
          (e.style.height = a + "px")),
        n)
      ) {
        case 2:
          (t.translate(a, 0), t.scale(-1, 1));
          break;
        case 3:
          (t.translate(a, o), t.rotate(Math.PI));
          break;
        case 4:
          (t.translate(0, o), t.scale(1, -1));
          break;
        case 5:
          (t.rotate(0.5 * Math.PI), t.scale(1, -1));
          break;
        case 6:
          (t.rotate(0.5 * Math.PI), t.translate(0, -o));
          break;
        case 7:
          (t.rotate(0.5 * Math.PI), t.translate(a, -o), t.scale(-1, 1));
          break;
        case 8:
          (t.rotate(-0.5 * Math.PI), t.translate(-a, 0));
          break;
      }
      return t;
    }
    i.default = e;
  },
  66,
);
