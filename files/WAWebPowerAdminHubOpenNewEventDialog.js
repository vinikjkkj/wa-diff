__d(
  "WAWebPowerAdminHubOpenNewEventDialog",
  ["WAWebPowerAdminHubNewEventDialog.react", "WDSDialogBridge", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e, t, n) {
      var a = new AbortController(),
        i = null;
      return (
        (i = o("WDSDialogBridge").openWDSDialogWithLifetime(
          s.jsx(r("WAWebPowerAdminHubNewEventDialog.react"), {
            eventId: e,
            onClose: function () {
              if (!a.signal.aborted) {
                var e;
                (e = i) == null || e.close();
              }
            },
            signal: a.signal,
          }),
          function () {
            (a.abort(), (i = null), n());
          },
          t,
          { dismissOnWindowResize: !1 },
        )),
        i
      );
    }
    l.openPowerAdminHubNewEventDialog = u;
  },
  98,
);
