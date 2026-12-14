__d(
  "WAWebHatchVmConnection",
  [
    "$InternalEnum",
    "WAAbortError",
    "WAExponentialBackoff",
    "WALogger",
    "WAWebHatchCvmAttestedVms",
    "WAWebHatchCvmConnect",
    "WAWebHatchCvmSecretPref",
    "WAWebHatchLinkedStatusManager",
    "WAWebHatchVmBackgroundRedial",
    "WAWebHatchVmConnectTimeline",
    "WAWebHatchVmCredentials",
    "WAWebHatchVmSession",
    "WAWebL10N",
    "WAWebNetworkStatus",
    "WAWebODS",
    "WAWebWamPlatform",
    "err",
    "getErrorSafe",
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
      y = 5,
      C = 2,
      b = 0.1,
      v = 2e3,
      S = 3e4,
      R = 6e4,
      L = 8,
      E = 135e3,
      k = new Set(["handshake_timeout", "unreachable", "ws_dropped"]),
      I = new Set([
        "attestation_rejected",
        "handshake_failed",
        "handshake_timeout",
        "unreachable",
        "ws_dropped",
      ]),
      T = new Set([
        "attestation_rejected",
        "channel_not_linked",
        "closed",
        "cvm_account",
        "cvm_downgrade_refused",
        "cvm_enrollment_required",
        "cvm_key_not_found",
        "cvm_key_rejected",
        "cvm_vm_id_mismatch",
        "forbidden",
        "handshake_failed",
        "no_vm",
        "setup_failed",
        "unauthorized",
        "unsupported_vm_type",
        "vm_state",
      ]),
      D = n("$InternalEnum").Mirrored(["Linked", "Unlinked", "Unknown"]),
      x = {
        abandoned: [
          { maxAttempts: 1 / 0, reason: "hatch-vm-connect-cycle-abandoned" },
        ],
        exhausted: [
          { maxAttempts: 2, reason: "hatch-vm-connect-cycle-exhausted-a1-2" },
          { maxAttempts: 5, reason: "hatch-vm-connect-cycle-exhausted-a3-5" },
          {
            maxAttempts: 1 / 0,
            reason: "hatch-vm-connect-cycle-exhausted-a6p",
          },
        ],
        failed: [
          { maxAttempts: 1 / 0, reason: "hatch-vm-connect-cycle-failed" },
        ],
        stale: [{ maxAttempts: 1 / 0, reason: "hatch-vm-connect-cycle-stale" }],
      },
      $ = new Set(["aborted", "stale_generation"]),
      P = "abandoned",
      N = "downgrade_refused",
      M = { failure: "aborted", kind: "failed" },
      w = { failure: "threw", kind: "failed" },
      A = { failure: "stale_generation", kind: "failed" },
      F = { cause: "not_running", failure: "credentials", kind: "failed" },
      O = new Set([
        "handshake_timeout",
        "offline",
        "unreachable",
        "ws_dropped",
      ]),
      B = null,
      W = null,
      q = null,
      U = 0,
      V = 0,
      H = !1,
      G = !1,
      z = !1,
      j = new Set(),
      K = new Set(),
      Q = {
        dial: re,
        hasSession: function () {
          return (
            o("WAWebHatchVmSession").waWebHatchVmSession.connectedApi() != null
          );
        },
        isConnecting: ae,
      },
      X = !1;
    function Y() {
      return J().then(function (e) {
        return e.kind === "ready" ? e.api : null;
      });
    }
    function J(e) {
      if ((Ue(), (e == null ? void 0 : e.aborted) === !0))
        return Promise.resolve(M);
      var t = o("WAWebHatchVmSession").waWebHatchVmSession.connectedApi();
      return t != null ? Promise.resolve({ kind: "ready", api: t }) : Z(e);
    }
    function Z(e) {
      var t,
        n = (t = ee()) != null ? t : te(!1);
      return (
        n.waiters++,
        e == null
          ? n.result
          : new Promise(function (t) {
              var r = function () {
                (n.waiters--,
                  n.waiters === 0 &&
                    (n.controller.abort(), W === n && (W = null), ne(n)),
                  t(M));
              };
              (e.addEventListener("abort", r, { once: !0 }),
                n.result.then(function (n) {
                  (e.removeEventListener("abort", r), t(n));
                }));
            })
      );
    }
    function ee() {
      return W != null &&
        W.generation === U &&
        !W.singleAttempt &&
        !W.controller.signal.aborted
        ? W
        : null;
    }
    function te(e, t) {
      t === void 0 && (t = null);
      var n = new AbortController(),
        r = null,
        o = se(n.signal, e, function (e) {
          r = e;
        }).finally(function () {
          var e, i;
          (((e = W) == null ? void 0 : e.result) === o && (W = null),
            ((i = q) == null ? void 0 : i.controller) === n && (q = null),
            ne(a),
            (a.stoppedIneligible = r !== "ready" && t != null && !oe(t)),
            !a.stoppedIneligible && a.generation === U && be(r));
        }),
        a = {
          controller: n,
          generation: U,
          result: o,
          singleAttempt: e,
          stoppedIneligible: !1,
          waiters: 0,
          wakeRequested: !1,
        };
      return ((W = a), a);
    }
    function ne(e) {
      e.wakeRequested &&
        W == null &&
        o("WAWebHatchVmCredentials").waWebHatchVmCredentials.dropForcedWake();
    }
    function re(e) {
      if (
        (Ue(),
        o("WAWebHatchVmSession").waWebHatchVmSession.connectedApi() != null)
      )
        return Promise.resolve("recovered");
      if (ae() || q != null) return Promise.resolve("stopped");
      var t = te(!0, e);
      return (
        t.waiters++,
        (q = { controller: t.controller, generation: U, isEligible: e }),
        t.result.then(function (e) {
          return t.stoppedIneligible ? "stopped" : ie(e);
        })
      );
    }
    function oe(e) {
      try {
        return e();
      } catch (e) {
        return !1;
      }
    }
    function ae() {
      return W != null || B != null;
    }
    function ie(e) {
      return e.kind === "ready"
        ? "recovered"
        : $.has(e.failure)
          ? "stopped"
          : "exhausted";
    }
    function le() {
      var e = q;
      e != null && !oe(e.isEligible) && ((q = null), e.controller.abort());
    }
    async function se(t, n, a) {
      if ((Ue(), Ce(), t.aborted)) return M;
      var i = U,
        l = new AbortController(),
        s = function () {
          return l.abort();
        };
      t.addEventListener("abort", s, { once: !0 });
      var u = He(s),
        c = null,
        d = M,
        m = !1,
        p = r("err")("Muse VM channel refused"),
        _ = function () {
          return l.signal.aborted || U !== i;
        },
        f = o("WAWebHatchVmConnectTimeline").hatchVmTimelineNow(),
        g = {
          attempts: 0,
          cycleStartedAtMs: f,
          deadlineReached: !1,
          lastDialWakeState: "not_applicable",
          lastFailureCause: null,
          lastFailureKind: null,
          retryThrew: !1,
        },
        h = function () {
          ((g.deadlineReached = !0), s());
        },
        y = function (t, r) {
          return !n && ce(t, { failCount: r, slowWake: m });
        },
        k;
      try {
        k = await o("WAExponentialBackoff").exponentialBackoff(
          {
            factor: C,
            jitter: b,
            maxTimeout: S,
            minTimeout: v,
            retries: L,
            signal: l.signal,
            timeoutIncludesTaskDuration: !1,
          },
          async function (e, t) {
            var n;
            if ((t === 1 && _e(d), t > 0 && !r("WAWebNetworkStatus").online)) {
              var o = d;
              if (((d = me(d, "offline")), !(await de(l.signal)))) return d;
              d = o;
            }
            if (_()) return d;
            g.attempts = t + 1;
            var a = await ue(l.signal, {
              attempt: g.attempts,
              cycleStartedAtMs: f,
            });
            if (
              (fe(g, a),
              (d = a.result),
              d.kind === "ready" ||
                ((m =
                  m || ((n = a.failure) == null ? void 0 : n.slowWake) === !0),
                _() || !y(d, t)))
            )
              return d;
            if (c == null || (m && !c.slow)) {
              var i;
              ((i = c) == null || i.clear(),
                (c = { clear: pe(h, m ? E : R), slow: m }));
            }
            return e(p);
          },
        );
      } catch (t) {
        (t !== p &&
          !(t instanceof o("WAAbortError").AbortError) &&
          ((g.retryThrew = !0),
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-vm: connect retry threw name=",
                  "",
                ])),
              je(t),
            )
            .sendLogs("hatch-vm-connect-retry-threw")),
          (k = d));
      } finally {
        var I;
        ((I = c) == null || I.clear(), t.removeEventListener("abort", s), u());
      }
      var T = { answer: k, isAbandoned: t.aborted, isStale: U !== i };
      return (
        n || (ge(g, T), he(g, T)),
        a(ve(g, T)),
        k.kind === "ready"
          ? k
          : t.aborted
            ? M
            : U !== i
              ? A
              : m && ce(k, { failCount: 0, slowWake: m })
                ? F
                : k
      );
    }
    function ue(e, t) {
      var n = o("WAWebHatchVmSession").waWebHatchVmSession.connectedApi();
      if (n != null)
        return Promise.resolve({
          failure: null,
          result: { api: n, kind: "ready" },
        });
      var r = Ie(t);
      r.demand.waiters++;
      var a = !0,
        i = function () {
          a && ((a = !1), r.demand.waiters--);
        };
      e.addEventListener("abort", i, { once: !0 });
      var l = function () {
        (i(), e.removeEventListener("abort", i));
      };
      return r.api.then(
        function (e) {
          return (
            l(),
            {
              failure: r.failure,
              result: e != null ? { api: e, kind: "ready" } : ke(r.failure),
            }
          );
        },
        function () {
          return (l(), { failure: r.failure, result: w });
        },
      );
    }
    function ce(e, t) {
      var n = t.failCount,
        r = t.slowWake;
      return e.kind !== "failed" || e.failure !== "channel" || e.cause == null
        ? !1
        : (r || n < y) && k.has(e.cause);
    }
    function de(e) {
      return new Promise(function (t) {
        if (e.aborted) {
          t(!1);
          return;
        }
        var n = function () {
          return t(!1);
        };
        e.addEventListener("abort", n, { once: !0 });
        var o = function () {
          (e.removeEventListener("abort", n), t(!e.aborted));
        };
        r("WAWebNetworkStatus").waitIfOffline().then(o, o);
      });
    }
    function me(e, t) {
      return e.kind === "failed"
        ? { cause: t, failure: e.failure, kind: "failed" }
        : e;
    }
    function pe(e, t) {
      var n = self.setTimeout(e, t);
      return function () {
        return self.clearTimeout(n);
      };
    }
    function _e(e) {
      var t = e.kind === "failed" ? e.cause : null;
      o("WALogger").WARN(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "hatch-vm: connect retrying cause=",
            "",
          ])),
        String(t),
      );
    }
    function fe(e, t) {
      var n = t.failure,
        r = t.result;
      if (r.kind === "failed" && !$.has(r.failure)) {
        var o, a, i;
        ((e.lastFailureCause = (o = r.cause) != null ? o : r.failure),
          (e.lastFailureKind = r.failure),
          (e.retryThrew = r.failure === "threw"),
          (e.lastDialWakeState =
            (a =
              n == null || (i = n.dialDiagnostics) == null
                ? void 0
                : i.wakeAtEnd) != null
              ? a
              : e.lastDialWakeState));
      }
    }
    function ge(e, t) {
      try {
        var n = Re(e, t);
        e: {
          if (n === "recovered") {
            r("WAWebODS").incr("web.hatch.vm.connect_cycle.recovered");
            break e;
          }
          if (n === "exhausted") {
            r("WAWebODS").incr("web.hatch.vm.connect_cycle.exhausted");
            break e;
          }
          if (n === "failed") {
            r("WAWebODS").incr("web.hatch.vm.connect_cycle.failed");
            break e;
          }
          if (
            (n === "abandoned" || n === null) &&
            (n === "abandoned" || t.isAbandoned)
          ) {
            r("WAWebODS").incr("web.hatch.vm.connect_cycle.abandoned");
            break e;
          }
          if ((n === "stale" || n === null) && (n === "stale" || t.isStale)) {
            r("WAWebODS").incr("web.hatch.vm.connect_cycle.stale");
            break e;
          }
          if (n === null && t.answer.kind === "ready") {
            r("WAWebODS").incr(
              "web.hatch.vm.connect_cycle.first_attempt_success",
            );
            break e;
          }
          return;
        }
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-vm: could not count connection cycle",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function he(e, t) {
      try {
        var n = Re(e, t),
          a = e.attempts,
          i = e.cycleStartedAtMs,
          l = e.lastDialWakeState,
          s = e.lastFailureCause;
        o("WAWebHatchVmConnectTimeline").logHatchVmCycleTimeline({
          attempts: a,
          cycleStartedAtMs: i,
          lastFailureCause: s,
          isAbandoned: t.isAbandoned,
          isStale: t.isStale,
          result: n,
        });
        e: {
          var u = n;
          if (u == null || u === "recovered") return;
          {
            var m = u,
              p = Le(e, t.answer),
              _ = o("WAWebHatchVmConnectTimeline").readHatchVmCycleFailureStage(
                e.lastFailureKind,
                p,
              ),
              f = o("WAWebHatchVmConnectTimeline").readHatchVmCycleStopReason({
                result: m,
                deadlineReached: e.deadlineReached,
                retryThrew: e.retryThrew,
              });
            o("WALogger")
              .LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-vm: connect cycle result=",
                    " attempts=",
                    " cause=",
                    " failure_stage=",
                    " stop_reason=",
                    " last_dial_wake_state=",
                    "",
                  ])),
                m,
                a,
                p,
                _,
                f,
                l,
              )
              .sendLogs(Ee(m, a));
            break e;
          }
        }
      } catch (e) {
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-vm: could not log connection cycle",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function ye(e) {
      return (
        K.add(e),
        function () {
          K.delete(e);
        }
      );
    }
    function Ce() {
      X ||
        ((X = !0),
        ye(function (e) {
          return o("WAWebHatchVmBackgroundRedial").noteHatchVmCycleEnd(e, Q);
        }));
    }
    function be(e) {
      if (e != null)
        for (var t of Array.from(K))
          try {
            t(e);
          } catch (e) {
            o("WALogger")
              .WARN(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-vm: a cycle end listener failed name=",
                    "",
                  ])),
                je(e),
              )
              .sendLogs("hatch-vm-cycle-end-listener-failed");
          }
    }
    function ve(e, t) {
      return t.isStale
        ? null
        : (function (n) {
            return n === "recovered"
              ? "ready"
              : n === "exhausted" ||
                  (n === "abandoned" && O.has(Le(e, t.answer)))
                ? "retryable"
                : n === "failed"
                  ? Se(t.answer)
                    ? "final"
                    : "other"
                  : t.answer.kind === "ready"
                    ? "ready"
                    : "other";
          })(Re(e, t));
    }
    function Se(e) {
      return e.kind === "failed" && T.has(e.cause);
    }
    function Re(e, t) {
      var n = t.answer,
        r = t.isAbandoned,
        o = t.isStale;
      return e.lastFailureCause == null
        ? null
        : n.kind === "ready"
          ? "recovered"
          : r
            ? "abandoned"
            : o
              ? "stale"
              : ce(n, { failCount: 0, slowWake: !1 }) || n.cause === "offline"
                ? "exhausted"
                : "failed";
    }
    function Le(e, t) {
      var n;
      if (t.kind === "failed" && !$.has(t.failure)) {
        var r;
        return (r = t.cause) != null ? r : t.failure;
      }
      return (n = e.lastFailureCause) != null ? n : "none";
    }
    function Ee(e, t) {
      var n,
        r = x[e],
        o =
          (n = r.find(function (e) {
            var n = e.maxAttempts;
            return t <= n;
          })) != null
            ? n
            : r[r.length - 1];
      return o.reason;
    }
    function ke(e) {
      var t,
        n = e == null ? void 0 : e.cause,
        r = (t = e == null ? void 0 : e.current) != null ? t : "no_api";
      return n == null
        ? { failure: r, kind: "failed" }
        : { cause: n, failure: r, kind: "failed" };
    }
    function Ie(e) {
      if (B == null) {
        var t = {
            attempt: e.attempt,
            cause: null,
            credentials: null,
            current: null,
            detail: null,
            slowWake: !1,
            timeline: e,
          },
          n = { waiters: 0 },
          r = Te(t, n).finally(function () {
            var e;
            ((e = B) == null ? void 0 : e.api) === r && (B = null);
          });
        B = { api: r, demand: n, failure: t };
      }
      return B;
    }
    async function Te(e, t) {
      var n = U;
      V = n;
      var r = await Pe(e, function () {
        return (le(), $e(n, t));
      });
      if (U !== n)
        return (
          V === n && Qe(),
          (e.current = "stale_generation"),
          (e.cause = null),
          null
        );
      if (r == null) {
        var o;
        (Be(e), De(e), (o = e.current) != null || (e.current = "no_api"));
      } else G = !0;
      return r;
    }
    function De(e) {
      var t = e.cause,
        n = e.credentials;
      if (n != null && t != null && e.current === "channel" && I.has(t)) {
        var r = W,
          a = xe(r, t),
          i = o("WAWebHatchVmCredentials").waWebHatchVmCredentials.refreshVm(
            n,
            { wake: a },
          );
        a && i && r != null && (r.wakeRequested = !0);
      }
    }
    function xe(e, t) {
      return e != null && !e.singleAttempt && !e.wakeRequested && k.has(t);
    }
    function $e(e, t) {
      return U === e && t.waiters > 0;
    }
    async function Pe(e, t) {
      var n = await o(
        "WAWebHatchVmCredentials",
      ).waWebHatchVmCredentials.resolve();
      if (n.kind !== "ok") return Me(e, "credentials", n.detail, n.cause);
      var r = n.credentials;
      ((e.credentials = r), (e.slowWake = n.slowWake === !0));
      try {
        var a = await Ne({
          credentials: r,
          isStillWanted: t,
          timeline: e.timeline,
          wakeBeforeDial: n.wakeBeforeDial,
        });
        if (a === N)
          return Me(
            e,
            "credentials",
            "A known confidential VM answered as standard",
            "cvm_downgrade_refused",
          );
        if (a === P) return Me(e, "aborted", null, null);
        if (a != null)
          return (
            (e.dialDiagnostics = a.dialDiagnostics),
            (e.preOpenFailure = a.preOpenFailure),
            (e.wakeBeforeDial = a.wakeBeforeDial),
            Me(e, "channel", a.detail, a.cause)
          );
      } catch (t) {
        return Me(e, "threw", t, null);
      }
      return (
        o("WAWebHatchVmCredentials").waWebHatchVmCredentials.markVmConnected(r),
        o("WAWebHatchVmSession").waWebHatchVmSession.connectedApi()
      );
    }
    async function Ne(e) {
      var t = e.credentials,
        n = e.isStillWanted,
        r = await o("WAWebHatchCvmConnect").refuseHatchCvmDowngrade(t);
      return r
        ? N
        : (n() && o("WAWebHatchCvmConnect").recordHatchVmType(t),
          t.confidential === !0 ? we(e) : Ae(e));
    }
    function Me(e, t, n, r) {
      return ((e.current = t), (e.cause = r), (e.detail = n), null);
    }
    async function we(e) {
      var t = e.credentials,
        n = e.isStillWanted,
        a = e.timeline,
        i = e.wakeBeforeDial;
      if (!n()) return P;
      var l = await o("WAWebHatchCvmConnect").connectHatchConfidentialVm({
        acceptLanguage: r("WAWebL10N").getFullLocale(),
        credentials: t,
        isStillWanted: n,
        timeline: a,
        wakeBeforeDial: i,
      });
      return (l == null ? void 0 : l.cause) === "superseded" ? P : l;
    }
    async function Ae(e) {
      var t = e.credentials,
        n = e.isStillWanted,
        a = e.timeline,
        i = e.wakeBeforeDial;
      if (!n()) return P;
      o("WAWebHatchCvmConnect").reportHatchStandardDialWithStoredCvmKey();
      var l = o("WAWebHatchVmConnectTimeline").startHatchVmDialLog({
          credentials: t,
          timeline: a,
          wakeBeforeDial: i,
        }),
        s = await o("WAWebHatchVmSession").waWebHatchVmSession.connect({
          acceptLanguage: r("WAWebL10N").getFullLocale(),
          credentials: t,
        });
      e: {
        var u = s;
        if (
          ((typeof u == "object" && u !== null) || typeof u == "function") &&
          u.kind === "Ready"
        ) {
          return (l("ready"), null);
          break e;
        }
        if (
          ((typeof u == "object" && u !== null) || typeof u == "function") &&
          u.kind === "Failure" &&
          "cause" in u &&
          "detail" in u
        ) {
          var c = u.cause,
            d = u.detail;
          return {
            cause: c,
            detail: d,
            dialDiagnostics: l(c),
            preOpenFailure: s.preOpenFailure,
            wakeBeforeDial: i,
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            u,
        );
      }
    }
    var Fe = {
      duration: "unknown",
      wakeAtDial: "unknown",
      wakeAtEnd: "unknown",
    };
    function Oe(e) {
      return e != null ? e : Fe;
    }
    function Be(e) {
      var t = e.cause,
        n = e.current,
        r = e.detail,
        a = e.wakeBeforeDial;
      if (!(n == null || n === "aborted")) {
        var i = We(),
          l = i.host,
          s = i.navOnline,
          u = i.online,
          c = i.reconnect,
          d = i.visible,
          m = e.attempt,
          g = e.dialDiagnostics,
          h = Oe(g),
          y = h.duration,
          C = h.wakeAtDial,
          b = h.wakeAtEnd,
          v = (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              "cause" in e &&
              (e.cause === null || e.cause === void 0)
            )
              return o("WALogger").WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-vm: connect failed reason=",
                    " attempt=",
                    " online=",
                    " nav_online=",
                    " visible=",
                    " reconnect=",
                    " host=",
                    "",
                  ])),
                n,
                m,
                u,
                s,
                d,
                c,
                l,
              );
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              ((typeof e.preOpenFailure == "object" &&
                e.preOpenFailure !== null) ||
                typeof e.preOpenFailure == "function") &&
              "event" in e.preOpenFailure &&
              "requestId" in e.preOpenFailure
            ) {
              var r = e.preOpenFailure.event,
                i = e.preOpenFailure.requestId;
              return o("WALogger").WARN(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-vm: connect failed reason=",
                    " cause=",
                    " attempt=",
                    " online=",
                    " nav_online=",
                    " visible=",
                    " reconnect=",
                    " host=",
                    " socket_event=",
                    " wake_before_dial=",
                    " wake_at_dial=",
                    " wake_at_failure=",
                    " dial_duration=",
                    "",
                  ])),
                n,
                t,
                m,
                u,
                s,
                d,
                c,
                l,
                r,
                a,
                C,
                b,
                y,
              );
            }
            return o("WALogger").WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-vm: connect failed reason=",
                  " cause=",
                  " attempt=",
                  " online=",
                  " nav_online=",
                  " visible=",
                  " reconnect=",
                  " host=",
                  "",
                ])),
              n,
              t,
              m,
              u,
              s,
              d,
              c,
              l,
            );
          })(e);
        v.sendLogs("hatch-vm-connect-failed");
      }
    }
    function We() {
      var e, t;
      return {
        host: qe(),
        navOnline:
          ((e = self.navigator) == null ? void 0 : e.onLine) === !1 ? 0 : 1,
        online: r("WAWebNetworkStatus").online ? 1 : 0,
        reconnect: G ? 1 : 0,
        visible:
          ((t = self.document) == null ? void 0 : t.visibilityState) ===
          "visible"
            ? 1
            : 0,
      };
    }
    function qe() {
      try {
        return (function (e) {
          return e === "WEB"
            ? "web"
            : e === "PWA"
              ? "pwa"
              : e === "WIN_HYBRID"
                ? "win_hybrid"
                : "other";
        })(o("WAWebWamPlatform").getWamPlatform());
      } catch (e) {
        return "other";
      }
    }
    function Ue() {
      z ||
        ((z = !0),
        (H = Ke() !== D.Unlinked),
        r("WAWebHatchLinkedStatusManager").subscribeToLinkedStatus(function () {
          var e = Ke();
          if (e !== D.Unknown) {
            var t = H;
            if (((H = e === D.Linked), t && !H)) {
              (U++,
                o("WAWebHatchVmBackgroundRedial").stopHatchVmBackgroundRedial(),
                Qe(),
                o("WAWebHatchCvmSecretPref").clearHatchCvmState(),
                o("WALogger").LOG(
                  g ||
                    (g = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-vm: cleared on unlink",
                    ])),
                ));
              for (var n of Array.from(j)) Ge(n);
            }
          }
        }));
    }
    function Ve() {
      return (Ue(), U);
    }
    function He(e) {
      return (
        Ue(),
        j.add(e),
        function () {
          j.delete(e);
        }
      );
    }
    function Ge(e) {
      try {
        e();
      } catch (e) {
        o("WALogger")
          .WARN(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-vm: an account change listener failed name=",
                "",
              ])),
            je(e),
          )
          .sendLogs("hatch-vm-account-listener-failed");
      }
    }
    var ze = new Set([
      "AggregateError",
      "Error",
      "EvalError",
      "RangeError",
      "ReferenceError",
      "SyntaxError",
      "TypeError",
      "URIError",
    ]);
    function je(e) {
      if (!(e instanceof Error)) return typeof e;
      var t;
      try {
        t = e.name;
      } catch (e) {
        return "Error";
      }
      return typeof t == "string" && ze.has(t) ? t : "Error";
    }
    function Ke() {
      return (function (e) {
        if (e === "linked") return D.Linked;
        if (e === "unlinked") return D.Unlinked;
        if (e == null) return D.Unknown;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(
        r("WAWebHatchLinkedStatusManager").getLastConfirmedLinkedStatusState(),
      );
    }
    function Qe() {
      ((B = null), (W = null));
      var e = q;
      (e != null && e.generation !== U && ((q = null), e.controller.abort()),
        (G = !1),
        o("WAWebHatchCvmAttestedVms").clearHatchCvmAttestedVms(),
        o("WAWebHatchVmCredentials").waWebHatchVmCredentials.invalidate(),
        o("WAWebHatchVmSession").waWebHatchVmSession.disconnect());
    }
    ((l.connectHatchVmApi = Y),
      (l.connectHatchVmApiWithResult = J),
      (l.redialHatchVmOnce = re),
      (l.isHatchVmConnecting = ae),
      (l.subscribeToHatchVmCycleEnd = ye),
      (l.getHatchVmAccountGeneration = Ve),
      (l.subscribeToHatchVmAccountChange = He));
  },
  98,
);
