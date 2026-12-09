__d(
  "WAWebContactsAndGroupsRowCheckboxFocus",
  [],
  function (t, n, r, o, a, i) {
    var e = 1,
      l =
        '[role="row"]:not([aria-rowindex="' + e + '"]) input[type="checkbox"]';
    function s(e) {
      var t;
      if (e != null) {
        var n = null;
        for (var r of e.querySelectorAll(l))
          if (r instanceof HTMLElement) {
            if (u(r)) {
              r.focus({ preventScroll: !0 });
              return;
            }
            n != null || (n = r);
          }
        (t = n) == null || t.focus({ preventScroll: !0 });
      }
    }
    function u(t) {
      var n,
        r,
        o = t.getBoundingClientRect(),
        a = o.bottom,
        i = o.top,
        l =
          (n =
            (r = t.closest('[role="table"]')) == null ||
            (r = r.querySelector('[role="row"][aria-rowindex="' + e + '"]')) ==
              null
              ? void 0
              : r.getBoundingClientRect().bottom) != null
            ? n
            : 0;
      return i >= l && a <= window.innerHeight;
    }
    i.focusFirstRowCheckbox = s;
  },
  66,
);
