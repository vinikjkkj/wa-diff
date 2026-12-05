__d(
  "WAWebQuizShuffleSenderMode",
  ["$InternalEnum"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("$InternalEnum")({
      Control: "control",
      Notice: "notice",
      Toggle: "toggle",
    });
    function l(t) {
      return t === 1 ? e.Notice : t === 2 ? e.Toggle : e.Control;
    }
    function s(t, n) {
      return t === e.Control
        ? !1
        : t === e.Notice
          ? !0
          : t === e.Toggle
            ? n
            : t == null
              ? void 0
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    ((i.QuizShuffleSenderMode = e),
      (i.quizShuffleSenderModeFromPropValue = l),
      (i.shuffleOptionsFor = s));
  },
  66,
);
