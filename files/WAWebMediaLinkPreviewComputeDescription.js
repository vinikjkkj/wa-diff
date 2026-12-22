__d(
  "WAWebMediaLinkPreviewComputeDescription",
  [
    "WAWebGroupType",
    "WAWebLinkPreviewGroupUtils",
    "WAWebNewsletterApiParse",
    "WAWebNewsletterCommonGatingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.descriptionFromMsg,
        n = e.inviteGrpType,
        r = e.matchedText;
      if (o("WAWebNewsletterApiParse").isNewsletterInviteCode(r))
        return o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled()
          ? t
          : null;
      if (n != null) {
        var a;
        return (
          n === o("WAWebGroupType").GroupType.LINKED_SUBGROUP &&
            typeof t == "string" &&
            (a = t),
          o("WAWebLinkPreviewGroupUtils").getInviteLinkDescription(n, a)
        );
      }
      return t;
    }
    l.computeDescription = e;
  },
  98,
);
