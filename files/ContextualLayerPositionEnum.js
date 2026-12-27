__d(
  "ContextualLayerPositionEnum",
  ["$InternalEnum", "prop-types"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
        ABOVE: "above",
        BELOW: "below",
        LEFT: "left",
        RIGHT: "right",
      }),
      s = [e.ABOVE, e.BELOW, e.LEFT, e.RIGHT];
    function u(t) {
      switch (t) {
        case e.ABOVE:
          return "above";
        case e.BELOW:
          return "below";
        case e.LEFT:
          return "left";
        case e.RIGHT:
          return "right";
      }
    }
    var c = s.map(u),
      d = r("prop-types").oneOf(c),
      m = {
        above: u(e.ABOVE),
        below: u(e.BELOW),
        left: u(e.LEFT),
        right: u(e.RIGHT),
        values: c,
        propType: d,
      },
      p = m;
    l.default = p;
  },
  98,
);
