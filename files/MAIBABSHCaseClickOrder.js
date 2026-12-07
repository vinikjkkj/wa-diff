__d(
  "MAIBABSHCaseClickOrder",
  [],
  function (t, n, r, o, a, i) {
    var e = 0;
    function l() {
      return ++e;
    }
    function s() {
      e++;
    }
    function u(t) {
      return t === e;
    }
    ((i.takeBSHCaseClick = l),
      (i.noteBSHCaseChatOpened = s),
      (i.isLatestBSHCaseClick = u));
  },
  66,
);
