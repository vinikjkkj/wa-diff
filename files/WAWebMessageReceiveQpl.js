__d(
  "WAWebMessageReceiveQpl",
  ["QPLFlow", "WAWebLongTaskAccumulator", "WAWebMessageReceiveFlow", "qpl"],
  function (t, n, r, o, a, i, l) {
    var e = r("qpl")._(891430343, "3728"),
      s = 300 * 1e3,
      u = 1e3,
      c = [].concat(o("WAWebMessageReceiveFlow").OFFLINE_RESUME_TOTAL_KEYS, [
        "rx_stanza_count",
        "rx_checkpoint_count",
        "rx_storage_commit_ms",
        "rx_checkpoint_signal_write_ms",
        "rx_evicted_flow_count",
      ]),
      d = {
        storage_commit_end: "rx_storage_commit_ms",
        checkpoint_signal_write_end: "rx_checkpoint_signal_write_ms",
      },
      m = new Map(),
      p = new Map(
        c.map(function (e) {
          return [e, 0];
        }),
      ),
      _ = new WeakMap(),
      f = new Map(),
      g = null,
      h = null,
      y = null,
      C = {
        start: b,
        addPoint: L,
        annotate: E,
        addCheckpointPoint: k,
        addInboundDrainWait: T,
        handOffMessageWrite: D,
        isMessageWriteHandedOff: x,
        settleQueue: $,
        cancelBeforeEnqueue: P,
        endWithReceipt: N,
        endWithFailure: M,
        addToOfflineResumeTotals: w,
        recordOfflineAck: A,
        resetOfflineResumeTotals: F,
        takeOfflineResumeTotals: O,
      };
    function b(t) {
      var n = t.chatType,
        r = t.isOffline,
        a = t.persistedQueue,
        i = t.queueDepth,
        l = t.queueImpl,
        u = t.stanzaId,
        c = t.stanzaType;
      (U(u, "superseded"), V(), r && (W("rx_stanza_count", 1), B(l)));
      var d = o("QPLFlow").startQPLFlow(e, {
        annotations: {
          bool: {
            is_hidden_at_start: R(),
            is_offline: r,
            persisted_queue: a === !0,
          },
          int: { queue_depth_offline: i.offline, queue_depth_online: i.online },
          string: { chat_type: n, message_queue_impl: l, stanza_type: c },
        },
        timeoutInMs: s,
      });
      (d.addPoint("queue_wait_start"), v(d, u));
      var p = {};
      return (
        m.set(u, {
          flow: d,
          handlerEnded: !1,
          inboundDrainWaitMs: 0,
          longTasksAtStart: o("WAWebLongTaskAccumulator").getLongTaskTotals(),
          messageWriteHandedOff: !1,
          storageCommitted: !1,
          token: p,
        }),
        p
      );
    }
    function v(e, t) {
      var n = f.get(t);
      n != null &&
        (f.delete(t),
        e.addAnnotations({
          bool: { redelivered_after_drop: !0 },
          int: {
            drop_to_redelivery_ms: Math.round(self.performance.now() - n),
          },
        }));
    }
    function S(e) {
      if ((f.delete(e), f.set(e, self.performance.now()), f.size > u)) {
        var t = f.keys().next().value;
        t != null && f.delete(t);
      }
    }
    function R() {
      return globalThis.document != null ? globalThis.document.hidden : null;
    }
    function L(e, t) {
      var n = m.get(e);
      n != null &&
        (n.flow.addPoint(t), t === "handler_end" && (n.handlerEnded = !0));
    }
    function E(e, t) {
      var n;
      (n = m.get(e)) == null || n.flow.addAnnotations(t);
    }
    function k(e, t) {
      (I(e, t),
        e.forEach(function (e) {
          var n = m.get(e);
          n != null &&
            (n.flow.addPoint(t),
            t === "storage_commit_end" && (n.storageCommitted = !0));
        }));
    }
    function I(e, t) {
      var n = self.performance.now();
      t === "storage_commit_start" && W("rx_checkpoint_count", 1);
      var r = d[t];
      if (r == null) {
        _.set(e, n);
        return;
      }
      var o = _.get(e);
      o != null && W(r, n - o);
    }
    function T(e, t) {
      var n = m.get(e);
      n != null &&
        ((n.inboundDrainWaitMs += t),
        n.flow.addAnnotations({
          int: { inbound_drain_wait_ms: Math.round(n.inboundDrainWaitMs) },
        }));
    }
    function D(e) {
      e.forEach(function (e) {
        var t = m.get(e);
        t != null && (t.messageWriteHandedOff = !0);
      });
    }
    function x(e) {
      var t;
      return ((t = m.get(e)) == null ? void 0 : t.messageWriteHandedOff) === !0;
    }
    function $(e, t) {
      var n = m.get(e);
      n != null &&
        (n.flow.addPoint("queue_settled"),
        n.handlerEnded ||
          n.flow.addAnnotations({ bool: { queue_timed_out: !0 } }),
        t && M(e, "nack"));
    }
    function P(e, t, n) {
      if (t) {
        var r,
          o = (r = p.get("rx_stanza_count")) != null ? r : 0;
        o > 0 && p.set("rx_stanza_count", o - 1);
      }
      var a = m.get(e);
      (a != null && n !== void 0 && a.token !== n) ||
        (S(e), U(e, "admission_dropped"));
    }
    function N(e, t) {
      var n = H(e);
      n != null &&
        (n.flow.addPoint("receipt_sent"),
        n.flow.addAnnotations({
          bool: { storage_committed_before_receipt: n.storageCommitted },
        }),
        q(n),
        n.flow.endSuccess(t));
    }
    function M(e, t) {
      var n = H(e);
      n != null && (q(n), n.flow.endFail(t));
    }
    function w(e) {
      o("WAWebMessageReceiveFlow").OFFLINE_RESUME_TOTAL_KEYS.forEach(
        function (t) {
          var n = e[t];
          n != null && W(t, n);
        },
      );
    }
    function A() {
      var e = self.performance.now();
      (g != null || (g = e), (h = e));
    }
    function F() {
      (c.forEach(function (e) {
        return p.set(e, 0);
      }),
        (g = null),
        (h = null),
        (y = null));
    }
    function O(e) {
      var t = {};
      p.forEach(function (e, n) {
        t[n] = Math.round(e);
      });
      var n = g,
        r = h;
      n != null &&
        r != null &&
        ((t.rx_first_ack_offset_ms = Math.round(n - e)),
        (t.rx_last_ack_offset_ms = Math.round(r - e)));
      var o = y;
      return (
        F(),
        o == null
          ? { int: t }
          : { int: t, string: { rx_message_queue_impl: o } }
      );
    }
    function B(e) {
      y = y == null || y === e ? e : "mixed";
    }
    function W(e, t) {
      var n;
      p.set(e, ((n = p.get(e)) != null ? n : 0) + t);
    }
    function q(e) {
      var t = o("WAWebLongTaskAccumulator").getLongTaskAnnotationsSince(
        e.longTasksAtStart,
      );
      t != null && e.flow.addAnnotations(t);
    }
    function U(e, t) {
      var n;
      (n = H(e)) == null ||
        n.flow.endCancel(4, { string: { cancel_reason: t } });
    }
    function V() {
      if (!(m.size < u)) {
        var e = m.keys().next().value;
        e != null && (U(e, "evicted"), W("rx_evicted_flow_count", 1));
      }
    }
    function H(e) {
      var t = m.get(e);
      return (m.delete(e), t);
    }
    ((l.MAX_OPEN_MESSAGE_RECEIVE_FLOWS = u), (l.messageReceiveQplTracker = C));
  },
  98,
);
