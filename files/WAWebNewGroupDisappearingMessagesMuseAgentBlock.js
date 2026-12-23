__d(
  "WAWebNewGroupDisappearingMessagesMuseAgentBlock",
  [
    "WAWebBotGroupGatingUtils",
    "WAWebBotProduct",
    "WAWebBotProfileCollection",
    "WAWebBotStaticProfiles",
    "WAWebBotUtils",
    "WAWebConfirmPopup.react",
    "WAWebDisappearingMessagesMuseAgentBlock",
    "WAWebFbtCommon",
    "WAWebGroupAgentProfileRouting",
    "WAWebModalManager",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = new Set(["GROUP_MUSE", "group_muse"]);
    function c(e) {
      return (
        e.some(function (e) {
          return m(e);
        }) && o("WAWebBotGroupGatingUtils").isMuseGroupAgentRenderingEnabled()
      );
    }
    function d() {
      o("WAWebModalManager").ModalManager.openAlert(
        s.jsx(o("WAWebConfirmPopup.react").ConfirmPopup, {
          tsNavigationData: {
            surface: "group-creation",
            viewName: "ephemeral-setting",
          },
          onOK: function () {
            return o("WAWebModalManager").ModalManager.closeAlert();
          },
          okText: r("WAWebFbtCommon")("OK"),
          testid: "disappearing-messages-muse-agent-block-popup",
          children: o(
            "WAWebDisappearingMessagesMuseAgentBlock",
          ).getDisappearingMessagesBlockedByMuseAgentText(),
        }),
      );
    }
    function m(e) {
      var t = o("WAWebBotProfileCollection").BotProfileCollection.get(e);
      return u.has(t == null ? void 0 : t.product)
        ? !0
        : !o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(e) ||
            o("WAWebBotStaticProfiles").isStaticProfile(e)
          ? !1
          : (t == null ? void 0 : t.lastFetchedTimeMs) == null ||
            o("WAWebGroupAgentProfileRouting").isMuseGroupAgentProfileProduct(
              e,
              o("WAWebBotProduct").botProductFromServerValue(t.product),
            );
    }
    ((l.hasMuseAgentInitialMember = c),
      (l.openNewGroupDisappearingMessagesBlockedByMuseAgentAlert = d));
  },
  98,
);
