__d(
  "GraphQLError",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t, n, r, o, a, i;
      return (t =
        (n =
          (r = e == null || (o = e.source) == null ? void 0 : o.description) !=
          null
            ? r
            : e == null
              ? void 0
              : e.description) != null
          ? n
          : e == null || (a = e.source) == null || (a = a.exception) == null
            ? void 0
            : a.message) != null
        ? t
        : e == null || (i = e.source) == null
          ? void 0
          : i.message;
    }
    function l(e) {
      var t, n;
      return (t = e == null || (n = e.source) == null ? void 0 : n.summary) !=
        null
        ? t
        : e == null
          ? void 0
          : e.summary;
    }
    function s(e) {
      var t;
      return e == null || (t = e.source) == null || (t = t.exception) == null
        ? void 0
        : t.message;
    }
    function u(e) {
      var t;
      return e == null || (t = e.source) == null ? void 0 : t.code;
    }
    ((i.getErrorMessage = e),
      (i.getErrorSummary = l),
      (i.getErrorExceptionMessage = s),
      (i.getErrorCode = u));
  },
  66,
);
