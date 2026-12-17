__d(
  "WAWebVoipWaitingRoomApprovalListItem",
  ["fbt", "WAWebSettingsOnOffStrings", "WAWebWaitingRoomApprovalNoteText"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t = e.enabled,
        n = e.isGuestEligible,
        r = e.onChange;
      return {
        description: n
          ? o(
              "WAWebWaitingRoomApprovalNoteText",
            ).getWaitingRoomApprovalNoteText()
          : null,
        endAddOn: {
          menuTestid: "voip-waiting-room-approval-menu",
          onChange: function (n) {
            var e = n === "on";
            e !== t && r(e);
          },
          options: [
            {
              label: o("WAWebSettingsOnOffStrings").settingOnLabel(),
              testid: "voip-waiting-room-approval-on",
              value: "on",
            },
            {
              label: o("WAWebSettingsOnOffStrings").settingOffLabel(),
              testid: "voip-waiting-room-approval-off",
              value: "off",
            },
          ],
          testid: "voip-waiting-room-approval-popout",
          type: "popout",
          value: t ? "on" : "off",
        },
        testid: "voip-waiting-room-approval-row",
        title: s._(/*BTDS*/ ""),
      };
    }
    l.getWaitingRoomApprovalListItem = e;
  },
  226,
);
