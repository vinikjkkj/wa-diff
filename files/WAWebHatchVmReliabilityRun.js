__d(
  "WAWebHatchVmReliabilityRun",
  [
    "WALogger",
    "WAWebFalcoCanonicalAppVersion",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchVmConnectTimeline",
    "WAWebNoop",
    "WaHatchVmCredentialsCallFailedFalcoEvent",
    "WaHatchVmCredentialsReliabilityFalcoEvent",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = { reason: "unknown", step: "last_step" },
      c = { reason: "noise_channel_refused", step: "noise_connect" },
      d = { reason: "unusable_vm", step: "select_vm" },
      m = { reason: "token_mint_failed", step: "abra_token_mint" },
      p = { reason: "transport_failed", step: "last_call" },
      _ = { reason: "no_vm", step: "fetch_vms" },
      f = {
        attestation_rejected: c,
        channel_not_linked: _,
        closed: { reason: "noise_closed", step: "noise_connect" },
        cvm_account: _,
        cvm_downgrade_refused: d,
        cvm_enrollment_required: c,
        cvm_key_not_found: {
          reason: "noise_credential_unavailable",
          step: "noise_connect",
        },
        cvm_key_rejected: c,
        cvm_notary_unavailable: d,
        cvm_replacement_in_progress: d,
        cvm_vm_id_mismatch: d,
        empty_token: m,
        forbidden: { reason: "http_error", step: "last_call" },
        handshake_failed: c,
        handshake_timeout: c,
        http: { reason: "http_error", step: "last_call" },
        lease_pending: { reason: "no_vm", step: "lease_vm" },
        malformed: { reason: "malformed_response", step: "last_call" },
        mint_failed: m,
        network: p,
        no_vm: { reason: "no_vm", step: "lease_or_fetch" },
        not_running: { reason: "wake_timed_out", step: "wake_vm" },
        offline: { reason: "noise_unreachable", step: "noise_connect" },
        setup_failed: { reason: "unknown", step: "noise_connect" },
        superseded: { reason: "account_changed", step: "last_step" },
        threw: u,
        timeout: p,
        unauthorized: { reason: "token_unauthorized", step: "last_call" },
        unreachable: { reason: "noise_unreachable", step: "noise_connect" },
        unsupported_vm_type: d,
        vm_state: { reason: "vm_not_wakeable", step: "wake_vm" },
        ws_dropped: c,
      },
      g = {
        abra_token_mint: 1,
        fetch_vms: 2,
        lease_vm: 3,
        noise_connect: 6,
        select_vm: 4,
        wake_vm: 5,
      },
      h = {
        account_changed: 5,
        http_error: 21,
        malformed_response: 25,
        no_vm: 28,
        noise_channel_refused: 42,
        noise_closed: 46,
        noise_credential_unavailable: 40,
        noise_timed_out: 45,
        noise_unreachable: 44,
        not_abra_linked: 1,
        service_unavailable: 22,
        token_mint_failed: 2,
        token_unauthorized: 6,
        token_unauthorized_after_remint: 3,
        transport_failed: 20,
        unknown: 0,
        unusable_vm: 29,
        vm_not_wakeable: 30,
        wake_timed_out: 31,
      },
      y = { cancelled: 3, connected: 1, failed: 2 },
      C = { cancelled: 0, connected: 2, failed: 1 },
      b = { cached: 1, minted: 2 },
      v = 2,
      S = 3,
      R = new Map([
        ["CREATING", 1],
        ["DELETING", 4],
        ["DISABLED", 8],
        ["ERROR", 5],
        ["UPDATING", 7],
      ]),
      L = 0,
      E = new Set([502, 503]),
      k = "NOT_ABRA_LINKED",
      I = null,
      T = 0,
      D = null;
    function x(e, t) {
      t !== D && ((D = t), (T = 0));
      var n = I,
        r =
          n != null && n.accountKey === t
            ? n
            : new B({ accountKey: t, attempt: T + 1, trigger: e ? S : v });
      return (
        (I = r),
        r.join(),
        function (e, t) {
          return r.leave(e, t);
        }
      );
    }
    function $() {
      var e;
      (e = I) == null || e.noteTokenCached();
    }
    function P() {
      var e;
      (e = I) == null || e.noteMintStarted();
    }
    function N(e) {
      var t;
      (t = I) == null || t.noteMinted(e);
    }
    function M() {
      var e;
      (e = I) == null || e.noteReminted();
    }
    function w(e) {
      var t;
      (t = I) == null || t.noteVmSelected(e);
    }
    function A() {
      var e;
      (e = I) == null || e.noteResolved();
    }
    function F(e, t) {
      var n,
        r = (n = I) == null ? void 0 : n.startCall(e);
      return (
        r != null &&
          t.then(
            function (e) {
              return r(e.status, e.ok);
            },
            function () {
              return r(null, !1);
            },
          ),
        t
      );
    }
    function O() {
      var e, t;
      return (e = (t = I) == null ? void 0 : t.startDial()) != null
        ? e
        : r("WAWebNoop");
    }
    var B = (function () {
      function t(e) {
        var t = e.accountKey,
          n = e.attempt,
          r = e.trigger;
        ((this.$1 = o(
          "WAWebHatchLinkedAccountEpoch",
        ).getHatchLinkedAccountEpoch()),
          (this.$3 = 0),
          (this.$4 = 0),
          (this.$5 = 0),
          (this.$6 = null),
          (this.$7 = !1),
          (this.$8 = !1),
          (this.$9 = !1),
          (this.$10 = null),
          (this.$11 = null),
          (this.$12 = 0),
          (this.$13 = null),
          (this.$14 = null),
          (this.$15 = null),
          (this.$16 = null),
          (this.$17 = 0),
          (this.$18 = o("WAWebHatchVmConnectTimeline").hatchVmTimelineNow()),
          (this.$20 = null),
          (this.$21 = null),
          (this.$22 = 0),
          (this.accountKey = t),
          (this.$2 = n),
          (this.$19 = r));
      }
      var n = t.prototype;
      return (
        (n.join = function () {
          (this.$4++, (this.$16 = null));
        }),
        (n.leave = function (n, a) {
          var t = this;
          this.$4--;
          var i = this.$6,
            l = i != null && C[i.kind] > C[n.kind] ? i : n;
          if (((this.$6 = l), !(this.$4 > 0))) {
            if (l.kind !== "connected" && a != null) {
              this.$16 = a;
              var s = function () {
                t.$16 === a && t.$23(l);
              };
              a.then(s, s).catch(function (t) {
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "hatch-vm: could not log connect run",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t));
              });
              return;
            }
            this.$23(l);
          }
        }),
        (n.noteTokenCached = function () {
          var e;
          ((e = this.$13) != null || (this.$13 = b.cached),
            (this.$11 = "abra_token_mint"));
        }),
        (n.noteMintStarted = function () {
          ((this.$8 = !0), (this.$11 = "abra_token_mint"));
        }),
        (n.noteMinted = function (t) {
          if (
            ((this.$9 = t.kind === "failure" && t.detail === k),
            t.kind === "ok")
          ) {
            var e;
            (e = this.$13) != null || (this.$13 = b.minted);
          }
        }),
        (n.noteReminted = function () {
          this.$17++;
        }),
        (n.noteVmSelected = function (t) {
          var e, n, r;
          ((e = this.$21) != null ||
            (this.$21 =
              (n = R.get(
                (r = t == null ? void 0 : t.toUpperCase()) != null ? r : "",
              )) != null
                ? n
                : L),
            (this.$11 = "select_vm"));
        }),
        (n.noteResolved = function () {
          var e;
          (e = this.$20) != null ||
            (this.$20 = o("WAWebHatchVmConnectTimeline").hatchVmTimelineNow());
        }),
        (n.startCall = function (t) {
          var e = this;
          if ((this.$3++, t === "wake_vm")) {
            var n = ++this.$22;
            return function (r, o) {
              o || e.$24({ attempt: n, httpStatus: r, reason: q(r), step: t });
            };
          }
          return (
            (this.$12 += t === "lease_vm" ? 1 : 0),
            (this.$11 = t),
            function (n) {
              e.$7 || (e.$10 = { httpStatus: n, step: t });
            }
          );
        }),
        (n.startDial = function () {
          var e,
            t = this,
            n = ++this.$5;
          return (
            (e = this.$15) != null ||
              (this.$15 = o(
                "WAWebHatchVmConnectTimeline",
              ).hatchVmTimelineNow()),
            (this.$14 = null),
            (this.$11 = "noise_connect"),
            function (e) {
              if (!t.$7) {
                t.$14 = o("WAWebHatchVmConnectTimeline").hatchVmTimelineNow();
                var r = W(e);
                r != null &&
                  !t.$25() &&
                  t.$24({ attempt: n, reason: r, step: "noise_connect" });
              }
            }
          );
        }),
        (n.$25 = function () {
          var e;
          return (
            this.$16 != null &&
            ((e = this.$6) == null ? void 0 : e.kind) === "cancelled"
          );
        }),
        (n.$24 = function (t) {
          var e = t.attempt,
            n = t.httpStatus,
            a = t.reason,
            i = t.step;
          if (
            this.$1 ===
            o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch()
          ) {
            var l = this.$19;
            try {
              r("WaHatchVmCredentialsCallFailedFalcoEvent").log(function () {
                return {
                  app_version: r("WAWebFalcoCanonicalAppVersion")(),
                  call_attempt: String(e),
                  failure_reason: h[a],
                  http_status: n != null ? String(n) : void 0,
                  step: g[i],
                  trigger: l,
                };
              });
            } catch (e) {
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-vm: could not log failed call",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            }
          }
        }),
        (n.$23 = function (t) {
          if (!this.$7) {
            ((this.$7 = !0), I === this && (I = null));
            var e = this.$26();
            if (
              (this.accountKey === D &&
                (T =
                  t.kind === "connected"
                    ? 0
                    : t.kind === "failed" && e
                      ? T + 1
                      : t.kind === "failed" || t.kind === "cancelled"
                        ? T
                        : (function () {
                            throw Error(
                              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                t.kind,
                            );
                          })()),
              !!e)
            ) {
              var n = this.$27(t);
              r("WaHatchVmCredentialsReliabilityFalcoEvent").log(function () {
                return n;
              });
            }
          }
        }),
        (n.$26 = function () {
          return this.$3 + this.$5 > 0 || this.$8 || this.$13 != null;
        }),
        (n.$27 = function (t) {
          var e,
            n,
            a = t.kind === "connected";
          return babelHelpers.extends(
            {},
            t.kind === "failed" ? this.$28(t.cause) : null,
            this.$29(o("WAWebHatchVmConnectTimeline").hatchVmTimelineNow()),
            {
              abra_mint_source: (e = this.$13) != null ? e : void 0,
              abra_remint_count: String(this.$17),
              app_version: r("WAWebFalcoCanonicalAppVersion")(),
              attempt: String(this.$2),
              lease_requested: this.$12 > 0,
              noise_attempt_count: String(this.$5),
              recovered_by_abra_remint: a && this.$17 > 0,
              recovered_by_vm_refetch: !1,
              run_result: y[t.kind],
              trigger: this.$19,
              vm_state_at_select: (n = this.$21) != null ? n : void 0,
              wake_request_count: String(this.$22),
            },
          );
        }),
        (n.$28 = function (t) {
          var e,
            n = t == null ? u : f[t],
            r =
              n.step === "last_call"
                ? (e = this.$10) == null
                  ? void 0
                  : e.httpStatus
                : null,
            o = this.$30(n.step);
          return {
            failure_reason: h[this.$31(n.reason, r)],
            failure_step: o != null ? g[o] : void 0,
            http_status: r != null ? String(r) : void 0,
          };
        }),
        (n.$30 = function (t) {
          var e = this;
          return (function (t) {
            if (t === "last_call") {
              var n, r;
              return (n = (r = e.$10) == null ? void 0 : r.step) != null
                ? n
                : e.$11;
            }
            if (t === "last_step") return e.$11;
            if (t === "lease_or_fetch")
              return e.$12 > 0 ? "lease_vm" : "fetch_vms";
            {
              var o = t;
              return o;
            }
          })(t);
        }),
        (n.$31 = function (t, n) {
          var e = this;
          return (function (t) {
            if (t === "token_mint_failed" && e.$9) return "not_abra_linked";
            if (t === "token_unauthorized" && e.$17 > 0)
              return "token_unauthorized_after_remint";
            if (t === "http_error" && E.has(n)) return "service_unavailable";
            {
              var r = t;
              return r;
            }
          })(t);
        }),
        (n.$29 = function (t) {
          var e,
            n = this.$15,
            r = this.$20;
          return {
            duration_ms: U(this.$18, t),
            noise_duration_ms:
              n != null ? U(n, (e = this.$14) != null ? e : t) : void 0,
            vm_resolve_duration_ms: r != null ? U(this.$18, r) : void 0,
          };
        }),
        t
      );
    })();
    function W(e) {
      return (function (e) {
        if (e == null) return "unknown";
        if (
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "Ready") ||
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "Failure" &&
            e.cause === "superseded")
        )
          return null;
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Failure" &&
          e.cause === "handshake_timeout"
        )
          return "noise_timed_out";
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Failure" &&
          "cause" in e
        ) {
          var t = e.cause;
          return f[t].reason;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function q(e) {
      return e == null
        ? "transport_failed"
        : e === 401
          ? "token_unauthorized"
          : E.has(e)
            ? "service_unavailable"
            : "http_error";
    }
    function U(e, t) {
      return String(Math.round(t - e));
    }
    ((l.startHatchVmReliabilityRun = x),
      (l.noteHatchVmRunTokenCached = $),
      (l.noteHatchVmRunMintStarted = P),
      (l.noteHatchVmRunMinted = N),
      (l.noteHatchVmRunReminted = M),
      (l.noteHatchVmRunVmSelected = w),
      (l.noteHatchVmRunResolved = A),
      (l.trackHatchVmRunCall = F),
      (l.startHatchVmRunDial = O));
  },
  98,
);
