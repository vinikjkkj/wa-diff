__d(
  "WAWebCustomerManagerUiQplRecord",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t, n) {
      if (((e.ready = !1), (e.cardScreen = null), !e.attempt.isActive()))
        return "ended";
      if (t !== e.view) return "cancelled";
      var r =
        n.kind === "blocked"
          ? "blocked"
          : n.kind === "pending"
            ? "pending"
            : n.kind === "failed"
              ? "failure"
              : n.kind === "ready"
                ? "ready"
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        n.kind,
                    );
                  })();
      return ((e.ready = r === "ready"), r);
    }
    i.prepareCustomerManagerUiQplRecord = e;
  },
  66,
);
