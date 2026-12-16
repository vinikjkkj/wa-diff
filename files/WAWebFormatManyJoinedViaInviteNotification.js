__d(
  "WAWebFormatManyJoinedViaInviteNotification",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t = e.participantsClickable,
        n = e.participantsCount;
      return s._(/*BTDS*/ "", [s._plural(n), s._param("names", t)]);
    }
    l.formatManyJoinedViaInviteNotification = e;
  },
  226,
);
