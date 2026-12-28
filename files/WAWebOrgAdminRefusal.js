__d(
  "WAWebOrgAdminRefusal",
  [],
  function (t, n, r, o, a, i) {
    var e = new Set([
      "NOT_AUTHORIZED",
      "NOT_FOUND_OR_UNAVAILABLE",
      "ORG_NOT_FOUND",
      "ORG_SUSPENDED",
    ]);
    function l(t) {
      return t instanceof Error && e.has(t.message);
    }
    i.isOrgAdminRefusal = l;
  },
  66,
);
