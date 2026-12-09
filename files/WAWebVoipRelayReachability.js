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
      u = !1,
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
    function C() {
      u = !0;
    }
    function b(e) {
      e || C();
    }
    function v(e, t, n) {
      return t ||
        n ||
        !navigator.onLine ||
        e.isWebTransportWarmStandby === !0 ||
        e.connectionStartTime === 0
        ? !1
        : (d.add(e.id), L());
    }
    function S() {
      (I(),
        D(o("WAWebVoipLocalCallStateStore").getLocalCallState()) &&
          (p = window.setTimeout(function () {
            ((p = null), L());
          }, f)));
    }
    function R() {
      return L();
    }
    function L() {
      if (p != null || c || !navigator.onLine || !T()) return !1;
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
    function E() {
      (d.clear(), c && ((c = !1), _ == null || _(!1)));
    }
    function k() {
      (I(), (s = null), (u = !1), (c = !1), d.clear());
    }
    function I() {
      p != null && (window.clearTimeout(p), (p = null));
    }
    function T() {
      return (
        !u &&
        D(o("WAWebVoipLocalCallStateStore").getLocalCallState()) &&
        x() &&
        !$()
      );
    }
    function D(e) {
      return (
        e === o("WAWebVoipWaCallEnums").CallState.AcceptSent ||
        e === o("WAWebVoipWaCallEnums").CallState.AcceptReceived ||
        e === o("WAWebVoipWaCallEnums").CallState.Link
      );
    }
    function x() {
      if (o("WAWebVoipSctpConnectionState").currentRelayState.size === 0)
        return !1;
      for (var e of o("WAWebVoipSctpConnectionState").currentRelayState.keys())
        if (!d.has(e)) return !1;
      return !0;
    }
    function $() {
      for (var e of o("WAWebVoipSctpConnectionState").sctpConnections.values())
        if (
          e.isWebTransportWarmStandby !== !0 &&
          (e.state ===
            o("WAWebVoipRelayConnectionUtils").ConnectionState.Connecting ||
            e.state ===
              o("WAWebVoipRelayConnectionUtils").ConnectionState.Open ||
            e.isReconnecting === !0)
        )
          return !0;
      return (
        o("WAWebVoipSctpConnectionState").pendingReconnectTimeouts.size > 0 ||
        o("WAWebVoipSctpIceTcpFallback").canIceTcpFallbackStillFire(
          o("WAWebVoipLocalCallStateStore").getLocalCallState() !==
            o("WAWebVoipWaCallEnums").CallState.Link,
        ) ||
        m()
      );
    }
    ((l.registerRelaysUnreachableListener = g),
      (l.registerWebTransportConnectingCheck = h),
      (l.noteRelayConnectStarted = y),
      (l.noteRelayOpened = C),
      (l.noteSctpRelayOpened = b),
      (l.noteRelayConnectionFailed = v),
      (l.noteCallStateChanged = S),
      (l.recheckRelayReachability = R),
      (l.forgetRelayFailures = E),
      (l.resetRelayReachability = k));
  },
  98,
);
