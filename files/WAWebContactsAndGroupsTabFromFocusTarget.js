__d(
  "WAWebContactsAndGroupsTabFromFocusTarget",
  ["WAWebKeyboardConstants", "WAWebKeyboardTabUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t, n;
      if (
        !(
          e.key !== o("WAWebKeyboardConstants").KEYBOARD_EVENT_KEY_VALUE.TAB ||
          e.altKey ||
          e.ctrlKey ||
          e.metaKey
        )
      ) {
        var r = e.currentTarget,
          a = r.ownerDocument.activeElement;
        if (!(!(a instanceof HTMLElement) || !r.contains(a))) {
          var i = o("WAWebKeyboardTabUtils").getTabbableElements(
            r,
            o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
          );
          if (
            !i.some(function (e) {
              return e === a || e.contains(a);
            })
          ) {
            var l = e.shiftKey
              ? (t = u(i, a)) != null
                ? t
                : i[i.length - 1]
              : (n = s(i, a)) != null
                ? n
                : i[0];
            l != null && (e.preventDefault(), e.stopPropagation(), l.focus());
          }
        }
      }
    }
    function s(e, t) {
      return e.find(function (e) {
        return (
          t.contains(e) ||
          t.compareDocumentPosition(e) === Node.DOCUMENT_POSITION_FOLLOWING
        );
      });
    }
    function u(e, t) {
      for (var n = e.length - 1; n >= 0; n--)
        if (
          t.compareDocumentPosition(e[n]) === Node.DOCUMENT_POSITION_PRECEDING
        )
          return e[n];
      return null;
    }
    l.moveTabFromUnlistedFocus = e;
  },
  98,
);
