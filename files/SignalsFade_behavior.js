__d(
  "SignalsFade.behavior",
  [
    "ReactDOM_DEPRECATED",
    "SignalsBehaviorUtil",
    "SignalsEasings",
    "SignalsTweening",
    "Style",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(e),
        r = n instanceof HTMLElement ? n : document.createElement("div"),
        a = r && r.style ? parseFloat(r.style.opacity) : null,
        i = isNaN(Number(a)) ? null : a;
      return { startOpacity: i, target: r };
    }
    function s(e, t) {
      var n = o("SignalsBehaviorUtil").scale(
        e.startOpacity == null ? 0 : e.startOpacity,
        1,
        o("SignalsEasings").easeOut(t),
      );
      r("Style").set(e.target, "opacity", n);
    }
    function u(e, t) {
      var n = o("SignalsBehaviorUtil").scale(
        e.startOpacity == null ? 1 : e.startOpacity,
        0,
        o("SignalsEasings").easeIn(t),
      );
      r("Style").set(e.target, "opacity", n);
    }
    function c(e) {
      var t = e.target,
        n = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(t);
      n && r("Style").set(n, "opacity", null);
    }
    function d(t) {
      var n = t.fadeInDuration,
        o = t.fadeInTrigger,
        a = t.fadeOutDuration,
        i = t.fadeOutTrigger,
        l = function (n, r, o) {
          return e(n, r);
        },
        d = r("SignalsTweening")(
          {
            animationChainDone: c,
            cancelAnimations: ["fade_hide"],
            name: "fade_show",
            trigger: o,
          },
          s,
          n,
          l,
        ),
        m = r("SignalsTweening")(
          {
            animationChainDone: c,
            cancelAnimations: ["fade_show"],
            delayProps: !0,
            name: "fade_hide",
            trigger: i,
          },
          u,
          a,
          l,
        );
      return [d, m];
    }
    l.default = d;
  },
  98,
);
