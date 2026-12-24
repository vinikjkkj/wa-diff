__d(
  "WAWebGroupMuseConnectorsDisabledGroups",
  [],
  function (t, n, r, o, a, i) {
    var e = new Set(),
      l = new Set();
    function s(t) {
      return e.has(t.toString());
    }
    function u(t) {
      var n = t.toString();
      if (!e.has(n)) {
        e.add(n);
        for (var r of Array.from(l)) r();
      }
    }
    function c(e) {
      return (
        l.add(e),
        function () {
          l.delete(e);
        }
      );
    }
    ((i.areGroupMuseConnectorsDisabled = s),
      (i.disableGroupMuseConnectors = u),
      (i.subscribeToDisabledGroupMuseConnectors = c));
  },
  66,
);
