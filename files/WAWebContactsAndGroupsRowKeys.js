__d(
  "WAWebContactsAndGroupsRowKeys",
  [],
  function (t, n, r, o, a, i) {
    var e =
      'a, button, input, [role="button"], [role="checkbox"], [role="link"], [role="menuitem"]';
    function l(e, t, n) {
      var r = e.target === e.currentTarget || e.target === t,
        o = e.key === " " || e.key === "Enter";
      n != null &&
        r &&
        o &&
        (e.preventDefault(), e.stopPropagation(), e.repeat || n(!1));
    }
    function s(e, t) {
      t != null && c(e) && t(e.shiftKey);
    }
    function u(e, t) {
      t != null &&
        e.shiftKey &&
        c(e) &&
        (e.preventDefault(), e.currentTarget.focus({ preventScroll: !0 }));
    }
    function c(t) {
      var n = t.currentTarget,
        r = t.target;
      if (!(r instanceof Element) || !n.contains(r)) return !1;
      var o = r.closest(e);
      return o == null || !n.contains(o);
    }
    function d(e, t) {
      return e != null ? null : t;
    }
    ((i.toggleRowOnPressKey = l),
      (i.toggleRowOnClick = s),
      (i.keepRowTextUnselectedOnShiftPress = u),
      (i.getRowOpenPress = d));
  },
  66,
);
