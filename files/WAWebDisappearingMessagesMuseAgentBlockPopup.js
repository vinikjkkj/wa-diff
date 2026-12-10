__d(
  "WAWebDisappearingMessagesMuseAgentBlockPopup",
  [
    "WAWebConfirmPopup.react",
    "WAWebDisappearingMessagesMuseAgentBlock",
    "WAWebFbtCommon",
    "WAWebModalManager",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u() {
      o("WAWebModalManager").ModalManager.open(
        s.jsx(o("WAWebConfirmPopup.react").ConfirmPopup, {
          tsNavigationData: {
            surface: "unknown",
            viewName: "ephemeral-setting",
          },
          onOK: o("WAWebModalManager").closeModalManager,
          okText: r("WAWebFbtCommon")("OK"),
          testid: "disappearing-messages-muse-agent-block-popup",
          children: o(
            "WAWebDisappearingMessagesMuseAgentBlock",
          ).getDisappearingMessagesBlockedByMuseAgentText(),
        }),
      );
    }
    l.openDisappearingMessagesBlockedByMuseAgentPopup = u;
  },
  98,
);
