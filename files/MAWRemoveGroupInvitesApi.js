__d(
  "MAWRemoveGroupInvitesApi",
  ["MAWBridge", "MAWBridgeTypesCreators", "Promise"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = function (r, a) {
        var t = [
          {
            tag: "DeleteGroupInvite",
            value: o("MAWBridgeTypesCreators").createBridgeDeleteGroupInvite(r),
          },
          { tag: "GroupInviteLoaded", value: { actorId: a, threadJid: r } },
        ];
        return (
          o("MAWBridge")
            .getBridge()
            .fireAndForget("event", "uiUpdate", { events: t }),
          (e || (e = n("Promise"))).resolve()
        );
      };
    l.removeGroupInvites = s;
  },
  98,
);
