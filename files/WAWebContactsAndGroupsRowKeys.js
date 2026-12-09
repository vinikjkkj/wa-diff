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
      var n = e.key === " " || e.key === "Enter";
      e.target === e.currentTarget &&
        n &&
        (e.preventDefault(), e.repeat || t == null || t.click());
    }
    function u(e, t, n) {
      _(e) && (n != null ? n(e.shiftKey) : t == null || t.click());
    }
    function c(e, t) {
      var n = t != null && e.shiftKey;
      if ((n || e.detail > 1) && _(e)) {
        if ((e.preventDefault(), n)) {
          var r;
          (r = e.currentTarget.ownerDocument.getSelection()) == null ||
            r.removeAllRanges();
        }
        e.currentTarget.focus({ preventScroll: !0 });
      }
    }
    function d(e, t) {
      var n = e.detail === 0 || (e.detail === 1 && !m(e.currentTarget));
      !n && p(e, t) && e.stopPropagation();
    }
    function m(e) {
      var t = e.ownerDocument.getSelection();
      return (
        t != null &&
        !t.isCollapsed &&
        (e.contains(t.anchorNode) || e.contains(t.focusNode))
      );
    }
    function p(e, t) {
      var n = e.target;
      return (
        (n instanceof Node && (t == null ? void 0 : t.contains(n)) === !0) ||
        _(e)
      );
    }
    function _(t) {
      var n = t.currentTarget,
        r = t.target;
      if (!(r instanceof Element) || !n.contains(r)) return !1;
      var o = r.closest(e);
      return o == null || !n.contains(o);
    }
    function f(e, t) {
      return e != null ? null : t;
    }
    ((i.toggleRowOnPressKey = l),
      (i.pressRowOnPressKey = s),
      (i.pressRowOnClick = u),
      (i.keepRowTextUnselected = c),
      (i.keepRowPressesToPlainClicks = d),
      (i.getRowOpenPress = f));
  },
  66,
);
