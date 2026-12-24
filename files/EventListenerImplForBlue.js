__d(
  "EventListenerImplForBlue",
  ["Event", "TimeSlice", "emptyFunction", "setImmediateAcrossTransitions"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, o) {
      var a = r("TimeSlice").guard(n, "EventListener capture " + t);
      return e.addEventListener
        ? (e.addEventListener(t, a, o),
          {
            remove: function () {
              e.removeEventListener(t, a, o);
            },
          })
        : { remove: r("emptyFunction") };
    }
    var s = {
        listen: function (t, n, o) {
          return r("Event").listen(t, n, o);
        },
        capture: function (n, r, o) {
          return e(n, r, o, !0);
        },
        captureWithPassiveFlag: function (n, r, o, a) {
          return e(n, r, o, { passive: a, capture: !0 });
        },
        bubbleWithPassiveFlag: function (n, r, o, a) {
          return e(n, r, o, { passive: a, capture: !1 });
        },
        registerDefault: function (t, n) {
          var e,
            o = r("Event").listen(
              document.documentElement,
              t,
              a,
              r("Event").Priority._BUBBLE,
            );
          function a() {
            (i(),
              (e = r("Event").listen(document, t, n)),
              r("setImmediateAcrossTransitions")(i));
          }
          function i() {
            (e && e.remove(), (e = null));
          }
          return {
            remove: function () {
              (i(), o && o.remove(), (o = null));
            },
          };
        },
        suppress: function (t) {
          r("Event").kill(t);
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
