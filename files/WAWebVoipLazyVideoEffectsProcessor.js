__d(
  "WAWebVoipLazyVideoEffectsProcessor",
  [
    "JSResourceForInteraction",
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebUserPrefsVoip",
    "WAWebVoipWaitForRequiredModule",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 1e3,
      u = 1e3,
      c = 15e3,
      d = 1e4,
      m = null,
      p = !1,
      _ = !1,
      f = !1,
      g = !1,
      h = !1,
      y = -1 / 0,
      C = -1 / 0,
      b = {
        shouldProcess: function () {
          if (m != null) return m.shouldProcess();
          var e = self.performance.now();
          return (
            (C = e),
            !p &&
              e - y >= s &&
              ((y = e), R() ? S({ isPreload: !1 }) : (_ = !1)),
            !1
          );
        },
        process: function (t) {
          return m != null ? m.process(t) : Promise.resolve(t);
        },
        recordCallEnd: function () {
          var e, t;
          ((e = r("JSResourceForInteraction")("WAWebVoipBackgroundPickStats")
            .__setRef("WAWebVoipLazyVideoEffectsProcessor")
            .getModuleIfRequired()) == null || e.endBackgroundPickObservation(),
            (t = m) == null || t.recordCallEnd());
        },
        recordCallStart: function () {
          var e;
          (e = m) == null || e.recordCallStart();
        },
      };
    function v() {
      m == null && !p && !h && S({ isPreload: !0 });
    }
    function S(t) {
      var n = t.isPreload,
        a = r("JSResourceForInteraction")(
          "WAWebVoipVideoEffectsProcessor",
        ).__setRef("WAWebVoipLazyVideoEffectsProcessor"),
        i = a.getModuleIfRequired();
      if (i != null) {
        ((m = i.videoEffectsProcessor), (_ = !1), (g = !1), (h = !1));
        return;
      }
      if (!n && (_ || g)) {
        E();
        return;
      }
      ((p = !0),
        o("WAPromiseTimeout")
          .promiseTimeout(a.load(), c)
          .catch(async function (e) {
            var t = await o(
              "WAWebVoipWaitForRequiredModule",
            ).waitForRequiredModule(a, d);
            if (t == null) throw e;
            return t;
          })
          .then(function (e) {
            ((m = e.videoEffectsProcessor),
              (p = !1),
              (_ = !1),
              (g = !1),
              (h = !1));
          })
          .catch(function (t) {
            ((p = !1), (h = !0));
            var n = t instanceof o("WACustomError").TimeoutError;
            if (
              (n || (g = !0),
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [effects] could not load the effects processor",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("voip-effects-processor-load-failed", {
                  sampling: 0.1,
                }),
              !!R())
            ) {
              var a = self.performance.now() - C <= u;
              (n && !a) || ((_ = !0), a && E());
            }
          }));
    }
    function R() {
      var e,
        t = L(),
        n =
          t != null
            ? t.isVideoEffectsRequested()
            : o("WAWebUserPrefsVoip").getVideoEffectsEnabled();
      if (!n) return !1;
      var a = r("JSResourceForInteraction")("WAWebVoipVideoEffectsAvailability")
        .__setRef("WAWebVoipLazyVideoEffectsProcessor")
        .getModuleIfRequired();
      return (e = a == null ? void 0 : a.isVideoEffectsAvailable()) != null
        ? e
        : !0;
    }
    function L() {
      return r("JSResourceForInteraction")("WAWebVoipVideoEffectsState")
        .__setRef("WAWebVoipLazyVideoEffectsProcessor")
        .getModuleIfRequired();
    }
    function E() {
      var e = L();
      e == null ||
        !R() ||
        ((_ = !1),
        e.stopVideoEffects("start_error", {
          detail: "stopped_start_error_chunk_load",
          isRepeat: f,
        }),
        (f = !0));
    }
    ((l.lazyVideoEffectsProcessor = b), (l.preloadVideoEffectsProcessor = v));
  },
  98,
);
