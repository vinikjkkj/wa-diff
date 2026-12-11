__d(
  "WAWebInboundMsgQueueRegistration",
  [
    "WALogger",
    "WAWebBackendEventBus",
    "WAWebInboundMsgDrain",
    "WAWebInboundMsgIntake",
    "WAWebInboundMsgLeftoverLidPnMappings",
    "WAWebInboundMsgMessageWriter",
    "WAWebInboundMsgPersistedQueue",
    "WAWebInboundMsgPersistedQueueAdapter",
    "WAWebInboundMsgQueueGating",
    "WAWebInboundMsgQueueODS",
    "WAWebInboundMsgQueuePref",
    "WAWebInboundMsgQueueStore",
    "WAWebOneQueue",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = null;
    async function u(e) {
      if (
        (o("WAWebInboundMsgPersistedQueueAdapter").setInboundMsgQueueStop(c),
        o(
          "WAWebInboundMsgQueuePref",
        ).consumeInboundMsgSignalStateHeldFromPriorSession() &&
          o(
            "WAWebInboundMsgQueueODS",
          ).logInboundMsgStartedAfterSignalStateHeld(),
        !o("WAWebInboundMsgQueueGating").isWAWebPersistedQueueEnabled())
      ) {
        h();
        return;
      }
      if (!(await o("WAWebInboundMsgQueueStore").preloadInboundMsgQueue())) {
        (o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).isInboundMsgQueueRegistrationPending() &&
          o("WAWebInboundMsgQueueODS").logInboundMsgQueueOpenFailed(),
          o(
            "WAWebInboundMsgPersistedQueueAdapter",
          ).settleInboundMsgQueueRegistration());
        return;
      }
      (await o(
        "WAWebInboundMsgLeftoverLidPnMappings",
      ).learnLeftoverInboundMsgLidPnMappings(),
        await g(e == null ? void 0 : e.isMainScreenStorageRestored),
        o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).settleInboundMsgQueueRegistration());
    }
    function c() {
      (o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[inbound-msg-queue] another tab took the session over, stopping",
            ])),
        )
        .tags("messaging"),
        s == null || s(),
        (s = null),
        o("WAWebInboundMsgQueueGating").isWAWebPersistedQueueEnabled() &&
          o("WAWebInboundMsgPersistedQueue").stopInboundMsgCommits(),
        o("WAWebInboundMsgDrain").stopInboundMsgDrain());
    }
    function d(e) {
      if (
        (e == null ? void 0 : e()) === !0 ||
        o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd
      ) {
        o("WAWebInboundMsgDrain").startInboundMsgDrain();
        return;
      }
      var t = function () {
        (s == null || s(),
          (s = null),
          o("WAWebInboundMsgDrain").startInboundMsgDrain());
      };
      ((s = function () {
        var e;
        ((e = o("WAWebBackendEventBus")).BackendEventBus.off(
          e.BackendEvent.MAIN_SCREEN_STORAGE_RESTORED,
          t,
        ),
          e.BackendEventBus.off(e.BackendEvent.OFFLINE_DELIVERY_END, t));
      }),
        o("WAWebBackendEventBus").BackendEventBus.once(
          o("WAWebBackendEventBus").BackendEvent.MAIN_SCREEN_STORAGE_RESTORED,
          t,
        ),
        o("WAWebBackendEventBus").BackendEventBus.onceOfflineDeliveryEnd(t));
    }
    function m() {
      s != null &&
        (s(), (s = null), o("WAWebInboundMsgDrain").startInboundMsgDrain());
    }
    function p() {
      return (
        m(),
        o("WAWebInboundMsgPersistedQueue").waitForEarlierInboundMsgs()
      );
    }
    function _(e) {
      return o("WAWebInboundMsgPersistedQueue").hasEarlierInboundMsgsForChats(e)
        ? (m(),
          o("WAWebInboundMsgPersistedQueue").waitForEarlierInboundMsgsForChats(
            e,
          ))
        : Promise.resolve();
    }
    function f() {
      o("WAWebInboundMsgDrain").hasUndrainedInboundMsgs() ||
        o("WAWebInboundMsgQueuePref").clearInboundMsgQueueMayHaveRows();
    }
    function g(e) {
      return o("WAWebOneQueue")
        .getWAWebOneQueue()
        .enqueue(
          async function () {
            var t = !o(
              "WAWebInboundMsgPersistedQueueAdapter",
            ).hasInboundMsgQueueRegistrationTimedOut();
            (t &&
              o("WAWebInboundMsgQueuePref").markInboundMsgQueueMayHaveRows(),
              o(
                "WAWebInboundMsgMessageWriter",
              ).installInboundMsgMessageWriter(),
              o(
                "WAWebInboundMsgPersistedQueueAdapter",
              ).setInboundMsgSignalStateHold(
                o("WAWebInboundMsgPersistedQueue").hasUnwrittenInboundMsgs,
              ),
              o("WAWebInboundMsgPersistedQueueAdapter").setOneQueueTasksCheck(
                o("WAWebOneQueue").hasQueuedOneQueueTasks,
              ),
              o(
                "WAWebInboundMsgPersistedQueue",
              ).setInboundMsgCommitRetryTrigger(function () {
                return o("WAWebOneQueue")
                  .getWAWebOneQueue()
                  .enqueue(
                    function () {
                      return Promise.resolve();
                    },
                    {
                      flush: !0,
                      operationType: "wa_web_inbound_msg_commit_retry",
                    },
                  );
              }),
              d(e),
              o(
                "WAWebInboundMsgPersistedQueueAdapter",
              ).setInboundMsgPersistedQueueHooks({
                flushable: o("WAWebInboundMsgPersistedQueue")
                  .inboundMsgPersistedQueueFlushable,
                hasUnflushedWork: o("WAWebInboundMsgPersistedQueue")
                  .hasUnflushedInboundMsgs,
                intake: t ? o("WAWebInboundMsgIntake").intakeInboundMsg : null,
                sendReceipts: o("WAWebInboundMsgPersistedQueue")
                  .sendCommittedInboundMsgReceipts,
                waitForChatDrained: _,
                waitForDrainIdle: p,
                promoteStartupChats: o("WAWebInboundMsgDrain")
                  .promoteInboundMsgStartupChats,
                pauseDrainUntilMainStreamReady: o("WAWebInboundMsgDrain")
                  .pauseInboundMsgDrainUntilMainStreamReady,
              }));
          },
          { flush: !1, operationType: "wa_web_inbound_msg_queue_registration" },
        );
    }
    function h() {
      var e = function () {
        o("WAWebInboundMsgQueueStore")
          .preloadInboundMsgQueue()
          .then(function () {
            o("WAWebInboundMsgDrain").startInboundMsgDrain(f);
          });
      };
      if (o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd) {
        e();
        return;
      }
      o("WAWebBackendEventBus").BackendEventBus.onceOfflineDeliveryEnd(e);
    }
    l.registerInboundMsgQueue = u;
  },
  98,
);
