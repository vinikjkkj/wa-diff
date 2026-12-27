__d(
  "SignalsSlideIn.behavior",
  [
    "invariant",
    "AdsPixelAnimations",
    "ReactDOM_DEPRECATED",
    "SignalsBehaviorUtil",
    "SignalsEasings",
    "SignalsTweening",
    "Style",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 300;
    function u(e) {
      e.context &&
        e.context.heightChanged &&
        typeof e.context.heightChanged == "function" &&
        e.context.heightChanged();
    }
    var c = {
      anchor: "top",
      delayProps: !1,
      doClean: !0,
      duration: e,
      easing: o("SignalsEasings").easeOut,
      getTransientProps: null,
      name: "slideIn",
      runOnMount: !0,
      trigger: !0,
    };
    function d(e) {
      var t = babelHelpers.extends({}, c, e || {});
      return (
        t.name || s(0, 1539),
        t.duration || s(0, 73),
        t.easing || s(0, 74),
        [
          r("SignalsTweening")(
            {
              animationChainDone: function (n) {
                var e = n.target;
                u(e);
                var r = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(
                    e.refs.wrapper,
                  ),
                  a = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(
                    e.refs.content,
                  );
                t.doClean &&
                  r &&
                  a &&
                  (r.style.removeProperty("position"),
                  r.style.removeProperty("height"),
                  r.style.removeProperty("overflow"),
                  r.style.removeProperty("width"),
                  a.style.removeProperty("position"),
                  a.style.removeProperty("width"),
                  a.style.removeProperty("height"),
                  a.style.removeProperty("top"));
              },
              delayProps: t.delayProps,
              getTransientProps: t.getTransientProps,
              name: t.name,
              runOnMount: t.runOnMount,
              trigger: t.trigger,
            },
            function (e, t) {
              e.frameHeight(t);
            },
            t.duration,
            function (e, n, a) {
              (e.refs.wrapper || s(0, 76), e.refs.content || s(0, 77));
              var i = (a && a.anchor) || n.anchor || t.anchor,
                l = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(
                  e.refs.wrapper,
                ),
                c = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(
                  e.refs.content,
                );
              c instanceof HTMLElement || s(0, 1540);
              var d = o("AdsPixelAnimations").measureWholeWidth(c),
                m = o("AdsPixelAnimations").measureWholeHeight(c);
              (r("Style").set(l, "position", "relative"),
                r("Style").set(l, "overflow", "hidden"),
                r("Style").set(
                  l,
                  "height",
                  i === "right" ? m.offset + "px" : "0px",
                ),
                r("Style").set(
                  l,
                  "width",
                  i === "right" ? "0px" : d.offset + "px",
                ),
                r("Style").set(c, "position", "absolute"),
                r("Style").set(c, "width", d.offset + "px"),
                r("Style").set(c, "height", m.offset + "px"),
                r("Style").set(c, "top", "0"));
              var p = function (n) {
                if (i === "right") {
                  var t = o("SignalsBehaviorUtil").scale(0, d.offset, n);
                  r("Style").set(l, "width", t + "px");
                } else {
                  var a = o("SignalsBehaviorUtil").scale(0, m.offset, n);
                  (r("Style").set(l, "height", a + "px"),
                    i === "center" &&
                      r("Style").set(c, "top", -(m.offset - a) / 2 + "px"),
                    u(e));
                }
              };
              return { frameHeight: p };
            },
            t.easing,
          ),
        ]
      );
    }
    l.default = d;
  },
  98,
);
