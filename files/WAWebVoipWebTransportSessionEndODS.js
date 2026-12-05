__d(
  "WAWebVoipWebTransportSessionEndODS",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return e === "stream"
        ? "stream_error"
        : t === "The session is closed."
          ? "closed_by_relay"
          : t === "Connection lost."
            ? "connection_lost"
            : "other";
    }
    function s(e, t) {
      e: {
        if (e === "closed_by_relay") {
          (r("WAWebODS").incr(
            "web.call.webtransport.session_end.closed_by_relay",
          ),
            S(t));
          break e;
        }
        if (e === "connection_lost") {
          (r("WAWebODS").incr(
            "web.call.webtransport.session_end.connection_lost",
          ),
            R(t));
          break e;
        }
        if (e === "stream_error") {
          r("WAWebODS").incr("web.call.webtransport.session_end.stream_error");
          break e;
        }
        if (e === "other") {
          r("WAWebODS").incr("web.call.webtransport.session_end.other");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function u() {
      r("WAWebODS").incr(
        "web.call.webtransport.session_end.closed_wait_timeout",
      );
    }
    function c() {
      r("WAWebODS").incr("web.call.webtransport.session_end.relay_draining");
    }
    function d(e) {
      e: {
        if (e === "started") {
          r("WAWebODS").incr(
            "web.call.webtransport.relay_drain_reconnect.started",
          );
          break e;
        }
        if (e === "healthy") {
          r("WAWebODS").incr(
            "web.call.webtransport.relay_drain_reconnect.healthy",
          );
          break e;
        }
        if (e === "deadline_fallback") {
          r("WAWebODS").incr(
            "web.call.webtransport.relay_drain_reconnect.deadline_fallback",
          );
          break e;
        }
        if (e === "limit_reached") {
          r("WAWebODS").incr(
            "web.call.webtransport.relay_drain_reconnect.limit_reached",
          );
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
        if (e === "started") {
          p(t);
          break e;
        }
        if (e === "healthy") {
          _(t);
          break e;
        }
        if (e === "deadline_fallback") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.deadline_fallback",
          );
          break e;
        }
        if (e === "limit_reached") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.limit_reached",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function p(e) {
      e: {
        if (e === "closed_by_relay") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.started.closed_by_relay",
          );
          break e;
        }
        if (e === "connection_lost") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.started.connection_lost",
          );
          break e;
        }
        if (e === "stream_error") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.started.stream_error",
          );
          break e;
        }
        if (e === "other") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.started.other",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function _(e) {
      e: {
        if (e === "closed_by_relay") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.healthy.closed_by_relay",
          );
          break e;
        }
        if (e === "connection_lost") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.healthy.connection_lost",
          );
          break e;
        }
        if (e === "stream_error") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.healthy.stream_error",
          );
          break e;
        }
        if (e === "other") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.healthy.other",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function f(e) {
      e: {
        if (e === "handshake_timeout") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.connect_failed.handshake_timeout",
          );
          break e;
        }
        if (e === "immediate_reject") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.connect_failed.immediate_reject",
          );
          break e;
        }
        if (e === "session_error") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.connect_failed.session_error",
          );
          break e;
        }
        if (e === "stream_error") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.connect_failed.stream_error",
          );
          break e;
        }
        if (e === "aborted") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.connect_failed.aborted",
          );
          break e;
        }
        if (e === "connection_timeout") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.connect_failed.connection_timeout",
          );
          break e;
        }
        if (e === "invalid_config") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.connect_failed.invalid_config",
          );
          break e;
        }
        if (e === "unknown") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.connect_failed.unknown",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function g(e) {
      e: {
        if (e === "connecting_error") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.ended.connecting_error",
          );
          break e;
        }
        if (e === "connecting_closed") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.ended.connecting_closed",
          );
          break e;
        }
        if (e === "open_error") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.ended.open_error",
          );
          break e;
        }
        if (e === "open_closed") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.ended.open_closed",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function h(e, t) {
      (b(C(e)),
        t &&
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.failed_while_offline",
          ));
    }
    function y() {
      r("WAWebODS").incr(
        "web.call.webtransport.session_loss_reconnect.started_while_offline",
      );
    }
    function C(e) {
      return e < 100
        ? "lt_100ms"
        : e < 500
          ? "100_500ms"
          : e < 2e3
            ? "500ms_2s"
            : "ge_2s";
    }
    function b(e) {
      e: {
        if (e === "lt_100ms") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.failed_after.lt_100ms",
          );
          break e;
        }
        if (e === "100_500ms") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.failed_after.100_500ms",
          );
          break e;
        }
        if (e === "500ms_2s") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.failed_after.500ms_2s",
          );
          break e;
        }
        if (e === "ge_2s") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_loss_reconnect.failed_after.ge_2s",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function v(e) {
      return e == null
        ? "no_datagram"
        : e < 1e3
          ? "lt_1s"
          : e < 1e4
            ? "1_10s"
            : e < 3e4
              ? "10_30s"
              : "ge_30s";
    }
    function S(e) {
      e: {
        var t = v(e);
        if (t === "no_datagram") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_end.closed_by_relay.silence.no_datagram",
          );
          break e;
        }
        if (t === "lt_1s") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_end.closed_by_relay.silence.lt_1s",
          );
          break e;
        }
        if (t === "1_10s") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_end.closed_by_relay.silence.1_10s",
          );
          break e;
        }
        if (t === "10_30s") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_end.closed_by_relay.silence.10_30s",
          );
          break e;
        }
        if (t === "ge_30s") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_end.closed_by_relay.silence.ge_30s",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    function R(e) {
      e: {
        var t = v(e);
        if (t === "no_datagram") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_end.connection_lost.silence.no_datagram",
          );
          break e;
        }
        if (t === "lt_1s") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_end.connection_lost.silence.lt_1s",
          );
          break e;
        }
        if (t === "1_10s") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_end.connection_lost.silence.1_10s",
          );
          break e;
        }
        if (t === "10_30s") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_end.connection_lost.silence.10_30s",
          );
          break e;
        }
        if (t === "ge_30s") {
          r("WAWebODS").incr(
            "web.call.webtransport.session_end.connection_lost.silence.ge_30s",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    ((l.classifyWebtransportSessionEnd = e),
      (l.logCallWebtransportSessionEnd = s),
      (l.logCallWebtransportSessionEndClosedWaitTimeout = u),
      (l.logCallWebtransportSessionEndRelayDraining = c),
      (l.logCallWebtransportRelayDrainReconnect = d),
      (l.logCallWebtransportSessionLossReconnect = m),
      (l.logCallWebtransportSessionLossReconnectConnectFailed = f),
      (l.logCallWebtransportSessionLossReconnectEnded = g),
      (l.logCallWebtransportSessionLossReconnectFailure = h),
      (l.logCallWebtransportSessionLossReconnectStartedOffline = y));
  },
  98,
);
