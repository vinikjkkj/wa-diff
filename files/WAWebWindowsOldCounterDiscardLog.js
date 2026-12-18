__d(
  "WAWebWindowsOldCounterDiscardLog",
  [
    "Promise",
    "WAComms",
    "WALogger",
    "WAPromiseDelays",
    "WAShiftTimer",
    "WAWebBackendEventBus",
    "WAWebBackendJobs.flow",
    "WAWebBufferedRetrySendListeners",
    "WAWebCommsGating",
    "WAWebHandleMsgTypes",
    "WAWebMessageBatchWriter",
    "WAWebODS",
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
      _,
      f,
      g,
      h = "windows-old-counter-discard",
      y = 12e4,
      C = 50,
      b = 500,
      v = 8,
      S = 64,
      R = 500,
      L = 500,
      E = 16,
      k = 1500,
      I = 1e3,
      T = 5e3,
      D = 0,
      x = "unknown",
      $ = new Map(),
      P = new Map(),
      N = new Map(),
      M = new Map(),
      w = new Map(),
      A = D,
      F = 0,
      O = 0,
      B = "idle",
      W = !1,
      q = null,
      U = null,
      V = null,
      H = new (o("WAShiftTimer").ShiftTimer)(function () {
        return fe("timer");
      }),
      G = new (o("WAShiftTimer").ShiftTimer)(function () {
        return fe("run_socket_closed");
      }),
      z = new (o("WAShiftTimer").ShiftTimer)(function () {
        return fe("run_end");
      });
    function j() {
      try {
        if (B === "sent") return null;
        var t = he();
        return (ye(t), t);
      } catch (t) {
        return (
          W ||
            ((W = !0),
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
    function K(e, t, n, r, a) {
      try {
        if (B === "sent") return;
        if (t === o("WAWebHandleMsgTypes").E2EProcessResult.RETRY)
          J(e, a ? "queued" : "sent");
        else if (
          t ===
            o("WAWebHandleMsgTypes").E2EProcessResult
              .SIGNAL_OLD_COUNTER_ERROR &&
          r != null
        )
          ne(e, r);
        else if (
          t === o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS &&
          (oe(e.externalId), $.size > 0)
        ) {
          var i, l;
          re(
            e,
            (i = (l = n[0]) == null ? void 0 : l.retryCount) != null ? i : 0,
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
    function Q(e) {
      try {
        if (B === "sent") return;
        var t = o(
            "WAWebWindowsBackgroundRun",
          ).getWindowsBackgroundRunLogContext(),
          n = ce(te(e.msgInfo));
        if (e.enc.retryCount < 1 && !t.loadedForRun) return;
        (de(t), ie(e, t, n));
      } catch (e) {
        o("WALogger").WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[windows-old-counter] discard not recorded",
            ])),
        );
      }
    }
    function X(e) {
      try {
        if (B === "sent" || M.size === 0) return;
        var t = Date.now();
        e.forEach(function (e) {
          var n = M.get(e.id.id);
          n != null && n.storedAtMs == null && (n.storedAtMs = t);
        });
      } catch (e) {
        o("WALogger").WARN(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[windows-old-counter] store not recorded",
            ])),
        );
      }
    }
    function Y(e) {
      J(e, "sent");
    }
    function J(e, t) {
      try {
        var n;
        if (B === "sent") return;
        t === "queued" &&
          (V != null ||
            (V = o(
              "WAWebBufferedRetrySendListeners",
            ).addBufferedRetrySendListener(Y)));
        var r = te(e),
          a = { atMs: Date.now(), state: t },
          i = w.get(r);
        i == null
          ? ae(w, r, [a], L)
          : ((n = i[i.length - 1]) == null ? void 0 : n.state) !== t &&
            (i.length >= E && i.shift(), i.push(a));
      } catch (e) {
        o("WALogger").WARN(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[windows-old-counter] retry receipt not recorded",
            ])),
        );
      }
    }
    function Z(e) {
      try {
        var t = o(
          "WAWebWindowsBackgroundRun",
        ).getWindowsBackgroundRunLogContext();
        if (
          !t.loadedForRun ||
          t.runEnded ||
          B !== "scheduled" ||
          o("WAWebWindowsBackgroundRun").hasLoggedInWithOtherConnectReason()
        )
          return (g || (g = n("Promise"))).resolve(!1);
        if (!fe("run_exit"))
          return (
            r("WAWebODS").incr(
              "web.windows.old_counter_discard.run_exit_upload_failed",
            ),
            (g || (g = n("Promise"))).resolve(!1)
          );
        var a = Math.min(k, Math.max(0, e - self.performance.now()));
        return a <= 0
          ? (r("WAWebODS").incr(
              "web.windows.old_counter_discard.run_exit_upload_no_hold",
            ),
            (g || (g = n("Promise"))).resolve(!1))
          : (r("WAWebODS").incr(
              "web.windows.old_counter_discard.run_exit_upload",
            ),
            ee(a));
      } catch (e) {
        return (
          r("WAWebODS").incr(
            "web.windows.old_counter_discard.run_exit_upload_failed",
          ),
          (g || (g = n("Promise"))).resolve(!1)
        );
      }
    }
    function ee(e) {
      return new (g || (g = n("Promise")))(function (t) {
        var n = o("WAWebWindowsBackgroundRun").onWindowsBackgroundRunEnd(
          function () {
            (n(), t(!1));
          },
        );
        o("WAPromiseDelays")
          .delayMs(e)
          .then(function () {
            (n(), t(!0));
          });
      });
    }
    function te(e) {
      return e.externalId + " " + String(e.chat);
    }
    function ne(e, t) {
      var n = te(e),
        r = P.get(n);
      if (r != null) r.length < v && r.push(t);
      else {
        if (P.size >= b) {
          var o = P.keys().next().value;
          o != null && P.delete(o);
        }
        P.set(n, [t]);
      }
    }
    function re(e, t) {
      var n = $.get(te(e));
      if (!(n == null || n.isDecrypted)) {
        ((n.isDecrypted = !0), O++);
        var r = be(Date.now() - n.discardedAtMs);
        o("WALogger").WARN(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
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
    function oe(e) {
      M.has(e) ||
        (U != null ||
          (U = o("WAWebMessageBatchWriter").addMessagesStoredListener(X)),
        ae(M, e, { decryptedAtMs: Date.now(), storedAtMs: null }, R));
    }
    function ae(e, t, n, r) {
      if (e.size >= r) {
        var o = e.keys().next().value;
        o != null && e.delete(o);
      }
      e.set(t, n);
    }
    function ie(e, t, n) {
      var r,
        a,
        i,
        l = e.enc,
        s = e.msgInfo,
        u = n.conn,
        c = n.newerConn;
      F++;
      var d = te(s);
      if (!$.has(d)) {
        if ($.size >= C) return;
        $.set(d, {
          discardedAtMs: Date.now(),
          isDecrypted: !1,
          msgId: s.externalId,
        });
      }
      var m = s.offline != null ? "offline" : "live",
        _ = be(self.performance.now()),
        f = t.lastLoginAgeMs == null ? "none" : be(t.lastLoginAgeMs),
        g = t.lastLoginReason == null ? "none" : ve(t.lastLoginReason, Re),
        h = le(s.externalId),
        y = h.firstCopy,
        b = h.firstDecryptMs,
        v = h.firstStoreMs,
        S = se(d, t.lastLoginAtMs),
        R = S.retryReceiptAtLogin,
        L = S.retryReceiptNow,
        E = (r = t.runEndAgeMs) != null ? r : "none",
        k = (a = t.lastLoginAgeMs) != null ? a : "none",
        I = (i = t.loginsSinceRunEnd) != null ? i : "none";
      o("WALogger").WARN(
        p ||
          (p = babelHelpers.taggedTemplateLiteralLoose([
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
            " first_copy=",
            " first_decrypt_ms=",
            " first_store_ms=",
            " since_conversion_ms=",
            " since_login_ms=",
            " logins_since_conversion=",
            " retry_receipt=",
            " retry_receipt_at_login=",
            "",
          ])),
        s.externalId,
        ve(l.e2eType, Se),
        l.retryCount,
        m,
        _,
        String(t.loadedForRun),
        String(t.runEnded),
        t.loginCount,
        f,
        g,
        u,
        c,
        String(o("WAWebCommsGating").isCommsInWorker()),
        y,
        b,
        v,
        E,
        k,
        I,
        L,
        R,
      );
    }
    function le(e) {
      var t = M.get(e);
      if (t == null)
        return {
          firstCopy: "none",
          firstDecryptMs: "none",
          firstStoreMs: "none",
        };
      var n = Date.now(),
        r = t.storedAtMs;
      return {
        firstCopy: r == null ? "decrypted" : "stored",
        firstDecryptMs: n - t.decryptedAtMs,
        firstStoreMs: r == null ? "none" : n - r,
      };
    }
    function se(e, t) {
      var n,
        r = (n = w.get(e)) != null ? n : [];
      return {
        retryReceiptAtLogin: t == null ? "no_login" : ue(r, t),
        retryReceiptNow: ue(r, Date.now()),
      };
    }
    function ue(e, t) {
      var n,
        r = e
          .filter(function (e) {
            return e.atMs <= t;
          })
          .pop();
      return (n = r == null ? void 0 : r.state) != null ? n : "none";
    }
    function ce(e) {
      var t = P.get(e),
        n = t == null ? void 0 : t.shift();
      (t == null ? void 0 : t.length) === 0 && P.delete(e);
      var r = n == null ? null : Ce(n),
        o = ye(he());
      if (r == null) return { conn: x, newerConn: x };
      var a = r !== D && o > r;
      return { conn: r, newerConn: a ? "true" : "false" };
    }
    function de(e) {
      var t;
      B === "idle" &&
        ((B = "scheduled"),
        H.onOrBefore(y),
        !(!e.loadedForRun || e.runEnded) &&
          ((q = o("WAWebWindowsBackgroundRun").onWindowsBackgroundRunEnd(me)),
          o("WAWebBackendEventBus").BackendEventBus.onSocketStreamDisconnected(
            pe,
          ),
          o("WAWebBackendEventBus").BackendEventBus.onSetSocketState(_e),
          ((t = o("WAComms").getComms()) == null
            ? void 0
            : t.isSocketConnected()) === !1 && pe()));
    }
    function me() {
      (ge(), G.cancel(), H.cancel(), z.onOrBefore(y));
    }
    function pe() {
      o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd &&
        G.onOrBefore(T);
    }
    function _e(e) {
      e === o("WAWebSocketConstants").SOCKET_STATE.CONNECTED && G.cancel();
    }
    function fe(e) {
      try {
        if (B !== "scheduled") return !1;
        ((B = "sent"), H.cancel(), G.cancel(), z.cancel(), ge());
        var t = $.size - O;
        return (
          o("WALogger")
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[windows-old-counter] upload trigger=",
                  " discards=",
                  " messages=",
                  " later_decrypted=",
                  " unresolved=",
                  "",
                ])),
              e,
              F,
              $.size,
              O,
              t,
            )
            .sendLogs(h, { skipFBLoggerReporting: !0 }),
          $.clear(),
          P.clear(),
          M.clear(),
          w.clear(),
          U == null || U(),
          (U = null),
          V == null || V(),
          (V = null),
          !0
        );
      } catch (e) {
        return (
          o("WALogger").WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[windows-old-counter] upload not sent",
              ])),
          ),
          !1
        );
      }
    }
    function ge() {
      (q == null || q(),
        (q = null),
        o("WAWebBackendEventBus").BackendEventBus.off(
          "socket_stream_disconnected",
          pe,
        ),
        o("WAWebBackendEventBus").BackendEventBus.off("set_socket_state", _e));
    }
    function he() {
      var e, t;
      return (e =
        (t = o("WAComms").getComms()) == null ? void 0 : t.socketId) != null
        ? e
        : o("WAComms").toSocketId(0);
    }
    function ye(e) {
      var t = Ce(e);
      if (t != null) return t;
      if (N.size >= S) {
        var n = N.keys().next().value;
        n != null && N.delete(n);
      }
      return (A++, N.set(e, A), A);
    }
    function Ce(e) {
      return e === o("WAComms").toSocketId(0) ? D : N.get(e);
    }
    function be(e) {
      return Math.round(e / I);
    }
    function ve(e, t) {
      try {
        return t(e);
      } catch (e) {
        return "OTHER";
      }
    }
    function Se(e) {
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
    function Re(e) {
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
    ((l.getWindowsIngressSocketId = j),
      (l.noteWindowsDecryptResult = K),
      (l.noteWindowsOldCounterDiscard = Q),
      (l.uploadBeforeRunSocketClose = Z));
  },
  98,
);
