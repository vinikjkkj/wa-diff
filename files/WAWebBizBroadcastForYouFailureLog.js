__d(
  "WAWebBizBroadcastForYouFailureLog",
  ["WALogger"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = [
        "Failed to fetch",
        "Load failed",
        "NetworkError when attempting to fetch resource.",
        "The network connection was lost.",
      ];
    function u(t, n, r) {
      o("WALogger")
        .WARN(
          e || (e = babelHelpers.taggedTemplateLiteralLoose(["", ": ", ""])),
          n,
          c(r),
        )
        .tags(d(r))
        .sendLogs(t, {
          sampling: 0,
          sendLogsType: o("WALogger").SendLogsType.COUNTING_STAT,
          skipFBLoggerReporting: !0,
        });
    }
    function c(e) {
      if (!(e instanceof Error)) return String(e);
      var t = Reflect.get(e, "messageParams"),
        n = Array.isArray(t)
          ? t.reduce(function (e, t) {
              return e.replace("%s", String(t));
            }, e.message)
          : e.message;
      return e.name + ": " + n;
    }
    function d(e) {
      return e instanceof Error
        ? e.message.includes("Bootloading module")
          ? "bootload"
          : e.name === "TypeError" &&
              s.some(function (t) {
                return e.message.includes(t);
              })
            ? "network"
            : e.name
        : "other";
    }
    ((l.logForYouFailure = u), (l.getErrorKind = d));
  },
  98,
);
