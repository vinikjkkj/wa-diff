__d(
  "WAWebCallingSpeakerTestTone",
  ["WALogger", "WAWebAudioDeviceManager", "WAWebNoop", "bx", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = r("bx").getURL(r("bx")("78755")),
      d = 4e3,
      m = "speaker-test",
      p = null,
      _ = null,
      f = null,
      g = 0,
      h = -1,
      y = -1;
    function C() {
      ((y = h), R());
    }
    async function b(t) {
      R();
      var n = ++g;
      h = n;
      var a = new window.Audio(c);
      p = a;
      var i = t != null && t !== "" ? await S(a, t) : !0;
      if (p !== a) return v(n, i);
      var l = r("WAWebNoop"),
        s = new Promise(function (e) {
          ((l = e),
            (f = e),
            a.addEventListener(
              "ended",
              function () {
                return e();
              },
              { once: !0 },
            ),
            (_ = window.setTimeout(e, d)));
        });
      try {
        await Promise.race([a.play(), s]);
      } catch (t) {
        return p !== a
          ? v(n, i)
          : (o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [",
                    "] test tone failed to play",
                  ])),
                m,
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("speaker-test-tone-play-failed"),
            R(),
            !1);
      }
      return p !== a ||
        (_ != null && (window.clearTimeout(_), (_ = window.setTimeout(l, d))),
        await s,
        p !== a)
        ? v(n, i)
        : (R(), i);
    }
    function v(e, t) {
      return y === e ? t : !1;
    }
    async function S(e, t) {
      if (typeof e.setSinkId != "function")
        return (
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [",
                "] setSinkId unsupported, tone plays on the default output",
              ])),
            m,
          ),
          !1
        );
      var n = await o("WAWebAudioDeviceManager").setSinkIdWithRetry(e, t, m);
      return (
        !n &&
          p === e &&
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [",
                  "] could not route the tone to the device",
                ])),
              m,
            )
            .sendLogs("speaker-test-tone-routing-failed"),
        n
      );
    }
    function R() {
      _ != null && (window.clearTimeout(_), (_ = null));
      var e = f;
      ((f = null), e == null || e());
      var t = p;
      if (((p = null), t != null))
        try {
          (t.pause(), (t.src = ""), t.load());
        } catch (e) {}
    }
    ((l.stopSpeakerTestTone = C), (l.playSpeakerTestTone = b));
  },
  98,
);
