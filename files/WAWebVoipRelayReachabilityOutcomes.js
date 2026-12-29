__d(
  "WAWebVoipRelayReachabilityOutcomes",
  ["WAWebODS", "WAWebVoipCallStateUtils", "WAWebVoipWaCallEnums"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 9e5,
      s = 10 * 1e3,
      u = 30 * 1e3,
      c = !1,
      d = null,
      m = !1,
      p = !1,
      _ = null,
      f = null;
    function g() {
      c ||
        ((c = !0),
        r("WAWebODS").incr("web.call.relays_unreachable.call"),
        I(_) &&
          r("WAWebODS").incr(
            "web.call.relays_unreachable.after_recent_connect",
          ));
    }
    function h(e) {
      var t = d;
      if (!(t == null || m)) {
        if (c) {
          r("WAWebODS").incr("web.call.relays_unreachable.confirmed");
          return;
        }
        (r("WAWebODS").incr("web.call.relays_unreachable.missed"),
          L(e()),
          E(Date.now() - t));
      }
    }
    function y(e, t) {
      (o("WAWebVoipCallStateUtils").isCallTerminal(e) &&
        !o("WAWebVoipCallStateUtils").isCallTerminal(t) &&
        C(),
        k(t) && d == null && (d = Date.now()),
        o("WAWebVoipCallStateUtils").isCallConnected(t) && !m && b(),
        !o("WAWebVoipCallStateUtils").isCallTerminal(e) &&
          o("WAWebVoipCallStateUtils").isCallTerminal(t) &&
          v());
    }
    function C() {
      (S(),
        (p = I(f)),
        (f = null),
        p && r("WAWebODS").incr("web.call.relays_unreachable.next_call"));
    }
    function b() {
      ((m = !0),
        (_ = Date.now()),
        c && r("WAWebODS").incr("web.call.relays_unreachable.recovered"),
        p &&
          r("WAWebODS").incr(
            "web.call.relays_unreachable.next_call_connected",
          ));
    }
    function v() {
      (m ? (_ = Date.now()) : c && (f = Date.now()), S());
    }
    function S() {
      ((c = !1), (d = null), (m = !1), (p = !1));
    }
    var R = {
      offline: function () {
        return r("WAWebODS").incr("web.call.relays_unreachable.missed.offline");
      },
      webtransport_opened: function () {
        return r("WAWebODS").incr(
          "web.call.relays_unreachable.missed.webtransport_opened",
        );
      },
      sctp_opened: function () {
        return r("WAWebODS").incr(
          "web.call.relays_unreachable.missed.sctp_opened",
        );
      },
      no_relay_list: function () {
        return r("WAWebODS").incr(
          "web.call.relays_unreachable.missed.no_relay_list",
        );
      },
      accept_wait: function () {
        return r("WAWebODS").incr(
          "web.call.relays_unreachable.missed.accept_wait",
        );
      },
      sctp_connecting: function () {
        return r("WAWebODS").incr(
          "web.call.relays_unreachable.missed.sctp_connecting",
        );
      },
      reconnect_pending: function () {
        return r("WAWebODS").incr(
          "web.call.relays_unreachable.missed.reconnect_pending",
        );
      },
      ice_tcp_pending: function () {
        return r("WAWebODS").incr(
          "web.call.relays_unreachable.missed.ice_tcp_pending",
        );
      },
      webtransport_connecting: function () {
        return r("WAWebODS").incr(
          "web.call.relays_unreachable.missed.webtransport_connecting",
        );
      },
      relay_not_failed: function () {
        return r("WAWebODS").incr(
          "web.call.relays_unreachable.missed.relay_not_failed",
        );
      },
      other: function () {
        return r("WAWebODS").incr("web.call.relays_unreachable.missed.other");
      },
    };
    function L(e) {
      R[e]();
    }
    function E(e) {
      e < s
        ? r("WAWebODS").incr(
            "web.call.relays_unreachable.missed.accept_to_end_lt_10s",
          )
        : e < u
          ? r("WAWebODS").incr(
              "web.call.relays_unreachable.missed.accept_to_end_10_30s",
            )
          : r("WAWebODS").incr(
              "web.call.relays_unreachable.missed.accept_to_end_ge_30s",
            );
    }
    function k(e) {
      return (
        e === o("WAWebVoipWaCallEnums").CallState.AcceptSent ||
        e === o("WAWebVoipWaCallEnums").CallState.AcceptReceived ||
        e === o("WAWebVoipWaCallEnums").CallState.Link
      );
    }
    function I(t) {
      return t != null && Date.now() - t <= e;
    }
    ((l.noteCallFlaggedUnreachable = g),
      (l.noteRelayBindsFailed = h),
      (l.noteCallStateForUnreachableOutcomes = y));
  },
  98,
);
