__d(
  "WAWebPowerAdminHubJoinRequestModerationAction",
  [
    "WAConcurrentIterate",
    "WALogger",
    "WAWebABProps",
    "WAWebFrontendContactGetters",
    "WAWebGroupAdminApproveAllAction",
    "WAWebGroupAdminChats",
    "WAWebGroupAdminRequestPacer",
    "WAWebMembershipApprovalRequestAction",
    "WAWebWorkFeature",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = ["pendingLogs", "sentRequests"],
      c = 50,
      d = 0,
      m = 409,
      p = 404,
      _ = new Set([401, 403]);
    async function f(e, t) {
      var n = {
          confirmed: [],
          failed: [],
          pendingLogs: [],
          sentRequests: [],
          skipped: [],
          unknown: [],
        },
        r = !1;
      await o("WAConcurrentIterate").concurrentIterate(
        t.length,
        async function (o) {
          var a = t[o];
          r ? R(n, a.chat, a.requestIds, "stopped") : (r = await g(e, a, n));
        },
        1,
      );
      var a = n.pendingLogs,
        i = n.sentRequests,
        l = babelHelpers.objectWithoutPropertiesLoose(n, u);
      return (
        o("WAWebGroupAdminApproveAllAction").loadGroupsInCommonThenLog(i, a),
        l
      );
    }
    async function g(e, t, n) {
      var r = t.chat,
        a = t.requestIds,
        i = null;
      return (
        await o("WAConcurrentIterate").concurrentIterate(
          Math.ceil(a.length / c),
          async function (t) {
            var o = a.slice(t * c, (t + 1) * c);
            if (i != null) {
              R(n, r, o, i);
              return;
            }
            i = await h(e, r, o, n);
          },
          1,
        ),
        i != null && i !== "group_unavailable"
      );
    }
    async function h(e, t, n, r) {
      y(t) == null &&
        (await o(
          "WAWebGroupAdminRequestPacer",
        ).joinRequestDecisionPacer.waitForTurn());
      var a = y(t);
      if (a != null) return (R(r, t, n, a), a);
      var i = C(r, t, n);
      return i.length === 0 ? null : b(e, t, i, r);
    }
    function y(e) {
      var t;
      return o("WAWebWorkFeature").isWork() ||
        !o("WAWebABProps").getABPropConfigValue("web_admin_hub")
        ? "gate_lost"
        : o("WAWebGroupAdminChats").isAdminGroupChat(e)
          ? ((t = e.groupMetadata) == null
              ? void 0
              : t.isSuspendedOrTerminated()) === !0
            ? "group_unavailable"
            : null
          : "not_admin";
    }
    function C(e, t, n) {
      var r,
        o =
          (r = t.groupMetadata) == null ? void 0 : r.membershipApprovalRequests,
        a = [];
      return (
        n.forEach(function (n) {
          var r = o == null ? void 0 : o.get(n);
          r == null
            ? e.skipped.push({
                groupId: t.id,
                reason: "already_handled",
                requestId: n,
              })
            : a.push(r);
        }),
        a
      );
    }
    async function b(e, t, n, r) {
      var a, i;
      (a = r.sentRequests).push.apply(a, n);
      try {
        i = await (
          e === "approve"
            ? o("WAWebMembershipApprovalRequestAction")
                .approveMembershipApprovalRequests
            : o("WAWebMembershipApprovalRequestAction")
                .rejectMembershipApprovalRequests
        )(
          t,
          n,
          function (e) {
            return L(e, t);
          },
          null,
          function (e) {
            r.pendingLogs.push(e);
          },
        );
      } catch (e) {
        return S(r, t, n, e) ? "stopped" : null;
      }
      return (
        i.forEach(function (n) {
          return v(r, t, e, n);
        }),
        e === "approve" &&
        i.some(function (e) {
          var t = e.error;
          return (
            (t == null ? void 0 : t.status) ===
            o("WAWebGroupAdminApproveAllAction").GROUP_FULL_STATUS
          );
        })
          ? "group_unavailable"
          : null
      );
    }
    function v(e, t, n, r) {
      var o = r.error,
        a = r.request,
        i = { groupId: t.id, requestId: a.id };
      o == null
        ? e.confirmed.push(i)
        : o.status === d
          ? e.unknown.push(i)
          : o.status === p || (n === "approve" && o.status === m)
            ? e.skipped.push(
                babelHelpers.extends({}, i, { reason: "already_handled" }),
              )
            : e.failed.push(babelHelpers.extends({}, i, { status: o.status }));
    }
    function S(t, n, a, i) {
      return i instanceof o("WAWebMembershipApprovalRequestAction").GroupError
        ? (o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "moderateJoinRequests: a group send failed with ",
                "",
              ])),
            i.status,
          ),
          a.forEach(function (e) {
            t.failed.push({ groupId: n.id, requestId: e.id, status: i.status });
          }),
          _.has(i.status))
        : (o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "moderateJoinRequests: a group send ended without an answer",
                ])),
            )
            .catching(r("getErrorSafe")(i))
            .sendLogs("admin-hub-join-request-moderation-unknown"),
          a.forEach(function (e) {
            t.unknown.push({ groupId: n.id, requestId: e.id });
          }),
          !0);
    }
    function R(e, t, n, r) {
      n.forEach(function (n) {
        e.skipped.push({ groupId: t.id, reason: r, requestId: n });
      });
    }
    function L(e, t) {
      var n, r;
      return (n =
        (r = o("WAWebFrontendContactGetters").getCommonGroups(e.contact)) ==
        null
          ? void 0
          : r.filter(function (e) {
              return !e.id.equals(t.id);
            }).length) != null
        ? n
        : 0;
    }
    l.moderateJoinRequests = f;
  },
  98,
);
