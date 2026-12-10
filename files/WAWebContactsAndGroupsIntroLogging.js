__d(
  "WAWebContactsAndGroupsIntroLogging",
  ["WAWebContactsAndGroupsLogging"],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e = o("WAWebContactsAndGroupsLogging").getPeopleVisitContext();
      return (
        o("WAWebContactsAndGroupsLogging").logPeopleImpression(
          "intro",
          "dialog",
        ),
        function (t) {
          return o("WAWebContactsAndGroupsLogging").logPeopleOutcome(
            t === "continue"
              ? { action: "continue", surface: "intro" }
              : { action: "close", surface: "intro", target: t },
            e,
          );
        }
      );
    }
    l.logContactsAndGroupsIntroShown = e;
  },
  98,
);
