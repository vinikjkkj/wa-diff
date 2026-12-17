__d(
  "WAWebApiMembershipApprovalRequestStore",
  [
    "WABinary",
    "WACrc32",
    "WALogger",
    "WAWebSchemaMembershipApprovalRequest",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      return o("WAWebSchemaMembershipApprovalRequest")
        .getMembershipApprovalRequestTable()
        .equals(["groupId"], e.toString())
        .then(function (e) {
          return e.map(d);
        });
    }
    function u(e) {
      return o("WAWebSchemaMembershipApprovalRequest")
        .getMembershipApprovalRequestTable()
        .equals(["groupId"], e.toString())
        .then(function (e) {
          return e.map(function (e) {
            return babelHelpers.extends({}, d(e), {
              membershipFormAnswers: p(e),
            });
          });
        });
    }
    function c() {
      return o("WAWebSchemaMembershipApprovalRequest")
        .getMembershipApprovalRequestTable()
        .all()
        .then(function (t) {
          return t.flatMap(function (t) {
            try {
              return [{ groupId: t.groupId, request: d(t) }];
            } catch (t) {
              return (
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "getAllMembershipApprovalRequests: skipped a malformed stored request",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t)),
                []
              );
            }
          });
        });
    }
    function d(e) {
      var t = e.addedBy,
        n = e.id,
        r = e.parentGroupId,
        a = e.requestMethod,
        i = e.t,
        l = p(e);
      return {
        id: o("WAWebWidFactory").createWid(n),
        t: i,
        addedBy: o("WAWebWidFactory").createWid(t),
        requestMethod: a,
        parentGroupId: r != null ? o("WAWebWidFactory").createWid(r) : void 0,
        hasMembershipFormAnswers: l != null,
        membershipFormRequestId: l == null ? void 0 : l.requestId,
        membershipFormAnswersVersion: l != null ? m(l) : void 0,
      };
    }
    function m(e) {
      var t = e.keyId,
        n = e.payload,
        a = e.reportingToken,
        i = t + ":" + r("WACrc32")(o("WABinary").Binary.build(n));
      return a == null
        ? i
        : i +
            ":" +
            a.version +
            ":" +
            r("WACrc32")(o("WABinary").Binary.build(a.token));
    }
    function p(e) {
      var t = e.membershipFormKeyId,
        n = e.membershipFormPayload,
        r = e.membershipFormReportingToken,
        o = e.membershipFormReportingTokenVersion,
        a = e.membershipFormRequestId;
      return n == null || t == null
        ? null
        : babelHelpers.extends(
            { payload: n, keyId: t, requestId: a },
            r != null &&
              o != null && { reportingToken: { token: r, version: o } },
          );
    }
    async function _(e, t) {
      var n = await o("WAWebSchemaMembershipApprovalRequest")
        .getMembershipApprovalRequestTable()
        .get([e.toString(), t.toString()]);
      return n != null ? p(n) : null;
    }
    async function f(e, t) {
      var n = await o("WAWebSchemaMembershipApprovalRequest")
        .getMembershipApprovalRequestTable()
        .get([e.toString(), t.toString()]);
      if (n == null) return null;
      var r = n.membershipFormPayload,
        a = n.membershipFormRequestId;
      return babelHelpers.extends(
        { requestId: a },
        r != null && { payload: new Uint8Array(r) },
      );
    }
    function g(e, t) {
      var n = t.map(function (t) {
        var n,
          r,
          o = t.addedBy,
          a = t.id,
          i = t.membershipFormAnswers,
          l = t.parentGroupId,
          s = t.requestMethod,
          u = t.t;
        return {
          groupId: e.toString(),
          id: a.toString(),
          t: u,
          addedBy: o.toString(),
          requestMethod: s,
          parentGroupId: l == null ? void 0 : l.toString(),
          membershipFormPayload: i == null ? void 0 : i.payload,
          membershipFormKeyId: i == null ? void 0 : i.keyId,
          membershipFormRequestId: i == null ? void 0 : i.requestId,
          membershipFormReportingToken:
            i == null || (n = i.reportingToken) == null ? void 0 : n.token,
          membershipFormReportingTokenVersion:
            i == null || (r = i.reportingToken) == null ? void 0 : r.version,
        };
      });
      return o("WAWebSchemaMembershipApprovalRequest")
        .getMembershipApprovalRequestTable()
        .bulkCreateOrReplace(n);
    }
    function h(e, t) {
      var n = e.toString();
      return o("WAWebSchemaMembershipApprovalRequest")
        .getMembershipApprovalRequestTable()
        .bulkRemove(
          t.map(function (e) {
            return [n, e.toString()];
          }),
        );
    }
    function y(e) {
      return o("WAWebSchemaMembershipApprovalRequest")
        .getMembershipApprovalRequestTable()
        .bulkRemoveByIndex(["groupId"], [e.toString()]);
    }
    ((l.getMembershipApprovalRequests = s),
      (l.getMembershipApprovalRequestsWithFormAnswers = u),
      (l.getAllMembershipApprovalRequests = c),
      (l.getMembershipFormAnswersVersion = m),
      (l.getMembershipApprovalRequestFormAnswers = _),
      (l.getPendingMembershipFormRequest = f),
      (l.addMembershipApprovalRequests = g),
      (l.removeMembershipApprovalRequests = h),
      (l.removeAllMembershipApprovalRequests = y));
  },
  98,
);
