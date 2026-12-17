__d(
  "WAWebGroupMembershipFormSecurityCheckFailedText",
  [
    "fbt",
    "WAWebContactCollection",
    "WAWebFrontendContactGetters",
    "WAWebWidFactory",
    "WAWebWidFormat",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      if (e == null) return s._(/*BTDS*/ "");
      var t = o("WAWebContactCollection").ContactCollection.get(e),
        n =
          t != null
            ? o("WAWebFrontendContactGetters").getFormattedName(t)
            : o("WAWebWidFormat").widToFormattedUser(
                o("WAWebWidFactory").createWid(e),
              );
      return s._(/*BTDS*/ "", [s._param("name", n)]);
    }
    l.formatGroupMembershipFormSecurityCheckFailedText = e;
  },
  226,
);
