__d(
  "WAWebBizProfileGraphQLErrorCode",
  ["WAWebGraphQLServerError"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t, n;
      return e instanceof o("WAWebGraphQLServerError").GraphQLServerError &&
        (t = (n = e.source.errors[0]) == null ? void 0 : n.code) != null
        ? t
        : null;
    }
    l.getGraphQLErrorCode = e;
  },
  98,
);
