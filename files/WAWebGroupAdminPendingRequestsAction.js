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
      u = 1e4,
      c = null,
      d = [];
    function m() {
      return (
        (c == null || d.some(f)) &&
          ((d = []),
          (c = _().then(
            function (e) {
              d = e;
            },
            function (t) {
              c = null;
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
        c
      );
    }
    function p(e) {
      (o("WAWebBackendRuntime").isWebDiBackendEnabled()
        ? o("WAWebBackendRuntime").runtime(
            o("WAWebGroupMembershipRequestsService")
              .GroupMembershipRequestsService,
          ).queryAndUpdateGroupMembershipApprovalRequests
        : o("WAWebGroupGetMembershipApprovalRequestsJob")
            .queryAndUpdateGroupMembershipApprovalRequests)(e).catch(
        function (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "refreshGroupPendingRequests: failed to query join requests",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        },
      );
    }
    function _() {
      return new Promise(function (e, t) {
        var n = window.setTimeout(function () {
          return t(r("err")("reading stored join requests timed out"));
        }, u);
        g().then(
          function (t) {
            (window.clearTimeout(n), e(t));
          },
          function (e) {
            (window.clearTimeout(n), t(e));
          },
        );
      });
    }
    function f(e) {
      var t;
      return (
        ((t = o("WAWebChatCollection").ChatCollection.get(
          o("WAWebWidFactory").createWid(e),
        )) == null
          ? void 0
          : t.groupMetadata) != null
      );
    }
    async function g() {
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
    ((l.loadAdminGroupPendingRequests = m),
      (l.refreshGroupPendingRequests = p));
  },
  98,
);
