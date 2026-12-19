__d(
  "WAWebGroupMembershipFormGemAnswersDecoder",
  [
    "WABinary",
    "WACrc32",
    "WALogger",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebDecryptMembershipFormRequest",
    "WAWebGroupMembershipFormContentAnswersDecoder",
    "WAWebGroupMembershipFormCryptoTypes",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebLidMigrationUtils",
    "WAWebMembershipFormAnswerRetry",
    "WAWebMembershipFormSubmissionIdentity",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = {
        type: "failure",
        error: o("WAWebGroupMembershipFormCryptoTypes")
          .GroupMembershipFormDecodeError.NO_KEY,
      },
      u = {
        type: "failure",
        error: o("WAWebGroupMembershipFormCryptoTypes")
          .GroupMembershipFormDecodeError.CORRUPT,
      },
      c = new Map(),
      d = {
        decode: async function (t) {
          var e = t.groupId,
            n = t.keyId,
            r = t.payload,
            a = t.reportingToken,
            i = t.requesterId,
            l = t.requestId;
          if (
            !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
            !o(
              "WAWebGroupMembershipFormGating",
            ).isGroupMembershipFormGemEnabled()
          )
            return s;
          if (a == null || l == null || l.trim() === "") return u;
          var c = o("WAWebLidMigrationUtils").toUserLid(i);
          if (c == null) return s;
          var d = await o(
            "WAWebDecryptMembershipFormRequest",
          ).decryptMembershipFormRequest({
            groupWid: e,
            membershipForm: {
              keyId: n,
              encryptedPayload: r,
              reportingToken: a.token,
              reportingTokenVersion: a.version,
            },
            requesteeLid: c,
          });
          return (
            d.type === "ok" &&
              (await o(
                "WAWebMembershipFormSubmissionIdentity",
              ).recordSubmissionIdentity({
                groupWid: e,
                identityPublicKey: d.identityPublicKey,
                keyFingerprint: d.keyFingerprint,
                keyId: n,
                isStillPending: function () {
                  return m(e, i, l, r);
                },
                requestId: l,
                requestorLid: c,
              })),
            (function (t) {
              if (
                ((typeof t == "object" && t !== null) ||
                  typeof t == "function") &&
                t.type === "ok" &&
                "answersData" in t
              ) {
                var a = t.answersData;
                return o(
                  "WAWebGroupMembershipFormContentAnswersDecoder",
                ).decodePlainSubmission(a);
              }
              if (
                (((typeof t == "object" && t !== null) ||
                  typeof t == "function") &&
                  t.type === "keyMissing") ||
                (((typeof t == "object" && t !== null) ||
                  typeof t == "function") &&
                  t.type === "unavailable")
              )
                return s;
              if (
                ((typeof t == "object" && t !== null) ||
                  typeof t == "function") &&
                t.type === "retryable"
              )
                return p(e, c, n, r, d.pastKeyReason);
              if (
                ((typeof t == "object" && t !== null) ||
                  typeof t == "function") &&
                t.type === "invalidToken"
              )
                return u;
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  t,
              );
            })(d)
          );
        },
      };
    async function m(e, t, n, r) {
      var a = await o(
        "WAWebApiMembershipApprovalRequestStore",
      ).getPendingMembershipFormRequest(e, t);
      return a == null
        ? !0
        : a.requestId != null
          ? a.requestId === n
          : a.payload != null &&
            a.payload.length === r.length &&
            a.payload.every(function (e, t) {
              return e === r[t];
            });
    }
    async function p(e, t, n, a, i) {
      var l =
          e.toString() +
          ":" +
          t.toString() +
          ":" +
          n +
          ":" +
          r("WACrc32")(o("WABinary").Binary.build(a)),
        s = c.get(l);
      return (
        s == null &&
          ((s = _(e, t, i)),
          c.set(l, s),
          s.catch(function () {
            c.delete(l);
          })),
        await s,
        u
      );
    }
    async function _(t, n, a) {
      var i;
      try {
        i = await o("WAWebMembershipFormAnswerRetry").requestAnswerRetry(
          t,
          n,
          a,
        );
      } catch (t) {
        throw (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] failed to ask for re-encrypted answers",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("gmf-gem-answers-retry-ask-failed", { sampling: 0.01 }),
          t
        );
      }
      if (i === "failed") throw r("err")("re-encrypted answers request failed");
    }
    l.gemGroupMembershipFormAnswersDecoder = d;
  },
  98,
);
