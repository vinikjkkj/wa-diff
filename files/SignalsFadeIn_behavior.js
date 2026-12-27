__d(
  "SignalsFadeIn.behavior",
  [
    "invariant",
    "ReactDOM_DEPRECATED",
    "SignalsEasings",
    "SignalsTweening",
    "Style",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = { duration: 300, easing: o("SignalsEasings").easeOut };
    function u(t) {
      var n = babelHelpers.extends({}, e, t || {});
      (n.duration || s(0, 73), n.easing || s(0, 74));
      var a = n.duration;
      return [
        r("SignalsTweening").simple(
          { name: "fadeIn", runOnMount: !0 },
          function (e, t) {
            var n = null;
            try {
              n = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(e);
            } catch (e) {
              return;
            }
            t !== 1
              ? r("Style").set(n, "opacity", t)
              : r("Style").set(n, "opacity", null);
          },
          a,
          n.easing,
        ),
      ];
    }
    l.default = u;
  },
  98,
);
