__d(
  "WAWebGroupMembershipFormMemberAnswerIdsJob",
  [
    "WAWebApiContact",
    "WAWebGroupMembershipFormMemberAnswersStore",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = await o(
        "WAWebGroupMembershipFormMemberAnswersStore",
      ).getGroupMembershipFormMemberCopyLids(
        o("WAWebWidFactory").asGroupWidOrThrow(e),
      );
      return t.flatMap(function (e) {
        var t = o("WAWebApiContact").getPhoneNumber(e);
        return t != null ? [e, t] : [e];
      });
    }
    l.getGroupMembershipFormMemberAnswerIds = e;
  },
  98,
);
