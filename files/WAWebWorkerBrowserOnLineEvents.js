__d(
  "WAWebWorkerBrowserOnLineEvents",
  ["WAWebNetworkStatusStateManager"],
  function (t, n, r, o, a, i, l) {
    function e() {
      "onoffline" in self ||
        o("WAWebNetworkStatusStateManager").browserOnLineStateManager.onSet(
          function (e) {
            self.dispatchEvent(new Event(e ? "online" : "offline"));
          },
        );
    }
    l.installBrowserOnLineEvents = e;
  },
  98,
);
