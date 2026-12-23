__d(
  "WAWebGroupMembershipFormMemberAnswersEntryPoints",
  [
    "WALogger",
    "WAPromiseEach",
    "WAWebGroupDataEpoch",
    "WAWebGroupGetMembershipApprovalRequestsJob",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMembershipFormSameRequest",
    "WAWebLidMigrationUtils",
    "WAWebSchemaGroupMembershipFormMemberAnswers",
    "WAWebSchemaMembershipApprovalRequest",
    "WAWebWidToJid",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = {
        pending: "member",
        "pending-undecoded": "member-undecoded",
        member: null,
        "member-undecoded": null,
      };
    async function u(e, t) {
      var n = o("WAWebGroupDataEpoch").getGroupDataEpoch(e);
      try {
        if (
          !o(
            "WAWebSchemaGroupMembershipFormMemberAnswers",
          ).canUseGroupMembershipFormMemberAnswersTable()
        )
          return;
        var a = r("compactMap")(t, function (t) {
          return c(e, t);
        });
        if (
          a.length === 0 ||
          !(await d(a)) ||
          !o(
            "WAWebGroupMembershipFormGating",
          ).isGroupMembershipFormReviewEnabled()
        )
          return;
        await o(
          "WAWebGroupGetMembershipApprovalRequestsJob",
        ).approvalRequestWrites.enqueue(e.toString(), async function () {
          o("WAWebGroupDataEpoch").getGroupDataEpoch(e) === n &&
            (await o("WAPromiseEach").promiseEach(a, function (e) {
              return m(e).catch(f);
            }));
        });
      } catch (e) {
        f(e);
      }
    }
    function c(e, t) {
      var n = t.id,
        a = t.lid,
        i = t.phoneNumber,
        l = a != null ? a : n,
        s =
          l.isUser() && !l.isBot()
            ? o("WAWebLidMigrationUtils").toUserLid(l)
            : null;
      return s == null
        ? null
        : {
            copyKey: [
              o("WAWebWidToJid").widToGroupJid(e),
              o("WAWebWidToJid").userLidtoLidUserJid(s),
            ],
            requestKeys: r("compactMap")([n, a, i], function (t) {
              return t != null ? [e.toString(), t.toString()] : null;
            }),
          };
    }
    async function d(e) {
      var t = await Promise.all([
          o("WAWebSchemaMembershipApprovalRequest")
            .getMembershipApprovalRequestTable()
            .bulkGet(
              e.flatMap(function (e) {
                return e.requestKeys;
              }),
              !1,
            ),
          o("WAWebSchemaGroupMembershipFormMemberAnswers")
            .getGroupMembershipFormMemberAnswersTable()
            .bulkGet(
              e.map(function (e) {
                return e.copyKey;
              }),
              !1,
            ),
        ]),
        n = t[0],
        r = t[1];
      return (
        n.some(function (e) {
          return (e == null ? void 0 : e.membershipFormPayload) != null;
        }) ||
        r.some(function (e) {
          return e != null && s[e.status] != null;
        })
      );
    }
    async function m(e) {
      var t = e.copyKey,
        n = e.requestKeys,
        r = o(
          "WAWebSchemaGroupMembershipFormMemberAnswers",
        ).getGroupMembershipFormMemberAnswersTable(),
        a = await Promise.all([
          o("WAWebSchemaMembershipApprovalRequest")
            .getMembershipApprovalRequestTable()
            .bulkGet(n),
          r.get(t, !0),
        ]),
        i = a[0],
        l = a[1],
        u = i.find(function (e) {
          return e != null && p(e);
        });
      if (
        u != null &&
        (l == null ||
          !o(
            "WAWebGroupMembershipFormSameRequest",
          ).isSameGroupMembershipFormRequest(l, {
            keyId: u.membershipFormKeyId,
            payload: u.membershipFormPayload,
            requestId: u.membershipFormRequestId,
          }))
      ) {
        await r.createOrReplace(_(t, u));
        return;
      }
      var c = l != null ? s[l.status] : null;
      c != null && (await r.merge(t, { status: c, orphanedAt: null }));
    }
    function p(e) {
      var t = e.membershipFormKeyId,
        n = e.membershipFormPayload,
        r = e.membershipFormReportingToken,
        o = e.membershipFormReportingTokenVersion;
      return n != null && t != null && r != null && o != null;
    }
    function _(e, t) {
      var n = e[0],
        r = e[1],
        o = t.membershipFormKeyId,
        a = t.membershipFormPayload,
        i = t.membershipFormReportingToken,
        l = t.membershipFormReportingTokenVersion,
        s = t.membershipFormRequestId,
        u = t.t;
      return {
        groupId: n,
        memberLid: r,
        status: "member-undecoded",
        keyId: o != null ? o : void 0,
        payload: a != null ? a : void 0,
        requestId: s != null ? s : void 0,
        reportingToken: i != null ? i : void 0,
        reportingTokenVersion: l != null ? l : void 0,
        requestedAt: u,
      };
    }
    function f(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[GMF] failed to keep the answers of a new member",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("gmf-member-answers-keep-failed");
    }
    l.keepGroupMembershipFormAnswersOfNewMembers = u;
  },
  98,
);
