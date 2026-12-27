__d(
  "SignalsAccordion.behavior",
  [
    "AdsPixelAnimations",
    "SignalsBehaviorUtil",
    "SignalsEasings",
    "SignalsTweening",
    "Style",
    "err",
    "getVendorPrefixedName",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 200,
      s = {
        CONTENT_CLIP: o("SignalsEasings").easeInOut,
        CONTENT_FADE_IN: o("SignalsEasings").easeOut,
        CONTENT_FADE_OUT: o("SignalsEasings").easeIn,
      };
    function u(e) {
      var t = e.target,
        n = g(t),
        o = n.body,
        a = n.bodyWrapper,
        i = n.chevron;
      if (
        (o.style.removeProperty("height"),
        o.style.removeProperty("opacity"),
        a.style.removeProperty("bottom"),
        i)
      ) {
        var l = r("getVendorPrefixedName")("transform");
        i.style.removeProperty(l);
      }
    }
    function c(e, t, n) {
      return function (a, i) {
        var l = a.chevron,
          s = o("SignalsBehaviorUtil").scale(0, e, i),
          u = o("SignalsBehaviorUtil").scale(0, t, i),
          c = o("SignalsBehaviorUtil").scale(0, n, i),
          d = r("getVendorPrefixedName")("transform");
        if (d) {
          var m =
            "rotateZ(" +
            c +
            "deg) translateX(" +
            s +
            "px) translateY(" +
            u +
            "px)";
          r("Style").set(l, d, m);
        }
      };
    }
    function d(e) {
      return Array.prototype.reduce.call(
        e.childNodes,
        function (e, t) {
          return (
            e +
            (t.nodeType === Node.TEXT_NODE
              ? o("AdsPixelAnimations").measureWholeHeight(t.parentNode).whole
              : o("AdsPixelAnimations").measureWholeHeight(t).whole)
          );
        },
        0,
      );
    }
    function m(e, t) {
      var n = e.body,
        a = e.bodyContentHeight,
        i = s.CONTENT_CLIP(t),
        l = o("SignalsBehaviorUtil").scale(0, a, i);
      r("Style").set(n, "height", l + "px");
    }
    function p(e, t) {
      var n = e.body,
        a = e.bodyContentHeight,
        i = e.bodyWrapper,
        l = e.doMoveContentUpWithClip,
        u = s.CONTENT_CLIP(t),
        c = o("SignalsBehaviorUtil").scale(a, 0, u);
      (r("Style").set(n, "height", c + "px"),
        l && r("Style").set(i, "bottom", a - c + "px"));
    }
    function _(e, t) {
      var n = e.body,
        o = s.CONTENT_FADE_IN(t);
      r("Style").set(n, "opacity", o);
    }
    function f(e, t) {
      var n = e.body,
        o = 1 - s.CONTENT_FADE_OUT(t);
      r("Style").set(n, "opacity", o);
    }
    function g(e, t, n) {
      if (!e.refs.body) throw r("err")("body ref not found");
      if (!e.refs.wrapper) throw r("err")("wrapper ref not found");
      var o = e.refs.body,
        a = e.refs.wrapper,
        i = d(o);
      return {
        body: o,
        bodyContentHeight: i,
        bodyWrapper: a,
        chevron: e.refs.chevron ? e.refs.chevron : null,
        doMoveContentUpWithClip:
          !!n && (n.selectedIndex || -1) < (n.index || -1),
      };
    }
    function h(e, t) {
      return !e.selected && !!t && !!t.selected;
    }
    function y(e, t) {
      return !!e.selected && !!t && !t.selected;
    }
    function C(t, n) {
      return [
        r("SignalsTweening")(
          {
            animationChainDone: u,
            cancelAnimations: ["accordion_close", "accordion_open"],
            delayProps: !0,
            name: "accordion_open",
            trigger: h,
          },
          t,
          e,
          g,
        ),
        r("SignalsTweening")(
          {
            animationChainDone: u,
            cancelAnimations: ["accordion_close", "accordion_open"],
            delayProps: !0,
            name: "accordion_close",
            trigger: y,
          },
          n,
          e,
          g,
        ),
      ];
    }
    ((l.makeChevronFrame = c),
      (l.clipOpenFrame = m),
      (l.clipCloseFrame = p),
      (l.opacityOpenFrame = _),
      (l.opacityCloseFrame = f),
      (l.accordionBehavior = C));
  },
  98,
);
