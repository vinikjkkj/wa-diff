__d(
  "WAWebGroupMembersLostRights",
  ["fbt", "WAWebBackendErrors"],
  function (t, n, r, o, a, i, l, s) {
    var e = 401,
      u = 403;
    function c(t) {
      return t === e ? s._(/*BTDS*/ "") : t === u ? s._(/*BTDS*/ "") : null;
    }
    function d(e) {
      var t =
        e instanceof o("WAWebBackendErrors").ServerStatusCodeError
          ? c(e.statusCode)
          : null;
      return t == null ? null : { allowRetry: !1, message: t };
    }
    ((l.NOT_ADMIN_STATUS = e),
      (l.NOT_PARTICIPANT_STATUS = u),
      (l.getGroupMembersLostRightsMessage = c),
      (l.getGroupMembersLostRightsFailure = d));
  },
  226,
);
