__d(
  "WAWebMessageReceiveFlow",
  ["WAComms", "WAWebBoolFunc", "WAWebNullFunc"],
  function (t, n, r, o, a, i, l) {
    var e = [
        "rx_queue_wait_ms",
        "rx_gate_wait_ms",
        "rx_tick_wait_ms",
        "rx_decrypt_ms",
        "rx_process_ms",
        "rx_decrypted_enc_count",
        "rx_signal_flush_ms",
        "rx_storage_txn_count",
      ],
      s = {
        start: function () {},
        addPoint: function () {},
        annotate: function () {},
        addCheckpointPoint: function () {},
        addInboundDrainWait: function () {},
        handOffMessageWrite: function () {},
        isMessageWriteHandedOff: o("WAWebBoolFunc").returnFalse,
        settleQueue: function () {},
        cancelBeforeEnqueue: function () {},
        endWithReceipt: function () {},
        endWithFailure: function () {},
        addToOfflineResumeTotals: function () {},
        recordOfflineAck: function () {},
        resetOfflineResumeTotals: function () {},
        takeOfflineResumeTotals: o("WAWebNullFunc").returnNull,
      },
      u;
    function c(e) {
      u = e;
    }
    function d(e, t, n) {
      if (!e && u != null)
        try {
          u(t, n);
        } catch (e) {}
    }
    var m = s;
    function p(e) {
      m = e;
    }
    function _(e, t, n) {
      var r = e.isOffline,
        o = e.queueImpl,
        a = e.stanzaId,
        i = m.start(e),
        l = !1;
      return x(
        a,
        r,
        i,
        t(
          I(a, r, function () {
            return ((l = !0), n());
          }),
          {
            onInboundDrainWaited: function (t) {
              return f(a, t);
            },
          },
        ),
        function () {
          return o === "one_queue" && !l;
        },
      );
    }
    function f(e, t) {
      m.addInboundDrainWait(e, t);
    }
    function g(e) {
      m.handOffMessageWrite(e);
    }
    function h(e) {
      return e.filter(function (e) {
        return !m.isMessageWriteHandedOff(e);
      });
    }
    function y() {
      m.resetOfflineResumeTotals();
    }
    function C(e) {
      return m.takeOfflineResumeTotals(e);
    }
    function b(e, t) {
      m.addCheckpointPoint(e, t);
    }
    function v(e, t) {
      var n = {
        int: {
          storage_batch_size: t.batchSize,
          storage_txn_count: t.transactionCount,
        },
      };
      (e.forEach(function (e) {
        return m.annotate(e, n);
      }),
        m.addToOfflineResumeTotals({
          rx_storage_txn_count: t.transactionCount,
        }));
    }
    function S(e, t) {
      e.length > 0 && m.recordOfflineAck();
      var n = t.batchSize,
        r = t.signalDirtyCount;
      e.forEach(function (e) {
        return m.endWithReceipt(e, {
          int:
            r == null
              ? { checkpoint_batch_size: n }
              : { checkpoint_batch_size: n, checkpoint_signal_dirty_count: r },
          string: { receipt_path: "aggregated" },
        });
      });
    }
    function R(e) {
      e.forEach(function (e) {
        return m.endWithFailure(e, "nack");
      });
    }
    function L(e) {
      e.forEach(function (e) {
        return m.endWithFailure(e, "takeover");
      });
    }
    function E(e) {
      e.forEach(function (e) {
        return m.endWithFailure(e, "checkpoint_failed");
      });
    }
    function k(e, t) {
      var n = 0,
        r = 0,
        o = 0,
        a = 0;
      async function i(e) {
        var t = self.performance.now(),
          n = await e();
        return [n, self.performance.now() - t];
      }
      return {
        timeDecrypt: async function (t) {
          var e = await i(t),
            r = e[0],
            o = e[1];
          return ((n += o), a++, r);
        },
        timeProcess: async function (t) {
          var e = await i(t),
            n = e[0],
            o = e[1];
          return ((r += o), n);
        },
        timeSignalFlush: async function (n) {
          m.addPoint(e, "signal_flush_start");
          var t = await i(n),
            r = t[1];
          ((o += r), m.addPoint(e, "signal_flush_end"));
        },
        finish: function () {
          (m.annotate(e, {
            int: {
              decrypt_ms: Math.round(n),
              decrypted_enc_count: a,
              process_ms: Math.round(r),
            },
          }),
            t &&
              m.addToOfflineResumeTotals({
                rx_decrypt_ms: n,
                rx_decrypted_enc_count: a,
                rx_process_ms: r,
                rx_signal_flush_ms: o,
              }));
        },
      };
    }
    function I(e, t, n) {
      var r,
        a = self.performance.now(),
        i = (r = o("WAComms").getComms()) == null ? void 0 : r.socketId;
      return async function (r) {
        var l;
        (m.addPoint(e, "queue_wait_end"),
          m.annotate(
            e,
            T(
              ((l = o("WAComms").getComms()) == null ? void 0 : l.socketId) !==
                i,
              r,
            ),
          ),
          t && m.addToOfflineResumeTotals(D(self.performance.now() - a, r)));
        try {
          var s = await n();
          return (m.addPoint(e, "handler_end"), s);
        } catch (t) {
          throw (
            m.addPoint(e, "handler_end"),
            m.endWithFailure(e, "handler_error"),
            t
          );
        }
      };
    }
    function T(e, t) {
      return t == null
        ? { bool: { socket_changed_while_queued: e } }
        : {
            bool: { socket_changed_while_queued: e },
            int: {
              gate_wait_ms: Math.round(t.gateWaitMs),
              tick_wait_ms: Math.round(t.tickWaitMs),
            },
          };
    }
    function D(e, t) {
      return t == null
        ? { rx_queue_wait_ms: e }
        : {
            rx_gate_wait_ms: t.gateWaitMs,
            rx_queue_wait_ms: e,
            rx_tick_wait_ms: t.tickWaitMs,
          };
    }
    async function x(e, t, n, r, o) {
      var a = await r;
      return o()
        ? (m.cancelBeforeEnqueue == null || m.cancelBeforeEnqueue(e, t, n), a)
        : (m.settleQueue(e, a != null), a);
    }
    async function $(e, t, n, r) {
      r === void 0 && (r = "immediate");
      try {
        await t;
      } catch (t) {
        throw (m.endWithFailure(e, "receipt_failed"), t);
      }
      m.endWithReceipt(e, { string: { decrypt_result: n, receipt_path: r } });
    }
    ((l.OFFLINE_RESUME_TOTAL_KEYS = e),
      (l.setOnlineMessageQueueObserver = c),
      (l.observeMessageQueueWait = d),
      (l.setMessageReceiveFlowTracker = p),
      (l.trackMessageReceive = _),
      (l.addMessageReceiveInboundDrainWait = f),
      (l.handOffMessageReceiveWrites = g),
      (l.withoutHandedOffMessageReceiveWrites = h),
      (l.resetOfflineResumeReceiveTotals = y),
      (l.takeOfflineResumeReceiveTotals = C),
      (l.markMessageReceiveCheckpoint = b),
      (l.annotateMessageReceiveStorageCommit = v),
      (l.endMessageReceiveWithAggregatedReceipt = S),
      (l.endMessageReceiveWithNack = R),
      (l.endMessageReceiveWithTakeover = L),
      (l.failMessageReceiveCheckpoint = E),
      (l.startMessageReceiveDecryptTimer = k),
      (l.trackMessageReceiveReceipt = $));
  },
  98,
);
