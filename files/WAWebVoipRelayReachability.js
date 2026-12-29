__d(
  "WAWebVoipRelayReachability",
  [
    "WALogger",
    "WAWebBoolFunc",
    "WAWebODS",
    "WAWebVoipLocalCallStateStore",
    "WAWebVoipRelayConnectionUtils",
    "WAWebVoipRelayReachabilityOutcomes",
    "WAWebVoipSctpConnectionState",
    "WAWebVoipSctpIceTcpFallback",
    "WAWebVoipWaCallEnums",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = null,
      u = null,
      c = !1,
      d = new Set(),
      m = o("WAWebBoolFunc").returnFalse,
      p = null,
      _ = null,
      f = 5e3;
    function g(e) {
      _ = e;
    }
    function h(e) {
      m = e;
    }
    function y(e) {
      e.isWebTransportWarmStandby !== !0 &&
        (d.delete(e.id), s == null && (s = Date.now()));
    }
    function C(e) {
      u != null || (u = e);
    }
    function b(e) {
      e || C("sctp");
    }
    function v(e, t, n) {
      return t ||
        n ||
        !navigator.onLine ||
        e.isWebTransportWarmStandby === !0 ||
        e.connectionStartTime === 0
        ? !1
        : (d.add(e.id), E());
    }
    function S() {
      (T(),
        x(o("WAWebVoipLocalCallStateStore").getLocalCallState()) &&
          (p = window.setTimeout(function () {
            ((p = null), E());
          }, f)));
    }
    function R() {
      return E();
    }
    function L() {
      if (!navigator.onLine) return "offline";
      if (u != null)
        return u === "webtransport" ? "webtransport_opened" : "sctp_opened";
      if (o("WAWebVoipSctpConnectionState").currentRelayState.size === 0)
        return "no_relay_list";
      if (p != null) return "accept_wait";
      var e = P();
      return e != null ? e : $() ? "other" : "relay_not_failed";
    }
    function E() {
      if (p != null || c || !navigator.onLine || !D()) return !1;
      c = !0;
      var t = s,
        n = t != null ? Date.now() - t : -1;
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [RelayReachability] all ",
              " relays failed before any opened, ",
              "ms after the first attempt",
            ])),
          o("WAWebVoipSctpConnectionState").currentRelayState.size,
          n,
        ),
        r("WAWebODS").incr("web.call.relays_unreachable.detected"),
        o("WAWebVoipRelayReachabilityOutcomes").noteCallFlaggedUnreachable(),
        _ == null || _(!0),
        !0
      );
    }
    function k() {
      (d.clear(), c && ((c = !1), _ == null || _(!1)));
    }
    function I() {
      (T(), (s = null), (u = null), (c = !1), d.clear());
    }
    function T() {
      p != null && (window.clearTimeout(p), (p = null));
    }
    function D() {
      return (
        u == null &&
        x(o("WAWebVoipLocalCallStateStore").getLocalCallState()) &&
        $() &&
        P() == null
      );
    }
    function x(e) {
      return (
        e === o("WAWebVoipWaCallEnums").CallState.AcceptSent ||
        e === o("WAWebVoipWaCallEnums").CallState.AcceptReceived ||
        e === o("WAWebVoipWaCallEnums").CallState.Link
      );
    }
    function $() {
      if (o("WAWebVoipSctpConnectionState").currentRelayState.size === 0)
        return !1;
      for (var e of o("WAWebVoipSctpConnectionState").currentRelayState.keys())
        if (!d.has(e)) return !1;
      return !0;
    }
    function P() {
      for (var e of o("WAWebVoipSctpConnectionState").sctpConnections.values())
        if (
          e.isWebTransportWarmStandby !== !0 &&
          (e.state ===
            o("WAWebVoipRelayConnectionUtils").ConnectionState.Connecting ||
            e.state ===
              o("WAWebVoipRelayConnectionUtils").ConnectionState.Open ||
            e.isReconnecting === !0)
        )
          return "sctp_connecting";
      return o("WAWebVoipSctpConnectionState").pendingReconnectTimeouts.size > 0
        ? "reconnect_pending"
        : o("WAWebVoipSctpIceTcpFallback").canIceTcpFallbackStillFire(
              o("WAWebVoipLocalCallStateStore").getLocalCallState() !==
                o("WAWebVoipWaCallEnums").CallState.Link,
            )
          ? "ice_tcp_pending"
          : m()
            ? "webtransport_connecting"
            : null;
    }
    ((l.registerRelaysUnreachableListener = g),
      (l.registerWebTransportConnectingCheck = h),
      (l.noteRelayConnectStarted = y),
      (l.noteRelayOpened = C),
      (l.noteSctpRelayOpened = b),
      (l.noteRelayConnectionFailed = v),
      (l.noteCallStateChanged = S),
      (l.recheckRelayReachability = R),
      (l.getRelaysUnreachableBlocker = L),
      (l.forgetRelayFailures = k),
      (l.resetRelayReachability = I));
  },
  98,
);
