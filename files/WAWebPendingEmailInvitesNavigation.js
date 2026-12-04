__d(
  "WAWebPendingEmailInvitesNavigation",
  [
    "WAWebDrawerManagerGlobalContext",
    "WAWebEmailInviteGating",
    "WAWebPendingEmailInvitesEligibility",
    "WAWebPendingEmailInvitesPreload",
    "WAWebStateUtils",
    "WAWebUIListener",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      if (
        (t == null ? void 0 : t()) === !1 ||
        !o("WAWebEmailInviteGating").isEmailInviteM3Enabled()
      )
        return;
      var n = o("WAWebStateUtils").unproxy(e).groupMetadata;
      if (n == null) return;
      if (
        o("WAWebPendingEmailInvitesEligibility").isGroupInfoMetadataReady(n)
      ) {
        o("WAWebPendingEmailInvitesPreload").preloadPendingEmailInvites(
          n,
          !1,
          t,
        );
        return;
      }
      if (!n.awaitingFreshGroupInfoParticipants) return;
      var r = new (o("WAWebUIListener").Listener)(
          n,
          "change:awaitingFreshGroupInfoParticipants",
          function () {
            (i(),
              (t == null ? void 0 : t()) !== !1 &&
                o(
                  "WAWebPendingEmailInvitesEligibility",
                ).isGroupInfoMetadataReady(n) &&
                o("WAWebPendingEmailInvitesPreload").preloadPendingEmailInvites(
                  n,
                  !1,
                  t,
                ));
          },
        ),
        a =
          t == null
            ? void 0
            : o(
                "WAWebDrawerManagerGlobalContext",
              ).subscribeGlobalDrawerManagers(function () {
                queueMicrotask(function () {
                  t() || i();
                });
              });
      function i() {
        (r.disengage(), a == null || a());
      }
      return (r.engage(), i);
    }
    l.preloadGroupInfoPendingEmailInvites = e;
  },
  98,
);
