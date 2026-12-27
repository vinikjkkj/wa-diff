__d(
  "SignalsPop.behavior",
  [
    "invariant",
    "ReactDOM_DEPRECATED",
    "SignalsBehaviorUtil",
    "SignalsEasings",
    "SignalsTweening",
    "Style",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 400,
      u = 420,
      c = 20.17,
      d = { duration: e, friction: c, runOnMount: !0, tension: u, trigger: !0 };
    function m(e) {
      (e.duration || s(0, 2994),
        e.friction > 0 || s(0, 2995),
        e.tension > 0 || s(0, 2996));
    }
    function p(e) {
      var t = babelHelpers.extends({}, d, e);
      m(t);
      function n(e, n, r) {
        t.duration || s(0, 73);
        var a = o("SignalsBehaviorUtil").resolveDuration(t.duration, n, r),
          i = o("SignalsEasings").spring(t.tension, t.friction, a),
          l = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(e);
        return { easing: i, target: l };
      }
      return [
        r("SignalsTweening")(
          { name: "pop", runOnMount: t.runOnMount, trigger: t.trigger },
          function (e, t, n) {
            if (n) {
              r("Style").set(e.target, "transform", null);
              return;
            }
            var o = e.easing(t);
            r("Style").set(e.target, "transform", "scale(" + o + ")");
          },
          t.duration,
          n,
        ),
      ];
    }
    l.default = p;
  },
  98,
);
