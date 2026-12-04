__d(
  "WAWebPendingEmailInvitesEligibility",
  [
    "WAWebCommunitySubgroupInviteLinkRestriction",
    "WAWebEmailInviteGating",
    "WAWebFrontendGroupMetadataGetters",
    "WAWebGroupMetadataGetters",
    "useWAWebEmailInviteParentRestriction",
    "useWAWebEventTargetValue",
    "useWAWebGroupMetadataValues",
    "useWAWebIAmGroupAdmin",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        c(e) &&
        m({
          groupType: o("WAWebGroupMetadataGetters").getGroupType(e),
          hasCapi: e.hasCapi,
          isAdmin: e.participants.iAmAdmin(),
          isRestricted: o(
            "WAWebCommunitySubgroupInviteLinkRestriction",
          ).isSubgroupInviteLinkRestrictedByParentCommunity(e),
          isSupport: e.support,
          isUnnamed: o("WAWebGroupMetadataGetters").getIsUnnamed(e),
        })
      );
    }
    function s(e) {
      return u(e) === "allowed";
    }
    function u(e) {
      var t = r("useWAWebIAmGroupAdmin")(e),
        n = r("useWAWebEventTargetValue")(
          e,
          [
            "change:stale",
            "change:awaitingFreshGroupInfoParticipants",
            "change:groupInfoRoleVerificationFailed",
          ],
          function () {
            return d(e);
          },
        ),
        a = r("useWAWebEmailInviteParentRestriction")(e),
        i = o("useWAWebGroupMetadataValues").useGroupMetadataValues(e.id, [
          o("WAWebGroupMetadataGetters").getGroupType,
          o("WAWebFrontendGroupMetadataGetters").getHasCapi,
          o("WAWebFrontendGroupMetadataGetters").getSupport,
          o("WAWebGroupMetadataGetters").getIsUnnamed,
        ]),
        l = i[0],
        s = i[1],
        u = i[2],
        c = i[3];
      return n !== "ready"
        ? n
        : t
          ? m({
              groupType: l,
              hasCapi: s,
              isAdmin: t,
              isRestricted: a,
              isSupport: u,
              isUnnamed: c,
            })
            ? "allowed"
            : "unavailable"
          : "not_admin";
    }
    function c(e) {
      return d(e) === "ready";
    }
    function d(e) {
      return e.awaitingFreshGroupInfoParticipants
        ? "loading"
        : e.groupInfoRoleVerificationFailed
          ? "roster_failed"
          : e.stale
            ? "loading"
            : "ready";
    }
    function m(e) {
      var t = e.groupType,
        n = e.hasCapi,
        r = e.isAdmin,
        a = e.isRestricted,
        i = e.isSupport,
        l = e.isUnnamed;
      return (
        r &&
        !a &&
        !i &&
        !l &&
        o("WAWebEmailInviteGating").isPrivateEmailInviteGroup(t, n) &&
        o("WAWebEmailInviteGating").isEmailInviteM3Enabled()
      );
    }
    ((l.canManagePendingEmailInvites = e),
      (l.useCanManagePendingEmailInvites = s),
      (l.usePendingEmailInvitesAccess = u),
      (l.isGroupInfoMetadataReady = c));
  },
  98,
);
