__d(
  "WAWebGroupMembershipFormGemAnswersEncoder",
  [
    "WALogger",
    "WAWebGroupMembershipFormProto",
    "WAWebGroupMembershipFormTypes",
    "WAWebGroupRootKeyTelemetry",
    "WAWebMembershipFormEncryptAnswers",
    "WAWebMembershipFormTelemetry",
    "WAWebUserUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n, a) {
      var i,
        l = null,
        u = o("WAWebGroupRootKeyTelemetry").startTimer(),
        c = !0;
      try {
        var d = o(
          "WAWebGroupMembershipFormProto",
        ).encodeGroupMembershipFormSubmission(t);
        ((c = !1),
          (l = await o(
            "WAWebMembershipFormEncryptAnswers",
          ).encryptMembershipFormAnswers({
            answersData: d,
            groupWid: n,
            membershipFormKey: a,
            requestorLid: o("WAWebUserUtils").getMeLidUserOrThrow(),
          })));
      } catch (t) {
        (c &&
          o("WAWebMembershipFormTelemetry").logMembershipFormEncryption(
            "serialization_failed",
            u,
          ),
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] answer encryption threw",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("gmf-gem-answer-encryption-threw", { sampling: 0.01 }));
      }
      if (
        (((i = l) == null ? void 0 : i.type) === "failure" &&
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] answer encryption failed at ",
                  "",
                ])),
              l.stage,
            )
            .sendLogs("gmf-gem-answer-encryption-failed", { sampling: 0.01 }),
        l == null || l.type === "failure")
      )
        throw new (o(
          "WAWebGroupMembershipFormTypes",
        ).GroupMembershipFormJoinError)(
          o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinErrorCode
            .ENCRYPTION_FAILED,
        );
      return {
        encryptedPayload: l.encryptedPayload,
        reportingToken: {
          token: l.reportingToken,
          version: l.reportingTokenVersion,
        },
        keyFingerprint: l.keyFingerprint,
        identityPublicKey: l.identityPublicKey,
      };
    }
    l.encodeGemMembershipFormAnswers = u;
  },
  98,
);
