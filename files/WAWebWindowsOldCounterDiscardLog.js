__d(
  "WAWebWindowsOldCounterDiscardLog",
  [
    "WAComms",
    "WALogger",
    "WAShiftTimer",
    "WAWebBackendEventBus",
    "WAWebBackendJobs.flow",
    "WAWebCommsGating",
    "WAWebHandleMsgTypes",
    "WAWebProtobufsWa6.pb",
    "WAWebSocketConstants",
    "WAWebWindowsBackgroundRun",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = "windows-old-counter-discard",
      f = 12e4,
      g = 50,
      h = 500,
      y = 8,
      C = 64,
      b = 1e3,
      v = 5e3,
      S = 0,
      R = "unknown",
      L = new Map(),
      E = new Map(),
      k = new Map(),
      I = S,
      T = 0,
      D = 0,
      x = "idle",
      $ = !1,
      P = null,
      N = new (o("WAShiftTimer").ShiftTimer)(function () {
        return z("timer");
      }),
      M = new (o("WAShiftTimer").ShiftTimer)(function () {
        return z("run_socket_closed");
      });
    function w() {
      try {
        if (x === "sent") return null;
        var t = j();
        return (K(t), t);
      } catch (t) {
        return (
          $ ||
            (($ = !0),
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[windows-old-counter] ingress socket not read",
                ])),
            )),
          null
        );
      }
    }
    function A(e, t, n, r) {
      try {
        if (x === "sent") return;
        if (
          t ===
            o("WAWebHandleMsgTypes").E2EProcessResult
              .SIGNAL_OLD_COUNTER_ERROR &&
          r != null
        )
          B(e, r);
        else if (
          t === o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS &&
          L.size > 0
        ) {
          var a, i;
          W(
            e,
            (a = (i = n[0]) == null ? void 0 : i.retryCount) != null ? a : 0,
          );
        }
      } catch (e) {
        o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[windows-old-counter] decrypt result not recorded",
            ])),
        );
      }
    }
    function F(e) {
      try {
        if (x === "sent") return;
        var t = o(
            "WAWebWindowsBackgroundRun",
          ).getWindowsBackgroundRunLogContext(),
          n = U(O(e.msgInfo));
        if (e.enc.retryCount < 1 && !t.loadedForRun) return;
        (V(t), q(e, t, n));
      } catch (e) {
        o("WALogger").WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[windows-old-counter] discard not recorded",
            ])),
        );
      }
    }
    function O(e) {
      return e.externalId + " " + String(e.chat);
    }
    function B(e, t) {
      var n = O(e),
        r = E.get(n);
      if (r != null) r.length < y && r.push(t);
      else {
        if (E.size >= h) {
          var o = E.keys().next().value;
          o != null && E.delete(o);
        }
        E.set(n, [t]);
      }
    }
    function W(e, t) {
      var n = L.get(O(e));
      if (!(n == null || n.isDecrypted)) {
        ((n.isDecrypted = !0), D++);
        var r = X(Date.now() - n.discardedAtMs);
        o("WALogger").WARN(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[windows-old-counter] decrypted id=",
              " retry=",
              " after_s=",
              "",
            ])),
          n.msgId,
          t,
          r,
        );
      }
    }
    function q(e, t, n) {
      var r = e.enc,
        a = e.msgInfo,
        i = n.conn,
        l = n.newerConn;
      T++;
      var s = O(a);
      if (!L.has(s)) {
        if (L.size >= g) return;
        L.set(s, {
          discardedAtMs: Date.now(),
          isDecrypted: !1,
          msgId: a.externalId,
        });
      }
      var u = a.offline != null ? "offline" : "live",
        c = X(self.performance.now()),
        m = t.lastLoginAgeMs == null ? "none" : X(t.lastLoginAgeMs),
        p = t.lastLoginReason == null ? "none" : Y(t.lastLoginReason, Z);
      o("WALogger").WARN(
        d ||
          (d = babelHelpers.taggedTemplateLiteralLoose([
            "[windows-old-counter] discard id=",
            " e2e=",
            " retry=",
            " path=",
            " page_age_s=",
            " run_page=",
            " run_ended=",
            " logins=",
            " last_login_age_s=",
            " last_login_reason=",
            " conn=",
            " newer_conn=",
            " comms_in_worker=",
            "",
          ])),
        a.externalId,
        Y(r.e2eType, J),
        r.retryCount,
        u,
        c,
        String(t.loadedForRun),
        String(t.runEnded),
        t.loginCount,
        m,
        p,
        i,
        l,
        String(o("WAWebCommsGating").isCommsInWorker()),
      );
    }
    function U(e) {
      var t = E.get(e),
        n = t == null ? void 0 : t.shift();
      (t == null ? void 0 : t.length) === 0 && E.delete(e);
      var r = n == null ? null : Q(n),
        o = K(j());
      if (r == null) return { conn: R, newerConn: R };
      var a = r !== S && o > r;
      return { conn: r, newerConn: a ? "true" : "false" };
    }
    function V(e) {
      var t;
      x === "idle" &&
        ((x = "scheduled"),
        N.onOrBefore(f),
        !(!e.loadedForRun || e.runEnded) &&
          ((P = o("WAWebWindowsBackgroundRun").onWindowsBackgroundRunEnd(
            function () {
              return z("run_end");
            },
          )),
          o("WAWebBackendEventBus").BackendEventBus.onSocketStreamDisconnected(
            H,
          ),
          o("WAWebBackendEventBus").BackendEventBus.onSetSocketState(G),
          ((t = o("WAComms").getComms()) == null
            ? void 0
            : t.isSocketConnected()) === !1 && H()));
    }
    function H() {
      o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd &&
        M.onOrBefore(v);
    }
    function G(e) {
      e === o("WAWebSocketConstants").SOCKET_STATE.CONNECTED && M.cancel();
    }
    function z(e) {
      try {
        if (x !== "scheduled") return;
        ((x = "sent"),
          N.cancel(),
          M.cancel(),
          P == null || P(),
          (P = null),
          o("WAWebBackendEventBus").BackendEventBus.off(
            "socket_stream_disconnected",
            H,
          ),
          o("WAWebBackendEventBus").BackendEventBus.off("set_socket_state", G));
        var t = L.size - D;
        (o("WALogger")
          .WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[windows-old-counter] upload trigger=",
                " discards=",
                " messages=",
                " later_decrypted=",
                " unresolved=",
                "",
              ])),
            e,
            T,
            L.size,
            D,
            t,
          )
          .sendLogs(_, { skipFBLoggerReporting: !0 }),
          L.clear(),
          E.clear());
      } catch (e) {
        o("WALogger").WARN(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "[windows-old-counter] upload not sent",
            ])),
        );
      }
    }
    function j() {
      var e, t;
      return (e =
        (t = o("WAComms").getComms()) == null ? void 0 : t.socketId) != null
        ? e
        : o("WAComms").toSocketId(0);
    }
    function K(e) {
      var t = Q(e);
      if (t != null) return t;
      if (k.size >= C) {
        var n = k.keys().next().value;
        n != null && k.delete(n);
      }
      return (I++, k.set(e, I), I);
    }
    function Q(e) {
      return e === o("WAComms").toSocketId(0) ? S : k.get(e);
    }
    function X(e) {
      return Math.round(e / b);
    }
    function Y(e, t) {
      try {
        return t(e);
      } catch (e) {
        return "OTHER";
      }
    }
    function J(e) {
      return e === o("WAWebBackendJobs.flow").CiphertextType.Msg
        ? "MSG"
        : e === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg
          ? "PKMSG"
          : e === o("WAWebBackendJobs.flow").CiphertextType.Skmsg
            ? "SKMSG"
            : e === o("WAWebBackendJobs.flow").CiphertextType.Msmsg
              ? "MSMSG"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function Z(e) {
      return e === o("WAWebProtobufsWa6.pb").ClientPayload$ConnectReason.PUSH
        ? "PUSH"
        : e ===
            o("WAWebProtobufsWa6.pb").ClientPayload$ConnectReason.USER_ACTIVATED
          ? "USER_ACTIVATED"
          : e ===
              o("WAWebProtobufsWa6.pb").ClientPayload$ConnectReason.SCHEDULED
            ? "SCHEDULED"
            : e ===
                o("WAWebProtobufsWa6.pb").ClientPayload$ConnectReason
                  .ERROR_RECONNECT
              ? "ERROR_RECONNECT"
              : e ===
                  o("WAWebProtobufsWa6.pb").ClientPayload$ConnectReason
                    .NETWORK_SWITCH
                ? "NETWORK_SWITCH"
                : e ===
                    o("WAWebProtobufsWa6.pb").ClientPayload$ConnectReason
                      .PING_RECONNECT
                  ? "PING_RECONNECT"
                  : e ===
                      o("WAWebProtobufsWa6.pb").ClientPayload$ConnectReason
                        .UNKNOWN
                    ? "UNKNOWN"
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            e,
                        );
                      })();
    }
    ((l.getWindowsIngressSocketId = w),
      (l.noteWindowsDecryptResult = A),
      (l.noteWindowsOldCounterDiscard = F));
  },
  98,
);
