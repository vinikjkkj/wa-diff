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
    "WAWebCommsConnection",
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
    "WAWebStorageErrorHandlingUtils",
    "WAWormQueueDef",
    "err",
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
      y,
      C,
      b,
      v,
      S,
      R,
      L = 5,
      E = 1e3,
      k = 3e4,
      I = 50,
      T = 5,
      D = 3,
      x = 6e4,
      $ = "inbound drain step timed out",
      P = 1e3,
      N = 3e4,
      M = "inbound drain pause timed out",
      w = {
        tick: function () {
          return Promise.resolve();
        },
      },
      A = 1e3,
      F = 0.01,
      O = 300,
      B = ["visible", "backlog", "retry", "pause"],
      W = { chatKeys: [], tier: "retry" },
      q = "notStarted",
      U = !1,
      V = r("WAWebNoop"),
      H = { backlog: null, pause: null, retry: null, visible: null },
      G = null,
      z = 0,
      j = 0,
      K = new Map(),
      Q = new Map(),
      X = new Map(),
      Y = null,
      J = !1,
      Z = new Set(),
      ee = new Map(),
      te = new Set();
    function ne(e) {
      (e === void 0 && (e = r("WAWebNoop")),
        q === "notStarted" &&
          ((q = "running"),
          (V = e),
          o(
            "WAWebInboundMsgDrainActiveChat",
          ).setInboundMsgDrainChatOpenedListener(function () {
            Re(o("TaskSchedulerPriority").HIGH_PRIORITY);
          }),
          o("WAWebBackendEventBus").BackendEventBus.onOfflineDeliveryEnd(
            function () {
              _e("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY);
            },
          ),
          _e("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY)));
    }
    function re() {
      ((q = "stopped"),
        ee.clear(),
        K.clear(),
        Q.clear(),
        X.clear(),
        (Y = null),
        B.forEach(function (e) {
          var t,
            n = H[e];
          ((H[e] = null),
            n == null || (t = n.handle) == null || t.cancel(),
            n == null || n.started.resolve());
        }),
        Pe());
    }
    async function oe(e) {
      (o("WAWebInboundMsgMessageWriter").drainMessageWriter.createSnapshot(),
        await Promise.all(e));
    }
    function ae(e, t) {
      (t == null ||
        t.forEach(function (e, t) {
          q !== "stopped" && le(t, e);
        }),
        o("WAWebInboundMsgChatIndex").addQueuedInboundMsgs(e),
        ie(),
        Re(o("TaskSchedulerPriority").NORMAL_PRIORITY),
        _e("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY));
    }
    function ie() {
      var e = o("WAWebCommsConnection").getCommsConnection();
      X.size === 0 ||
        o("WAWebCommsConnection").isSameCommsConnection(Y, e) ||
        ((Y = e), X.clear());
    }
    function le(e, t) {
      if (ee.size >= A) {
        var n = ee.keys().next().value;
        n != null && ee.delete(n);
      }
      ee.set(e, t);
    }
    function se() {
      return !De() || X.size > 0;
    }
    function ue() {
      return xe(De).promise;
    }
    function ce(e) {
      o("WAWebInboundMsgDrainOrder").takeInboundMsgDrainStartupChats();
      var t = xe(function () {
          return (
            De() ||
            !o(
              "WAWebInboundMsgDrainOrder",
            ).hasQueuedInboundMsgDrainStartupChats()
          );
        }),
        n = t.promise,
        a = t.waiter;
      return a == null
        ? n
        : (Re(o("TaskSchedulerPriority").HIGH_PRIORITY),
          o("WAPromiseTimeout")
            .promiseTimeout(n, e)
            .catch(r("WAWebNoop"))
            .finally(function () {
              te.delete(a);
            }));
    }
    function de() {
      var e, t;
      return o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd ||
        G === "pause"
        ? Promise.resolve()
        : (e =
              (t = _e("pause", o("TaskSchedulerPriority").BLOCKING_PRIORITY)) ==
              null
                ? void 0
                : t.started.promise) != null
          ? e
          : Promise.resolve();
    }
    function me() {
      return q === "stalled" || q === "stopped";
    }
    function pe() {
      return q === "stopped";
    }
    function _e(e, t) {
      if (!fe(e)) return null;
      var n = H[e];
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
        (H[e] = a),
        ge(e).then(function (t) {
          H[e] === a &&
            !pe() &&
            ((a.backedOffUntil = t),
            (a.handle = Ut().run(
              function () {
                return he(e, a);
              },
              { name: "drain_" + e, priority: a.priority },
            )));
        }),
        a
      );
    }
    function fe(e) {
      return e === "pause" ? !pe() : q === "running" || q === "stalled";
    }
    async function ge(e) {
      if (e === "pause") return z;
      await (e === "retry"
        ? o("WAPromiseDelays").delayMs(kt())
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
      var t = z,
        n = t - Ie();
      return (n > 0 && (await o("WAPromiseDelays").delayMs(n)), t);
    }
    async function he(e, t) {
      if ((H[e] === t && (H[e] = null), t.started.resolve(), !pe())) {
        if (e !== "pause" && z > t.backedOffUntil && z > Ie()) {
          _e(e, t.priority);
          return;
        }
        G = e;
        var n = e === "pause" ? await Ce() : await ye(e);
        ((G = null), Le(e, n));
      }
    }
    async function ye(e) {
      try {
        var t = be(e);
        return t == null ? null : await Ne(e, t);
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
            .sendLogs("inbound-msg-drain-failed", { sampling: F }),
          "failed"
        );
      }
    }
    async function Ce() {
      return (
        await o("WAPromiseTimeout")
          .promiseTimeout(r("WAWebEventsWaitForMainStreamReadyMd")(), N, M)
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
    function be(e) {
      return e === "visible"
        ? ve()
        : e === "backlog"
          ? Se()
          : e === "retry"
            ? W
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function ve() {
      return U
        ? o("WAWebInboundMsgDrainOrder").selectInboundMsgDrainVisibleChats(Dt)
        : null;
    }
    function Se() {
      return U
        ? o("WAWebInboundMsgDrainOrder").selectInboundMsgDrainBacklogChats(Dt)
        : o("WAWebInboundMsgDrainOrder").FIFO_SELECTOR;
    }
    function Re(e) {
      ve() != null && _e("visible", e);
    }
    function Le(e, t) {
      (e !== "pause" &&
        t != null &&
        (Ee(t),
        t !== "empty" &&
          _e(
            e,
            e === "backlog"
              ? o("TaskSchedulerPriority").BACKGROUND_PRIORITY
              : o("TaskSchedulerPriority").NORMAL_PRIORITY,
          )),
        $e());
    }
    function Ee(e) {
      if (e === "failed") {
        ke();
        return;
      }
      ((j = 0), q === "stalled" && (q = "running"));
    }
    function ke() {
      (j++,
        (z = Ie() + Te(j)),
        j >= T &&
          q === "running" &&
          ((q = "stalled"),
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
          Pe()));
    }
    function Ie() {
      return globalThis.performance.now();
    }
    function Te(e) {
      return Math.min(E * Math.pow(2, e - 1), k);
    }
    function De() {
      return (
        q !== "notStarted" &&
        H.visible == null &&
        H.backlog == null &&
        G !== "visible" &&
        G !== "backlog" &&
        !xt()
      );
    }
    function xe(e) {
      if (me() || e()) return { promise: Promise.resolve(), waiter: null };
      var t = new (o("WAResolvable").Resolvable)(),
        n = {
          holds: e,
          resolve: function () {
            return t.resolve();
          },
        };
      return (te.add(n), { promise: t.promise, waiter: n });
    }
    function $e() {
      (De() &&
        o("WAWebInboundMsgDrainOrder").clearInboundMsgDrainStartupChats(),
        se() || (Z = new Set()),
        te.forEach(function (e) {
          e.holds() && (te.delete(e), e.resolve());
        }));
    }
    function Pe() {
      (o("WAWebInboundMsgDrainOrder").clearInboundMsgDrainStartupChats(),
        te.forEach(function (e) {
          return e.resolve();
        }),
        te.clear());
    }
    function Ne(e, t) {
      var n = o("QPLFlow").startQPLFlow(
          o("WAWebPersistedQueueQpl").PERSISTED_QUEUE_EVENT,
          {
            annotations: {
              bool: { isPQ: !0 },
              string: { drainTier: t.tier, operationType: "inbound_drain" },
            },
            timeoutInMs:
              (x * Ve()) / o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT,
          },
        ),
        r = { flow: n, kind: e, oneQueueYieldMs: 0, selector: t };
      return o("QPLFlow").endWith(n, function () {
        return (e === "retry" ? ft(r) : Ae(r)).finally(function () {
          n.addAnnotations({
            int: { oneQueueYieldMs: Math.round(r.oneQueueYieldMs) },
          });
        });
      });
    }
    function Me(e) {
      return o("WAPromiseTimeout")
        .promiseTimeout(e, x, $)
        .catch(function (e) {
          throw (
            e instanceof o("WACustomError").TimeoutError &&
              e.message === $ &&
              we(),
            e
          );
        });
    }
    function we() {
      pe() ||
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
        q === "running" &&
          ((q = "stalled"),
          o("WAWebInboundMsgQueueODS").logInboundMsgDrainStalled()),
        Pe());
    }
    async function Ae(e) {
      var t = e.selector.chatKeys;
      if (t.length > 0) return Fe(e, t);
      var n = await Me(
        qe(e.flow, o("WAWebInboundMsgQueueRow").InboundRowDrainRule.DEFAULT),
      );
      return pe()
        ? "empty"
        : (!$t() &&
            (n.length === 0 ||
              !o("WAWebInboundMsgQueueStore").isLeftoverInboundMsg(
                n[0].queueId,
              )) &&
            Be(),
          n.length > 0 ? ze(e, n) : ((G = "afterDeliveryEnd"), $e(), We(e)));
    }
    async function Fe(e, t) {
      var n = await Me(
        o("WAWebInboundMsgQueueStore").readInboundMsgsForChats(
          e.flow,
          t,
          o("WAWebInboundMsgChatIndex").getChatRowRange(),
          Ve(),
          He,
        ),
      );
      if (pe()) return "empty";
      (n.forEach(function (e, t) {
        e.length === 0 &&
          o("WAWebInboundMsgChatIndex").forgetQueuedInboundMsgChat(t);
      }),
        $e());
      var r = Array.from(n.values()).flat();
      return r.length === 0 ? "more" : ze(e, r);
    }
    function Oe(e) {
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
              .sendLogs("inbound-msg-orphan-replay-failed", { sampling: F });
          }
        },
        void 0,
      );
    }
    function Be() {
      U || ((U = !0), Re(o("TaskSchedulerPriority").NORMAL_PRIORITY));
    }
    async function We(e) {
      if (!o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd)
        return "empty";
      var t = await Me(
        qe(
          e.flow,
          o("WAWebInboundMsgQueueRow").InboundRowDrainRule
            .AFTER_OFFLINE_DELIVERY_END,
        ),
      );
      return t.length > 0
        ? ze(e, t)
        : (!pe() && K.size === 0 && X.size === 0 && V(), "empty");
    }
    function qe(e, t) {
      var n = !1;
      return o("WAWebInboundMsgQueueStore").readInboundMsgs(
        e,
        t,
        Ve(),
        function (e) {
          return n || !It(e) ? !n : ((n = Ue(e)), !1);
        },
        function () {
          return n;
        },
      );
    }
    function Ue(e) {
      return (
        e.chatKey == null ||
        Pt(function (t) {
          return (
            t.chatKey == null &&
            (t.priority === e.priority || He(t)) &&
            t.queueId <= e.queueId
          );
        })
      );
    }
    function Ve() {
      return o("WAWebInboundMsgQueueGating").isWAWebPersistedQueueEnabled()
        ? O
        : o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT;
    }
    function He(e) {
      var t = e.priority;
      return t === o("WAWebInboundMsgQueueRow").InboundRowDrainRule.DEFAULT;
    }
    function Ge(e) {
      var t = e.row;
      return t.kind === "message"
        ? t.version === 1 || t.version === 2
        : t.kind === "stanza" &&
            t.version === 1 &&
            o("WAWebInboundStanzaRowHandlers").hasInboundStanzaHandler(
              t.handler,
            );
    }
    async function ze(e, t) {
      var n = o("WAWebInboundMsgQueueGating").isWAWebPersistedQueueEnabled(),
        r = await Qe(e, t, n),
        a = r.applied,
        i = r.failed,
        l = r.failure,
        s = await Me(tt(a));
      if (n) {
        await Me(o("WAWebDBCreateLidPnMappings").flushLidPnMappingsToDb());
        var u = a.slice(0, s.written.length);
        (await Me(
          o("WAWebInboundMsgDrainUIUpdate").updateUIOfDrainedBatch(
            u.flatMap(function (e) {
              var t = e.postprocess;
              return t;
            }),
          ),
        ),
          Oe(
            u.flatMap(function (e) {
              var t = e.msgsForOrphanDrain;
              return t;
            }),
          ));
      }
      (await Me(_t(e, s.written))) &&
        (Ye(s.written),
        o("WAWebInboundMsgQueueODS").logInboundMsgCopRowsDrained(
          e.selector.tier,
          s.written.length,
        ),
        e.flow.addAnnotations({ int: { rowCount: s.written.length } }),
        Xe(a.slice(0, s.written.length)));
      var c = s.written.length + s.failed.length === a.length,
        d = Ke(i != null && c ? [].concat(s.failed, [i]) : s.failed);
      return (
        s.failed.forEach(function (e, t) {
          return je(e, s.reasons[t]);
        }),
        i != null && je(i, l),
        d
      );
    }
    function je(e, t) {
      K.has(e.queueId) && (Lt(t) ? vt(e, t) : St(e));
    }
    function Ke(e) {
      if (e.length === 0 || pe()) return "more";
      var t = I - K.size;
      return t <= 0
        ? "failed"
        : (e.slice(0, t).forEach(function (e) {
            K.set(e.queueId, e);
          }),
          _e("retry", o("TaskSchedulerPriority").NORMAL_PRIORITY),
          "more");
    }
    async function Qe(e, t, n) {
      if (!n) return Je(e, t, !1);
      var r = await Je(e, t, !0);
      return (
        await Me(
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
    function Xe(e) {
      (e.forEach(function (e) {
        var t = e.addOnParentIds;
        t.forEach(function (e) {
          return Z.add(e);
        });
      }),
        Oe(
          e
            .flatMap(function (e) {
              var t = e.msgsForOrphanReplay;
              return t;
            })
            .filter(function (e) {
              return Z.has(e.id.id);
            }),
        ));
    }
    function Ye(e) {
      o("WAWebInboundMsgQueueODS").logInboundMsgsDrained(e.length);
      var t = e.filter(function (e) {
        var t = e.queueId;
        return o("WAWebInboundMsgQueueStore").isLeftoverInboundMsg(t);
      }).length;
      t > 0 && o("WAWebInboundMsgQueueODS").logInboundMsgRowsLeftAtStart(t);
    }
    async function Je(e, t, n) {
      var a = [],
        i = new Set(),
        l = !1,
        s,
        u = await o("WAPromiseReduce").promiseReduce(
          t,
          async function (t, u) {
            if (t != null || l || pe()) return t;
            if ((await Ze(e), pe())) return null;
            try {
              var c = await Me(nt(u, { batched: n, batchMsgIds: i }));
              if (c == null) return ((l = !0), null);
              a.push(babelHelpers.extends({ entity: u }, c));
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
                u
              );
            }
            return null;
          },
          null,
        );
      return { applied: a, failed: u, failure: s };
    }
    async function Ze(e) {
      if (
        !(
          e.kind !== "backlog" ||
          !o(
            "WAWebInboundMsgPersistedQueueAdapter",
          ).hasStanzasWaitingForIntake()
        )
      ) {
        var t = globalThis.performance.now();
        (await et(), (e.oneQueueYieldMs += globalThis.performance.now() - t));
      }
    }
    function et() {
      return o("NativeSchedulerTickStrategy")
        .makeNativeSchedulerTickStrategy()
        .tick(o("TaskSchedulerPriority").NORMAL_PRIORITY);
    }
    async function tt(e) {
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
    async function nt(e, t) {
      var n = e.addedAtMs,
        r = e.queueId,
        a = e.row,
        i = t.batched,
        l = t.batchMsgIds;
      if (a.kind === "stanza") return rt(await ct(a));
      var s = dt(r, n),
        u = s != null ? s : await mt(a, r, n, i);
      if (i && ot(u, l)) return null;
      (it(u, l),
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
            var n = st(t.info, i),
              r = n.flushedByCaller,
              a = n.info,
              l = await o("WAWebHandleMsgProcess").applyPreparedMessage(
                babelHelpers.extends(
                  {},
                  o("WAWebHandleMsgProcess").withoutCryptoStateInstalls(t),
                  { info: a },
                ),
                {
                  callerHandles: ut(r, i),
                  messageWriter: o("WAWebInboundMsgMessageWriter")
                    .drainMessageWriter,
                },
              ),
              s = l.staged;
            (lt(s, C, y),
              r && f.push.apply(f, t.renderableMsgs),
              i &&
                !st(t.info, !1).flushedByCaller &&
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
        var b = st(d, i),
          v = b.flushedByCaller,
          S = b.info,
          R = await o(
            "WAWebMessageProcessPlaceholder",
          ).processPlaceholderMessage(
            o("WAWebInboundMsgRowPlaceholder").toPlaceholderParams(p, S, m),
            {
              callerHandles: ut(v, i),
              messageWriter: o("WAWebInboundMsgMessageWriter")
                .drainMessageWriter,
            },
          );
        lt(R, C, y);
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
    function rt(e) {
      return {
        addOnParentIds: [],
        lidMetadataUpdates: [],
        msgsForOrphanDrain: [],
        msgsForOrphanReplay: [],
        postprocess: [],
        writes: e == null ? [] : [e.written],
      };
    }
    function ot(e, t) {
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
                      : at(e)) != null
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
    function at(e) {
      return e.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL
        ? null
        : e.subtype === "sender_revoke" || e.subtype === "admin_revoke"
          ? e.protocolMessageKey
          : null;
    }
    function it(e, t) {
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
    function lt(e, t, n) {
      e != null &&
        (t.push(e.written), e.uiUpdate != null && n.push(e.uiUpdate));
    }
    function st(e, t) {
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
    function ut(e, t) {
      var n = ["errors"];
      return (e && n.push("flush"), t && n.push("ui"), new Set(n));
    }
    async function ct(e) {
      return o("WAWebInboundStanzaRowHandlers").applyInboundStanza(
        e.handler,
        await o("WAWebInboundMsgRowCodec").decodeInboundStanzaRow(e),
      );
    }
    function dt(e, t) {
      var n = ee.get(e);
      if (n == null) return null;
      ee.delete(e);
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
    async function mt(e, t, n, r) {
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
        prepared: g ? y.map(pt) : y,
      };
    }
    function pt(t) {
      return babelHelpers.extends({}, t, {
        renderableMsgs: t.renderableMsgs.map(function (t) {
          if (t.isOffline !== !1) return t;
          var n = t.isOffline,
            r = babelHelpers.objectWithoutPropertiesLoose(t, e);
          return r;
        }),
      });
    }
    async function _t(e, t) {
      return t.length === 0 || pe()
        ? !1
        : (await o("WAWebInboundMsgQueueStore").ackInboundMsgs(
            e.flow,
            t.map(function (e) {
              var t = e.queueId;
              return t;
            }),
          ),
          o("WAWebInboundMsgChatIndex").removeQueuedInboundMsgs(t),
          $e(),
          !0);
    }
    async function ft(e) {
      return (
        await o("WAPromiseReduce").promiseReduce(
          Array.from(K.values()),
          async function (t, n) {
            return t || pe() || !(await gt(e, n));
          },
          !1,
        ),
        K.size === 0 ? "empty" : "more"
      );
    }
    async function gt(e, t) {
      try {
        var n;
        return ((n = Q.get(t.queueId)) == null ? void 0 : n.isLast) === !0
          ? await yt(e, t)
          : await ht(e, t);
      } catch (e) {
        if (!Lt(e)) throw e;
        return (vt(t, e), !1);
      }
    }
    async function ht(e, t) {
      var n = Ge(t) ? t.attemptCount + 1 : Math.max(t.attemptCount + 1, L),
        r = babelHelpers.extends({}, t, {
          attemptCount: n,
          changedAtMs: o("WATimeUtils").unixTimeMs(),
        });
      return n >= L && (await Me(wt(e, t, n)))
        ? (bt(t), !0)
        : (await Me(o("WAWebInboundMsgQueueStore").putInboundMsgs(e.flow, [r])),
          pe() || (K.set(t.queueId, r), n >= L || !(await Ct(e, r)))
            ? !1
            : (bt(t), !0));
    }
    async function yt(e, t) {
      return (await Ct(e, t)) ? (bt(t), !0) : (St(t), !1);
    }
    async function Ct(e, t) {
      o("WAWebInboundMsgQueueODS").logInboundMsgRowRetried();
      var n;
      try {
        var a = await Me(nt(t, { batched: !1, batchMsgIds: new Set() }));
        if (a == null) return !1;
        n = babelHelpers.extends({ entity: t }, a);
        var i = await Me(tt([n])),
          l = i.reasons,
          s = i.written;
        if (s.length === 0) {
          if (Lt(l[0])) throw r("getErrorSafe")(l[0]);
          return !1;
        }
      } catch (e) {
        if (Lt(e)) throw e;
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
        await Me(o("WAWebDBCreateLidPnMappings").flushLidPnMappingsToDb()),
        (await Me(_t(e, [t]))) &&
          (Ye([t]),
          o("WAWebInboundMsgQueueODS").logInboundMsgCopRowsDrained("retry", 1),
          Xe([n])),
        !0
      );
    }
    function bt(e) {
      var t = e.queueId;
      (K.delete(t),
        Q.delete(t),
        Re(o("TaskSchedulerPriority").NORMAL_PRIORITY),
        _e("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY));
    }
    function vt(e, t) {
      var n, r;
      if ((Et(t), !pe())) {
        var o =
          ((n = (r = Q.get(e.queueId)) == null ? void 0 : r.count) != null
            ? n
            : 0) + 1;
        (Q.set(e.queueId, { count: o, isLast: !0 }), o >= D && Rt(e));
      }
    }
    function St(e) {
      var t = e.queueId,
        n = Q.get(t);
      n != null && Q.set(t, babelHelpers.extends({}, n, { isLast: !1 }));
    }
    function Rt(e) {
      (X.set(e.queueId, e),
        K.forEach(function (e) {
          Nt(function (t) {
            return Tt(t, e);
          }) && (K.delete(e.queueId), X.set(e.queueId, e));
        }),
        o("WAWebInboundMsgQueueODS").logInboundMsgRowSetAside(),
        Re(o("TaskSchedulerPriority").NORMAL_PRIORITY),
        _e("backlog", o("TaskSchedulerPriority").BACKGROUND_PRIORITY));
    }
    function Lt(e) {
      return (
        e != null &&
        r("justknobx")._("8944") &&
        o("WAWebStorageErrorHandlingUtils").isQuotaExceededError(
          r("getErrorSafe")(e),
        )
      );
    }
    function Et(e) {
      J ||
        ((J = !0),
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
    function kt() {
      var e,
        t,
        n =
          (e =
            (t = K.values().next().value) == null ? void 0 : t.attemptCount) !=
          null
            ? e
            : 0;
      return E * Math.pow(2, Math.min(n, L - 2));
    }
    function It(e) {
      return Pt(function (t) {
        return Tt(t, e);
      });
    }
    function Tt(e, t) {
      return (
        e.queueId <= t.queueId &&
        (e.priority === t.priority || He(e)) &&
        (e.chatKey === t.chatKey || e.chatKey == null || t.chatKey == null)
      );
    }
    function Dt(e) {
      return Pt(function (t) {
        return He(t) && (t.chatKey === e || t.chatKey == null);
      });
    }
    function xt() {
      return Mt(He);
    }
    function $t() {
      return Pt(function (e) {
        var t = e.queueId;
        return o("WAWebInboundMsgQueueStore").isLeftoverInboundMsg(t);
      });
    }
    function Pt(e) {
      return Mt(e) || Nt(e);
    }
    function Nt(e) {
      for (var t of X.values()) if (e(t)) return !0;
      return !1;
    }
    function Mt(e) {
      if (K.size === 0) return !1;
      for (var t of K.values()) if (e(t)) return !0;
      return !1;
    }
    async function wt(e, t, n) {
      o("WAWebInboundMsgQueueODS").logInboundMsgDeadLetter();
      var r = t.row;
      return r.kind === "stanza"
        ? (await Ft(e, t, r), !0)
        : (await At(r, n))
          ? (await _t(e, [t]), !0)
          : !1;
    }
    async function At(e, t) {
      var n = t < 2 * L ? await Ot(e) : null;
      return n != null && !(await qt(n, e.placeholder))
        ? !1
        : (o("WALogger")
            .ERROR(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] dead-lettered a row after ",
                  " attempts",
                ])),
              t,
            )
            .tags("messaging")
            .sendLogs("inbound-msg-dead-letter"),
          !0);
    }
    async function Ft(e, t, n) {
      var r = n.handler;
      (o("WALogger")
        .ERROR(
          y ||
            (y = babelHelpers.taggedTemplateLiteralLoose([
              "[inbound-msg-queue] dropping a ",
              " row after ",
              " attempts",
            ])),
          r,
          L,
        )
        .tags("messaging")
        .sendLogs("inbound-msg-dead-letter-stanza"),
        await _t(e, [t]));
    }
    async function Ot(e) {
      var t,
        n = (t = await Bt(e)) != null ? t : await Wt(e);
      if (n == null)
        return (
          o("WAWebInboundMsgQueueODS").logInboundMsgDeadLetterUndecodable(),
          o("WALogger")
            .ERROR(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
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
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "[inbound-msg-queue] could not resolve the chat of a dead-lettered row",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .tags("messaging");
      }
      return n;
    }
    async function Bt(e) {
      try {
        var t = await o("WAWebInboundMsgRowCodec").decodeInboundMsgRow(e),
          n = t.input;
        return { msgInfo: n.msgInfo, msgMeta: n.msgMeta };
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] dead-lettered row no longer parses",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging"),
          null
        );
      }
    }
    async function Wt(e) {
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
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] dead-lettered row has no readable stanza",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging"),
          null
        );
      }
    }
    async function qt(e, t) {
      var n = e.msgInfo,
        a = e.msgMeta;
      try {
        var i = st(n, !1),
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
              callerHandles: ut(l, !1),
              messageWriter: o("WAWebInboundMsgMessageWriter")
                .drainMessageWriter,
            },
          );
        await oe(u == null ? [] : [u.written]);
      } catch (e) {
        if (Lt(e)) throw e;
        return (
          o(
            "WAWebInboundMsgQueueODS",
          ).logInboundMsgDeadLetterPlaceholderFailed(),
          o("WALogger")
            .ERROR(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] the placeholder of a dead-lettered row failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging")
            .sendLogs("inbound-msg-dead-letter-placeholder-failed", {
              sampling: F,
            }),
          !1
        );
      }
      return !0;
    }
    function Ut() {
      return o("TaskScheduler").taskScheduler(
        "waweb-inbound-msg-drain",
        { concurrency: 1, detached: !0, promotionTimeoutMs: P },
        w,
      );
    }
    ((l.startInboundMsgDrain = ne),
      (l.stopInboundMsgDrain = re),
      (l.onInboundMsgCommitted = ae),
      (l.hasUndrainedInboundMsgs = se),
      (l.waitForInboundMsgDrainIdle = ue),
      (l.waitForInboundMsgStartupChatsDrained = ce),
      (l.pauseInboundMsgDrainUntilMainStreamReady = de));
  },
  98,
);
