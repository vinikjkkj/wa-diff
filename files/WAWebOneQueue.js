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
      L = -1 / 0,
      E = null,
      k = new Set(),
      I = new Set(),
      T = Promise.resolve(),
      D = Promise.resolve(),
      x = Promise.resolve(),
      $ = Promise.resolve(),
      P = 0;
    o("WAWebOneQueueWork").oneQueueWork.current = {
      hasWork: ne,
      waitUntilDrained: Ce,
    };
    function N() {
      return (
        g != null ||
          (g = new (o("WAOneQueue").WAOneQueue)({
            castAcks: function (t) {
              return Promise.all([
                de(t),
                o(
                  "WAWebInboundMsgPersistedQueueAdapter",
                ).sendInboundMsgPersistedQueueReceipts(),
              ]).then(r("WAWebNoop"));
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
              lifecycleListener: le,
              name: _,
              timeoutMs: f,
            }),
          })),
        g
      );
    }
    function M(e) {
      var t = e.action,
        n = e.inboundMsgOrder,
        r = e.isOffline,
        a = e.waitForAdmission,
        i = function () {
          var e = N().enqueue(
            function () {
              return t(se());
            },
            { flush: !r, operationType: "wa_web_message_queue" },
          );
          return (r && (T = e), e);
        },
        l = Z(i, a, n, r);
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
    function w(e) {
      var t = e.handler,
        n = e.inboundMsgOrder,
        r = e.isOffline,
        a = e.props,
        i = e.waitForAdmission,
        l = function () {
          var e = N().handleStanza(function () {
            return t(se());
          }, a);
          return (a.offline != null && (T = e), e);
        };
      return Z(l, i, n, r).catch(function (e) {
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
    function A(e) {
      var t = e.attrs.offline;
      if (!t) return B;
      var n = F();
      if (n == null) return B;
      var r = parseInt(String(t), 10);
      n.isOfflineProcessReady ? W(r) : n.offlineCountsBeforeReady.push(r);
      var o = function () {
        return U(n);
      };
      return e.tag === "message" || e.tag === "status" ? o : (o(), B);
    }
    function F() {
      var e,
        t,
        n,
        r = (e = o("WAComms").getComms()) == null ? void 0 : e.socketId;
      return (
        r !== h &&
          ((t = C) == null ? void 0 : t.socketId) !== r &&
          o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() &&
          (C = O(r)),
        ((n = C) == null ? void 0 : n.socketId) === r ? C : null
      );
    }
    function O(e) {
      return {
        hasOfflinePreview: !1,
        isOfflineProcessReady: !1,
        offlineCountsBeforeReady: [],
        processedBeforeReady: 0,
        socketId: e,
      };
    }
    function B() {}
    function W(e) {
      (G().stanzaArrived(e), q(e));
    }
    function q(e) {
      (b > 0 && v >= b) || (v++, G().stanzaReceived(e));
    }
    function U(e) {
      if (V(e)) {
        if (!e.isOfflineProcessReady) {
          e.processedBeforeReady++;
          return;
        }
        var t = G();
        (t.stanzaProcessed(), t.shouldFlash() && H());
      }
    }
    function V(e) {
      var t;
      return (
        e === C &&
        e.socketId ===
          ((t = o("WAComms").getComms()) == null ? void 0 : t.socketId)
      );
    }
    function H() {
      J(I, function () {
        return N().enqueue(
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
    function G() {
      return (
        y != null ||
          (y = new (o("WAPullMode").PullMode)(
            function (e) {
              var t = Math.max(
                d,
                Math.min(o("WAPullMode").defaultOfflineBatchSize(e), z()),
              );
              return ((b += t), t);
            },
            { delayCount: p, isAdaptiveLowWatermarkEnabled: j },
          )),
        y
      );
    }
    function z() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "web_message_processing_cache_size",
      );
      return b === 0 ? Math.min(e, m) : e;
    }
    function j() {
      return r("qex")._("6062") === !0;
    }
    function K(e) {
      var t = Q();
      if (!(e > 0 && (t == null ? void 0 : t.hasOfflinePreview) === !0)) {
        var n = e > 0 ? (t != null ? t : O(h)) : null;
        ((C = n),
          (b = 0),
          (v = 0),
          G().offlineStart(),
          n != null &&
            ((n.hasOfflinePreview = !0),
            o("WAWebEventsWaitForReadyForOffline")
              .waitForOfflineProcessReady()
              .then(function () {
                return X(n);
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
    function Q() {
      var e = C;
      return e != null && !e.isOfflineProcessReady && e.socketId === h
        ? e
        : null;
    }
    function X(e) {
      if (((e.isOfflineProcessReady = !0), !!V(e))) {
        e.offlineCountsBeforeReady.forEach(W);
        for (var t = G(), n = !1, r = 0; r < e.processedBeforeReady; r++)
          (t.stanzaProcessed(), (n = t.shouldFlash() || n));
        n && H();
      }
    }
    function Y() {
      var e;
      ((C = null), (e = y) == null || e.clear());
    }
    function J(e, t) {
      return e.size === 0 ? t() : Promise.allSettled(Array.from(e)).then(t);
    }
    function Z(e, t, n, r) {
      return n != null ? ee(e, t, n, r) : t == null ? e() : ae(t, e, r);
    }
    function ee(e, t, n, o) {
      var a = n.mustWaitForEarlierInboundMsgs,
        i = n.waitForEarlierInboundMsgs,
        l = Promise.all([$, o ? null : x, t == null ? void 0 : t()]),
        s = Promise.all([D, l]).then(async function () {
          a() && (await oe(), await i());
        });
      P++;
      var u = ae(
          function () {
            return s;
          },
          e,
          o,
          l,
        ),
        c = function () {
          P--;
        };
      return (
        s.then(c, c),
        o
          ? ((D = s.catch(r("WAWebNoop"))), ($ = l.catch(r("WAWebNoop"))))
          : (x = s.catch(r("WAWebNoop"))),
        u
      );
    }
    function te() {
      return S.size > 0;
    }
    function ne() {
      var e;
      return (
        R > 0 ||
        k.size > 0 ||
        ((e = g) == null ? void 0 : e.isPendingAcksEmpty()) === !1
      );
    }
    function re() {
      return P > 0;
    }
    function oe() {
      return N().enqueue(
        function () {
          return Promise.resolve();
        },
        { flush: !1, operationType: "wa_web_inbound_msg_barrier" },
      );
    }
    function ae(e, t, n, r) {
      var o = e();
      return (n && (ie(k, o), ie(I, r != null ? r : o)), o.then(t));
    }
    function ie(e, t) {
      e.add(t);
      var n = function () {
        e.delete(t);
      };
      t.then(n, n);
    }
    function le(e) {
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
            i = Math.max((o = S.get(a)) != null ? o : t, L);
          (S.delete(a), (E = { gateWaitMs: Math.max(t - i, 0), grantedAt: t }));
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
          ((L = t), R--);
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
    function se() {
      var e = E;
      return (
        (E = null),
        e == null
          ? null
          : {
              gateWaitMs: e.gateWaitMs,
              tickWaitMs: self.performance.now() - e.grantedAt,
            }
      );
    }
    function ue(e) {
      if (o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled()) {
        var t = N();
        (me(t),
          t.handleOfflineStartStanza({
            appdata: 0,
            count: e.count,
            message: e.message,
            notification: e.notification,
            receipt: e.receipt,
          }),
          K(e.count));
      }
    }
    function ce() {
      var e;
      if (o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled()) {
        var t = N();
        (h !== ((e = o("WAComms").getComms()) == null ? void 0 : e.socketId) &&
          me(t),
          Y(),
          _e(t));
      }
    }
    function de(e) {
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
    function me(e) {
      var t;
      (e.newConnection(),
        (h = (t = o("WAComms").getComms()) == null ? void 0 : t.socketId));
    }
    function pe() {
      var e;
      o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() &&
        (((e = C) == null ? void 0 : e.isOfflineProcessReady) !== !1 && Y(),
        _e(N()));
    }
    function _e(e) {
      var t = h;
      J(k, function () {
        return e.handleOfflineEndStanza(t);
      })
        .then(function () {
          return fe(t);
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
    function fe(e) {
      var t = e != null && e !== h ? "replaced" : "dropped",
        n = N().waitForWAInfraOfflineSyncEnd();
      return ge(n).then(function (e) {
        e &&
          o("WAWebOfflineResumeCounters").logOneQueueOfflineEndNotResolved(t);
      });
    }
    function ge(e) {
      var t = {};
      return Promise.race([e, Promise.resolve(t)]).then(function (e) {
        return e === t;
      }, o("WAWebBoolFunc").returnFalse);
    }
    function he() {
      return N().waitForWAInfraOfflineSyncEnd();
    }
    async function ye() {
      (k.size > 0 && (await Promise.allSettled(Array.from(k))),
        await T.catch(B));
    }
    async function Ce() {
      k.size > 0 && (await Promise.allSettled(Array.from(k)));
      try {
        await N().enqueue(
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
    ((l.getWAWebOneQueue = N),
      (l.enqueueOnOneQueue = M),
      (l.handleStanzaOnOneQueue = w),
      (l.countOfflineStanzaForPullMode = A),
      (l.hasQueuedOneQueueTasks = te),
      (l.hasOneQueueWork = ne),
      (l.hasOrderedAdmissionsWaiting = re),
      (l.handleOneQueueOfflineStart = ue),
      (l.handleOneQueueOfflineIb = ce),
      (l.handleOneQueueOfflineEnd = pe),
      (l.waitForOneQueueOfflineEnd = he),
      (l.waitForOneQueueOfflineWorkProcessed = ye),
      (l.waitForOneQueueOfflineWorkDrained = Ce));
  },
  98,
);
