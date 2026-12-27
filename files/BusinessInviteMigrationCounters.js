__d(
  "BusinessInviteMigrationCounters",
  ["ODS", "UserServerActions.brands"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n) {
      (e || (e = o("ODS"))).bumpEntityKey(
        9716,
        "business_invite_graphql_migration",
        t + "." + n,
      );
    }
    function u(e, t) {
      var n = t.brandID,
        r = t.userRequestFormFields;
      (r.emails.forEach(function () {
        return s(e, "rest.sent");
      }),
        o("UserServerActions.brands").createBrandPermissionRequest({
          brandID: n,
          callBack: function (n) {
            var t = n.failedRequests,
              r = n.successfulRequests;
            (r.forEach(function () {
              return s(e, "rest.success");
            }),
              t.forEach(function (t) {
                var n,
                  r,
                  o,
                  a = t.error,
                  i =
                    (n =
                      a == null || (r = a.error) == null
                        ? void 0
                        : r.error_subcode) != null
                      ? n
                      : a == null || (o = a.error) == null
                        ? void 0
                        : o.code;
                s(e, "rest.error." + String(i != null ? i : "unknown"));
              }));
          },
          userRequestFormFields: r,
        }));
    }
    ((l.countBusinessInviteOutcome = s),
      (l.createBrandPermissionRequestWithCounts = u));
  },
  98,
);
