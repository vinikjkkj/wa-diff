__d(
  "WAWebCommsWorkerReady",
  ["Promise", "WAGenericStateManager", "WAPromiseTimeout"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 3e4,
      u = new (o("WAGenericStateManager").WAGenericStateManager)(!1),
      c = 0;
    function d(e) {
      ((c += +!e), u.set(e));
    }
    function m() {
      return c;
    }
    function p() {
      return u.get();
    }
    function _() {
      return u.get()
        ? (e || (e = n("Promise"))).resolve()
        : o("WAPromiseTimeout").promiseTimeout(
            u.waitForValue(!0),
            s,
            "waitForCommsWorker",
          );
    }
    ((l.setCommsWorkerReady = d),
      (l.getCommsWorkerGeneration = m),
      (l.isCommsWorkerReady = p),
      (l.waitForCommsWorker = _));
  },
  98,
);
