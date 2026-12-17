__d(
  "WAWebSmbAppointmentSyncStateStore",
  ["WALogger", "WAWebUserPrefsStore", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "smb_appointments_sync_state_v1";
    async function u() {
      return d();
    }
    async function c(e, t) {
      var n = d();
      r("WAWebUserPrefsStore").setUser(
        s,
        JSON.stringify({
          latestAppointmentUpdateTimeSec:
            e != null ? e : n.latestAppointmentUpdateTimeSec,
          lastFetchSuccessMs: t,
          participantsRead: !0,
        }),
        { shouldWriteToIdb: !1 },
      );
    }
    function d() {
      var t = r("WAWebUserPrefsStore").getUser(s);
      if (typeof t != "string") return {};
      try {
        var n = JSON.parse(t);
        return n;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "readSyncState: the saved appointments sync state is not JSON",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("smb-appointments-saved-sync-state-unreadable"),
          {}
        );
      }
    }
    ((l.getSmbAppointmentSyncState = u), (l.saveSmbAppointmentsFetched = c));
  },
  98,
);
