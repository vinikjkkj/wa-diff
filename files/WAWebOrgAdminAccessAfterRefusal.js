__d(
  "WAWebOrgAdminAccessAfterRefusal",
  ["WATimeUtils", "WAWebOrgAdminRefusal", "WAWebOrgRefreshListAction"],
  function (t, n, r, o, a, i, l) {
    var e = 1e4,
      s = 0;
    function u(t) {
      if (o("WAWebOrgAdminRefusal").isOrgAdminRefusal(t)) {
        var n = o("WATimeUtils").unixTimeMs();
        Math.abs(n - s) >= e &&
          ((s = n),
          o("WAWebOrgRefreshListAction").refreshOrgList({ force: !0 }));
      }
    }
    function c() {
      s = 0;
    }
    ((l.checkOrgAdminAccessAfterRefusal = u),
      (l.resetOrgAdminAccessAfterRefusal = c));
  },
  98,
);
