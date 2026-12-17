__d(
  "WAWebMembershipFormRootKeyFeature",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebGroupMembershipFormGating",
    "WAWebMembershipFormKeyVerification",
    "WAWebParseGroupRootKeyProtocolMsg",
    "WAWebProtobufsE2E.pb",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = {
        onCurrentRootKeyAvailable: u,
        onPastRootKeyStored: c,
        protocolMsgs: {
          types: [
            o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
              .MEMBERSHIP_FORM_KEY_FINGERPRINT_VERIFICATION,
          ],
          handle: d,
        },
      };
    function u(t) {
      (c(t),
        o("WAWebMembershipFormKeyVerification")
          .sendSavedSubmissionVerification(t)
          .catch(function (t) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to send the submission verification",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("group-root-key-submission-verification-failed", {
                sampling: 0.01,
              });
          }));
    }
    function c(e) {
      o("WAWebGroupMembershipFormGating").isGroupMembershipFormGemEnabled() &&
        o("WAWebBackendApi").frontendFireAndForget(
          "retryFailedGroupMembershipFormResponses",
          { groupId: e },
        );
    }
    function d(e) {
      var t,
        n,
        r = e.author,
        a = e.groupWid,
        i = e.msg,
        l = e.sentAtMs,
        s =
          (t = i.protocolMessage) == null
            ? void 0
            : t.membershipFormKeyFingerprintVerification,
        u = s == null ? void 0 : s.keyFingerprint;
      return o("WAWebMembershipFormKeyVerification").verifyKeyFingerprint({
        groupWid: a,
        keyFingerprint: u != null ? new Uint8Array(u) : null,
        keyId: o("WAWebParseGroupRootKeyProtocolMsg").parseKeyId(
          s == null ? void 0 : s.keyId,
        ),
        requestId: (n = s == null ? void 0 : s.requestId) != null ? n : null,
        sender: r,
        sentAtMs: l,
      });
    }
    l.default = s;
  },
  98,
);
