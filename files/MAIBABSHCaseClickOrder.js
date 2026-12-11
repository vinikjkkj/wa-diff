__d(
  "MAIBABSHCaseClickOrder",
  [],
  function (t, n, r, o, a, i) {
    var e = 0,
      l = new Set();
    function s() {
      e++;
      for (var t of Array.from(l)) t();
      return e;
    }
    function u() {
      return s();
    }
    function c() {
      s();
    }
    function d(e) {
      return (
        l.add(e),
        function () {
          l.delete(e);
        }
      );
    }
    function m(t) {
      return t === e;
    }
    ((i.takeBSHCaseClick = u),
      (i.noteBSHCaseChatOpened = c),
      (i.subscribeToBSHCaseClickOrder = d),
      (i.isLatestBSHCaseClick = m));
  },
  66,
);
