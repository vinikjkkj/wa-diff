__d(
  "SignalsCascadeIn.behavior",
  [
    "invariant",
    "ReactDOM_DEPRECATED",
    "SignalsBehaviorUtil",
    "SignalsEasings",
    "SignalsTweening",
    "Style",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 300,
      u = 20,
      c = "UP",
      d = {
        direction: c,
        distance: u,
        duration: e,
        easing: o("SignalsEasings").easeOut,
      };
    function m(e, t) {
      var n = e.axis,
        o = e.target;
      if (t !== 1) {
        var a = e.frameDistance(t);
        r("Style").set(o, "transform", "translate" + n + "(" + a + "px)");
      } else r("Style").set(o, "transform", null);
    }
    function p(e, t) {
      var n = babelHelpers.extends({}, d, e || {});
      (n.duration || s(0, 73),
        n.distance || s(0, 5736),
        n.direction || s(0, 5737),
        n.easing || s(0, 74));
      var a = n.direction === "UP" || n.direction === "RIGHT" ? 1 : -1,
        i = n.direction === "UP" || n.direction === "DOWN" ? "Y" : "X";
      return [
        r("SignalsTweening")(
          babelHelpers.extends({ name: "cascadeIn" }, t || {}, {
            runOnMount: !0,
          }),
          m,
          n.duration,
          function (e, t, l) {
            var u = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(e),
              c = o("SignalsBehaviorUtil").resolveDuration(n.distance, t, l),
              d = a * c,
              m = function (t) {
                return o("SignalsBehaviorUtil").scale(d, 0, t);
              };
            return (
              u instanceof HTMLElement || s(0, 20144),
              { axis: i, frameDistance: m, target: r("nullthrows")(u) }
            );
          },
          n.easing,
        ),
      ];
    }
    l.default = p;
  },
  98,
);
