__d(
  "WebBloksApply",
  ["WebBloksCallback"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      for (
        var n = arguments.length, r = new Array(n > 2 ? n - 2 : 0), a = 2;
        a < n;
        a++
      )
        r[a - 2] = arguments[a];
      return typeof t != "function" &&
        t instanceof o("WebBloksCallback").WebBloksCallback
        ? t.invoke.apply(t, [e].concat(r))
        : t.apply(void 0, [e].concat(r));
    }
    l.default = e;
  },
  98,
);
