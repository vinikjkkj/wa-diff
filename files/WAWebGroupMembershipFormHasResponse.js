__d(
  "WAWebGroupMembershipFormHasResponse",
  ["WAWebGroupMembershipFormDevStore", "WAWebWidFactory"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return o("WAWebGroupMembershipFormDevStore").isGMFDevMode()
        ? e.isUser() || !t.id.isUser()
          ? !1
          : o("WAWebGroupMembershipFormDevStore").hasDevMembershipFormAnswers(
              o("WAWebWidFactory").asGroupWidOrThrow(e),
              o("WAWebWidFactory").asUserWidOrThrow(t.id),
            )
        : t.hasMembershipFormAnswers;
    }
    l.hasGroupMembershipFormResponse = e;
  },
  98,
);
