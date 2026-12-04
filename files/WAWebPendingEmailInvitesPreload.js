__d(
  "WAWebPendingEmailInvitesPreload",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebPendingEmailInvitesEligibility",
    "WAWebPendingEmailInvitesStore",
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
          var c = !1,
            d = function () {
              return (
                p.get(i) === g &&
                o("WAWebUserUtils").getMaybeMeLidUser() === a &&
                o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(
                  i,
                ).accessGeneration === s &&
                o(
                  "WAWebPendingEmailInvitesEligibility",
                ).canManagePendingEmailInvites(t)
              );
            },
            _ = function () {
              return (r == null ? void 0 : r()) !== !1 && d();
            },
            f = Promise.resolve().then(async function () {
              if (_())
                try {
                  var t = await m.load(),
                    n = t.loadPreloadedPendingEmailInvites;
                  _() && ((c = !0), await n(i, d));
                } catch (t) {
                  (o("WALogger").WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[email-invites] pending invite preload failed",
                      ])),
                  ),
                    _() &&
                      o(
                        "WAWebPendingEmailInvitesStore",
                      ).updatePendingEmailInvitesState(i, function (e) {
                        return e.listState === "idle"
                          ? babelHelpers.extends({}, e, { listState: "error" })
                          : e;
                      }));
                }
            }),
            g = {
              accessGeneration: s,
              actor: a,
              canReuse: function () {
                return c || (r == null ? void 0 : r()) !== !1;
              },
              finished: f,
            };
          (p.set(i, g),
            h(),
            f.then(function () {
              p.get(i) === g && (p.delete(i), h());
            }));
        }
      }
    }
    function g(e) {
      var t = o("WAWebUserUtils").getMaybeMeLidUser(),
        n = c(
          function () {
            var n = p.get(e),
              r = o(
                "WAWebPendingEmailInvitesStore",
              ).getPendingEmailInvitesState(e),
              a = r.accessGeneration;
            return n != null && n.actor === t && n.accessGeneration === a
              ? n.finished
              : void 0;
          },
          [t, e],
        );
      return d(y, n);
    }
    function h() {
      _.forEach(function (e) {
        return e();
      });
    }
    function y(e) {
      return (
        _.add(e),
        function () {
          _.delete(e);
        }
      );
    }
    ((l.preloadPendingEmailInvites = f), (l.usePendingEmailInvitesPreload = g));
  },
  98,
);
