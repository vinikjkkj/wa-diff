__d(
  "WAWebCallingSettingsDeviceAccess",
  ["WALogger", "WAWebAudioDeviceManager", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = new Set();
    function m(e) {
      return (
        d.add(e),
        function () {
          d.delete(e);
        }
      );
    }
    async function p(e) {
      var t = navigator,
        n = t.mediaDevices,
        a;
      try {
        a = await n.getUserMedia(
          e === "videoinput" ? { video: !0 } : { audio: !0 },
        );
      } catch (t) {
        return (f(e, r("getErrorSafe")(t)), !1);
      }
      return (
        a.getTracks().forEach(function (e) {
          return e.stop();
        }),
        o("WAWebAudioDeviceManager").invalidateEnumerateDevicesCache(n),
        d.forEach(function (t) {
          return _(t, e);
        }),
        !0
      );
    }
    function _(t, n) {
      try {
        t(n);
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [calling-settings] a ",
                " exposure listener threw",
              ])),
            n,
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("calling-settings-device-expose-listener-failed");
      }
    }
    function f(e, t) {
      if (t.name === "NotAllowedError") {
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [calling-settings] ",
              " probe refused",
            ])),
          e,
        );
        return;
      }
      o("WALogger")
        .WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [calling-settings] ",
              " probe failed: ",
              "",
            ])),
          e,
          t.name,
        )
        .catching(t)
        .sendLogs("calling-settings-device-expose-failed");
    }
    function g() {
      var e = navigator.mediaDevices;
      return typeof (e == null ? void 0 : e.selectAudioOutput) == "function";
    }
    async function h() {
      var e = navigator.mediaDevices;
      if (e == null || typeof e.selectAudioOutput != "function") return null;
      try {
        var t = await e.selectAudioOutput();
        return (
          o("WAWebAudioDeviceManager").invalidateEnumerateDevicesCache(e),
          t.deviceId
        );
      } catch (e) {
        return (
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [calling-settings] speaker chooser closed: ",
                "",
              ])),
            r("getErrorSafe")(e).name,
          ),
          null
        );
      }
    }
    ((l.subscribeToExposedDevices = m),
      (l.exposeInputDevices = p),
      (l.canChooseAudioOutput = g),
      (l.chooseAudioOutput = h));
  },
  98,
);
