__d(
  "KeyframesCanvasUtils",
  ["invariant", "KeyframesSchema"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["miter", "round", "bevel"];
    function u(e) {
      return (
        "rgba(" +
        Math.floor(e.red) +
        "," +
        Math.floor(e.green) +
        "," +
        Math.floor(e.blue) +
        "," +
        Math.floor(e.alpha) / 255 +
        ")"
      );
    }
    function c(e) {
      switch (e) {
        case o("KeyframesSchema").StrokeLineCap.Square:
          return "square";
        case o("KeyframesSchema").StrokeLineCap.Round:
          return "round";
        case o("KeyframesSchema").StrokeLineCap.Butt:
        default:
          return "butt";
      }
    }
    function d(e, t) {
      e.beginPath();
      for (var n of t)
        switch (n.type) {
          case o("KeyframesSchema").CommandType.MoveTo:
            e.moveTo(n.point.x, n.point.y);
            break;
          case o("KeyframesSchema").CommandType.CubicTo:
            ((n.control1 && n.control2) || s(0, 2935),
              e.bezierCurveTo(
                n.control1.x,
                n.control1.y,
                n.control2.x,
                n.control2.y,
                n.point.x,
                n.point.y,
              ));
            break;
          case o("KeyframesSchema").CommandType.QuadTo:
            (n.control1 || s(0, 2936),
              e.quadraticCurveTo(
                n.control1.x,
                n.control1.y,
                n.point.x,
                n.point.y,
              ));
            break;
          case o("KeyframesSchema").CommandType.LineTo:
            e.lineTo(n.point.x, n.point.y);
            break;
          default: {
            var r = new Error("Unrecognized path command " + n.type);
            throw (r.stack, r);
          }
        }
    }
    ((l.drawPath = d),
      (l.getCanvasStyle = u),
      (l.getCanvasLineCap = c),
      (l.LINE_JOINS = e));
  },
  98,
);
