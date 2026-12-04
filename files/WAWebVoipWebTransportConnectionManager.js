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
    "WAWebVoipTsLogger",
    "WAWebVoipWaCallEnums",
    "WAWebVoipWebTransportCallSummary",
    "WAWebVoipWebTransportDataChannelThreadManager",
    "WAWebVoipWebTransportDlProbeODS",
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
      Q = 8,
      X = 3,
      Y = 8,
      J = 32,
      Z = 32 * 1024,
      ee = 1e3,
      te = new Map(),
      ne = o("WAWebVoipRelayConnectionUtils").createEmptyConnectionStats(),
      re = 0,
      oe = 0,
      ae = null,
      ie = new Map(),
      le = new Map(),
      se = 0,
      ue = new Map(),
      ce = new Set(),
      de = new Set(),
      me = !1,
      pe = !1,
      _e = !1,
      fe = !1,
      ge = !1,
      he = !1,
      ye = null,
      Ce = {
        aborted: o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Aborted,
        handshake_timeout: o("WAWebVoipWebTransportCallSummary").WtRelayOutcome
          .Timeout,
        connection_timeout: o("WAWebVoipWebTransportCallSummary").WtRelayOutcome
          .Timeout,
      },
      be = null,
      ve = null,
      Se = !1,
      Re = !1,
      Le = null;
    function Ee(t) {
      (o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [WebTransportConnectionManager] Fallback handler registered",
          ])),
      ),
        (be = t));
    }
    function ke(e) {
      ve = e;
    }
    function Ie() {
      (Ke(),
        Ge(),
        fe || hn(),
        Te(),
        (_e = !0),
        ce.clear(),
        de.clear(),
        (he = !1),
        (ye = null),
        (Se = !1),
        (qe = !1),
        (Re = !1),
        (Ue = !1),
        Ct.clear(),
        (bt = 0),
        vt.clear(),
        Mt(),
        o("WAWebVoipGatingUtils").resetWebTransportFallbackState());
    }
    function Te() {
      var e = De();
      if (ie.size > e.size) {
        e.size === 0 && Me();
        for (var t of Array.from(ie.keys())) e.has(t) || dn(t);
      }
      (ue.clear(),
        ce.clear(),
        de.clear(),
        fe || (le.clear(), (Le = null)),
        e.size > 0 && $e(e));
    }
    function De() {
      var e = new Set();
      if (!fe) return e;
      for (var t of ie) {
        var n = t[0],
          r = t[1];
        xe(r, le.get(n)) && e.add(n);
      }
      return e;
    }
    function xe(e, t) {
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
    function $e(e) {
      var t;
      for (var n of e) {
        var r,
          a = (r = ie.get(n)) == null ? void 0 : r.clusterDomain;
        a != null && ue.set(a, n);
      }
      (se++,
        (t = o(
          "WAWebVoipWebTransportDataChannelThreadManager",
        ).getWebTransportDataChannelThread()) == null ||
          t.resetDatagramHealth(se));
    }
    function Pe(e) {
      if (fe) {
        if (((fe = !1), !e)) {
          (Ne(), le.clear(), (Le = null), hn());
          return;
        }
        Fe();
      }
    }
    function Ne() {
      if (ie.size !== 0) {
        Me();
        for (var e of Array.from(ie.keys())) dn(e);
        (ue.clear(), Jt());
      }
    }
    function Me() {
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
    function we() {
      if (((he = !0), !Ye())) {
        if (Je()) {
          if (o("WAWebVoipGatingUtils").isWebTransportUntilAcceptEnabled()) {
            je(
              0,
              o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                .NoReadyAfterAcceptTimeout,
            );
            return;
          }
          ze();
          return;
        }
        var e = ye;
        e != null && et(e, !0);
      }
    }
    function Ae(e, t) {
      !o("WAWebVoipCallStateUtils").isCallRinging(e) ||
        o("WAWebVoipCallStateUtils").isCallRinging(t) ||
        o("WAWebVoipCallStateUtils").isCallTerminal(t) ||
        Ye() ||
        !Je() ||
        !o("WAWebVoipGatingUtils").isWebTransportUntilAcceptEnabled() ||
        je(
          0,
          o("WAWebVoipWebTransportCallSummary").WtFallbackReason
            .NoReadyDuringRingingTimeout,
        );
    }
    function Fe() {
      me ||
        !_e ||
        Se ||
        !o("WAWebVoipGatingUtils").isWebTransportFastSetupEnabled() ||
        (Cn(), yn(), ze());
    }
    var Oe = null,
      Be = null,
      We = !1,
      qe = !1,
      Ue = !1;
    function Ve() {
      if (!(We || Oe != null)) {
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
          (Oe = window.setTimeout(function () {
            return Xe(e);
          }, e)));
      }
    }
    function He() {
      Oe != null && (window.clearTimeout(Oe), (Oe = null));
    }
    function Ge() {
      Be != null && (window.clearTimeout(Be), (Be = null));
    }
    function ze() {
      if (
        !(
          !o("WAWebVoipGatingUtils").isWebTransportFastSetupEnabled() ||
          Se ||
          Ye() ||
          !Je() ||
          (o("WAWebVoipCallStateUtils").isCallRinging(
            o("WAWebVoipLocalCallStateStore").getLocalCallState(),
          ) &&
            o("WAWebVoipGatingUtils").isWebTransportUntilAcceptEnabled())
        ) &&
        Be == null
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
          (Be = window.setTimeout(function () {
            ((Be = null),
              je(
                e,
                he
                  ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                      .NoReadyAfterAcceptTimeout
                  : o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                      .NoReadyDuringRingingTimeout,
              ));
          }, e)));
      }
    }
    function je(e, t) {
      if (!Ye()) {
        var n = [];
        for (var r of ie) {
          var a = r[0],
            i = r[1];
          le.has(a) &&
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
          et(t, !0, function () {
            for (var e of n)
              o(
                "WAWebVoipWebTransportCallSummary",
              ).recordWtRelayAttemptComplete(
                e,
                o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Timeout,
                "connection_timeout",
              );
          }));
      }
    }
    function Ke() {
      Qe();
    }
    function Qe() {
      (He(), (We = !1), (ge = !1));
    }
    function Xe(e) {
      Oe = null;
      var t = [];
      for (var n of ie) {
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
        et(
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
    function Ye() {
      for (var e of ie) {
        var t = e[0],
          n = e[1];
        if (
          le.has(t) &&
          n.state === o("WAWebVoipRelayConnectionUtils").ConnectionState.Open
        )
          return !0;
      }
      return !1;
    }
    function Je() {
      for (var e of ie) {
        var t = e[0],
          n = e[1];
        if (
          le.has(t) &&
          n.state ===
            o("WAWebVoipRelayConnectionUtils").ConnectionState.Connecting &&
          !n.cleanupRequested
        )
          return !0;
      }
      return !1;
    }
    function Ze(e) {
      return e
        ? !1
        : pe
          ? (o("WALogger").LOG(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] Skipping fallback: current relay preconnect pass is still starting sibling attempts",
                ])),
            ),
            !0)
          : Ye()
            ? (o("WALogger").LOG(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [WebTransportConnectionManager] Skipping fallback: another current WT connection still open",
                  ])),
              ),
              !0)
            : o("WAWebVoipGatingUtils").isWebTransportFastSetupEnabled() &&
                !We &&
                Je()
              ? (o("WALogger").LOG(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [WebTransportConnectionManager] Skipping fallback: another current WT connection still connecting",
                    ])),
                ),
                !0)
              : !1;
    }
    function et(e, t, n) {
      if ((t === void 0 && (t = !1), me))
        return (
          o("WALogger").LOG(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Skipping fallback: tearing down",
              ])),
          ),
          !1
        );
      if (Se)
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
      if (Ze(t)) return !1;
      var i = be;
      if (i == null)
        return (
          Re ||
            ((Re = !0),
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
      ((Se = !0),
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
        i(Le);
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
    function tt(e) {}
    function nt(e, t) {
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
    function rt(e) {
      var t,
        n = le.get(e);
      return n != null
        ? n
        : (t = ie.get(e)) == null
          ? void 0
          : t.relayConnectionInfo;
    }
    function ot(e) {
      e.connectionTimeout != null &&
        (window.clearTimeout(e.connectionTimeout),
        (e.connectionTimeout = null));
    }
    function at(e, t, n) {
      var a,
        i = le.has(t);
      if (
        (ot(e),
        (a = o(
          "WAWebVoipWebTransportDataChannelThreadManager",
        ).getWebTransportDataChannelThread()) == null || a.close(t),
        (e.state = o("WAWebVoipRelayConnectionUtils").ConnectionState.Failed),
        !me)
      ) {
        r("WAWebODS").incr("web.call.webtransport.connect.failed");
        var l = e.clusterDomain;
        l != null &&
          o("WAWebVoipTsLogger").logWebtransportConnectionFailed(
            "https://" + l + "/webtransport",
          );
      }
      var s = e.clusterDomain;
      s != null && ue.get(s) === t && ue.delete(s);
      var u = ie.get(t) === e;
      (u && (ie.delete(t), Nt(t)), i && u && ((ye = n), et(n)));
    }
    var it = /^wt\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.fna\.whatsapp\.net$/i;
    function lt(e) {
      var t = e.authToken,
        n = e.clusterDomain,
        r = e.token;
      if (n == null || !st(n))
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
    function st(e) {
      return e.endsWith(".whatsapp.com") || it.test(e);
    }
    function ut(e) {
      Ue ||
        e == null ||
        !it.test(e) ||
        ((Ue = !0),
        o("WAWebCoreActionsODS").logCallWebtransportFnaRelayTrafficSent());
    }
    function ct(e) {
      var t = ie.get(e.connectionId);
      if (t != null) {
        if (e.event === "first_stun_datagram_sent") {
          le.has(e.connectionId) && e.relayGeneration === se && _n();
          return;
        }
        if (e.event === "first_relay_datagram_sent") {
          le.has(e.connectionId) &&
            e.relayGeneration === se &&
            (o("WAWebVoipWebTransportCallSummary").recordWtRelayTrafficSent(),
            ut(t.clusterDomain));
          return;
        }
        if (e.event === "first_datagram") {
          (xt(e.connectionId),
            le.has(e.connectionId) &&
              e.relayGeneration === se &&
              !We &&
              ((We = !0),
              Ge(),
              He(),
              !Se && !qe && ((qe = !0), ve == null || ve())));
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
        (u != null && ue.get(u) === e.connectionId && ue.delete(u), dt(e, t));
      }
    }
    function dt(e, t) {
      if ((Nt(e.connectionId), !Rt(e, t))) {
        if (e.event === "closed") {
          mt(e, t);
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
              le.has(e.connectionId) &&
              Ot(o("WAWebVoipLocalCallStateStore").getLocalCallState()))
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
          le.has(e.connectionId) ? pt(e, a) : sn(e.connectionId);
        }
      }
    }
    function mt(e, t) {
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
        sn(e.connectionId);
        return;
      }
      le.has(e.connectionId) &&
        Lt(e, n, "closed_by_relay") === "limit_reached" &&
        It(
          e,
          t,
          o("WAWebVoipWebTransportCallSummary").WtFallbackReason.SessionError,
        );
    }
    function pt(e, t) {
      var n,
        r,
        a,
        i = o(
          "WAWebVoipWebTransportSessionEndODS",
        ).classifyWebtransportSessionEnd(
          (n = e.error) == null ? void 0 : n.source,
          (r = e.error) == null ? void 0 : r.message,
        );
      if (Lt(e, t, i) !== "reconnected") {
        var l = Bt((a = e.error) == null ? void 0 : a.source);
        ((ye = l), et(l));
      }
    }
    var _t = 18241,
      ft = 2,
      gt = 10,
      ht = 2e3,
      yt = new Map(),
      Ct = new Map(),
      bt = 0,
      vt = new Map();
    function St(e) {
      return e.closeCode !== _t || !le.has(e.connectionId)
        ? !1
        : (o(
            "WAWebVoipWebTransportSessionEndODS",
          ).logCallWebtransportSessionEndRelayDraining(),
          !0);
    }
    function Rt(e, t) {
      if (!St(e) || t.cleanupRequested) return !1;
      var n = rt(e.connectionId);
      return n == null ||
        !o("WAWebVoipGatingUtils").isWebTransportReconnectOnRelayDrainEnabled()
        ? !1
        : wt()
          ? At(e.connectionId)
            ? (Ft(e, t),
              o("WALogger").LOG(
                E ||
                  (E = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [WebTransportConnectionManager] Relay ",
                    " is draining, reconnecting",
                  ])),
                e.connectionId,
              ),
              vt.delete(e.connectionId),
              Et(e.connectionId, n),
              o(
                "WAWebVoipWebTransportSessionEndODS",
              ).logCallWebtransportRelayDrainReconnect("started"),
              !0)
            : (o(
                "WAWebVoipWebTransportSessionEndODS",
              ).logCallWebtransportRelayDrainReconnect("limit_reached"),
              kt(e, t))
          : It(
              e,
              t,
              o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                .SessionError,
            );
    }
    function Lt(e, t, n) {
      if (
        !t ||
        e.closeCode === _t ||
        !Ot(o("WAWebVoipLocalCallStateStore").getLocalCallState()) ||
        Pt(e.connectionId)
      )
        return "not_eligible";
      var r = rt(e.connectionId);
      return r == null ||
        !wt() ||
        !o("WAWebVoipGatingUtils").isWebTransportReconnectOnSessionLossEnabled()
        ? "not_eligible"
        : At(e.connectionId)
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
            vt.set(e.connectionId, n),
            Et(e.connectionId, r),
            o(
              "WAWebVoipWebTransportSessionEndODS",
            ).logCallWebtransportSessionLossReconnect("started", n),
            "reconnected")
          : (o(
              "WAWebVoipWebTransportSessionEndODS",
            ).logCallWebtransportSessionLossReconnect("limit_reached", n),
            "limit_reached");
    }
    function Et(e, t) {
      var n;
      (Ct.set(e, ((n = Ct.get(e)) != null ? n : 0) + 1),
        bt++,
        sn(e),
        Tt(e),
        rn(t));
    }
    function kt(e, t) {
      var n, r;
      return e.event !== "error"
        ? It(
            e,
            t,
            o("WAWebVoipWebTransportCallSummary").WtFallbackReason
              .RelayDrainReconnectLimit,
          )
        : (Ft(e, t),
          (t.state = o("WAWebVoipRelayConnectionUtils").ConnectionState.Failed),
          o("WALogger").WARN(
            I ||
              (I = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Worker connection failed for ",
                ": ",
                "",
              ])),
            e.connectionId,
            (n = (r = e.error) == null ? void 0 : r.message) != null
              ? n
              : "unknown",
          ),
          (ye = o("WAWebVoipWebTransportCallSummary").WtFallbackReason
            .RelayDrainReconnectLimit),
          et(
            o("WAWebVoipWebTransportCallSummary").WtFallbackReason
              .RelayDrainReconnectLimit,
          ),
          !0);
    }
    function It(e, t, n) {
      return e.event !== "closed"
        ? !1
        : ((t.state = o(
            "WAWebVoipRelayConnectionUtils",
          ).ConnectionState.Failed),
          (ye = n),
          et(n));
    }
    function Tt(e) {
      (Nt(e),
        We &&
          yt.set(e, {
            startedAtMs: Date.now(),
            timeoutId: window.setTimeout(function () {
              return Dt(e);
            }, ht),
          }));
    }
    function Dt(e) {
      var t;
      if ((yt.delete(e), !!le.has(e))) {
        if (Pt(e)) {
          o("WALogger").LOG(
            T ||
              (T = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Drain reconnect to ",
                " got no datagram, but another relay is open",
              ])),
            e,
          );
          return;
        }
        o("WALogger").LOG(
          D ||
            (D = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] Drain reconnect to ",
              " got no datagram in ",
              "ms",
            ])),
          e,
          ht,
        );
        var n =
          ((t = ie.get(e)) == null ? void 0 : t.state) ===
          o("WAWebVoipRelayConnectionUtils").ConnectionState.Connecting;
        et(
          o("WAWebVoipWebTransportCallSummary").WtFallbackReason
            .RelayDrainReconnectTimeout,
          !0,
          function () {
            ($t(e, "deadline_fallback"),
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
    function xt(e) {
      var t = yt.get(e);
      (t != null &&
        ($t(e, "healthy"),
        o("WALogger").LOG(
          x ||
            (x = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] Drain reconnect to ",
              " got its first datagram after ",
              "ms",
            ])),
          e,
          Date.now() - t.startedAtMs,
        )),
        Nt(e),
        Ct.delete(e));
    }
    function $t(e, t) {
      var n = vt.get(e);
      if ((vt.delete(e), n == null)) {
        o(
          "WAWebVoipWebTransportSessionEndODS",
        ).logCallWebtransportRelayDrainReconnect(t);
        return;
      }
      o(
        "WAWebVoipWebTransportSessionEndODS",
      ).logCallWebtransportSessionLossReconnect(t, n);
    }
    function Pt(e) {
      for (var t of ie) {
        var n = t[0],
          r = t[1];
        if (
          n !== e &&
          !yt.has(n) &&
          le.has(n) &&
          r.state === o("WAWebVoipRelayConnectionUtils").ConnectionState.Open
        )
          return !0;
      }
      return !1;
    }
    function Nt(e) {
      var t = yt.get(e);
      t != null && (window.clearTimeout(t.timeoutId), yt.delete(e));
    }
    function Mt() {
      for (var e of yt.values()) window.clearTimeout(e.timeoutId);
      yt.clear();
    }
    function wt() {
      return (
        !me &&
        !Se &&
        !o("WAWebVoipCallStateUtils").isCallTerminal(
          o("WAWebVoipLocalCallStateStore").getLocalCallState(),
        )
      );
    }
    function At(e) {
      var t;
      return ((t = Ct.get(e)) != null ? t : 0) < ft && bt < gt;
    }
    function Ft(e, t) {
      if (
        e.event === "error" &&
        t.state === o("WAWebVoipRelayConnectionUtils").ConnectionState.Open &&
        Ot(o("WAWebVoipLocalCallStateStore").getLocalCallState())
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
    function Ot(e) {
      return (
        e === o("WAWebVoipWaCallEnums").CallState.CallActive ||
        e === o("WAWebVoipWaCallEnums").CallState.ConnectedLonely
      );
    }
    function Bt(e) {
      return e === "session"
        ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason.SessionError
        : e === "stream"
          ? o("WAWebVoipWebTransportCallSummary").WtFallbackReason.StreamError
          : o("WAWebVoipWebTransportCallSummary").WtFallbackReason.WorkerError;
    }
    var Wt = "WebTransport connect aborted";
    function qt(e) {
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
    function Ut(e, t) {
      var n = e.errorMessage,
        r = e.errorName,
        o = e.wtHasStreamErrorCode,
        a = e.wtSource;
      return r === "NotSupportedError"
        ? "invalid_config"
        : r !== "WebTransportError" && n === Wt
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
    function Vt(e, t, n) {
      var r = t != null && t > 0 ? Date.now() - t : -1,
        o = qt(e),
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
        likelyCause: Ut(o, r),
      };
    }
    var Ht = 512,
      Gt = 64;
    function zt(e, t) {
      return e > 0 ? e : t;
    }
    function jt() {
      return {
        rejectOversizedDatagrams: nn(),
        incomingMaxBufferedDatagrams: zt(r("justknobx")._("6438"), Ht),
        outgoingMaxBufferedDatagrams: zt(r("justknobx")._("6439"), Gt),
        outgoingMaxAgeMs: Math.max(0, r("justknobx")._("6440")),
        nativeSendRing: tn(),
        awaitSessionCloseCode: !0,
      };
    }
    var Kt = null,
      Qt = null;
    function Xt() {
      if (!(Kt != null || Qt != null)) {
        var e =
          o("WAWebBackendApi").frontendSendAndReceive("initializeVoipWasm");
        ((Qt = e),
          e
            .then(function (t) {
              Qt === e && ((Kt = t), (Qt = null));
            })
            .catch(function (t) {
              (Qt === e && (Qt = null),
                o("WALogger").WARN(
                  $ ||
                    ($ = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [WebTransportConnectionManager] native send ring module unavailable: ",
                      "",
                    ])),
                  r("getErrorSafe")(t).message,
                ));
            }));
      }
    }
    function Yt(e, t, n) {
      if (e.nativeSendRing !== !0 || n == null) return e;
      var r = Array.from(le.values())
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
    function Jt() {
      var e = Kt,
        t = Qt;
      ((Kt = null),
        (Qt = null),
        e != null ? Zt(e) : t != null && t.then(Zt, r("WAWebNoop")));
    }
    function Zt(e) {
      try {
        e.shutdownAnyWebTransportRingBuffer == null ||
          e.shutdownAnyWebTransportRingBuffer();
      } catch (e) {
        o("WALogger").WARN(
          P ||
            (P = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] native send ring shutdown failed: ",
              "",
            ])),
          r("getErrorSafe")(e).message,
        );
      }
    }
    function en(e) {
      return e.workerNativeRingPackets === 0 &&
        e.workerNativeRingDroppedPackets === 0
        ? ""
        : ",nativeRingPackets=" +
            String(e.workerNativeRingPackets) +
            ",nativeRingDroppedPackets=" +
            String(e.workerNativeRingDroppedPackets);
    }
    function tn() {
      try {
        return r("justknobx")._("6832");
      } catch (e) {
        return (
          o("WALogger").WARN(
            N ||
              (N = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] native-send-ring JK unavailable, using fallback=false: ",
                "",
              ])),
            r("getErrorSafe")(e).message,
          ),
          !1
        );
      }
    }
    function nn() {
      try {
        return r("justknobx")._("3387");
      } catch (e) {
        return (
          o("WALogger").WARN(
            M ||
              (M = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] oversized-datagram JK unavailable, using fallback=true: ",
                "",
              ])),
            r("getErrorSafe")(e).message,
          ),
          !0
        );
      }
    }
    async function rn(e) {
      var t = e.id,
        n = e.clusterDomain;
      if (!(n != null && ue.has(n))) {
        (n != null && ue.set(n, t),
          o("WALogger").LOG(
            w ||
              (w = babelHelpers.taggedTemplateLiteralLoose([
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
        var a = ie.get(t);
        (a == null && ((a = nt(t, e)), ie.set(t, a)),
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
                A ||
                  (A = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [WebTransportConnectionManager] Connection timeout for ",
                    "",
                  ])),
                t,
              ),
              me ||
                o(
                  "WAWebCoreActionsODS",
                ).logCallWebtransportConnectFailByCategory(
                  "connection_timeout",
                ),
              o(
                "WAWebVoipWebTransportCallSummary",
              ).recordWtRelayAttemptComplete(
                t,
                o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Timeout,
                "connection_timeout",
              ),
              at(
                a,
                t,
                o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                  .ConnectionTimeout,
              ));
          }, o("WAWebVoipRelayConnectionUtils").CONNECTION_TIMEOUT_MS)));
        try {
          var i = lt(e);
          if (i == null) {
            (me ||
              o("WAWebCoreActionsODS").logCallWebtransportConnectFailByCategory(
                "invalid_config",
              ),
              o(
                "WAWebVoipWebTransportCallSummary",
              ).recordWtRelayAttemptComplete(
                t,
                o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Failed,
                "invalid_config",
              ),
              at(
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
          if (on(t, a)) return;
          if (!l || s == null) {
            var u = r("err")("WebTransport worker is unavailable");
            throw ((u.name = "NotSupportedError"), u);
          }
          (s.registerStateHandler(ct), (a.workerConnectionCreated = !0));
          var c = jt();
          (c.nativeSendRing === !0 && Xt(),
            await s.connect(t, i, e.ip, e.port, se, Yt(c, t, n)));
          var d = ie.get(t);
          if (
            d == null ||
            d !== a ||
            d.state !==
              o("WAWebVoipRelayConnectionUtils").ConnectionState.Connecting ||
            d.cleanupRequested ||
            Se
          ) {
            (o("WALogger").WARN(
              F ||
                (F = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] Connection ",
                  " was cleaned up during establishment, closing worker connection",
                ])),
              t,
            ),
              Se ||
                o(
                  "WAWebVoipWebTransportCallSummary",
                ).recordWtRelayAttemptComplete(
                  t,
                  o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Aborted,
                  "cleaned_up",
                ),
              Se && d === a && !a.cleanupRequested && sn(t),
              s.close(t));
            return;
          }
          (ot(a),
            (a.state = o("WAWebVoipRelayConnectionUtils").ConnectionState.Open),
            (a.stats.connectionReadyTime = Date.now()),
            le.has(t) && ((ye = null), Ge()),
            o("WAWebVoipWebTransportCallSummary").recordWtRelayAttemptComplete(
              t,
              o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Opened,
              null,
            ),
            o("WALogger").LOG(
              O ||
                (O = babelHelpers.taggedTemplateLiteralLoose([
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
            ln(t));
        } catch (e) {
          var p,
            _ = Vt(e, a.connectionStartTime, a.workerConnectionCreated);
          if (ie.get(t) !== a && _.likelyCause === "aborted") return;
          (o("WAWebVoipWebTransportCallSummary").recordWtRelayAttemptComplete(
            t,
            (p = Ce[_.likelyCause]) != null
              ? p
              : o("WAWebVoipWebTransportCallSummary").WtRelayOutcome.Failed,
            _.likelyCause,
          ),
            me ||
              o("WAWebCoreActionsODS").logCallWebtransportConnectFailByCategory(
                _.likelyCause,
              ));
          var f = o("WALogger").ERROR(
            B ||
              (B = babelHelpers.taggedTemplateLiteralLoose([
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
            !Ye() &&
            _.likelyCause !== "aborted" &&
            f.sendLogs("webtransport-connect-fail"),
            at(a, t, an(_.likelyCause)));
        }
      }
    }
    function on(e, t) {
      return ie.get(e) !== t || t.cleanupRequested;
    }
    function an(e) {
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
    function ln(e) {
      var t = ie.get(e);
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
    function sn(e) {
      var t = ie.get(e);
      if (t != null) {
        (ot(t),
          o("WAWebVoipRelayConnectionUtils").clearPacketBuffer(t.packetBuffer),
          o("WALogger").LOG(
            W ||
              (W = babelHelpers.taggedTemplateLiteralLoose([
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
            un(t),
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
        (n != null && ue.get(n) === e && ue.delete(n), ie.delete(e), Nt(e));
      }
    }
    function un(e) {
      return e.stats.droppedPackets + e.localDroppedPackets;
    }
    function cn(e, t) {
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
    function dn(e) {
      var t = ie.get(e);
      if (!(t == null || t.cleanupRequested)) {
        (o("WALogger").LOG(
          q ||
            (q = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] Cleaning up connection ",
              "",
            ])),
          e,
        ),
          ot(t),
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
        sn(e);
      }
    }
    async function mn(e, t, n) {
      if (!me) {
        var r = o("WAWebVoipRelayConnectionUtils").getConnectionIdentifier(
            t,
            n,
          ),
          a = ie.get(r),
          i = rt(r);
        if (a == null) {
          if (i == null) {
            if (fn(r, e)) return;
            pn(e, "no_relay_info");
            var l = Array.from(le.keys()).join(",");
            o("WALogger").LOG(
              U ||
                (U = babelHelpers.taggedTemplateLiteralLoose([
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
            u = s != null ? ue.get(s) : void 0,
            c = u != null ? ie.get(u) : void 0;
          c != null ? (a = c) : ((a = nt(r, i)), ie.set(r, a));
        }
        a.stats.firstSendRequestTime === 0 &&
          (a.stats.firstSendRequestTime = Date.now());
        var d =
          o("WAWebVoipRelayConnectionUtils").inspectPacketType(e) !==
          o("WAWebVoipRelayConnectionUtils").PacketType.NonSTUN;
        if (
          (d &&
            le.has(r) &&
            a.state !==
              o("WAWebVoipRelayConnectionUtils").ConnectionState.Open &&
            !o("WAWebVoipGatingUtils").isWebTransportFastSetupEnabled() &&
            _n(),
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
        if (bn(d, a)) {
          pn(e, "dropped");
          return;
        }
        var _ = cn(a, o("WAWebVoipRelayConnectionUtils").copyArrayBuffer(e));
        (_
          ? pn(e, "buffered")
          : (pn(e, "dropped"),
            o("WALogger").WARN(
              V ||
                (V = babelHelpers.taggedTemplateLiteralLoose([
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
            le.has(r) &&
            rn(i));
      }
    }
    function pn(e, t) {
      o("WAWebVoipRelayConnectionUtils").inspectPacketType(e) ===
        o("WAWebVoipRelayConnectionUtils").PacketType.STUN_STATEFUL_PING &&
        o(
          "WAWebVoipWebTransportDlProbeODS",
        ).logCallWebtransportStatefulPingBeforeOpen(t);
    }
    function _n() {
      ge || ((ge = !0), Ve());
    }
    function fn(e, t) {
      return le.size > 0 ||
        !o("WAWebVoipGatingUtils").isWebTransportFastSetupEnabled() ||
        o("WAWebVoipRelayConnectionUtils").inspectPacketType(t) ===
          o("WAWebVoipRelayConnectionUtils").PacketType.NonSTUN
        ? !1
        : gn(e, t);
    }
    function gn(e, t) {
      if (re >= J || oe + t.byteLength > Z) return !1;
      var n = te.get(e),
        r = n == null;
      if (n == null) {
        if (te.size >= Y) return !1;
        ((n = o("WAWebVoipRelayConnectionUtils").createPacketBuffer()),
          te.set(e, n));
      }
      var a = n.packets.length,
        i = n.bufferedBytes,
        l = ne.droppedPackets;
      return o("WAWebVoipRelayConnectionUtils").bufferPacket(
        n,
        o("WAWebVoipRelayConnectionUtils").copyArrayBuffer(t),
        ne,
      )
        ? (ne.droppedPackets > l &&
            o("WALogger").WARN(
              G ||
                (G = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportConnectionManager] Dropped oldest early STUN packet at per-relay limit",
                ])),
            ),
          (re += n.packets.length - a),
          (oe += n.bufferedBytes - i),
          ae == null && (ae = window.setTimeout(hn, ee)),
          !0)
        : (r && te.delete(e),
          o("WALogger").WARN(
            H ||
              (H = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportConnectionManager] Dropped oversized early STUN packet",
              ])),
          ),
          !1);
    }
    function hn() {
      (ae != null && (window.clearTimeout(ae), (ae = null)),
        te.clear(),
        (ne = o("WAWebVoipRelayConnectionUtils").createEmptyConnectionStats()),
        (re = 0),
        (oe = 0));
    }
    function yn() {
      for (var e of te) {
        var t = e[0],
          n = e[1],
          r = le.get(t);
        if (r != null) {
          ((re -= n.packets.length), (oe -= n.bufferedBytes));
          for (
            var a = o("WAWebVoipRelayConnectionUtils").shiftPacket(n);
            a != null;
          )
            (mn(a, r.ip, r.port),
              (a = o("WAWebVoipRelayConnectionUtils").shiftPacket(n)));
          te.delete(t);
        }
      }
      te.size === 0 && ae != null && (window.clearTimeout(ae), (ae = null));
    }
    function Cn() {
      var e = !1;
      pe = !0;
      try {
        for (var t of le.values()) {
          var n = t.clusterDomain,
            r = n != null && st(n) ? n : null,
            o = n != null ? n : t.id;
          ce.has(o) ||
            (r != null && de.size >= X) ||
            (ce.add(o), r != null && de.add(r), (e = !0), rn(t));
        }
      } finally {
        pe = !1;
      }
      var a = ye;
      !e || a == null || Ye() || Je() || et(a);
    }
    function bn(e, t) {
      return t.state ===
        o("WAWebVoipRelayConnectionUtils").ConnectionState.Failed
        ? (e &&
            et(
              o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                .SendOnFailedConnection,
            ),
          t.localDroppedPackets++,
          !0)
        : e
          ? !1
          : (t.localDroppedPackets++, !0);
    }
    function vn(e) {
      var t;
      (o("WALogger").LOG(
        z ||
          (z = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [WebTransportConnectionManager] Received relay list update",
          ])),
      ),
        (Le = e));
      var n = o("WAWebVoipRelayConnectionUtils").extractRelayConnectionMap(e);
      En(n) && r("WAWebODS").incr("web.call.webtransport.relays.ipv6_only");
      var a = Ln(n),
        i = new Set();
      for (var l of a.values()) {
        var s = l.clusterDomain;
        s != null && i.add(s);
      }
      var u = 0;
      for (var c of ie) {
        var d = c[0],
          m = c[1],
          p = a.get(d);
        if (p != null) {
          Sn(d, m, p);
          continue;
        }
        if (
          m.state !==
            o("WAWebVoipRelayConnectionUtils").ConnectionState.Failed &&
          m.state !== o("WAWebVoipRelayConnectionUtils").ConnectionState.Closed
        ) {
          var _ = m.clusterDomain;
          if (_ != null && i.has(_)) {
            (ue.get(_) === d && ue.delete(_), dn(d));
            continue;
          }
          u++;
        }
      }
      (se++,
        (le = a),
        Qe(),
        (t = o(
          "WAWebVoipWebTransportDataChannelThreadManager",
        ).getWebTransportDataChannelThread()) == null ||
          t.resetDatagramHealth(se),
        o("WAWebVoipCallStateUtils").isCallTerminal(
          o("WAWebVoipLocalCallStateStore").getLocalCallState(),
        )
          ? (fe = !0)
          : Fe());
    }
    function Sn(e, t, n) {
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
      Rn(e, t);
    }
    function Rn(e, t) {
      var n, r;
      o("WALogger").LOG(
        j ||
          (j = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [WebTransportConnectionManager] Reopening ",
            " for new relay tokens",
          ])),
        e,
      );
      var a = (n = t.clusterDomain) != null ? n : e;
      (ce.delete(a),
        de.delete(a),
        (t.cleanupRequested = !0),
        (r = o(
          "WAWebVoipWebTransportDataChannelThreadManager",
        ).getWebTransportDataChannelThread()) == null || r.close(e),
        sn(e));
    }
    function Ln(e) {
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
    function En(e) {
      if (e.size === 0) return !1;
      for (var t of e.values()) if (!t.isIPv6) return !1;
      return !0;
    }
    function kn() {
      ((_e = !1), Ge(), Mt(), (me = !0));
    }
    function In() {
      var e = Array.from(ie.values()),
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
        n = t.slice(0, Q).map(function (e) {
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
                String(un(e)) +
                en(e) +
                ")"
            : n + ",stats=offthread,droppedPackets=" + String(un(e)) + ")";
        });
      return "total=" + String(e.length) + ";" + (n.join("|") || "none");
    }
    function Tn(e) {
      (e === void 0 && (e = !0),
        o("WALogger").LOG(
          K ||
            (K = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebTransportConnectionManager] Closing all connections",
            ])),
        ));
      for (var t of Array.from(ie.keys())) dn(t);
      Jt();
      var n = o(
        "WAWebVoipWebTransportDataChannelThreadManager",
      ).stopWebTransportDataChannelWorker();
      (n.finally(function () {
        for (var e of ie) {
          var t = e[0],
            n = e[1];
          n.cleanupRequested && sn(t);
        }
      }),
        le.clear(),
        (fe = !1),
        ce.clear(),
        de.clear(),
        hn(),
        ue.clear(),
        (qe = !1),
        He(),
        Ge(),
        Mt(),
        Ct.clear(),
        vt.clear(),
        me && (Ke(), (bt = 0), (Se = !1), (Re = !1), (Ue = !1), (Le = null)),
        e && o("WAWebVoipWebTransportCallSummary").markWtCallSummaryClosed(),
        o("WAWebVoipTsLogger").cleanup(),
        (me = !1));
    }
    ((l.registerFallbackHandler = Ee),
      (l.registerHealthyHandler = ke),
      (l.resetFallbackStateForNewCall = Ie),
      (l.resolvePendingFastSetupForNewCall = Pe),
      (l.handleCallAccepted = we),
      (l.handleCallLeftRinging = Ae),
      (l.registerPacketHandler = tt),
      (l.sendData = mn),
      (l.handleRelayListUpdate = vn),
      (l.prepareForEndCall = kn),
      (l.getWebTransportRelayDebugSummary = In),
      (l.closeAllConnections = Tn));
  },
  98,
);
