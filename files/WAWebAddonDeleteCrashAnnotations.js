__d(
  "WAWebAddonDeleteCrashAnnotations",
  [
    "WAWebAICrashAnnotationGate",
    "WAWebLogForCrash",
    "WAWebSafeCrashAnnotation",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 8,
      s = new Set(),
      u = null,
      c = !1;
    function d(t) {
      return o("WAWebAICrashAnnotationGate").runAICrashAnnotation(
        "wa:addonDel",
        function () {
          if (s.size >= e) return null;
          var n = self.performance.now(),
            r = { value: { n: t, t: Math.round(n / 1e3) }, startMs: n };
          return (s.add(r), p(), r);
        },
      );
    }
    function m(e) {
      o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
        "wa:addonDel",
        function () {
          var t;
          if (!(e == null || !s.delete(e))) {
            var n = Math.round(self.performance.now() - e.startMs),
              r = u;
            ((r == null || n > ((t = r.ms) != null ? t : 0)) &&
              (u = { n: e.value.n, ms: n }),
              p());
          }
        },
      );
    }
    function p() {
      if (!c) {
        c = !0;
        var e = o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
          "wa:addonDel",
          function () {
            return (
              o("WAWebLogForCrash").onLogForCrashReady(function () {
                ((c = !1),
                  o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
                    "wa:addonDel",
                    function () {
                      var e;
                      return o("WAWebLogForCrash").logForCrash(
                        "wa:addonDel",
                        JSON.stringify({
                          cur:
                            (e = Array.from(s).at(-1)) == null
                              ? void 0
                              : e.value,
                          max: u != null ? u : void 0,
                        }),
                      );
                    },
                  ));
              }),
              !0
            );
          },
        );
        e !== !0 && (c = !1);
      }
    }
    ((l.annotateCrashWithAddonDeleteStart = d),
      (l.annotateCrashWithAddonDeleteEnd = m));
  },
  98,
);
