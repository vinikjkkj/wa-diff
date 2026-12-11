__d(
  "SUZ",
  ["ExecutionEnvironment", "Run", "SUZConfig"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = /^[\w-]{1,4128}$/,
      u = "/rsrc.php/v4/y4/r/Q6ZM05aNgdj.js",
      c = !1,
      d = null;
    function m() {
      return (
        c ||
          ((c = !0),
          r("SUZConfig").enabled &&
            (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
            typeof window.requestIdleCallback == "function" &&
            o("Run").onAfterLoad(function () {
              window.requestIdleCallback(p);
            })),
        d
      );
    }
    function p() {
      var e;
      (e = _(u)) == null ||
        e.addEventListener(
          "suz",
          function (e) {
            var t = e instanceof CustomEvent ? e.detail : null;
            typeof t == "string" && s.test(t) && (d = t);
          },
          { once: !0 },
        );
    }
    function _(e, t) {
      var n = document.head,
        r = document.querySelector('script[src*="/rsrc.php/"]');
      if (n == null || !(r instanceof HTMLScriptElement)) return null;
      var o = document.createElement("script");
      return (
        (o.src = new URL(e, r.src).href),
        (o.async = !0),
        (o.crossOrigin = "anonymous"),
        (o.onload = function () {
          (o.remove(), t == null || t(!0));
        }),
        (o.onerror = function () {
          (o.remove(), t == null || t(!1));
        }),
        n.appendChild(o),
        o
      );
    }
    ((l.getHeader = m), (l.injectScript = _));
  },
  98,
);
