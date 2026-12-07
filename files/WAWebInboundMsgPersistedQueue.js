__d(
  "WAWebInboundMsgPersistedQueue",
  [
    "QPLFlow",
    "WALogger",
    "WAWebCommsConnection",
    "WAWebInboundMsgDrain",
    "WAWebInboundMsgMessageWriter",
    "WAWebInboundMsgQueueODS",
    "WAWebInboundMsgQueuePref",
    "WAWebInboundMsgQueueStore",
    "WAWebMessageReceiveFlow",
    "WAWebNoop",
    "WAWebPersistedQueueIds",
    "WAWebPersistedQueueQpl",
    "WAWebSendOfflineDeliveryReceiptJob",
    "WAWebSignalStateOneQueueFlushable",
    "WAWebStorageErrorHandlingUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 3,
      m = [],
      p = 0,
      _ = [],
      f = Promise.resolve(),
      g = 0,
      h = 0,
      y = null,
      C = !1,
      b = {
        flush: async function () {
          (o(
            "WAWebInboundMsgMessageWriter",
          ).inboundMsgMessageWriter.createSnapshot(),
            !C &&
              (await $(),
              S() &&
                o("WAWebInboundMsgQueueODS").logInboundMsgSignalStateHeld()));
        },
      };
    function v(e) {
      var t = e.entity,
        n = e.prepared,
        r = e.receipt,
        a = e.stanzaId;
      if (C) {
        (o("WAWebInboundMsgQueueODS").logInboundMsgStoppedRowsDropped(1),
          o("WAWebMessageReceiveFlow").endMessageReceiveWithTakeover([a]));
        return;
      }
      m.push({
        entity: babelHelpers.extends({}, t, {
          queueId: o("WAWebPersistedQueueIds").nextPersistedQueueId(),
        }),
        prepared: n,
        receipt: r,
        signalStateWrite: o(
          "WAWebSignalStateOneQueueFlushable",
        ).getNextSignalStateWrite(),
        stanzaId: a,
      });
    }
    function S() {
      return C || m.length > 0 || p > 0;
    }
    function R() {
      return (
        !C &&
        (m.length > 0 ||
          p > 0 ||
          _.length > 0 ||
          o(
            "WAWebInboundMsgMessageWriter",
          ).inboundMsgMessageWriter.hasPendingWork())
      );
    }
    function L() {
      ((C = !0),
        o("WAWebInboundMsgQueueODS").logInboundMsgQueueStopped(m.length),
        o("WAWebMessageReceiveFlow").endMessageReceiveWithTakeover(
          [].concat(m, _).map(function (e) {
            var t = e.stanzaId;
            return t;
          }),
        ),
        (_ = []),
        (m = []));
    }
    async function E() {
      (await $(), await o("WAWebInboundMsgDrain").waitForInboundMsgDrainIdle());
    }
    async function k() {
      var t = _.filter(function (e) {
        var t = e.signalStateWrite;
        return o("WAWebSignalStateOneQueueFlushable").isSignalStateWriteDurable(
          t,
        );
      });
      _ = _.filter(function (e) {
        var t = e.signalStateWrite;
        return !o(
          "WAWebSignalStateOneQueueFlushable",
        ).isSignalStateWriteDurable(t);
      });
      var n = o(
          "WAWebInboundMsgMessageWriter",
        ).inboundMsgMessageWriter.takeWrittenReceipts(),
        a = n.filter(function (e) {
          var t = e.duplicateMsgReceiptInfo;
          return t == null;
        });
      I(
        n.filter(function (e) {
          var t = e.duplicateMsgReceiptInfo;
          return t != null;
        }),
      );
      var i = [];
      (t.forEach(function (e) {
        var t = e.receipt,
          n = e.stanzaId;
        e: {
          var r = t;
          if (
            ((typeof r == "object" && r !== null) || typeof r == "function") &&
            r.kind === "immediate" &&
            r.onceDrained === !0 &&
            "send" in r
          ) {
            var o = r.send;
            T(o, n);
            break e;
          }
          if (
            ((typeof r == "object" && r !== null) || typeof r == "function") &&
            r.kind === "immediate" &&
            "send" in r
          ) {
            var l = r.send;
            i.push({ receiptCount: 1, sent: l() });
            break e;
          }
          if (
            ((typeof r == "object" && r !== null) || typeof r == "function") &&
            r.kind === "aggregated" &&
            "receiptInfo" in r
          ) {
            var s = r.receiptInfo;
            a.push({ receiptInfo: s });
            break e;
          }
          if (
            ((typeof r == "object" && r !== null) || typeof r == "function") &&
            r.kind === "retry" &&
            "retryReceiptInfo" in r
          ) {
            var u = r.retryReceiptInfo;
            a.push({ retryReceiptInfo: u });
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              r,
          );
        }
      }),
        a.length > 0 && i.push({ receiptCount: a.length, sent: x(a) }));
      var l = await Promise.allSettled(
        i.map(function (e) {
          var t = e.sent;
          return t;
        }),
      );
      l.forEach(function (t, n) {
        t.status === "rejected" &&
          (o("WAWebInboundMsgQueueODS").logInboundMsgReceiptFailed(
            i[n].receiptCount,
          ),
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] receipt failed after commit",
                ])),
            )
            .catching(r("getErrorSafe")(t.reason))
            .tags("messaging"));
      });
    }
    function I(e) {
      if (e.length !== 0) {
        o("WAWebInboundMsgQueueODS").logInboundMsgDuplicatesDeferred(e.length);
        var t = e
          .map(function (e) {
            var t = e.duplicateMsgReceiptInfo;
            return t == null ? void 0 : t.externalId;
          })
          .filter(Boolean);
        D(t)
          .then(function () {
            return x(e);
          })
          .then(function (e) {
            e.length > 0 &&
              o("WAWebInboundMsgQueueODS").logInboundMsgDuplicatesNacked(
                e.length,
              );
          })
          .catch(function (t) {
            (o("WAWebInboundMsgQueueODS").logInboundMsgDuplicateReceiptsFailed(
              e.length,
            ),
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[inbound-msg-queue] duplicate receipts failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .tags("messaging"));
          });
      }
    }
    function T(e, t) {
      D([t])
        .then(e)
        .catch(function (e) {
          (o("WAWebInboundMsgQueueODS").logInboundMsgReceiptFailed(1),
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[inbound-msg-queue] receipt held for the drain failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .tags("messaging"));
        });
    }
    async function D(e) {
      var t = globalThis.performance.now();
      await E();
      var n = globalThis.performance.now() - t;
      e.forEach(function (e) {
        return o("WAWebMessageReceiveFlow").addMessageReceiveInboundDrainWait(
          e,
          n,
        );
      });
    }
    async function x(e) {
      var t = e
          .map(function (e) {
            var t, n, r;
            return (t = (n = e.receiptInfo) == null ? void 0 : n.externalId) !=
              null
              ? t
              : (r = e.duplicateMsgReceiptInfo) == null
                ? void 0
                : r.externalId;
          })
          .filter(Boolean),
        n = e
          .map(function (e) {
            var t, n, r, o, a;
            return (t =
              (n = (r = e.receiptInfo) == null ? void 0 : r.externalId) != null
                ? n
                : (o = e.duplicateMsgReceiptInfo) == null
                  ? void 0
                  : o.externalId) != null
              ? t
              : (a = e.retryReceiptInfo) == null
                ? void 0
                : a.externalId;
          })
          .filter(Boolean),
        r = await o("WAWebSendOfflineDeliveryReceiptJob")
          .sendAggregateOfflineReceipts(e, { waitForDanglingReceiptWrite: !1 })
          .catch(function (e) {
            throw (
              o("WAWebMessageReceiveFlow").failMessageReceiveCheckpoint(n),
              e
            );
          });
      return (
        o("WAWebMessageReceiveFlow").endMessageReceiveWithNack(r),
        o("WAWebMessageReceiveFlow").endMessageReceiveWithAggregatedReceipt(
          t.filter(function (e) {
            return !r.includes(e);
          }),
          { batchSize: e.length },
        ),
        r
      );
    }
    function $() {
      var e = f.then(P);
      return ((f = e.then(r("WAWebNoop"), r("WAWebNoop"))), e);
    }
    async function P() {
      if (C || m.length === 0 || M()) return !1;
      var e = m;
      m = [];
      var t = o("WAWebCommsConnection").getCommsConnection(),
        n = o("QPLFlow").startQPLFlow(
          o("WAWebPersistedQueueQpl").PERSISTED_QUEUE_EVENT,
          {
            annotations: {
              bool: { isPQ: !0 },
              string: { operationType: "inbound_commit" },
            },
            timeoutInMs: o("WAWebPersistedQueueQpl").PERSISTED_QUEUE_TIMEOUT_MS,
          },
        ),
        r = e.map(function (e) {
          var t = e.stanzaId;
          return t;
        });
      (o("WAWebMessageReceiveFlow").markMessageReceiveCheckpoint(
        r,
        "inbound_commit_start",
      ),
        p++);
      try {
        await o("QPLFlow").endWith(n, function () {
          return (
            o("WAWebInboundMsgQueuePref").markInboundMsgQueueMayHaveRows(),
            o("WAWebInboundMsgQueueStore").putNewInboundMsgs(
              n,
              e.map(function (e) {
                var t = e.entity;
                return t;
              }),
            )
          );
        });
      } catch (n) {
        return C
          ? (o("WAWebInboundMsgQueueODS").logInboundMsgStoppedRowsDropped(
              e.length,
            ),
            o("WAWebMessageReceiveFlow").endMessageReceiveWithTakeover(r),
            !1)
          : (N(e, n, t), !1);
      } finally {
        (p--,
          o("WAWebMessageReceiveFlow").markMessageReceiveCheckpoint(
            r,
            "inbound_commit_end",
          ));
      }
      if (
        ((g = 0),
        (h = 0),
        (y = null),
        o("WAWebInboundMsgQueueODS").logInboundMsgsCommitted(e.length),
        C)
      )
        o("WAWebMessageReceiveFlow").endMessageReceiveWithTakeover(r);
      else {
        var a;
        (o("WAWebMessageReceiveFlow").handOffMessageReceiveWrites(r),
          (a = _).push.apply(
            a,
            e.map(function (e) {
              var t = e.receipt,
                n = e.signalStateWrite,
                r = e.stanzaId;
              return { receipt: t, signalStateWrite: n, stanzaId: r };
            }),
          ));
      }
      return (
        o("WAWebInboundMsgDrain").onInboundMsgCommitted(
          e.map(function (e) {
            var t = e.entity;
            return t;
          }),
          new Map(
            e.flatMap(function (e) {
              var t = e.entity,
                n = e.prepared;
              return n != null ? [[t.queueId, n]] : [];
            }),
          ),
        ),
        !0
      );
    }
    function N(e, t, n) {
      (o("WAWebInboundMsgQueueODS").logInboundMsgCommitFailed(),
        (m = [].concat(e, m)),
        g === 0 &&
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] commit failed, keeping ",
                  " rows",
                ])),
              e.length,
            )
            .catching(r("getErrorSafe")(t))
            .tags("messaging")
            .sendLogs("inbound-msg-commit-failed"),
        ++g === d &&
          o("WAWebInboundMsgQueueODS").logInboundMsgCommitsKeepFailing(),
        (h = o("WAWebStorageErrorHandlingUtils").isQuotaExceededError(
          r("getErrorSafe")(t),
        )
          ? h + 1
          : 0),
        h >= d && (y = n));
    }
    function M() {
      return o("WAWebCommsConnection").isSameCommsConnection(
        y,
        o("WAWebCommsConnection").getCommsConnection(),
      );
    }
    ((l.inboundMsgPersistedQueueFlushable = b),
      (l.queueInboundMsgRow = v),
      (l.hasUnwrittenInboundMsgs = S),
      (l.hasUnflushedInboundMsgs = R),
      (l.stopInboundMsgCommits = L),
      (l.waitForEarlierInboundMsgs = E),
      (l.sendCommittedInboundMsgReceipts = k));
  },
  98,
);
