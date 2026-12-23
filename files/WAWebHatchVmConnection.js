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
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchLinkedStatusManager",
    "WAWebHatchVmBackgroundRedial",
    "WAWebHatchVmConnectTimeline",
    "WAWebHatchVmCredentials",
    "WAWebHatchVmReliabilityRun",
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
      y,
      C = 5,
      b = 2,
      v = 0.1,
      S = 2e3,
      R = 3e4,
      L = 6e4,
      E = 8,
      k = 135e3,
      I = new Set(["handshake_timeout", "unreachable", "ws_dropped"]),
      T = new Set([
        "attestation_rejected",
        "handshake_failed",
        "handshake_timeout",
        "unreachable",
        "ws_dropped",
      ]),
      D = new Set([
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
      x = n("$InternalEnum").Mirrored(["Linked", "Unlinked", "Unknown"]),
      $ = {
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
      P = new Set(["aborted", "stale_generation"]),
      N = "abandoned",
      M = "downgrade_refused",
      w = { failure: "aborted", kind: "failed" },
      A = { failure: "threw", kind: "failed" },
      F = { failure: "stale_generation", kind: "failed" },
      O = { cause: "not_running", failure: "credentials", kind: "failed" },
      B = new Set([
        "handshake_timeout",
        "offline",
        "unreachable",
        "ws_dropped",
      ]),
      W = null,
      q = null,
      U = null,
      V = 0,
      H = 0,
      G = !1,
      z = !1,
      j = !1,
      K = new Set(),
      Q = new Set(),
      X = {
        dial: oe,
        hasSession: function () {
          return (
            o("WAWebHatchVmSession").waWebHatchVmSession.connectedApi() != null
          );
        },
        isConnecting: ie,
      },
      Y = !1;
    function J() {
      return Z().then(function (e) {
        return e.kind === "ready" ? e.api : null;
      });
    }
    function Z(e) {
      if ((Ge(), (e == null ? void 0 : e.aborted) === !0))
        return Promise.resolve(w);
      var t = o("WAWebHatchVmSession").waWebHatchVmSession.connectedApi();
      return t != null ? Promise.resolve({ kind: "ready", api: t }) : ee(e);
    }
    function ee(e) {
      var t,
        n = (t = te()) != null ? t : ne(!1);
      return (
        n.waiters++,
        e == null
          ? n.result
          : new Promise(function (t) {
              var r = function () {
                (n.waiters--,
                  n.waiters === 0 &&
                    (n.controller.abort(), q === n && (q = null), re(n)),
                  t(w));
              };
              (e.addEventListener("abort", r, { once: !0 }),
                n.result.then(function (n) {
                  (e.removeEventListener("abort", r), t(n));
                }));
            })
      );
    }
    function te() {
      return q != null &&
        q.generation === V &&
        !q.singleAttempt &&
        !q.controller.signal.aborted
        ? q
        : null;
    }
    function ne(e, t) {
      t === void 0 && (t = null);
      var n = new AbortController(),
        r = null,
        o = ue(n.signal, e, function (e) {
          r = e;
        }).finally(function () {
          var e, i;
          (((e = q) == null ? void 0 : e.result) === o && (q = null),
            ((i = U) == null ? void 0 : i.controller) === n && (U = null),
            re(a),
            (a.stoppedIneligible = r !== "ready" && t != null && !ae(t)),
            !a.stoppedIneligible && a.generation === V && Re(r));
        }),
        a = {
          controller: n,
          generation: V,
          result: o,
          singleAttempt: e,
          stoppedIneligible: !1,
          waiters: 0,
          wakeRequested: !1,
        };
      return ((q = a), a);
    }
    function re(e) {
      e.wakeRequested &&
        q == null &&
        o("WAWebHatchVmCredentials").waWebHatchVmCredentials.dropForcedWake();
    }
    function oe(e) {
      if (
        (Ge(),
        o("WAWebHatchVmSession").waWebHatchVmSession.connectedApi() != null)
      )
        return Promise.resolve("recovered");
      if (ie() || U != null) return Promise.resolve("stopped");
      var t = ne(!0, e);
      return (
        t.waiters++,
        (U = { controller: t.controller, generation: V, isEligible: e }),
        t.result.then(function (e) {
          return t.stoppedIneligible ? "stopped" : le(e);
        })
      );
    }
    function ae(e) {
      try {
        return e();
      } catch (e) {
        return !1;
      }
    }
    function ie() {
      return q != null || W != null;
    }
    function le(e) {
      return e.kind === "ready"
        ? "recovered"
        : P.has(e.failure)
          ? "stopped"
          : "exhausted";
    }
    function se() {
      var e = U;
      e != null && !ae(e.isEligible) && ((U = null), e.controller.abort());
    }
    async function ue(t, n, a) {
      if ((Ge(), Se(), t.aborted)) return w;
      var i = o("WAWebHatchVmReliabilityRun").startHatchVmReliabilityRun(
          z,
          V +
            ":" +
            o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
        ),
        l = V,
        s = new AbortController(),
        u = function () {
          return s.abort();
        };
      t.addEventListener("abort", u, { once: !0 });
      var c = je(u),
        d = null,
        m = w,
        p = !1,
        _ = r("err")("Muse VM channel refused"),
        f = function () {
          return s.signal.aborted || V !== l;
        },
        g = o("WAWebHatchVmConnectTimeline").hatchVmTimelineNow(),
        h = {
          attempts: 0,
          cycleStartedAtMs: g,
          deadlineReached: !1,
          lastDial: null,
          lastFailureCause: null,
          lastFailureKind: null,
          retryThrew: !1,
        },
        y = function () {
          ((h.deadlineReached = !0), u());
        },
        C = function (t, r) {
          return !n && de(t, { failCount: r, slowWake: p });
        },
        I;
      try {
        I = await o("WAExponentialBackoff").exponentialBackoff(
          {
            factor: b,
            jitter: v,
            maxTimeout: R,
            minTimeout: S,
            retries: E,
            signal: s.signal,
            timeoutIncludesTaskDuration: !1,
          },
          async function (e, t) {
            var o;
            if ((t === 1 && fe(m), t > 0 && !r("WAWebNetworkStatus").online)) {
              var a = m;
              if (((m = pe(m, "offline")), !(await me(s.signal)))) return m;
              m = a;
            }
            if (f()) return m;
            h.attempts = t + 1;
            var i = await ce(s.signal, {
              attempt: h.attempts,
              cycleStartedAtMs: g,
              singleAttempt: n,
            });
            if (
              (ge(h, i),
              (m = i.result),
              m.kind === "ready" ||
                ((p =
                  p || ((o = i.failure) == null ? void 0 : o.slowWake) === !0),
                f() || !C(m, t)))
            )
              return m;
            if (d == null || (p && !d.slow)) {
              var l;
              ((l = d) == null || l.clear(),
                (d = { clear: _e(y, p ? k : L), slow: p }));
            }
            return e(_);
          },
        );
      } catch (t) {
        (t !== _ &&
          !(t instanceof o("WAAbortError").AbortError) &&
          ((h.retryThrew = !0),
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-vm: connect retry threw name=",
                  "",
                ])),
              Xe(t),
            )
            .sendLogs("hatch-vm-connect-retry-threw")),
          (I = m));
      } finally {
        var T;
        ((T = d) == null || T.clear(), t.removeEventListener("abort", u), c());
      }
      var D = { answer: I, isAbandoned: t.aborted, isStale: V !== l },
        x = p && de(I, { failCount: 0, slowWake: p });
      return (
        he(i, x ? babelHelpers.extends({}, D, { answer: O }) : D),
        n || (Ce(h, D), be(h, D)),
        a(Le(h, D)),
        I.kind === "ready" ? I : t.aborted ? w : V !== l ? F : x ? O : I
      );
    }
    function ce(e, t) {
      var n = o("WAWebHatchVmSession").waWebHatchVmSession.connectedApi();
      if (n != null)
        return Promise.resolve({
          failure: null,
          result: { api: n, kind: "ready" },
        });
      var r = xe(t);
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
              result: e != null ? { api: e, kind: "ready" } : De(r.failure),
            }
          );
        },
        function () {
          return (l(), { failure: r.failure, result: A });
        },
      );
    }
    function de(e, t) {
      var n = t.failCount,
        r = t.slowWake;
      return e.kind !== "failed" || e.failure !== "channel" || e.cause == null
        ? !1
        : (r || n < C) && I.has(e.cause);
    }
    function me(e) {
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
    function pe(e, t) {
      return e.kind === "failed"
        ? { cause: t, failure: e.failure, kind: "failed" }
        : e;
    }
    function _e(e, t) {
      var n = self.setTimeout(e, t);
      return function () {
        return self.clearTimeout(n);
      };
    }
    function fe(e) {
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
    function ge(e, t) {
      var n = t.failure,
        r = t.result;
      if (r.kind === "failed" && !P.has(r.failure)) {
        var o, a;
        ((e.lastFailureCause = (o = r.cause) != null ? o : r.failure),
          (e.lastFailureKind = r.failure),
          (e.retryThrew = r.failure === "threw"),
          (e.lastDial =
            (a = n == null ? void 0 : n.dialDiagnostics) != null
              ? a
              : e.lastDial));
      }
    }
    function he(e, t) {
      try {
        var n;
        e(ye(t), t.isStale ? null : (n = W) == null ? void 0 : n.api);
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-vm: could not log connect run",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function ye(e) {
      var t = e.answer,
        n = e.isAbandoned,
        r = e.isStale;
      return t.kind === "ready"
        ? { kind: "connected" }
        : r
          ? { cause: "superseded", kind: "failed" }
          : n || P.has(t.failure)
            ? { kind: "cancelled" }
            : { cause: t.cause, kind: "failed" };
    }
    function Ce(e, t) {
      try {
        var n = ke(e, t);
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
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-vm: could not count connection cycle",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function be(e, t) {
      try {
        var n = ke(e, t),
          a = e.attempts,
          i = e.cycleStartedAtMs,
          l = e.lastDial,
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
            var c,
              p,
              _,
              f = u,
              g = Ie(e, t.answer),
              h = o("WAWebHatchVmConnectTimeline").readHatchVmCycleFailureStage(
                e.lastFailureKind,
                g,
              ),
              y = o("WAWebHatchVmConnectTimeline").readHatchVmCycleStopReason({
                result: f,
                deadlineReached: e.deadlineReached,
                retryThrew: e.retryThrew,
              }),
              C =
                (c = l == null ? void 0 : l.wakeAtEnd) != null
                  ? c
                  : "not_applicable",
              b =
                (p =
                  l == null ||
                  (_ = l.wakeTiming) == null ||
                  (_ = _.settled) == null
                    ? void 0
                    : _.outcome) != null
                  ? p
                  : C;
            o("WALogger")
              .LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-vm: connect cycle result=",
                    " attempts=",
                    " cause=",
                    " failure_stage=",
                    " stop_reason=",
                    " last_dial_wake_state=",
                    " (same wake at cycle end: ",
                    ")",
                  ])),
                f,
                a,
                g,
                h,
                y,
                C,
                b,
              )
              .sendLogs(Te(f, a));
            break e;
          }
        }
      } catch (e) {
        o("WALogger")
          .WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-vm: could not log connection cycle",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function ve(e) {
      return (
        Q.add(e),
        function () {
          Q.delete(e);
        }
      );
    }
    function Se() {
      Y ||
        ((Y = !0),
        ve(function (e) {
          return o("WAWebHatchVmBackgroundRedial").noteHatchVmCycleEnd(e, X);
        }));
    }
    function Re(e) {
      if (e != null)
        for (var t of Array.from(Q))
          try {
            t(e);
          } catch (e) {
            o("WALogger")
              .WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-vm: a cycle end listener failed name=",
                    "",
                  ])),
                Xe(e),
              )
              .sendLogs("hatch-vm-cycle-end-listener-failed");
          }
    }
    function Le(e, t) {
      return t.isStale
        ? null
        : (function (n) {
            return n === "recovered"
              ? "ready"
              : n === "exhausted" ||
                  (n === "abandoned" && B.has(Ie(e, t.answer)))
                ? "retryable"
                : n === "failed"
                  ? Ee(t.answer)
                    ? "final"
                    : "other"
                  : t.answer.kind === "ready"
                    ? "ready"
                    : "other";
          })(ke(e, t));
    }
    function Ee(e) {
      return e.kind === "failed" && D.has(e.cause);
    }
    function ke(e, t) {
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
              : de(n, { failCount: 0, slowWake: !1 }) || n.cause === "offline"
                ? "exhausted"
                : "failed";
    }
    function Ie(e, t) {
      var n;
      if (t.kind === "failed" && !P.has(t.failure)) {
        var r;
        return (r = t.cause) != null ? r : t.failure;
      }
      return (n = e.lastFailureCause) != null ? n : "none";
    }
    function Te(e, t) {
      var n,
        r = $[e],
        o =
          (n = r.find(function (e) {
            var n = e.maxAttempts;
            return t <= n;
          })) != null
            ? n
            : r[r.length - 1];
      return o.reason;
    }
    function De(e) {
      var t,
        n = e == null ? void 0 : e.cause,
        r = (t = e == null ? void 0 : e.current) != null ? t : "no_api";
      return n == null
        ? { failure: r, kind: "failed" }
        : { cause: n, failure: r, kind: "failed" };
    }
    function xe(e) {
      if (W == null) {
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
          r = $e(t, n).finally(function () {
            var e;
            ((e = W) == null ? void 0 : e.api) === r && (W = null);
          });
        W = { api: r, demand: n, failure: t };
      }
      return W;
    }
    async function $e(e, t) {
      var n = V;
      H = n;
      var r = await we(e, function () {
        return (se(), Me(n, t));
      });
      if (V !== n)
        return (
          H === n && Je(),
          (e.current = "stale_generation"),
          (e.cause = null),
          null
        );
      if (r == null) {
        var o;
        (Ue(e), Pe(e), (o = e.current) != null || (e.current = "no_api"));
      } else z = !0;
      return r;
    }
    function Pe(e) {
      var t = e.cause,
        n = e.credentials;
      if (n != null && t != null && e.current === "channel" && T.has(t)) {
        var r = q,
          a = Ne(r, t),
          i = o("WAWebHatchVmCredentials").waWebHatchVmCredentials.refreshVm(
            n,
            { wake: a },
          );
        a && i && r != null && (r.wakeRequested = !0);
      }
    }
    function Ne(e, t) {
      return e != null && !e.singleAttempt && !e.wakeRequested && I.has(t);
    }
    function Me(e, t) {
      return V === e && t.waiters > 0;
    }
    async function we(e, t) {
      var n = await o(
        "WAWebHatchVmCredentials",
      ).waWebHatchVmCredentials.resolve();
      if (n.kind !== "ok") return Fe(e, "credentials", n.detail, n.cause);
      o("WAWebHatchVmReliabilityRun").noteHatchVmRunResolved();
      var r = n.credentials;
      ((e.credentials = r), (e.slowWake = n.slowWake === !0));
      try {
        var a = await Ae({
          credentials: r,
          isStillWanted: t,
          timeline: e.timeline,
          wakeBeforeDial: n.wakeBeforeDial,
        });
        if (a === M)
          return Fe(
            e,
            "credentials",
            "A known confidential VM answered as standard",
            "cvm_downgrade_refused",
          );
        if (a === N) return Fe(e, "aborted", null, null);
        if (a != null)
          return (
            (e.dialDiagnostics = a.dialDiagnostics),
            (e.preOpenFailure = a.preOpenFailure),
            (e.wakeBeforeDial = a.wakeBeforeDial),
            Fe(e, "channel", a.detail, a.cause)
          );
      } catch (t) {
        return Fe(e, "threw", t, null);
      }
      return (
        o("WAWebHatchVmCredentials").waWebHatchVmCredentials.markVmConnected(r),
        o("WAWebHatchVmSession").waWebHatchVmSession.connectedApi()
      );
    }
    async function Ae(e) {
      var t = e.credentials,
        n = e.isStillWanted,
        r = await o("WAWebHatchCvmConnect").refuseHatchCvmDowngrade(t);
      return r
        ? M
        : (n() && o("WAWebHatchCvmConnect").recordHatchVmType(t),
          t.confidential === !0 ? Oe(e) : Be(e));
    }
    function Fe(e, t, n, r) {
      return ((e.current = t), (e.cause = r), (e.detail = n), null);
    }
    async function Oe(e) {
      var t = e.credentials,
        n = e.isStillWanted,
        a = e.timeline,
        i = e.wakeBeforeDial;
      if (!n()) return N;
      var l = await o("WAWebHatchCvmConnect").connectHatchConfidentialVm({
        acceptLanguage: r("WAWebL10N").getFullLocale(),
        credentials: t,
        isStillWanted: n,
        timeline: a,
        wakeBeforeDial: i,
      });
      return (l == null ? void 0 : l.cause) === "superseded" ? N : l;
    }
    async function Be(e) {
      var t = e.credentials,
        n = e.isStillWanted,
        a = e.timeline,
        i = e.wakeBeforeDial;
      if (!n()) return N;
      o("WAWebHatchCvmConnect").reportHatchStandardDialWithStoredCvmKey();
      var l = o("WAWebHatchVmConnectTimeline").startHatchVmDialLog({
          credentials: t,
          timeline: a,
          wakeBeforeDial: i,
        }),
        s = o("WAWebHatchVmReliabilityRun").startHatchVmRunDial(),
        u;
      try {
        u = await o("WAWebHatchVmSession").waWebHatchVmSession.connect({
          acceptLanguage: r("WAWebL10N").getFullLocale(),
          credentials: t,
        });
      } finally {
        s(u);
      }
      e: {
        var c = u;
        if (
          ((typeof c == "object" && c !== null) || typeof c == "function") &&
          c.kind === "Ready"
        ) {
          return (l("ready"), null);
          break e;
        }
        if (
          ((typeof c == "object" && c !== null) || typeof c == "function") &&
          c.kind === "Failure" &&
          "cause" in c &&
          "detail" in c
        ) {
          var d = c.cause,
            m = c.detail;
          return {
            cause: d,
            detail: m,
            dialDiagnostics: l(d),
            preOpenFailure: u.preOpenFailure,
            wakeBeforeDial: i,
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            c,
        );
      }
    }
    var We = {
      duration: "unknown",
      wakeAtDial: "unknown",
      wakeAtEnd: "unknown",
    };
    function qe(e) {
      return e != null ? e : We;
    }
    function Ue(e) {
      var t = e.cause,
        n = e.current,
        r = e.detail,
        a = e.wakeBeforeDial;
      if (!(n == null || n === "aborted")) {
        var i = Ve(),
          l = i.host,
          s = i.navOnline,
          u = i.online,
          c = i.reconnect,
          d = i.visible,
          m = e.attempt,
          p = e.dialDiagnostics,
          h = e.timeline,
          y = qe(p),
          C = y.duration,
          b = y.wakeAtDial,
          v = y.wakeAtEnd,
          S = (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              "cause" in e &&
              (e.cause === null || e.cause === void 0)
            )
              return o("WALogger").WARN(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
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
                    " socket_event=",
                    " wake_before_dial=",
                    " wake_at_dial=",
                    " wake_at_failure=",
                    " dial_duration=",
                    " (started by background redial: ",
                    ")",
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
                b,
                v,
                C,
                h.singleAttempt,
              );
            }
            return o("WALogger").WARN(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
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
        S.sendLogs("hatch-vm-connect-failed");
      }
    }
    function Ve() {
      var e, t;
      return {
        host: He(),
        navOnline:
          ((e = self.navigator) == null ? void 0 : e.onLine) === !1 ? 0 : 1,
        online: r("WAWebNetworkStatus").online ? 1 : 0,
        reconnect: z ? 1 : 0,
        visible:
          ((t = self.document) == null ? void 0 : t.visibilityState) ===
          "visible"
            ? 1
            : 0,
      };
    }
    function He() {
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
    function Ge() {
      j ||
        ((j = !0),
        (G = Ye() !== x.Unlinked),
        r("WAWebHatchLinkedStatusManager").subscribeToLinkedStatus(function () {
          var e = Ye();
          if (e !== x.Unknown) {
            var t = G;
            if (((G = e === x.Linked), t && !G)) {
              (V++,
                o("WAWebHatchVmBackgroundRedial").stopHatchVmBackgroundRedial(),
                Je(),
                o("WAWebHatchCvmSecretPref").clearHatchCvmState(),
                o("WALogger").LOG(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-vm: cleared on unlink",
                    ])),
                ));
              for (var n of Array.from(K)) Ke(n);
            }
          }
        }));
    }
    function ze() {
      return (Ge(), V);
    }
    function je(e) {
      return (
        Ge(),
        K.add(e),
        function () {
          K.delete(e);
        }
      );
    }
    function Ke(e) {
      try {
        e();
      } catch (e) {
        o("WALogger")
          .WARN(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-vm: an account change listener failed name=",
                "",
              ])),
            Xe(e),
          )
          .sendLogs("hatch-vm-account-listener-failed");
      }
    }
    var Qe = new Set([
      "AggregateError",
      "Error",
      "EvalError",
      "RangeError",
      "ReferenceError",
      "SyntaxError",
      "TypeError",
      "URIError",
    ]);
    function Xe(e) {
      if (!(e instanceof Error)) return typeof e;
      var t;
      try {
        t = e.name;
      } catch (e) {
        return "Error";
      }
      return typeof t == "string" && Qe.has(t) ? t : "Error";
    }
    function Ye() {
      return (function (e) {
        if (e === "linked") return x.Linked;
        if (e === "unlinked") return x.Unlinked;
        if (e == null) return x.Unknown;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(
        r("WAWebHatchLinkedStatusManager").getLastConfirmedLinkedStatusState(),
      );
    }
    function Je() {
      ((W = null), (q = null));
      var e = U;
      (e != null && e.generation !== V && ((U = null), e.controller.abort()),
        (z = !1),
        o("WAWebHatchCvmAttestedVms").clearHatchCvmAttestedVms(),
        o("WAWebHatchVmCredentials").waWebHatchVmCredentials.invalidate(),
        o("WAWebHatchVmSession").waWebHatchVmSession.disconnect());
    }
    ((l.connectHatchVmApi = J),
      (l.connectHatchVmApiWithResult = Z),
      (l.redialHatchVmOnce = oe),
      (l.isHatchVmConnecting = ie),
      (l.subscribeToHatchVmCycleEnd = ve),
      (l.getHatchVmAccountGeneration = ze),
      (l.subscribeToHatchVmAccountChange = je));
  },
  98,
);
