__d(
  "PositionEnum",
  ["$InternalEnum", "prop-types"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
        ABOVE: "above",
        BELOW: "below",
        LEFT: "left",
        RIGHT: "right",
      }),
      s = [e.ABOVE, e.BELOW, e.LEFT, e.RIGHT],
      u = { above: "above", below: "below", left: "left", right: "right" };
    function c(t) {
      switch (t) {
        case e.ABOVE:
          return u.above;
        case e.BELOW:
          return u.below;
        case e.LEFT:
          return u.left;
        case e.RIGHT:
          return u.right;
      }
    }
    var d = s.map(c),
      m = r("prop-types").oneOf(d),
      p = babelHelpers.extends({}, u, { propType: m }),
      _ = p;
    l.default = _;
  },
  98,
);
