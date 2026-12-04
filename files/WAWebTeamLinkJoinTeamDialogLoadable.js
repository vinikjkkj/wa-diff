__d(
  "WAWebTeamLinkJoinTeamDialogLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")(
          "WAWebTeamLinkJoinTeamDialog.react",
        )
          .__setRef("WAWebTeamLinkJoinTeamDialogLoadable")
          .load();
      }, "TeamLinkJoinTeamDialog");
    async function c(e) {
      var t;
      try {
        t = await u();
      } catch (e) {
        return !1;
      }
      return (
        o("WDSDialogBridge").openWDSDialog(s.jsx(t, { providerId: e })),
        !0
      );
    }
    l.openTeamLinkJoinTeamDialogLazily = c;
  },
  98,
);
