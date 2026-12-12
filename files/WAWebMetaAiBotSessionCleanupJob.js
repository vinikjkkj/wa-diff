__d(
  "WAWebMetaAiBotSessionCleanupJob",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebBackendEventBus",
    "WAWebBotBaseGating",
    "WAWebBotUtils",
    "WAWebDBDeviceListFanout",
    "WAWebSharedPrekeyBundle",
    "WAWebSignalProtocolStore",
    "WAWebSignalSessionApi",
    "WAWebUserPrefsBot",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = [
        o("WAWebBotUtils").META_BOT_PN_WID,
        o("WAWebBotUtils").META_BOT_FBID_WID,
        o("WAWebBotUtils").HATCH_BOT_FBID_WID,
      ],
      m = null,
      p = 0;
    function _() {
      return (
        m == null &&
          (m = g().finally(function () {
            m = null;
          })),
        m
      );
    }
    async function f(e) {
      e.some(C) && (await _());
    }
    async function g() {
      if (
        o("WAWebABProps").getABPropConfigValue(
          "ai_meta_ai_prekey_cleanup_enabled",
        ) &&
        o("WAWebBotBaseGating").isBotEnabled()
      ) {
        var t = Math.max(
          o("WAWebUserPrefsBot").getMetaAiBotSessionLastCleanupTs(),
          p,
        );
        if (
          o("WATimeUtils").unixTimeMs() - t <
          o("WATimeUtils").DAY_MILLISECONDS
        ) {
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[bot] skip cleanup; last run within interval",
              ])),
          );
          return;
        }
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[bot] running bot session cleanup",
            ])),
        );
        try {
          (await y(),
            await o("WAWebSharedPrekeyBundle").deleteSharedPrekeyBundle(),
            await o("WAWebUserPrefsBot").setMetaAiBotSessionLastCleanupTs(
              o("WATimeUtils").unixTimeMs(),
            ));
        } catch (e) {
          ((p = o("WATimeUtils").unixTimeMs()),
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "Failed to clean up bot session: ",
                    "",
                  ])),
                e,
              )
              .verbose()
              .sendLogs("fbid-bot-session-cleanup-failed", {
                sendLogsType:
                  o("WALogger").SendLogsType.CRASH_OR_UNRECOVERABLE_ERROR_SAD,
              }));
        }
      }
    }
    function h() {
      o("WAWebBackendEventBus").BackendEventBus.onOfflineDeliveryEnd(
        function () {
          _();
        },
      );
    }
    async function y() {
      var e = await o("WAWebDBDeviceListFanout").getFanOutList({ wids: d });
      if (e.length !== 0) {
        var t = await o("WAWebSignalSessionApi").hasSignalSessions(e),
          n = e.filter(function (e, n) {
            return t[n];
          });
        n.length !== 0 &&
          (await Promise.all(
            n.map(function (e) {
              return o("WAWebSignalSessionApi").deleteRemoteSession(e);
            }),
          ),
          await o("WAWebSignalProtocolStore")
            .getSignalProtocolStore()
            .flushBufferToDiskIfNotMemOnlyMode(),
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[bot] cleaned up ",
                " stale bot session(s)",
              ])),
            n.length,
          ));
      }
    }
    function C(e) {
      return d.some(function (t) {
        return t.user === e.user && t.server === e.server;
      });
    }
    ((l.maybeCleanupMetaAiBotSession = _),
      (l.maybeCleanupMetaAiBotSessionIfWidsHaveCleanedBotDevice = f),
      (l.registerMetaAiBotSessionCleanupOnResume = h));
  },
  98,
);
