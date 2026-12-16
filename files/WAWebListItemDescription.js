__d(
  "WAWebListItemDescription",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t = null;
      for (var n of e)
        n == null ||
          String(n) === "" ||
          (t =
            t == null
              ? n
              : s._(/*BTDS*/ "", [
                  s._param("first part", t),
                  s._param("next part", n),
                ]));
      return t;
    }
    l.joinListItemDescription = e;
  },
  226,
);
