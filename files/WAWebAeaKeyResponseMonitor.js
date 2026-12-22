__d(
  "WAWebAeaKeyResponseMonitor",
  [
    "WALogger",
    "WAWebAeaAccountCategory",
    "WAWebAeaAccountState",
    "WAWebAeaAccountStateStore",
    "WAWebAeaAdvState",
    "WAWebAeaIdentityBusinessRead",
    "WAWebAeaIdentityChangeBaseline",
    "WAWebAeaIdentityChangeNotice",
    "WAWebAeaIdentityLookupWrites",
    "WAWebAeaKeyResponseRules",
    "WAWebAeaRollout",
    "WAWebAeaSignalSaveOds",
    "WAWebAeaStallActivity",
    "WAWebAeaTelemetry",
    "WAWebAeaThreadStateStore",
    "WAWebLidMigrationUtils",
    "WAWebSignalProtocolStore",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g;
    async function h(t) {
      if (
        !o("WAWebAeaAccountCategory").isRegularUserOrAeaBot(t.wid) ||
        t.wid.isCompanion() ||
        !o("WAWebAeaRollout").isAeaMonitoringEnabled()
      )
        return null;
      o("WAWebAeaStallActivity").markAeaStallActivity("keyResponse");
      try {
        o("WAWebAeaAccountCategory").logAeaGatesOnce();
        var n = o("WAWebWidFactory").asUserWidOrThrow(t.wid),
          r = await o("WAWebAeaAccountCategory").readAeaAccountGates(
            n,
            void 0,
            void 0,
            t.identityBusinessRead,
          ),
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
            D(t.aeaEvidence),
            (u != null ? u : c).accountState,
            String(u != null),
            String(d.keyChanged),
            x(d),
            $(d),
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
      } finally {
        o("WAWebAeaStallActivity").markAeaStallActivity("keyResponse");
      }
    }
    function y(e, t) {
      return (
        (e == null ? void 0 : e.evaluation.decision.kind) === "reject" &&
        (b(e.user, t) || e.isEnforced)
      );
    }
    async function C(e, t) {
      if (b(o("WAWebWidFactory").asUserWidOrThrow(e), t)) return !0;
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
    function b(e, t) {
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
    async function v(e, t) {
      var n,
        r = e.baseline,
        a = e.evaluation,
        i = e.identityKey,
        l = e.stored,
        s = e.user,
        m = a.decision,
        p = a.keyChanged,
        _ = (n = t == null ? void 0 : t.source) != null ? n : "prekey_fetch";
      if (m.kind !== "store")
        return (
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] key response apply account=",
                " status=",
                " decision=",
                "",
              ])),
            s.toLogString(),
            m.kind === "unchanged" ? "confirmed" : "rejected",
            $(a),
          ),
          r != null && (await T(s, i, r, _)),
          !0
        );
      var f = await o("WAWebAeaAccountStateStore").compareAndSetAeaAccountState(
        s,
        i,
        p ? null : l.rawAccountState,
        m.accountState,
      );
      return f.applied
        ? (r != null &&
            (await o(
              "WAWebAeaIdentityChangeBaseline",
            ).clearAeaIdentityChangeBaseline(s, i, r, _, !1)),
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] key response apply account=",
                " status=",
                " previous_state=",
                " next_state=",
                "",
              ])),
            s.toLogString(),
            f.changed ? "changed" : "unchanged",
            l.accountState,
            m.accountState,
          ),
          f.changed && S(e, t),
          !0)
        : (o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] key response apply account=",
                " status=stale",
              ])),
            s.toLogString(),
          ),
          !1);
    }
    function S(e, t) {
      var n = e.evaluation.decision,
        r = e.isEnforced,
        a = e.user;
      if (n.kind === "store") {
        if ((t == null ? void 0 : t.isBeforeEnforcedSendDecision) !== !0) {
          var i =
            n.reason !==
            o("WAWebAeaKeyResponseRules").AeaStoreReason
              .BROKEN_ATTESTATION_FALLBACK;
          o("WAWebAeaThreadStateStore").updateAeaThreadStateInBackground(
            a,
            n.accountState,
            {
              shouldRestartCooldown:
                i &&
                n.accountState !==
                  o("WAWebAeaAccountState").AeaAccountState.E2EE,
              shouldRestartCooldownOnUpgrade: i,
              isReceiveEnabled: !0,
            },
          );
        }
        (n.reason ===
          o("WAWebAeaKeyResponseRules").AeaStoreReason.IMPLICIT_DOWNGRADE &&
          o("WAWebAeaTelemetry").reportAeaImplicitDowngrade(n.accountState),
          (n.reason ===
            o("WAWebAeaKeyResponseRules").AeaStoreReason.IMPLICIT_DOWNGRADE ||
            n.reason ===
              o("WAWebAeaKeyResponseRules").AeaStoreReason.FORCE_OVERRIDE) &&
            o("WAWebAeaIdentityChangeNotice").showAeaIdentityChangeNotice(a, r),
          E(a));
      }
    }
    async function R(e) {
      if (!o("WAWebAeaRollout").isAeaFieldOnlyReceiveSaveEnabled() || !L(e))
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
          a === "persisted" && E(n),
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
    function L(e) {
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
    function E(e) {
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
    async function k(e) {
      var t = o("WAWebAeaIdentityLookupWrites").getAeaIdentityLookupWrites(e);
      if (t == null)
        return (o("WAWebAeaStallActivity").markAeaLookupFallback(e.length), !1);
      if (t.length === 0) return !0;
      var n = await o("WAWebAeaAccountStateStore")
          .recordAeaAccountStates(
            t.map(function (e) {
              var t = e.write;
              return t;
            }),
          )
          .catch(function (e) {
            throw (
              t.forEach(function () {
                return o("WAWebAeaSignalSaveOds").incrAeaFieldOnlySaveOds(
                  "identity_lookup",
                  "error",
                );
              }),
              e
            );
          }),
        r = [];
      return (
        t.forEach(function (e, t) {
          var a = e.response;
          o("WAWebAeaStallActivity").markAeaFanout("lookupEffects", t);
          var i = n[t],
            l = i.changed,
            s = i.result;
          (o("WAWebAeaSignalSaveOds").incrAeaFieldOnlySaveOds(
            "identity_lookup",
            s,
          ),
            o("WALogger").LOG(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] key response apply account=",
                  " status=",
                  " changed=",
                  " save=field_only",
                ])),
              a.user.toLogString(),
              s,
              String(l),
            ));
          var u = a.baseline,
            c = a.identityKey,
            d = a.user;
          (u != null &&
            s === "persisted" &&
            r.push(
              o(
                "WAWebAeaIdentityChangeBaseline",
              ).clearAeaIdentityChangeBaseline(d, c, u, "identity_lookup", !1),
            ),
            l && (s === "persisted" || s === "cached") && S(a));
        }),
        r.length > 0 && (await Promise.all(r)),
        !0
      );
    }
    function I(e) {
      return (
        o("WAWebAeaSignalSaveOds").incrAeaFullSignalSaveOds(
          "identity_lookup",
          e.some(function (e) {
            return (e == null ? void 0 : e.baseline) != null;
          })
            ? "identity_lookup_kept_baseline"
            : "identity_lookup_no_baseline",
        ),
        o("WAWebSignalProtocolStore")
          .getPersistSignalProtocolStore()
          .flushBufferToDiskIfNotMemOnlyMode()
      );
    }
    async function T(e, t, n, r) {
      var a = await o("WAWebAeaAccountStateStore").compareAndSetAeaAccountState(
          e,
          t,
          null,
          n.accountState,
        ),
        i = a.applied,
        l = a.changed;
      (i &&
        (await o(
          "WAWebAeaIdentityChangeBaseline",
        ).clearAeaIdentityChangeBaseline(e, t, n, r, l)),
        o("WALogger").LOG(
          g ||
            (g = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] key response apply account=",
              " status=",
              " restored_state=",
              "",
            ])),
          e.toLogString(),
          i ? "restored" : "stale",
          n.accountState,
        ));
    }
    function D(e) {
      if (e == null) return "absent";
      if (e.forceOverrideE2ee) return "force_override";
      var t = e.signedClaim;
      return (t == null ? void 0 : t.parsingFailure) != null
        ? "parse_failed:" + t.parsingFailure
        : (t == null ? void 0 : t.claimedState) == null
          ? "empty"
          : "signed:" + String(t.claimedState);
    }
    function x(e) {
      var t = e.verification;
      return t == null
        ? "not_run"
        : t.verified
          ? "verified:" + t.accountState
          : "failed:" + t.failure;
    }
    function $(e) {
      var t = e.decision;
      if (t.kind === "store") {
        var n = t.failure == null ? "" : ":" + t.failure;
        return "store:" + t.accountState + ":" + t.reason + n;
      }
      return t.kind === "reject" ? "reject:" + t.failure : "unchanged";
    }
    ((l.createIdentityBusinessRead = o(
      "WAWebAeaIdentityBusinessRead",
    ).createIdentityBusinessRead),
      (l.prepareAeaKeyResponse = h),
      (l.shouldRejectAeaKeyResponse = y),
      (l.isAeaEnforcedForUnevaluatedKeyResponse = C),
      (l.commitAeaKeyResponse = v),
      (l.tryCommitInitialE2eeKeyResponse = R),
      (l.commitAeaIdentityLookupResponses = k),
      (l.saveSignalStoreAfterIdentityLookup = I));
  },
  98,
);
