__d(
  "WAWebABPropsReadyState",
  ["WAResolvable"],
  function (t, n, r, o, a, i, l) {
    var e = new (o("WAResolvable").Resolvable)();
    function s() {
      return e.resolveWasCalled();
    }
    function u() {
      return e.promise;
    }
    function c() {
      e.resolve();
    }
    function d() {
      e = new (o("WAResolvable").Resolvable)();
    }
    ((l.isABPropConfigsReady = s),
      (l.waitForABPropConfigsReady = u),
      (l.markABPropConfigsReady = c),
      (l.resetABPropConfigsReady = d));
  },
  98,
);
