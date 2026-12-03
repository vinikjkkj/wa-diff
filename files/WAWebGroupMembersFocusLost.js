__d(
  "WAWebGroupMembersFocusLost",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      var t = document.activeElement;
      return (
        t == null ||
        t === document.body ||
        t.closest("[hidden]") != null ||
        (e != null && t.contains(e))
      );
    }
    i.isGroupMembersFocusLost = e;
  },
  66,
);
