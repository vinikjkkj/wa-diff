__d(
  "WAWebHatchCvmConnect",
  [
    "WALogger",
    "WAWebHatchAttestationLoader",
    "WAWebHatchCvmAttestedVms",
    "WAWebHatchCvmCriticalEvents",
    "WAWebHatchCvmKey",
    "WAWebHatchCvmSecretPref",
    "WAWebHatchFrontendGating",
    "WAWebHatchLinkedStatusManager",
    "WAWebHatchVmConnectTimeline",
    "WAWebHatchVmCredentials",
    "WAWebHatchVmReliabilityRun",
    "WAWebHatchVmSession",
    "WAWebUserUtils",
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
      m = "staging",
      p = { cause: "superseded", detail: "The connect is no longer wanted" };
    async function _(t) {
      var n = t.acceptLanguage,
        a = t.credentials,
        i = t.isStillWanted,
        l = t.timeline,
        u = t.wakeBeforeDial,
        c = o("WAWebUserUtils").getMeLidUserOrThrow(),
        d = await o("WAWebHatchCvmSecretPref").readHatchCvmSecret();
      if (d == null)
        return {
          cause: "cvm_key_not_found",
          detail: "No CVM secret on this device",
        };
      if (!i()) return p;
      var m = await v({
        acceptLanguage: n,
        credentials: a,
        secret: d.key,
        timeline: l,
        wakeBeforeDial: u,
      });
      if ((m == null ? void 0 : m.cause) !== "cvm_key_rejected") return g(m);
      if (!i()) return p;
      o("WAWebHatchVmCredentials").waWebHatchVmCredentials.refreshVm(a);
      var _ = await o(
        "WAWebHatchVmCredentials",
      ).waWebHatchVmCredentials.resolve();
      if (!i()) return p;
      if (_.kind !== "ok") return m;
      if (_.credentials.confidential !== !0)
        return (
          C(_.credentials),
          {
            cause: "cvm_downgrade_refused",
            detail: "The refetched VM is not confidential",
            dialDiagnostics: m.dialDiagnostics,
          }
        );
      b(_.credentials);
      var f = await v({
        acceptLanguage: n,
        credentials: _.credentials,
        cvmKeyRetry: !0,
        secret: d.key,
        timeline: l,
        wakeBeforeDial: _.wakeBeforeDial,
      });
      return (
        (f == null ? void 0 : f.cause) === "cvm_key_rejected" &&
          (o("WALogger")
            .LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-cvm: VM rejected the key twice, dropping S",
                ])),
            )
            .sendLogs("hatch-cvm-key-rejected"),
          o("WAWebHatchCvmCriticalEvents").reportHatchCvmCriticalEvent(
            "noise_cvm_key_rejected",
          ),
          await o("WAWebHatchCvmSecretPref")
            .removeHatchCvmSecret({ generation: d.generation, ownerLid: c })
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-cvm: rejected S not removed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("hatch-cvm-key-remove-failed");
            })),
        g(f)
      );
    }
    function f() {
      o("WAWebHatchCvmSecretPref").peekHatchCvmReadOnlyInputs().hasSecret &&
        (o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-cvm: standard dial while this account holds a CVM key",
              ])),
          )
          .sendLogs("hatch-cvm-standard-dial-with-key"),
        o("WAWebHatchCvmCriticalEvents").reportHatchCvmCriticalEvent(
          "noise_standard_dial_with_stored_cvm_key",
        ));
    }
    function g(e) {
      var t = (function (e) {
        return e === "attestation_rejected"
          ? "noise_cvm_attestation_failed"
          : e === "cvm_enrollment_required"
            ? "noise_cvm_security_failure"
            : null;
      })(e == null ? void 0 : e.cause);
      return (
        t != null &&
          o("WAWebHatchCvmCriticalEvents").reportHatchCvmCriticalEvent(t),
        e
      );
    }
    async function h() {
      var e = await o("WAWebHatchCvmSecretPref").readHatchCvmVmType();
      if (
        e === "confidential" &&
        o("WAWebHatchFrontendGating").isHatchCvmEnabled()
      )
        return !0;
      if (r("WAWebHatchLinkedStatusManager").getLinkedStatus() == null)
        throw r("err")("Muse linked status not fetched yet");
      return S() === "CVM";
    }
    async function y(e) {
      if (e.confidential === !0) return !1;
      if (o("WAWebHatchCvmAttestedVms").isHatchCvmVmAttested(e.vmId))
        return (C(e), !0);
      var t = await h();
      return t ? (C(e), !0) : !1;
    }
    function C(e) {
      (o("WALogger")
        .WARN(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-vm: refused a standard VM for a confidential account",
            ])),
        )
        .sendLogs("hatch-vm-cvm-downgrade-refused"),
        o("WAWebHatchCvmAttestedVms").isHatchCvmVmAttested(e.vmId) &&
          o("WAWebHatchCvmCriticalEvents").reportHatchCvmCriticalEvent(
            "noise_standard_dial_to_attested_vm",
          ),
        o("WAWebHatchVmCredentials").waWebHatchVmCredentials.refreshVm(e));
    }
    function b(e) {
      o("WAWebHatchCvmSecretPref")
        .saveHatchCvmVmType(
          o("WAWebUserUtils").getMeLidUserOrThrow(),
          e.confidential === !0 ? "confidential" : "standard",
        )
        .catch(function (e) {
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-cvm: VM type not saved",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-cvm-vm-type-failed");
        });
    }
    async function v(e) {
      var t = e.acceptLanguage,
        n = e.credentials,
        r = e.cvmKeyRetry,
        a = e.secret,
        i = e.timeline,
        l = e.wakeBeforeDial,
        s = {
          resolveRvKey: function () {
            return o("WAWebHatchCvmKey").deriveCvmRvKey(a, n.vmId);
          },
          verifyAttestation: async function (t) {
            var e = await o(
              "WAWebHatchAttestationLoader",
            ).loadHatchAttestationApi();
            return e.verifyHatchCvmAttestation(
              babelHelpers.extends({}, t, { tier: m }),
            );
          },
        },
        u = o("WAWebHatchVmConnectTimeline").startHatchVmDialLog({
          credentials: n,
          cvmKeyRetry: r,
          timeline: i,
          wakeBeforeDial: l,
        }),
        c = o("WAWebHatchVmReliabilityRun").startHatchVmRunDial(),
        d;
      try {
        d = await o(
          "WAWebHatchVmSession",
        ).waWebHatchVmSession.connectConfidential({
          acceptLanguage: t,
          credentials: n,
          privateAuth: s,
        });
      } finally {
        c(d);
      }
      e: {
        var p = d;
        if (
          ((typeof p == "object" && p !== null) || typeof p == "function") &&
          p.kind === "Ready"
        ) {
          return (
            u("ready"),
            o("WAWebHatchCvmAttestedVms").markHatchCvmVmAttested(n.vmId),
            null
          );
          break e;
        }
        if (
          ((typeof p == "object" && p !== null) || typeof p == "function") &&
          p.kind === "Failure" &&
          "cause" in p &&
          "detail" in p
        ) {
          var _ = p.cause,
            f = p.detail;
          return {
            cause: _,
            detail: f,
            dialDiagnostics: u(_),
            preOpenFailure: d.preOpenFailure,
            wakeBeforeDial: l,
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            p,
        );
      }
    }
    function S() {
      var e = r("WAWebHatchLinkedStatusManager").getLinkedStatus();
      return (e == null ? void 0 : e.hasChannel) === !0 && e.status === "ACTIVE"
        ? e.vmType
        : null;
    }
    ((l.connectHatchConfidentialVm = _),
      (l.reportHatchStandardDialWithStoredCvmKey = f),
      (l.isHatchCvmExpected = h),
      (l.refuseHatchCvmDowngrade = y),
      (l.recordHatchVmType = b));
  },
  98,
);
