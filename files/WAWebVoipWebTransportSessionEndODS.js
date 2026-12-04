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
            g(t));
          break e;
        }
        if (e === "connection_lost") {
          (r("WAWebODS").incr(
            "web.call.webtransport.session_end.connection_lost",
          ),
            h(t));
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
    function g(e) {
      e: {
        var t = f(e);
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
    function h(e) {
      e: {
        var t = f(e);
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
      (l.logCallWebtransportSessionLossReconnect = m));
  },
  98,
);
