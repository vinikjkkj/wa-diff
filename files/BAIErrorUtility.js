__d(
  "BAIErrorUtility",
  [
    "BAIProductCancellationErrorCode",
    "BAISafeToIgnoreErrorCode",
    "GraphQLError",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n,
        r,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m,
        p,
        _,
        f,
        g,
        h,
        y,
        C,
        b = e,
        v = e,
        S = e,
        R =
          (t =
            (n =
              (r =
                (a = b == null ? void 0 : b.error_subcode) != null
                  ? a
                  : v == null || (i = v.source) == null
                    ? void 0
                    : i.code) != null
                ? r
                : S == null
                  ? void 0
                  : S.code) != null
              ? n
              : e == null
                ? void 0
                : e.number) != null
            ? t
            : null,
        L =
          (l =
            (s =
              (u =
                (c = b == null ? void 0 : b.error_user_title) != null
                  ? c
                  : o("GraphQLError").getErrorSummary(v)) != null
                ? u
                : S == null || (d = S.summary) == null
                  ? void 0
                  : d.toString()) != null
              ? s
              : e == null
                ? void 0
                : e.description) != null
            ? l
            : null,
        E =
          (m =
            (p =
              (_ =
                (f = b == null ? void 0 : b.error_user_msg) != null
                  ? f
                  : o("GraphQLError").getErrorMessage(v)) != null
                ? _
                : S == null
                  ? void 0
                  : S.descriptionString) != null
              ? p
              : e == null
                ? void 0
                : e.message) != null
            ? m
            : null,
        k =
          (g =
            (h =
              (y =
                (C = b == null ? void 0 : b.message) != null
                  ? C
                  : o("GraphQLError").getErrorExceptionMessage(v)) != null
                ? y
                : S == null
                  ? void 0
                  : S.message) != null
              ? h
              : e == null
                ? void 0
                : e.message) != null
            ? g
            : null;
      return {
        errorCode: R,
        errorSummary: L,
        errorMessage: E,
        errorExceptionMessage: k,
      };
    }
    function s(e) {
      return {
        int: { errorCode: e.errorCode },
        string: {
          errorSummary: e.errorSummary,
          errorMessage: e.errorMessage,
          errorExceptionMessage: e.errorExceptionMessage,
        },
      };
    }
    function u(t) {
      return s(e(t));
    }
    function c(e) {
      return e instanceof Error
        ? u(e)
        : typeof e == "string"
          ? { string: { errorMessage: String(e) } }
          : { string: { errorMessage: "unknown error of type " + typeof e } };
    }
    function d(t) {
      var n = e(t).errorCode;
      return r("BAISafeToIgnoreErrorCode").isValid(n);
    }
    function m(t) {
      var n = e(t).errorCode;
      return r("BAIProductCancellationErrorCode").isValid(n);
    }
    ((l.parseError = e),
      (l.qplAnnotationsFromError = u),
      (l.qplAnnotationsFromMixed = c),
      (l.isSafeToIgnoreError = d),
      (l.isProductCancellationError = m));
  },
  98,
);
