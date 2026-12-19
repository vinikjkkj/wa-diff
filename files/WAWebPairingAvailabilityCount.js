__d(
  "WAWebPairingAvailabilityCount",
  ["WAWebLoggedOutSeparationGating", "WAWebODS"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = o(
        "WAWebLoggedOutSeparationGating",
      ).getLoggedOutSeparationExperiment();
      if (t !== "none")
        e: {
          if (t === "test") {
            e
              ? r("WAWebODS").incr("web.login_route.post_pair.available.test")
              : r("WAWebODS").incr(
                  "web.login_route.post_pair.unavailable.test",
                );
            break e;
          }
          if (t === "control") {
            e
              ? r("WAWebODS").incr(
                  "web.login_route.post_pair.available.control",
                )
              : r("WAWebODS").incr(
                  "web.login_route.post_pair.unavailable.control",
                );
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              t,
          );
        }
    }
    l.countAvailabilityAfterPairing = e;
  },
  98,
);
