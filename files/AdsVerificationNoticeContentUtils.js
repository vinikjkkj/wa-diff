__d(
  "AdsVerificationNoticeContentUtils",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t = e.hasPageAdminPermissions,
        n = e.pageName,
        r = e.type;
      return d({ hasPageAdminPermissions: t, pageName: n, type: r });
    }
    function u(e) {
      return e === "beneficiary" ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function c(e) {
      var t = e.type;
      return t === "beneficiary" ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function d(e) {
      var t = e.hasPageAdminPermissions,
        n = e.pageName,
        r = e.type;
      return t
        ? r === "beneficiary"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "")
        : r === "beneficiary"
          ? s._(/*BTDS*/ "", [s._param("pageName", n)])
          : s._(/*BTDS*/ "", [s._param("pageName", n)]);
    }
    ((l.getVerificationNoticeContent = e),
      (l.getVerifyNewIdentityButtonContent = u),
      (l.getTaiwanFinservContent = c));
  },
  226,
);
