__d(
  "WAWebVoipAudioContextKeepAlive",
  [
    "WALogger",
    "WAWebNoop",
    "WAWebODS",
    "WAWebVoipAlwaysRunningAudioGating",
    "WAWebVoipSharedCallAudioContext",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = 3e3,
      p = ["focus", "keydown", "pointerdown"],
      _ = new Map();
    function f(t, n) {
      var a = o(
          "WAWebVoipAlwaysRunningAudioGating",
        ).isAudioStallRecoveryEnabled(),
        i = _.get(t);
      if (
        (_.delete(t),
        i == null || i(),
        !(
          n == null ||
          !a ||
          o("WAWebVoipSharedCallAudioContext").isSharedCallAudioContext(n)
        ))
      )
        try {
          _.set(t, g(n));
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV] could not watch a call audio context",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        }
    }
    function g(e) {
      var t = null,
        n = null,
        a = !1,
        i = function () {
          (t != null && (window.clearTimeout(t), (t = null)),
            n == null || n(),
            (n = null));
        },
        l = function () {
          i();
          var l = y(e);
          if (!C(l)) {
            a &&
              l === "running" &&
              ((a = !1),
              r("WAWebODS").incr("web.call.audio.context.recovered"),
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV] call audio context is running again",
                  ])),
              ));
            return;
          }
          t = window.setTimeout(function () {
            ((t = null),
              C(y(e)) &&
                (a ||
                  ((a = !0),
                  r("WAWebODS").incr("web.call.audio.context.stalled")),
                o("WALogger").WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV] call audio context ",
                      " for ",
                      "ms, resuming it",
                    ])),
                  l,
                  m,
                ),
                h(e).catch(function (e) {
                  o("WALogger")
                    .WARN(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [AV] call audio context did not resume",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e));
                }),
                (n = b(function () {
                  h(e).catch(r("WAWebNoop"));
                }))));
          }, m);
        };
      return (
        e.addEventListener("statechange", l),
        l(),
        function () {
          i();
          try {
            e.removeEventListener("statechange", l);
          } catch (e) {
            o("WALogger")
              .WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV] could not stop watching a call audio context",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }
        }
      );
    }
    async function h(e) {
      C(y(e)) && (await e.resume());
    }
    function y(e) {
      try {
        return e.state;
      } catch (e) {
        return null;
      }
    }
    function C(e) {
      return e != null && e !== "running" && e !== "closed";
    }
    function b(e) {
      var t = function () {
        document.visibilityState === "visible" && e();
      };
      for (var n of p) window.addEventListener(n, e, !0);
      return (
        document.addEventListener("visibilitychange", t),
        function () {
          for (var n of p) window.removeEventListener(n, e, !0);
          document.removeEventListener("visibilitychange", t);
        }
      );
    }
    l.keepCallAudioContextRunning = f;
  },
  98,
);
