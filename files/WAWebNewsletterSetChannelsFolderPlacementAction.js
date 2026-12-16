__d(
  "WAWebNewsletterSetChannelsFolderPlacementAction",
  [
    "fbt",
    "WALogger",
    "WAWebActionToast.react",
    "WAWebNewsletterChatListUtils",
    "WAWebNewsletterCollection",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterSetChannelsFolderPlacementJob",
    "WAWebToastManager",
    "WAWebWidFactory",
    "WDSIconIcAddCircle.react",
    "WDSIconIcDoNotDisturbOn.react",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react"));
    function m(e) {
      return (
        o("WAWebNewsletterGatingUtils").isChannelsFolderModeEnabled() &&
        o("WAWebNewsletterChatListUtils").isUnlockedSubscribedOrOwnedChannel(
          e,
        ) &&
        !e.archive
      );
    }
    function p(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function _(e) {
      return r(
        e ? "WDSIconIcAddCircle.react" : "WDSIconIcDoNotDisturbOn.react",
      );
    }
    async function f(t, n) {
      var a = n.shownInAll,
        i = t
          .filter(function (e) {
            return m(e) && (e.newsletterShowInAll === !0) !== a;
          })
          .map(function (e) {
            return {
              id: o("WAWebWidFactory").asNewsletterWidOrThrow(e.id),
              shownInAll: a,
            };
          });
      if (i.length !== 0) {
        var l;
        try {
          l = await o(
            "WAWebNewsletterSetChannelsFolderPlacementJob",
          ).setChannelsFolderPlacement(i);
        } catch (t) {
          (o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[channels-folder] failed to update channel placement",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
            h());
          return;
        }
        if (l.length !== 0) {
          var u = y(l.length, a),
            c = new (o("WAWebActionToast.react").ActionType)(u, {
              actionText: s._(/*BTDS*/ ""),
              actionHandler: function () {
                return g(l, !a);
              },
            });
          o("WAWebToastManager").ToastManager.open(
            d.jsx(o("WAWebActionToast.react").ActionToast, {
              id: o("WAWebActionToast.react").genId(
                "channels_folder_placement",
              ),
              initialAction: null,
              pendingAction: Promise.resolve(c),
            }),
          );
        }
      }
    }
    async function g(e, t) {
      if (o("WAWebNewsletterGatingUtils").isChannelsFolderModeEnabled()) {
        var n = e.filter(function (e) {
          var t = r("WAWebNewsletterCollection").get(e);
          return t != null && m(t);
        });
        if (n.length !== 0)
          try {
            await o(
              "WAWebNewsletterSetChannelsFolderPlacementJob",
            ).setChannelsFolderPlacement(
              n.map(function (e) {
                return { id: e, shownInAll: t };
              }),
            );
          } catch (e) {
            (o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[channels-folder] failed to undo channel placement",
                  ])),
              )
              .catching(r("getErrorSafe")(e)),
              h());
          }
      }
    }
    function h() {
      o("WAWebToastManager").ToastManager.open(
        d.jsx(o("WAWebActionToast.react").ActionToast, {
          id: o("WAWebActionToast.react").genId(
            "channels_folder_placement_error",
          ),
          initialAction: null,
          pendingAction: Promise.resolve(
            new (o("WAWebActionToast.react").ActionType)(s._(/*BTDS*/ "")),
          ),
        }),
      );
    }
    function y(e, t) {
      return t
        ? s._(/*BTDS*/ "", [s._plural(e, "number_of_channels")])
        : s._(/*BTDS*/ "", [s._plural(e, "number_of_channels")]);
    }
    ((l.isChannelEligibleForFolderPlacement = m),
      (l.getShowInAllChatsLabel = p),
      (l.getShowInAllChatsIcon = _),
      (l.toggleChannelsFolderPlacementAction = f));
  },
  226,
);
