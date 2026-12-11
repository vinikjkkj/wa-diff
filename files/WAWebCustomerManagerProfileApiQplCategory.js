__d(
  "WAWebCustomerManagerProfileApiQplCategory",
  [
    "WAWebContactManagerProfilePageLimitError",
    "WAWebCustomerManagerAccessDeniedError",
    "WAWebCustomerManagerMissingContainerError",
    "WAWebGraphQLFetchFailure",
    "WAWebGraphQLServerError",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e instanceof o("WAWebGraphQLServerError").GraphQLServerError ||
        e instanceof
          o("WAWebCustomerManagerAccessDeniedError")
            .CustomerManagerAccessDeniedError
        ? "server"
        : e instanceof
            o("WAWebCustomerManagerMissingContainerError")
              .CustomerManagerMissingContainerError
          ? "missing_container"
          : e instanceof
              o("WAWebContactManagerProfilePageLimitError")
                .ContactManagerProfilePageLimitError
            ? "page_limit"
            : o("WAWebGraphQLFetchFailure").getGraphQLFetchFailureStage(e) !=
                null
              ? "network"
              : "client";
    }
    l.customerProfileReadErrorCategory = e;
  },
  98,
);
