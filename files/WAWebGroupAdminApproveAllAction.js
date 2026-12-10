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
      y = 500,
      C = 412;
    async function b(t, n, a) {
      var i = R(n),
        l = [],
        u = [],
        c = [],
        d = [],
        m = [],
        p = 0,
        f = 0,
        g = null,
        b = null,
        S = null,
        E = !1,
        k = !1;
      return (
        await o("WAConcurrentIterate").concurrentIterate(
          i.length,
          async function (n) {
            if (E) {
              f += i[n].length;
              return;
            }
            u.push.apply(u, i[n]);
            try {
              var R = await v(t, i[n], a, function (e) {
                l.push(e);
              });
              R.forEach(function (t) {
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
                      ? ((E = !0), (b = n.status), (S = n.status))
                      : (k || (k = n.status === C),
                        b != null || (b = n.status),
                        S != null ||
                          (S = o(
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
              ((E = !0),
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
        L(u, l),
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
          communityFull: k,
          failedCount: f,
          gone: m,
          groupErrorStatus: g,
          requestErrorCode: S,
          requestErrorStatus: b,
        }
      );
    }
    async function v(e, t, n, r) {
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
            return k(t, e);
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
          !S(e) ||
          (o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "approveAllMembershipApprovalRequests: retrying a chunk once after a server error",
              ])),
          ),
          await o("WAPromiseDelays").delayMs(g),
          !S(e))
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
              return k(t, e);
            },
            n,
            r,
          )
        );
      }
    }
    function S(e) {
      var t = e.groupMetadata;
      return (
        t != null && !t.terminated && !t.suspended && t.participants.iAmAdmin()
      );
    }
    function R(e) {
      for (var t = [], n = 0; n < e.length; n += m) t.push(e.slice(n, n + m));
      return t;
    }
    async function L(e, t) {
      (await E(e, 0),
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
    async function E(e, t) {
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
        return E(e, t + p);
      }
    }
    function k(e, t) {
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
      (l.COMMUNITY_FULL_STATUS = C),
      (l.approveAllMembershipApprovalRequests = b),
      (l.loadGroupsInCommonThenLog = L));
  },
  98,
);
