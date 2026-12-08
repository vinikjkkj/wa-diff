__d(
  "WAWebLabyrinthLoadCompanionOnboarding",
  [
    "WAResultOrError",
    "WAWebLabyrinthDebugDatabase",
    "WAWebLabyrinthDebugDeviceStateStore",
    "WAWebLabyrinthDebugTransactors",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e() {
      var e = await o("WAWebLabyrinthDebugDeviceStateStore").loadOwnedState(s);
      if (!e.success) return e;
      var t = e.value;
      if (t == null) return o("WAResultOrError").makeResult(null);
      var n = t.attemptCount,
        r = t.capturedAt,
        a = t.clockBasis,
        i = t.lastFailure,
        l = t.nextAttemptAt,
        u = t.step,
        c = t.testMessage;
      return o("WAResultOrError").makeResult(
        babelHelpers.extends(
          { attemptCount: n, capturedAt: r },
          a === void 0 ? {} : { clockBasis: a },
          { lastFailure: i, nextAttemptAt: l, step: u, testMessage: c },
        ),
      );
    }
    async function s(e) {
      var t = await o(
        "WAWebLabyrinthDebugDatabase",
      ).getLabyrinthDebugDatabase();
      return t.runInTransaction(
        ["companionOnboarding"],
        "readonly",
        function (t) {
          return o(
            "WAWebLabyrinthDebugTransactors",
          ).readOwnedCompanionOnboarding(t, e);
        },
        "loadLabyrinthCompanionOnboarding",
      );
    }
    l.loadLabyrinthCompanionOnboarding = e;
  },
  98,
);
