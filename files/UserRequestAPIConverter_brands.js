__d(
  "UserRequestAPIConverter.brands",
  ["AppConstants.brands", "BusinessRole", "emptyFunction"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return s(e, t, r("emptyFunction"));
    }
    function s(e, t, n) {
      var r = babelHelpers.extends(
        {
          brandId: e,
          email: t.email,
          expiry_time: t.expiryTime,
          invited_user_type: t.invitedUserType,
          handleError: n,
        },
        t.inviteOrigin && { invite_origin: t.inviteOrigin },
        { qpl_join_id: t.qplJoinID, qpl_marker_id: t.qplMarkerID },
      );
      return t.role
        ? babelHelpers.extends({}, r, { role: t.role })
        : babelHelpers.extends({}, r, { roles: t.roles });
    }
    function u(e, t, n) {
      var r = { brandID: e, handleError: n };
      return (
        t.userID
          ? (r.user = t.userID)
          : t.user
            ? (r.user = t.user.id)
            : (r.email = t.permission.email),
        r
      );
    }
    function c(e, t, n) {
      return { business: e, userID: t, handleError: n };
    }
    function d(e) {
      var t =
        e.roles && e.roles.includes(r("BusinessRole").ADMIN)
          ? r("BusinessRole").ADMIN
          : r("BusinessRole").EMPLOYEE;
      return {
        id: e.email,
        role: e.role || t,
        email: e.email,
        status: r("AppConstants.brands").USER_STATUS.INVITED,
      };
    }
    ((l.getBatchParamsForCreate = e),
      (l.getDAOParamsForUpdate = s),
      (l.getDAOParamsForDelete = u),
      (l.getDAOParamsForDeleteBusiness = c),
      (l.fromFieldsToLocalUser = d));
  },
  98,
);
