__d(
  "WAWebPendingEmailInvitesPreload",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebPendingEmailInvitesEligibility",
    "WAWebPendingEmailInvitesStore",
    "WAWebUIListener",
    "WAWebWidToJid",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = u.useCallback,
      d = u.useSyncExternalStore,
      m = r("JSResourceForInteraction")(
        "WAWebPendingEmailInvitesPreloadList",
      ).__setRef("WAWebPendingEmailInvitesPreload"),
      p = new Map(),
      _ = new Set(),
      f = null;
    function g(t, n, r) {
      if (
        (n === void 0 && (n = !1),
        !(
          (r == null ? void 0 : r()) === !1 ||
          !o(
            "WAWebPendingEmailInvitesEligibility",
          ).canManagePendingEmailInvites(t)
        ))
      ) {
        var a = o("WAWebWidToJid").widToGroupJid(t.id),
          i = o(
            "WAWebPendingEmailInvitesStore",
          ).capturePendingEmailInvitesAccess(a);
        if (!(i == null || (!n && h(a, i)))) {
          var l = y(t),
            s = !1,
            u = function () {
              return (
                p.get(a) === _ &&
                o(
                  "WAWebPendingEmailInvitesStore",
                ).isPendingEmailInvitesAccessCurrent(a, i) &&
                l.isCurrent() &&
                o(
                  "WAWebPendingEmailInvitesEligibility",
                ).canManagePendingEmailInvites(t)
              );
            },
            c = function () {
              return (r == null ? void 0 : r()) !== !1 && u();
            },
            d = Promise.resolve().then(async function () {
              if (c())
                try {
                  var t = await m.load(),
                    n = t.loadPreloadedPendingEmailInvites;
                  c() && ((s = !0), await n(a, u, l.isCurrent));
                } catch (t) {
                  (o("WALogger")
                    .WARN(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "[email-invites] pending invite preload failed",
                        ])),
                    )
                    .sendLogs("group-email-invites-preload-failed"),
                    c() &&
                      o(
                        "WAWebPendingEmailInvitesStore",
                      ).updatePendingEmailInvitesState(a, function (e) {
                        return e.listState === "idle"
                          ? babelHelpers.extends({}, e, { listState: "error" })
                          : e;
                      }));
                }
            }),
            _ = {
              access: i,
              canReuse: function () {
                return (
                  l.isCurrent() && (s || (r == null ? void 0 : r()) !== !1)
                );
              },
              finished: d,
              isCurrentRole: l.isCurrent,
            };
          (p.set(a, _),
            v(),
            d.then(function () {
              (l.dispose(), p.get(a) === _ && (p.delete(a), v()));
            }));
        }
      }
    }
    function h(e, t) {
      var n = p.get(e);
      return (
        n != null &&
        n.access.actor === t.actor &&
        n.access.accessGeneration === t.accessGeneration &&
        n.access.disconnectEpoch === t.disconnectEpoch &&
        n.canReuse()
      );
    }
    function y(e) {
      var t = !1,
        n = new (o("WAWebUIListener").Listener)(
          e.participants,
          "change:isAdmin bulk_add bulk_remove reset",
          function () {
            !t && !e.participants.iAmAdmin() && ((t = !0), v());
          },
        );
      return (
        n.engage(),
        {
          isCurrent: function () {
            return !t;
          },
          dispose: function () {
            return n.disengage();
          },
        }
      );
    }
    function C(e) {
      var t = c(
        function () {
          var t = p.get(e);
          return t != null &&
            o(
              "WAWebPendingEmailInvitesStore",
            ).isPendingEmailInvitesAccessCurrent(e, t.access) &&
            t.isCurrentRole()
            ? t.finished
            : void 0;
        },
        [e],
      );
      return d(S, t);
    }
    function b() {
      var e = o(
          "WAWebPendingEmailInvitesStore",
        ).getPendingEmailInvitesDisconnectEpoch(),
        t = !1;
      (p.forEach(function (n, r) {
        n.access.disconnectEpoch !== e &&
          (p.delete(r),
          o(
            "WAWebPendingEmailInvitesStore",
          ).markPendingEmailInvitesReauthRequired(r),
          (t = !0));
      }),
        t && v());
    }
    function v() {
      _.forEach(function (e) {
        return e();
      });
    }
    function S(e) {
      return (
        _.size === 0 &&
          (f = o(
            "WAWebPendingEmailInvitesStore",
          ).subscribePendingEmailInvitesDisconnect(b)),
        _.add(e),
        function () {
          (_.delete(e), _.size === 0 && (f == null || f(), (f = null)));
        }
      );
    }
    ((l.preloadPendingEmailInvites = g), (l.usePendingEmailInvitesPreload = C));
  },
  98,
);
