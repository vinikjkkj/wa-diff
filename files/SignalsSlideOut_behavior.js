__d(
  "SignalsSlideOut.behavior",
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
      doClean: !1,
      duration: e,
      getTransientProps: null,
      name: "slideOut",
      trigger: !1,
    };
    function d(e) {
      var t = babelHelpers.extends({}, c, e || {});
      return (
        t.trigger != null || s(0, 72),
        t.name || s(0, 73),
        t.duration || s(0, 73),
        t.doClean != null || s(0, 75),
        [
          r("SignalsTweening")(
            {
              animationChainDone: function (n) {
                var e = n.target,
                  r = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(e);
                if (r && (u(e), t.doClean)) {
                  var a = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(
                      e.refs.wrapper,
                    ),
                    i = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(
                      e.refs.content,
                    );
                  (a instanceof HTMLElement &&
                    (a.style.removeProperty("position"),
                    a.style.removeProperty("height"),
                    a.style.removeProperty("overflow"),
                    a.style.removeProperty("width")),
                    i instanceof HTMLElement &&
                      (i.style.removeProperty("position"),
                      i.style.removeProperty("width"),
                      i.style.removeProperty("height"),
                      i.style.removeProperty("top"),
                      i.style.removeProperty("left")));
                }
              },
              delayProps: !1,
              getTransientProps: t.getTransientProps,
              name: t.name,
              trigger: t.trigger,
            },
            function (e, t) {
              e.frameHeight(t);
            },
            t.duration,
            function (e, n, a) {
              (e.refs.wrapper || s(0, 76), e.refs.content || s(0, 77));
              var i = function (t) {
                  var e = t;
                  if (e != null && typeof e == "object") return e.anchor;
                },
                l = i(a) || i(n) || t.anchor,
                c = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(
                  e.refs.wrapper,
                ),
                d = o("ReactDOM_DEPRECATED").findDOMNode_DEPRECATED(
                  e.refs.content,
                );
              if (c instanceof HTMLElement && d instanceof HTMLElement) {
                var m,
                  p = o("AdsPixelAnimations").measureWholeHeight(d),
                  _ = o("AdsPixelAnimations").measureWholeWidth(d);
                ((m = r("Style")).set(c, "position", "relative"),
                  m.set(c, "overflow", "hidden"),
                  m.set(c, "height", p.whole + "px"),
                  m.set(c, "width", _.whole + "px"),
                  m.set(d, "position", "absolute"),
                  m.set(d, "top", "0"),
                  m.set(d, "left", "0"),
                  m.set(d, "width", _.offset + "px"),
                  m.set(d, "height", p.offset + "px"));
                var f = function (n) {
                  if (l === "right") {
                    var t = o("SignalsBehaviorUtil").scale(_.offset, 0, n);
                    r("Style").set(c, "width", t + "px");
                  } else {
                    var a = o("SignalsBehaviorUtil").scale(p.offset, 0, n);
                    (r("Style").set(c, "height", a + "px"),
                      l === "center" &&
                        r("Style").set(d, "top", -(p.whole - a) / 2 + "px"));
                  }
                  u(e);
                };
                return { frameHeight: f };
              }
              return { frameHeight: function (t) {} };
            },
            o("SignalsEasings").easeOut,
          ),
        ]
      );
    }
    l.default = d;
  },
  98,
);
