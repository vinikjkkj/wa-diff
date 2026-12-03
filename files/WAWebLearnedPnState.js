__d(
  "WAWebLearnedPnState",
  ["$InternalEnum"],
  function (t, n, r, o, a, i) {
    var e = n("$InternalEnum").Mirrored(["Shared", "Hidden"]);
    function l(t) {
      return t.state === "shared"
        ? e.Shared
        : t.state === "hidden"
          ? e.Hidden
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  t.state,
              );
            })();
    }
    ((i.LearnedPnState = e), (i.learnedPnStateFromFetch = l));
  },
  66,
);
