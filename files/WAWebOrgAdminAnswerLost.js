__d(
  "WAWebOrgAdminAnswerLost",
  ["WAWebGraphQLConstants", "WAWebGraphQLServerError", "WAWebOrgAdminGraphQL"],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
      o("WAWebGraphQLConstants").WHATSAPP_GRAPHQL_UNAUTHORIZED_ERROR_CODE,
      o("WAWebGraphQLServerError").GraphQLErrorCode.INVALID_ACCESS_TOKEN,
      o("WAWebGraphQLServerError").GraphQLErrorCode.RATE_LIMIT_EXCEEDED,
    ]);
    function s(t) {
      if (t instanceof o("WAWebGraphQLServerError").GraphQLServerError) {
        var n = t.source,
          r = n.errors,
          a = n.httpStatus;
        return (
          (a == null || a >= 500) &&
          !r.some(function (t) {
            var n = t.code;
            return e.has(n);
          })
        );
      }
      return (
        o("WAWebOrgAdminGraphQL").getOrgAdminServerFailureReason(t) ===
        "non_server_error"
      );
    }
    l.isOrgAdminAnswerLost = s;
  },
  98,
);
