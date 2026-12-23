__d(
  "WAWebGroupMembershipFormMemberAnswersJob",
  [
    "WALogger",
    "WAWebDecryptMembershipFormRequest",
    "WAWebGroupDataEpoch",
    "WAWebGroupGetMembershipApprovalRequestsJob",
    "WAWebGroupMembershipFormContentAnswersDecoder",
    "WAWebGroupMembershipFormCryptoTypes",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMembershipFormMemberAnswersStore",
    "WAWebGroupMembershipFormSameRequest",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebLidMigrationUtils",
    "WAWebSchemaMembershipApprovalRequest",
    "WAWebWidFactory",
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
      };
    async function c(t, n) {
      var a,
        i = o("WAWebGroupDataEpoch").getGroupDataEpoch(t),
        l = o("WAWebWidFactory").asGroupWidOrThrow(t),
        s = n.isUser() ? o("WAWebLidMigrationUtils").toUserLid(n) : null;
      if (s == null) return u;
      var c =
        (a = await o(
          "WAWebGroupMembershipFormMemberAnswersStore",
        ).getGroupMembershipFormMemberAnswers(l, s)) == null
          ? void 0
          : a.copy;
      if ((c == null ? void 0 : c.status) === "member")
        return { type: "success", answers: c.answers };
      if ((c == null ? void 0 : c.status) !== "member-undecoded") return u;
      var m = await f(l, s, c.encryptedAnswers);
      return (
        m.type === "success" &&
          d(t, s, c.encryptedAnswers, m.answers, i).catch(function (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[GMF] failed to keep a member's decoded answers",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("gmf-member-answers-save-failed");
          }),
        m
      );
    }
    function d(e, t, n, r, a) {
      return o(
        "WAWebGroupGetMembershipApprovalRequestsJob",
      ).approvalRequestWrites.enqueue(e.toString(), async function () {
        var i = _(n);
        if (
          !(
            i == null ||
            !t.isUser() ||
            o("WAWebGroupDataEpoch").getGroupDataEpoch(e) !== a
          )
        ) {
          var l = o("WAWebWidFactory").asGroupWidOrThrow(e),
            s = o("WAWebWidFactory").asUserWidOrThrow(t),
            u = await Promise.all([
              o(
                "WAWebGroupMembershipFormMemberAnswersStore",
              ).getGroupMembershipFormMemberAnswers(l, s),
              m(e, t),
            ]),
            c = u[0],
            d = u[1];
          if (
            c != null &&
            (c.copy.status === "member" ||
              c.copy.status === "member-undecoded") &&
            o(
              "WAWebGroupMembershipFormSameRequest",
            ).isSameGroupMembershipFormRequest(c.copy.encryptedAnswers, i)
          ) {
            c.copy.status === "member-undecoded" &&
              (await o(
                "WAWebGroupMembershipFormMemberAnswersStore",
              ).putGroupMembershipFormMemberAnswers(l, s, {
                copy: {
                  status: "member",
                  answers: r,
                  encryptedAnswers: c.copy.encryptedAnswers,
                },
                requestedAt: c.requestedAt,
              }));
            return;
          }
          d != null &&
            o(
              "WAWebGroupMembershipFormSameRequest",
            ).isSameGroupMembershipFormRequest(d.encryptedAnswers, i) &&
            (await o(
              "WAWebGroupMembershipFormMemberAnswersStore",
            ).putGroupMembershipFormMemberAnswers(l, s, {
              copy: {
                status: "pending",
                answers: r,
                encryptedAnswers: d.encryptedAnswers,
              },
              requestedAt: d.requestedAt,
            }));
        }
      });
    }
    async function m(e, t) {
      var n = await o("WAWebSchemaMembershipApprovalRequest")
        .getMembershipApprovalRequestTable()
        .get([e.toString(), t.toString()]);
      return n != null ? p(n) : null;
    }
    function p(e) {
      var t = e.membershipFormKeyId,
        n = e.membershipFormPayload,
        r = e.membershipFormReportingToken,
        o = e.membershipFormReportingTokenVersion,
        a = e.membershipFormRequestId,
        i = e.t;
      if (n == null || t == null) return null;
      var l = _({
        keyId: t,
        payload: n,
        requestId: a,
        reportingToken:
          r != null && o != null ? { token: r, version: o } : null,
      });
      return l != null ? { encryptedAnswers: l, requestedAt: i } : null;
    }
    function _(e) {
      var t = e.keyId,
        n = e.payload,
        r = e.reportingToken,
        o = e.requestId;
      return r != null
        ? { keyId: t, payload: n, requestId: o, reportingToken: r }
        : null;
    }
    async function f(e, t, n) {
      var r = n.keyId,
        a = n.payload,
        i = n.reportingToken,
        l = n.requestId;
      if (
        !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
        !o("WAWebGroupMembershipFormGating").isGroupMembershipFormGemEnabled()
      )
        return s;
      var c = new Uint8Array(a);
      if (
        l == null ||
        l.trim() === "" ||
        !o(
          "WAWebGroupMembershipFormContentAnswersDecoder",
        ).isEncryptedJoinRequestPayload(c)
      )
        return u;
      var d = await o(
        "WAWebDecryptMembershipFormRequest",
      ).decryptMembershipFormRequest({
        groupWid: e,
        membershipForm: {
          keyId: r,
          encryptedPayload: c,
          reportingToken: new Uint8Array(i.token),
          reportingTokenVersion: i.version,
        },
        requesteeLid: t,
      });
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "ok" &&
          "answersData" in e
        ) {
          var t = e.answersData;
          return o(
            "WAWebGroupMembershipFormContentAnswersDecoder",
          ).decodePlainSubmission(t);
        }
        if (
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "keyMissing") ||
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "unavailable")
        )
          return s;
        if (
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "retryable") ||
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "invalidToken")
        )
          return u;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(d);
    }
    ((l.loadGroupMembershipFormMemberAnswers = c),
      (l.saveDecodedGroupMembershipFormAnswers = d));
  },
  98,
);
