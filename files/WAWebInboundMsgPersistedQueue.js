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
      d,
      m = 3,
      p = 3,
      _ = 1e3,
      f = [],
      g = 0,
      h = [],
      y = Promise.resolve(),
      C = 0,
      b = 0,
      v = 0,
      S = null,
      R = null,
      L = null,
      E = function () {
        return U().then(r("WAWebNoop"));
      },
      k = !1;
    function I(e) {
      E = e;
    }
    var T = {
      flush: async function () {
        (o(
          "WAWebInboundMsgMessageWriter",
        ).inboundMsgMessageWriter.createSnapshot(),
          !k &&
            (await U(),
            !k &&
              (x()
                ? ((L = o(
                    "WAWebSignalStateOneQueueFlushable",
                  ).getNextSignalStateWrite()),
                  o("WAWebInboundMsgQueuePref").markInboundMsgSignalStateHeld(),
                  o("WAWebInboundMsgQueueODS").logInboundMsgSignalStateHeld())
                : G())));
      },
    };
    function D(e) {
      var t = e.entity,
        n = e.prepared,
        r = e.receipt,
        a = e.stanzaId;
      if (k) {
        (o("WAWebInboundMsgQueueODS").logInboundMsgStoppedRowsDropped(1),
          o("WAWebMessageReceiveFlow").endMessageReceiveWithTakeover([a]));
        return;
      }
      f.push({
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
    function x() {
      return k || f.length > 0 || g > 0;
    }
    function $() {
      return (
        !k &&
        (f.length > 0 ||
          g > 0 ||
          h.length > 0 ||
          o(
            "WAWebInboundMsgMessageWriter",
          ).inboundMsgMessageWriter.hasPendingWork())
      );
    }
    function P() {
      ((k = !0),
        G(),
        o("WAWebInboundMsgQueueODS").logInboundMsgQueueStopped(f.length),
        o("WAWebMessageReceiveFlow").endMessageReceiveWithTakeover(
          [].concat(f, h).map(function (e) {
            var t = e.stanzaId;
            return t;
          }),
        ),
        (h = []),
        (f = []));
    }
    async function N() {
      (await U(), await o("WAWebInboundMsgDrain").waitForInboundMsgDrainIdle());
    }
    function M(e) {
      return (
        e.length === 0 ||
        A(e) ||
        o("WAWebInboundMsgDrain").hasUndrainedInboundMsgsForChats(e)
      );
    }
    async function w(e) {
      if (e.length === 0) return N();
      (A(e) && (await U()),
        await o("WAWebInboundMsgDrain").waitForInboundMsgChatDrained(e));
    }
    function A(e) {
      return g > 0
        ? !0
        : f.some(function (t) {
            var n = t.entity.chatKey;
            return n == null || e.includes(n);
          });
    }
    async function F() {
      var t = L;
      t != null &&
        !x() &&
        o("WAWebSignalStateOneQueueFlushable").isSignalStateWriteDurable(t) &&
        o("WAWebInboundMsgQueuePref").clearInboundMsgSignalStateHeld() &&
        (L = null);
      var n = h.filter(function (e) {
        var t = e.signalStateWrite;
        return o("WAWebSignalStateOneQueueFlushable").isSignalStateWriteDurable(
          t,
        );
      });
      h = h.filter(function (e) {
        var t = e.signalStateWrite;
        return !o(
          "WAWebSignalStateOneQueueFlushable",
        ).isSignalStateWriteDurable(t);
      });
      var a = o(
          "WAWebInboundMsgMessageWriter",
        ).inboundMsgMessageWriter.takeWrittenReceipts(),
        i = a.filter(function (e) {
          var t = e.duplicateMsgReceiptInfo;
          return t == null;
        });
      O(
        a.filter(function (e) {
          var t = e.duplicateMsgReceiptInfo;
          return t != null;
        }),
      );
      var l = [],
        s = 0;
      (n.forEach(function (e) {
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
            B(o, n);
            break e;
          }
          if (
            ((typeof r == "object" && r !== null) || typeof r == "function") &&
            r.kind === "immediate" &&
            r.isRetry === !0 &&
            "send" in r
          ) {
            var a = r.send;
            (s++, l.push({ receiptCount: 1, sent: a() }));
            break e;
          }
          if (
            ((typeof r == "object" && r !== null) || typeof r == "function") &&
            r.kind === "immediate" &&
            "send" in r
          ) {
            var u = r.send;
            l.push({ receiptCount: 1, sent: u() });
            break e;
          }
          if (
            ((typeof r == "object" && r !== null) || typeof r == "function") &&
            r.kind === "aggregated" &&
            "receiptInfo" in r
          ) {
            var c = r.receiptInfo;
            i.push({ receiptInfo: c });
            break e;
          }
          if (
            ((typeof r == "object" && r !== null) || typeof r == "function") &&
            r.kind === "retry" &&
            "retryReceiptInfo" in r
          ) {
            var d = r.retryReceiptInfo;
            (s++, i.push({ retryReceiptInfo: d }));
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              r,
          );
        }
      }),
        s > 0 &&
          (o("WAWebInboundMsgQueueODS").logInboundMsgRetryReceiptSent(s),
          o("WAWebInboundMsgDrain").hasUndrainedInboundMsgs() &&
            o("WAWebInboundMsgQueueODS").logInboundMsgRetryReceiptBeforeDrain(
              s,
            )),
        i.length > 0 && l.push({ receiptCount: i.length, sent: q(i) }));
      var u = await Promise.allSettled(
        l.map(function (e) {
          var t = e.sent;
          return t;
        }),
      );
      u.forEach(function (t, n) {
        t.status === "rejected" &&
          (o("WAWebInboundMsgQueueODS").logInboundMsgReceiptFailed(
            l[n].receiptCount,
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
    function O(e) {
      if (e.length !== 0) {
        o("WAWebInboundMsgQueueODS").logInboundMsgDuplicatesDeferred(e.length);
        var t = e
          .map(function (e) {
            var t = e.duplicateMsgReceiptInfo;
            return t == null ? void 0 : t.externalId;
          })
          .filter(Boolean);
        W(t)
          .then(function () {
            return q(e);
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
    function B(e, t) {
      W([t])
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
    async function W(e) {
      var t = globalThis.performance.now();
      await N();
      var n = globalThis.performance.now() - t;
      e.forEach(function (e) {
        return o("WAWebMessageReceiveFlow").addMessageReceiveInboundDrainWait(
          e,
          n,
        );
      });
    }
    async function q(e) {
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
    function U() {
      var e = y.then(V);
      return ((y = e.then(r("WAWebNoop"), r("WAWebNoop"))), e);
    }
    async function V() {
      if (k || f.length === 0 || j()) return !1;
      var e = f;
      f = [];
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
        g++);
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
        return k
          ? (o("WAWebInboundMsgQueueODS").logInboundMsgStoppedRowsDropped(
              e.length,
            ),
            o("WAWebMessageReceiveFlow").endMessageReceiveWithTakeover(r),
            !1)
          : (H(e, n, t), !1);
      } finally {
        (g--,
          o("WAWebMessageReceiveFlow").markMessageReceiveCheckpoint(
            r,
            "inbound_commit_end",
          ));
      }
      if (
        ((C = 0),
        (b = 0),
        (v = 0),
        (S = null),
        o("WAWebInboundMsgQueueODS").logInboundMsgsCommitted(e.length),
        k)
      )
        o("WAWebMessageReceiveFlow").endMessageReceiveWithTakeover(r);
      else {
        var a;
        (o("WAWebMessageReceiveFlow").handOffMessageReceiveWrites(r),
          (a = h).push.apply(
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
    function H(e, t, n) {
      (o("WAWebInboundMsgQueueODS").logInboundMsgCommitFailed(),
        (f = [].concat(e, f)),
        C === 0 &&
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
        ++C === m &&
          o("WAWebInboundMsgQueueODS").logInboundMsgCommitsKeepFailing());
      var a = o("WAWebStorageErrorHandlingUtils").isQuotaExceededError(
        r("getErrorSafe")(t),
      );
      ((v = a ? v + 1 : 0),
        a && (G(), (b = 0)),
        v >= m && (S = n),
        !a && !j() && R == null && b < p && z(_ * Math.pow(2, b)));
    }
    function G() {
      R != null && (globalThis.clearTimeout(R), (R = null));
    }
    function z(e) {
      (G(),
        (R = globalThis.setTimeout(function () {
          ((R = null),
            !(k || (!x() && h.length === 0) || j()) &&
              (b++,
              E().catch(function (e) {
                o("WALogger")
                  .WARN(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "[inbound-msg-queue] scheduled commit retry failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .tags("messaging");
              })));
        }, e)));
    }
    function j() {
      return o("WAWebCommsConnection").isSameCommsConnection(
        S,
        o("WAWebCommsConnection").getCommsConnection(),
      );
    }
    ((l.setInboundMsgCommitRetryTrigger = I),
      (l.inboundMsgPersistedQueueFlushable = T),
      (l.queueInboundMsgRow = D),
      (l.hasUnwrittenInboundMsgs = x),
      (l.hasUnflushedInboundMsgs = $),
      (l.stopInboundMsgCommits = P),
      (l.waitForEarlierInboundMsgs = N),
      (l.hasEarlierInboundMsgsForChats = M),
      (l.waitForEarlierInboundMsgsForChats = w),
      (l.sendCommittedInboundMsgReceipts = F));
  },
  98,
);
