__d(
  "WAWebTeamLinkOpenInviteAction",
  [
    "fbt",
    "WALogger",
    "WAWebMobilePlatforms",
    "WAWebTeamLinkGating",
    "WAWebTeamLinkJoinTeamDialogLoadable",
    "WDSToastImperativeHost",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e;
    async function u(t) {
      try {
        return o("WAWebTeamLinkGating").teamLinkEnabled()
          ? await o(
              "WAWebTeamLinkJoinTeamDialogLoadable",
            ).openTeamLinkJoinTeamDialogLazily(t)
          : (o("WDSToastImperativeHost").showWDSToast({
              message: c(),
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
    function c() {
      return o("WAWebMobilePlatforms").isSMB()
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    l.openTeamLinkInvite = u;
  },
  226,
);
