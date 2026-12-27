__d(
  "SignalsFadeOut.behavior",
  [
    "invariant",
    "ReactDOM_DEPRECATED",
    "SignalsEasings",
    "SignalsTweening",
    "Style",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
      doClean: !0,
      duration: 300,
      easing: o("SignalsEasings").easeIn,
      name: "fadeOut",
      trigger: !1,
    };
    function u(t, n) {
      var a = babelHelpers.extends({}, e, t || {});
      (a.name || s(0, 1539), a.duration || s(0, 73), a.easing || s(0, 74));
      var i = a.duration;
      return [
        r("SignalsTweening")(
          babelHelpers.extends({}, n || {}, {
            animationChainDone: function (t) {
              var e = t.target;
              if (a.doClean) {
                var n = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(e);
                if (!n) return;
                r("Style").set(n, "opacity", null);
              }
            },
            name: a.name,
            trigger: a.trigger,
          }),
          function (e, t) {
            r("Style").set(e, "opacity", 1 - t);
          },
          i,
          function (e) {
            return o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(e);
          },
          a.easing,
        ),
      ];
    }
    l.default = u;
  },
  98,
);
