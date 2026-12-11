__d(
  "WAWebWindowsBackgroundRunWam",
  [
    "WAComms",
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebABProps",
    "WAWebABPropsCache",
    "WAWebEventsWaitForMainStreamReadyMd",
    "WAWebODS",
    "WAWebWam",
    "WAWebWamPageLoadReporter",
    "WAWebWindowsBackgroundRun",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 1e3,
      m = 1e4,
      p = !1,
      _ = 0;
    async function f() {
      try {
        if (!o("WAWebWindowsBackgroundRun").isWindowsBackgroundRun()) return;
        (await r("WAWebEventsWaitForMainStreamReadyMd")(),
          await o("WAWebABPropsCache").waitForABPropConfigsReady(),
          y());
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "WindowsBackgroundRunWam: start failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("windows-bgrun-wam-start-failed");
      }
    }
    async function g() {
      if (!(!p || !o("WAWebWindowsBackgroundRun").isWindowsBackgroundRun())) {
        _ = self.performance.now() + m;
        try {
          var e = await o("WAPromiseTimeout").promiseTimeout(
              o("WAWebWam").saveWamQueueWithoutUpload(),
              d,
            ),
            t = e.writeFailed;
          t
            ? r("WAWebODS").incr(
                "web.hybrid.background_run.wam.save_before_close_failed",
              )
            : r("WAWebODS").incr(
                "web.hybrid.background_run.wam.saved_before_close",
              );
        } catch (e) {
          e instanceof o("WACustomError").TimeoutError
            ? (o("WALogger").WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "WindowsBackgroundRunWam: save before close timed out",
                  ])),
              ),
              r("WAWebODS").incr(
                "web.hybrid.background_run.wam.save_before_close_timed_out",
              ))
            : (o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "WindowsBackgroundRunWam: save before close failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("windows-bgrun-wam-save-before-close-failed"),
              r("WAWebODS").incr(
                "web.hybrid.background_run.wam.save_before_close_failed",
              ));
        }
        r("WAWebODS").flush();
      }
    }
    function h() {
      return o("WAWebABProps").getABPropConfigValue(
        "win_hybrid_background_message_sync",
        { suppressExposure: !0 },
      );
    }
    function y() {
      if (!(!o("WAWebWindowsBackgroundRun").isWindowsBackgroundRun() || !h())) {
        var e = o("WAWebWam").getPendingWamEventCount();
        (o("WAWebWam").setWamUploadAllowedCheck(C),
          o("WAWebWamPageLoadReporter").startWamProcessing() &&
            ((p = !0),
            r("WAWebODS").incr("web.hybrid.background_run.wam.started"),
            r("WAWebODS").incr(
              "web.hybrid.background_run.wam.events_pending_at_start",
              e,
            ),
            o("WAWebWam").addWamPassListener(b),
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "WindowsBackgroundRunWam: started WAM processing, ",
                  " events pending",
                ])),
              e,
            )));
      }
    }
    function C() {
      var e;
      return !o("WAWebWindowsBackgroundRun").isWindowsBackgroundRun() ||
        (((e = o("WAComms").getComms()) == null
          ? void 0
          : e.isSocketConnected()) === !0 &&
          self.performance.now() >= _)
        ? !0
        : (r("WAWebODS").incr("web.hybrid.background_run.wam.uploads_deferred"),
          !1);
    }
    function b(e) {
      var t = e.persistedEventCount,
        n = e.uploadEventCount,
        a = e.uploadStarted;
      o("WAWebWindowsBackgroundRun").isWindowsBackgroundRun() &&
        (a &&
          (r("WAWebODS").incr("web.hybrid.background_run.wam.upload_attempts"),
          r("WAWebODS").incr(
            "web.hybrid.background_run.wam.events_in_uploads",
            n,
          )),
        t > 0 &&
          r("WAWebODS").incr(
            "web.hybrid.background_run.wam.events_persisted",
            t,
          ));
    }
    ((l.WAM_SAVE_BEFORE_CLOSE_TIMEOUT_MS = d),
      (l.UPLOAD_PAUSE_AFTER_SAVE_BEFORE_CLOSE_MS = m),
      (l.startWamProcessingInWindowsBackgroundRun = f),
      (l.saveWamBeforeBackgroundRunSocketClose = g));
  },
  98,
);
