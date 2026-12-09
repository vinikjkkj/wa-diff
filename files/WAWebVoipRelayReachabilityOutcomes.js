__d(
  "WAWebVoipRelayReachabilityOutcomes",
  ["WAWebODS", "WAWebVoipCallStateUtils", "WAWebVoipWaCallEnums"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 9e5,
      s = !1,
      u = !1,
      c = !1,
      d = !1,
      m = null,
      p = null;
    function _() {
      s ||
        ((s = !0),
        r("WAWebODS").incr("web.call.relays_unreachable.call"),
        S(m) &&
          r("WAWebODS").incr(
            "web.call.relays_unreachable.after_recent_connect",
          ));
    }
    function f() {
      !u ||
        c ||
        (s
          ? r("WAWebODS").incr("web.call.relays_unreachable.confirmed")
          : r("WAWebODS").incr("web.call.relays_unreachable.missed"));
    }
    function g(e, t) {
      (o("WAWebVoipCallStateUtils").isCallTerminal(e) &&
        !o("WAWebVoipCallStateUtils").isCallTerminal(t) &&
        h(),
        v(t) && (u = !0),
        o("WAWebVoipCallStateUtils").isCallConnected(t) && !c && y(),
        !o("WAWebVoipCallStateUtils").isCallTerminal(e) &&
          o("WAWebVoipCallStateUtils").isCallTerminal(t) &&
          C());
    }
    function h() {
      (b(),
        (d = S(p)),
        (p = null),
        d && r("WAWebODS").incr("web.call.relays_unreachable.next_call"));
    }
    function y() {
      ((c = !0),
        (m = Date.now()),
        s && r("WAWebODS").incr("web.call.relays_unreachable.recovered"),
        d &&
          r("WAWebODS").incr(
            "web.call.relays_unreachable.next_call_connected",
          ));
    }
    function C() {
      (c ? (m = Date.now()) : s && (p = Date.now()), b());
    }
    function b() {
      ((s = !1), (u = !1), (c = !1), (d = !1));
    }
    function v(e) {
      return (
        e === o("WAWebVoipWaCallEnums").CallState.AcceptSent ||
        e === o("WAWebVoipWaCallEnums").CallState.AcceptReceived ||
        e === o("WAWebVoipWaCallEnums").CallState.Link
      );
    }
    function S(t) {
      return t != null && Date.now() - t <= e;
    }
    ((l.noteCallFlaggedUnreachable = _),
      (l.noteRelayBindsFailed = f),
      (l.noteCallStateForUnreachableOutcomes = g));
  },
  98,
);
