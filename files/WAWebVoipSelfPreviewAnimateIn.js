__d(
  "WAWebVoipSelfPreviewAnimateIn",
  ["Promise", "WAWebNoop", "WAWebVelocityAnimate"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 350,
      u = 0.8;
    function c(t) {
      var o = t.delay,
        a = t.ownerWindow;
      if (
        (a.matchMedia == null
          ? void 0
          : a.matchMedia("(prefers-reduced-motion: reduce)").matches) === !0
      )
        return null;
      var i = new Set(),
        l = { elements: [], micMutedIndicators: [] },
        c = null,
        m = !1,
        p = function (o, a) {
          var t = [];
          (o.elements.length > 0 &&
            t.push(
              r("WAWebVelocityAnimate")(
                o.elements,
                { opacity: [1, 0] },
                { duration: s, delay: a, easing: "easeInElastic" },
              ),
            ),
            o.micMutedIndicators.length > 0 &&
              t.push(
                r("WAWebVelocityAnimate")(
                  o.micMutedIndicators,
                  { opacity: [u, 0] },
                  { duration: s, delay: a, easing: "easeInElastic" },
                ),
              ),
            (e || (e = n("Promise")))
              .all(t)
              .then(function () {
                if (!m)
                  for (var e of [].concat(o.elements, o.micMutedIndicators))
                    e.style.removeProperty("opacity");
              })
              .catch(r("WAWebNoop")));
        },
        _ = function (t) {
          var e = t.elements,
            n = t.micMutedIndicator;
          if (!m) {
            var r = { elements: [], micMutedIndicators: [] };
            for (var u of e)
              u != null && !i.has(u) && (i.add(u), r.elements.push(u));
            if (
              (n != null &&
                !i.has(n) &&
                (i.add(n), r.micMutedIndicators.push(n)),
              !(r.elements.length === 0 && r.micMutedIndicators.length === 0))
            ) {
              var _ = c;
              if (_ != null) {
                var f = a.performance.now() - _;
                if (f >= o + s) return;
                (d(r), p(r, o - f));
                return;
              }
              (d(r),
                (l = {
                  elements: [].concat(l.elements, r.elements),
                  micMutedIndicators: [].concat(
                    l.micMutedIndicators,
                    r.micMutedIndicators,
                  ),
                }));
            }
          }
        },
        f = a.requestAnimationFrame(function (e) {
          if (!m) {
            c = e;
            var t = l;
            ((l = { elements: [], micMutedIndicators: [] }), p(t, o));
          }
        });
      return {
        cleanup: function () {
          ((m = !0),
            a.cancelAnimationFrame(f),
            c != null &&
              i.size > 0 &&
              r("WAWebVelocityAnimate")(Array.from(i), "stop"));
        },
        register: _,
      };
    }
    function d(e) {
      for (var t of [].concat(e.elements, e.micMutedIndicators))
        t.style.opacity = "0";
    }
    l.startSelfPreviewAnimateIn = c;
  },
  98,
);
