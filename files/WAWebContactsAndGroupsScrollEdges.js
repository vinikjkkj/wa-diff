__d(
  "WAWebContactsAndGroupsScrollEdges",
  [],
  function (t, n, r, o, a, i) {
    var e = { atEnd: !1, atStart: !1 },
      l = 1;
    function s(e, t) {
      var n = Math.abs(e.scrollLeft),
        r = n > l,
        o = e.scrollWidth - e.clientWidth - n > l;
      return r === t.atStart && o === t.atEnd ? t : { atEnd: o, atStart: r };
    }
    function u(e) {
      return e !== "touch" && e !== "pen";
    }
    var c = ["click", "contextmenu", "keydown", "pointercancel"];
    function d(e, t) {
      var n = e.ownerDocument;
      return (
        c.forEach(function (e) {
          return n.addEventListener(e, t, !0);
        }),
        function () {
          return c.forEach(function (e) {
            return n.removeEventListener(e, t, !0);
          });
        }
      );
    }
    ((i.NO_HIDDEN_EDGES = e),
      (i.getHiddenEdges = s),
      (i.endsPressOnPointerUp = u),
      (i.listenForPressEnd = d));
  },
  66,
);
