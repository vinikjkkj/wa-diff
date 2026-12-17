__d(
  "WAWebGroupRootKeyCompanionRestriction",
  ["WAWebLimitSharingGatingUtils", "WAWebLimitSharingModelUtils"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = await o("WAWebLimitSharingModelUtils").getChat(e.toString());
      return o("WAWebLimitSharingGatingUtils").isAcp2RestrictedSetting(
        e,
        t == null ? void 0 : t.acp2Setting,
      );
    }
    l.isGroupRestrictedForCompanions = e;
  },
  98,
);
