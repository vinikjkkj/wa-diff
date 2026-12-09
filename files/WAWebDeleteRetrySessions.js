__d(
  "WAWebDeleteRetrySessions",
  ["WAWebSessionScope", "WAWebSignal", "WAWebSignalCommonUtils"],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      if (t.reason === "registration_mismatch")
        return o("WAWebSignal").Session.deleteRemoteSession(e);
      var n = t.sessionScope;
      if (n === o("WAWebSessionScope").SessionScope.STATUS)
        return o("WAWebSignal").Session.deleteRemoteSession(
          e,
          o("WAWebSessionScope").SessionScope.STATUS,
        );
      var r = o("WAWebSignalCommonUtils").createSignalAddress(
          e,
          o("WAWebSessionScope").SessionScope.DEFAULT,
        ),
        a = o("WAWebSignalCommonUtils").createSignalAddress(
          e,
          o("WAWebSessionScope").SessionScope.PQ,
        );
      (await o("WAWebSignal").Session.deleteRemoteSession(
        e,
        o("WAWebSessionScope").SessionScope.DEFAULT,
      ),
        a !== r &&
          (await o("WAWebSignal").Session.deleteRemoteSession(
            e,
            o("WAWebSessionScope").SessionScope.PQ,
          )));
    }
    l.deleteRetrySessions = e;
  },
  98,
);
