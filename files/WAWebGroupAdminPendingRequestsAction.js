__d(
  "WAWebGroupAdminPendingRequestsAction",
  [
    "WALogger",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebBackendRuntime",
    "WAWebChatCollection",
    "WAWebGroupGetMembershipApprovalRequestsJob",
    "WAWebGroupMembershipApprovalRequestModel",
    "WAWebGroupMembershipRequestsService",
    "WAWebWidFactory",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 1e4,
      d = null,
      m = [];
    function p() {
      return (
        (d == null || m.some(h)) &&
          ((m = []),
          (d = g().then(
            function (e) {
              m = e;
            },
            function (t) {
              d = null;
              var n = r("getErrorSafe")(t);
              throw (
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "loadAdminGroupPendingRequests: failed to read stored join requests",
                      ])),
                  )
                  .catching(n),
                n
              );
            },
          ))),
        d
      );
    }
    function _(e, t) {
      return (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime")
              .runtime(
                o("WAWebGroupMembershipRequestsService")
                  .GroupMembershipRequestsService,
              )
              .queryAndUpdateGroupMembershipApprovalRequests(e, t)
          : o(
              "WAWebGroupGetMembershipApprovalRequestsJob",
            ).queryAndUpdateGroupMembershipApprovalRequests(e, void 0, t)
      ).then(
        function () {
          return !0;
        },
        function (e) {
          return (
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "refreshGroupPendingRequests: failed to query join requests",
                  ])),
              )
              .catching(r("getErrorSafe")(e)),
            !1
          );
        },
      );
    }
    function f(e) {
      return (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupMembershipRequestsService")
                .GroupMembershipRequestsService,
            ).fetchGroupMembershipApprovalRequestsSnapshot
          : o("WAWebGroupGetMembershipApprovalRequestsJob")
              .fetchGroupMembershipApprovalRequestsSnapshot
      )(e).catch(function (t) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "refreshGroupPendingRequestsWithResult: failed to query join requests",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          {
            error: { kind: "unknown", status: null },
            groupId: e,
            status: "error",
          }
        );
      });
    }
    function g() {
      return new Promise(function (e, t) {
        var n = window.setTimeout(function () {
          return t(r("err")("reading stored join requests timed out"));
        }, c);
        y().then(
          function (t) {
            (window.clearTimeout(n), e(t));
          },
          function (e) {
            (window.clearTimeout(n), t(e));
          },
        );
      });
    }
    function h(e) {
      var t;
      return (
        ((t = o("WAWebChatCollection").ChatCollection.get(
          o("WAWebWidFactory").createWid(e),
        )) == null
          ? void 0
          : t.groupMetadata) != null
      );
    }
    async function y() {
      var e = await o(
          "WAWebApiMembershipApprovalRequestStore",
        ).getAllMembershipApprovalRequests(),
        t = new Map();
      e.forEach(function (e) {
        var n = e.groupId,
          r = e.request,
          o = t.get(n);
        o != null ? o.push(r) : t.set(n, [r]);
      });
      var n = [];
      return (
        t.forEach(function (e, t) {
          var a,
            i =
              (a = o("WAWebChatCollection").ChatCollection.get(
                o("WAWebWidFactory").createWid(t),
              )) == null
                ? void 0
                : a.groupMetadata;
          if (i == null) {
            n.push(t);
            return;
          }
          i.membershipApprovalRequests.add(
            e.map(function (e) {
              return new (r("WAWebGroupMembershipApprovalRequestModel"))(e);
            }),
            { merge: !0 },
          );
        }),
        n
      );
    }
    ((l.loadAdminGroupPendingRequests = p),
      (l.refreshGroupPendingRequests = _),
      (l.refreshGroupPendingRequestsWithResult = f));
  },
  98,
);
