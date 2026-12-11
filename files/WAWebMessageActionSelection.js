__d(
  "WAWebMessageActionSelection",
  ["WAWebMultiSelection"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = new (r("WAWebMultiSelection"))([], function (e) {
        return e.id.toString();
      });
      for (var n of e.getSelected()) t.setVal(n.unsafe(), !0);
      return t;
    }
    l.getActionSelection = e;
  },
  98,
);
