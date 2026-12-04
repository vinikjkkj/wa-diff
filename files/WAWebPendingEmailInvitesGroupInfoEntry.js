__d(
  "WAWebPendingEmailInvitesGroupInfoEntry",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebEmailInviteGating",
    "WAWebGroupMetadataGetters",
    "WAWebPendingEmailInvitesNavigationFailure",
    "WAWebStateUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")(
        "WAWebPendingEmailInvitesNavigation",
      ).__setRef("WAWebPendingEmailInvitesGroupInfoEntry"),
      u = function (n) {
        var t = o("WAWebStateUtils").unproxy(n).groupMetadata;
        if (
          !(
            t == null ||
            t.support ||
            !o("WAWebEmailInviteGating").isPrivateEmailInviteGroup(
              o("WAWebGroupMetadataGetters").getGroupType(t),
              t.hasCapi,
            ) ||
            !o("WAWebEmailInviteGating").isEmailInviteM3Enabled()
          )
        )
          return function (r, a) {
            var i = !1,
              l,
              u,
              d = function () {
                return !i && (r == null ? void 0 : r()) !== !1;
              };
            if (d()) {
              var m = c(t),
                p = function () {
                  return (
                    d() && (m == null || t.groupInfoMetadataRequestId === m)
                  );
                };
              (m != null && (a == null || a()),
                s
                  .load()
                  .then(function (e) {
                    var t = e.preloadGroupInfoPendingEmailInvites;
                    p() && (l = t(n, p));
                  })
                  .catch(function () {
                    (o("WALogger").WARN(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "[email-invites] Group Info preload could not start",
                        ])),
                    ),
                      p() &&
                        (u = o(
                          "WAWebPendingEmailInvitesNavigationFailure",
                        ).registerPendingEmailInvitesNavigationFailure(t, p)));
                  }));
            }
            return function () {
              ((i = !0), u == null || u(), l == null || l());
            };
          };
      };
    function c(e) {
      if (
        e.hasJoined() &&
        (e.stale ||
          e.awaitingFreshGroupInfoParticipants ||
          e.groupInfoRoleVerificationFailed)
      )
        return e.beginGroupInfoMetadataRequest();
    }
    l.preparePendingEmailInvitesGroupInfoEntry = u;
  },
  98,
);
