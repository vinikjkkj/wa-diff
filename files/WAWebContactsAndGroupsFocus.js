__d(
  "WAWebContactsAndGroupsFocus",
  [],
  function (t, n, r, o, a, i) {
    var e = 3e3;
    function l() {
      var e = document,
        t = e.activeElement;
      return t == null || t === document.body || t.closest("[inert]") != null;
    }
    var s =
      'a[href], button, input:not([type="hidden"]), select, textarea, [tabindex]';
    function u(e) {
      var t,
        n =
          (t = e.parentElement) == null ? void 0 : t.closest('[tabindex="-1"]');
      if (n == null) return null;
      var r = Array.from(n.querySelectorAll(s)).find(function (t) {
        return (
          e.compareDocumentPosition(t) === Node.DOCUMENT_POSITION_FOLLOWING &&
          c(t)
        );
      });
      return r != null ? r : n;
    }
    function c(e) {
      return (
        e.tabIndex >= 0 &&
        !e.matches(":disabled") &&
        e.closest('[hidden], [inert], [aria-hidden="true"]') == null
      );
    }
    function d(e) {
      return Array.from(e.querySelectorAll("button"));
    }
    function m(e, t) {
      return [].concat(e.slice(t + 1), e.slice(0, t).reverse());
    }
    ((i.PENDING_FOCUS_MS = e),
      (i.isFocusLost = l),
      (i.getFocusTargetPast = u),
      (i.getButtons = d),
      (i.getItemsAfterThenBefore = m));
  },
  66,
);
