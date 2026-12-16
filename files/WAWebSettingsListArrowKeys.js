__d(
  "WAWebSettingsListArrowKeys",
  [],
  function (t, n, r, o, a, i) {
    var e = '[data-testid="menu-controller-focus-receiver"]',
      l = [
        '[role="option"]',
        '[data-settings-list-grid] [role="row"][tabindex="0"]',
        '[data-settings-list-grid] [role="switch"]:not([disabled])',
        '[data-settings-list-grid] button[aria-haspopup="menu"]',
      ].join(", ");
    function s(t) {
      if (
        !(
          (t.key !== "ArrowDown" && t.key !== "ArrowUp") ||
          t.altKey ||
          t.ctrlKey ||
          t.metaKey ||
          t.shiftKey
        )
      ) {
        var n = t.target;
        if (n instanceof HTMLElement) {
          var r = t.key === "ArrowDown",
            o = Array.from(t.currentTarget.querySelectorAll(l)),
            a,
            i = o.indexOf(n);
          if (i !== -1) a = i + (r ? 1 : -1);
          else if (n.matches(e)) {
            var s = n.getAttribute("aria-activedescendant"),
              u =
                s != null
                  ? o.findIndex(function (e) {
                      return e.id === s;
                    })
                  : -1;
            if (u !== -1) a = u + (r ? 1 : -1);
            else {
              var c = o.findIndex(function (e) {
                  return (
                    n.contains(e) ||
                    n.compareDocumentPosition(e) ===
                      Node.DOCUMENT_POSITION_FOLLOWING
                  );
                }),
                d = c === -1 ? o.length : c;
              a = r ? d : d - 1;
            }
          } else return;
          if ((t.preventDefault(), t.stopPropagation(), o.length !== 0)) {
            var m = o[(a + o.length) % o.length];
            m instanceof HTMLElement && m.focus();
          }
        }
      }
    }
    i.handleSettingsListArrowKeys = s;
  },
  66,
);
