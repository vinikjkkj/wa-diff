__d(
  "WAWebSlashCommandsReminderTime",
  [
    "WATimeUtils",
    "WAWebIsScheduledTimeValid",
    "WAWebSlashCommandsReminderTimeParts",
    "WAWebSlashCommandsReminderTimeResolve",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = o("WAWebSlashCommandsReminderTimeParts").findReminderTimeParts(e),
        a =
          n == null
            ? null
            : o("WAWebSlashCommandsReminderTimeResolve").resolveReminderTime(
                n,
                t,
              );
      return a != null && r("WAWebIsScheduledTimeValid")(a, t)
        ? o("WATimeUtils").castToUnixTime(a)
        : null;
    }
    l.getTypedReminderTime = e;
  },
  98,
);
