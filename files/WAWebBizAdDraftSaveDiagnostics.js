__d(
  "WAWebBizAdDraftSaveDiagnostics",
  ["$InternalEnum", "WAWebBizNativeAdsFBAuthError", "WAWebGraphQLServerError"],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum")({
        MISSING_CONFIG: "missing_config",
        MISSING_PAGE: "missing_page",
        MEDIA_NOT_SETTLED: "media_not_settled",
        GRAPHQL_AUTH: "graphql_auth",
        GRAPHQL_RATE_LIMIT: "graphql_rate_limit",
        GRAPHQL_ERROR: "graphql_error",
        TRANSPORT_ERROR: "transport_error",
        NULL_RESPONSE: "null_response",
        MISSING_ID: "missing_id",
        SERIALIZATION_EXCEPTION: "serialization_exception",
        UNEXPECTED_EXCEPTION: "unexpected_exception",
        UNKNOWN_FAILURE: "unknown_failure",
      }),
      s = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, "Draft save serialization failed") || this),
            (n.cause = t),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error));
    function u(t) {
      var n = e.GRAPHQL_ERROR,
        r = o("WAWebBizNativeAdsFBAuthError").readOwnValue(t, "length");
      if (typeof r != "number") return n;
      for (var a = 0; a < r; a++) {
        var i = p(o("WAWebBizNativeAdsFBAuthError").readOwnValue(t, String(a)));
        if (i === e.GRAPHQL_AUTH) return e.GRAPHQL_AUTH;
        i != null && (n = i);
      }
      return n;
    }
    function c(t) {
      var n,
        r = d(t);
      if (r === e.SERIALIZATION_EXCEPTION) return e.SERIALIZATION_EXCEPTION;
      var a = p(t),
        i = m(t);
      if (i != null) {
        var l = u(i);
        return a === e.GRAPHQL_AUTH
          ? e.GRAPHQL_AUTH
          : l !== e.GRAPHQL_ERROR
            ? l
            : a != null
              ? a
              : l;
      }
      if (a != null) return a;
      var s = o("WAWebBizNativeAdsFBAuthError").readOwnValue(t, "name"),
        c =
          s === "NetworkOAuthError"
            ? _(o("WAWebBizNativeAdsFBAuthError").parseXHROAuthCode(t))
            : null;
      return (n = c != null ? c : r) != null ? n : f(s);
    }
    function d(t) {
      try {
        if (t instanceof s) return e.SERIALIZATION_EXCEPTION;
        if (t instanceof o("WAWebGraphQLServerError").GraphQLServerError)
          return e.GRAPHQL_ERROR;
      } catch (e) {
        return null;
      }
      return null;
    }
    function m(e) {
      var t = o("WAWebBizNativeAdsFBAuthError").readOwnValue(
        o("WAWebBizNativeAdsFBAuthError").readOwnValue(e, "source"),
        "errors",
      );
      try {
        return Array.isArray(t) ? t : null;
      } catch (e) {
        return null;
      }
    }
    function p(e) {
      var t = o("WAWebBizNativeAdsFBAuthError").readOwnValue(e, "code");
      return typeof t == "number" ? _(t) : null;
    }
    function _(t) {
      return t == null
        ? null
        : (function (t) {
            return t ===
              o("WAWebGraphQLServerError").GraphQLErrorCode.INVALID_ACCESS_TOKEN
              ? e.GRAPHQL_AUTH
              : t ===
                  o("WAWebGraphQLServerError").GraphQLErrorCode
                    .RATE_LIMIT_EXCEEDED
                ? e.GRAPHQL_RATE_LIMIT
                : null;
          })(o("WAWebGraphQLServerError").GraphQLErrorCode.cast(t));
    }
    function f(t) {
      return t === "GraphQLError" ||
        t === "GraphQLXControllerError" ||
        t === "NetworkOAuthError" ||
        t === "GraphQLServerError"
        ? e.GRAPHQL_ERROR
        : t === "NetworkTransportError" ||
            t === "NetworkRequestError" ||
            t === "NetworkTimeoutError"
          ? e.TRANSPORT_ERROR
          : e.UNEXPECTED_EXCEPTION;
    }
    ((l.DraftSaveFailureReason = e),
      (l.DraftSaveSerializationError = s),
      (l.classifyDraftSaveGraphQLErrors = u),
      (l.classifyDraftSaveException = c));
  },
  98,
);
