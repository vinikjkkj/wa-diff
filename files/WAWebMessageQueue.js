__d(
  "WAWebMessageQueue",
  [
    "WACustomError",
    "WALogger",
    "WAPromiseQueue",
    "WAPromiseTimeout",
    "WAWebApiContact",
    "WAWebBackendEventBus",
    "WAWebCommsConnection",
    "WAWebEventsWaitForMainStreamReadyMd",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebEventsWaitForReadyForOffline",
    "WAWebHandleMsgCommon",
    "WAWebInboundMsgChatKey",
    "WAWebInboundMsgPersistedQueueAdapter",
    "WAWebMessageDeliveryCounters",
    "WAWebMessageQueueImpl",
    "WAWebOfflineBacklogHold",
    "WAWebOfflineHandler",
    "WAWebOfflineResumeCounters",
    "WAWebOfflineSyncQplSession",
    "WAWebOneQueue",
    "WAWebOneQueueConnectionAbortGuard",
    "WAWebPromiseQueue",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebWaitForInitialChatsSynced",
    "WAWebWorkerOnlineMessageAdmission",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 2e4,
      m = {
        allChatQueue: new (o("WAWebPromiseQueue").PromiseQueue)(),
        chatQueue: new (o("WAPromiseQueue").PromiseQueueMap)(),
      },
      p = {
        allChatQueue: new (o("WAWebPromiseQueue").PromiseQueue)(),
        chatQueue: new (o("WAPromiseQueue").PromiseQueueMap)(),
      },
      _ = { offline: 0, online: 0 };
    function f(e) {
      if (e) {
        var t;
        (t = o("WAWebWorkerOnlineMessageAdmission").workerOnlineMessageAdmission
          .queue) != null ||
          (o(
            "WAWebWorkerOnlineMessageAdmission",
          ).workerOnlineMessageAdmission.queue = new (o(
            "WAWebPromiseQueue",
          ).PromiseQueue)());
      } else
        o(
          "WAWebWorkerOnlineMessageAdmission",
        ).workerOnlineMessageAdmission.queue = null;
    }
    function g(e) {
      return o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled()
        ? S(e)
        : v(e);
    }
    function h(e) {
      var t = e.chatWid,
        n = e.msgCategory,
        r = e.onInboundDrainWaited,
        a = e.skipOfflineWait,
        i = e.waitForAllChatsDrain;
      return (!o(
        "WAWebInboundMsgPersistedQueueAdapter",
      ).isInboundMsgOrderLatched() &&
        !o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).isInboundMsgPersistedQueueRegistered() &&
        !o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).isInboundMsgQueueRegistrationPending() &&
        !o("WAWebOneQueue").hasOrderedAdmissionsWaiting()) ||
        n === o("WAWebHandleMsgCommon").MSG_CATEGORY.peer ||
        a === !0
        ? null
        : (o("WAWebInboundMsgPersistedQueueAdapter").latchInboundMsgOrder(),
          {
            mustWaitForEarlierInboundMsgs: b,
            waitForEarlierInboundMsgs: function () {
              return C(r, i === !0 ? void 0 : y(t));
            },
          });
    }
    function y(e) {
      var t = o("WAWebInboundMsgChatKey").toInboundMsgChatKey(e);
      if (t == null) return [];
      if (!e.isRegularUser()) return [t];
      var n = e.isLid()
          ? o("WAWebApiContact").getPhoneNumber(e)
          : o("WAWebApiContact").getCurrentLid(e),
        r =
          n != null ? o("WAWebInboundMsgChatKey").toInboundMsgChatKey(n) : null;
      return r == null ? [] : r === t ? [t] : [t, r];
    }
    async function C(e, t) {
      var n = o("WAWebOfflineSyncQplSession").OfflineSyncQpl.getFlowId(),
        r = globalThis.performance.now();
      await (t != null && t.length > 0
        ? o(
            "WAWebInboundMsgPersistedQueueAdapter",
          ).waitForInboundMsgChatDrained(t)
        : o(
            "WAWebInboundMsgPersistedQueueAdapter",
          ).waitForInboundMsgDrainIdle());
      var a = globalThis.performance.now() - r;
      (o(
        "WAWebOfflineSyncQplSession",
      ).OfflineSyncQpl.recordInboundAdmitOrderDrainWait(a, n),
        e == null || e(a));
    }
    function b() {
      return (
        o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).isInboundMsgPersistedQueueRegistered() ||
        o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).isInboundMsgQueueRegistrationPending()
      );
    }
    async function v(e) {
      var t = e.action,
        n = e.chatWid,
        r = e.isOffline,
        a = e.msgCategory,
        i = e.skipOfflineWait,
        l =
          n.isRegularUser() && !n.isLid()
            ? o("WAWebApiContact").getCurrentLid(n)
            : null,
        s = (l != null ? l : n).toString();
      return (
        W(a) &&
          (await o(
            "WAWebWaitForInitialChatsSynced",
          ).waitForInitialChatsSynced()),
        r &&
        !o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.isResumeFromRestartComplete()
          ? (o("WAWebMessageDeliveryCounters").logMessageQueueEnqueued(
              "offline",
              "legacy",
            ),
            A("offline", O(s, t)))
          : (o(
              "WAWebOfflineResumeCounters",
            ).maybeLogOfflineMsgRoutedToOnlineQueue(r, "legacy"),
            o("WAWebMessageDeliveryCounters").logMessageQueueEnqueued(
              "online",
              "legacy",
            ),
            A(
              "online",
              q({
                enqueue: function () {
                  return V(s, t);
                },
                skipOfflineWait: i,
              }),
            ))
      );
    }
    async function S(e) {
      var t = e.action,
        n = e.dropOnDisconnect,
        r = e.isOffline,
        a = e.msgCategory,
        i = e.skipOfflineWait,
        l = K(r, n);
      if (
        Q(l) ||
        (W(a) &&
          (await o(
            "WAWebWaitForInitialChatsSynced",
          ).waitForInitialChatsSynced(),
          Q(l)))
      )
        return null;
      var s = h(e);
      return r &&
        !o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.isResumeFromRestartComplete()
        ? (o("WAWebMessageDeliveryCounters").logMessageQueueEnqueued(
            "offline",
            "one_queue",
          ),
          w(t, s, n, l))
        : R(t, s, r, i);
    }
    function R(e, t, n, r) {
      return (
        o("WAWebOfflineResumeCounters").maybeLogOfflineMsgRoutedToOnlineQueue(
          n,
          "one_queue",
        ),
        o("WAWebMessageDeliveryCounters").logMessageQueueEnqueued(
          "online",
          "one_queue",
        ),
        t != null && D()
          ? A("online", L(t, e))
          : A(
              "online",
              q({
                enqueue: function () {
                  return o("WAWebOneQueue").enqueueOnOneQueue({
                    action: e,
                    inboundMsgOrder: t,
                    isOffline: !1,
                  });
                },
                skipOfflineWait: r,
              }),
            )
      );
    }
    async function L(e, t) {
      var n = await x();
      return o("WAWebOneQueue").enqueueOnOneQueue({
        action: t,
        inboundMsgOrder: e,
        isOffline: !1,
        waitForAdmission: n
          ? void 0
          : o("WAWebEventsWaitForOfflineDeliveryEnd").waitForOfflineDeliveryEnd,
      });
    }
    async function E(e) {
      var t = e.dropOnDisconnect,
        n = e.handler,
        r = e.isOffline,
        a = e.msgCategory,
        i = e.onInboundDrainWaited,
        l = e.props,
        s = a === o("WAWebHandleMsgCommon").MSG_CATEGORY.peer,
        u = o("WAWebCommsConnection").getInboundCommsConnection(),
        c = K(r, t, u);
      return Q(c) ||
        (W(a) &&
          (await o(
            "WAWebWaitForInitialChatsSynced",
          ).waitForInitialChatsSynced(),
          Q(c)))
        ? "NO_ACK"
        : k({
            dropOnDisconnect: t,
            handler: n,
            inboundConnection: u,
            isOffline: r,
            isPeer: s,
            onInboundDrainWaited: i,
            props: l,
          });
    }
    function k(e) {
      var t = e.dropOnDisconnect,
        n = e.handler,
        r = e.inboundConnection,
        a = e.isOffline,
        i = e.isPeer,
        l = e.onInboundDrainWaited,
        s = e.props,
        u = i
          ? null
          : {
              mustWaitForEarlierInboundMsgs: N,
              waitForEarlierInboundMsgs: function () {
                return C(l);
              },
            },
        c = i
          ? void 0
          : o("WAWebInboundMsgPersistedQueueAdapter")
              .whenInboundMsgQueueRegistered;
      if (
        a &&
        !o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.isResumeFromRestartComplete()
      ) {
        o("WAWebMessageDeliveryCounters").logMessageQueueEnqueued(
          "offline",
          "one_queue",
        );
        var d = null;
        return o("WAWebOneQueue")
          .handleStanzaOnOneQueue({
            connection: r,
            dropOnDisconnect: t,
            handler: n,
            inboundMsgOrder: u,
            isOffline: !0,
            props: s,
            waitForAdmission: async function () {
              ((d = F("offline")),
                await (c == null ? void 0 : c()),
                await o(
                  "WAWebEventsWaitForReadyForOffline",
                ).waitForOfflineProcessReady(),
                await o(
                  "WAWebOfflineBacklogHold",
                ).waitForOfflineBacklogRelease());
            },
          })
          .finally(function () {
            return d == null ? void 0 : d();
          });
      }
      return (
        o("WAWebOfflineResumeCounters").maybeLogOfflineMsgRoutedToOnlineQueue(
          a,
          "one_queue",
        ),
        o("WAWebMessageDeliveryCounters").logMessageQueueEnqueued(
          "online",
          "one_queue",
        ),
        A(
          "online",
          I(i, c, function (e) {
            return o("WAWebOneQueue").handleStanzaOnOneQueue({
              connection: r,
              handler: n,
              inboundMsgOrder: u,
              isOffline: !1,
              props: s,
              waitForAdmission: e,
            });
          }),
        )
      );
    }
    function I(e, t, n) {
      return e || !D()
        ? q({
            enqueue: function () {
              return n(t);
            },
          })
        : T(function (e) {
            return n(
              e
                ? o("WAWebInboundMsgPersistedQueueAdapter")
                    .whenInboundMsgQueueRegistered
                : P,
            );
          });
    }
    async function T(e) {
      var t = await x();
      return e(t);
    }
    function D() {
      return (
        !o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd &&
        !o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.isResumeOnSocketDisconnectInProgress()
      );
    }
    async function x() {
      try {
        return (
          await o("WAPromiseTimeout").promiseTimeout(
            Promise.race([
              Promise.all([
                o("WAWebOneQueue").waitForOneQueueOfflineEnd(),
                r("WAWebEventsWaitForMainStreamReadyMd")(),
              ]),
              $(),
            ]),
            o("WAWebEventsWaitForOfflineDeliveryEnd")
              .OFFLINE_RESUME_WAIT_TIMEOUT,
          ),
          !1
        );
      } catch (t) {
        if (!(t instanceof o("WACustomError").TimeoutError)) throw t;
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[offline-resume] delivery promise timeout 5min",
                ])),
            )
            .sendLogs("offline-resume-promise-unresolved", { sampling: 0.01 }),
          o("WAWebMessageDeliveryCounters").logOfflineDeliveryWaitTimeout(
            o("WAWebMessageQueueImpl").getMessageQueueImpl(),
          ),
          !0
        );
      }
    }
    function $() {
      return o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd
        ? Promise.resolve()
        : new Promise(function (e) {
            o("WAWebBackendEventBus").BackendEventBus.onceOfflineDeliveryEnd(
              function () {
                return e();
              },
            );
          });
    }
    async function P() {
      (await o(
        "WAWebInboundMsgPersistedQueueAdapter",
      ).whenInboundMsgQueueRegistered(),
        o("WAWebInboundMsgPersistedQueueAdapter").getInboundMsgIntake() ==
          null &&
          (await o(
            "WAWebEventsWaitForOfflineDeliveryEnd",
          ).waitForOfflineDeliveryEnd()));
    }
    function N() {
      return (
        o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).isInboundMsgPersistedQueueRegistered() &&
        o("WAWebInboundMsgPersistedQueueAdapter").getInboundMsgIntake() == null
      );
    }
    function M() {
      return babelHelpers.extends({}, _);
    }
    function w(e, t, n, r) {
      var a = null;
      return o("WAWebOneQueue")
        .enqueueDroppableOnOneQueue({
          action: e,
          connection: r,
          dropOnDisconnect: n,
          inboundMsgOrder: t,
          isOffline: !0,
          waitForAdmission: async function () {
            ((a = F("offline")),
              await o(
                "WAWebEventsWaitForReadyForOffline",
              ).waitForOfflineProcessReady(),
              await o(
                "WAWebOfflineBacklogHold",
              ).waitForOfflineBacklogRelease());
          },
        })
        .finally(function () {
          return a == null ? void 0 : a();
        });
    }
    function A(e, t) {
      return t.finally(F(e));
    }
    function F(e) {
      return (
        _[e]++,
        function () {
          _[e]--;
        }
      );
    }
    function O(e, t) {
      return p.allChatQueue.enqueue(function () {
        return p.chatQueue.enqueue(e, async function () {
          return (
            await o(
              "WAWebEventsWaitForReadyForOffline",
            ).waitForOfflineProcessReady(),
            await o("WAWebOfflineBacklogHold").waitForOfflineBacklogRelease(),
            B(t)
          );
        });
      });
    }
    function B(e) {
      var t = o("WAWebOfflineBacklogHold").getLegacyOfflineBacklogRelease();
      if (t != null)
        return t.then(function () {
          return B(e);
        });
      o("WAWebOfflineBacklogHold").startLegacyOfflineBacklogAction();
      var n;
      try {
        n = e();
      } catch (e) {
        return (
          o("WAWebOfflineBacklogHold").finishLegacyOfflineBacklogAction(),
          Promise.reject(e)
        );
      }
      var a = n.then(
        function (e) {
          return { ok: !0, result: e };
        },
        function (e) {
          return { ok: !1, error: e };
        },
      );
      return o("WAPromiseTimeout")
        .promiseTimeout(a, d)
        .then(
          function (e) {
            if (
              (o("WAWebOfflineBacklogHold").finishLegacyOfflineBacklogAction(),
              !e.ok)
            )
              throw e.error;
            return e.result;
          },
          function (e) {
            if (!(e instanceof o("WACustomError").TimeoutError))
              throw (
                o("WAWebOfflineBacklogHold").finishLegacyOfflineBacklogAction(),
                e
              );
            return (
              a.then(function (e) {
                (o(
                  "WAWebOfflineBacklogHold",
                ).finishLegacyOfflineBacklogAction(),
                  e.ok ||
                    o("WALogger")
                      .ERROR(
                        s ||
                          (s = babelHelpers.taggedTemplateLiteralLoose([
                            "Legacy offline action failed after timeout",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e.error))
                      .sendLogs("legacy-message-queue-late-action-failure"));
              }),
              o("WALogger")
                .LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "Offline chat queue MAX_MESSAGE_DELAY exceeded",
                    ])),
                )
                .tags("messaging"),
              o("WAWebMessageDeliveryCounters").logMessageQueueTimeout(
                "offline",
                "legacy",
              ),
              null
            );
          },
        );
    }
    function W(e) {
      return (
        e !== o("WAWebHandleMsgCommon").MSG_CATEGORY.peer &&
        o("WAWebWaitForInitialChatsSynced").isWaitForInitialChatsSyncedPending()
      );
    }
    async function q(e) {
      var t = e.enqueue,
        n = e.skipOfflineWait,
        r = o("WAWebWorkerOnlineMessageAdmission").workerOnlineMessageAdmission
          .queue;
      return r != null
        ? n === !0
          ? t()
          : U({ enqueue: t, onlineAdmissionQueue: r })
        : (n !== !0 &&
            (await o(
              "WAWebEventsWaitForOfflineDeliveryEnd",
            ).waitForOfflineDeliveryEnd()),
          t());
    }
    async function U(e) {
      var t = e.enqueue,
        n = e.onlineAdmissionQueue,
        r = o(
          "WAWebEventsWaitForOfflineDeliveryEnd",
        ).waitForOfflineDeliveryEnd(),
        a = Promise.resolve(null);
      return (
        await n.enqueue(async function () {
          (await r, (a = t()));
        }),
        a
      );
    }
    function V(e, t) {
      return m.allChatQueue.enqueue(function () {
        return m.chatQueue.enqueue(e, function () {
          return o("WAPromiseTimeout")
            .promiseTimeout(t(), d)
            .catch(function (e) {
              if (e instanceof o("WACustomError").TimeoutError)
                return (
                  o("WALogger")
                    .LOG(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "Online chat queue MAX_MESSAGE_DELAY exceeded",
                        ])),
                    )
                    .tags("messaging"),
                  o("WAWebMessageDeliveryCounters").logMessageQueueTimeout(
                    "online",
                    "legacy",
                  ),
                  null
                );
              throw e;
            });
        });
      });
    }
    function H() {
      return p.allChatQueue.wait();
    }
    function G() {
      return m.allChatQueue.wait();
    }
    function z() {
      return (
        o("WAWebWorkerOnlineMessageAdmission").workerOnlineMessageAdmission
          .queue != null
      );
    }
    function j() {
      var e, t;
      return (e =
        (t = o("WAWebWorkerOnlineMessageAdmission").workerOnlineMessageAdmission
          .queue) == null
          ? void 0
          : t.wait()) != null
        ? e
        : Promise.resolve();
    }
    function K(e, t, n) {
      return !o("WAWebRuntimeEnvironmentUtils").isServiceWorker() &&
        e &&
        t === !0
        ? n != null
          ? n
          : o("WAWebCommsConnection").getInboundCommsConnection()
        : null;
    }
    function Q(e) {
      return o(
        "WAWebOneQueueConnectionAbortGuard",
      ).shouldSkipOneQueueOfflineWork(e)
        ? (o(
            "WAWebOneQueueConnectionAbortGuard",
          ).markOneQueueOfflineWorkSkippedOnAbort(e),
          !0)
        : !1;
    }
    ((l.configureWorkerOnlineMessageQueueTracking = f),
      (l.onMessageQueue = g),
      (l.admitStanzaTaskToOneQueue = E),
      (l.getMessageQueueDepth = M),
      (l.waitForLegacyOfflineMessageQueue = H),
      (l.waitForLegacyOnlineMessageQueue = G),
      (l.isWorkerOnlineMessageQueueTrackingEnabled = z),
      (l.waitForWorkerOnlineMessageAdmission = j));
  },
  98,
);
