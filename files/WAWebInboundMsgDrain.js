__d(
  "WAWebInboundMsgDrain",
  [
    "NativeSchedulerTickStrategy",
    "QPLFlow",
    "TaskScheduler",
    "TaskSchedulerPriority",
    "WAArrayChunk",
    "WACustomError",
    "WAJids",
    "WALogger",
    "WAPromiseDelays",
    "WAPromiseReduce",
    "WAPromiseTimeout",
    "WAResolvable",
    "WATimeUtils",
    "WAWebBackendEventBus",
    "WAWebCommsConnection",
    "WAWebDBCreateLidPnMappings",
    "WAWebEventsWaitForMainStreamReadyMd",
    "WAWebHandleMsgProcess",
    "WAWebHandleOrphansForNewMsg",
    "WAWebInboundMsgChatIndex",
    "WAWebInboundMsgDeadLetter",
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
    "WAWebMessageQueuePath",
    "WAWebMsgProcessingDecryptApi",
    "WAWebMsgType",
    "WAWebNoop",
    "WAWebPersistedQueueQpl",
    "WAWebProcessMsgInfoForLid",
    "WAWebStorageErrorHandlingUtils",
    "WAWormQueueDef",
    "getErrorSafe",
    "justknobx",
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
      y = 5,
      C = 1e3,
      b = 3e4,
      v = 50,
      S = 5,
      R = 3,
      L = 3,
      E = 6e4,
      k = "inbound drain step timed out",
      I = 1e3,
      T = 3e4,
      D = "inbound drain pause timed out",
      x = {
        tick: function () {
          return Promise.resolve();
        },
      },
      $ = 1e3,
      P = 0.01,
      N = 300,
      M = 20,
      w = 16,
      A = ["visible", "backlog", "retry", "pause"],
      F = { chatKeys: [], tier: "retry" },
      O = "notStarted",
      B = !1,
      W = r("WAWebNoop"),
      q = { backlog: null, pause: null, retry: null, visible: null },
      U = null,
      V = 0,
      H = 0,
      G = new Map(),
      z = new Map(),
      j = new Map(),
      K = new Map(),
      Q = new Map(),
      X = null,
      Y = !1,
      J = new Set(),
      Z = new Map(),
      ee = new Set();
    function te(e) {
      (e === void 0 && (e = r("WAWebNoop")),
        O === "notStarted" &&
          ((O = "running"),
          (W = e),
          o(
            "WAWebInboundMsgDrainActiveChat",
          ).setInboundMsgDrainChatOpenedListener(function () {
            ke(o("TaskSchedulerPriority").HIGH_PRIORITY);
          }),
          o("WAWebBackendEventBus").BackendEventBus.onOfflineDeliveryEnd(
            function () {
              ge("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY);
            },
          ),
          ke(o("TaskSchedulerPriority").NORMAL_PRIORITY),
          ge("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY)));
    }
    function ne() {
      ((O = "stopped"),
        o("WAWebInboundMsgDeadLetter").clearPendingPlaceholderResends(),
        Z.clear(),
        G.clear(),
        z.clear(),
        K.clear(),
        Q.clear(),
        j.clear(),
        (X = null),
        A.forEach(function (e) {
          var t,
            n = q[e];
          ((q[e] = null),
            n == null || (t = n.handle) == null || t.cancel(),
            n == null || n.started.resolve());
        }),
        we());
    }
    async function re(e) {
      (o("WAWebInboundMsgMessageWriter").drainMessageWriter.createSnapshot(),
        await Promise.all(e));
    }
    function oe(e, t) {
      (t == null ||
        t.forEach(function (e, t) {
          O !== "stopped" && ie(t, e);
        }),
        o("WAWebInboundMsgChatIndex").addQueuedInboundMsgs(e),
        ae(),
        ke(o("TaskSchedulerPriority").NORMAL_PRIORITY),
        ge("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY));
    }
    function ae() {
      var e = o("WAWebCommsConnection").getCommsConnection();
      j.size === 0 ||
        o("WAWebCommsConnection").isSameCommsConnection(X, e) ||
        ((X = e), j.clear());
    }
    function ie(e, t) {
      if (Z.size >= $) {
        var n = Z.keys().next().value;
        n != null && Z.delete(n);
      }
      Z.set(e, t);
    }
    function le() {
      return !Pe() || j.size > 0;
    }
    function se() {
      return Ne(Pe).promise;
    }
    function ue(e) {
      return !de(e);
    }
    function ce(e) {
      if (e.length === 0) return se();
      var t = Ne(function () {
          return de(e);
        }),
        n = t.promise,
        r = t.waiter;
      return r == null
        ? n
        : (o("WAWebInboundMsgDrainOrder").addInboundMsgDrainWaitingChats(e),
          ke(o("TaskSchedulerPriority").HIGH_PRIORITY),
          n.finally(function () {
            o("WAWebInboundMsgDrainOrder").removeInboundMsgDrainWaitingChats(e);
          }));
    }
    function de(e) {
      return Pe()
        ? !0
        : !Re() ||
            o("WAWebInboundMsgChatIndex").getOldestUnkeyedInboundMsg() != null
          ? !1
          : e.every(function (e) {
              return (
                !o("WAWebInboundMsgChatIndex").hasQueuedInboundMsgs(e) && !Bt(e)
              );
            });
    }
    function me() {
      fe() ||
        (o("WAWebInboundMsgDrainOrder").takeInboundMsgDrainStartupChats(),
        O !== "notStarted" &&
          !Pe() &&
          ke(o("TaskSchedulerPriority").HIGH_PRIORITY));
    }
    function pe() {
      var e, t;
      return o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd ||
        U === "pause"
        ? Promise.resolve()
        : (e =
              (t = ge("pause", o("TaskSchedulerPriority").BLOCKING_PRIORITY)) ==
              null
                ? void 0
                : t.started.promise) != null
          ? e
          : Promise.resolve();
    }
    function _e() {
      return O === "stalled" || O === "stopped";
    }
    function fe() {
      return O === "stopped";
    }
    function ge(e, t) {
      if (!he(e)) return null;
      var n = q[e];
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
        (q[e] = a),
        ye(e).then(function (t) {
          q[e] === a &&
            !fe() &&
            ((a.backedOffUntil = t),
            (a.handle = Kt().run(
              function () {
                return Ce(e, a);
              },
              { name: "drain_" + e, priority: a.priority },
            )));
        }),
        a
      );
    }
    function he(e) {
      return e === "pause" ? !fe() : O === "running" || O === "stalled";
    }
    async function ye(e) {
      if (e === "pause") return V;
      await (e === "retry"
        ? o("WAPromiseDelays").delayMs(At())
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
      var t = V,
        n = t - xe();
      return (n > 0 && (await o("WAPromiseDelays").delayMs(n)), t);
    }
    async function Ce(e, t) {
      if ((q[e] === t && (q[e] = null), t.started.resolve(), !fe())) {
        if (e !== "pause" && V > t.backedOffUntil && V > xe()) {
          ge(e, t.priority);
          return;
        }
        U = e;
        var n = e === "pause" ? await ve() : await be(e);
        ((U = null), Ie(e, n));
      }
    }
    async function be(e) {
      try {
        var t = Se(e);
        return t == null ? null : await Ae(e, t);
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
            .sendLogs("inbound-msg-drain-failed", { sampling: P }),
          "failed"
        );
      }
    }
    async function ve() {
      return (
        await o("WAPromiseTimeout")
          .promiseTimeout(r("WAWebEventsWaitForMainStreamReadyMd")(), T, D)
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
    function Se(e) {
      return e === "visible"
        ? Le()
        : e === "backlog"
          ? Ee()
          : e === "retry"
            ? F
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function Re() {
      return (
        B || o("WAWebInboundMsgQueueStore").hasConfirmedNoLeftoverInboundMsgs()
      );
    }
    function Le() {
      return Re()
        ? o("WAWebInboundMsgDrainOrder").selectInboundMsgDrainVisibleChats(Bt)
        : null;
    }
    function Ee() {
      return Re()
        ? o("WAWebInboundMsgDrainOrder").selectInboundMsgDrainBacklogChats(Bt)
        : o("WAWebInboundMsgDrainOrder").FIFO_SELECTOR;
    }
    function ke(e) {
      Le() != null && ge("visible", e);
    }
    function Ie(e, t) {
      (e !== "pause" &&
        t != null &&
        (Te(t),
        t !== "empty" &&
          ge(
            e,
            e === "backlog"
              ? o("TaskSchedulerPriority").BACKGROUND_PRIORITY
              : o("TaskSchedulerPriority").NORMAL_PRIORITY,
          )),
        Me());
    }
    function Te(e) {
      if (e === "failed") {
        De();
        return;
      }
      ((H = 0), O === "stalled" && (O = "running"));
    }
    function De() {
      (H++,
        (V = xe() + $e(H)),
        H >= S &&
          O === "running" &&
          ((O = "stalled"),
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
          we()));
    }
    function xe() {
      return globalThis.performance.now();
    }
    function $e(e) {
      return Math.min(C * Math.pow(2, e - 1), b);
    }
    function Pe() {
      return (
        O !== "notStarted" &&
        q.visible == null &&
        q.backlog == null &&
        U !== "visible" &&
        U !== "backlog" &&
        !Wt()
      );
    }
    function Ne(e) {
      if (_e() || e()) return { promise: Promise.resolve(), waiter: null };
      var t = new (o("WAResolvable").Resolvable)(),
        n = {
          holds: e,
          resolve: function () {
            return t.resolve();
          },
        };
      return (ee.add(n), { promise: t.promise, waiter: n });
    }
    function Me() {
      (Pe() &&
        o("WAWebInboundMsgDrainOrder").clearInboundMsgDrainStartupChats(),
        le() || (J = new Set()),
        ee.forEach(function (e) {
          e.holds() && (ee.delete(e), e.resolve());
        }));
    }
    function we() {
      (o("WAWebInboundMsgDrainOrder").clearInboundMsgDrainStartupChats(),
        o("WAWebInboundMsgDrainOrder").clearInboundMsgDrainWaitingChats(),
        ee.forEach(function (e) {
          return e.resolve();
        }),
        ee.clear());
    }
    function Ae(e, t) {
      var n = o("QPLFlow").startQPLFlow(
          o("WAWebPersistedQueueQpl").PERSISTED_QUEUE_EVENT,
          {
            annotations: {
              bool: { isPQ: !0, is_hidden: Be() },
              string: { drainTier: t.tier, operationType: "inbound_drain" },
            },
            timeoutInMs:
              (E * Ke()) / o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT,
          },
        ),
        r = { flow: n, kind: e, oneQueueYieldMs: 0, selector: t };
      return o("QPLFlow").endWith(n, function () {
        return (e === "retry" ? vt(r) : qe(r)).finally(function () {
          n.addAnnotations({
            int: { oneQueueYieldMs: Math.round(r.oneQueueYieldMs) },
          });
        });
      });
    }
    function Fe(e, t, n) {
      return o("WAPromiseTimeout")
        .promiseTimeout(e, E, k)
        .catch(function (e) {
          throw (Oe(e) && We(t, n), e);
        });
    }
    function Oe(e) {
      return e instanceof o("WACustomError").TimeoutError && e.message === k;
    }
    function Be() {
      var e;
      return ((e = globalThis.document) == null ? void 0 : e.hidden) === !0;
    }
    function We(e, t) {
      if (!fe()) {
        var n = Be();
        (t == null ||
          t.addAnnotations({
            bool: { is_hidden_at_timeout: n },
            string: { timed_out_step: e },
          }),
          o("WAWebInboundMsgQueueODS").logInboundMsgDrainStepTimedOut(e),
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] drain step ",
                  " timed out (hidden=",
                  ")",
                ])),
              e,
              String(n),
            )
            .tags("messaging")
            .sendLogs("inbound-msg-drain-stuck"),
          O === "running" &&
            ((O = "stalled"),
            o("WAWebInboundMsgQueueODS").logInboundMsgDrainStalled()),
          we());
      }
    }
    async function qe(e) {
      var t = e.selector.chatKeys;
      if (t.length > 0) return Ue(e, t);
      var n = await Fe(
        ze(e.flow, o("WAWebInboundMsgQueueRow").InboundRowDrainRule.DEFAULT),
        "read_rows",
        e.flow,
      );
      return fe()
        ? "empty"
        : (!qt() &&
            (n.length === 0 ||
              !o("WAWebInboundMsgQueueStore").isLeftoverInboundMsg(
                n[0].queueId,
              )) &&
            He(),
          n.length > 0 ? Ye(e, n) : ((U = "afterDeliveryEnd"), Me(), Ge(e)));
    }
    async function Ue(e, t) {
      var n = await Fe(
        o("WAWebInboundMsgQueueStore").readInboundMsgsForChats(
          e.flow,
          t,
          o("WAWebInboundMsgChatIndex").getChatRowRange(),
          Ke(),
          Qe,
        ),
        "read_chat_rows",
        e.flow,
      );
      if (fe()) return "empty";
      (n.forEach(function (e, t) {
        e.length === 0 &&
          o("WAWebInboundMsgChatIndex").forgetQueuedInboundMsgChat(t);
      }),
        Me());
      var r = Array.from(n.values()).flat();
      return r.length === 0 ? "more" : Ye(e, r);
    }
    function Ve(e) {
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
              .sendLogs("inbound-msg-orphan-replay-failed", { sampling: P });
          }
        },
        void 0,
      );
    }
    function He() {
      B || ((B = !0), ke(o("TaskSchedulerPriority").NORMAL_PRIORITY));
    }
    async function Ge(e) {
      if (!o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd)
        return "empty";
      var t = await Fe(
        ze(
          e.flow,
          o("WAWebInboundMsgQueueRow").InboundRowDrainRule
            .AFTER_OFFLINE_DELIVERY_END,
        ),
        "read_after_delivery",
        e.flow,
      );
      return t.length > 0
        ? Ye(e, t)
        : (!fe() && G.size === 0 && j.size === 0 && W(), "empty");
    }
    function ze(e, t) {
      var n = !1;
      return o("WAWebInboundMsgQueueStore").readInboundMsgs(
        e,
        t,
        Ke(),
        function (e) {
          return n || !Ft(e) ? !n : ((n = je(e)), !1);
        },
        function () {
          return n;
        },
      );
    }
    function je(e) {
      return (
        e.chatKey == null ||
        Ut(function (t) {
          return (
            t.chatKey == null &&
            (t.priority === e.priority || Qe(t)) &&
            t.queueId <= e.queueId
          );
        })
      );
    }
    function Ke() {
      return o("WAWebInboundMsgQueueGating").isWAWebPersistedQueueEnabled()
        ? N
        : o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT;
    }
    function Qe(e) {
      var t = e.priority;
      return t === o("WAWebInboundMsgQueueRow").InboundRowDrainRule.DEFAULT;
    }
    function Xe(e) {
      var t = e.row;
      return t.kind === "message"
        ? t.version === 1 || t.version === 2
        : t.kind === "stanza" &&
            t.version === 1 &&
            o("WAWebInboundStanzaRowHandlers").hasInboundStanzaHandler(
              t.handler,
            );
    }
    async function Ye(e, t) {
      e.flow.addAnnotations({ int: { batch_size: t.length } });
      var n = o("WAWebInboundMsgQueueGating").isWAWebPersistedQueueEnabled(),
        r = await tt(e, t, n),
        a = r.applied,
        i = r.failed,
        l = r.failure,
        s = await Fe(lt(a), "flush_applied_rows", e.flow);
      if (n) {
        await Fe(
          o("WAWebDBCreateLidPnMappings").flushLidPnMappingsToDb(),
          "flush_lid_pn",
          e.flow,
        );
        var u = a.slice(0, s.written.length);
        (await Fe(
          o("WAWebInboundMsgDrainUIUpdate").updateUIOfDrainedBatch(
            u.flatMap(function (e) {
              var t = e.postprocess;
              return t;
            }),
          ),
          "update_ui",
          e.flow,
        ),
          Ve(
            u.flatMap(function (e) {
              var t = e.msgsForOrphanDrain;
              return t;
            }),
          ));
      }
      (await Fe(bt(e, s.written), "ack_rows", e.flow)) &&
        (rt(s.written),
        o("WAWebInboundMsgQueueODS").logInboundMsgCopRowsDrained(
          e.selector.tier,
          s.written.length,
        ),
        e.flow.addAnnotations({ int: { rowCount: s.written.length } }),
        nt(a.slice(0, s.written.length)));
      var c = s.written.length + s.failed.length === a.length,
        d = et(i != null && c ? [].concat(s.failed, [i]) : s.failed);
      return (
        s.failed.forEach(function (e, t) {
          return Je(e, s.reasons[t]);
        }),
        i != null && Je(i, l),
        d
      );
    }
    function Je(e, t) {
      G.has(e.queueId) &&
        (Ze(e.queueId, t), Mt(t) ? xt(e, t) : Oe(t) ? $t(e) : Pt(e));
    }
    function Ze(e, t) {
      t != null && Q.set(e, r("getErrorSafe")(t).name || "Error");
    }
    function et(e) {
      if (e.length === 0 || fe()) return "more";
      var t = v - G.size;
      return t <= 0
        ? "failed"
        : (e.slice(0, t).forEach(function (e) {
            G.set(e.queueId, e);
          }),
          ge("retry", o("TaskSchedulerPriority").NORMAL_PRIORITY),
          "more");
    }
    async function tt(e, t, n) {
      if (!n) return ot(e, t, !1);
      var r = await ot(e, t, !0);
      return (
        await Fe(
          o("WAWebInboundMsgLidMetadata").writeInboundMsgLidMetadata(
            r.applied.flatMap(function (e) {
              var t = e.lidMetadataUpdates;
              return t;
            }),
          ),
          "write_lid_metadata",
          e.flow,
        ),
        r
      );
    }
    function nt(e) {
      (e.forEach(function (e) {
        var t = e.addOnParentIds;
        t.forEach(function (e) {
          return J.add(e);
        });
      }),
        Ve(
          e
            .flatMap(function (e) {
              var t = e.msgsForOrphanReplay;
              return t;
            })
            .filter(function (e) {
              return J.has(e.id.id);
            }),
        ));
    }
    function rt(e) {
      o("WAWebInboundMsgQueueODS").logInboundMsgsDrained(e.length);
      var t = e.filter(function (e) {
        var t = e.queueId;
        return o("WAWebInboundMsgQueueStore").isLeftoverInboundMsg(t);
      }).length;
      t > 0 && o("WAWebInboundMsgQueueODS").logInboundMsgRowsLeftAtStart(t);
    }
    async function ot(e, t, n) {
      var a = [],
        i = new Set(),
        l = !1,
        s,
        u = xe(),
        c = await o("WAPromiseReduce").promiseReduce(
          t,
          async function (t, c, d) {
            if (t != null || l || fe()) return t;
            if ((at(e, d, u) && (await it(e), (u = xe())), fe())) return null;
            try {
              var m = await Fe(
                st(c, { batched: n, batchMsgIds: i }),
                "apply_row",
                e.flow,
              );
              if (m == null) return ((l = !0), null);
              a.push(babelHelpers.extends({ entity: c }, m));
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
                (s = e),
                c
              );
            }
            return null;
          },
          null,
        );
      return { applied: a, failed: c, failure: s };
    }
    function at(e, t, n) {
      return t === 0 ||
        e.kind !== "backlog" ||
        !o("WAWebInboundMsgPersistedQueueAdapter").hasStanzasWaitingForIntake()
        ? !1
        : t % M === 0 || xe() - n >= w;
    }
    async function it(e) {
      var t = xe();
      (await o("NativeSchedulerTickStrategy")
        .makeNativeSchedulerTickStrategy()
        .tick(o("TaskSchedulerPriority").NORMAL_PRIORITY),
        (e.oneQueueYieldMs += xe() - t));
    }
    async function lt(e) {
      o("WAWebInboundMsgMessageWriter").drainMessageWriter.createSnapshot();
      var t = e.map(function (e) {
        var t = e.entity;
        return t;
      });
      if (e.length === 0) return { failed: [], reasons: [], written: t };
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
        return { failed: [], reasons: [], written: t };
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
        }),
        s = l === -1 ? t.length : l;
      return {
        failed: t.slice(a, s),
        reasons: n.slice(a, s).map(function (e) {
          return e.status === "rejected" ? e.reason : null;
        }),
        written: t.slice(0, a),
      };
    }
    async function st(e, t) {
      var n = e.addedAtMs,
        r = e.queueId,
        a = e.row,
        i = t.batched,
        l = t.batchMsgIds;
      if (a.kind === "stanza") return ut(await gt(a));
      var s = ht(r, n),
        u = s != null ? s : await yt(a, r, n, i);
      if (i && ct(u, l)) return null;
      (mt(u, l),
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
            var n = _t(t.info, i),
              r = n.flushedByCaller,
              a = n.info,
              l = await o("WAWebHandleMsgProcess").applyPreparedMessage(
                babelHelpers.extends(
                  {},
                  o("WAWebHandleMsgProcess").withoutCryptoStateInstalls(t),
                  { info: a },
                ),
                {
                  callerHandles: ft(r, i),
                  messageWriter: o("WAWebInboundMsgMessageWriter")
                    .drainMessageWriter,
                },
              ),
              s = l.staged;
            (pt(s, C, y),
              r && f.push.apply(f, t.renderableMsgs),
              i &&
                !_t(t.info, !1).flushedByCaller &&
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
        var b = _t(d, i),
          v = b.flushedByCaller,
          S = b.info,
          R = await o(
            "WAWebMessageProcessPlaceholder",
          ).processPlaceholderMessage(
            o("WAWebInboundMsgRowPlaceholder").toPlaceholderParams(p, S, m),
            {
              callerHandles: ft(v, i),
              messageWriter: o("WAWebInboundMsgMessageWriter")
                .drainMessageWriter,
            },
          );
        pt(R, C, y);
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
    function ut(e) {
      return {
        addOnParentIds: [],
        lidMetadataUpdates: [],
        msgsForOrphanDrain: [],
        msgsForOrphanReplay: [],
        postprocess: [],
        writes: e == null ? [] : [e.written],
      };
    }
    function ct(e, t) {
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
                      : dt(e)) != null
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
    function dt(e) {
      return e.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL
        ? null
        : e.subtype === "sender_revoke" || e.subtype === "admin_revoke"
          ? e.protocolMessageKey
          : null;
    }
    function mt(e, t) {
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
    function pt(e, t, n) {
      e != null &&
        (t.push(e.written), e.uiUpdate != null && n.push(e.uiUpdate));
    }
    function _t(e, t) {
      if (t) return { info: e, flushedByCaller: !0 };
      var n = o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd,
        r =
          n &&
          e.offline != null &&
          !o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled()
            ? babelHelpers.extends({}, e, { offline: null })
            : e;
      return (
        o("WAWebMessageQueuePath").copyMessageReceiveContext(e, r),
        {
          info: r,
          flushedByCaller: !o(
            "WAWebMessageQueueImpl",
          ).shouldFlushMessageImmediately(r.offline != null, n),
        }
      );
    }
    function ft(e, t) {
      var n = ["errors"];
      return (e && n.push("flush"), t && n.push("ui"), new Set(n));
    }
    async function gt(e) {
      return o("WAWebInboundStanzaRowHandlers").applyInboundStanza(
        e.handler,
        await o("WAWebInboundMsgRowCodec").decodeInboundStanzaRow(e),
      );
    }
    function ht(e, t) {
      var n = Z.get(e);
      if (n == null) return null;
      Z.delete(e);
      var r = babelHelpers.extends({}, n.msgInfo);
      return (
        (r.msgProcessEndTsMillis = t),
        o("WAWebMessageQueuePath").copyMessageReceiveContext(n.msgInfo, r),
        babelHelpers.extends({}, n, {
          msgInfo: r,
          prepared: n.prepared.map(function (e) {
            return babelHelpers.extends({}, e, { info: r });
          }),
        })
      );
    }
    async function yt(e, t, n, r) {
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
            l = t.reportingTokenValidation,
            s = t.scheduledMsgViewMode,
            g = await o("WAWebHandleMsgProcess").prepareReplayedMessage(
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
              {
                quarantineAction: a,
                reportingTokenValidation: l,
                scheduledMsgViewMode: s,
              },
            );
          return g == null ? e : [].concat(e, [g]);
        },
        [],
      );
      return {
        lidMetadataUpdates: h,
        msgInfo: m,
        msgMeta: p,
        placeholder: s,
        prepared: g ? y.map(Ct) : y,
      };
    }
    function Ct(t) {
      return babelHelpers.extends({}, t, {
        renderableMsgs: t.renderableMsgs.map(function (t) {
          if (t.isOffline !== !1) return t;
          var n = t.isOffline,
            r = babelHelpers.objectWithoutPropertiesLoose(t, e);
          return r;
        }),
      });
    }
    async function bt(e, t) {
      return t.length === 0 || fe()
        ? !1
        : (await o("WAWebInboundMsgQueueStore").ackInboundMsgs(
            e.flow,
            t.map(function (e) {
              var t = e.queueId;
              return t;
            }),
          ),
          o("WAWebInboundMsgChatIndex").removeQueuedInboundMsgs(t),
          Me(),
          !0);
    }
    async function vt(e) {
      try {
        await o("WAPromiseReduce").promiseReduce(
          Array.from(G.values()),
          async function (t, n) {
            return t || fe() || !(await St(e, n));
          },
          !1,
        );
      } finally {
        fe()
          ? o("WAWebInboundMsgDeadLetter").clearPendingPlaceholderResends()
          : o("WAWebInboundMsgDeadLetter").flushPendingPlaceholderResends();
      }
      return G.size === 0 ? "empty" : "more";
    }
    async function St(e, t) {
      try {
        return Rt(t.queueId) ? await It(e, t) : await Lt(e, t);
      } catch (e) {
        if (Mt(e)) return (xt(t, e), !1);
        if (Oe(e)) return ($t(t), !1);
        throw e;
      }
    }
    function Rt(e) {
      var t, n;
      return (
        ((t = z.get(e)) == null ? void 0 : t.isLast) === !0 ||
        ((n = K.get(e)) == null ? void 0 : n.isLast) === !0
      );
    }
    async function Lt(e, t) {
      var n = Xe(t) ? t.attemptCount + 1 : Math.max(t.attemptCount + 1, y),
        r = babelHelpers.extends({}, t, {
          attemptCount: n,
          changedAtMs: o("WATimeUtils").unixTimeMs(),
        });
      return n >= y
        ? Et(e, t, r)
        : !(await kt(e, r)) || !(await Tt(e, r))
          ? !1
          : (Dt(t), !0);
    }
    async function Et(e, t, n) {
      try {
        if (await Fe(Gt(e, t, n.attemptCount), "dead_letter", e.flow))
          return (Dt(t), !0);
      } catch (t) {
        throw (Mt(t) || Oe(t) || (await kt(e, n)), t);
      }
      return (await kt(e, n), !1);
    }
    async function kt(e, t) {
      return (
        await Fe(
          o("WAWebInboundMsgQueueStore").putInboundMsgs(e.flow, [t]),
          "put_retry",
          e.flow,
        ),
        fe() ? !1 : (G.set(t.queueId, t), !0)
      );
    }
    async function It(e, t) {
      return (await Tt(e, t)) ? (Dt(t), !0) : (Pt(t), !1);
    }
    async function Tt(e, t) {
      o("WAWebInboundMsgQueueODS").logInboundMsgRowRetried();
      var n;
      try {
        var a = await Fe(
          st(t, { batched: !1, batchMsgIds: new Set() }),
          "apply_row",
          e.flow,
        );
        if (a == null) return !1;
        n = babelHelpers.extends({ entity: t }, a);
        var i = await Fe(lt([n]), "flush_applied_rows", e.flow),
          l = i.reasons,
          s = i.written;
        if (s.length === 0) {
          if ((Ze(t.queueId, l[0]), Mt(l[0]))) throw r("getErrorSafe")(l[0]);
          return !1;
        }
      } catch (e) {
        if ((Ze(t.queueId, e), Mt(e) || Oe(e))) throw e;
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
        await Fe(
          o("WAWebDBCreateLidPnMappings").flushLidPnMappingsToDb(),
          "flush_lid_pn",
          e.flow,
        ),
        (await Fe(bt(e, [t]), "ack_rows", e.flow)) &&
          (rt([t]),
          o("WAWebInboundMsgQueueODS").logInboundMsgCopRowsDrained("retry", 1),
          nt([n])),
        !0
      );
    }
    function Dt(e) {
      var t = e.queueId;
      (G.delete(t),
        z.delete(t),
        K.delete(t),
        Q.delete(t),
        ke(o("TaskSchedulerPriority").NORMAL_PRIORITY),
        ge("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY));
    }
    function xt(e, t) {
      var n, r;
      if ((wt(t), !fe())) {
        var o =
          ((n = (r = z.get(e.queueId)) == null ? void 0 : r.count) != null
            ? n
            : 0) + 1;
        (z.set(e.queueId, { count: o, isLast: !0 }), o >= R && Nt(e));
      }
    }
    function $t(e) {
      var t, n;
      if (!fe()) {
        var r =
          ((t = (n = K.get(e.queueId)) == null ? void 0 : n.count) != null
            ? t
            : 0) + 1;
        (K.set(e.queueId, { count: r, isLast: !0 }), r >= L && Nt(e));
      }
    }
    function Pt(e) {
      var t = e.queueId,
        n = z.get(t);
      n != null && z.set(t, babelHelpers.extends({}, n, { isLast: !1 }));
      var r = K.get(t);
      r != null && K.set(t, babelHelpers.extends({}, r, { isLast: !1 }));
    }
    function Nt(e) {
      (j.set(e.queueId, e),
        G.forEach(function (e) {
          Vt(function (t) {
            return Ot(t, e);
          }) && (G.delete(e.queueId), j.set(e.queueId, e));
        }),
        o("WAWebInboundMsgQueueODS").logInboundMsgRowSetAside(),
        ke(o("TaskSchedulerPriority").NORMAL_PRIORITY),
        ge("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY));
    }
    function Mt(e) {
      return (
        e != null &&
        r("justknobx")._("8944") &&
        o("WAWebStorageErrorHandlingUtils").isQuotaExceededError(
          r("getErrorSafe")(e),
        )
      );
    }
    function wt(e) {
      Y ||
        ((Y = !0),
        o("WALogger")
          .ERROR(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[inbound-msg-queue] a row was not written for a full store, keeping it queued",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .tags("messaging")
          .sendLogs("inbound-msg-drain-storage-full"));
    }
    function At() {
      var e,
        t,
        n =
          (e =
            (t = G.values().next().value) == null ? void 0 : t.attemptCount) !=
          null
            ? e
            : 0;
      return C * Math.pow(2, Math.min(n, y - 2));
    }
    function Ft(e) {
      return Ut(function (t) {
        return Ot(t, e);
      });
    }
    function Ot(e, t) {
      return (
        e.queueId <= t.queueId &&
        (e.priority === t.priority || Qe(e)) &&
        (e.chatKey === t.chatKey || e.chatKey == null || t.chatKey == null)
      );
    }
    function Bt(e) {
      return Ut(function (t) {
        return Qe(t) && (t.chatKey === e || t.chatKey == null);
      });
    }
    function Wt() {
      return Ht(Qe);
    }
    function qt() {
      return Ut(function (e) {
        var t = e.queueId;
        return o("WAWebInboundMsgQueueStore").isLeftoverInboundMsg(t);
      });
    }
    function Ut(e) {
      return Ht(e) || Vt(e);
    }
    function Vt(e) {
      for (var t of j.values()) if (e(t)) return !0;
      return !1;
    }
    function Ht(e) {
      if (G.size === 0) return !1;
      for (var t of G.values()) if (e(t)) return !0;
      return !1;
    }
    async function Gt(e, t, n) {
      var r,
        a = zt(t),
        i = t.row;
      return i.kind === "stanza"
        ? ((await jt(e, t, i)) &&
            (o("WAWebInboundMsgQueueODS").logInboundMsgDeadLetter(),
            o("WAWebInboundMsgQueueODS").logInboundMsgDeadLetterChatType(a)),
          !0)
        : (await o("WAWebInboundMsgDeadLetter").replaceWithPlaceholder(
              i,
              n,
              {
                confirmWrites: re,
                isStopped: fe,
                isStorageFull: Mt,
                maxAttempts: y,
                toCallerHandles: ft,
                toDrainWrite: _t,
              },
              {
                chatType: a,
                errorName: (r = Q.get(t.queueId)) != null ? r : "unknown",
              },
            ))
          ? ((await bt(e, [t])) &&
              (o("WAWebInboundMsgQueueODS").logInboundMsgDeadLetter(),
              o("WAWebInboundMsgQueueODS").logInboundMsgDeadLetterChatType(a)),
            !0)
          : !1;
    }
    function zt(e) {
      if (e.row.kind === "message" && e.row.isStatusStanza) return "status";
      var t = e.chatKey;
      return t == null
        ? "other"
        : (function (e) {
            return e === "phoneUser" ||
              e === "lidUser" ||
              e === "msgrUser" ||
              e === "interopUser" ||
              e === "bot"
              ? "individual"
              : e === "group"
                ? "group"
                : e === "status"
                  ? "status"
                  : "other";
          })(o("WAJids").interpretAndValidateJid(t).jidType);
    }
    async function jt(e, t, n) {
      var r = n.handler;
      return (
        o("WALogger")
          .ERROR(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "[inbound-msg-queue] dropping a ",
                " row after ",
                " attempts",
              ])),
            r,
            y,
          )
          .tags("messaging")
          .sendLogs("inbound-msg-dead-letter-stanza"),
        bt(e, [t])
      );
    }
    function Kt() {
      return o("TaskScheduler").taskScheduler(
        "waweb-inbound-msg-drain",
        { concurrency: 1, detached: !0, promotionTimeoutMs: I },
        x,
      );
    }
    ((l.startInboundMsgDrain = te),
      (l.stopInboundMsgDrain = ne),
      (l.onInboundMsgCommitted = oe),
      (l.hasUndrainedInboundMsgs = le),
      (l.waitForInboundMsgDrainIdle = se),
      (l.hasUndrainedInboundMsgsForChats = ue),
      (l.waitForInboundMsgChatDrained = ce),
      (l.promoteInboundMsgStartupChats = me),
      (l.pauseInboundMsgDrainUntilMainStreamReady = pe));
  },
  98,
);
