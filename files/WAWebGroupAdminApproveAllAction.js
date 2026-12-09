__d(
  "WAWebGroupAdminApproveAllAction",
  [
    "WAConcurrentIterate",
    "WALogger",
    "WAPromiseDelays",
    "WAWebBackendRuntime",
    "WAWebFindCommonGroupsContactAction",
    "WAWebFrontendContactGetters",
    "WAWebGroupAdminRequestPacer",
    "WAWebGroupGetMembershipApprovalRequestsJob",
    "WAWebGroupMembershipRequestsService",
    "WAWebMembershipApprovalRequestAction",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 50,
      p = 10,
      _ = 409,
      f = 500,
      g = 2e3,
      h = 404,
      y = 500;
    async function C(t, n, a) {
      var i = S(n),
        l = [],
        u = [],
        c = [],
        d = [],
        m = [],
        p = 0,
        f = 0,
        g = null,
        C = null,
        v = null,
        L = !1;
      return (
        await o("WAConcurrentIterate").concurrentIterate(
          i.length,
          async function (n) {
            if (L) {
              f += i[n].length;
              return;
            }
            u.push.apply(u, i[n]);
            try {
              var S = await b(t, i[n], a, function (e) {
                l.push(e);
              });
              S.forEach(function (t) {
                var n = t.error,
                  r = t.request,
                  a = t.wid;
                if (
                  (n == null
                    ? c.push({ request: r, wid: a != null ? a : r.id })
                    : n.status === _ && d.push(r),
                  n == null || n.status === _)
                ) {
                  p++;
                  return;
                }
                (f++,
                  n.status === h
                    ? m.push(r)
                    : n.status === y
                      ? ((L = !0), (C = n.status), (v = n.status))
                      : (C != null || (C = n.status),
                        v != null ||
                          (v = o(
                            "WAWebMembershipApprovalRequestAction",
                          ).getJoinRequestDecisionErrorCode(n))),
                  o("WALogger").WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "approveAllMembershipApprovalRequests: request failed with ",
                        "",
                      ])),
                    n.status,
                  ));
              });
            } catch (e) {
              ((L = !0),
                (g =
                  e instanceof
                  o("WAWebMembershipApprovalRequestAction").GroupError
                    ? e.status
                    : null),
                (f += i[n].length),
                o("WALogger")
                  .WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "approveAllMembershipApprovalRequests: stopped after a group error",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e)));
            }
          },
          1,
        ),
        R(u, l),
        f > 0 &&
          (o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupMembershipRequestsService")
                  .GroupMembershipRequestsService,
              ).queryAndUpdateGroupMembershipApprovalRequests
            : o("WAWebGroupGetMembershipApprovalRequestsJob")
                .queryAndUpdateGroupMembershipApprovalRequests)(t.id),
        {
          alreadyAdded: d,
          approved: c,
          approvedCount: p,
          failedCount: f,
          gone: m,
          groupErrorStatus: g,
          requestErrorCode: v,
          requestErrorStatus: C,
        }
      );
    }
    async function b(e, t, n, r) {
      var a = [];
      try {
        await o(
          "WAWebGroupAdminRequestPacer",
        ).joinRequestDecisionPacer.waitForTurn();
        var i = await o(
          "WAWebMembershipApprovalRequestAction",
        ).approveMembershipApprovalRequests(
          e,
          t,
          function (t) {
            return E(t, e);
          },
          n,
          function (e) {
            a.push(e);
          },
        );
        return (a.forEach(r), i);
      } catch (i) {
        if (
          !(
            i instanceof o("WAWebMembershipApprovalRequestAction").GroupError
          ) ||
          i.status !== f ||
          !v(e) ||
          (o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "approveAllMembershipApprovalRequests: retrying a chunk once after a server error",
              ])),
          ),
          await o("WAPromiseDelays").delayMs(g),
          !v(e))
        )
          throw (a.forEach(r), i);
        return (
          await o(
            "WAWebGroupAdminRequestPacer",
          ).joinRequestDecisionPacer.waitForTurn(),
          o(
            "WAWebMembershipApprovalRequestAction",
          ).approveMembershipApprovalRequests(
            e,
            t,
            function (t) {
              return E(t, e);
            },
            n,
            r,
          )
        );
      }
    }
    function v(e) {
      var t = e.groupMetadata;
      return (
        t != null && !t.terminated && !t.suspended && t.participants.iAmAdmin()
      );
    }
    function S(e) {
      for (var t = [], n = 0; n < e.length; n += m) t.push(e.slice(n, n + m));
      return t;
    }
    async function R(e, t) {
      (await L(e, 0),
        t.forEach(function (e) {
          try {
            e();
          } catch (e) {
            o("WALogger")
              .ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "approveAllMembershipApprovalRequests: approve log failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-admin-approve-all-log-failed");
          }
        }));
    }
    async function L(e, t) {
      if (!(t >= e.length)) {
        await o("WAPromiseDelays").delayMs(0);
        try {
          await o(
            "WAWebFindCommonGroupsContactAction",
          ).findCommonGroupsForContacts(
            e.slice(t, t + p).map(function (e) {
              return e.contact;
            }),
          );
        } catch (e) {
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "approveAllMembershipApprovalRequests: groups in common unavailable",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        }
        return L(e, t + p);
      }
    }
    function E(e, t) {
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
    ((l.REQUEST_GONE_STATUS = h),
      (l.GROUP_FULL_STATUS = y),
      (l.approveAllMembershipApprovalRequests = C),
      (l.loadGroupsInCommonThenLog = R));
  },
  98,
);
