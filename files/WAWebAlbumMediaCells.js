__d(
  "WAWebAlbumMediaCells",
  ["WAWebMsgCollection"],
  function (t, n, r, o, a, i, l) {
    var e = new WeakMap();
    function s(t, n) {
      return (
        e.set(t, n),
        function () {
          e.delete(t);
        }
      );
    }
    function u(t, n) {
      for (var r = t instanceof Element ? t : null; r != null && r !== n; ) {
        var a = e.get(r);
        if (a != null) return o("WAWebMsgCollection").MsgCollection.get(a);
        r = r.parentElement;
      }
      return null;
    }
    ((l.registerAlbumMediaCell = s), (l.getAlbumMediaMsgAt = u));
  },
  98,
);
