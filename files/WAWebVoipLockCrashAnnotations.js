__d(
  "WAWebVoipLockCrashAnnotations",
  [
    "WAWebAICrashAnnotationGate",
    "WAWebLogForCrash",
    "WAWebSafeCrashAnnotation",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 8,
      s = new Map(),
      u = null,
      c = 0,
      d = !1;
    function m(t, n, r, a) {
      o("WAWebAICrashAnnotationGate").runAICrashAnnotation(
        "wa:voipLock",
        function () {
          if (r === "main" && (c++, !(s.size >= e))) {
            var o = self.performance.now();
            (s.set(t, {
              value: {
                s: n,
                a: a === "none" ? void 0 : a,
                t: Math.round(o / 1e3),
              },
              startMs: o,
            }),
              _());
          }
        },
      );
    }
    function p(e) {
      o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
        "wa:voipLock",
        function () {
          var t,
            n = s.get(e);
          if (n != null) {
            s.delete(e);
            var r = Math.round(self.performance.now() - n.startMs),
              o = u;
            ((o == null || r > ((t = o.ms) != null ? t : 0)) &&
              (u = { s: n.value.s, ms: r }),
              _());
          }
        },
      );
    }
    function _() {
      if (!d) {
        d = !0;
        var e = o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
          "wa:voipLock",
          function () {
            return (
              o("WAWebLogForCrash").onLogForCrashReady(function () {
                ((d = !1),
                  o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
                    "wa:voipLock",
                    function () {
                      var e;
                      return o("WAWebLogForCrash").logForCrash(
                        "wa:voipLock",
                        JSON.stringify({
                          cur:
                            (e = Array.from(s.values()).at(-1)) == null
                              ? void 0
                              : e.value,
                          n: c,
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
        e !== !0 && (d = !1);
      }
    }
    ((l.annotateCrashWithVoipLockStart = m),
      (l.annotateCrashWithVoipLockEnd = p));
  },
  98,
);
