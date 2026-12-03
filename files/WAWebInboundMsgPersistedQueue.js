__d(
  "WAWebInboundMsgPersistedQueue",
  [
    "QPLFlow",
    "WALogger",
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
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 3,
      p = [],
      _ = 0,
      f = [],
      g = Promise.resolve(),
      h = 0,
      y = !1,
      C = {
        flush: async function () {
          (o(
            "WAWebInboundMsgMessageWriter",
          ).inboundMsgMessageWriter.createSnapshot(),
            !y &&
              (await D(),
              v() &&
                o("WAWebInboundMsgQueueODS").logInboundMsgSignalStateHeld()));
        },
      };
    function b(e) {
      var t = e.entity,
        n = e.prepared,
        r = e.receipt,
        a = e.stanzaId;
      if (y) {
        (o("WAWebInboundMsgQueueODS").logInboundMsgStoppedRowsDropped(1),
          o("WAWebMessageReceiveFlow").endMessageReceiveWithTakeover([a]));
        return;
      }
      p.push({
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
    function v() {
      return y || p.length > 0 || _ > 0;
    }
    function S() {
      ((y = !0),
        o("WAWebInboundMsgQueueODS").logInboundMsgQueueStopped(p.length),
        o("WAWebMessageReceiveFlow").endMessageReceiveWithTakeover(
          [].concat(p, f).map(function (e) {
            var t = e.stanzaId;
            return t;
          }),
        ),
        (f = []),
        (p = []));
    }
    async function R() {
      (await D(), await o("WAWebInboundMsgDrain").waitForInboundMsgDrainIdle());
    }
    async function L() {
      var t = f.filter(function (e) {
        var t = e.signalStateWrite;
        return o("WAWebSignalStateOneQueueFlushable").isSignalStateWriteDurable(
          t,
        );
      });
      f = f.filter(function (e) {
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
      E(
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
            k(o, n);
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
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              r,
          );
        }
      }),
        a.length > 0 && i.push({ receiptCount: a.length, sent: T(a) }));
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
    function E(e) {
      if (e.length !== 0) {
        o("WAWebInboundMsgQueueODS").logInboundMsgDuplicatesDeferred(e.length);
        var t = e
          .map(function (e) {
            var t = e.duplicateMsgReceiptInfo;
            return t == null ? void 0 : t.externalId;
          })
          .filter(Boolean);
        I(t)
          .then(function () {
            return T(e);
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
    function k(e, t) {
      I([t])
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
    async function I(e) {
      var t = globalThis.performance.now();
      await R();
      var n = globalThis.performance.now() - t;
      e.forEach(function (e) {
        return o("WAWebMessageReceiveFlow").addMessageReceiveInboundDrainWait(
          e,
          n,
        );
      });
    }
    async function T(e) {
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
        n = await o("WAWebSendOfflineDeliveryReceiptJob")
          .sendAggregateOfflineReceipts(e, { waitForDanglingReceiptWrite: !1 })
          .catch(function (e) {
            throw (
              o("WAWebMessageReceiveFlow").failMessageReceiveCheckpoint(t),
              e
            );
          });
      return (
        o("WAWebMessageReceiveFlow").endMessageReceiveWithNack(n),
        o("WAWebMessageReceiveFlow").endMessageReceiveWithAggregatedReceipt(
          t.filter(function (e) {
            return !n.includes(e);
          }),
          { batchSize: e.length },
        ),
        n
      );
    }
    function D() {
      var e = g.then(x);
      return ((g = e.then(r("WAWebNoop"), r("WAWebNoop"))), e);
    }
    async function x() {
      if (y || p.length === 0) return !1;
      var e = p;
      p = [];
      var t = o("QPLFlow").startQPLFlow(
          o("WAWebPersistedQueueQpl").PERSISTED_QUEUE_EVENT,
          {
            annotations: {
              bool: { isPQ: !0 },
              string: { operationType: "inbound_commit" },
            },
            timeoutInMs: o("WAWebPersistedQueueQpl").PERSISTED_QUEUE_TIMEOUT_MS,
          },
        ),
        n = e.map(function (e) {
          var t = e.stanzaId;
          return t;
        });
      (o("WAWebMessageReceiveFlow").markMessageReceiveCheckpoint(
        n,
        "inbound_commit_start",
      ),
        _++);
      try {
        await o("QPLFlow").endWith(t, function () {
          return (
            o("WAWebInboundMsgQueuePref").markInboundMsgQueueMayHaveRows(),
            o("WAWebInboundMsgQueueStore").putNewInboundMsgs(
              t,
              e.map(function (e) {
                var t = e.entity;
                return t;
              }),
            )
          );
        });
      } catch (t) {
        return y
          ? (o("WAWebInboundMsgQueueODS").logInboundMsgStoppedRowsDropped(
              e.length,
            ),
            o("WAWebMessageReceiveFlow").endMessageReceiveWithTakeover(n),
            !1)
          : (o("WAWebInboundMsgQueueODS").logInboundMsgCommitFailed(),
            (p = [].concat(e, p)),
            o("WALogger")
              .ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[inbound-msg-queue] commit failed, keeping ",
                    " rows for the next flush",
                  ])),
                e.length,
              )
              .catching(r("getErrorSafe")(t))
              .tags("messaging")
              .sendLogs("inbound-msg-commit-failed", { sampling: 0.01 }),
            ++h === m &&
              (o("WAWebInboundMsgQueueODS").logInboundMsgCommitsKeepFailing(),
              o("WALogger")
                .ERROR(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[inbound-msg-queue] commits keep failing, holding the rows and the signal state",
                    ])),
                )
                .tags("messaging")
                .sendLogs("inbound-msg-commits-keep-failing")),
            !1);
      } finally {
        (_--,
          o("WAWebMessageReceiveFlow").markMessageReceiveCheckpoint(
            n,
            "inbound_commit_end",
          ));
      }
      if (
        ((h = 0),
        o("WAWebInboundMsgQueueODS").logInboundMsgsCommitted(e.length),
        y)
      )
        o("WAWebMessageReceiveFlow").endMessageReceiveWithTakeover(n);
      else {
        var a;
        (o("WAWebMessageReceiveFlow").handOffMessageReceiveWrites(n),
          (a = f).push.apply(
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
    ((l.inboundMsgPersistedQueueFlushable = C),
      (l.queueInboundMsgRow = b),
      (l.hasUnwrittenInboundMsgs = v),
      (l.stopInboundMsgCommits = S),
      (l.waitForEarlierInboundMsgs = R),
      (l.sendCommittedInboundMsgReceipts = L));
  },
  98,
);
