__d(
  "WAWebInboundMsgQueueODS",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      r("WAWebODS").incr("web.inbound_msg_queue.rows_committed", e);
    }
    function s() {
      r("WAWebODS").incr("web.inbound_msg_queue.commit_failed");
    }
    function u(e) {
      r("WAWebODS").incr("web.inbound_msg_queue.receipt_failed", e);
    }
    function c(e) {
      r("WAWebODS").incr("web.inbound_msg_queue.rows_drained", e);
    }
    function d(e) {
      e: {
        if (e === "prepared") {
          r("WAWebODS").incr("web.inbound_msg_queue.rows_applied.prepared");
          break e;
        }
        if (e === "replayed") {
          r("WAWebODS").incr("web.inbound_msg_queue.rows_applied.replayed");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function m(e, t) {
      e: {
        if (e === "active_chat") {
          r("WAWebODS").incr(
            "web.inbound_msg_queue.cop.rows_drained.active_chat",
            t,
          );
          break e;
        }
        if (e === "waiting_chat") {
          r("WAWebODS").incr(
            "web.inbound_msg_queue.cop.rows_drained.waiting_chat",
            t,
          );
          break e;
        }
        if (e === "live_chat") {
          r("WAWebODS").incr(
            "web.inbound_msg_queue.cop.rows_drained.live_chat",
            t,
          );
          break e;
        }
        if (e === "startup_chat") {
          r("WAWebODS").incr(
            "web.inbound_msg_queue.cop.rows_drained.startup_chat",
            t,
          );
          break e;
        }
        if (e === "recent_chat") {
          r("WAWebODS").incr(
            "web.inbound_msg_queue.cop.rows_drained.recent_chat",
            t,
          );
          break e;
        }
        if (e === "fifo") {
          r("WAWebODS").incr("web.inbound_msg_queue.cop.rows_drained.fifo", t);
          break e;
        }
        if (e === "retry") {
          r("WAWebODS").incr("web.inbound_msg_queue.cop.rows_drained.retry", t);
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function p() {
      r("WAWebODS").incr("web.inbound_msg_queue.write_failed");
    }
    function _() {
      r("WAWebODS").incr("web.inbound_msg_queue.rows_retried");
    }
    function f() {
      r("WAWebODS").incr("web.inbound_msg_queue.row_set_aside");
    }
    function g() {
      r("WAWebODS").incr("web.inbound_msg_queue.dead_letter");
    }
    function h(e) {
      e: {
        if (e === "individual") {
          r("WAWebODS").incr(
            "web.inbound_msg_queue.dead_letter.chat_type.individual",
          );
          break e;
        }
        if (e === "group") {
          r("WAWebODS").incr(
            "web.inbound_msg_queue.dead_letter.chat_type.group",
          );
          break e;
        }
        if (e === "status") {
          r("WAWebODS").incr(
            "web.inbound_msg_queue.dead_letter.chat_type.status",
          );
          break e;
        }
        if (e === "other") {
          r("WAWebODS").incr(
            "web.inbound_msg_queue.dead_letter.chat_type.other",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function y() {
      r("WAWebODS").incr("web.inbound_msg_queue.dead_letter_undecodable");
    }
    function C() {
      r("WAWebODS").incr("web.inbound_msg_queue.drain_stalled");
    }
    function b() {
      r("WAWebODS").incr("web.inbound_msg_queue.drain_pause_timed_out");
    }
    var v = {
      ack_rows: function () {
        return r("WAWebODS").incr(
          "web.inbound_msg_queue.drain_step_timed_out.ack_rows",
        );
      },
      apply_row: function () {
        return r("WAWebODS").incr(
          "web.inbound_msg_queue.drain_step_timed_out.apply_row",
        );
      },
      dead_letter: function () {
        return r("WAWebODS").incr(
          "web.inbound_msg_queue.drain_step_timed_out.dead_letter",
        );
      },
      flush_applied_rows: function () {
        return r("WAWebODS").incr(
          "web.inbound_msg_queue.drain_step_timed_out.flush_applied_rows",
        );
      },
      flush_lid_pn: function () {
        return r("WAWebODS").incr(
          "web.inbound_msg_queue.drain_step_timed_out.flush_lid_pn",
        );
      },
      put_retry: function () {
        return r("WAWebODS").incr(
          "web.inbound_msg_queue.drain_step_timed_out.put_retry",
        );
      },
      read_after_delivery: function () {
        return r("WAWebODS").incr(
          "web.inbound_msg_queue.drain_step_timed_out.read_after_delivery",
        );
      },
      read_chat_rows: function () {
        return r("WAWebODS").incr(
          "web.inbound_msg_queue.drain_step_timed_out.read_chat_rows",
        );
      },
      read_rows: function () {
        return r("WAWebODS").incr(
          "web.inbound_msg_queue.drain_step_timed_out.read_rows",
        );
      },
      update_ui: function () {
        return r("WAWebODS").incr(
          "web.inbound_msg_queue.drain_step_timed_out.update_ui",
        );
      },
      write_lid_metadata: function () {
        return r("WAWebODS").incr(
          "web.inbound_msg_queue.drain_step_timed_out.write_lid_metadata",
        );
      },
    };
    function S(e) {
      (r("WAWebODS").incr("web.inbound_msg_queue.drain_step_timed_out"),
        v[e]());
    }
    function R() {
      r("WAWebODS").incr(
        "web.inbound_msg_queue.dead_letter_placeholder_failed",
      );
    }
    function L(e) {
      r("WAWebODS").incr("web.inbound_msg_queue.rows_left_at_start", e);
    }
    function E() {
      r("WAWebODS").incr("web.inbound_msg_queue.open_failed");
    }
    function k() {
      r("WAWebODS").incr("web.inbound_msg_queue.registration_timeout");
    }
    function I() {
      r("WAWebODS").incr("web.inbound_msg_queue.registration_failed");
    }
    function T() {
      r("WAWebODS").incr("web.inbound_msg_queue.signal_state_held");
    }
    function D() {
      r("WAWebODS").incr(
        "web.inbound_msg_queue.started_after_signal_state_held",
      );
    }
    function x(e) {
      r("WAWebODS").incr("web.inbound_msg_queue.retry_receipt_sent", e);
    }
    function $(e) {
      r("WAWebODS").incr(
        "web.inbound_msg_queue.retry_receipt_before_placeholder_drained",
        e,
      );
    }
    function P() {
      r("WAWebODS").incr("web.inbound_msg_queue.commits_keep_failing");
    }
    function N(e) {
      (r("WAWebODS").incr("web.inbound_msg_queue.stopped"), M(e));
    }
    function M(e) {
      r("WAWebODS").incr("web.inbound_msg_queue.stopped_rows_dropped", e);
    }
    function w(e) {
      r("WAWebODS").incr("web.inbound_msg_queue.duplicate_deferred", e);
    }
    function A(e) {
      r("WAWebODS").incr("web.inbound_msg_queue.duplicate_nacked", e);
    }
    function F(e) {
      r("WAWebODS").incr("web.inbound_msg_queue.duplicate_receipt_failed", e);
    }
    ((l.logInboundMsgsCommitted = e),
      (l.logInboundMsgCommitFailed = s),
      (l.logInboundMsgReceiptFailed = u),
      (l.logInboundMsgsDrained = c),
      (l.logInboundMsgRowApplied = d),
      (l.logInboundMsgCopRowsDrained = m),
      (l.logInboundMsgWriteFailed = p),
      (l.logInboundMsgRowRetried = _),
      (l.logInboundMsgRowSetAside = f),
      (l.logInboundMsgDeadLetter = g),
      (l.logInboundMsgDeadLetterChatType = h),
      (l.logInboundMsgDeadLetterUndecodable = y),
      (l.logInboundMsgDrainStalled = C),
      (l.logInboundMsgDrainPauseTimedOut = b),
      (l.logInboundMsgDrainStepTimedOut = S),
      (l.logInboundMsgDeadLetterPlaceholderFailed = R),
      (l.logInboundMsgRowsLeftAtStart = L),
      (l.logInboundMsgQueueOpenFailed = E),
      (l.logInboundMsgQueueRegistrationTimeout = k),
      (l.logInboundMsgQueueRegistrationFailed = I),
      (l.logInboundMsgSignalStateHeld = T),
      (l.logInboundMsgStartedAfterSignalStateHeld = D),
      (l.logInboundMsgRetryReceiptSent = x),
      (l.logInboundMsgRetryReceiptBeforeDrain = $),
      (l.logInboundMsgCommitsKeepFailing = P),
      (l.logInboundMsgQueueStopped = N),
      (l.logInboundMsgStoppedRowsDropped = M),
      (l.logInboundMsgDuplicatesDeferred = w),
      (l.logInboundMsgDuplicatesNacked = A),
      (l.logInboundMsgDuplicateReceiptsFailed = F));
  },
  98,
);
