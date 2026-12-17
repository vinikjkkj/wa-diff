__d(
  "WAWebMexFetchMembershipApprovalRequestsJob",
  [
    "WALogger",
    "WAWebBackendErrors",
    "WAWebGroupMembershipFormProto",
    "WAWebMexClient",
    "WAWebMexFetchMembershipApprovalRequestsJobQuery.graphql",
    "WAWebMexFetchMembershipApprovalRequestsJob_requests.graphql",
    "WAWebRequestMethodType",
    "WAWebUsernameGatingUtils",
    "WAWebWidFactory",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = 500;
    e !== void 0 ||
      (e = n("WAWebMexFetchMembershipApprovalRequestsJob_requests.graphql"));
    var f =
      s !== void 0
        ? s
        : (s = n("WAWebMexFetchMembershipApprovalRequestsJobQuery.graphql"));
    async function g(e, t) {
      var n;
      t === void 0 && (t = !1);
      var a = await o("WAWebMexClient").fetchQuery(f, {
          id: e.toString(),
          query_context: "INTERACTIVE",
          include_username: o(
            "WAWebUsernameGatingUtils",
          ).usernameDisplayedEnabled(),
          include_membership_form: t,
        }),
        i =
          (n = a.xwa2_group_query_by_id) == null ||
          (n = n.membership_approval_requests) == null
            ? void 0
            : n.edges;
      if (i == null)
        throw new (o("WAWebBackendErrors").ServerStatusCodeError)(
          _,
          "missing membership approval requests in MEX response",
        );
      var l = r("compactMap")(i, function (e) {
          var t = e.node;
          return h(t);
        }),
        s = i.length - l.length;
      if (s > 0)
        throw (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[MEX][GROUP] ",
                  " malformed membership approval requests",
                ])),
              s,
            )
            .sendLogs("mex-membership-approval-requests-malformed"),
          new (o("WAWebBackendErrors").ServerStatusCodeError)(
            _,
            "malformed membership approval requests in MEX response",
          )
        );
      return (
        o("WALogger")
          .LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[MEX][GROUP] fetched ",
                " membership approval requests",
              ])),
            l.length,
          )
          .tags("GQL", "MEX"),
        l
      );
    }
    function h(e) {
      var t = v(e.user.jid),
        n = Number(e.request_time);
      if (t == null || !Number.isFinite(n)) return null;
      var r = e.requestor,
        a = r != null ? v(r.jid) : t;
      if (a == null) return null;
      var i = { id: t, t: n, addedBy: a, requestMethod: b(e.request_method) },
        l = y(e.membership_form);
      if (
        (l != null && (i.membershipFormAnswers = l),
        o("WAWebUsernameGatingUtils").lidGroupMigrationNonMemberIQEnabled())
      ) {
        var s = v(e.user.pn);
        s != null && (i.phoneNumber = s);
        var u = v(r == null ? void 0 : r.pn);
        u != null && (i.addedByPn = u);
      }
      if (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()) {
        var c = S(e.user);
        c != null && (i.username = c);
        var d = r != null ? S(r) : null;
        d != null && (i.addedByUsername = d);
      }
      return i;
    }
    function y(e) {
      var t = e == null ? void 0 : e.key_id,
        n = e == null ? void 0 : e.encrypted_payload;
      if (t == null || n == null) return null;
      var r;
      try {
        r = o("WAWebGroupMembershipFormProto").xwa2BinaryToBytes(n);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[MEX][GROUP] membership form payload is not valid base64",
                ])),
            )
            .sendLogs("mex-membership-form-payload-malformed"),
          null
        );
      }
      if (r.byteLength === 0) return null;
      var a = C(e);
      return babelHelpers.extends(
        {
          payload: r.slice().buffer,
          keyId: t,
          requestId: e == null ? void 0 : e.request_id,
        },
        a != null && { reportingToken: a },
      );
    }
    function C(e) {
      var t = e == null ? void 0 : e.reporting_token,
        n = e == null ? void 0 : e.reporting_token_version;
      if (t == null || n == null) return null;
      try {
        return {
          token: o("WAWebGroupMembershipFormProto").xwa2BinaryToBytes(t).slice()
            .buffer,
          version: n,
        };
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[MEX][GROUP] membership form reporting token is not valid base64",
                ])),
            )
            .sendLogs("mex-membership-form-reporting-token-malformed"),
          null
        );
      }
    }
    function b(e) {
      return e === "LINKED_GROUP_JOIN"
        ? o("WAWebRequestMethodType").RequestMethod.LinkedGroupJoin
        : e === "NON_ADMIN_ADD"
          ? o("WAWebRequestMethodType").RequestMethod.NonAdminAdd
          : o("WAWebRequestMethodType").RequestMethod.InviteLink;
    }
    function v(e) {
      if (e == null) return null;
      try {
        return o("WAWebWidFactory").createUserWidOrThrow(e);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[MEX][GROUP] membership request has an invalid user jid: ",
                  "",
                ])),
              r("getErrorSafe")(e).name,
            )
            .sendLogs("mex-membership-request-invalid-user-jid"),
          null
        );
      }
    }
    function S(e) {
      var t;
      return (t = e.username_info) == null ? void 0 : t.username;
    }
    l.fetchMexMembershipApprovalRequests = g;
  },
  98,
);
