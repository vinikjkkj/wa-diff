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
    "WAWebDanglingReceiptQueue",
    "WAWebEventsWaitForReadyForOffline",
    "WAWebInboundMsgPersistedQueueAdapter",
    "WAWebMessageDeliveryCounters",
    "WAWebMessageQueueImpl",
    "WAWebNoop",
    "WAWebOfflineResumeCounters",
    "WAWebOneQueuePromiseScheduler",
    "WAWebOneQueueWork",
    "WAWebSignalStateOneQueueFlushable",
    "getErrorSafe",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 1,
      m = 200,
      p = 200,
      _ = "waweb",
      f = 2e4,
      g = null,
      h = null,
      y = null,
      C = null,
      b = 0,
      v = 0,
      S = new Map(),
      R = 0,
      L = !1,
      E = -1 / 0,
      k = null,
      I = new Set(),
      T = new Set(),
      D = Promise.resolve(),
      x = Promise.resolve(),
      $ = Promise.resolve(),
      P = Promise.resolve(),
      N = 0;
    o("WAWebOneQueueWork").oneQueueWork.current = {
      hasWork: re,
      waitUntilDrained: ve,
    };
    function M() {
      return (
        g != null ||
          (g = new (o("WAOneQueue").WAOneQueue)({
            castAcks: function (t) {
              return (
                (L = !1),
                Promise.all([
                  me(t),
                  o(
                    "WAWebInboundMsgPersistedQueueAdapter",
                  ).sendInboundMsgPersistedQueueReceipts(),
                ]).then(r("WAWebNoop"))
              );
            },
            context: {},
            danglingQueue: o("WAWebDanglingReceiptQueue").danglingReceiptQueue,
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
              lifecycleListener: se,
              name: _,
              timeoutMs: f,
            }),
          })),
        g
      );
    }
    function w(e) {
      var t = e.action,
        n = e.inboundMsgOrder,
        r = e.isOffline,
        a = e.waitForAdmission,
        i = function () {
          var e = M().enqueue(
            function () {
              return t(ue());
            },
            { flush: !r, operationType: "wa_web_message_queue" },
          );
          return (r && (D = e), e);
        },
        l = ee(i, a, n, r);
      return l.catch(function (e) {
        throw (
          e instanceof o("TaskSchedulerError").TaskSchedulerTimeoutError &&
            o("WAWebMessageDeliveryCounters").logMessageQueueTimeout(
              r ? "offline" : "online",
              "one_queue",
            ),
          e
        );
      });
    }
    function A(e) {
      var t = e.handler,
        n = e.inboundMsgOrder,
        r = e.isOffline,
        a = e.props,
        i = e.waitForAdmission,
        l = function () {
          var e = M().handleStanza(async function () {
            var e = await t(ue());
            return (e !== "NO_ACK" && e !== "CLOSE_SOCKET" && (L = !0), e);
          }, a);
          return (a.offline != null && (D = e), e);
        };
      return ee(l, i, n, r).catch(function (e) {
        throw (
          e instanceof o("TaskSchedulerError").TaskSchedulerTimeoutError &&
            o("WAWebMessageDeliveryCounters").logMessageQueueTimeout(
              a.offline != null ? "offline" : "online",
              "one_queue",
            ),
          e
        );
      });
    }
    function F(e) {
      var t = e.attrs.offline;
      if (!t) return W;
      var n = O();
      if (n == null) return W;
      var r = parseInt(String(t), 10);
      n.isOfflineProcessReady ? q(r) : n.offlineCountsBeforeReady.push(r);
      var o = function () {
        return V(n);
      };
      return e.tag === "message" || e.tag === "status" ? o : (o(), W);
    }
    function O() {
      var e,
        t,
        n,
        r = (e = o("WAComms").getComms()) == null ? void 0 : e.socketId;
      return (
        r !== h &&
          ((t = C) == null ? void 0 : t.socketId) !== r &&
          o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() &&
          (C = B(r)),
        ((n = C) == null ? void 0 : n.socketId) === r ? C : null
      );
    }
    function B(e) {
      return {
        hasOfflinePreview: !1,
        isOfflineProcessReady: !1,
        offlineCountsBeforeReady: [],
        processedBeforeReady: 0,
        socketId: e,
      };
    }
    function W() {}
    function q(e) {
      (z().stanzaArrived(e), U(e));
    }
    function U(e) {
      (b > 0 && v >= b) || (v++, z().stanzaReceived(e));
    }
    function V(e) {
      if (H(e)) {
        if (!e.isOfflineProcessReady) {
          e.processedBeforeReady++;
          return;
        }
        var t = z();
        (t.stanzaProcessed(), t.shouldFlash() && G());
      }
    }
    function H(e) {
      var t;
      return (
        e === C &&
        e.socketId ===
          ((t = o("WAComms").getComms()) == null ? void 0 : t.socketId)
      );
    }
    function G() {
      Z(T, function () {
        return M().enqueue(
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
    function z() {
      return (
        y != null ||
          (y = new (o("WAPullMode").PullMode)(
            function (e) {
              var t = Math.max(
                d,
                Math.min(o("WAPullMode").defaultOfflineBatchSize(e), j()),
              );
              return ((b += t), t);
            },
            { delayCount: p, isAdaptiveLowWatermarkEnabled: K },
          )),
        y
      );
    }
    function j() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "web_message_processing_cache_size",
      );
      return b === 0 ? Math.min(e, m) : e;
    }
    function K() {
      return r("qex")._("6062") === !0;
    }
    function Q(e) {
      var t = X();
      if (!(e > 0 && (t == null ? void 0 : t.hasOfflinePreview) === !0)) {
        var n = e > 0 ? (t != null ? t : B(h)) : null;
        ((C = n),
          (b = 0),
          (v = 0),
          z().offlineStart(),
          n != null &&
            ((n.hasOfflinePreview = !0),
            o("WAWebEventsWaitForReadyForOffline")
              .waitForOfflineProcessReady()
              .then(function () {
                return Y(n);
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
    function X() {
      var e = C;
      return e != null && !e.isOfflineProcessReady && e.socketId === h
        ? e
        : null;
    }
    function Y(e) {
      if (((e.isOfflineProcessReady = !0), !!H(e))) {
        e.offlineCountsBeforeReady.forEach(q);
        for (var t = z(), n = !1, r = 0; r < e.processedBeforeReady; r++)
          (t.stanzaProcessed(), (n = t.shouldFlash() || n));
        n && G();
      }
    }
    function J() {
      var e;
      ((C = null), (e = y) == null || e.clear());
    }
    function Z(e, t) {
      return e.size === 0 ? t() : Promise.allSettled(Array.from(e)).then(t);
    }
    function ee(e, t, n, r) {
      return n != null ? te(e, t, n, r) : t == null ? e() : ie(t, e, r);
    }
    function te(e, t, n, o) {
      var a = n.mustWaitForEarlierInboundMsgs,
        i = n.waitForEarlierInboundMsgs,
        l = Promise.all([P, o ? null : $, t == null ? void 0 : t()]),
        s = Promise.all([x, l]).then(async function () {
          a() && (await ae(), await i());
        });
      N++;
      var u = ie(
          function () {
            return s;
          },
          e,
          o,
          l,
        ),
        c = function () {
          N--;
        };
      return (
        s.then(c, c),
        o
          ? ((x = s.catch(r("WAWebNoop"))), (P = l.catch(r("WAWebNoop"))))
          : ($ = s.catch(r("WAWebNoop"))),
        u
      );
    }
    function ne() {
      return S.size > 0;
    }
    function re() {
      return (
        R > 0 ||
        o(
          "WAWebInboundMsgPersistedQueueAdapter",
        ).hasUnflushedInboundMsgWork() ||
        L
      );
    }
    function oe() {
      return N > 0;
    }
    function ae() {
      return M().enqueue(
        function () {
          return Promise.resolve();
        },
        { flush: !1, operationType: "wa_web_inbound_msg_barrier" },
      );
    }
    function ie(e, t, n, r) {
      var o = e();
      return (n && (le(I, o), le(T, r != null ? r : o)), o.then(t));
    }
    function le(e, t) {
      e.add(t);
      var n = function () {
        e.delete(t);
      };
      t.then(n, n);
    }
    function se(e) {
      var t = self.performance.now();
      e: {
        var n = e;
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "queued" &&
          "taskId" in n
        ) {
          var r = n.taskId;
          (S.set(r, t), R++);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "granted" &&
          "taskId" in n
        ) {
          var o,
            a = n.taskId,
            i = Math.max((o = S.get(a)) != null ? o : t, E);
          (S.delete(a), (k = { gateWaitMs: Math.max(t - i, 0), grantedAt: t }));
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
          ((E = t), R--);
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
    function ue() {
      var e = k;
      return (
        (k = null),
        e == null
          ? null
          : {
              gateWaitMs: e.gateWaitMs,
              tickWaitMs: self.performance.now() - e.grantedAt,
            }
      );
    }
    function ce(e) {
      if (o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled()) {
        var t = M();
        (pe(t),
          t.handleOfflineStartStanza({
            appdata: 0,
            count: e.count,
            message: e.message,
            notification: e.notification,
            receipt: e.receipt,
          }),
          Q(e.count));
      }
    }
    function de() {
      var e;
      if (o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled()) {
        var t = M();
        (h !== ((e = o("WAComms").getComms()) == null ? void 0 : e.socketId) &&
          pe(t),
          J(),
          fe(t));
      }
    }
    function me(e) {
      var t,
        n = (t = o("WAComms").getComms()) == null ? void 0 : t.socketId,
        r = [];
      return (
        e.forEach(function (e) {
          var t = e.response,
            a = e.socketId;
          t === "NO_ACK" ||
            t === "CLOSE_SOCKET" ||
            (a === n ? o("WAComms").castSmaxStanza(t) : r.push(t));
        }),
        o("WAWebDanglingReceiptQueue").keepAcksInDanglingQueue(r)
      );
    }
    function pe(e) {
      var t;
      (e.newConnection(),
        (h = (t = o("WAComms").getComms()) == null ? void 0 : t.socketId));
    }
    function _e() {
      var e;
      o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() &&
        (((e = C) == null ? void 0 : e.isOfflineProcessReady) !== !1 && J(),
        fe(M()));
    }
    function fe(e) {
      var t = h;
      Z(I, function () {
        return e.handleOfflineEndStanza(t);
      })
        .then(function () {
          return ge(t);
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
    function ge(e) {
      var t = e != null && e !== h ? "replaced" : "dropped",
        n = M().waitForWAInfraOfflineSyncEnd();
      return he(n).then(function (e) {
        e &&
          o("WAWebOfflineResumeCounters").logOneQueueOfflineEndNotResolved(t);
      });
    }
    function he(e) {
      var t = {};
      return Promise.race([e, Promise.resolve(t)]).then(function (e) {
        return e === t;
      }, o("WAWebBoolFunc").returnFalse);
    }
    function ye() {
      return M().waitForWAInfraOfflineSyncEnd();
    }
    async function Ce() {
      (I.size > 0 && (await Promise.allSettled(Array.from(I))),
        await D.catch(W));
    }
    async function be() {
      (I.size > 0 && (await Promise.allSettled(Array.from(I))), await ve());
    }
    async function ve() {
      try {
        await M().enqueue(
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
    ((l.getWAWebOneQueue = M),
      (l.enqueueOnOneQueue = w),
      (l.handleStanzaOnOneQueue = A),
      (l.countOfflineStanzaForPullMode = F),
      (l.hasQueuedOneQueueTasks = ne),
      (l.hasOneQueueWork = re),
      (l.hasOrderedAdmissionsWaiting = oe),
      (l.handleOneQueueOfflineStart = ce),
      (l.handleOneQueueOfflineIb = de),
      (l.handleOneQueueOfflineEnd = _e),
      (l.waitForOneQueueOfflineEnd = ye),
      (l.waitForOneQueueOfflineWorkProcessed = Ce),
      (l.waitForOneQueueOfflineWorkDrained = be));
  },
  98,
);
