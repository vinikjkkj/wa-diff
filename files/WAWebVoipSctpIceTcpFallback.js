__d(
  "WAWebVoipSctpIceTcpFallback",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebVoipRelayConnectionUtils",
    "WAWebVoipSctpConnectionManagerConstants",
    "WAWebVoipSctpIceTcpFallbackODS",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p = 3e3,
      _ = 4e4,
      f = 6e3,
      g = 2,
      h = ["after_accept", "before_accept"],
      y = null,
      C = null,
      b = null,
      v = null,
      S = !1,
      R = !1,
      L = !1,
      E = null,
      k = !1,
      I = new Set(),
      T = 0,
      D = 0,
      x = new Set();
    function $(t, n) {
      var r = P(n.id);
      if (
        r !== o("WAWebVoipSctpConnectionManagerConstants").RelayIceTcpMode.Off
      ) {
        var a;
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [SCTP] ICE-TCP mode=",
              " ",
              " tcpPort=",
              "",
            ])),
          r,
          n.id,
          (a = n.iceTcpPort) != null ? a : "none",
        );
      }
      return o("WAWebVoipRelayConnectionUtils").createAnswerSdp(t, n, r);
    }
    function P(e) {
      return x.has(e)
        ? o("WAWebVoipSctpConnectionManagerConstants").RelayIceTcpMode.TcpOnly
        : o("WAWebVoipSctpConnectionManagerConstants").SctpConnectionConfig
            .RELAY_ICE_TCP_MODE;
    }
    function N(e, t) {
      t ||
        o("WAWebVoipSctpConnectionManagerConstants").SctpConnectionConfig
          .RELAY_ICE_TCP_MODE ===
          o("WAWebVoipSctpConnectionManagerConstants").RelayIceTcpMode
            .TcpOnly ||
        y != null ||
        ((y = e), S && V());
    }
    function M() {
      ((R = !0), L && j("after_accept"));
    }
    function w(e) {
      (S || ((S = !0), (b = window.setTimeout(G, Math.min(e, _)))),
        y != null && V());
    }
    function A(e, t) {
      t === "connected" ? U(e) : t === "failed" && z();
    }
    function F(e) {
      e === "failed" && z();
    }
    function O(e) {
      var t = y;
      return t == null ||
        !S ||
        E != null ||
        k ||
        !Array.from(t.getRelays()).some(function (e) {
          return e.iceTcpPort != null;
        })
        ? !1
        : h.some(function (t) {
            return !I.has(t) && B(t, e) && Q(t);
          });
    }
    function B(e, t) {
      return e === "after_accept"
        ? R || t
        : e === "before_accept"
          ? !R
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function W() {
      (q(), (R = !1));
    }
    function q() {
      for (var e of [C, b, v]) e != null && window.clearTimeout(e);
      ((C = null),
        (b = null),
        (v = null),
        (y = null),
        (S = !1),
        (L = !1),
        (E = null),
        (k = !1),
        I.clear(),
        x.clear());
    }
    function U(e) {
      if (!x.has(e)) {
        k = !0;
        return;
      }
      var t = E;
      v != null &&
        t != null &&
        (window.clearTimeout(v),
        (v = null),
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [SCTP] ICE-TCP fallback connected ",
              " after ",
              "ms",
            ])),
          e,
          Date.now() - D,
        ),
        o("WAWebVoipSctpIceTcpFallbackODS").logCallSctpIceTcpFallback(
          K(t).tcpConnected,
        ));
    }
    function V() {
      C != null || L || ((T = Date.now()), (C = window.setTimeout(H, p)));
    }
    function H() {
      ((C = null), (L = !0), R && j("after_accept"));
    }
    function G() {
      ((b = null), z());
    }
    function z() {
      R || j("before_accept");
    }
    function j(e) {
      var t = y;
      if (!(t == null || E != null || k || I.has(e))) {
        I.add(e);
        var n = K(e),
          r = n.fired,
          a = n.label,
          i = n.off,
          l = n.skipped,
          s = Y(t.getRelays(), e === "after_accept");
        if (s.length === 0) {
          (o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [SCTP] ICE-TCP fallback",
                " skipped: no relay has a TCP VIP",
              ])),
            a,
          ),
            o("WAWebVoipSctpIceTcpFallbackODS").logCallSctpIceTcpFallback(l));
          return;
        }
        var m = Date.now() - T;
        if (!Q(e)) {
          (o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [SCTP] ICE-TCP fallback",
                " off: no UDP relay connected within ",
                "ms, would retry ",
                " over TCP",
              ])),
            a,
            m,
            s.join(","),
          ),
            o("WAWebVoipSctpIceTcpFallbackODS").logCallSctpIceTcpFallback(i));
          return;
        }
        E = e;
        for (var p of s) x.add(p);
        ((D = Date.now()),
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [SCTP] ICE-TCP fallback",
                ": no UDP relay connected within ",
                "ms, retrying ",
                " over TCP",
              ])),
            a,
            m,
            s.join(","),
          ),
          t.moveToIceTcp(s),
          o("WAWebVoipSctpIceTcpFallbackODS").logCallSctpIceTcpFallback(r),
          (v = window.setTimeout(function () {
            return X(e);
          }, f)));
      }
    }
    function K(e) {
      return e === "after_accept"
        ? {
            fired: "fired_after_accept",
            label: "",
            off: "off_after_accept",
            reverted: "reverted_after_accept",
            skipped: "skipped_no_tcp_vip_after_accept",
            tcpConnected: "tcp_connected_after_accept",
          }
        : e === "before_accept"
          ? {
              fired: "fired_before_accept",
              label: " before accept",
              off: "off_before_accept",
              reverted: "reverted_before_accept",
              skipped: "skipped_no_tcp_vip_before_accept",
              tcpConnected: "tcp_connected_before_accept",
            }
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function Q(e) {
      return e === "after_accept"
        ? o("WAWebABProps").getABPropConfigValue(
            "web_voip_tcp_connection_fallback",
          )
        : e === "before_accept"
          ? o("WAWebABProps").getABPropConfigValue(
              "web_voip_tcp_connection_fallback_before_accept",
            )
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function X(e) {
      var t;
      v = null;
      var n = Array.from(x);
      (x.clear(),
        o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [SCTP] ICE-TCP fallback: no TCP relay connected in ",
              "ms, returning ",
              " to UDP",
            ])),
          f,
          n.join(","),
        ),
        o("WAWebVoipSctpIceTcpFallbackODS").logCallSctpIceTcpFallback(
          K(e).reverted,
        ),
        (t = y) == null || t.moveBackToUdp(n));
    }
    function Y(e, t) {
      var n = Array.from(e),
        r = J(
          new Set(
            n.map(function (e) {
              return e.relayId;
            }),
          ).size,
          t,
        ),
        o = [],
        a = [];
      for (var i of n)
        if (i.iceTcpPort != null) {
          if (!o.includes(i.relayId)) {
            if (o.length >= r) continue;
            o.push(i.relayId);
          }
          a.push(i.id);
        }
      return a;
    }
    function J(e, t) {
      return t && e > 1 ? Math.min(g, e - 1) : Math.min(g, e);
    }
    ((l.createRelayAnswerSdp = $),
      (l.armIceTcpFallback = N),
      (l.noteIceTcpFallbackCallAccepted = M),
      (l.noteRelayIceStarted = w),
      (l.noteRelayIceState = A),
      (l.noteRelayConnectionState = F),
      (l.canIceTcpFallbackStillFire = O),
      (l.resetIceTcpFallback = W),
      (l.resetIceTcpFallbackRelayState = q));
  },
  98,
);
