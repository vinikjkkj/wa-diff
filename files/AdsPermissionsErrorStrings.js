__d(
  "AdsPermissionsErrorStrings",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._(/*BTDS*/ ""),
      u = s._(/*BTDS*/ "");
    function c(e) {
      return s._(/*BTDS*/ "", [
        s._param("name of the Facebook page or Instagram account", e),
      ]);
    }
    function d(e) {
      return s._(/*BTDS*/ "", [s._param("name of the Facebook page", e)]);
    }
    function m(e) {
      return s._(/*BTDS*/ "", [s._param("name of the Facebook page", e)]);
    }
    function p(e) {
      return s._(/*BTDS*/ "", [s._param("name of the Facebook page", e)]);
    }
    ((l.ACCESS_REQUIRED = e),
      (l.NO_PERMISSION_FOR_FB_PAGE = u),
      (l.getAssetPermissionErrorMessage = c),
      (l.getFBPagePermissionAdminModalErrorMessage = d),
      (l.getFBPagePermissionEmployeeModalErrorMessage = m),
      (l.getFBPagePermissionModalErrorMessage = p));
  },
  226,
);
