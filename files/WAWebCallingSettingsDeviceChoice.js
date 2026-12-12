__d(
  "WAWebCallingSettingsDeviceChoice",
  [
    "WALogger",
    "WAWebAudioDeviceManager",
    "WAWebCallCollection",
    "WAWebVoipAudioCaptureAndPlayback",
    "WAWebVoipCallDevices",
    "WAWebVoipPopoutWindowState",
    "WAWebVoipVideoCameraCapture",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = "calling-settings",
      c = new Map();
    async function d(e, t, n) {
      var r;
      n === void 0 && (n = y);
      var o = (r = c.get(e)) != null ? r : Promise.resolve(),
        a = o.then(function () {
          return m(e, t, n);
        });
      (c.set(e, a), await a, c.get(e) === a && c.delete(e));
    }
    async function m(t, n, a) {
      var i = await f(t, n, a).catch(function (n) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [",
                  "] switching the ",
                  " device threw",
                ])),
              u,
              t,
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs("calling-settings-device-switch-threw"),
          "threw"
        );
      });
      i === !1 &&
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [",
                "] the call could not switch its ",
                " device",
              ])),
            u,
            t,
          )
          .sendLogs("calling-settings-device-switch-refused");
    }
    function p(e) {
      var t = r("WAWebCallCollection").activeCall != null && g[e](),
        n =
          t || e !== "audioinput"
            ? o("WAWebVoipCallDevices").getCallDeviceId(e)
            : null;
      return n != null ? n : o("WAWebVoipCallDevices").getSavedDeviceChoice(e);
    }
    function _(e, t) {
      var n = !0,
        r = o("WAWebVoipCallDevices").subscribeToCallDeviceSelection(
          e,
          function () {
            Promise.resolve().then(function () {
              n && t();
            });
          },
        );
      return function () {
        ((n = !1), r());
      };
    }
    async function f(e, t, n) {
      var r = g[e],
        a = o("WAWebVoipCallDevices").getCallDeviceId(e),
        i = a != null && n(a) === n(t),
        l = r();
      if (l && i) return (o("WAWebVoipCallDevices").saveDeviceChoice(e, t), !0);
      if (l) {
        var s = o("WAWebVoipCallDevices").getSavedDeviceChoice(e);
        if (
          await o("WAWebVoipCallDevices").switchCallDevice(
            e,
            t,
            o("WAWebVoipPopoutWindowState").getPopoutWindow(),
          )
        )
          return !0;
        if (r())
          return (
            s !== t &&
              o("WAWebVoipCallDevices").getSavedDeviceChoice(e) === t &&
              h[e](t),
            !1
          );
      }
      return (h[e](t), !0);
    }
    var g = {
        audioinput: function () {
          return (
            o("WAWebVoipAudioCaptureAndPlayback").hasAudioCapture() &&
            !o("WAWebVoipAudioCaptureAndPlayback").isCurrentAudioInputSilent()
          );
        },
        audiooutput: o("WAWebVoipAudioCaptureAndPlayback").hasAudioPlayback,
        videoinput: function () {
          return o(
            "WAWebVoipVideoCameraCapture",
          ).WAWebVoipVideoCameraCapture.isStackCaptureWanted();
        },
      },
      h = {
        audioinput: function (t) {
          return o("WAWebVoipCallDevices").saveDeviceChoice("audioinput", t);
        },
        audiooutput: function (t) {
          return o("WAWebAudioDeviceManager").preferAudioOutputDevice(t, u);
        },
        videoinput: function (t) {
          return o(
            "WAWebVoipVideoCameraCapture",
          ).WAWebVoipVideoCameraCapture.preferDevice(t);
        },
      };
    function y(e) {
      return e;
    }
    ((l.applyCallingSettingsDeviceChoice = d),
      (l.getReportedDeviceChoice = p),
      (l.subscribeToCallingDeviceChanges = _));
  },
  98,
);
