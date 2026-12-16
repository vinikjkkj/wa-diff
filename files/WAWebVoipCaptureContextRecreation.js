__d(
  "WAWebVoipCaptureContextRecreation",
  ["WALogger", "WAWebBackendApi", "WAWebUA"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d, m, p, _, f, g;
    function h(t) {
      var n = o("WAWebUA").UA.isFirefox ? t.AudioContext : AudioContext,
        r = new n({ latencyHint: "interactive" });
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [AV:switchDevice] created AudioContext, sample rate: ",
              "Hz, usedTargetWindowCtor=",
              "",
            ])),
          r.sampleRate,
          String(o("WAWebUA").UA.isFirefox),
        ),
        r
      );
    }
    async function y(e) {
      for (
        var t = e.audioContext,
          n = e.deviceId,
          r = e.params,
          a = e.targetWindow,
          i = 3,
          l = [0, 100, 200],
          u = 0,
          c = null,
          d = async function (i) {
            if (
              ((u = i),
              i > 0 &&
                (await new Promise(function (e) {
                  return window.setTimeout(e, l[i]);
                })),
              (c = await o("WAWebBackendApi").frontendSendAndReceive(
                "voipAcquireMediaStream",
                {
                  type: "microphone",
                  selectedDeviceId: n,
                  params: babelHelpers.extends({}, r, {
                    sampleRate: t.sampleRate,
                  }),
                  targetWindow: a,
                  suppressErrorPopup: !0,
                },
              )),
              c != null)
            )
              return 1;
          },
          m = 0;
        m < i && !(await d(m));
        m++
      );
      return (
        u > 0 &&
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:switchDevice] completed after ",
                " retries with delays: ",
                "ms",
              ])),
            u,
            l.slice(1, u + 1),
          ),
        c
      );
    }
    function C(e) {
      if (e != null)
        try {
          (e.disconnect(),
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:switchDevice] disconnected media stream source",
                ])),
            ));
        } catch (e) {
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:switchDevice] media stream source disconnect failed: ",
                "",
              ])),
            e,
          );
        }
    }
    function b(e) {
      if (e != null) {
        var t;
        try {
          t = e.getTracks();
        } catch (e) {
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:switchDevice] audio stream getTracks failed: ",
                "",
              ])),
            e,
          );
          return;
        }
        (t.forEach(function (e) {
          try {
            e.stop();
          } catch (e) {
            o("WALogger").WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:switchDevice] audio track stop failed: ",
                  "",
                ])),
              e,
            );
          }
        }),
          o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:switchDevice] attempted to stop ",
                " audio tracks",
              ])),
            t.length,
          ));
      }
    }
    function v(e, t) {
      if (!(e == null || e.state === "closed"))
        try {
          (e.close().catch(function (e) {
            o("WALogger").LOG(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:switchDevice] ",
                  " AudioContext close failed: ",
                  "",
                ])),
              t,
              String(e),
            );
          }),
            o("WALogger").LOG(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:switchDevice] initiated ",
                  " AudioContext close for context recreation",
                ])),
              t,
            ));
        } catch (e) {
          o("WALogger").WARN(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:switchDevice] ",
                " AudioContext close threw: ",
                "",
              ])),
            t,
            e,
          );
        }
    }
    ((l.createReplacementAudioContext = h),
      (l.acquireReplacementAudioStreamForContextRecreation = y),
      (l.disconnectMediaStreamSourceForContextRecreation = C),
      (l.stopAudioStreamTracksForContextRecreation = b),
      (l.closeAudioContextForContextRecreation = v));
  },
  98,
);
