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
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 2e4,
      d = {
        allChatQueue: new (o("WAWebPromiseQueue").PromiseQueue)(),
        chatQueue: new (o("WAPromiseQueue").PromiseQueueMap)(),
      },
      m = {
        allChatQueue: new (o("WAWebPromiseQueue").PromiseQueue)(),
        chatQueue: new (o("WAPromiseQueue").PromiseQueueMap)(),
      },
      p = { offline: 0, online: 0 };
    function _(e) {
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
    function f(e) {
      return o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled()
        ? v(e)
        : b(e);
    }
    function g(e) {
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
            mustWaitForEarlierInboundMsgs: C,
            waitForEarlierInboundMsgs: function () {
              return y(r, i === !0 ? void 0 : h(t));
            },
          });
    }
    function h(e) {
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
    async function y(e, t) {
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
    function C() {
      return (
        o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).isInboundMsgPersistedQueueRegistered() ||
        o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).isInboundMsgQueueRegistrationPending()
      );
    }
    async function b(e) {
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
        O(a) &&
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
            w("offline", F(s, t)))
          : (o(
              "WAWebOfflineResumeCounters",
            ).maybeLogOfflineMsgRoutedToOnlineQueue(r, "legacy"),
            o("WAWebMessageDeliveryCounters").logMessageQueueEnqueued(
              "online",
              "legacy",
            ),
            w(
              "online",
              B({
                enqueue: function () {
                  return q(s, t);
                },
                skipOfflineWait: i,
              }),
            ))
      );
    }
    async function v(e) {
      var t = e.action,
        n = e.dropOnDisconnect,
        r = e.isOffline,
        a = e.msgCategory,
        i = e.skipOfflineWait,
        l = z(r, n);
      if (
        j(l) ||
        (O(a) &&
          (await o(
            "WAWebWaitForInitialChatsSynced",
          ).waitForInitialChatsSynced(),
          j(l)))
      )
        return null;
      var s = g(e);
      return r &&
        !o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.isResumeFromRestartComplete()
        ? (o("WAWebMessageDeliveryCounters").logMessageQueueEnqueued(
            "offline",
            "one_queue",
          ),
          M(t, s, n, l))
        : S(t, s, r, i);
    }
    function S(e, t, n, r) {
      return (
        o("WAWebOfflineResumeCounters").maybeLogOfflineMsgRoutedToOnlineQueue(
          n,
          "one_queue",
        ),
        o("WAWebMessageDeliveryCounters").logMessageQueueEnqueued(
          "online",
          "one_queue",
        ),
        t != null && T()
          ? w("online", R(t, e))
          : w(
              "online",
              B({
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
    async function R(e, t) {
      var n = await D();
      return o("WAWebOneQueue").enqueueOnOneQueue({
        action: t,
        inboundMsgOrder: e,
        isOffline: !1,
        waitForAdmission: n
          ? void 0
          : o("WAWebEventsWaitForOfflineDeliveryEnd").waitForOfflineDeliveryEnd,
      });
    }
    async function L(e) {
      var t = e.dropOnDisconnect,
        n = e.handler,
        r = e.isOffline,
        a = e.msgCategory,
        i = e.onInboundDrainWaited,
        l = e.props,
        s = a === o("WAWebHandleMsgCommon").MSG_CATEGORY.peer,
        u = o("WAWebCommsConnection").getInboundCommsConnection(),
        c = z(r, t, u);
      return j(c) ||
        (O(a) &&
          (await o(
            "WAWebWaitForInitialChatsSynced",
          ).waitForInitialChatsSynced(),
          j(c)))
        ? "NO_ACK"
        : E({
            dropOnDisconnect: t,
            handler: n,
            inboundConnection: u,
            isOffline: r,
            isPeer: s,
            onInboundDrainWaited: i,
            props: l,
          });
    }
    function E(e) {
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
              mustWaitForEarlierInboundMsgs: P,
              waitForEarlierInboundMsgs: function () {
                return y(l);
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
              ((d = A("offline")),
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
        w(
          "online",
          k(i, c, function (e) {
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
    function k(e, t, n) {
      return e || !T()
        ? B({
            enqueue: function () {
              return n(t);
            },
          })
        : I(function (e) {
            return n(
              e
                ? o("WAWebInboundMsgPersistedQueueAdapter")
                    .whenInboundMsgQueueRegistered
                : $,
            );
          });
    }
    async function I(e) {
      var t = await D();
      return e(t);
    }
    function T() {
      return (
        !o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd &&
        !o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.isResumeOnSocketDisconnectInProgress()
      );
    }
    async function D() {
      try {
        return (
          await o("WAPromiseTimeout").promiseTimeout(
            Promise.race([
              Promise.all([
                o("WAWebOneQueue").waitForOneQueueOfflineEnd(),
                r("WAWebEventsWaitForMainStreamReadyMd")(),
              ]),
              x(),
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
    function x() {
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
    async function $() {
      (await o(
        "WAWebInboundMsgPersistedQueueAdapter",
      ).whenInboundMsgQueueRegistered(),
        o("WAWebInboundMsgPersistedQueueAdapter").getInboundMsgIntake() ==
          null &&
          (await o(
            "WAWebEventsWaitForOfflineDeliveryEnd",
          ).waitForOfflineDeliveryEnd()));
    }
    function P() {
      return (
        o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).isInboundMsgPersistedQueueRegistered() &&
        o("WAWebInboundMsgPersistedQueueAdapter").getInboundMsgIntake() == null
      );
    }
    function N() {
      return babelHelpers.extends({}, p);
    }
    function M(e, t, n, r) {
      var a = null;
      return o("WAWebOneQueue")
        .enqueueDroppableOnOneQueue({
          action: e,
          connection: r,
          dropOnDisconnect: n,
          inboundMsgOrder: t,
          isOffline: !0,
          waitForAdmission: async function () {
            ((a = A("offline")),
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
    function w(e, t) {
      return t.finally(A(e));
    }
    function A(e) {
      return (
        p[e]++,
        function () {
          p[e]--;
        }
      );
    }
    function F(e, t) {
      return m.allChatQueue.enqueue(function () {
        return m.chatQueue.enqueue(e, async function () {
          return (
            await o(
              "WAWebEventsWaitForReadyForOffline",
            ).waitForOfflineProcessReady(),
            await o("WAWebOfflineBacklogHold").waitForOfflineBacklogRelease(),
            o("WAPromiseTimeout")
              .promiseTimeout(t(), c)
              .catch(function (e) {
                if (e instanceof o("WACustomError").TimeoutError)
                  return (
                    o("WALogger")
                      .LOG(
                        s ||
                          (s = babelHelpers.taggedTemplateLiteralLoose([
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
                throw e;
              })
          );
        });
      });
    }
    function O(e) {
      return (
        e !== o("WAWebHandleMsgCommon").MSG_CATEGORY.peer &&
        o("WAWebWaitForInitialChatsSynced").isWaitForInitialChatsSyncedPending()
      );
    }
    async function B(e) {
      var t = e.enqueue,
        n = e.skipOfflineWait,
        r = o("WAWebWorkerOnlineMessageAdmission").workerOnlineMessageAdmission
          .queue;
      return r != null
        ? n === !0
          ? t()
          : W({ enqueue: t, onlineAdmissionQueue: r })
        : (n !== !0 &&
            (await o(
              "WAWebEventsWaitForOfflineDeliveryEnd",
            ).waitForOfflineDeliveryEnd()),
          t());
    }
    async function W(e) {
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
    function q(e, t) {
      return d.allChatQueue.enqueue(function () {
        return d.chatQueue.enqueue(e, function () {
          return o("WAPromiseTimeout")
            .promiseTimeout(t(), c)
            .catch(function (e) {
              if (e instanceof o("WACustomError").TimeoutError)
                return (
                  o("WALogger")
                    .LOG(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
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
    function U() {
      return m.allChatQueue.wait();
    }
    function V() {
      return d.allChatQueue.wait();
    }
    function H() {
      return (
        o("WAWebWorkerOnlineMessageAdmission").workerOnlineMessageAdmission
          .queue != null
      );
    }
    function G() {
      var e, t;
      return (e =
        (t = o("WAWebWorkerOnlineMessageAdmission").workerOnlineMessageAdmission
          .queue) == null
          ? void 0
          : t.wait()) != null
        ? e
        : Promise.resolve();
    }
    function z(e, t, n) {
      return !o("WAWebRuntimeEnvironmentUtils").isServiceWorker() &&
        e &&
        t === !0
        ? n != null
          ? n
          : o("WAWebCommsConnection").getInboundCommsConnection()
        : null;
    }
    function j(e) {
      return o(
        "WAWebOneQueueConnectionAbortGuard",
      ).shouldSkipOneQueueOfflineWork(e)
        ? (o(
            "WAWebOneQueueConnectionAbortGuard",
          ).markOneQueueOfflineWorkSkippedOnAbort(e),
          !0)
        : !1;
    }
    ((l.configureWorkerOnlineMessageQueueTracking = _),
      (l.onMessageQueue = f),
      (l.admitStanzaTaskToOneQueue = L),
      (l.getMessageQueueDepth = N),
      (l.waitForLegacyOfflineMessageQueue = U),
      (l.waitForLegacyOnlineMessageQueue = V),
      (l.isWorkerOnlineMessageQueueTrackingEnabled = H),
      (l.waitForWorkerOnlineMessageAdmission = G));
  },
  98,
);
