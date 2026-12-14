__d(
  "WAWebVoipAudioIoThreadODS",
  ["WALogger", "WAWebODS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(e) {
      var t;
      return {
        isRunning: c(e),
        startFailures:
          (t =
            e.getAudioIoThreadStartFailures == null
              ? void 0
              : e.getAudioIoThreadStartFailures()) != null
            ? t
            : 0,
      };
    }
    function c(e) {
      return (
        (e.isAudioIoThreadRunning == null
          ? void 0
          : e.isAudioIoThreadRunning()) === !0
      );
    }
    function d(t, n) {
      var a = u(t);
      (!n.isRunning &&
        a.isRunning &&
        (r("WAWebODS").incr("web.call.audio.io_thread.created"),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [AV:AudioIo] audio io thread created",
            ])),
        )),
        a.startFailures > n.startFailures &&
          (r("WAWebODS").incr("web.call.audio.io_thread.start_failed"),
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:AudioIo] audio io thread could not start, ",
                " failed starts on this page",
              ])),
            a.startFailures,
          )));
    }
    ((l.readAudioIoThreadState = u),
      (l.isAudioIoThreadRunning = c),
      (l.countAudioIoThreadStart = d));
  },
  98,
);
