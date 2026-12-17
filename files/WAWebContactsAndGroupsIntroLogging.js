__d(
  "WAWebContactsAndGroupsIntroLogging",
  ["WATimeUtils", "WAWebContactsAndGroupsLogging"],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e = o("WAWebContactsAndGroupsLogging").getPeopleVisitContext(),
        t = o("WATimeUtils").monotonicTime();
      return (
        o("WAWebContactsAndGroupsLogging").logPeopleImpression(
          "intro",
          "dialog",
        ),
        function (n) {
          var r = o("WATimeUtils").monotonicTimeSince(t);
          o("WAWebContactsAndGroupsLogging").logPeopleOutcome(
            n === "continue"
              ? { action: "continue", durationMs: r, surface: "intro" }
              : { action: "close", durationMs: r, surface: "intro", target: n },
            e,
          );
        }
      );
    }
    l.logContactsAndGroupsIntroShown = e;
  },
  98,
);
