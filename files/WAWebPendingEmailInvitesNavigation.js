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
    "WAWebSocketConstants",
    "WAWebSocketModel",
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
            ) && n.participants.iAmAdmin()
              ? o("WAWebPendingEmailInvitesPreload").preloadPendingEmailInvites(
                  n,
                  !1,
                  t,
                )
              : !n.participants.iAmAdmin() &&
                o(
                  "WAWebPendingEmailInvitesStore",
                ).isPendingEmailInvitesReauthRequired(
                  o("WAWebWidToJid").widToGroupJid(n.id),
                ) &&
                o(
                  "WAWebPendingEmailInvitesStore",
                ).clearPendingEmailInvitesOnRoleLoss(
                  o("WAWebWidToJid").widToGroupJid(n.id),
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
      var a = c(t),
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
              return _(t, a, i);
            },
          ),
          new (o("WAWebUIListener").Listener)(
            t,
            "own_participant_promoted",
            function () {
              return f(t, a, i);
            },
          ),
          new (o("WAWebUIListener").Listener)(
            t.participants,
            "change:isAdmin bulk_add bulk_remove reset",
            function () {
              return p(t, a);
            },
          ),
          new (o("WAWebUIListener").Listener)(
            o("WAWebSocketModel").Socket,
            "change:stream",
            function () {
              return g(t, a, i);
            },
          ),
        ],
        s = C(n, u);
      (l.forEach(function (e) {
        return e.engage();
      }),
        m(t),
        d(t, a, i));
      function u() {
        ((a.disposed = !0),
          l.forEach(function (e) {
            return e.disengage();
          }),
          s == null || s());
      }
      return u;
    }
    function c(e) {
      var t = o("WAWebWidToJid").widToGroupJid(e.id),
        n = o(
          "WAWebPendingEmailInvitesStore",
        ).isPendingEmailInvitesReauthRequired(t),
        r =
          o("WAWebSocketModel").Socket.stream ===
          o("WAWebSocketConstants").SOCKET_STREAM.DISCONNECTED,
        a =
          r &&
          (n ||
            o(
              "WAWebPendingEmailInvitesStore",
            ).getPendingEmailInvitesDisconnectEpoch() > 0),
        i = e.participants.iAmAdmin();
      return {
        disconnected: a,
        disposed: !1,
        needsReconnectRefresh:
          r && (i || e.awaitingFreshGroupInfoParticipants || n),
        needsRoleRefreshOnReconnect:
          a && (e.stale || e.awaitingFreshGroupInfoParticipants),
        requestedPromotionRoster: !1,
        sawDisconnect: r,
        started: !1,
        wasAdmin: i,
      };
    }
    function d(e, t, n) {
      t.disconnected ||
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
    function m(e) {
      var t = o("WAWebWidToJid").widToGroupJid(e.id);
      o("WAWebPendingEmailInvitesEligibility").isGroupInfoMetadataReady(e) &&
        !e.participants.iAmAdmin() &&
        o("WAWebPendingEmailInvitesStore").isPendingEmailInvitesReauthRequired(
          t,
        ) &&
        o("WAWebPendingEmailInvitesStore").clearPendingEmailInvitesOnRoleLoss(
          t,
        );
    }
    function p(e, t) {
      var n = e.participants.iAmAdmin(),
        r = o("WAWebWidToJid").widToGroupJid(e.id);
      (!n &&
        (t.wasAdmin ||
          t.started ||
          o(
            "WAWebPendingEmailInvitesStore",
          ).isPendingEmailInvitesReauthRequired(r)) &&
        ((t.started = !1),
        (t.requestedPromotionRoster = !1),
        (t.needsReconnectRefresh = !1),
        (t.needsRoleRefreshOnReconnect = !1),
        o("WAWebPendingEmailInvitesStore").clearPendingEmailInvitesOnRoleLoss(
          r,
        )),
        (t.wasAdmin = n));
    }
    function _(e, t, n) {
      o("WAWebPendingEmailInvitesEligibility").isGroupInfoMetadataReady(e)
        ? ((t.requestedPromotionRoster = !1), m(e), d(e, t, n))
        : !e.awaitingFreshGroupInfoParticipants &&
          e.groupInfoRoleVerificationFailed &&
          (t.requestedPromotionRoster = !1);
    }
    function f(e, t, n) {
      if (!(t.started || !n())) {
        if (t.disconnected) {
          ((t.needsReconnectRefresh = !0),
            (t.needsRoleRefreshOnReconnect =
              t.needsRoleRefreshOnReconnect ||
              !o(
                "WAWebPendingEmailInvitesEligibility",
              ).isGroupInfoMetadataReady(e)));
          return;
        }
        o("WAWebPendingEmailInvitesEligibility").isGroupInfoMetadataReady(e)
          ? d(e, t, n)
          : !t.requestedPromotionRoster &&
            e.hasJoined() &&
            ((t.requestedPromotionRoster = !0), b(e));
      }
    }
    function g(e, t, n) {
      if (
        o("WAWebSocketModel").Socket.stream ===
        o("WAWebSocketConstants").SOCKET_STREAM.DISCONNECTED
      ) {
        h(e, t);
        return;
      }
      if (
        !(
          o("WAWebSocketModel").Socket.stream !==
            o("WAWebSocketConstants").SOCKET_STREAM.CONNECTED ||
          !t.sawDisconnect
        )
      ) {
        var r = t.needsReconnectRefresh;
        if (
          ((t.disconnected = !1),
          (t.sawDisconnect = !1),
          (t.needsReconnectRefresh = !1),
          r)
        ) {
          var a = o("WAWebWidToJid").widToGroupJid(e.id);
          ((o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(a)
            .listState !== "loaded" ||
            o(
              "WAWebPendingEmailInvitesStore",
            ).isPendingEmailInvitesReauthRequired(a)) &&
            (t.started = !1),
            y(e, t, n));
        }
      }
    }
    function h(e, t) {
      var n = o("WAWebWidToJid").widToGroupJid(e.id),
        r = e.awaitingFreshGroupInfoParticipants;
      r && e.invalidateGroupInfoMetadataRequest();
      var a =
        t.needsReconnectRefresh ||
        t.wasAdmin ||
        t.started ||
        r ||
        o("WAWebPendingEmailInvitesStore").isPendingEmailInvitesReauthRequired(
          n,
        );
      ((t.needsReconnectRefresh = a),
        (t.needsRoleRefreshOnReconnect =
          t.needsRoleRefreshOnReconnect || (a && (r || e.stale))),
        (t.disconnected = !0),
        (t.sawDisconnect = !0),
        (t.started = !1),
        (t.requestedPromotionRoster = !1));
    }
    function y(e, t, n) {
      if (
        !(!n() || !o("WAWebEmailInviteGating").isEmailInviteM3Enabled()) &&
        o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(
          o("WAWebWidToJid").widToGroupJid(e.id),
        ).listState !== "forbidden"
      ) {
        var r = t.needsRoleRefreshOnReconnect;
        if (
          ((t.needsRoleRefreshOnReconnect = !1),
          !r &&
            o("WAWebPendingEmailInvitesEligibility").isGroupInfoMetadataReady(
              e,
            ))
        ) {
          d(e, t, n);
          return;
        }
        !t.requestedPromotionRoster &&
          !e.awaitingFreshGroupInfoParticipants &&
          e.hasJoined() &&
          ((t.requestedPromotionRoster = !0),
          b(e, "email-invites-reconnect-roster-refresh-failed"));
      }
    }
    function C(e, t) {
      if (e != null)
        return o(
          "WAWebDrawerManagerGlobalContext",
        ).subscribeGlobalDrawerManagers(function () {
          queueMicrotask(function () {
            e() || t();
          });
        });
    }
    function b(t, n) {
      n === void 0 && (n = "email-invites-promotion-roster-refresh-failed");
      var a = t.beginGroupInfoMetadataRequest();
      (t.claimGroupInfoMetadataRequest(),
        (o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupQueryService").GroupQueryService,
            ).queryAndUpdateGroupMetadataById
          : o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById)({
          id: t.id,
          request: "enter_group_info",
          groupInfoMetadataRequestId: a,
          requireFullParticipantRoles: !0,
        }).catch(function (i) {
          (o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[email-invites] could not refresh group roles for pending invites",
                ])),
            )
            .catching(r("getErrorSafe")(i))
            .sendLogs(n),
            t.failGroupInfoMetadataRequest(a));
        }));
    }
    l.preloadGroupInfoPendingEmailInvites = s;
  },
  98,
);
