__d(
  "WAWebGroupMembersAlternateId",
  ["WAWebApiContact", "WAWebWidFactory"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e.isUser()
        ? o("WAWebApiContact").getAlternateUserWid(
            o("WAWebWidFactory").asUserWidOrThrow(e),
          )
        : null;
    }
    l.getGroupMemberAlternateId = e;
  },
  98,
);
