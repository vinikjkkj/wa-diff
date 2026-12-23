__d(
  "WAWebGroupMembershipFormAnswersJob",
  [
    "WALogger",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebGroupDataEpoch",
    "WAWebGroupGetMembershipApprovalRequestsJob",
    "WAWebGroupMembershipFormAnswersFetchGating",
    "WAWebGroupMembershipFormCrypto",
    "WAWebGroupMembershipFormCryptoTypes",
    "WAWebGroupMembershipFormDevStore",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMembershipFormMemberAnswersJob",
    "WAWebNoop",
    "WAWebSchemaGroupMembershipFormMemberAnswers",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 1e3,
      c = new Map();
    function d(e, t) {
      var n = t.debounced;
      if (o("WAWebGroupMembershipFormDevStore").isGMFDevMode())
        return Promise.resolve(!1);
      var a = e.toString(),
        i = c.get(a);
      if (i != null) return (n || i.startNow(), i.refetch);
      var l = r("WAWebNoop"),
        s = n
          ? new Promise(function (e) {
              var t = self.setTimeout(e, u);
              l = function () {
                (self.clearTimeout(t), e());
              };
            })
          : Promise.resolve(),
        d = s
          .then(function () {
            return _(e);
          })
          .finally(function () {
            c.delete(a);
          });
      return (c.set(a, { refetch: d, startNow: l }), d);
    }
    async function m(e, t) {
      var n = o("WAWebGroupDataEpoch").getGroupDataEpoch(e),
        r = await o(
          "WAWebApiMembershipApprovalRequestStore",
        ).getMembershipApprovalRequestFormAnswers(e, t);
      if (r == null)
        return {
          type: "failure",
          error: o("WAWebGroupMembershipFormCryptoTypes")
            .GroupMembershipFormDecodeError.CORRUPT,
        };
      var a = r.reportingToken,
        i = await o("WAWebGroupMembershipFormCrypto")
          .getGroupMembershipFormAnswersDecoder()
          .decode({
            groupId: o("WAWebWidFactory").asGroupWidOrThrow(e),
            requesterId: o("WAWebWidFactory").asUserWidOrThrow(t),
            keyId: r.keyId,
            payload: new Uint8Array(r.payload),
            reportingToken:
              a != null
                ? { token: new Uint8Array(a.token), version: a.version }
                : null,
            requestId: r.requestId,
          });
      return (i.type === "success" && p(e, t, r, i.answers, n), i);
    }
    async function p(t, n, a, i, l) {
      try {
        if (
          o("WAWebGroupMembershipFormDevStore").isGMFDevMode() ||
          !o(
            "WAWebSchemaGroupMembershipFormMemberAnswers",
          ).canUseGroupMembershipFormMemberAnswersTable() ||
          !o(
            "WAWebGroupMembershipFormGating",
          ).isGroupMembershipFormReviewEnabled()
        )
          return;
        await o(
          "WAWebGroupMembershipFormMemberAnswersJob",
        ).saveDecodedGroupMembershipFormAnswers(t, n, a, i, l);
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[GMF] failed to keep decoded answers",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("gmf-member-answers-save-failed");
      }
    }
    async function _(e) {
      try {
        return (await o(
          "WAWebGroupMembershipFormAnswersFetchGating",
        ).shouldFetchGroupMembershipFormAnswers(e))
          ? (await o(
              "WAWebGroupGetMembershipApprovalRequestsJob",
            ).queryAndUpdateGroupMembershipApprovalRequests(e, !0),
            !0)
          : !1;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] membership form answers refetch failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("gmf-answers-refetch-failed"),
          !1
        );
      }
    }
    ((l.scheduleGroupMembershipFormAnswersRefetch = d),
      (l.decodeStoredGroupMembershipFormAnswers = m));
  },
  98,
);
