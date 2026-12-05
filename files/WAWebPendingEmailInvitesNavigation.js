__d(
  "WAWebPendingEmailInvitesNavigation",
  [
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebDrawerManagerGlobalContext",
    "WAWebEmailInviteGating",
    "WAWebGroupQueryJob",
    "WAWebGroupQueryService",
    "WAWebPendingEmailInvitesEligibility",
    "WAWebPendingEmailInvitesPreload",
    "WAWebPendingEmailInvitesStore",
    "WAWebStateUtils",
    "WAWebUIListener",
    "WAWebUserUtils",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      if (
        !(
          (t == null ? void 0 : t()) === !1 ||
          !o("WAWebEmailInviteGating").isEmailInviteM3Enabled()
        )
      ) {
        var n = o("WAWebStateUtils").unproxy(e).groupMetadata;
        if (n != null) {
          if (!n.hasJoined()) {
            o("WAWebPendingEmailInvitesEligibility").isGroupInfoMetadataReady(
              n,
            ) &&
              n.participants.iAmAdmin() &&
              o("WAWebPendingEmailInvitesPreload").preloadPendingEmailInvites(
                n,
                !1,
                t,
              );
            return;
          }
          return u(e, n, t);
        }
      }
    }
    function u(e, t, n) {
      var r = o("WAWebUserUtils").getMaybeMeLidUser();
      if (r == null) return;
      var a = {
          disposed: !1,
          requestedPromotionRoster: !1,
          started: !1,
          wasAdmin: t.participants.iAmAdmin(),
        },
        i = function () {
          return (
            !a.disposed &&
            (n == null ? void 0 : n()) !== !1 &&
            o("WAWebStateUtils").unproxy(e).groupMetadata === t &&
            o("WAWebUserUtils").getMaybeMeLidUser() === r
          );
        },
        l = [
          new (o("WAWebUIListener").Listener)(
            t,
            "change:awaitingFreshGroupInfoParticipants change:groupInfoRoleVerificationFailed",
            function () {
              return m(t, a, i);
            },
          ),
          new (o("WAWebUIListener").Listener)(
            t,
            "own_participant_promoted",
            function () {
              return p(t, a, i);
            },
          ),
          new (o("WAWebUIListener").Listener)(
            t.participants,
            "change:isAdmin bulk_add bulk_remove reset",
            function () {
              return d(t, a);
            },
          ),
        ],
        s = _(n, u);
      (l.forEach(function (e) {
        return e.engage();
      }),
        c(t, a, i));
      function u() {
        ((a.disposed = !0),
          l.forEach(function (e) {
            return e.disengage();
          }),
          s == null || s());
      }
      return u;
    }
    function c(e, t, n) {
      t.started ||
        !n() ||
        !o("WAWebPendingEmailInvitesEligibility").canManagePendingEmailInvites(
          e,
        ) ||
        ((t.started = !0),
        o("WAWebPendingEmailInvitesPreload").preloadPendingEmailInvites(
          e,
          !1,
          n,
        ));
    }
    function d(e, t) {
      var n = e.participants.iAmAdmin();
      (!n &&
        (t.wasAdmin || t.started) &&
        ((t.started = !1),
        (t.requestedPromotionRoster = !1),
        o("WAWebPendingEmailInvitesStore").clearPendingEmailInvitesOnRoleLoss(
          o("WAWebWidToJid").widToGroupJid(e.id),
        )),
        (t.wasAdmin = n));
    }
    function m(e, t, n) {
      o("WAWebPendingEmailInvitesEligibility").isGroupInfoMetadataReady(e)
        ? ((t.requestedPromotionRoster = !1), c(e, t, n))
        : !e.awaitingFreshGroupInfoParticipants &&
          e.groupInfoRoleVerificationFailed &&
          (t.requestedPromotionRoster = !1);
    }
    function p(e, t, n) {
      t.started ||
        !n() ||
        (o("WAWebPendingEmailInvitesEligibility").isGroupInfoMetadataReady(e)
          ? c(e, t, n)
          : !t.requestedPromotionRoster &&
            e.hasJoined() &&
            ((t.requestedPromotionRoster = !0), f(e)));
    }
    function _(e, t) {
      if (e != null)
        return o(
          "WAWebDrawerManagerGlobalContext",
        ).subscribeGlobalDrawerManagers(function () {
          queueMicrotask(function () {
            e() || t();
          });
        });
    }
    function f(t) {
      var n = t.beginGroupInfoMetadataRequest();
      (t.claimGroupInfoMetadataRequest(),
        (o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupQueryService").GroupQueryService,
            ).queryAndUpdateGroupMetadataById
          : o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById)({
          id: t.id,
          request: "enter_group_info",
          groupInfoMetadataRequestId: n,
          requireFullParticipantRoles: !0,
        }).catch(function (a) {
          (o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[email-invites] could not refresh roles after admin promotion",
                ])),
            )
            .catching(r("getErrorSafe")(a))
            .sendLogs("email-invites-promotion-roster-refresh-failed"),
            t.failGroupInfoMetadataRequest(n));
        }));
    }
    l.preloadGroupInfoPendingEmailInvites = s;
  },
  98,
);
