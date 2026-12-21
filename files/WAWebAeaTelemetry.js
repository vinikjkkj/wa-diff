__d(
  "WAWebAeaTelemetry",
  [
    "WALogger",
    "WAWebAccountEncryptionAttestationWamEvent",
    "WAWebAeaAccountCategory",
    "WAWebAeaAccountState",
    "WAWebAeaKeyResponseRules",
    "WAWebCriticalEventWamEvent",
    "WAWebWamEnumAeaChatEncryptionState",
    "WAWebWamEnumAeaEventType",
    "WAWebWamEnumAeaFailureReasonType",
    "WAWebWamEnumAttestationAccountTypeEnum",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d;
    function m(e) {
      var t = e.decision,
        n = e.keyChanged,
        r = e.verification;
      (r == null ? void 0 : r.verified) === !0
        ? T({
            aeaEventType: o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE
              .VERIFICATION_SUCCESS,
            attestationAccountType: D(r.accountState),
          })
        : (r == null ? void 0 : r.verified) === !1
          ? I(
              n
                ? o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE
                    .VERIFICATION_FAILED_KEY_CHANGE_FALLBACK
                : o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE
                    .VERIFICATION_FAILED,
              r.failure,
            )
          : t.kind === "reject" &&
            I(
              o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE.VERIFICATION_FAILED,
              t.failure,
            );
    }
    function p(e, t) {
      var n = e.decision,
        r = e.verification;
      if (n.kind === "reject") {
        var a =
          n.failure ===
          o("WAWebAeaKeyResponseRules").AeaClaimFailure.ATTESTATION_MISSING
            ? o("WAWebAeaAccountState").AeaAccountState.E2EE
            : n.failure ===
                  o("WAWebAeaKeyResponseRules").AeaClaimFailure
                    .KEY_ROTATION_REQUIRED &&
                (r == null ? void 0 : r.verified) === !0
              ? r.accountState
              : null;
        a != null && _(t, a);
      }
    }
    function _(e, t, n) {
      var r = n === void 0 ? {} : n,
        a = r.fromGossip,
        i = a === void 0 ? !1 : a;
      if (
        !(e === o("WAWebAeaAccountState").AeaAccountState.NOT_SET || e === t)
      ) {
        var l = D(t);
        T(
          babelHelpers.extends(
            {
              aeaEventType: o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE
                .STATE_REJECT_SAME_KEY_TRANSITION,
              attestationAccountType: l,
              currentAttestationAccountType: D(e),
            },
            i ? { gossipedState: l } : {},
          ),
        );
      }
    }
    function f(e) {
      T({
        aeaEventType: o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE
          .STATE_ACCEPT_IMPLICIT_DOWNGRADE,
        currentAttestationAccountType: D(
          o("WAWebAeaAccountState").AeaAccountState.E2EE,
        ),
        attestationAccountType: D(e),
      });
    }
    function g(e, t) {
      (T({
        aeaEventType: o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE
          .RECEIVE_GOSSIP_MISMATCH,
        attestationAccountType: D(e),
        gossipedState: D(t),
      }),
        _(e, t, { fromGossip: !0 }));
    }
    function h(e, t) {
      T({
        aeaEventType: o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE
          .ADV_STATE_CONFLICT,
        advAccountType: D(e),
        attestationAccountType: D(t),
      });
    }
    function y(e, t, n, r, a) {
      T({
        aeaEventType:
          e === o("WAWebAeaAccountState").AeaAccountState.E2EE
            ? o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE.AUTOMATIC_E2EE_UPDATE
            : o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE
                .AUTOMATIC_NON_E2EE_UPDATE,
        attestationAccountType: D(t),
        currentAttestationAccountType: D(a),
        currentChatEncryptionState: x(r, n),
      });
    }
    function C(e, t, n, r) {
      T({
        aeaEventType: o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE.SEND_REJECT,
        attestationAccountType: D(e),
        currentAttestationAccountType: D(r),
        currentChatEncryptionState: x(n, t),
      });
    }
    function b(e, t, n) {
      T({
        aeaEventType: o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE
          .USYNC_IGNORED_DURING_COOLDOWN,
        cooldownState: D(e),
        usyncState: D(t),
        secondsRemaining: n,
      });
    }
    function v(e) {
      T({
        aeaEventType: o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE
          .USYNC_AEA_THREAD_UPDATE,
        usyncState: D(e),
      });
    }
    function S() {
      T({
        aeaEventType: o("WAWebWamEnumAeaEventType").AEA_EVENT_TYPE
          .ATTESTATION_BACKFILL,
      });
    }
    function R(t, n, a) {
      try {
        new (o("WAWebCriticalEventWamEvent").CriticalEventWamEvent)({
          name: "aea_consumer_backfill_exhausted",
          debug:
            "last_reason=" +
            t +
            " unconfirmed=" +
            String(n != null ? n : "none") +
            " left_unset=" +
            String(a != null ? a : "none"),
        }).commit();
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] failed to post backfill exhausted event",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("aea-wam-post-fail");
      }
    }
    function L(e) {
      try {
        new (o("WAWebCriticalEventWamEvent").CriticalEventWamEvent)({
          name: "aea_consumer_backfill_failure",
          debug: e,
        }).commit();
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] failed to post backfill failure event",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("aea-wam-post-fail");
      }
    }
    function E(e, t) {
      var n = e.toString() + ":" + t;
      if (!k.has(n)) {
        k.add(n);
        try {
          new (o("WAWebCriticalEventWamEvent").CriticalEventWamEvent)({
            name: "aea_wass_would_drop",
            debug: t,
          }).commit();
        } catch (e) {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] failed to post WASS would-drop event",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("aea-wam-post-fail");
        }
      }
    }
    var k = new Set();
    function I(e, t) {
      var n = P(t);
      n != null && T({ aeaEventType: e, aeaFailureReason: n });
    }
    function T(e) {
      try {
        var t, n, a, i;
        (new (o(
          "WAWebAccountEncryptionAttestationWamEvent",
        ).AccountEncryptionAttestationWamEvent)(e).commit(),
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] WAM committed event_type=",
                " attestation_account_type=",
                " adv_account_type=",
                " gossiped_state=",
                " failure_reason=",
                "",
              ])),
            e.aeaEventType,
            (t = e.attestationAccountType) != null ? t : "unset",
            (n = e.advAccountType) != null ? n : "unset",
            (a = e.gossipedState) != null ? a : "unset",
            (i = e.aeaFailureReason) != null ? i : "unset",
          ));
      } catch (e) {
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] failed to post monitoring event",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("aea-wam-post-fail");
      }
    }
    function D(e) {
      return e === o("WAWebAeaAccountState").AeaAccountState.NOT_SET
        ? o("WAWebWamEnumAttestationAccountTypeEnum")
            .ATTESTATION_ACCOUNT_TYPE_ENUM.NOT_SET
        : e === o("WAWebAeaAccountState").AeaAccountState.E2EE
          ? o("WAWebWamEnumAttestationAccountTypeEnum")
              .ATTESTATION_ACCOUNT_TYPE_ENUM.E2EE
          : e === o("WAWebAeaAccountState").AeaAccountState.HYBRID_E2EE
            ? o("WAWebWamEnumAttestationAccountTypeEnum")
                .ATTESTATION_ACCOUNT_TYPE_ENUM.HYBRID_E2EE
            : e === o("WAWebAeaAccountState").AeaAccountState.NON_E2EE
              ? o("WAWebWamEnumAttestationAccountTypeEnum")
                  .ATTESTATION_ACCOUNT_TYPE_ENUM.NON_E2EE
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function x(e, t) {
      return e === o("WAWebAeaAccountCategory").AeaAccountCategory.COEX ||
        e === o("WAWebAeaAccountCategory").AeaAccountCategory.ORDINARY
        ? $(t)
        : e === o("WAWebAeaAccountCategory").AeaAccountCategory.CAPI
          ? o("WAWebWamEnumAeaChatEncryptionState").AEA_CHAT_ENCRYPTION_STATE
              .CAPI
          : e === o("WAWebAeaAccountCategory").AeaAccountCategory.OTHER
            ? o("WAWebWamEnumAeaChatEncryptionState").AEA_CHAT_ENCRYPTION_STATE
                .BSP_MANAGED
            : e === o("WAWebAeaAccountCategory").AeaAccountCategory.BOT
              ? o("WAWebWamEnumAeaChatEncryptionState")
                  .AEA_CHAT_ENCRYPTION_STATE.BOT
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function $(e) {
      return e === o("WAWebAeaAccountState").AeaAccountState.NOT_SET
        ? o("WAWebWamEnumAeaChatEncryptionState").AEA_CHAT_ENCRYPTION_STATE
            .UNSET
        : e === o("WAWebAeaAccountState").AeaAccountState.E2EE
          ? o("WAWebWamEnumAeaChatEncryptionState").AEA_CHAT_ENCRYPTION_STATE
              .DEFAULT_E2EE
          : e === o("WAWebAeaAccountState").AeaAccountState.HYBRID_E2EE
            ? o("WAWebWamEnumAeaChatEncryptionState").AEA_CHAT_ENCRYPTION_STATE
                .COEX
            : e === o("WAWebAeaAccountState").AeaAccountState.NON_E2EE
              ? o("WAWebWamEnumAeaChatEncryptionState")
                  .AEA_CHAT_ENCRYPTION_STATE.NON_E2EE
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function P(e) {
      return e ===
        o("WAWebAeaKeyResponseRules").AeaClaimFailure.ATTESTATION_MISSING
        ? o("WAWebWamEnumAeaFailureReasonType").AEA_FAILURE_REASON_TYPE
            .ATTESTATION_MISSING
        : e === o("WAWebAeaKeyResponseRules").AeaClaimFailure.DECODE_FAILED
          ? o("WAWebWamEnumAeaFailureReasonType").AEA_FAILURE_REASON_TYPE
              .DECODE_FAILED
          : e ===
              o("WAWebAeaKeyResponseRules").AeaClaimFailure.INVALID_ACCOUNT_TYPE
            ? o("WAWebWamEnumAeaFailureReasonType").AEA_FAILURE_REASON_TYPE
                .INVALID_ACCOUNT_TYPE
            : e ===
                o("WAWebAeaKeyResponseRules").AeaClaimFailure
                  .KEY_ROTATION_REQUIRED
              ? void 0
              : e ===
                  o("WAWebAeaKeyResponseRules").AeaClaimFailure
                    .MALFORMED_ATTESTATION
                ? o("WAWebWamEnumAeaFailureReasonType").AEA_FAILURE_REASON_TYPE
                    .MALFORMED_ATTESTATION
                : e ===
                    o("WAWebAeaKeyResponseRules").AeaClaimFailure
                      .PRIMARY_KEY_MISSING
                  ? o("WAWebWamEnumAeaFailureReasonType")
                      .AEA_FAILURE_REASON_TYPE.PRIMARY_KEY_MISSING
                  : e ===
                      o("WAWebAeaKeyResponseRules").AeaClaimFailure
                        .SIGNATURE_INVALID
                    ? o("WAWebWamEnumAeaFailureReasonType")
                        .AEA_FAILURE_REASON_TYPE.SIGNATURE_INVALID
                    : e ===
                        o("WAWebAeaKeyResponseRules").AeaClaimFailure
                          .STANZA_PROTOBUF_TYPE_MISMATCH
                      ? o("WAWebWamEnumAeaFailureReasonType")
                          .AEA_FAILURE_REASON_TYPE.STANZA_PROTOBUF_TYPE_MISMATCH
                      : e ===
                          o("WAWebAeaKeyResponseRules").AeaClaimFailure
                            .UNRECOGNIZED_ACCOUNT_TYPE
                        ? o("WAWebWamEnumAeaFailureReasonType")
                            .AEA_FAILURE_REASON_TYPE.UNRECOGNIZED_ACCOUNT_TYPE
                        : (function () {
                            throw Error(
                              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                e,
                            );
                          })();
    }
    ((l.reportAeaKeyResponseEvaluation = m),
      (l.reportAeaKeyResponseTransitionRejected = p),
      (l.reportAeaSameKeyTransitionRejected = _),
      (l.reportAeaImplicitDowngrade = f),
      (l.reportAeaGossipMismatch = g),
      (l.reportAeaAdvConflict = h),
      (l.reportAeaAutomaticUpdate = y),
      (l.reportAeaSendReject = C),
      (l.reportAeaUnsignedUpdateIgnoredDuringCooldown = b),
      (l.reportAeaUnsignedThreadUpdate = v),
      (l.reportAeaBackfillComplete = S),
      (l.reportAeaBackfillExhausted = R),
      (l.reportAeaBackfillFailure = L),
      (l.reportAeaWassWouldDrop = E));
  },
  98,
);
