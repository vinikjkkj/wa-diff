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
              d,
              m = function () {
                return (
                  !i &&
                  (r == null ? void 0 : r()) !== !1 &&
                  o("WAWebStateUtils").unproxy(n).groupMetadata === t
                );
              };
            return (
              m() &&
                ((d = c(t)),
                d != null && (a == null || a()),
                s
                  .load()
                  .then(function (e) {
                    var t = e.preloadGroupInfoPendingEmailInvites;
                    m() && (l = t(n, m));
                  })
                  .catch(function () {
                    (o("WALogger")
                      .WARN(
                        e ||
                          (e = babelHelpers.taggedTemplateLiteralLoose([
                            "[email-invites] Group Info preload could not start",
                          ])),
                      )
                      .sendLogs("group-email-invites-preload-start-failed"),
                      m() &&
                        (u = o(
                          "WAWebPendingEmailInvitesNavigationFailure",
                        ).registerPendingEmailInvitesNavigationFailure(t, m)));
                  })),
              function () {
                ((i = !0),
                  t.releaseUnclaimedGroupInfoMetadataRequest(d),
                  u == null || u(),
                  l == null || l());
              }
            );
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
