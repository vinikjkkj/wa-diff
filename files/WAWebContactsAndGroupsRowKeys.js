__d(
  "WAWebContactsAndGroupsRowKeys",
  [],
  function (t, n, r, o, a, i) {
    var e =
        'a, button, input, [role="button"], [role="checkbox"], [role="link"], [role="menuitem"]',
      l = "[data-presses-row]",
      s =
        'a[href], button, input[type="checkbox"], input[type="radio"], [role="button"], [role="checkbox"], [role="link"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="radio"], [role="row"], [role="switch"], [role="tab"]';
    function u(e) {
      var t = e.target;
      e.repeat &&
        (e.key === "Enter" || e.key === " ") &&
        t instanceof Element &&
        t.matches(s) &&
        (e.preventDefault(), e.stopPropagation());
    }
    function c(e, t, n) {
      var r = e.target === e.currentTarget || e.target === t,
        o = e.key === " " || e.key === "Enter";
      n != null &&
        r &&
        o &&
        (e.preventDefault(), e.stopPropagation(), e.repeat || n(!1));
    }
    function d(e, t) {
      var n = e.key === " " || e.key === "Enter";
      e.target === e.currentTarget &&
        n &&
        (e.preventDefault(), e.repeat || t == null || t.click());
    }
    function m(e, t, n) {
      y(e) && (n != null ? n(e.shiftKey) : t == null || t.click());
    }
    function p(e, t) {
      var n = t != null && e.shiftKey;
      if ((n || e.detail > 1) && y(e)) {
        if ((e.preventDefault(), n)) {
          var r;
          (r = e.currentTarget.ownerDocument.getSelection()) == null ||
            r.removeAllRanges();
        }
        e.currentTarget.focus({ preventScroll: !0 });
      }
    }
    function _(e, t) {
      !f(e) && h(e, t) && e.stopPropagation();
    }
    function f(e) {
      var t = e.currentTarget;
      return (
        e.detail === 0 ||
        (e.detail === 1 && !(t instanceof HTMLElement && g(t)))
      );
    }
    function g(e) {
      var t = e.ownerDocument.getSelection();
      return (
        t != null &&
        !t.isCollapsed &&
        (e.contains(t.anchorNode) || e.contains(t.focusNode))
      );
    }
    function h(e, t) {
      var n = e.target;
      return (
        (n instanceof Node && (t == null ? void 0 : t.contains(n)) === !0) ||
        y(e)
      );
    }
    function y(t) {
      var n = t.currentTarget,
        r = t.target;
      if (!(r instanceof Element) || !n.contains(r)) return !1;
      var o = r.closest(e);
      return o == null || !n.contains(o) || o.closest(l) != null;
    }
    function C(e, t) {
      return e != null ? null : t;
    }
    ((i.ignoreHeldPressKey = u),
      (i.toggleRowOnPressKey = c),
      (i.pressRowOnPressKey = d),
      (i.pressRowOnClick = m),
      (i.keepRowTextUnselected = p),
      (i.keepRowPressesToPlainClicks = _),
      (i.isPlainClick = f),
      (i.getRowOpenPress = C));
  },
  66,
);
