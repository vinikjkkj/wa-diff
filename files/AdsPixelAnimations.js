__d(
  "AdsPixelAnimations",
  [
    "Animation",
    "DOMDimensions",
    "Promise",
    "SignalsIntegrationsCMSConstants",
    "Style",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      return new (e || (e = n("Promise")))(function (e) {
        return t.ondone(function () {
          return e(t.obj);
        });
      });
    }
    var u = function (t) {
        return {
          marginBottom: parseInt(r("Style").get(t, "margin-bottom"), 10),
          marginTop: parseInt(r("Style").get(t, "margin-top"), 10),
          offset: t.offsetHeight,
          whole:
            t.offsetHeight +
            o("DOMDimensions").measureElementBox(t, "height", !1, !1, !0),
        };
      },
      c = function (t) {
        return {
          marginLeft: parseInt(r("Style").get(t, "margin-left"), 10),
          marginRight: parseInt(r("Style").get(t, "margin-right"), 10),
          offset: t.offsetWidth,
          whole:
            t.offsetWidth +
            o("DOMDimensions").measureElementBox(t, "width", !1, !1, !0),
        };
      };
    function d(e, t, n) {
      return s(
        new (r("Animation"))(n)
          .from("opacity", 0)
          .to("opacity", 0)
          .duration(t || 0)
          .checkpoint()
          .from("opacity", 0)
          .from(
            "translateY",
            o("SignalsIntegrationsCMSConstants").CASCADE_DISTANCE,
          )
          .to("opacity", 1)
          .to("translateY", 0)
          .duration(e)
          .go(),
      );
    }
    function m(t, a) {
      for (
        var i =
            a instanceof HTMLElement
              ? a
              : r("nullthrows")(a.substepsRef.current),
          l = [],
          s = 0;
        s < i.childNodes.length;
        s++
      ) {
        var u = s * o("SignalsIntegrationsCMSConstants").CASCADE_DELAY_PER_ITEM;
        l.push(d(t, u, i.childNodes[s]));
      }
      return (e || (e = n("Promise"))).all(l);
    }
    ((l.measureWholeHeight = u),
      (l.measureWholeWidth = c),
      (l.cascadeChildrenIn = m));
  },
  98,
);
