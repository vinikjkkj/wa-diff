__d(
  "WAWebConfigureWindowEvents",
  [
    "WAComms",
    "WALogger",
    "WATypeUtils",
    "WAWebApp.react",
    "WAWebAppCommsCloseReason",
    "WAWebAppTracker",
    "WAWebBuildConstants",
    "WAWebMiscBrowserUtils",
    "WAWebOfflineSyncQplSession",
    "WAWebPageHideCallbacks",
    "WAWebTrackBrowserTabHidden",
    "WAWebWamEnumLogType",
    "WAWebWebcMinorEventLogWamEvent",
    "WAWebWindowDropGuard",
    "fbs",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 15e3,
      c = !1;
    function d() {
      (f(),
        (window.onbeforeunload = function () {
          c || ((c = !0), self.setTimeout(_, u));
          var t = o("WAWebApp.react").hasPendingActions();
          if (r("WAWebMiscBrowserUtils").isDownloading()) {
            r("WAWebMiscBrowserUtils").clearDownloading();
            return;
          }
          if (
            (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "onbeforeunload triggered, version: ",
                  "",
                ])),
              o("WAWebBuildConstants").VERSION_STR,
            ),
            !(r("WAWebMiscBrowserUtils").promptUnloadGuards > 0) && t)
          )
            return (
              o("WAWebAppTracker").AppTracker.start(
                o("WAWebAppTracker").AppTrackerType.ClosingBrowserTab,
              ),
              self.setTimeout(function () {
                o("WAWebAppTracker").AppTracker.stop(
                  o("WAWebAppTracker").AppTrackerType.ClosingBrowserTab,
                );
              }, 0),
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "Prompt onbeforeunload due to pending actions",
                  ])),
              ),
              r("fbs")._(/*BTDS*/ "").toString()
            );
        }),
        window.addEventListener("pagehide", m),
        o("WAWebWindowDropGuard").registerWindowDragGuard(),
        o("WAWebTrackBrowserTabHidden").trackBrowserTabHidden());
    }
    function m(e) {
      try {
        o("WAWebPageHideCallbacks").runPageHideCallbacks();
      } finally {
        p(e);
      }
    }
    function p(e) {
      e.persisted ||
        !o("WAComms").isCommsInitialized() ||
        (o("WAWebOfflineSyncQplSession").OfflineSyncQpl.markSocketClosed(
          o("WAWebAppCommsCloseReason").AppCommsCloseReason.PageUnload,
        ),
        o("WAComms").closeSocketAndPreventRetry(
          o("WAWebAppCommsCloseReason").AppCommsCloseReason.PageUnload,
        ));
    }
    function _() {
      c = !1;
      var e = new (o(
        "WAWebWebcMinorEventLogWamEvent",
      ).WebcMinorEventLogWamEvent)({
        logReason: "beforeunload-survived",
        logType: o("WAWebWamEnumLogType").LOG_TYPE.COUNTING_STAT,
        logCount: 1,
      });
      ((e.weight = 1), e.commit());
    }
    function f() {
      ["getSelection", "open", "focus"].forEach(function (e) {
        var t = Object.getPrototypeOf(window),
          n = t[e];
        o("WATypeUtils").isFunction(n) && window[e] !== n && (window[e] = n);
      });
    }
    l.configureWindowEvents = d;
  },
  226,
);
