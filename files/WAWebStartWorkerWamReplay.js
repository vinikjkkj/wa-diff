__d(
  "WAWebStartWorkerWamReplay",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebWamProcessWorkerData",
    "WAWebWamUtils",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u() {
      if (!c()) {
        o("WAWebWamProcessWorkerData").processWorkerWamData(!0);
        return;
      }
      var t = r("JSResourceForInteraction")(
        "WAWebCompanionLogoutReminderLogging",
      )
        .__setRef("WAWebStartWorkerWamReplay")
        .load()
        .then(function (e) {
          var t = e.logReplayedCompanionLogoutReminderStep;
          return o("WAWebWamUtils").setWorkerWamEventReplayHandler(t);
        })
        .catch(function (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "companion logout reminder replay logging failed to load",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("companion-logout-reminder-replay-logging-load-failed");
        });
      o("WAWebWamProcessWorkerData").processWorkerWamData(!0, t);
    }
    function c() {
      try {
        return r("justknobx")._("7828") === !0;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "companion logout reminder logging knob read failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    l.startWorkerWamReplay = u;
  },
  98,
);
