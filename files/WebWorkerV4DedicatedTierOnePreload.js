__d(
  "WebWorkerV4DedicatedTierOnePreload",
  ["ConstUriUtils", "performanceNow"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Set(),
      u = null;
    function c(t, n) {
      var a = document.head;
      if (a != null) {
        var i = n.markup ? m() : new Set(),
          l = [],
          c = !1;
        for (var d of t) {
          var p,
            _ =
              (p = o("ConstUriUtils").getUri(d.src)) == null
                ? void 0
                : p.toString();
          if (
            !(_ == null || s.has(_)) &&
            (s.add(_), l.push(_), !i.has(d.src))
          ) {
            c = n.markup;
            var f = document.createElement("link");
            ((f.rel = "preload"),
              (f.as = "script"),
              (f.href = _),
              d.cors && (f.crossOrigin = "anonymous"),
              f.setAttribute("fetchpriority", n.highPriority ? "high" : "low"),
              a.appendChild(f));
          }
        }
        u == null &&
          l.length > 0 &&
          (u = {
            highPriority: n.highPriority,
            insertedAt: (e || (e = r("performanceNow")))(),
            markup: n.markup,
            markupFallback: c,
            srcs: l,
          });
      }
    }
    function d() {
      return u;
    }
    function m() {
      return new Set(
        Array.from(
          document.querySelectorAll('link[rel="preload"][as="script"]'),
          function (e) {
            var t;
            return (t = e.getAttribute("href")) != null ? t : "";
          },
        ),
      );
    }
    ((l.preloadTierOne = c), (l.getTierOnePreloadRecord = d));
  },
  98,
);
