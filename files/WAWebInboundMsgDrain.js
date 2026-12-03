__d(
  "WAWebInboundMsgDrain",
  [
    "NativeSchedulerTickStrategy",
    "QPLFlow",
    "TaskScheduler",
    "TaskSchedulerPriority",
    "WAArrayChunk",
    "WACustomError",
    "WALogger",
    "WAPromiseDelays",
    "WAPromiseReduce",
    "WAPromiseTimeout",
    "WAResolvable",
    "WATimeUtils",
    "WAWap",
    "WAWebBackendEventBus",
    "WAWebDBCreateLidPnMappings",
    "WAWebEventsWaitForMainStreamReadyMd",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgParser",
    "WAWebHandleMsgProcess",
    "WAWebHandleMsgTypes",
    "WAWebHandleOrphansForNewMsg",
    "WAWebInboundMsgChatIndex",
    "WAWebInboundMsgDrainActiveChat",
    "WAWebInboundMsgDrainOrder",
    "WAWebInboundMsgDrainUIUpdate",
    "WAWebInboundMsgLidMetadata",
    "WAWebInboundMsgMessageWriter",
    "WAWebInboundMsgPersistedQueueAdapter",
    "WAWebInboundMsgQueueGating",
    "WAWebInboundMsgQueueODS",
    "WAWebInboundMsgQueueRow",
    "WAWebInboundMsgQueueStore",
    "WAWebInboundMsgRowCodec",
    "WAWebInboundMsgRowPlaceholder",
    "WAWebInboundStanzaRowHandlers",
    "WAWebMessageProcessPlaceholder",
    "WAWebMessageQueueImpl",
    "WAWebMsgProcessingDecryptApi",
    "WAWebMsgType",
    "WAWebNoop",
    "WAWebPersistedQueueQpl",
    "WAWebProcessMsgInfoForLid",
    "WAWormQueueDef",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["isOffline"],
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R = 5,
      L = 1e3,
      E = 3e4,
      k = 50,
      I = 5,
      T = 6e4,
      D = "inbound drain step timed out",
      x = 1e3,
      $ = 3e4,
      P = "inbound drain pause timed out",
      N = {
        tick: function () {
          return Promise.resolve();
        },
      },
      M = 1e3,
      w = 0.01,
      A = 300,
      F = ["visible", "backlog", "retry", "pause"],
      O = { chatKeys: [], tier: "retry" },
      B = "notStarted",
      W = !1,
      q = r("WAWebNoop"),
      U = { backlog: null, pause: null, retry: null, visible: null },
      V = null,
      H = 0,
      G = 0,
      z = new Map(),
      j = new Set(),
      K = new Map(),
      Q = new Set();
    function X(e) {
      (e === void 0 && (e = r("WAWebNoop")),
        B === "notStarted" &&
          ((B = "running"),
          (q = e),
          o(
            "WAWebInboundMsgDrainActiveChat",
          ).setInboundMsgDrainChatOpenedListener(function () {
            ge(o("TaskSchedulerPriority").HIGH_PRIORITY);
          }),
          o("WAWebBackendEventBus").BackendEventBus.onOfflineDeliveryEnd(
            function () {
              le("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY);
            },
          ),
          le("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY)));
    }
    function Y() {
      ((B = "stopped"),
        K.clear(),
        z.clear(),
        F.forEach(function (e) {
          var t,
            n = U[e];
          ((U[e] = null),
            n == null || (t = n.handle) == null || t.cancel(),
            n == null || n.started.resolve());
        }),
        Ee());
    }
    async function J(e) {
      (o("WAWebInboundMsgMessageWriter").drainMessageWriter.createSnapshot(),
        await Promise.all(e));
    }
    function Z(e, t) {
      (t == null ||
        t.forEach(function (e, t) {
          B !== "stopped" && ee(t, e);
        }),
        o("WAWebInboundMsgChatIndex").addQueuedInboundMsgs(e),
        ge(o("TaskSchedulerPriority").NORMAL_PRIORITY),
        le("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY));
    }
    function ee(e, t) {
      if (K.size >= M) {
        var n = K.keys().next().value;
        n != null && K.delete(n);
      }
      K.set(e, t);
    }
    function te() {
      return !Se();
    }
    function ne() {
      return Re(Se).promise;
    }
    function re(e) {
      o("WAWebInboundMsgDrainOrder").takeInboundMsgDrainStartupChats();
      var t = Re(function () {
          return (
            Se() ||
            !o(
              "WAWebInboundMsgDrainOrder",
            ).hasQueuedInboundMsgDrainStartupChats()
          );
        }),
        n = t.promise,
        a = t.waiter;
      return a == null
        ? n
        : (ge(o("TaskSchedulerPriority").HIGH_PRIORITY),
          o("WAPromiseTimeout")
            .promiseTimeout(n, e)
            .catch(r("WAWebNoop"))
            .finally(function () {
              Q.delete(a);
            }));
    }
    function oe() {
      var e, t;
      return o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd ||
        V === "pause"
        ? Promise.resolve()
        : (e =
              (t = le("pause", o("TaskSchedulerPriority").BLOCKING_PRIORITY)) ==
              null
                ? void 0
                : t.started.promise) != null
          ? e
          : Promise.resolve();
    }
    function ae() {
      return B === "stalled" || B === "stopped";
    }
    function ie() {
      return B === "stopped";
    }
    function le(e, t) {
      if (!se(e)) return null;
      var n = U[e];
      if (n != null) {
        if (t < n.priority) {
          var r;
          ((n.priority = t), (r = n.handle) == null || r.promote(t));
        }
        return n;
      }
      var a = {
        backedOffUntil: 0,
        handle: null,
        priority: t,
        started: new (o("WAResolvable").Resolvable)(),
      };
      return (
        (U[e] = a),
        ue(e).then(function (t) {
          U[e] === a &&
            !ie() &&
            ((a.backedOffUntil = t),
            (a.handle = Lt().run(
              function () {
                return ce(e, a);
              },
              { name: "drain_" + e, priority: a.priority },
            )));
        }),
        a
      );
    }
    function se(e) {
      return e === "pause" ? !ie() : B === "running" || B === "stalled";
    }
    async function ue(e) {
      if (e === "pause") return H;
      await (e === "retry"
        ? o("WAPromiseDelays").delayMs(dt())
        : e === "visible"
          ? o("NativeSchedulerTickStrategy")
              .makeNativeSchedulerTickStrategy()
              .tick(o("TaskSchedulerPriority").HIGH_PRIORITY)
          : e === "backlog"
            ? o("NativeSchedulerTickStrategy")
                .makeNativeSchedulerTickStrategy()
                .tick(o("TaskSchedulerPriority").NORMAL_PRIORITY)
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })());
      var t = H,
        n = t - be();
      return (n > 0 && (await o("WAPromiseDelays").delayMs(n)), t);
    }
    async function ce(e, t) {
      if ((U[e] === t && (U[e] = null), t.started.resolve(), !ie())) {
        if (e !== "pause" && H > t.backedOffUntil && H > be()) {
          le(e, t.priority);
          return;
        }
        V = e;
        var n = e === "pause" ? await me() : await de(e);
        ((V = null), he(e, n));
      }
    }
    async function de(e) {
      try {
        var t = pe(e);
        return t == null ? null : await ke(e, t);
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] drain batch failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging")
            .sendLogs("inbound-msg-drain-failed", { sampling: w }),
          "failed"
        );
      }
    }
    async function me() {
      return (
        await o("WAPromiseTimeout")
          .promiseTimeout(r("WAWebEventsWaitForMainStreamReadyMd")(), $, P)
          .catch(function (e) {
            (o("WAWebInboundMsgQueueODS").logInboundMsgDrainPauseTimedOut(),
              o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[inbound-msg-queue] main stream not ready in time, resuming the drain",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .tags("messaging"));
          }),
        null
      );
    }
    function pe(e) {
      return e === "visible"
        ? _e()
        : e === "backlog"
          ? fe()
          : e === "retry"
            ? O
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function _e() {
      return W
        ? o("WAWebInboundMsgDrainOrder").selectInboundMsgDrainVisibleChats(pt)
        : null;
    }
    function fe() {
      return W
        ? o("WAWebInboundMsgDrainOrder").selectInboundMsgDrainBacklogChats(pt)
        : o("WAWebInboundMsgDrainOrder").FIFO_SELECTOR;
    }
    function ge(e) {
      _e() != null && le("visible", e);
    }
    function he(e, t) {
      (e !== "pause" &&
        t != null &&
        (ye(t),
        t !== "empty" &&
          le(
            e,
            e === "backlog"
              ? o("TaskSchedulerPriority").BACKGROUND_PRIORITY
              : o("TaskSchedulerPriority").NORMAL_PRIORITY,
          )),
        Le());
    }
    function ye(e) {
      if (e === "failed") {
        Ce();
        return;
      }
      ((G = 0), B === "stalled" && (B = "running"));
    }
    function Ce() {
      (G++,
        (H = be() + ve(G)),
        G >= I &&
          B === "running" &&
          ((B = "stalled"),
          o("WAWebInboundMsgQueueODS").logInboundMsgDrainStalled(),
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] drain keeps failing, releasing its waiters",
                ])),
            )
            .tags("messaging")
            .sendLogs("inbound-msg-drain-stalled"),
          Ee()));
    }
    function be() {
      return globalThis.performance.now();
    }
    function ve(e) {
      return Math.min(L * Math.pow(2, e - 1), E);
    }
    function Se() {
      return (
        B !== "notStarted" &&
        U.visible == null &&
        U.backlog == null &&
        V !== "visible" &&
        V !== "backlog" &&
        !_t()
      );
    }
    function Re(e) {
      if (ae() || e()) return { promise: Promise.resolve(), waiter: null };
      var t = new (o("WAResolvable").Resolvable)(),
        n = {
          holds: e,
          resolve: function () {
            return t.resolve();
          },
        };
      return (Q.add(n), { promise: t.promise, waiter: n });
    }
    function Le() {
      (Se() &&
        (o("WAWebInboundMsgDrainOrder").clearInboundMsgDrainStartupChats(),
        (j = new Set())),
        Q.forEach(function (e) {
          e.holds() && (Q.delete(e), e.resolve());
        }));
    }
    function Ee() {
      (o("WAWebInboundMsgDrainOrder").clearInboundMsgDrainStartupChats(),
        Q.forEach(function (e) {
          return e.resolve();
        }),
        Q.clear());
    }
    function ke(e, t) {
      var n = o("QPLFlow").startQPLFlow(
          o("WAWebPersistedQueueQpl").PERSISTED_QUEUE_EVENT,
          {
            annotations: {
              bool: { isPQ: !0 },
              string: { drainTier: t.tier, operationType: "inbound_drain" },
            },
            timeoutInMs:
              (T * Ae()) / o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT,
          },
        ),
        r = { flow: n, kind: e, oneQueueYieldMs: 0, selector: t };
      return o("QPLFlow").endWith(n, function () {
        return (e === "retry" ? lt(r) : De(r)).finally(function () {
          n.addAnnotations({
            int: { oneQueueYieldMs: Math.round(r.oneQueueYieldMs) },
          });
        });
      });
    }
    function Ie(e) {
      return o("WAPromiseTimeout")
        .promiseTimeout(e, T, D)
        .catch(function (e) {
          throw (
            e instanceof o("WACustomError").TimeoutError &&
              e.message === D &&
              Te(),
            e
          );
        });
    }
    function Te() {
      ie() ||
        (o("WAWebInboundMsgQueueODS").logInboundMsgDrainStepTimedOut(),
        o("WALogger")
          .ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[inbound-msg-queue] a drain step timed out",
              ])),
          )
          .tags("messaging")
          .sendLogs("inbound-msg-drain-stuck"),
        B === "running" &&
          ((B = "stalled"),
          o("WAWebInboundMsgQueueODS").logInboundMsgDrainStalled()),
        Ee());
    }
    async function De(e) {
      var t = e.selector.chatKeys;
      if (t.length > 0) return xe(e, t);
      var n = await Ie(
        Me(e.flow, o("WAWebInboundMsgQueueRow").InboundRowDrainRule.DEFAULT),
      );
      return ie()
        ? "empty"
        : (!ft() &&
            (n.length === 0 ||
              !o("WAWebInboundMsgQueueStore").isLeftoverInboundMsg(
                n[0].queueId,
              )) &&
            Pe(),
          n.length > 0 ? Be(e, n) : ((V = "afterDeliveryEnd"), Le(), Ne(e)));
    }
    async function xe(e, t) {
      var n = await Ie(
        o("WAWebInboundMsgQueueStore").readInboundMsgsForChats(
          e.flow,
          t,
          o("WAWebInboundMsgChatIndex").getChatRowRange(),
          Ae(),
          Fe,
        ),
      );
      if (ie()) return "empty";
      (n.forEach(function (e, t) {
        e.length === 0 &&
          o("WAWebInboundMsgChatIndex").forgetQueuedInboundMsgChat(t);
      }),
        Le());
      var r = Array.from(n.values()).flat();
      return r.length === 0 ? "more" : Be(e, r);
    }
    function $e(e) {
      o("WAPromiseReduce").promiseReduce(
        o("WAArrayChunk").chunk(
          e,
          o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT,
        ),
        async function (e, t) {
          try {
            await Promise.all(
              t.map(function (e) {
                return o("WAWebHandleOrphansForNewMsg").handleOrphansForNewMsg(
                  e,
                );
              }),
            );
          } catch (e) {
            o("WALogger")
              .ERROR(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[inbound-msg-queue] replaying the orphans of drained messages failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .tags("messaging")
              .sendLogs("inbound-msg-orphan-replay-failed", { sampling: w });
          }
        },
        void 0,
      );
    }
    function Pe() {
      W || ((W = !0), ge(o("TaskSchedulerPriority").NORMAL_PRIORITY));
    }
    async function Ne(e) {
      if (!o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd)
        return "empty";
      var t = await Ie(
        Me(
          e.flow,
          o("WAWebInboundMsgQueueRow").InboundRowDrainRule
            .AFTER_OFFLINE_DELIVERY_END,
        ),
      );
      return t.length > 0 ? Be(e, t) : (!ie() && z.size === 0 && q(), "empty");
    }
    function Me(e, t) {
      var n = !1;
      return o("WAWebInboundMsgQueueStore").readInboundMsgs(
        e,
        t,
        Ae(),
        function (e) {
          return n || !mt(e) ? !n : ((n = we(e)), !1);
        },
        function () {
          return n;
        },
      );
    }
    function we(e) {
      return (
        e.chatKey == null ||
        gt(function (t) {
          return (
            t.chatKey == null &&
            (t.priority === e.priority || Fe(t)) &&
            t.queueId <= e.queueId
          );
        })
      );
    }
    function Ae() {
      return o("WAWebInboundMsgQueueGating").isWAWebPersistedQueueEnabled()
        ? A
        : o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT;
    }
    function Fe(e) {
      var t = e.priority;
      return t === o("WAWebInboundMsgQueueRow").InboundRowDrainRule.DEFAULT;
    }
    function Oe(e) {
      var t = e.row;
      return t.kind === "message"
        ? t.version === 1 || t.version === 2
        : t.kind === "stanza" &&
            t.version === 1 &&
            o("WAWebInboundStanzaRowHandlers").hasInboundStanzaHandler(
              t.handler,
            );
    }
    async function Be(e, t) {
      var n = o("WAWebInboundMsgQueueGating").isWAWebPersistedQueueEnabled(),
        r = await qe(e, t, n),
        a = r.applied,
        i = r.failed,
        l = await Ie(je(a));
      if (n) {
        await Ie(o("WAWebDBCreateLidPnMappings").flushLidPnMappingsToDb());
        var s = a.slice(0, l.written.length);
        (await Ie(
          o("WAWebInboundMsgDrainUIUpdate").updateUIOfDrainedBatch(
            s.flatMap(function (e) {
              var t = e.postprocess;
              return t;
            }),
          ),
        ),
          $e(
            s.flatMap(function (e) {
              var t = e.msgsForOrphanDrain;
              return t;
            }),
          ));
      }
      (await Ie(it(e, l.written))) &&
        (Ve(l.written),
        o("WAWebInboundMsgQueueODS").logInboundMsgCopRowsDrained(
          e.selector.tier,
          l.written.length,
        ),
        e.flow.addAnnotations({ int: { rowCount: l.written.length } }),
        Ue(a.slice(0, l.written.length)));
      var u = l.written.length + l.failed.length === a.length;
      return We(i != null && u ? [].concat(l.failed, [i]) : l.failed);
    }
    function We(e) {
      if (e.length === 0 || ie()) return "more";
      var t = k - z.size;
      return t <= 0
        ? "failed"
        : (e.slice(0, t).forEach(function (e) {
            z.set(e.queueId, e);
          }),
          le("retry", o("TaskSchedulerPriority").NORMAL_PRIORITY),
          "more");
    }
    async function qe(e, t, n) {
      if (!n) return He(e, t, !1);
      var r = await He(e, t, !0);
      return (
        await Ie(
          o("WAWebInboundMsgLidMetadata").writeInboundMsgLidMetadata(
            r.applied.flatMap(function (e) {
              var t = e.lidMetadataUpdates;
              return t;
            }),
          ),
        ),
        r
      );
    }
    function Ue(e) {
      (e.forEach(function (e) {
        var t = e.addOnParentIds;
        t.forEach(function (e) {
          return j.add(e);
        });
      }),
        $e(
          e
            .flatMap(function (e) {
              var t = e.msgsForOrphanReplay;
              return t;
            })
            .filter(function (e) {
              return j.has(e.id.id);
            }),
        ));
    }
    function Ve(e) {
      o("WAWebInboundMsgQueueODS").logInboundMsgsDrained(e.length);
      var t = e.filter(function (e) {
        var t = e.queueId;
        return o("WAWebInboundMsgQueueStore").isLeftoverInboundMsg(t);
      }).length;
      t > 0 && o("WAWebInboundMsgQueueODS").logInboundMsgRowsLeftAtStart(t);
    }
    async function He(e, t, n) {
      var a = [],
        i = new Set(),
        l = !1,
        s = await o("WAPromiseReduce").promiseReduce(
          t,
          async function (t, s) {
            if (t != null || l || ie()) return t;
            if ((await Ge(e), ie())) return null;
            try {
              var u = await Ie(Ke(s, { batched: n, batchMsgIds: i }));
              if (u == null) return ((l = !0), null);
              a.push(babelHelpers.extends({ entity: s }, u));
            } catch (e) {
              return (
                o("WALogger")
                  .WARN(
                    p ||
                      (p = babelHelpers.taggedTemplateLiteralLoose([
                        "[inbound-msg-queue] row failed, waits for a retry",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .tags("messaging"),
                s
              );
            }
            return null;
          },
          null,
        );
      return { applied: a, failed: s };
    }
    async function Ge(e) {
      if (
        !(
          e.kind !== "backlog" ||
          !o(
            "WAWebInboundMsgPersistedQueueAdapter",
          ).hasStanzasWaitingForIntake()
        )
      ) {
        var t = globalThis.performance.now();
        (await ze(), (e.oneQueueYieldMs += globalThis.performance.now() - t));
      }
    }
    function ze() {
      return o("NativeSchedulerTickStrategy")
        .makeNativeSchedulerTickStrategy()
        .tick(o("TaskSchedulerPriority").NORMAL_PRIORITY);
    }
    async function je(e) {
      o("WAWebInboundMsgMessageWriter").drainMessageWriter.createSnapshot();
      var t = e.map(function (e) {
        var t = e.entity;
        return t;
      });
      if (e.length === 0) return { failed: [], written: t };
      var n = await Promise.allSettled(
          e.map(function (e) {
            var t = e.writes;
            return Promise.all(t);
          }),
        ),
        a = n.findIndex(function (e) {
          var t = e.status;
          return t === "rejected";
        }),
        i = n[a];
      if ((i == null ? void 0 : i.status) !== "rejected")
        return { failed: [], written: t };
      (o("WALogger")
        .WARN(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "[inbound-msg-queue] message write failed",
            ])),
        )
        .catching(r("getErrorSafe")(i.reason))
        .tags("messaging"),
        o("WAWebInboundMsgQueueODS").logInboundMsgWriteFailed());
      var l = n.findIndex(function (e, t) {
        var n = e.status;
        return t > a && n !== "rejected";
      });
      return {
        failed: t.slice(a, l === -1 ? t.length : l),
        written: t.slice(0, a),
      };
    }
    async function Ke(e, t) {
      var n = e.addedAtMs,
        r = e.queueId,
        a = e.row,
        i = t.batched,
        l = t.batchMsgIds;
      if (a.kind === "stanza") return Qe(await nt(a));
      var s = rt(r, n),
        u = s != null ? s : await ot(a, r, n, i);
      if (i && Xe(u, l)) return null;
      (Je(u, l),
        o("WAWebInboundMsgQueueODS").logInboundMsgRowApplied(
          s != null ? "prepared" : "replayed",
        ));
      var c = u.lidMetadataUpdates,
        d = u.msgInfo,
        m = u.msgMeta,
        p = u.placeholder,
        _ = u.prepared,
        f = [],
        g = [],
        h = [],
        y = [],
        C = [];
      if (
        (await o("WAPromiseReduce").promiseReduce(
          _,
          async function (e, t) {
            var n = et(t.info, i),
              r = n.flushedByCaller,
              a = n.info,
              l = await o("WAWebHandleMsgProcess").applyPreparedMessage(
                babelHelpers.extends(
                  {},
                  o("WAWebHandleMsgProcess").withoutCryptoStateInstalls(t),
                  { info: a },
                ),
                {
                  callerHandles: tt(r, i),
                  messageWriter: o("WAWebInboundMsgMessageWriter")
                    .drainMessageWriter,
                },
              ),
              s = l.staged;
            (Ze(s, C, y),
              r && f.push.apply(f, t.renderableMsgs),
              i &&
                !et(t.info, !1).flushedByCaller &&
                g.push.apply(g, t.renderableMsgs),
              t.renderableMsgs.forEach(function (e) {
                var t = o("WAWebHandleMsgProcess").getOrphanCheckParentKey(e);
                t != null && h.push(t.id);
              }));
          },
          void 0,
        ),
        p != null)
      ) {
        var b = et(d, i),
          v = b.flushedByCaller,
          S = b.info,
          R = await o(
            "WAWebMessageProcessPlaceholder",
          ).processPlaceholderMessage(
            o("WAWebInboundMsgRowPlaceholder").toPlaceholderParams(p, S, m),
            {
              callerHandles: tt(v, i),
              messageWriter: o("WAWebInboundMsgMessageWriter")
                .drainMessageWriter,
            },
          );
        Ze(R, C, y);
      }
      return {
        addOnParentIds: h,
        lidMetadataUpdates: i ? c : [],
        msgsForOrphanDrain: g,
        msgsForOrphanReplay: f,
        postprocess: y,
        writes: C,
      };
    }
    function Qe(e) {
      return {
        addOnParentIds: [],
        lidMetadataUpdates: [],
        msgsForOrphanDrain: [],
        msgsForOrphanReplay: [],
        postprocess: [],
        writes: e == null ? [] : [e.written],
      };
    }
    function Xe(e, t) {
      var n = e.prepared;
      return n.some(function (e) {
        var n = e.renderableMsgs;
        return n.some(function (e) {
          var n,
            r,
            a,
            i,
            l =
              (n =
                (r =
                  (a =
                    (i = o("WAWebHandleMsgProcess").getOrphanCheckParentKey(
                      e,
                    )) != null
                      ? i
                      : Ye(e)) != null
                    ? a
                    : e.paymentRequestMessageKey) == null
                  ? void 0
                  : r.id) != null
                ? n
                : e.botResponseTargetId;
          return l != null && t.has(l);
        });
      });
    }
    function Ye(e) {
      return e.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL
        ? null
        : e.subtype === "sender_revoke" || e.subtype === "admin_revoke"
          ? e.protocolMessageKey
          : null;
    }
    function Je(e, t) {
      var n = e.msgInfo,
        r = e.prepared;
      (t.add(n.externalId),
        r.forEach(function (e) {
          var n = e.renderableMsgs;
          n.forEach(function (e) {
            t.add(e.id.id);
          });
        }));
    }
    function Ze(e, t, n) {
      e != null &&
        (t.push(e.written), e.uiUpdate != null && n.push(e.uiUpdate));
    }
    function et(e, t) {
      if (t) return { info: e, flushedByCaller: !0 };
      var n = o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd,
        r =
          n &&
          e.offline != null &&
          !o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled()
            ? babelHelpers.extends({}, e, { offline: null })
            : e;
      return {
        info: r,
        flushedByCaller: !o(
          "WAWebMessageQueueImpl",
        ).shouldFlushMessageImmediately(r.offline != null, n),
      };
    }
    function tt(e, t) {
      var n = ["errors"];
      return (e && n.push("flush"), t && n.push("ui"), new Set(n));
    }
    async function nt(e) {
      return o("WAWebInboundStanzaRowHandlers").applyInboundStanza(
        e.handler,
        await o("WAWebInboundMsgRowCodec").decodeInboundStanzaRow(e),
      );
    }
    function rt(e, t) {
      var n = K.get(e);
      if (n == null) return null;
      K.delete(e);
      var r = babelHelpers.extends({}, n.msgInfo);
      return (
        (r.msgProcessEndTsMillis = t),
        babelHelpers.extends({}, n, {
          msgInfo: r,
          prepared: n.prepared.map(function (e) {
            return babelHelpers.extends({}, e, { info: r });
          }),
        })
      );
    }
    async function ot(e, t, n, r) {
      var a = await o("WAWebInboundMsgRowCodec").decodeInboundMsgRow(e),
        i = a.input,
        l = a.parts,
        s = a.placeholder,
        u = i.bizInfo,
        c = i.hsmInfo,
        d = i.msgBotInfo,
        m = i.msgInfo,
        p = i.msgMeta,
        _ = i.paymentInfo,
        f = i.rcat;
      m.msgProcessEndTsMillis = n;
      var g = o("WAWebInboundMsgQueueStore").isLeftoverInboundMsg(t),
        h = [];
      await o("WAWebProcessMsgInfoForLid").maybeProcessMsgInfoForLid({
        entryPoint: "pq-handle-message",
        deferredWrites: r ? { lidMetadataUpdates: h } : void 0,
        msgInfo: m,
        msgMeta: p,
      });
      var y = await o("WAPromiseReduce").promiseReduce(
        l,
        async function (e, t) {
          var n = t.enc,
            r = t.plaintext,
            a = t.quarantineAction,
            l = t.scheduledMsgViewMode,
            s = await o("WAWebHandleMsgProcess").prepareReplayedMessage(
              {
                bizInfo: u,
                e2eInfo: o("WAWebMsgProcessingDecryptApi").toE2EInfo(n),
                hsmInfo: c,
                info: m,
                msgBotInfo: d,
                msgMeta: p,
                paymentInfo: _,
                rcat: f,
                reportingTokenInfo: i.reportingTokenInfo,
              },
              r,
              { quarantineAction: a, scheduledMsgViewMode: l },
            );
          return s == null ? e : [].concat(e, [s]);
        },
        [],
      );
      return {
        lidMetadataUpdates: h,
        msgInfo: m,
        msgMeta: p,
        placeholder: s,
        prepared: g ? y.map(at) : y,
      };
    }
    function at(t) {
      return babelHelpers.extends({}, t, {
        renderableMsgs: t.renderableMsgs.map(function (t) {
          if (t.isOffline !== !1) return t;
          var n = t.isOffline,
            r = babelHelpers.objectWithoutPropertiesLoose(t, e);
          return r;
        }),
      });
    }
    async function it(e, t) {
      return t.length === 0 || ie()
        ? !1
        : (await o("WAWebInboundMsgQueueStore").ackInboundMsgs(
            e.flow,
            t.map(function (e) {
              var t = e.queueId;
              return t;
            }),
          ),
          o("WAWebInboundMsgChatIndex").removeQueuedInboundMsgs(t),
          Le(),
          !0);
    }
    async function lt(e) {
      return (
        await o("WAPromiseReduce").promiseReduce(
          Array.from(z.values()),
          async function (t, n) {
            return t || ie() || !(await st(e, n));
          },
          !1,
        ),
        z.size === 0 ? "empty" : "more"
      );
    }
    async function st(e, t) {
      var n = Oe(t) ? t.attemptCount + 1 : Math.max(t.attemptCount + 1, R),
        r = babelHelpers.extends({}, t, {
          attemptCount: n,
          changedAtMs: o("WATimeUtils").unixTimeMs(),
        });
      return n >= R && (await Ie(ht(e, t, n)))
        ? (ct(t), !0)
        : (await Ie(o("WAWebInboundMsgQueueStore").putInboundMsgs(e.flow, [r])),
          ie() || (z.set(t.queueId, r), n >= R || !(await ut(e, r)))
            ? !1
            : (ct(t), !0));
    }
    async function ut(e, t) {
      o("WAWebInboundMsgQueueODS").logInboundMsgRowRetried();
      var n;
      try {
        var a = await Ie(Ke(t, { batched: !1, batchMsgIds: new Set() }));
        if (a == null) return !1;
        n = babelHelpers.extends({ entity: t }, a);
        var i = await Ie(je([n])),
          l = i.written;
        if (l.length === 0) return !1;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] retry ",
                  " of a row failed",
                ])),
              t.attemptCount,
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging"),
          !1
        );
      }
      return (
        await Ie(o("WAWebDBCreateLidPnMappings").flushLidPnMappingsToDb()),
        (await Ie(it(e, [t]))) &&
          (Ve([t]),
          o("WAWebInboundMsgQueueODS").logInboundMsgCopRowsDrained("retry", 1),
          Ue([n])),
        !0
      );
    }
    function ct(e) {
      var t = e.queueId;
      (z.delete(t),
        ge(o("TaskSchedulerPriority").NORMAL_PRIORITY),
        le("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY));
    }
    function dt() {
      var e,
        t,
        n =
          (e =
            (t = z.values().next().value) == null ? void 0 : t.attemptCount) !=
          null
            ? e
            : 0;
      return L * Math.pow(2, Math.min(n, R - 2));
    }
    function mt(e) {
      return gt(function (t) {
        return (
          t.queueId <= e.queueId &&
          (t.priority === e.priority || Fe(t)) &&
          (t.chatKey === e.chatKey || t.chatKey == null || e.chatKey == null)
        );
      });
    }
    function pt(e) {
      return gt(function (t) {
        return Fe(t) && (t.chatKey === e || t.chatKey == null);
      });
    }
    function _t() {
      return gt(Fe);
    }
    function ft() {
      return gt(function (e) {
        var t = e.queueId;
        return o("WAWebInboundMsgQueueStore").isLeftoverInboundMsg(t);
      });
    }
    function gt(e) {
      if (z.size === 0) return !1;
      for (var t of z.values()) if (e(t)) return !0;
      return !1;
    }
    async function ht(e, t, n) {
      o("WAWebInboundMsgQueueODS").logInboundMsgDeadLetter();
      var r = t.row;
      return r.kind === "stanza"
        ? (await Ct(e, t, r), !0)
        : (await yt(r, n))
          ? (await it(e, [t]), !0)
          : !1;
    }
    async function yt(e, t) {
      var n = t < 2 * R ? await bt(e) : null;
      return n != null && !(await Rt(n, e.placeholder))
        ? !1
        : (o("WALogger")
            .ERROR(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] dead-lettered a row after ",
                  " attempts",
                ])),
              t,
            )
            .tags("messaging")
            .sendLogs("inbound-msg-dead-letter"),
          !0);
    }
    async function Ct(e, t, n) {
      var r = n.handler;
      (o("WALogger")
        .ERROR(
          h ||
            (h = babelHelpers.taggedTemplateLiteralLoose([
              "[inbound-msg-queue] dropping a ",
              " row after ",
              " attempts",
            ])),
          r,
          R,
        )
        .tags("messaging")
        .sendLogs("inbound-msg-dead-letter-stanza"),
        await it(e, [t]));
    }
    async function bt(e) {
      var t,
        n = (t = await vt(e)) != null ? t : await St(e);
      if (n == null)
        return (
          o("WAWebInboundMsgQueueODS").logInboundMsgDeadLetterUndecodable(),
          o("WALogger")
            .ERROR(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] dropping a row that cannot be decoded",
                ])),
            )
            .tags("messaging")
            .sendLogs("inbound-msg-dead-letter-undecodable"),
          null
        );
      try {
        await o("WAWebProcessMsgInfoForLid").maybeProcessMsgInfoForLid({
          entryPoint: "pq-handle-message",
          msgInfo: n.msgInfo,
          msgMeta: n.msgMeta,
        });
      } catch (e) {
        o("WALogger")
          .WARN(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "[inbound-msg-queue] could not resolve the chat of a dead-lettered row",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .tags("messaging");
      }
      return n;
    }
    async function vt(e) {
      try {
        var t = await o("WAWebInboundMsgRowCodec").decodeInboundMsgRow(e),
          n = t.input;
        return { msgInfo: n.msgInfo, msgMeta: n.msgMeta };
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] dead-lettered row no longer parses",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging"),
          null
        );
      }
    }
    async function St(e) {
      try {
        var t,
          n,
          a,
          i = await o("WAWap").decodeStanza(e.stanza.slice(), function () {
            return Promise.reject(r("err")("persisted stanza is compressed"));
          }),
          l = o("WAWebHandleMsgParser").incomingMsgParserForAckOnly.parse(i),
          s = (t = l.success) == null ? void 0 : t.msgInfo;
        if (s == null) return null;
        o("WAWebInboundMsgRowCodec").applyInboundMsgIntakeState(s, e.intake);
        var u = {
          appdata: null,
          isUnavailable: !1,
          origin: null,
          pollType: null,
          rawTs: String(s.ts),
          type:
            (n = (a = l.success) == null ? void 0 : a.type) != null
              ? n
              : o("WAWebHandleMsgCommon").STANZA_MSG_TYPES.text,
          urlNumber: !1,
          urlText: !1,
        };
        return (
          e.isGroupStatusStanza && (u.isGroupStatus = !0),
          e.isStatusStanza && (u.isStatusStanza = !0),
          { msgInfo: s, msgMeta: u }
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] dead-lettered row has no readable stanza",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging"),
          null
        );
      }
    }
    async function Rt(e, t) {
      var n = e.msgInfo,
        a = e.msgMeta;
      try {
        var i = et(n, !1),
          l = i.flushedByCaller,
          s = i.info,
          u = await o(
            "WAWebMessageProcessPlaceholder",
          ).processPlaceholderMessage(
            t == null
              ? {
                  msgInfo: s,
                  msgMeta: a,
                  placeholderType: o("WAWebHandleMsgTypes").PlaceholderType.E2E,
                  type: o("WAWebMsgType").MSG_TYPE.CIPHERTEXT,
                }
              : o("WAWebInboundMsgRowPlaceholder").toPlaceholderParams(t, s, a),
            {
              callerHandles: tt(l, !1),
              messageWriter: o("WAWebInboundMsgMessageWriter")
                .drainMessageWriter,
            },
          );
        await J(u == null ? [] : [u.written]);
      } catch (e) {
        return (
          o(
            "WAWebInboundMsgQueueODS",
          ).logInboundMsgDeadLetterPlaceholderFailed(),
          o("WALogger")
            .ERROR(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] the placeholder of a dead-lettered row failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging")
            .sendLogs("inbound-msg-dead-letter-placeholder-failed", {
              sampling: w,
            }),
          !1
        );
      }
      return !0;
    }
    function Lt() {
      return o("TaskScheduler").taskScheduler(
        "waweb-inbound-msg-drain",
        { concurrency: 1, detached: !0, promotionTimeoutMs: x },
        N,
      );
    }
    ((l.startInboundMsgDrain = X),
      (l.stopInboundMsgDrain = Y),
      (l.onInboundMsgCommitted = Z),
      (l.hasUndrainedInboundMsgs = te),
      (l.waitForInboundMsgDrainIdle = ne),
      (l.waitForInboundMsgStartupChatsDrained = re),
      (l.pauseInboundMsgDrainUntilMainStreamReady = oe));
  },
  98,
);
