__d(
  "WAWebPendingEmailInvitesPreload",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebPendingEmailInvitesEligibility",
    "WAWebPendingEmailInvitesStore",
    "WAWebUIListener",
    "WAWebUserUtils",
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
      _ = new Set();
    function f(t, n, r) {
      n === void 0 && (n = !1);
      var a = o("WAWebUserUtils").getMaybeMeLidUser();
      if (
        !(
          a == null ||
          (r == null ? void 0 : r()) === !1 ||
          !o(
            "WAWebPendingEmailInvitesEligibility",
          ).canManagePendingEmailInvites(t)
        )
      ) {
        var i = o("WAWebWidToJid").widToGroupJid(t.id),
          l = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(i),
          s = l.accessGeneration,
          u = p.get(i);
        if (
          !(
            !n &&
            u != null &&
            u.actor === a &&
            u.accessGeneration === s &&
            u.canReuse()
          )
        ) {
          var c = g(t),
            d = !1,
            _ = function () {
              return (
                p.get(i) === C &&
                o("WAWebUserUtils").getMaybeMeLidUser() === a &&
                o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(
                  i,
                ).accessGeneration === s &&
                c.isCurrent() &&
                o(
                  "WAWebPendingEmailInvitesEligibility",
                ).canManagePendingEmailInvites(t)
              );
            },
            f = function () {
              return (r == null ? void 0 : r()) !== !1 && _();
            },
            h = Promise.resolve().then(async function () {
              if (f())
                try {
                  var t = await m.load(),
                    n = t.loadPreloadedPendingEmailInvites;
                  f() && ((d = !0), await n(i, _, c.isCurrent));
                } catch (t) {
                  (o("WALogger").WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[email-invites] pending invite preload failed",
                      ])),
                  ),
                    f() &&
                      o(
                        "WAWebPendingEmailInvitesStore",
                      ).updatePendingEmailInvitesState(i, function (e) {
                        return e.listState === "idle"
                          ? babelHelpers.extends({}, e, { listState: "error" })
                          : e;
                      }));
                }
            }),
            C = {
              accessGeneration: s,
              actor: a,
              canReuse: function () {
                return (
                  c.isCurrent() && (d || (r == null ? void 0 : r()) !== !1)
                );
              },
              finished: h,
              isCurrentRole: c.isCurrent,
            };
          (p.set(i, C),
            y(),
            h.then(function () {
              (c.dispose(), p.get(i) === C && (p.delete(i), y()));
            }));
        }
      }
    }
    function g(e) {
      var t = !1,
        n = new (o("WAWebUIListener").Listener)(
          e.participants,
          "change:isAdmin bulk_add bulk_remove reset",
          function () {
            !t && !e.participants.iAmAdmin() && ((t = !0), y());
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
    function h(e) {
      var t = o("WAWebUserUtils").getMaybeMeLidUser(),
        n = c(
          function () {
            var n = p.get(e),
              r = o(
                "WAWebPendingEmailInvitesStore",
              ).getPendingEmailInvitesState(e),
              a = r.accessGeneration;
            return n != null &&
              n.actor === t &&
              n.accessGeneration === a &&
              n.isCurrentRole()
              ? n.finished
              : void 0;
          },
          [t, e],
        );
      return d(C, n);
    }
    function y() {
      _.forEach(function (e) {
        return e();
      });
    }
    function C(e) {
      return (
        _.add(e),
        function () {
          _.delete(e);
        }
      );
    }
    ((l.preloadPendingEmailInvites = f), (l.usePendingEmailInvitesPreload = h));
  },
  98,
);
