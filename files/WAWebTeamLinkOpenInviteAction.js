__d(
  "WAWebTeamLinkOpenInviteAction",
  [
    "fbt",
    "WALogger",
    "WAWebMobilePlatforms",
    "WAWebTeamLinkGating",
    "WAWebTeamLinkJoinOnPhoneDialog.react",
    "WDSDialogBridge",
    "WDSToastImperativeHost",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react"));
    function d() {
      try {
        return o("WAWebTeamLinkGating").teamLinkEnabled()
          ? (o("WDSDialogBridge").openWDSDialog(
              c.jsx(r("WAWebTeamLinkJoinOnPhoneDialog.react"), {}),
            ),
            !0)
          : (o("WDSToastImperativeHost").showWDSToast({
              message: m(),
              testid: "teamlink-invite-unavailable-toast",
            }),
            !0);
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[teamlink] could not open a team invite",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("teamlink-open-invite-failed"),
          !1
        );
      }
    }
    function m() {
      return o("WAWebMobilePlatforms").isSMB()
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    l.openTeamLinkInvite = d;
  },
  226,
);
