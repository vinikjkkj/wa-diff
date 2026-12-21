__d(
  "WAWebOneQueue",
  [
    "TaskSchedulerError",
    "TaskSchedulerPriority",
    "WAComms",
    "WALogger",
    "WAOfflineUtils",
    "WAOneQueue",
    "WAPullMode",
    "WAWebABProps",
    "WAWebBoolFunc",
    "WAWebCommsConnection",
    "WAWebDanglingReceiptQueue",
    "WAWebEventsWaitForReadyForOffline",
    "WAWebInboundMsgPersistedQueueAdapter",
    "WAWebMessageDeliveryCounters",
    "WAWebMessageQueueImpl",
    "WAWebNoop",
    "WAWebNullFunc",
    "WAWebOfflineResumeCounters",
    "WAWebOneQueueConnectionAbortGuard",
    "WAWebOneQueuePromiseScheduler",
    "WAWebOneQueueWork",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebSignalStateOneQueueFlushable",
    "getErrorSafe",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = ["dropOnDisconnect"],
      m = 1,
      p = 200,
      _ = 200,
      f = "waweb",
      g = 2e4,
      h = null,
      y = null,
      C = null,
      b = null,
      v = 0,
      S = 0,
      R = new Map(),
      L = new WeakMap(),
      E = 0,
      k = !1,
      I = -1 / 0,
      T = null,
      D = new Set(),
      x = new Set(),
      $ = Promise.resolve(),
      P = Promise.resolve(),
      N = Promise.resolve(),
      M = Promise.resolve(),
      w = 0;
    o("WAWebOneQueueWork").oneQueueWork.current = {
      hasWork: se,
      waitUntilDrained: De,
    };
    function A() {
      return (
        h != null ||
          (h = new (o("WAOneQueue").WAOneQueue)({
            castAcks: function (t) {
              return (
                (k = !1),
                Promise.all([
                  Ce(t),
                  o(
                    "WAWebInboundMsgPersistedQueueAdapter",
                  ).sendInboundMsgPersistedQueueReceipts(),
                ]).then(r("WAWebNoop"))
              );
            },
            context: {},
            danglingQueue: { clear: ye },
            enqueuePriority: o("TaskSchedulerPriority").NORMAL_PRIORITY,
            flushables: [
              o("WAWebInboundMsgPersistedQueueAdapter")
                .inboundMsgPersistedQueueAdapterFlushable,
              o("WAWebSignalStateOneQueueFlushable")
                .signalStateOneQueueFlushable,
            ],
            mode: o("WAOfflineUtils").ServerRPCMode.ONLINE,
            pullMode: {
              clear: function () {},
              offlineStart: function () {},
              shouldFlash: o("WAWebBoolFunc").returnFalse,
              stanzaArrived: function () {},
              stanzaProcessed: function () {},
              stanzaReceived: function () {},
            },
            scheduler: o(
              "WAWebOneQueuePromiseScheduler",
            ).makeOneQueuePromiseScheduler({
              lifecycleListener: pe,
              name: f,
              timeoutMs: g,
            }),
          })),
        h
      );
    }
    function F(e) {
      return B(e, null, null);
    }
    function O(e) {
      var t = e.dropOnDisconnect,
        n = babelHelpers.objectWithoutPropertiesLoose(e, d),
        r = he(n.isOffline, t === !0, n.connection);
      return B(n, r, r != null ? o("WAWebNullFunc").returnNull : null);
    }
    function B(e, t, n) {
      var r,
        a = e.action,
        i = e.inboundMsgOrder,
        l = e.isOffline,
        s = e.waitForAdmission,
        u = o(
          "WAWebOneQueueConnectionAbortGuard",
        ).trackOneQueueConnectionAbortSkip(t, n),
        c = function () {
          var e = A().enqueue(
            function () {
              return u != null &&
                o(
                  "WAWebOneQueueConnectionAbortGuard",
                ).shouldSkipOneQueueOfflineWork(t)
                ? (_e(), Promise.resolve(u.skipOnAbort()))
                : (u == null || u.markStarted(), a(_e()));
            },
            { flush: !l, operationType: "wa_web_message_queue" },
          );
          return (l && ($ = e), e);
        },
        d = ae(
          c,
          s,
          i,
          l,
          (r = u == null ? void 0 : u.skipOnAbort) != null ? r : n,
          t,
        );
      return d
        .finally(function () {
          return u == null ? void 0 : u.markStarted();
        })
        .catch(function (e) {
          throw (
            e instanceof o("TaskSchedulerError").TaskSchedulerTimeoutError &&
              o("WAWebMessageDeliveryCounters").logMessageQueueTimeout(
                l ? "offline" : "online",
                "one_queue",
              ),
            e
          );
        });
    }
    function W(e) {
      var t,
        n = e.connection,
        r = e.dropOnDisconnect,
        a = e.handler,
        i = e.inboundMsgOrder,
        l = e.isOffline,
        s = e.props,
        u = e.waitForAdmission,
        c =
          n != null ? n : o("WAWebCommsConnection").getInboundCommsConnection(),
        d = he(l, r === !0, c),
        m =
          d != null
            ? function () {
                return "NO_ACK";
              }
            : null,
        p = o(
          "WAWebOneQueueConnectionAbortGuard",
        ).trackOneQueueConnectionAbortSkip(d, m),
        _ = function () {
          var e = A().handleStanza(async function () {
            if (
              p != null &&
              o(
                "WAWebOneQueueConnectionAbortGuard",
              ).shouldSkipOneQueueOfflineWork(d)
            )
              return (_e(), p.skipOnAbort());
            p == null || p.markStarted();
            var e = await a(_e());
            return (
              e !== "NO_ACK" && e !== "CLOSE_SOCKET" && (L.set(e, c), (k = !0)),
              e
            );
          }, s);
          return (s.offline != null && ($ = e), e);
        };
      return ae(
        _,
        u,
        i,
        l,
        (t = p == null ? void 0 : p.skipOnAbort) != null ? t : m,
        d,
      )
        .finally(function () {
          return p == null ? void 0 : p.markStarted();
        })
        .catch(function (e) {
          throw (
            e instanceof o("TaskSchedulerError").TaskSchedulerTimeoutError &&
              o("WAWebMessageDeliveryCounters").logMessageQueueTimeout(
                s.offline != null ? "offline" : "online",
                "one_queue",
              ),
            e
          );
        });
    }
    function q(e) {
      var t = e.attrs.offline;
      if (!t) return G;
      var n = U();
      if (n == null) return G;
      var r = parseInt(String(t), 10);
      n.isOfflineProcessReady ? z(r) : n.offlineCountsBeforeReady.push(r);
      var o = function () {
        return K(n);
      };
      return e.tag === "message" || e.tag === "status" ? o : (o(), G);
    }
    function U() {
      var e = o("WAWebCommsConnection").getInboundCommsConnection();
      return (
        V(e) && (b = H(e)),
        b != null &&
        !o("WAWebCommsConnection").isInboundConnectionStale(b.connection) &&
        o("WAWebCommsConnection").isSameCommsConnection(b.connection, e)
          ? b
          : null
      );
    }
    function V(e) {
      return o("WAWebCommsConnection").isInboundConnectionStale(e) ||
        (b != null &&
          !o("WAWebCommsConnection").isInboundConnectionStale(b.connection) &&
          o("WAWebCommsConnection").isSameCommsConnection(b.connection, e))
        ? !1
        : (y == null ||
            o("WAWebCommsConnection").isInboundConnectionStale(y) ||
            !o("WAWebCommsConnection").isSameCommsConnection(y, e)) &&
            o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled();
    }
    function H(e) {
      return (
        e === void 0 &&
          (e = o("WAWebCommsConnection").getInboundCommsConnection()),
        {
          connection: e,
          hasOfflinePreview: !1,
          isOfflineProcessReady: !1,
          offlineCountsBeforeReady: [],
          processedBeforeReady: 0,
        }
      );
    }
    function G() {}
    function z(e) {
      (Y().stanzaArrived(e), j(e));
    }
    function j(e) {
      (v > 0 && S >= v) || (S++, Y().stanzaReceived(e));
    }
    function K(e) {
      if (Q(e)) {
        if (!e.isOfflineProcessReady) {
          e.processedBeforeReady++;
          return;
        }
        var t = Y();
        (t.stanzaProcessed(), t.shouldFlash() && X());
      }
    }
    function Q(e) {
      return (
        e === b &&
        !o("WAWebCommsConnection").isInboundConnectionStale(e.connection) &&
        o("WAWebCommsConnection").isSameCommsConnection(
          e.connection,
          o("WAWebCommsConnection").getCommsConnection(),
        )
      );
    }
    function X() {
      oe(x, function () {
        return A().enqueue(
          function () {
            return Promise.resolve();
          },
          {
            flush: !0,
            flushReason: "offlineBatch",
            operationType: "wa_web_offline_batch_flush",
          },
        );
      }).catch(function (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[one-queue] offline batch flush failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("one-queue-offline-batch-flush-failed", { sampling: 0.01 });
      });
    }
    function Y() {
      return (
        C != null ||
          (C = new (o("WAPullMode").PullMode)(
            function (e) {
              var t = Math.max(
                m,
                Math.min(o("WAPullMode").defaultOfflineBatchSize(e), J()),
              );
              return ((v += t), t);
            },
            { delayCount: _, isAdaptiveLowWatermarkEnabled: Z },
          )),
        C
      );
    }
    function J() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "web_message_processing_cache_size",
      );
      return v === 0 ? Math.min(e, p) : e;
    }
    function Z() {
      return r("qex")._("6062") === !0;
    }
    function ee(e) {
      var t = te();
      if (!(e > 0 && (t == null ? void 0 : t.hasOfflinePreview) === !0)) {
        var n =
          e > 0
            ? t != null
              ? t
              : H(
                  y != null
                    ? y
                    : o("WAWebCommsConnection").getCommsConnection(),
                )
            : null;
        ((b = n),
          (v = 0),
          (S = 0),
          Y().offlineStart(),
          n != null &&
            ((n.hasOfflinePreview = !0),
            o("WAWebEventsWaitForReadyForOffline")
              .waitForOfflineProcessReady()
              .then(function () {
                return ne(n);
              })
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[one-queue] offline process ready wait failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("one-queue-offline-process-ready-failed");
              })));
      }
    }
    function te() {
      var e = b;
      return e != null &&
        !o("WAWebCommsConnection").isInboundConnectionStale(e.connection) &&
        !e.isOfflineProcessReady &&
        y != null &&
        o("WAWebCommsConnection").isSameCommsConnection(e.connection, y)
        ? e
        : null;
    }
    function ne(e) {
      if (((e.isOfflineProcessReady = !0), !!Q(e))) {
        e.offlineCountsBeforeReady.forEach(z);
        for (var t = Y(), n = !1, r = 0; r < e.processedBeforeReady; r++)
          (t.stanzaProcessed(), (n = t.shouldFlash() || n));
        n && X();
      }
    }
    function re() {
      var e;
      ((b = null), (e = C) == null || e.clear());
    }
    function oe(e, t) {
      return e.size === 0 ? t() : Promise.allSettled(Array.from(e)).then(t);
    }
    function ae(e, t, n, r, a, i) {
      return a != null &&
        o("WAWebOneQueueConnectionAbortGuard").shouldSkipOneQueueOfflineWork(i)
        ? Promise.resolve(a())
        : n != null
          ? ie(e, t, n, r, a, i)
          : t == null
            ? e()
            : de(t, e, r, void 0, a, i);
    }
    function ie(e, t, n, a, i, l) {
      var s = n.mustWaitForEarlierInboundMsgs,
        u = n.waitForEarlierInboundMsgs,
        c = Promise.all([M, a ? null : N, t == null ? void 0 : t()]),
        d = Promise.all([P, c]).then(async function () {
          if (
            !(
              i != null &&
              o(
                "WAWebOneQueueConnectionAbortGuard",
              ).shouldSkipOneQueueOfflineWork(l)
            ) &&
            s()
          ) {
            if (
              (await ce(),
              i != null &&
                o(
                  "WAWebOneQueueConnectionAbortGuard",
                ).shouldSkipOneQueueOfflineWork(l))
            )
              return;
            await u();
          }
        });
      w++;
      var m = de(
          function () {
            return d;
          },
          e,
          a,
          c,
          i,
          l,
        ),
        p = function () {
          w--;
        };
      return (
        d.then(p, p),
        a
          ? ((P = d.catch(r("WAWebNoop"))), (M = c.catch(r("WAWebNoop"))))
          : (N = d.catch(r("WAWebNoop"))),
        m
      );
    }
    function le() {
      return R.size > 0;
    }
    function se() {
      return (
        E > 0 ||
        o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).hasUnflushedInboundMsgWork() ||
        k
      );
    }
    function ue() {
      return w > 0;
    }
    function ce() {
      return A().enqueue(
        function () {
          return Promise.resolve();
        },
        { flush: !1, operationType: "wa_web_inbound_msg_barrier" },
      );
    }
    function de(e, t, n, r, a, i) {
      var l = e();
      return (
        n && (me(D, l), me(x, r != null ? r : l)),
        l.then(function () {
          return a != null &&
            o(
              "WAWebOneQueueConnectionAbortGuard",
            ).shouldSkipOneQueueOfflineWork(i)
            ? a()
            : t();
        })
      );
    }
    function me(e, t) {
      e.add(t);
      var n = function () {
        e.delete(t);
      };
      t.then(n, n);
    }
    function pe(e) {
      var t = self.performance.now();
      e: {
        var n = e;
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "queued" &&
          "taskId" in n
        ) {
          var r = n.taskId;
          (R.set(r, t), E++);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "granted" &&
          "taskId" in n
        ) {
          var o,
            a = n.taskId,
            i = Math.max((o = R.get(a)) != null ? o : t, I);
          (R.delete(a), (T = { gateWaitMs: Math.max(t - i, 0), grantedAt: t }));
          break e;
        }
        if (
          (((typeof n == "object" && n !== null) || typeof n == "function") &&
            n.type === "completed") ||
          (((typeof n == "object" && n !== null) || typeof n == "function") &&
            n.type === "failed") ||
          (((typeof n == "object" && n !== null) || typeof n == "function") &&
            n.type === "stuck")
        ) {
          ((I = t), E--);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "promoted"
        )
          break e;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            n,
        );
      }
    }
    function _e() {
      var e = T;
      return (
        (T = null),
        e == null
          ? null
          : {
              gateWaitMs: e.gateWaitMs,
              tickWaitMs: self.performance.now() - e.grantedAt,
            }
      );
    }
    function fe(e) {
      if (o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled()) {
        o(
          "WAWebOneQueueConnectionAbortGuard",
        ).bumpOneQueueOfflinePreviewToken();
        var t = A();
        (be(t),
          t.handleOfflineStartStanza({
            appdata: 0,
            count: e.count,
            message: e.message,
            notification: e.notification,
            receipt: e.receipt,
          }),
          ee(e.count));
      }
    }
    function ge() {
      if (
        o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() &&
        !o("WAWebCommsConnection").isInboundConnectionStale(
          o("WAWebCommsConnection").getInboundCommsConnection(),
        )
      ) {
        var e = A();
        ((y == null ||
          !o("WAWebCommsConnection").isSameCommsConnection(
            y,
            o("WAWebCommsConnection").getCommsConnection(),
          )) &&
          be(e),
          re(),
          Se(e));
      }
    }
    function he(e, t, n) {
      return !o("WAWebRuntimeEnvironmentUtils").isServiceWorker() && e && t
        ? n != null
          ? n
          : o("WAWebCommsConnection").getInboundCommsConnection()
        : null;
    }
    function ye() {
      return y != null && !o("WAWebCommsConnection").isCommsConnectionOpen(y)
        ? Promise.resolve()
        : o("WAWebDanglingReceiptQueue").danglingReceiptQueue.clear();
    }
    function Ce(e) {
      var t = o("WAWebCommsConnection").getCommsConnection(),
        n = [];
      return (
        e.forEach(function (e) {
          var r,
            a = e.response,
            i = e.socketId;
          if (!(a === "NO_ACK" || a === "CLOSE_SOCKET")) {
            var l =
              (r = L.get(a)) != null
                ? r
                : { rebuildCount: t.rebuildCount, socketId: i };
            o("WAWebCommsConnection").isCommsConnectionOpen(l)
              ? o("WAComms").castSmaxStanza(a)
              : n.push(a);
          }
        }),
        o("WAWebDanglingReceiptQueue").keepAcksInDanglingQueue(n)
      );
    }
    function be(e) {
      (e.newConnection(), (y = o("WAWebCommsConnection").getCommsConnection()));
    }
    function ve() {
      var e;
      o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() &&
        (((e = b) == null ? void 0 : e.isOfflineProcessReady) !== !1 && re(),
        Se(A()));
    }
    function Se(e) {
      var t = y;
      oe(D, function () {
        return Re(t) || o("WAWebCommsConnection").isInboundConnectionStale(t)
          ? e.enqueue(
              function () {
                return Promise.resolve();
              },
              {
                flush: !0,
                flushReason: "endOfOQ",
                operationType: "wa_web_offline_drain",
              },
            )
          : e.handleOfflineEndStanza(t == null ? void 0 : t.socketId);
      })
        .then(function () {
          return Le(t);
        })
        .catch(function (e) {
          o("WALogger").ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[one-queue] offline_end failed: ",
                "",
              ])),
            e,
          );
        });
    }
    function Re(e) {
      return (
        (e == null ? void 0 : e.socketId) != null &&
        (y == null || !o("WAWebCommsConnection").isSameCommsConnection(e, y))
      );
    }
    function Le(e) {
      var t = Re(e) ? "replaced" : "dropped",
        n = A().waitForWAInfraOfflineSyncEnd();
      return Ee(n).then(function (e) {
        e &&
          o("WAWebOfflineResumeCounters").logOneQueueOfflineEndNotResolved(t);
      });
    }
    function Ee(e) {
      var t = {};
      return Promise.race([e, Promise.resolve(t)]).then(function (e) {
        return e === t;
      }, o("WAWebBoolFunc").returnFalse);
    }
    function ke() {
      return A().waitForWAInfraOfflineSyncEnd();
    }
    async function Ie() {
      (D.size > 0 && (await Promise.allSettled(Array.from(D))),
        await $.catch(G));
    }
    async function Te() {
      (D.size > 0 && (await Promise.allSettled(Array.from(D))), await De());
    }
    async function De() {
      try {
        await A().enqueue(
          function () {
            return Promise.resolve();
          },
          { flush: !0, operationType: "wa_web_offline_drain" },
        );
      } catch (e) {
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[one-queue] offline drain failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("one-queue-offline-drain-failed", { sampling: 0.01 });
      }
    }
    ((l.getWAWebOneQueue = A),
      (l.enqueueOnOneQueue = F),
      (l.enqueueDroppableOnOneQueue = O),
      (l.handleStanzaOnOneQueue = W),
      (l.countOfflineStanzaForPullMode = q),
      (l.hasQueuedOneQueueTasks = le),
      (l.hasOneQueueWork = se),
      (l.hasOrderedAdmissionsWaiting = ue),
      (l.handleOneQueueOfflineStart = fe),
      (l.handleOneQueueOfflineIb = ge),
      (l.handleOneQueueOfflineEnd = ve),
      (l.waitForOneQueueOfflineEnd = ke),
      (l.waitForOneQueueOfflineWorkProcessed = Ie),
      (l.waitForOneQueueOfflineWorkDrained = Te));
  },
  98,
);
