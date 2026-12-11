__d(
  "WAWebPowerAdminHubChannelCreatedToast",
  [
    "fbt",
    "WAWebChatEntryPoint",
    "WAWebCmd",
    "WAWebDrawerManagerGlobalContext",
    "WAWebNewsletterCollection",
    "WAWebOpenLastActiveChatAction",
    "WAWebOrgAdminNavigation",
    "WAWebToast.react",
    "WAWebToastManager",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e, t) {
      var n,
        a,
        i,
        l = r("WAWebNewsletterCollection").get(e);
      if (l == null) {
        o("WAWebToastManager").ToastManager.open(
          u.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
        );
        return;
      }
      o("WAWebToastManager").ToastManager.open(
        u.jsx(o("WAWebToast.react").Toast, {
          action: {
            actionText: s._(/*BTDS*/ ""),
            onAction: function () {
              return o("WAWebOrgAdminNavigation").leaveOrgAdminPage(
                function () {
                  return void d(e, t);
                },
              );
            },
            testid: "power_admin_hub_channel_created_view",
          },
          msg: s._(/*BTDS*/ "", [
            s._param(
              "channel name",
              (n =
                (a = (i = l.newsletterMetadata) == null ? void 0 : i.name) !=
                null
                  ? a
                  : l.formattedTitle) != null
                ? n
                : "",
            ),
          ]),
        }),
      );
    }
    async function d(e, t) {
      var n,
        a = r("WAWebNewsletterCollection").get(e);
      if (a != null) {
        var i = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
            "mid",
          ),
          l =
            t != null &&
            ((n = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
              "left",
            )) == null
              ? void 0
              : n.isCurrentDrawer(t)) === !0
              ? i == null
                ? void 0
                : i.getCurrentDrawerId()
              : null;
        o("WAWebOpenLastActiveChatAction").cancelPendingLastActiveChatRestore();
        var s = await o("WAWebCmd").Cmd.openChatBottom({
          chat: a,
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
            .NewsletterCreationFlow,
        });
        s && l != null && i != null && i.isCurrentDrawer(l) && i.closeDrawer(l);
      }
    }
    l.showPowerAdminHubChannelCreatedToast = c;
  },
  226,
);
