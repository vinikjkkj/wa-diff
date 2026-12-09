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
        d(e) &&
        p({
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
      return p({
        groupType: o("WAWebGroupMetadataGetters").getGroupType(e),
        hasCapi: e.hasCapi,
        isAdmin: e.participants.iAmAdmin(),
        isRestricted: o(
          "WAWebCommunitySubgroupInviteLinkRestriction",
        ).isSubgroupInviteLinkRestrictedByParentCommunity(e),
        isSupport: e.support,
        isUnnamed: o("WAWebGroupMetadataGetters").getIsUnnamed(e),
      });
    }
    function u(e) {
      return c(e) === "allowed";
    }
    function c(e) {
      var t = r("useWAWebIAmGroupAdmin")(e),
        n = r("useWAWebEventTargetValue")(
          e,
          [
            "change:stale",
            "change:awaitingFreshGroupInfoParticipants",
            "change:groupInfoRoleVerificationFailed",
          ],
          function () {
            return m(e);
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
          ? p({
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
    function d(e) {
      return m(e) === "ready";
    }
    function m(e) {
      return e.awaitingFreshGroupInfoParticipants
        ? "loading"
        : e.groupInfoRoleVerificationFailed
          ? "roster_failed"
          : e.stale
            ? "loading"
            : "ready";
    }
    function p(e) {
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
      (l.isPendingEmailInvitesGroupEligible = s),
      (l.useCanManagePendingEmailInvites = u),
      (l.usePendingEmailInvitesAccess = c),
      (l.isGroupInfoMetadataReady = d));
  },
  98,
);
