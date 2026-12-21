__d(
  "WAWebDecryptMembershipFormRequest",
  [
    "WALogger",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupRootKeyCompanionRestriction",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyNeededNow",
    "WAWebGroupRootKeyParticipants",
    "WAWebGroupRootKeyRecipientEligibility",
    "WAWebGroupRootKeyRecovery",
    "WAWebGroupRootKeyServerRefresh",
    "WAWebGroupRootKeyStore",
    "WAWebMembershipFormCrypto",
    "WAWebMembershipFormTelemetry",
    "cr:37659",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    async function d(e) {
      if (!o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
        return { type: "unavailable" };
      var t = o("WAWebMembershipFormTelemetry").startMembershipFormDecryption(),
        r = await p(e),
        a = r.failureReason,
        i = r.keyObtained,
        l = r.result;
      return (
        n("cr:37659") == null ||
          n("cr:37659").recordDecryption(
            e.groupWid,
            e.requesteeLid,
            e.membershipForm,
            a,
            l.type === "ok",
          ),
        o("WAWebMembershipFormTelemetry").logMembershipFormDecryption({
          encryptedPayload: e.membershipForm.encryptedPayload,
          failureReason: a,
          groupWid: e.groupWid,
          keyId: e.membershipForm.keyId,
          keyObtained: i,
          requesteeWid: e.requesteeLid,
          start: t,
        }),
        l
      );
    }
    var m = 1440 * 60 * 1e3;
    async function p(t) {
      var n = t.groupWid,
        a = t.membershipForm,
        i = t.requesteeLid,
        l = !1;
      if (!o("WAWebGroupRootKeyStore").canUseGroupRootKeyStore())
        return {
          failureReason: "unknown",
          keyObtained: l,
          result: { type: "unavailable" },
        };
      var u = "key_read_failed";
      try {
        var c = await o("WAWebGroupRootKeyStore").getUnexpiredGroupRootKey(
          n,
          a.keyId,
        );
        if (((u = "unknown"), c == null))
          return {
            failureReason: "key_missing",
            keyObtained: l,
            result: await y(n, a.keyId),
          };
        l = !0;
        var d = await h(c.rootKey, a.keyId, {
            binding: { groupWid: n, requestorLid: i },
            encryptedPayload: a.encryptedPayload,
            reportingToken: a.reportingToken,
            reportingTokenVersion: a.reportingTokenVersion,
          }),
          m = d.decryption,
          p = d.keyFingerprint,
          _ =
            m.type === "crypto_failure" &&
            (await o("WAWebGroupRootKeyStore").isMemberSourcedGroupRootKey(
              n,
              a.keyId,
            ))
              ? {
                  failureReason: "cryptographic_failure",
                  keyObtained: l,
                  result: await C(n, a.keyId, !0),
                }
              : f(m, p, l);
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] membership form decryption: ",
                "",
              ])),
            _.result.type,
          ),
          _
        );
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] membership form decryption failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-form-decryption-failed", {
              sampling: 0.01,
            }),
          { failureReason: u, keyObtained: l, result: { type: "unavailable" } }
        );
      }
    }
    async function _(e, t) {
      var n;
      try {
        if (
          !(await o("WAWebGroupRootKeyServerRefresh").refreshServerGroupKey(e))
        )
          return !1;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to read the server key for answers above it",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
      var a =
        (n = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e)) == null
          ? void 0
          : n.serverKeyId;
      return a != null && t > a;
    }
    function f(e, t, n) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "success" &&
          "answersData" in e &&
          "identityPublicKey" in e &&
          "reportingTokenKey" in e &&
          "reportingTokenVerified" in e
        ) {
          var r = e.answersData,
            o = e.identityPublicKey,
            a = e.reportingTokenKey,
            i = e.reportingTokenVerified;
          return {
            failureReason: g(i),
            keyObtained: n,
            result: {
              type: "ok",
              answersData: r,
              identityPublicKey: o,
              keyFingerprint: t,
              reportingTokenKey: a,
            },
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "invalid_token"
        )
          return {
            failureReason: "invalid_reporting_token",
            keyObtained: n,
            result: { type: "invalidToken" },
          };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "invalid_payload"
        )
          return {
            failureReason: "invalid_payload",
            keyObtained: n,
            result: { type: "retryable" },
          };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "crypto_failure"
        )
          return {
            failureReason: "cryptographic_failure",
            keyObtained: n,
            result: { type: "retryable" },
          };
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function g(e) {
      return e ? null : "invalid_reporting_token";
    }
    async function h(e, t, n) {
      var r = await o("WAWebMembershipFormCrypto").deriveMembershipFormKeyPairs(
        e,
      );
      try {
        var a = await o(
          "WAWebMembershipFormCrypto",
        ).decryptMembershipFormAnswersWithKeys(
          babelHelpers.extends({}, n, {
            keyPairs: r,
            shouldDropAnswersOnInvalidReportingToken: o(
              "WAWebGroupMembershipFormGating",
            ).shouldDropAnswersOnInvalidReportingToken,
          }),
        );
        return {
          decryption: a,
          keyFingerprint: await o(
            "WAWebMembershipFormCrypto",
          ).computeKeyFingerprint(r, t),
        };
      } finally {
        o("WAWebMembershipFormCrypto").wipeMembershipFormKeyPairs(r);
      }
    }
    async function y(e, t) {
      var n;
      if (await v(e, t)) return C(e, t);
      var r =
        (n = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e)) == null
          ? void 0
          : n.serverKeyId;
      return r != null && t > r && (await _(e, t))
        ? { type: "retryable" }
        : (o("WAWebGroupRootKeyNeededNow").requestRootKeyNeededNow(
            e,
            t,
            Date.now(),
            "decryption",
          ),
          { type: "keyMissing" });
    }
    async function C(e, t, n) {
      n === void 0 && (n = !1);
      var r = Date.now(),
        a = await Promise.all([
          o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
          o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e),
        ]),
        i = a[0],
        l = a[1],
        s = i == null ? void 0 : i.serverKeyId;
      if (
        await o(
          "WAWebGroupRootKeyCompanionRestriction",
        ).isGroupRestrictedForCompanions(e)
      )
        return l != null && l.keyId === s
          ? { type: "retryable" }
          : { type: "keyMissing" };
      (l == null ? void 0 : l.keyId) !== s &&
        s != null &&
        o("WAWebGroupRootKeyNeededNow").requestRootKeyNeededNow(e, s);
      var u = await b(e, t, n, r);
      if (u != null) return { type: "retryable", pastKeyReason: u };
      var c = await o("WAWebGroupRootKeyRecovery").getPastKeyRequestTs(e, t);
      return (
        o("WAWebGroupRootKeyRecovery").requestPastRootKey(e, t),
        c != null && r - c >= m
          ? { type: "retryable", pastKeyReason: "pastKeyWaitElapsed" }
          : { type: "keyMissing" }
      );
    }
    async function b(e, t, n, a) {
      if (await o("WAWebGroupRootKeyStore").isGroupRootKeyIdExpired(e, t, a))
        return "pastKeyExpired";
      var i = await o("WAWebGroupRootKeyParticipants")
        .getGroupMembers(e)
        .catch(function (e) {
          return (
            o("WALogger")
              .WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] could not read the roster for older-key recovery",
                  ])),
              )
              .catching(r("getErrorSafe")(e)),
            null
          );
        });
      if ((i == null ? void 0 : i.isMeAdmin) !== !0 || !i.isMeParticipant)
        return null;
      var l = n ? i.otherAdmins : i.others;
      return (await o(
        "WAWebGroupRootKeyRecipientEligibility",
      ).hasNoEligibleRootKeyPeer(l))
        ? n
          ? "pastKeyNoEligibleAdmins"
          : "pastKeyNoEligibleParticipants"
        : null;
    }
    async function v(e, t) {
      var n,
        r =
          (n = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e)) ==
          null
            ? void 0
            : n.serverKeyId;
      return r != null && t < r;
    }
    l.decryptMembershipFormRequest = d;
  },
  98,
);
