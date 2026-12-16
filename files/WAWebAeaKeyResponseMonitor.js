__d(
  "WAWebAeaKeyResponseMonitor",
  [
    "WALogger",
    "WAWebAeaAccountCategory",
    "WAWebAeaAccountState",
    "WAWebAeaAccountStateStore",
    "WAWebAeaAdvState",
    "WAWebAeaIdentityChangeBaseline",
    "WAWebAeaIdentityChangeNotice",
    "WAWebAeaKeyResponseRules",
    "WAWebAeaRollout",
    "WAWebAeaSignalSaveOds",
    "WAWebAeaTelemetry",
    "WAWebAeaThreadStateStore",
    "WAWebLidMigrationUtils",
    "WAWebSignalProtocolStore",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f;
    async function g(t) {
      if (
        !o("WAWebAeaAccountCategory").isRegularUserOrAeaBot(t.wid) ||
        t.wid.isCompanion() ||
        !o("WAWebAeaRollout").isAeaMonitoringEnabled()
      )
        return null;
      o("WAWebAeaAccountCategory").logAeaGatesOnce();
      var n = o("WAWebWidFactory").asUserWidOrThrow(t.wid),
        r = await o("WAWebAeaAccountCategory").readAeaAccountGates(n),
        a = r.isEnforcementEnabled,
        i = r.isReceiveEnabled;
      if (!i) return null;
      var l = o("WAWebAeaAccountStateStore").toAeaIdentityKey(t.identity),
        s = await o(
          "WAWebAeaIdentityChangeBaseline",
        ).readAeaStoredAccountAfterIdentityChange(n),
        u = s.baseline,
        c = s.stored,
        d = o("WAWebAeaKeyResponseRules").evaluateAeaKeyResponse(
          {
            incomingIdentityKey: l,
            incomingIdentityKeyBytes: t.identity,
            evidence: t.aeaEvidence,
          },
          u != null ? u : c,
        );
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] key response evaluated account=",
              " evidence=",
              " stored_state=",
              " identity_change_baseline=",
              " key_changed=",
              " verification=",
              " decision=",
              "",
            ])),
          n.toLogString(),
          k(t.aeaEvidence),
          (u != null ? u : c).accountState,
          String(u != null),
          String(d.keyChanged),
          I(d),
          T(d),
        ),
        o("WAWebAeaTelemetry").reportAeaKeyResponseEvaluation(d),
        o("WAWebAeaTelemetry").reportAeaKeyResponseTransitionRejected(
          d,
          (u != null ? u : c).accountState,
        ),
        {
          user: n,
          identityKey: l,
          stored: c,
          evaluation: d,
          isEnforced: a,
          baseline: u,
        }
      );
    }
    function h(e, t) {
      return (
        (e == null ? void 0 : e.evaluation.decision.kind) === "reject" &&
        (C(e.user, t) || e.isEnforced)
      );
    }
    async function y(e, t) {
      if (C(o("WAWebWidFactory").asUserWidOrThrow(e), t)) return !0;
      if (!o("WAWebAeaRollout").isAeaEnforcementEnabled()) return !1;
      try {
        return await o(
          "WAWebAeaAccountCategory",
        ).isAeaEnforcementEnabledForAccount(
          o("WAWebWidFactory").asUserWidOrThrow(e),
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] key response account=",
                  " category read failed",
                ])),
              e.toLogString(),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("aea-key-response-category-read-fail"),
          !0
        );
      }
    }
    function C(e, t) {
      var n, r;
      if ((t == null ? void 0 : t.isBeforeEnforcedSendDecision) !== !0)
        return !1;
      var a = t.sendRecipient;
      return (
        a == null ||
        ((n = o("WAWebLidMigrationUtils").toUserLid(e)) != null ? n : e).equals(
          (r = o("WAWebLidMigrationUtils").toUserLid(a)) != null ? r : a,
        )
      );
    }
    async function b(e, t) {
      var n = e.baseline,
        r = e.evaluation,
        a = e.identityKey,
        i = e.stored,
        l = e.user,
        s = r.decision,
        m = r.keyChanged;
      if (s.kind !== "store")
        return (
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] key response apply account=",
                " status=",
                " decision=",
                "",
              ])),
            l.toLogString(),
            s.kind === "unchanged" ? "confirmed" : "rejected",
            T(r),
          ),
          n != null && (await E(l, a, n)),
          !0
        );
      var p = await o("WAWebAeaAccountStateStore").compareAndSetAeaAccountState(
        l,
        a,
        m ? null : i.rawAccountState,
        s.accountState,
      );
      if (!p.applied)
        return (
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] key response apply account=",
                " status=stale",
              ])),
            l.toLogString(),
          ),
          !1
        );
      if (
        (n != null &&
          (await o(
            "WAWebAeaIdentityChangeBaseline",
          ).clearAeaIdentityChangeBaseline(l, a)),
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] key response apply account=",
              " status=",
              " previous_state=",
              " next_state=",
              "",
            ])),
          l.toLogString(),
          p.changed ? "changed" : "unchanged",
          i.accountState,
          s.accountState,
        ),
        !p.changed)
      )
        return !0;
      if ((t == null ? void 0 : t.isBeforeEnforcedSendDecision) !== !0) {
        var _ =
          s.reason !==
          o("WAWebAeaKeyResponseRules").AeaStoreReason
            .BROKEN_ATTESTATION_FALLBACK;
        o("WAWebAeaThreadStateStore").updateAeaThreadStateInBackground(
          l,
          s.accountState,
          {
            shouldRestartCooldown:
              _ &&
              s.accountState !== o("WAWebAeaAccountState").AeaAccountState.E2EE,
            shouldRestartCooldownOnUpgrade: _,
            isReceiveEnabled: !0,
          },
        );
      }
      return (
        s.reason ===
          o("WAWebAeaKeyResponseRules").AeaStoreReason.IMPLICIT_DOWNGRADE &&
          o("WAWebAeaTelemetry").reportAeaImplicitDowngrade(),
        (s.reason ===
          o("WAWebAeaKeyResponseRules").AeaStoreReason.IMPLICIT_DOWNGRADE ||
          s.reason ===
            o("WAWebAeaKeyResponseRules").AeaStoreReason.FORCE_OVERRIDE) &&
          o("WAWebAeaIdentityChangeNotice").showAeaIdentityChangeNotice(
            l,
            e.isEnforced,
          ),
        R(l),
        !0
      );
    }
    async function v(e) {
      if (!o("WAWebAeaRollout").isAeaFieldOnlyReceiveSaveEnabled() || !S(e))
        return "not_stored";
      var t = e.identityKey,
        n = e.user;
      try {
        if (
          !(await o("WAWebAeaThreadStateStore").hasNoAeaThreadState(n)) ||
          o("WAWebAeaIdentityChangeBaseline").readAeaIdentityChangeBaseline(
            n,
          ) != null
        )
          return "not_stored";
        var a = await o("WAWebAeaSignalSaveOds").countAeaFieldOnlyWrite(
          "key_response",
          function () {
            return o(
              "WAWebAeaAccountStateStore",
            ).persistFirstE2eeAeaAccountState(n, t);
          },
        );
        return (
          a !== "not_stored" &&
            o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] key response apply account=",
                  " status=",
                  " save=field_only",
                ])),
              n.toLogString(),
              a,
            ),
          a === "persisted" && R(n),
          a
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] failed to save first key-response evidence independently",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("aea-first-key-response-save-fail"),
          "not_stored"
        );
      }
    }
    function S(e) {
      var t = e.baseline,
        n = e.evaluation.decision,
        r = e.stored,
        a = e.user;
      return (
        a.isRegularUser() &&
        t == null &&
        r.rawAccountState == null &&
        n.kind === "store" &&
        n.reason === o("WAWebAeaKeyResponseRules").AeaStoreReason.VERIFIED &&
        n.accountState === o("WAWebAeaAccountState").AeaAccountState.E2EE
      );
    }
    function R(e) {
      o("WAWebAeaAdvState")
        .reportAeaAdvConflictForAccount(e)
        .catch(function (e) {
          o("WALogger")
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] failed to compare key response with ADV state",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("aea-key-response-adv-report-fail");
        });
    }
    function L() {
      return (
        o("WAWebAeaSignalSaveOds").incrAeaFullSignalSaveOds("identity_lookup"),
        o("WAWebSignalProtocolStore")
          .getPersistSignalProtocolStore()
          .flushBufferToDiskIfNotMemOnlyMode()
      );
    }
    async function E(e, t, n) {
      var r = await o("WAWebAeaAccountStateStore").compareAndSetAeaAccountState(
          e,
          t,
          null,
          n.accountState,
        ),
        a = r.applied;
      (a &&
        (await o(
          "WAWebAeaIdentityChangeBaseline",
        ).clearAeaIdentityChangeBaseline(e, t)),
        o("WALogger").LOG(
          f ||
            (f = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] key response apply account=",
              " status=",
              " restored_state=",
              "",
            ])),
          e.toLogString(),
          a ? "restored" : "stale",
          n.accountState,
        ));
    }
    function k(e) {
      if (e == null) return "absent";
      if (e.forceOverrideE2ee) return "force_override";
      var t = e.signedClaim;
      return (t == null ? void 0 : t.parsingFailure) != null
        ? "parse_failed:" + t.parsingFailure
        : (t == null ? void 0 : t.claimedState) == null
          ? "empty"
          : "signed:" + String(t.claimedState);
    }
    function I(e) {
      var t = e.verification;
      return t == null
        ? "not_run"
        : t.verified
          ? "verified:" + t.accountState
          : "failed:" + t.failure;
    }
    function T(e) {
      var t = e.decision;
      if (t.kind === "store") {
        var n = t.failure == null ? "" : ":" + t.failure;
        return "store:" + t.accountState + ":" + t.reason + n;
      }
      return t.kind === "reject" ? "reject:" + t.failure : "unchanged";
    }
    ((l.prepareAeaKeyResponse = g),
      (l.shouldRejectAeaKeyResponse = h),
      (l.isAeaEnforcedForUnevaluatedKeyResponse = y),
      (l.commitAeaKeyResponse = b),
      (l.tryCommitInitialE2eeKeyResponse = v),
      (l.saveSignalStoreAfterIdentityLookup = L));
  },
  98,
);
