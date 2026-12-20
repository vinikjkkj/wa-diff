__d(
  "WAWebHatchVmReliabilityRun",
  [
    "WALogger",
    "WAWebFalcoCanonicalAppVersion",
    "WAWebHatchVmConnectTimeline",
    "WAWebNoop",
    "WaHatchVmCredentialsReliabilityFalcoEvent",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = { reason: "unknown", step: "last_step" },
      u = { reason: "noise_channel_refused", step: "noise_connect" },
      c = { reason: "unusable_vm", step: "select_vm" },
      d = { reason: "token_mint_failed", step: "abra_token_mint" },
      m = { reason: "transport_failed", step: "last_call" },
      p = { reason: "no_vm", step: "fetch_vms" },
      _ = {
        attestation_rejected: u,
        channel_not_linked: p,
        closed: { reason: "noise_closed", step: "noise_connect" },
        cvm_account: p,
        cvm_downgrade_refused: c,
        cvm_enrollment_required: u,
        cvm_key_not_found: {
          reason: "noise_credential_unavailable",
          step: "noise_connect",
        },
        cvm_key_rejected: u,
        cvm_notary_unavailable: c,
        cvm_replacement_in_progress: c,
        cvm_vm_id_mismatch: c,
        empty_token: d,
        forbidden: { reason: "http_error", step: "last_call" },
        handshake_failed: u,
        handshake_timeout: u,
        http: { reason: "http_error", step: "last_call" },
        lease_pending: { reason: "no_vm", step: "lease_vm" },
        malformed: { reason: "malformed_response", step: "last_call" },
        mint_failed: d,
        network: m,
        no_vm: { reason: "no_vm", step: "lease_or_fetch" },
        not_running: { reason: "wake_timed_out", step: "wake_vm" },
        offline: { reason: "noise_unreachable", step: "noise_connect" },
        setup_failed: { reason: "unknown", step: "noise_connect" },
        superseded: { reason: "account_changed", step: "last_step" },
        threw: s,
        timeout: m,
        unauthorized: { reason: "token_unauthorized", step: "last_call" },
        unreachable: { reason: "noise_unreachable", step: "noise_connect" },
        unsupported_vm_type: c,
        vm_state: { reason: "vm_not_wakeable", step: "wake_vm" },
        ws_dropped: u,
      },
      f = {
        abra_token_mint: 1,
        fetch_vms: 2,
        lease_vm: 3,
        noise_connect: 6,
        select_vm: 4,
        wake_vm: 5,
      },
      g = {
        account_changed: 5,
        http_error: 21,
        malformed_response: 25,
        no_vm: 28,
        noise_channel_refused: 42,
        noise_closed: 46,
        noise_credential_unavailable: 40,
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
      h = { cancelled: 3, connected: 1, failed: 2 },
      y = { cancelled: 0, connected: 2, failed: 1 },
      C = { cached: 1, minted: 2 },
      b = 2,
      v = 3,
      S = new Map([
        ["CREATING", 1],
        ["DELETING", 4],
        ["DISABLED", 8],
        ["ERROR", 5],
        ["UPDATING", 7],
      ]),
      R = 0,
      L = new Set([502, 503]),
      E = "NOT_ABRA_LINKED",
      k = null,
      I = 0,
      T = null;
    function D(e, t) {
      t !== T && ((T = t), (I = 0));
      var n = k,
        r =
          n != null && n.accountKey === t
            ? n
            : new O({ accountKey: t, attempt: I + 1, trigger: e ? v : b });
      return (
        (k = r),
        r.join(),
        function (e, t) {
          return r.leave(e, t);
        }
      );
    }
    function x() {
      var e;
      (e = k) == null || e.noteTokenCached();
    }
    function $() {
      var e;
      (e = k) == null || e.noteMintStarted();
    }
    function P(e) {
      var t;
      (t = k) == null || t.noteMinted(e);
    }
    function N() {
      var e;
      (e = k) == null || e.noteReminted();
    }
    function M(e) {
      var t;
      (t = k) == null || t.noteVmSelected(e);
    }
    function w() {
      var e;
      (e = k) == null || e.noteResolved();
    }
    function A(e, t) {
      var n,
        r = (n = k) == null ? void 0 : n.startCall(e);
      return (
        r != null &&
          t.then(
            function (e) {
              return r(e.status);
            },
            function () {
              return r(null);
            },
          ),
        t
      );
    }
    function F() {
      var e, t;
      return (e = (t = k) == null ? void 0 : t.startDial()) != null
        ? e
        : r("WAWebNoop");
    }
    var O = (function () {
      function t(e) {
        var t = e.accountKey,
          n = e.attempt,
          r = e.trigger;
        ((this.$2 = 0),
          (this.$3 = 0),
          (this.$4 = 0),
          (this.$5 = null),
          (this.$6 = !1),
          (this.$7 = !1),
          (this.$8 = !1),
          (this.$9 = null),
          (this.$10 = null),
          (this.$11 = 0),
          (this.$12 = null),
          (this.$13 = null),
          (this.$14 = null),
          (this.$15 = null),
          (this.$16 = 0),
          (this.$17 = o("WAWebHatchVmConnectTimeline").hatchVmTimelineNow()),
          (this.$19 = null),
          (this.$20 = null),
          (this.$21 = 0),
          (this.accountKey = t),
          (this.$1 = n),
          (this.$18 = r));
      }
      var n = t.prototype;
      return (
        (n.join = function () {
          (this.$3++, (this.$15 = null));
        }),
        (n.leave = function (n, a) {
          var t = this;
          this.$3--;
          var i = this.$5,
            l = i != null && y[i.kind] > y[n.kind] ? i : n;
          if (((this.$5 = l), !(this.$3 > 0))) {
            if (l.kind !== "connected" && a != null) {
              this.$15 = a;
              var s = function () {
                t.$15 === a && t.$22(l);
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
            this.$22(l);
          }
        }),
        (n.noteTokenCached = function () {
          var e;
          ((e = this.$12) != null || (this.$12 = C.cached),
            (this.$10 = "abra_token_mint"));
        }),
        (n.noteMintStarted = function () {
          ((this.$7 = !0), (this.$10 = "abra_token_mint"));
        }),
        (n.noteMinted = function (t) {
          if (
            ((this.$8 = t.kind === "failure" && t.detail === E),
            t.kind === "ok")
          ) {
            var e;
            (e = this.$12) != null || (this.$12 = C.minted);
          }
        }),
        (n.noteReminted = function () {
          this.$16++;
        }),
        (n.noteVmSelected = function (t) {
          var e, n, r;
          ((e = this.$20) != null ||
            (this.$20 =
              (n = S.get(
                (r = t == null ? void 0 : t.toUpperCase()) != null ? r : "",
              )) != null
                ? n
                : R),
            (this.$10 = "select_vm"));
        }),
        (n.noteResolved = function () {
          var e;
          (e = this.$19) != null ||
            (this.$19 = o("WAWebHatchVmConnectTimeline").hatchVmTimelineNow());
        }),
        (n.startCall = function (t) {
          var e = this;
          return (
            this.$2++,
            t === "wake_vm"
              ? (this.$21++, r("WAWebNoop"))
              : ((this.$11 += t === "lease_vm" ? 1 : 0),
                (this.$10 = t),
                function (n) {
                  e.$6 || (e.$9 = { httpStatus: n, step: t });
                })
          );
        }),
        (n.startDial = function () {
          var e,
            t = this;
          return (
            this.$4++,
            (e = this.$14) != null ||
              (this.$14 = o(
                "WAWebHatchVmConnectTimeline",
              ).hatchVmTimelineNow()),
            (this.$13 = null),
            (this.$10 = "noise_connect"),
            function () {
              t.$6 ||
                (t.$13 = o("WAWebHatchVmConnectTimeline").hatchVmTimelineNow());
            }
          );
        }),
        (n.$22 = function (t) {
          if (!this.$6) {
            ((this.$6 = !0), k === this && (k = null));
            var e = this.$23();
            if (
              (this.accountKey === T &&
                (I =
                  t.kind === "connected"
                    ? 0
                    : t.kind === "failed" && e
                      ? I + 1
                      : t.kind === "failed" || t.kind === "cancelled"
                        ? I
                        : (function () {
                            throw Error(
                              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                t.kind,
                            );
                          })()),
              !!e)
            ) {
              var n = this.$24(t);
              r("WaHatchVmCredentialsReliabilityFalcoEvent").log(function () {
                return n;
              });
            }
          }
        }),
        (n.$23 = function () {
          return this.$2 + this.$4 > 0 || this.$7 || this.$12 != null;
        }),
        (n.$24 = function (t) {
          var e,
            n,
            a = t.kind === "connected";
          return babelHelpers.extends(
            {},
            t.kind === "failed" ? this.$25(t.cause) : null,
            this.$26(o("WAWebHatchVmConnectTimeline").hatchVmTimelineNow()),
            {
              abra_mint_source: (e = this.$12) != null ? e : void 0,
              abra_remint_count: String(this.$16),
              app_version: r("WAWebFalcoCanonicalAppVersion")(),
              attempt: String(this.$1),
              lease_requested: this.$11 > 0,
              noise_attempt_count: String(this.$4),
              recovered_by_abra_remint: a && this.$16 > 0,
              recovered_by_vm_refetch: !1,
              run_result: h[t.kind],
              trigger: this.$18,
              vm_state_at_select: (n = this.$20) != null ? n : void 0,
              wake_request_count: String(this.$21),
            },
          );
        }),
        (n.$25 = function (t) {
          var e,
            n = t == null ? s : _[t],
            r =
              n.step === "last_call"
                ? (e = this.$9) == null
                  ? void 0
                  : e.httpStatus
                : null,
            o = this.$27(n.step);
          return {
            failure_reason: g[this.$28(n.reason, r)],
            failure_step: o != null ? f[o] : void 0,
            http_status: r != null ? String(r) : void 0,
          };
        }),
        (n.$27 = function (t) {
          var e = this;
          return (function (t) {
            if (t === "last_call") {
              var n, r;
              return (n = (r = e.$9) == null ? void 0 : r.step) != null
                ? n
                : e.$10;
            }
            if (t === "last_step") return e.$10;
            if (t === "lease_or_fetch")
              return e.$11 > 0 ? "lease_vm" : "fetch_vms";
            {
              var o = t;
              return o;
            }
          })(t);
        }),
        (n.$28 = function (t, n) {
          var e = this;
          return (function (t) {
            if (t === "token_mint_failed" && e.$8) return "not_abra_linked";
            if (t === "token_unauthorized" && e.$16 > 0)
              return "token_unauthorized_after_remint";
            if (t === "http_error" && L.has(n)) return "service_unavailable";
            {
              var r = t;
              return r;
            }
          })(t);
        }),
        (n.$26 = function (t) {
          var e,
            n = this.$14,
            r = this.$19;
          return {
            duration_ms: B(this.$17, t),
            noise_duration_ms:
              n != null ? B(n, (e = this.$13) != null ? e : t) : void 0,
            vm_resolve_duration_ms: r != null ? B(this.$17, r) : void 0,
          };
        }),
        t
      );
    })();
    function B(e, t) {
      return String(Math.round(t - e));
    }
    ((l.startHatchVmReliabilityRun = D),
      (l.noteHatchVmRunTokenCached = x),
      (l.noteHatchVmRunMintStarted = $),
      (l.noteHatchVmRunMinted = P),
      (l.noteHatchVmRunReminted = N),
      (l.noteHatchVmRunVmSelected = M),
      (l.noteHatchVmRunResolved = w),
      (l.trackHatchVmRunCall = A),
      (l.startHatchVmRunDial = F));
  },
  98,
);
