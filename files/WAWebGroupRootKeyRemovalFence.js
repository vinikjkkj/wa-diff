__d(
  "WAWebGroupRootKeyRemovalFence",
  [
    "WALogger",
    "WAWebGroupDataEpoch",
    "WAWebGroupRootKeyJoinTelemetry",
    "WAWebGroupRootKeyParticipants",
    "WAWebGroupRootKeyStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var n = o("WAWebGroupDataEpoch").getGroupJoinEpoch(t);
      if (
        !(await o(
          "WAWebGroupRootKeyParticipants",
        ).isCurrentUserConfirmedRemoved(t))
      )
        return !1;
      await o("WAWebGroupRootKeyJoinTelemetry").logJoinReceiptBeforeDelete(t);
      var r = function () {
        return o("WAWebGroupDataEpoch").isGroupJoinEpochCurrent(t, n);
      };
      return r()
        ? (o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] deleted root key data written after leaving ",
                "",
              ])),
            t.toLogString(),
          ),
          await o("WAWebGroupRootKeyStore").deleteGroupRootKeyData(t, r),
          !0)
        : !1;
    }
    l.purgeGroupRootKeyDataIfRemoved = s;
  },
  98,
);
