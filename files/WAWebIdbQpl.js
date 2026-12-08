__d(
  "WAWebIdbQpl",
  ["Promise", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = null;
    function u(e) {
      s = e;
    }
    function c(t, r) {
      var o = s == null ? void 0 : s(t),
        a;
      try {
        a = r();
      } catch (t) {
        return (o != null && d(o, t), (e || (e = n("Promise"))).reject(t));
      }
      return o == null
        ? a
        : a.then(
            function (e) {
              return (o.endSuccess(), e);
            },
            function (e) {
              throw (d(o, e), e);
            },
          );
    }
    function d(e, t) {
      e.endFail("error", { string: { error_name: r("getErrorSafe")(t).name } });
    }
    ((l.setImpl = u), (l.measureIdbOperation = c));
  },
  98,
);
