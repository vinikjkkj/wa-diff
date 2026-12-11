__d(
  "WAWebInboundMsgQueueLoader",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebBackendEventBus",
    "WAWebDbEncryptionKey",
    "WAWebInboundMsgPersistedQueueAdapter",
    "WAWebInboundMsgQueueGating",
    "WAWebInboundMsgQueueODS",
    "WAWebLazyLoadedRetriable",
    "WAWebOfflineSyncQplSession",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsStore",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 1e4,
      m = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")("WAWebInboundMsgQueueRegistration")
          .__setRef("WAWebInboundMsgQueueLoader")
          .load();
      }, "WAWebInboundMsgQueueRegistration");
    function p() {
      var t = o("WAWebInboundMsgQueueGating").isWAWebPersistedQueueEnabled();
      if (
        !(
          !t &&
          (o(
            "WAWebOfflineSyncQplSession",
          ).OfflineSyncQpl.recordInboundQueueRegistration(0, !1),
          r("WAWebUserPrefsStore").get(
            o("WAWebUserPrefsKeys").UserPrefs.InboundMsgQueueMayHaveRows,
          ) !== !0)
        )
      ) {
        var n = t ? _() : null;
        if (t) {
          var a = globalThis.performance.now();
          (o(
            "WAWebInboundMsgPersistedQueueAdapter",
          ).armInboundMsgQueueRegistration(),
            o("WAWebInboundMsgPersistedQueueAdapter")
              .whenInboundMsgQueueRegistered()
              .then(function () {
                o(
                  "WAWebOfflineSyncQplSession",
                ).OfflineSyncQpl.recordInboundQueueRegistration(
                  globalThis.performance.now() - a,
                  o(
                    "WAWebInboundMsgPersistedQueueAdapter",
                  ).hasInboundMsgQueueRegistrationTimedOut(),
                );
              })
              .catch(function (t) {
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[inbound-msg-queue] failed to record registration QPL annotation",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .tags("messaging")
                  .sendLogs("inbound-msg-queue-reg-record-failed");
              }),
            o("WAWebDbEncryptionKey")
              .DbEncKeyStore.waitForWormEarKey()
              .then(function () {
                return o("WAPromiseTimeout").promiseTimeout(
                  o(
                    "WAWebInboundMsgPersistedQueueAdapter",
                  ).whenInboundMsgQueueRegistered(),
                  d,
                );
              })
              .catch(f));
        }
        m()
          .then(function (e) {
            var t = e.registerInboundMsgQueue;
            return t({
              isMainScreenStorageRestored: n == null ? void 0 : n.isRestored,
            }).catch(g);
          })
          .catch(function (e) {
            (h(),
              o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[inbound-msg-queue] failed to load",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .tags("messaging")
                .sendLogs("inbound-msg-queue-load-failed"),
              o(
                "WAWebInboundMsgPersistedQueueAdapter",
              ).settleInboundMsgQueueRegistration({ timedOut: !0 }));
          })
          .finally(function () {
            n == null || n.cleanup();
          });
      }
    }
    function _() {
      var e = !1,
        t = function () {
          e = !0;
        };
      return (
        o("WAWebBackendEventBus").BackendEventBus.once(
          o("WAWebBackendEventBus").BackendEvent.MAIN_SCREEN_STORAGE_RESTORED,
          t,
        ),
        {
          cleanup: function () {
            o("WAWebBackendEventBus").BackendEventBus.off(
              o("WAWebBackendEventBus").BackendEvent
                .MAIN_SCREEN_STORAGE_RESTORED,
              t,
            );
          },
          isRestored: function () {
            return e;
          },
        }
      );
    }
    function f() {
      o(
        "WAWebInboundMsgPersistedQueueAdapter",
      ).isInboundMsgQueueRegistrationPending() &&
        (o("WAWebInboundMsgQueueODS").logInboundMsgQueueRegistrationTimeout(),
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[inbound-msg-queue] registration timed out",
              ])),
          )
          .tags("messaging")
          .sendLogs("inbound-msg-queue-registration-timeout"),
        o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).settleInboundMsgQueueRegistration({ timedOut: !0 }));
    }
    function g(e) {
      (h(),
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[inbound-msg-queue] registration failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .tags("messaging")
          .sendLogs("inbound-msg-queue-registration-failed"),
        o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).settleInboundMsgQueueRegistration({ timedOut: !0 }));
    }
    function h() {
      o(
        "WAWebInboundMsgPersistedQueueAdapter",
      ).isInboundMsgQueueRegistrationPending() &&
        o("WAWebInboundMsgQueueODS").logInboundMsgQueueRegistrationFailed();
    }
    l.maybeRegisterInboundMsgQueue = p;
  },
  98,
);
