__d(
  "WAWebLabyrinthCompanionRegisteredListeners",
  ["WAWebLabyrinthFailureLogger"],
  function (t, n, r, o, a, i, l) {
    var e = new Set();
    function s(t) {
      return (
        e.add(t),
        function () {
          e.delete(t);
        }
      );
    }
    function u() {
      for (var t of e)
        try {
          t();
        } catch (e) {
          o("WAWebLabyrinthFailureLogger")
            .labyrinthFailureLogger(e)
            .mustfix(
              "[labyrinth-companion-onboarding] companion registered listener threw",
            );
        }
    }
    ((l.addLabyrinthCompanionRegisteredListener = s),
      (l.notifyLabyrinthCompanionRegistered = u));
  },
  98,
);
