__d(
  "WAWebPowerAdminHubOpenNewEventDialog",
  ["WAWebPowerAdminHubNewEventDialog.react", "WDSDialogBridge", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e, t, n, a) {
      var i = new AbortController(),
        l = null;
      return (
        (l = o("WDSDialogBridge").openWDSDialogWithLifetime(
          s.jsx(r("WAWebPowerAdminHubNewEventDialog.react"), {
            eventId: e,
            guestGroupIds: a,
            onClose: function () {
              if (!i.signal.aborted) {
                var e;
                (e = l) == null || e.close();
              }
            },
            signal: i.signal,
          }),
          function () {
            (i.abort(), (l = null), n());
          },
          t,
          { dismissOnWindowResize: !1 },
        )),
        l
      );
    }
    l.openPowerAdminHubNewEventDialog = u;
  },
  98,
);
