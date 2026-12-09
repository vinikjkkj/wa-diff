__d(
  "WAWebAudioDeviceSelectedState",
  ["WALogger", "WAWebAudioDeviceEvents"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = null;
    function u(t) {
      s !== t &&
        ((s = t),
        t != null &&
          (o("WAWebAudioDeviceEvents").AudioDeviceEvents.trigger(
            "deviceSelectionChanged",
            t,
          ),
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV] Device selection changed, emitted event for deviceId:\n        ",
                "",
              ])),
            t,
          )));
    }
    function c() {
      return s;
    }
    ((l.updateCurrentSelectedDeviceId = u),
      (l.getCurrentSelectedAudioDevice = c));
  },
  98,
);
