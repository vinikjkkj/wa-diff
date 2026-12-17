__d(
  "WAWebGroupRootKeyDeferMsg",
  ["WAWebApiDeferredMessagesStorage", "WAWebGroupRootKeyCompanionRestriction"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      (await o(
        "WAWebGroupRootKeyCompanionRestriction",
      ).isGroupRestrictedForCompanions(e.info.chat)) ||
        (await o("WAWebApiDeferredMessagesStorage").updateDeferredMessages([
          e,
        ]));
    }
    l.deferGroupRootKeyMsg = e;
  },
  98,
);
