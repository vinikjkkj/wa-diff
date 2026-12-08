__d(
  "WAWebReachoutTimelockBridgeApi",
  [
    "WAWebCmd",
    "WAWebContactCollection",
    "WAWebModalManager",
    "WAWebReachoutTimelockUnrestrictedModalLoadable",
    "WDSDialogBridge",
    "cr:34786",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = (e = n("cr:34786")) != null ? e : null,
      d = {
        reachoutTimelockEnforcementLifted: function (t) {
          var e = t.enforcementType,
            n = t.shouldPresentRestrictionsLiftedModal;
          (n &&
            (o("WAWebModalManager").ModalManager.close(),
            o("WDSDialogBridge").openWDSDialog(
              u.jsx(
                o("WAWebReachoutTimelockUnrestrictedModalLoadable")
                  .ReachoutTimelockUnrestrictedModalLoadable,
                { enforcementType: e },
              ),
            )),
            c != null
              ? c.runTosGatingBatch(function () {
                  return o("WAWebCmd").Cmd.reachoutTimelockStateChange();
                })
              : o("WAWebCmd").Cmd.reachoutTimelockStateChange(),
            o("WAWebContactCollection").ContactCollection.forEach(function (e) {
              e.set("canSendMsgWhileTimelocked", !0);
            }));
        },
        reachoutTimelockEnforcementSet: function () {
          c != null
            ? c.runTosGatingBatch(function () {
                return o("WAWebCmd").Cmd.reachoutTimelockStateChange();
              })
            : o("WAWebCmd").Cmd.reachoutTimelockStateChange();
        },
      };
    l.ReachoutTimelockBridgeApi = d;
  },
  98,
);
