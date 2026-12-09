__d(
  "WAWebContactsAndGroupsRowKeys",
  [],
  function (t, n, r, o, a, i) {
    var e =
        'a, button, input, [role="button"], [role="checkbox"], [role="link"], [role="menuitem"]',
      l = "[data-presses-row]";
    function s(e, t, n) {
      var r = e.target === e.currentTarget || e.target === t,
        o = e.key === " " || e.key === "Enter";
      n != null &&
        r &&
        o &&
        (e.preventDefault(), e.stopPropagation(), e.repeat || n(!1));
    }
    function u(e, t) {
      var n = e.key === " " || e.key === "Enter";
      e.target === e.currentTarget &&
        n &&
        (e.preventDefault(), e.repeat || t == null || t.click());
    }
    function c(e, t, n) {
      g(e) && (n != null ? n(e.shiftKey) : t == null || t.click());
    }
    function d(e, t) {
      var n = t != null && e.shiftKey;
      if ((n || e.detail > 1) && g(e)) {
        if ((e.preventDefault(), n)) {
          var r;
          (r = e.currentTarget.ownerDocument.getSelection()) == null ||
            r.removeAllRanges();
        }
        e.currentTarget.focus({ preventScroll: !0 });
      }
    }
    function m(e, t) {
      !p(e) && f(e, t) && e.stopPropagation();
    }
    function p(e) {
      var t = e.currentTarget;
      return (
        e.detail === 0 ||
        (e.detail === 1 && !(t instanceof HTMLElement && _(t)))
      );
    }
    function _(e) {
      var t = e.ownerDocument.getSelection();
      return (
        t != null &&
        !t.isCollapsed &&
        (e.contains(t.anchorNode) || e.contains(t.focusNode))
      );
    }
    function f(e, t) {
      var n = e.target;
      return (
        (n instanceof Node && (t == null ? void 0 : t.contains(n)) === !0) ||
        g(e)
      );
    }
    function g(t) {
      var n = t.currentTarget,
        r = t.target;
      if (!(r instanceof Element) || !n.contains(r)) return !1;
      var o = r.closest(e);
      return o == null || !n.contains(o) || o.closest(l) != null;
    }
    function h(e, t) {
      return e != null ? null : t;
    }
    ((i.toggleRowOnPressKey = s),
      (i.pressRowOnPressKey = u),
      (i.pressRowOnClick = c),
      (i.keepRowTextUnselected = d),
      (i.keepRowPressesToPlainClicks = m),
      (i.isPlainClick = p),
      (i.getRowOpenPress = h));
  },
  66,
);
