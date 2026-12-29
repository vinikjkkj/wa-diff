__d(
  "WAWebVoipWebTransportConnectionManager",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebCoreActionsODS",
    "WAWebNoop",
    "WAWebODS",
    "WAWebVoipCallStateUtils",
    "WAWebVoipGatingUtils",
    "WAWebVoipLocalCallStateStore",
    "WAWebVoipRelayConnectionUtils",
    "WAWebVoipRelayReachability",
    "WAWebVoipTsLogger",
    "WAWebVoipWaCallEnums",
    "WAWebVoipWebTransportCallSummary",
    "WAWebVoipWebTransportDataChannelThreadManager",
    "WAWebVoipWebTransportDlProbeODS",
    "WAWebVoipWebTransportReadinessODS",
    "WAWebVoipWebTransportSessionEndODS",
    "err",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T,
      D,
      x,
      $,
      P,
      N,
      M,
      w,
      A,
      F,
      O,
      B,
      W,
      q,
      U,
      V,
      H,
      G,
      z,
      j,
      K,
      Q,
      X = 8,
      Y = 3,
      J = 8,
      Z = 32,
      ee = 32 * 1024,
      te = 1e3,
      ne = new Map(),
      re = o("WAWebVoipRelayConnectionUtils").createEmptyConnectionStats(),
      oe = 0,
      ae = 0,
      ie = null,
      le = new Map(),
      se = new Map(),
      ue = 0,
      ce = new Map(),
      de = new Set(),
      me = new Set(),
      pe = !1,
      _e = !1,
      fe = !1,
      ge = !1,
      he = !1,
      ye = !1,
      Ce = null,
      be = {
        aborted: o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Aborted,
        handshake_timeout: o("WAWebVoipWebTransportCallSummary").WtRelayOutcome
          .Timeout,
        connection_timeout: o("WAWebVoipWebTransportCallSummary").WtRelayOutcome
          .Timeout,
      },
      ve = null,
      Se = null,
      Re = !1,
      Le = !1,
      Ee = null;
    function ke(t) {
      (o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [WebTransportConnectionManager] Fallback handler registered",
          ])),
      ),
        (ve = t));
    }
    function Ie(e) {
      Se = e;
    }
    function Te() {
      (Qe(),
        ze(),
        ge || Ln(),
        De(),
        (fe = !0),
        de.clear(),
        me.clear(),
        (ye = !1),
        (Ce = null),
        (Re = !1),
        (Ue = !1),
        (Le = !1),
        (Ve = !1),
        bt.clear(),
        (vt = 0),
        St.clear(),
        qt(),
        o("WAWebVoipGatingUtils").resetWebTransportFallbackState());
    }
    function De() {
      var e = xe();
      if (le.size > e.size) {
        e.size === 0 && we();
        for (var t of Array.from(le.keys())) e.has(t) || yn(t);
      }
      (ce.clear(),
        de.clear(),
        me.clear(),
        ge || (se.clear(), (Ee = null)),
        e.size > 0 && Pe(e));
    }
    function xe() {
      var e = new Set();
      if (!ge) return e;
      for (var t of le) {
        var n = t[0],
          r = t[1];
        $e(r, se.get(n)) && e.add(n);
      }
      return e;
    }
    function $e(e, t) {
      return (
        t != null &&
        !e.cleanupRequested &&
        (e.state ===
          o("WAWebVoipRelayConnectionUtils").ConnectionState.Connecting ||
          e.state ===
            o("WAWebVoipRelayConnectionUtils").ConnectionState.Open) &&
        e.relayConnectionInfo.token === t.token &&
        e.relayConnectionInfo.authToken === t.authToken
      );
    }
    function Pe(e) {
      var t;
      for (var n of e) {
        var r,
          a = (r = le.get(n)) == null ? void 0 : r.clusterDomain;
        a != null && ce.set(a, n);
      }
      (ue++,
        (t = o(
          "WAWebVoipWebTransportDataChannelThreadManager",
        ).getWebTransportDataChannelThread()) == null ||
          t.resetDatagramHealth(ue));
    }
    function Ne(e) {
      if (ge) {
        if (((ge = !1), !e)) {
          (Me(), se.clear(), (Ee = null), Ln());
          return;
        }
        Oe();
      }
    }
    function Me() {
      if (le.size !== 0) {
        we();
        for (var e of Array.from(le.keys())) yn(e);
        (ce.clear(), an());
      }
    }
    function we() {
      o("WAWebVoipWebTransportDataChannelThreadManager")
        .stopWebTransportDataChannelWorker()
        .catch(function (e) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] Failed to stop stale worker",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("webtransport-stale-worker-stop-failed");
        });
    }
    function Ae() {
      if (((ye = !0), !Je())) {
        if (Ze()) {
          if (o("WAWebVoipGatingUtils").isWebTransportUntilAcceptEnabled()) {
            Ke(
              0,
              o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                .NoReadyAfterAcceptTimeout,
            );
            return;
          }
          je();
          return;
        }
        var e = Ce;
        e != null && tt(e, !0);
      }
    }
    function Fe(e, t) {
      !o("WAWebVoipCallStateUtils").isCallRinging(e) ||
        o("WAWebVoipCallStateUtils").isCallRinging(t) ||
        o("WAWebVoipCallStateUtils").isCallTerminal(t) ||
        Je() ||
        !Ze() ||
        !o("WAWebVoipGatingUtils").isWebTransportUntilAcceptEnabled() ||
        Ke(
          0,
          o("WAWebVoipWebTransportCallSummary").WtFallbackReason
            .NoReadyDuringRingingTimeout,
        );
    }
    function Oe() {
      pe ||
        !fe ||
        Re ||
        !o("WAWebVoipGatingUtils").isWebTransportFastSetupEnabled() ||
        (kn(), En(), je());
    }
    var Be = null,
      We = null,
      qe = !1,
      Ue = !1,
      Ve = !1;
    function He() {
      if (!(qe || Be != null)) {
        var e = o(
          "WAWebVoipGatingUtils",
        ).getWebTransportSctpFallbackTimeoutMs();
        (o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] WebTransport SCTP-fallback timeout armed at ",
              "ms",
            ])),
          e,
        ),
          (Be = window.setTimeout(function () {
            return Ye(e);
          }, e)));
      }
    }
    function Ge() {
      Be != null && (window.clearTimeout(Be), (Be = null));
    }
    function ze() {
      We != null && (window.clearTimeout(We), (We = null));
    }
    function je() {
      if (
        !(
          !o("WAWebVoipGatingUtils").isWebTransportFastSetupEnabled() ||
          Re ||
          Je() ||
          !Ze() ||
          (o("WAWebVoipCallStateUtils").isCallRinging(
            o("WAWebVoipLocalCallStateStore").getLocalCallState(),
          ) &&
            o("WAWebVoipGatingUtils").isWebTransportUntilAcceptEnabled())
        ) &&
        We == null
      ) {
        var e = o(
          "WAWebVoipGatingUtils",
        ).getWebTransportSctpFallbackTimeoutMs();
        (o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] WebTransport readiness timeout armed at ",
              "ms",
            ])),
          e,
        ),
          (We = window.setTimeout(function () {
            ((We = null),
              Ke(
                e,
                ye
                  ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                      .NoReadyAfterAcceptTimeout
                  : o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                      .NoReadyDuringRingingTimeout,
              ));
          }, e)));
      }
    }
    function Ke(e, t) {
      if (!Je()) {
        var n = [];
        for (var r of le) {
          var a = r[0],
            i = r[1];
          se.has(a) &&
            i.state ===
              o("WAWebVoipRelayConnectionUtils").ConnectionState.Connecting &&
            n.push(a);
        }
        (o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] WebTransport readiness budget expired with no current connection open (budget=",
              "ms)",
            ])),
          e,
        ),
          tt(t, !0, function () {
            o("WAWebVoipWebTransportReadinessODS").logWtRingingDeadline(e, t);
            for (var r of n)
              o(
                "WAWebVoipWebTransportCallSummary",
              ).recordWtRelayAttemptComplete(
                r,
                o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Timeout,
                "connection_timeout",
              );
          }));
      }
    }
    function Qe() {
      Xe();
    }
    function Xe() {
      (Ge(), (qe = !1), (he = !1));
    }
    function Ye(e) {
      Be = null;
      var t = [];
      for (var n of le) {
        var r = n[0],
          a = n[1];
        a.state ===
          o("WAWebVoipRelayConnectionUtils").ConnectionState.Connecting &&
          t.push(r);
      }
      (o("WALogger").LOG(
        m ||
          (m = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [WebTransportConnectionManager] WebTransport SCTP-fallback timeout expired: no inbound datagram in ",
            "ms",
          ])),
        e,
      ),
        tt(
          o("WAWebVoipWebTransportCallSummary").WtFallbackReason
            .NoInboundDatagramTimeout,
          !0,
          function () {
            for (var e of t)
              o(
                "WAWebVoipWebTransportCallSummary",
              ).recordWtRelayAttemptComplete(
                e,
                o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Timeout,
                "handshake_timeout",
              );
          },
        ));
    }
    function Je() {
      for (var e of le) {
        var t = e[0],
          n = e[1];
        if (
          se.has(t) &&
          n.state === o("WAWebVoipRelayConnectionUtils").ConnectionState.Open
        )
          return !0;
      }
      return !1;
    }
    function Ze() {
      for (var e of le) {
        var t = e[0],
          n = e[1];
        if (
          se.has(t) &&
          n.state ===
            o("WAWebVoipRelayConnectionUtils").ConnectionState.Connecting &&
          !n.cleanupRequested
        )
          return !0;
      }
      return !1;
    }
    function et(e) {
      return e
        ? !1
        : _e
          ? (o("WALogger").LOG(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] Skipping fallback: current relay preconnect pass is still starting sibling attempts",
                ])),
            ),
            !0)
          : Je()
            ? (o("WALogger").LOG(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [WebTransportConnectionManager] Skipping fallback: another current WT connection still open",
                  ])),
              ),
              !0)
            : o("WAWebVoipGatingUtils").isWebTransportFastSetupEnabled() &&
                !qe &&
                Ze()
              ? (o("WALogger").LOG(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [WebTransportConnectionManager] Skipping fallback: another current WT connection still connecting",
                    ])),
                ),
                !0)
              : !1;
    }
    function tt(e, t, n) {
      if ((t === void 0 && (t = !1), pe))
        return (
          o("WALogger").LOG(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Skipping fallback: tearing down",
              ])),
          ),
          !1
        );
      if ((o("WAWebVoipRelayReachability").recheckRelayReachability(), Re))
        return (
          o("WALogger").LOG(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Skipping fallback: already fell back this call",
              ])),
          ),
          !1
        );
      var a = o("WAWebVoipLocalCallStateStore").getLocalCallState();
      if (
        a === o("WAWebVoipWaCallEnums").CallState.CallStateEnding ||
        a === o("WAWebVoipWaCallEnums").CallState.CallActiveElseWhere
      )
        return (
          o("WALogger").LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Skipping fallback: call ended or resolved elsewhere (state=",
                ")",
              ])),
            String(a),
          ),
          !1
        );
      if (et(t)) return !1;
      var i = ve;
      if (i == null)
        return (
          Le ||
            ((Le = !0),
            o("WALogger").LOG(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] Skipping fallback: no handler registered (fallback abprop off)",
                ])),
            ),
            r("WAWebODS").incr(
              "web.call.webtransport.fallback_to_sctp.skipped_disabled",
            )),
          !1
        );
      ((Re = !0),
        o("WAWebVoipWebTransportCallSummary").recordWtFallbackTriggered(a, e),
        n == null || n(),
        r("WAWebODS").incr("web.call.webtransport.fallback_to_sctp.triggered"),
        o("WALogger").LOG(
          b ||
            (b = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] Triggering SCTP fallback",
            ])),
        ));
      try {
        i(Ee);
      } catch (e) {
        o("WALogger")
          .ERROR(
            v ||
              (v = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Fallback handler threw: ",
                "",
              ])),
            e,
          )
          .sendLogs("webtransport-fallback-handler-fail");
      }
      return !0;
    }
    function nt(e) {}
    function rt(e, t) {
      var n;
      return {
        state: o("WAWebVoipRelayConnectionUtils").ConnectionState.None,
        workerConnectionCreated: !1,
        cleanupRequested: !1,
        packetBuffer: o("WAWebVoipRelayConnectionUtils").createPacketBuffer(),
        id: e,
        connectionTimeout: null,
        stats: o("WAWebVoipRelayConnectionUtils").createEmptyConnectionStats(),
        localDroppedPackets: 0,
        workerOversizedMediaPackets: 0,
        workerOversizedStunPackets: 0,
        workerOversizedStunBeforeFirstStun: 0,
        workerNativeRingPackets: 0,
        workerNativeRingDroppedPackets: 0,
        workerMaxDatagramSize: null,
        workerStats: null,
        connectionStartTime: 0,
        relayId: t.relayId,
        relayIp: t.ip,
        relayPort: t.port,
        clusterDomain: (n = t.clusterDomain) != null ? n : null,
        relayConnectionInfo: t,
      };
    }
    function ot(e) {
      var t,
        n = se.get(e);
      return n != null
        ? n
        : (t = le.get(e)) == null
          ? void 0
          : t.relayConnectionInfo;
    }
    function at(e) {
      e.connectionTimeout != null &&
        (window.clearTimeout(e.connectionTimeout),
        (e.connectionTimeout = null));
    }
    function it(e, t, n) {
      var a,
        i = se.has(t);
      if (
        (at(e),
        (a = o(
          "WAWebVoipWebTransportDataChannelThreadManager",
        ).getWebTransportDataChannelThread()) == null || a.close(t),
        (e.state = o("WAWebVoipRelayConnectionUtils").ConnectionState.Failed),
        !pe)
      ) {
        r("WAWebODS").incr("web.call.webtransport.connect.failed");
        var l = e.clusterDomain;
        l != null &&
          o("WAWebVoipTsLogger").logWebtransportConnectionFailed(
            "https://" + l + "/webtransport",
          );
      }
      var s = e.clusterDomain;
      s != null && ce.get(s) === t && ce.delete(s);
      var u = le.get(t) === e;
      (u && (le.delete(t), Wt(t)), i && u && ((Ce = n), tt(n)));
    }
    var lt = /^wt\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.fna\.whatsapp\.net$/i;
    function st(e) {
      var t = e.authToken,
        n = e.clusterDomain,
        r = e.token;
      if (n == null || !ut(n))
        return (
          o("WALogger")
            .ERROR(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] Invalid clusterDomain: ",
                  "",
                ])),
              n != null ? n : "null",
            )
            .sendLogs("webtransport-invalid-cluster-domain"),
          null
        );
      var a = "https://" + n + "/webtransport",
        i = new URLSearchParams();
      return (
        i.set("token", r),
        t != null && i.set("auth", t),
        a + "?" + i.toString()
      );
    }
    function ut(e) {
      return e.endsWith(".whatsapp.com") || lt.test(e);
    }
    function ct(e) {
      Ve ||
        e == null ||
        !lt.test(e) ||
        ((Ve = !0),
        o("WAWebCoreActionsODS").logCallWebtransportFnaRelayTrafficSent());
    }
    function dt(e) {
      var t = le.get(e.connectionId);
      if (t != null) {
        if (e.event === "first_stun_datagram_sent") {
          se.has(e.connectionId) && e.relayGeneration === ue && vn();
          return;
        }
        if (e.event === "first_relay_datagram_sent") {
          se.has(e.connectionId) &&
            e.relayGeneration === ue &&
            (o("WAWebVoipWebTransportCallSummary").recordWtRelayTrafficSent(),
            ct(t.clusterDomain));
          return;
        }
        if (e.event === "first_datagram") {
          (Ft(e.connectionId),
            se.has(e.connectionId) &&
              e.relayGeneration === ue &&
              !qe &&
              ((qe = !0),
              ze(),
              Ge(),
              !Re && !Ue && ((Ue = !0), Se == null || Se())));
          return;
        }
        if (e.stats != null) {
          var n, r, a, i, l, s;
          ((t.stats.sentPackets = e.stats.sentPackets),
            (t.stats.sentBytes = e.stats.sentBytes),
            (t.stats.receivedPackets = e.stats.receivedPackets),
            (t.stats.receivedBytes = e.stats.receivedBytes),
            (t.stats.droppedPackets = e.stats.droppedPackets),
            (t.workerOversizedMediaPackets =
              (n = e.stats.oversizedMediaPackets) != null ? n : 0),
            (t.workerOversizedStunPackets =
              (r = e.stats.oversizedStunPackets) != null ? r : 0),
            (t.workerOversizedStunBeforeFirstStun =
              (a = e.stats.oversizedStunBeforeFirstStun) != null ? a : 0),
            (t.workerNativeRingPackets =
              (i = e.stats.nativeRingPackets) != null ? i : 0),
            (t.workerNativeRingDroppedPackets =
              (l = e.stats.nativeRingDroppedPackets) != null ? l : 0),
            (t.workerMaxDatagramSize =
              (s = e.stats.maxDatagramSize) != null ? s : null),
            (t.workerStats = e.stats));
        }
        var u = t.clusterDomain;
        (u != null && ce.get(u) === e.connectionId && ce.delete(u), mt(e, t));
      }
    }
    function mt(e, t) {
      if ((Wt(e.connectionId), Tt(e, t), !Lt(e, t))) {
        if (e.event === "closed") {
          pt(e, t);
          return;
        }
        if (e.event === "error") {
          var n,
            r,
            a =
              t.state ===
              o("WAWebVoipRelayConnectionUtils").ConnectionState.Open;
          if (
            ((t.state = o(
              "WAWebVoipRelayConnectionUtils",
            ).ConnectionState.Failed),
            o("WALogger").WARN(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] Worker connection failed for ",
                  ": ",
                  "",
                ])),
              e.connectionId,
              (n = (r = e.error) == null ? void 0 : r.message) != null
                ? n
                : "unknown",
            ),
            a &&
              se.has(e.connectionId) &&
              Gt(o("WAWebVoipLocalCallStateStore").getLocalCallState()))
          ) {
            var i, l, s;
            o(
              "WAWebVoipWebTransportSessionEndODS",
            ).logCallWebtransportSessionEnd(
              o(
                "WAWebVoipWebTransportSessionEndODS",
              ).classifyWebtransportSessionEnd(
                (i = e.error) == null ? void 0 : i.source,
                (l = e.error) == null ? void 0 : l.message,
              ),
              (s = e.error) == null ? void 0 : s.sinceLastDatagramMs,
            );
          }
          se.has(e.connectionId) ? _t(e, a) : fn(e.connectionId);
        }
      }
    }
    function pt(e, t) {
      var n =
        t.state === o("WAWebVoipRelayConnectionUtils").ConnectionState.Open;
      if (
        ((t.state = o("WAWebVoipRelayConnectionUtils").ConnectionState.Closed),
        o("WALogger").LOG(
          L ||
            (L = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] Worker connection closed for ",
              "",
            ])),
          e.connectionId,
        ),
        t.cleanupRequested)
      ) {
        fn(e.connectionId);
        return;
      }
      se.has(e.connectionId) &&
        Et(e, n, "closed_by_relay") === "limit_reached" &&
        Mt(
          e,
          t,
          o("WAWebVoipWebTransportCallSummary").WtFallbackReason.SessionError,
        );
    }
    function _t(e, t) {
      var n,
        r,
        a,
        i = o(
          "WAWebVoipWebTransportSessionEndODS",
        ).classifyWebtransportSessionEnd(
          (n = e.error) == null ? void 0 : n.source,
          (r = e.error) == null ? void 0 : r.message,
        );
      if (Et(e, t, i) !== "reconnected") {
        var l = zt((a = e.error) == null ? void 0 : a.source);
        ((Ce = l), tt(l));
      }
    }
    var ft = 18241,
      gt = 2,
      ht = 10,
      yt = 2e3,
      Ct = new Map(),
      bt = new Map(),
      vt = 0,
      St = new Map();
    function Rt(e) {
      return e.closeCode !== ft || !se.has(e.connectionId)
        ? !1
        : (o(
            "WAWebVoipWebTransportSessionEndODS",
          ).logCallWebtransportSessionEndRelayDraining(),
          !0);
    }
    function Lt(e, t) {
      if (!Rt(e) || t.cleanupRequested) return !1;
      var n = ot(e.connectionId);
      return n == null ||
        !o("WAWebVoipGatingUtils").isWebTransportReconnectOnRelayDrainEnabled()
        ? !1
        : Ut()
          ? Vt(e.connectionId)
            ? (Ht(e, t),
              o("WALogger").LOG(
                E ||
                  (E = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [WebTransportConnectionManager] Relay ",
                    " is draining, reconnecting",
                  ])),
                e.connectionId,
              ),
              St.delete(e.connectionId),
              Pt(e.connectionId, n),
              o(
                "WAWebVoipWebTransportSessionEndODS",
              ).logCallWebtransportRelayDrainReconnect("started"),
              !0)
            : (o(
                "WAWebVoipWebTransportSessionEndODS",
              ).logCallWebtransportRelayDrainReconnect("limit_reached"),
              Nt(e, t))
          : Mt(
              e,
              t,
              o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                .SessionError,
            );
    }
    function Et(e, t, n) {
      if (
        !t ||
        e.closeCode === ft ||
        !Gt(o("WAWebVoipLocalCallStateStore").getLocalCallState()) ||
        Bt(e.connectionId)
      )
        return "not_eligible";
      var r = ot(e.connectionId);
      return r == null ||
        !Ut() ||
        !o("WAWebVoipGatingUtils").isWebTransportReconnectOnSessionLossEnabled()
        ? "not_eligible"
        : Vt(e.connectionId)
          ? (o("WALogger").LOG(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] Relay ",
                  " session ended (",
                  "), reconnecting",
                ])),
              e.connectionId,
              n,
            ),
            kt(e.connectionId, n, r),
            "reconnected")
          : (o(
              "WAWebVoipWebTransportSessionEndODS",
            ).logCallWebtransportSessionLossReconnect("limit_reached", n),
            "limit_reached");
    }
    function kt(e, t, n) {
      (St.set(e, { category: t, startedAtMs: Date.now() }),
        Pt(e, n),
        o(
          "WAWebVoipWebTransportSessionEndODS",
        ).logCallWebtransportSessionLossReconnect("started", t),
        navigator.onLine === !1 &&
          o(
            "WAWebVoipWebTransportSessionEndODS",
          ).logCallWebtransportSessionLossReconnectStartedOffline());
    }
    function It(e, t) {
      var n = Dt(e);
      n == null ||
        t === "aborted" ||
        (o(
          "WAWebVoipWebTransportSessionEndODS",
        ).logCallWebtransportSessionLossReconnectConnectFailed(t),
        $t(e, n.startedAtMs, t));
    }
    function Tt(e, t) {
      if (!(e.event !== "closed" && e.event !== "error")) {
        var n = Dt(e.connectionId),
          r = xt(e, t);
        n == null ||
          r == null ||
          (o(
            "WAWebVoipWebTransportSessionEndODS",
          ).logCallWebtransportSessionLossReconnectEnded(r),
          $t(e.connectionId, n.startedAtMs, r));
      }
    }
    function Dt(e) {
      var t = St.get(e);
      return (St.delete(e), pe ? null : t);
    }
    function xt(e, t) {
      if (e.closeCode === ft || t.cleanupRequested) return null;
      var n = e.event === "closed";
      return t.state ===
        o("WAWebVoipRelayConnectionUtils").ConnectionState.Connecting
        ? n
          ? "connecting_closed"
          : "connecting_error"
        : t.state === o("WAWebVoipRelayConnectionUtils").ConnectionState.Open
          ? n
            ? "open_closed"
            : "open_error"
          : null;
    }
    function $t(e, t, n) {
      var r = Date.now() - t,
        a = navigator.onLine === !1;
      (o("WALogger").WARN(
        I ||
          (I = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [WebTransportConnectionManager] Session loss reconnect to ",
            " failed (",
            ") after ",
            "ms, offline=",
            "",
          ])),
        e,
        n,
        r,
        String(a),
      ),
        o(
          "WAWebVoipWebTransportSessionEndODS",
        ).logCallWebtransportSessionLossReconnectFailure(r, a));
    }
    function Pt(e, t) {
      var n;
      (bt.set(e, ((n = bt.get(e)) != null ? n : 0) + 1),
        vt++,
        fn(e),
        wt(e),
        dn(t));
    }
    function Nt(e, t) {
      var n, r;
      return e.event !== "error"
        ? Mt(
            e,
            t,
            o("WAWebVoipWebTransportCallSummary").WtFallbackReason
              .RelayDrainReconnectLimit,
          )
        : (Ht(e, t),
          (t.state = o("WAWebVoipRelayConnectionUtils").ConnectionState.Failed),
          o("WALogger").WARN(
            T ||
              (T = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Worker connection failed for ",
                ": ",
                "",
              ])),
            e.connectionId,
            (n = (r = e.error) == null ? void 0 : r.message) != null
              ? n
              : "unknown",
          ),
          (Ce = o("WAWebVoipWebTransportCallSummary").WtFallbackReason
            .RelayDrainReconnectLimit),
          tt(
            o("WAWebVoipWebTransportCallSummary").WtFallbackReason
              .RelayDrainReconnectLimit,
          ),
          !0);
    }
    function Mt(e, t, n) {
      return e.event !== "closed"
        ? !1
        : ((t.state = o(
            "WAWebVoipRelayConnectionUtils",
          ).ConnectionState.Failed),
          (Ce = n),
          tt(n));
    }
    function wt(e) {
      (Wt(e),
        qe &&
          Ct.set(e, {
            startedAtMs: Date.now(),
            timeoutId: window.setTimeout(function () {
              return At(e);
            }, yt),
          }));
    }
    function At(e) {
      var t;
      if ((Ct.delete(e), !!se.has(e))) {
        if (Bt(e)) {
          o("WALogger").LOG(
            D ||
              (D = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Drain reconnect to ",
                " got no datagram, but another relay is open",
              ])),
            e,
          );
          return;
        }
        o("WALogger").LOG(
          x ||
            (x = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] Drain reconnect to ",
              " got no datagram in ",
              "ms",
            ])),
          e,
          yt,
        );
        var n =
          ((t = le.get(e)) == null ? void 0 : t.state) ===
          o("WAWebVoipRelayConnectionUtils").ConnectionState.Connecting;
        tt(
          o("WAWebVoipWebTransportCallSummary").WtFallbackReason
            .RelayDrainReconnectTimeout,
          !0,
          function () {
            (Ot(e, "deadline_fallback"),
              n &&
                o(
                  "WAWebVoipWebTransportCallSummary",
                ).recordWtRelayAttemptComplete(
                  e,
                  o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Timeout,
                  "handshake_timeout",
                ));
          },
        );
      }
    }
    function Ft(e) {
      var t = Ct.get(e);
      (t == null && St.has(e) && Ot(e, "healthy"),
        t != null &&
          (Ot(e, "healthy"),
          o("WALogger").LOG(
            $ ||
              ($ = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Drain reconnect to ",
                " got its first datagram after ",
                "ms",
              ])),
            e,
            Date.now() - t.startedAtMs,
          )),
        Wt(e),
        bt.delete(e));
    }
    function Ot(e, t) {
      var n = St.get(e);
      if ((St.delete(e), n == null)) {
        o(
          "WAWebVoipWebTransportSessionEndODS",
        ).logCallWebtransportRelayDrainReconnect(t);
        return;
      }
      o(
        "WAWebVoipWebTransportSessionEndODS",
      ).logCallWebtransportSessionLossReconnect(t, n.category);
    }
    function Bt(e) {
      for (var t of le) {
        var n = t[0],
          r = t[1];
        if (
          n !== e &&
          !Ct.has(n) &&
          se.has(n) &&
          r.state === o("WAWebVoipRelayConnectionUtils").ConnectionState.Open
        )
          return !0;
      }
      return !1;
    }
    function Wt(e) {
      var t = Ct.get(e);
      t != null && (window.clearTimeout(t.timeoutId), Ct.delete(e));
    }
    function qt() {
      for (var e of Ct.values()) window.clearTimeout(e.timeoutId);
      Ct.clear();
    }
    function Ut() {
      return (
        !pe &&
        !Re &&
        !o("WAWebVoipCallStateUtils").isCallTerminal(
          o("WAWebVoipLocalCallStateStore").getLocalCallState(),
        )
      );
    }
    function Vt(e) {
      var t;
      return ((t = bt.get(e)) != null ? t : 0) < gt && vt < ht;
    }
    function Ht(e, t) {
      if (
        e.event === "error" &&
        t.state === o("WAWebVoipRelayConnectionUtils").ConnectionState.Open &&
        Gt(o("WAWebVoipLocalCallStateStore").getLocalCallState())
      ) {
        var n, r, a;
        o("WAWebVoipWebTransportSessionEndODS").logCallWebtransportSessionEnd(
          o(
            "WAWebVoipWebTransportSessionEndODS",
          ).classifyWebtransportSessionEnd(
            (n = e.error) == null ? void 0 : n.source,
            (r = e.error) == null ? void 0 : r.message,
          ),
          (a = e.error) == null ? void 0 : a.sinceLastDatagramMs,
        );
      }
    }
    function Gt(e) {
      return (
        e === o("WAWebVoipWaCallEnums").CallState.CallActive ||
        e === o("WAWebVoipWaCallEnums").CallState.ConnectedLonely
      );
    }
    function zt(e) {
      return e === "session"
        ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason.SessionError
        : e === "stream"
          ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason.StreamError
          : o("WAWebVoipWebTransportCallSummary").WtFallbackReason.WorkerError;
    }
    var jt = "WebTransport connect aborted";
    function Kt(e) {
      var t = function (n) {
          if (e != null && typeof e == "object" && n in e) return e[n];
        },
        n = t("name"),
        r = t("message"),
        o = t("stack"),
        a = t("source"),
        i = t("streamErrorCode"),
        l = i != null;
      return {
        errorName: n != null ? String(n) : "unknown",
        errorMessage: r != null ? String(r) : String(e),
        errorStack: o != null ? String(o) : "no-stack",
        wtSource: a != null ? String(a) : "n/a",
        wtStreamErrorCode: l ? String(i) : "n/a",
        wtHasStreamErrorCode: l,
      };
    }
    function Qt(e, t) {
      var n = e.errorMessage,
        r = e.errorName,
        o = e.wtHasStreamErrorCode,
        a = e.wtSource;
      return r === "NotSupportedError"
        ? "invalid_config"
        : r !== "WebTransportError" && n === jt
          ? "aborted"
          : r === "WebTransportError" && a === "session"
            ? !o && t >= 3e3 && t <= 6e3
              ? "handshake_timeout"
              : t >= 0 && t < 100
                ? "immediate_reject"
                : "session_error"
            : r === "WebTransportError" && a === "stream"
              ? "stream_error"
              : "unknown";
    }
    function Xt(e, t, n) {
      var r = t != null && t > 0 ? Date.now() - t : -1,
        o = Kt(e),
        a = o.errorMessage,
        i = o.errorName,
        l = o.errorStack,
        s = o.wtSource,
        u = o.wtStreamErrorCode;
      return {
        errorName: i,
        errorMessage: a,
        errorStack: l,
        wtSource: s,
        wtStreamErrorCode: u,
        elapsedMs: r,
        transportState: n ? "constructed" : "null",
        likelyCause: Qt(o, r),
      };
    }
    var Yt = 512,
      Jt = 64;
    function Zt(e, t) {
      return e > 0 ? e : t;
    }
    function en() {
      return {
        rejectOversizedDatagrams: cn(),
        incomingMaxBufferedDatagrams: Zt(r("justknobx")._("6438"), Yt),
        outgoingMaxBufferedDatagrams: Zt(r("justknobx")._("6439"), Jt),
        outgoingMaxAgeMs: Math.max(0, r("justknobx")._("6440")),
        nativeSendRing: un(),
        awaitSessionCloseCode: !0,
      };
    }
    var tn = null,
      nn = null;
    function rn() {
      if (!(tn != null || nn != null)) {
        var e =
          o("WAWebBackendApi").frontendSendAndReceive("initializeVoipWasm");
        ((nn = e),
          e
            .then(function (t) {
              nn === e && ((tn = t), (nn = null));
            })
            .catch(function (t) {
              (nn === e && (nn = null),
                o("WALogger").WARN(
                  P ||
                    (P = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [WebTransportConnectionManager] native send ring module unavailable: ",
                      "",
                    ])),
                  r("getErrorSafe")(t).message,
                ));
            }));
      }
    }
    function on(e, t, n) {
      if (e.nativeSendRing !== !0 || n == null) return e;
      var r = Array.from(se.values())
        .filter(function (e) {
          return e.clusterDomain === n && e.id !== t;
        })
        .map(function (e) {
          return { ip: e.ip, port: e.port };
        });
      return r.length > 0
        ? babelHelpers.extends({}, e, { nativeSendRingAliases: r })
        : e;
    }
    function an() {
      var e = tn,
        t = nn;
      ((tn = null),
        (nn = null),
        e != null ? ln(e) : t != null && t.then(ln, r("WAWebNoop")));
    }
    function ln(e) {
      try {
        e.shutdownAnyWebTransportRingBuffer == null ||
          e.shutdownAnyWebTransportRingBuffer();
      } catch (e) {
        o("WALogger").WARN(
          N ||
            (N = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] native send ring shutdown failed: ",
              "",
            ])),
          r("getErrorSafe")(e).message,
        );
      }
    }
    function sn(e) {
      return e.workerNativeRingPackets === 0 &&
        e.workerNativeRingDroppedPackets === 0
        ? ""
        : ",nativeRingPackets=" +
            String(e.workerNativeRingPackets) +
            ",nativeRingDroppedPackets=" +
            String(e.workerNativeRingDroppedPackets);
    }
    function un() {
      try {
        return r("justknobx")._("6832");
      } catch (e) {
        return (
          o("WALogger").WARN(
            M ||
              (M = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] native-send-ring JK unavailable, using fallback=false: ",
                "",
              ])),
            r("getErrorSafe")(e).message,
          ),
          !1
        );
      }
    }
    function cn() {
      try {
        return r("justknobx")._("3387");
      } catch (e) {
        return (
          o("WALogger").WARN(
            w ||
              (w = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] oversized-datagram JK unavailable, using fallback=true: ",
                "",
              ])),
            r("getErrorSafe")(e).message,
          ),
          !0
        );
      }
    }
    async function dn(e) {
      var t = e.id,
        n = e.clusterDomain;
      if (!(n != null && ce.has(n))) {
        (n != null && ce.set(n, t),
          o("WALogger").LOG(
            A ||
              (A = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Connecting to ",
                "",
              ])),
            t,
          ),
          r("WAWebODS").incr("web.call.webtransport.connect.attempted"),
          n != null &&
            o("WAWebVoipTsLogger").logWebtransportConnectionStart(
              "https://" + n + "/webtransport",
            ));
        var a = le.get(t);
        (a == null && ((a = rt(t, e)), le.set(t, a)),
          (a.state = o(
            "WAWebVoipRelayConnectionUtils",
          ).ConnectionState.Connecting),
          (a.connectionStartTime = Date.now()),
          o("WAWebVoipWebTransportCallSummary").recordWtRelayAttemptStart(t),
          (a.connectionTimeout = window.setTimeout(function () {
            a != null &&
              a.state ===
                o("WAWebVoipRelayConnectionUtils").ConnectionState.Connecting &&
              (o("WALogger").WARN(
                F ||
                  (F = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [WebTransportConnectionManager] Connection timeout for ",
                    "",
                  ])),
                t,
              ),
              pe ||
                o(
                  "WAWebCoreActionsODS",
                ).logCallWebtransportConnectFailByCategory(
                  "connection_timeout",
                ),
              It(t, "connection_timeout"),
              o(
                "WAWebVoipWebTransportCallSummary",
              ).recordWtRelayAttemptComplete(
                t,
                o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Timeout,
                "connection_timeout",
              ),
              it(
                a,
                t,
                o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                  .ConnectionTimeout,
              ));
          }, o("WAWebVoipRelayConnectionUtils").CONNECTION_TIMEOUT_MS)));
        try {
          var i = st(e);
          if (i == null) {
            (pe ||
              o("WAWebCoreActionsODS").logCallWebtransportConnectFailByCategory(
                "invalid_config",
              ),
              It(t, "invalid_config"),
              o(
                "WAWebVoipWebTransportCallSummary",
              ).recordWtRelayAttemptComplete(
                t,
                o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Failed,
                "invalid_config",
              ),
              it(
                a,
                t,
                o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                  .InvalidConfig,
              ));
            return;
          }
          var l = await o(
              "WAWebVoipWebTransportDataChannelThreadManager",
            ).initWebTransportDataChannelWorker("wt_connect"),
            s = o(
              "WAWebVoipWebTransportDataChannelThreadManager",
            ).getWebTransportDataChannelThread();
          if (mn(t, a)) return;
          if (!l || s == null) {
            var u = r("err")("WebTransport worker is unavailable");
            throw ((u.name = "NotSupportedError"), u);
          }
          (s.registerStateHandler(dt), (a.workerConnectionCreated = !0));
          var c = en();
          (c.nativeSendRing === !0 && rn(),
            await s.connect(t, i, e.ip, e.port, ue, on(c, t, n)));
          var d = le.get(t);
          if (
            d == null ||
            d !== a ||
            d.state !==
              o("WAWebVoipRelayConnectionUtils").ConnectionState.Connecting ||
            d.cleanupRequested ||
            Re
          ) {
            (o("WALogger").WARN(
              O ||
                (O = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] Connection ",
                  " was cleaned up during establishment, closing worker connection",
                ])),
              t,
            ),
              Re ||
                o(
                  "WAWebVoipWebTransportCallSummary",
                ).recordWtRelayAttemptComplete(
                  t,
                  o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Aborted,
                  "cleaned_up",
                ),
              Re && d === a && !a.cleanupRequested && fn(t),
              s.close(t));
            return;
          }
          (at(a),
            (a.state = o("WAWebVoipRelayConnectionUtils").ConnectionState.Open),
            (a.stats.connectionReadyTime = Date.now()),
            se.has(t) && ((Ce = null), ze()),
            o("WAWebVoipWebTransportCallSummary").recordWtRelayAttemptComplete(
              t,
              o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Opened,
              null,
            ),
            o("WAWebVoipRelayReachability").noteRelayOpened("webtransport"),
            o("WALogger").LOG(
              B ||
                (B = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] Connection opened for ",
                  "",
                ])),
              t,
            ),
            r("WAWebODS").incr("web.call.webtransport.connect.succeeded"));
          var m = a.clusterDomain;
          (m != null &&
            o("WAWebVoipTsLogger").logWebtransportConnectionComplete(
              "https://" + m + "/webtransport",
            ),
            _n(t));
        } catch (e) {
          var p,
            _ = Xt(e, a.connectionStartTime, a.workerConnectionCreated);
          if (le.get(t) !== a && _.likelyCause === "aborted") return;
          (o("WAWebVoipWebTransportCallSummary").recordWtRelayAttemptComplete(
            t,
            (p = be[_.likelyCause]) != null
              ? p
              : o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Failed,
            _.likelyCause,
          ),
            pe ||
              o("WAWebCoreActionsODS").logCallWebtransportConnectFailByCategory(
                _.likelyCause,
              ),
            It(t, _.likelyCause));
          var f = o("WALogger").ERROR(
            W ||
              (W = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Failed to connect to ",
                " after ",
                "ms: likelyCause=",
                " name=",
                " message=",
                " wtSource=",
                " wtStreamErrorCode=",
                " transport=",
                " stack=",
                "",
              ])),
            t,
            _.elapsedMs,
            _.likelyCause,
            _.errorName,
            _.errorMessage,
            _.wtSource,
            _.wtStreamErrorCode,
            _.transportState,
            _.errorStack,
          );
          (!o("WAWebVoipCallStateUtils").isCallTerminal(
            o("WAWebVoipLocalCallStateStore").getLocalCallState(),
          ) &&
            !Je() &&
            _.likelyCause !== "aborted" &&
            f.sendLogs("webtransport-connect-fail"),
            it(a, t, pn(_.likelyCause)));
        }
      }
    }
    function mn(e, t) {
      return le.get(e) !== t || t.cleanupRequested;
    }
    function pn(e) {
      return e === "aborted"
        ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason.Aborted
        : e === "connection_timeout"
          ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason
              .ConnectionTimeout
          : e === "handshake_timeout"
            ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                .HandshakeTimeout
            : e === "immediate_reject"
              ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                  .ImmediateReject
              : e === "invalid_config"
                ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                    .InvalidConfig
                : e === "session_error"
                  ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                      .SessionError
                  : e === "stream_error"
                    ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                        .StreamError
                    : e === "unknown"
                      ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                          .Unknown
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              e,
                          );
                        })();
    }
    function _n(e) {
      var t = le.get(e);
      if (
        !(
          t == null ||
          t.state !== o("WAWebVoipRelayConnectionUtils").ConnectionState.Open
        )
      )
        for (
          var n = o(
              "WAWebVoipWebTransportDataChannelThreadManager",
            ).getWebTransportDataChannelThread(),
            r = o("WAWebVoipRelayConnectionUtils").shiftPacket(t.packetBuffer);
          r != null;
        )
          ((n == null || !n.send(e, r)) && t.localDroppedPackets++,
            (r = o("WAWebVoipRelayConnectionUtils").shiftPacket(
              t.packetBuffer,
            )));
    }
    function fn(e) {
      var t = le.get(e);
      if (t != null) {
        (at(t),
          o("WAWebVoipRelayConnectionUtils").clearPacketBuffer(t.packetBuffer),
          o("WALogger").LOG(
            q ||
              (q = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Connection ",
                " stats - sent: ",
                " (",
                " bytes), received: ",
                " (",
                " bytes), dropped: ",
                "",
              ])),
            e,
            t.stats.sentPackets,
            t.stats.sentBytes,
            t.stats.receivedPackets,
            t.stats.receivedBytes,
            gn(t),
          ),
          t.workerMaxDatagramSize != null &&
            o("WAWebCoreActionsODS").logCallWebtransportMaxDatagramSize(
              t.workerMaxDatagramSize,
            ),
          o("WAWebCoreActionsODS").logCallWebtransportOversizedDatagrams(
            t.workerOversizedMediaPackets,
            t.workerOversizedStunPackets,
            t.workerOversizedStunBeforeFirstStun,
          ),
          o("WAWebVoipWebTransportDlProbeODS").logCallWebtransportDlProbe(
            t.workerStats,
          ));
        var n = t.clusterDomain;
        (n != null && ce.get(n) === e && ce.delete(n), le.delete(e), Wt(e));
      }
    }
    function gn(e) {
      return e.stats.droppedPackets + e.localDroppedPackets;
    }
    function hn(e, t) {
      var n = e.stats.droppedPackets,
        r = o("WAWebVoipRelayConnectionUtils").bufferPacket(
          e.packetBuffer,
          t,
          e.stats,
        ),
        a = e.stats.droppedPackets - n;
      return (
        a > 0 && ((e.stats.droppedPackets = n), (e.localDroppedPackets += a)),
        r
      );
    }
    function yn(e) {
      var t = le.get(e);
      if (!(t == null || t.cleanupRequested)) {
        (o("WALogger").LOG(
          U ||
            (U = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] Cleaning up connection ",
              "",
            ])),
          e,
        ),
          at(t),
          o("WAWebVoipRelayConnectionUtils").clearPacketBuffer(t.packetBuffer));
        var n = o(
          "WAWebVoipWebTransportDataChannelThreadManager",
        ).getWebTransportDataChannelThread();
        if (
          t.workerConnectionCreated &&
          t.state !==
            o("WAWebVoipRelayConnectionUtils").ConnectionState.Closed &&
          t.state !==
            o("WAWebVoipRelayConnectionUtils").ConnectionState.Failed &&
          n != null
        ) {
          ((t.cleanupRequested = !0), n.close(e));
          return;
        }
        fn(e);
      }
    }
    async function Cn(e, t, n) {
      if (!pe) {
        var r = o("WAWebVoipRelayConnectionUtils").getConnectionIdentifier(
            t,
            n,
          ),
          a = le.get(r),
          i = ot(r);
        if (a == null) {
          if (i == null) {
            if (Sn(r, e)) return;
            bn(e, "no_relay_info");
            var l = Array.from(se.keys()).join(",");
            o("WALogger").LOG(
              V ||
                (V = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] No relay info for ",
                  ", skipping send (pruned candidate). knownRelays=[",
                  "]",
                ])),
              r,
              l,
            );
            return;
          }
          var s = i.clusterDomain,
            u = s != null ? ce.get(s) : void 0,
            c = u != null ? le.get(u) : void 0;
          c != null ? (a = c) : ((a = rt(r, i)), le.set(r, a));
        }
        a.stats.firstSendRequestTime === 0 &&
          (a.stats.firstSendRequestTime = Date.now());
        var d =
          o("WAWebVoipRelayConnectionUtils").inspectPacketType(e) !==
          o("WAWebVoipRelayConnectionUtils").PacketType.NonSTUN;
        if (
          (d &&
            se.has(r) &&
            a.state !==
              o("WAWebVoipRelayConnectionUtils").ConnectionState.Open &&
            !o("WAWebVoipGatingUtils").isWebTransportFastSetupEnabled() &&
            vn(),
          a.state === o("WAWebVoipRelayConnectionUtils").ConnectionState.Open)
        ) {
          var m,
            p =
              (m = o(
                "WAWebVoipWebTransportDataChannelThreadManager",
              ).getWebTransportDataChannelThread()) == null
                ? void 0
                : m.send(
                    a.id,
                    o("WAWebVoipRelayConnectionUtils").copyArrayBuffer(e),
                  );
          p !== !0 && a.localDroppedPackets++;
          return;
        }
        if (In(d, a)) {
          bn(e, "dropped");
          return;
        }
        var _ = hn(a, o("WAWebVoipRelayConnectionUtils").copyArrayBuffer(e));
        (_
          ? bn(e, "buffered")
          : (bn(e, "dropped"),
            o("WALogger").WARN(
              H ||
                (H = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] Dropping packet for ",
                  ": size ",
                  " exceeds max buffer size",
                ])),
              r,
              e.byteLength,
            )),
          (a.state ===
            o("WAWebVoipRelayConnectionUtils").ConnectionState.None ||
            a.state ===
              o("WAWebVoipRelayConnectionUtils").ConnectionState.Closed) &&
            i != null &&
            se.has(r) &&
            dn(i));
      }
    }
    function bn(e, t) {
      o("WAWebVoipRelayConnectionUtils").inspectPacketType(e) ===
        o("WAWebVoipRelayConnectionUtils").PacketType.STUN_STATEFUL_PING &&
        o(
          "WAWebVoipWebTransportDlProbeODS",
        ).logCallWebtransportStatefulPingBeforeOpen(t);
    }
    function vn() {
      he || ((he = !0), He());
    }
    function Sn(e, t) {
      return se.size > 0 ||
        !o("WAWebVoipGatingUtils").isWebTransportFastSetupEnabled() ||
        o("WAWebVoipRelayConnectionUtils").inspectPacketType(t) ===
          o("WAWebVoipRelayConnectionUtils").PacketType.NonSTUN
        ? !1
        : Rn(e, t);
    }
    function Rn(e, t) {
      if (oe >= Z || ae + t.byteLength > ee) return !1;
      var n = ne.get(e),
        r = n == null;
      if (n == null) {
        if (ne.size >= J) return !1;
        ((n = o("WAWebVoipRelayConnectionUtils").createPacketBuffer()),
          ne.set(e, n));
      }
      var a = n.packets.length,
        i = n.bufferedBytes,
        l = re.droppedPackets;
      return o("WAWebVoipRelayConnectionUtils").bufferPacket(
        n,
        o("WAWebVoipRelayConnectionUtils").copyArrayBuffer(t),
        re,
      )
        ? (re.droppedPackets > l &&
            o("WALogger").WARN(
              z ||
                (z = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] Dropped oldest early STUN packet at per-relay limit",
                ])),
            ),
          (oe += n.packets.length - a),
          (ae += n.bufferedBytes - i),
          ie == null && (ie = window.setTimeout(Ln, te)),
          !0)
        : (r && ne.delete(e),
          o("WALogger").WARN(
            G ||
              (G = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Dropped oversized early STUN packet",
              ])),
          ),
          !1);
    }
    function Ln() {
      (ie != null && (window.clearTimeout(ie), (ie = null)),
        ne.clear(),
        (re = o("WAWebVoipRelayConnectionUtils").createEmptyConnectionStats()),
        (oe = 0),
        (ae = 0));
    }
    function En() {
      for (var e of ne) {
        var t = e[0],
          n = e[1],
          r = se.get(t);
        if (r != null) {
          ((oe -= n.packets.length), (ae -= n.bufferedBytes));
          for (
            var a = o("WAWebVoipRelayConnectionUtils").shiftPacket(n);
            a != null;
          )
            (Cn(a, r.ip, r.port),
              (a = o("WAWebVoipRelayConnectionUtils").shiftPacket(n)));
          ne.delete(t);
        }
      }
      ne.size === 0 && ie != null && (window.clearTimeout(ie), (ie = null));
    }
    function kn() {
      var e = !1;
      _e = !0;
      try {
        for (var t of se.values()) {
          var n = t.clusterDomain,
            r = n != null && ut(n) ? n : null,
            o = n != null ? n : t.id;
          de.has(o) ||
            (r != null && me.size >= Y) ||
            (de.add(o), r != null && me.add(r), (e = !0), dn(t));
        }
      } finally {
        _e = !1;
      }
      var a = Ce;
      !e || a == null || Je() || Ze() || tt(a);
    }
    function In(e, t) {
      return t.state ===
        o("WAWebVoipRelayConnectionUtils").ConnectionState.Failed
        ? (e &&
            tt(
              o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                .SendOnFailedConnection,
            ),
          t.localDroppedPackets++,
          !0)
        : e
          ? !1
          : (t.localDroppedPackets++, !0);
    }
    function Tn(e) {
      var t;
      (o("WALogger").LOG(
        j ||
          (j = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [WebTransportConnectionManager] Received relay list update",
          ])),
      ),
        (Ee = e));
      var n = o("WAWebVoipRelayConnectionUtils").extractRelayConnectionMap(e);
      Pn(n) && r("WAWebODS").incr("web.call.webtransport.relays.ipv6_only");
      var a = $n(n),
        i = new Set();
      for (var l of a.values()) {
        var s = l.clusterDomain;
        s != null && i.add(s);
      }
      var u = 0;
      for (var c of le) {
        var d = c[0],
          m = c[1],
          p = a.get(d);
        if (p != null) {
          Dn(d, m, p);
          continue;
        }
        if (
          m.state !==
            o("WAWebVoipRelayConnectionUtils").ConnectionState.Failed &&
          m.state !== o("WAWebVoipRelayConnectionUtils").ConnectionState.Closed
        ) {
          var _ = m.clusterDomain;
          if (_ != null && i.has(_)) {
            (ce.get(_) === d && ce.delete(_), yn(d));
            continue;
          }
          u++;
        }
      }
      (ue++,
        (se = a),
        Xe(),
        (t = o(
          "WAWebVoipWebTransportDataChannelThreadManager",
        ).getWebTransportDataChannelThread()) == null ||
          t.resetDatagramHealth(ue),
        o("WAWebVoipCallStateUtils").isCallTerminal(
          o("WAWebVoipLocalCallStateStore").getLocalCallState(),
        )
          ? (ge = !0)
          : Oe());
    }
    function Dn(e, t, n) {
      var r = t.relayConnectionInfo,
        a =
          t.state !==
            o("WAWebVoipRelayConnectionUtils").ConnectionState.Failed &&
          t.state !== o("WAWebVoipRelayConnectionUtils").ConnectionState.Closed;
      if (
        (o("WAWebVoipGatingUtils").isCurrentCallGroup() && a) ||
        (r.token === n.token && r.authToken === n.authToken)
      ) {
        t.relayConnectionInfo = n;
        return;
      }
      xn(e, t);
    }
    function xn(e, t) {
      var n, r;
      o("WALogger").LOG(
        K ||
          (K = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [WebTransportConnectionManager] Reopening ",
            " for new relay tokens",
          ])),
        e,
      );
      var a = (n = t.clusterDomain) != null ? n : e;
      (de.delete(a),
        me.delete(a),
        (t.cleanupRequested = !0),
        (r = o(
          "WAWebVoipWebTransportDataChannelThreadManager",
        ).getWebTransportDataChannelThread()) == null || r.close(e),
        fn(e));
    }
    function $n(e) {
      var t = new Set();
      for (var n of e.values()) n.isIPv6 || t.add(n.relayId);
      var r = new Map();
      for (var o of e) {
        var a = o[0],
          i = o[1];
        (i.isIPv6 && t.has(i.relayId)) || r.set(a, i);
      }
      return r;
    }
    function Pn(e) {
      if (e.size === 0) return !1;
      for (var t of e.values()) if (!t.isIPv6) return !1;
      return !0;
    }
    function Nn() {
      ((fe = !1), ze(), qt(), (pe = !0));
    }
    function Mn() {
      var e = Array.from(le.values()),
        t = [].concat(
          e.filter(function (e) {
            return (
              e.state ===
              o("WAWebVoipRelayConnectionUtils").ConnectionState.Open
            );
          }),
          e.filter(function (e) {
            return (
              e.state !==
              o("WAWebVoipRelayConnectionUtils").ConnectionState.Open
            );
          }),
        ),
        n = t.slice(0, X).map(function (e) {
          var t = e.relayConnectionInfo.name,
            n =
              t +
              "@" +
              e.id +
              "(state=" +
              String(e.state) +
              ",open=" +
              String(
                e.state ===
                  o("WAWebVoipRelayConnectionUtils").ConnectionState.Open,
              ),
            r =
              e.state ===
                o("WAWebVoipRelayConnectionUtils").ConnectionState.Closed ||
              e.state ===
                o("WAWebVoipRelayConnectionUtils").ConnectionState.Failed;
          return r
            ? n +
                ",stats=final,txPackets=" +
                String(e.stats.sentPackets) +
                ",rxPackets=" +
                String(e.stats.receivedPackets) +
                ",droppedPackets=" +
                String(gn(e)) +
                sn(e) +
                ")"
            : n + ",stats=offthread,droppedPackets=" + String(gn(e)) + ")";
        });
      return "total=" + String(e.length) + ";" + (n.join("|") || "none");
    }
    function wn(e) {
      (e === void 0 && (e = !0),
        o("WALogger").LOG(
          Q ||
            (Q = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] Closing all connections",
            ])),
        ));
      for (var t of Array.from(le.keys())) yn(t);
      an();
      var n = o(
        "WAWebVoipWebTransportDataChannelThreadManager",
      ).stopWebTransportDataChannelWorker();
      (n.finally(function () {
        for (var e of le) {
          var t = e[0],
            n = e[1];
          n.cleanupRequested && fn(t);
        }
      }),
        se.clear(),
        (ge = !1),
        de.clear(),
        me.clear(),
        Ln(),
        ce.clear(),
        (Ue = !1),
        Ge(),
        ze(),
        qt(),
        bt.clear(),
        St.clear(),
        pe && (Qe(), (vt = 0), (Re = !1), (Le = !1), (Ve = !1), (Ee = null)),
        e && o("WAWebVoipWebTransportCallSummary").markWtCallSummaryClosed(),
        o("WAWebVoipTsLogger").cleanup(),
        (pe = !1));
    }
    ((l.registerFallbackHandler = ke),
      (l.registerHealthyHandler = Ie),
      (l.resetFallbackStateForNewCall = Te),
      (l.resolvePendingFastSetupForNewCall = Ne),
      (l.handleCallAccepted = Ae),
      (l.handleCallLeftRinging = Fe),
      (l.anyCurrentWtConnectionConnecting = Ze),
      (l.registerPacketHandler = nt),
      (l.sendData = Cn),
      (l.handleRelayListUpdate = Tn),
      (l.prepareForEndCall = Nn),
      (l.getWebTransportRelayDebugSummary = Mn),
      (l.closeAllConnections = wn));
  },
  98,
);
