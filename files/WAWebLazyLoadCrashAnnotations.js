__d(
  "WAWebLazyLoadCrashAnnotations",
  [
    "WAWebAICrashAnnotationGate",
    "WAWebLogForCrash",
    "WAWebSafeCrashAnnotation",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 9999,
      s = 40,
      u = 24,
      c = 0,
      d = 0,
      m = 0,
      p = 0,
      _ = "",
      f = "",
      g = 0,
      h = !1;
    function y(t, n, r) {
      o("WAWebAICrashAnnotationGate").runAICrashAnnotation(
        "wa:lazyFail",
        function () {
          var o = Math.round(self.performance.now() / 1e3);
          (c === 0 && (m = o),
            (c = Math.min(c + 1, e)),
            navigator.onLine === !1 && (d = Math.min(d + 1, e)),
            (p = o),
            (_ = t.slice(0, s)),
            (f = String(n.name).slice(0, u)),
            (g = Math.round(r)),
            C());
        },
      );
    }
    function C() {
      if (!h) {
        h = !0;
        var e = o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
          "wa:lazyFail",
          function () {
            return (
              o("WAWebLogForCrash").onLogForCrashReady(function () {
                ((h = !1),
                  o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
                    "wa:lazyFail",
                    function () {
                      return o("WAWebLogForCrash").logForCrash(
                        "wa:lazyFail",
                        JSON.stringify({
                          n: c,
                          o: d || void 0,
                          c: _,
                          e: f,
                          ms: g,
                          f: m,
                          l: p,
                        }),
                      );
                    },
                  ));
              }),
              !0
            );
          },
        );
        e !== !0 && (h = !1);
      }
    }
    l.annotateCrashWithLazyLoadFailure = y;
  },
  98,
);
