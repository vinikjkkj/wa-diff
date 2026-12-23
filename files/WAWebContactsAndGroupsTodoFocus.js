__d(
  "WAWebContactsAndGroupsTodoFocus",
  ["WAWebContactsAndGroupsFocus"],
  function (t, n, r, o, a, i, l) {
    var e = '[role="listitem"]',
      s = '[role="list"]',
      u = ':scope > [role="listitem"], :scope > * > [role="listitem"]',
      c = "[data-todo-decisions]",
      d = "aside",
      m = "[data-todo-caught-up-heading]";
    function p(t) {
      var n,
        r,
        a = document.activeElement,
        i = t == null ? void 0 : t.closest(e);
      if (
        t == null ||
        i == null ||
        !(a instanceof HTMLElement) ||
        !t.contains(a)
      )
        return null;
      var l = o("WAWebContactsAndGroupsFocus").getButtons(t).indexOf(a),
        m = Array.from(
          (n = (r = i.closest(s)) == null ? void 0 : r.querySelectorAll(u)) !=
            null
            ? n
            : [],
        ),
        p = m.indexOf(i),
        _ = o("WAWebContactsAndGroupsFocus")
          .getItemsAfterThenBefore(m, p)
          .map(function (e) {
            var t = e.querySelector(c);
            return t != null
              ? o("WAWebContactsAndGroupsFocus").getButtons(t)[l]
              : null;
          })
          .find(function (e) {
            return e != null;
          }),
        f = _ != null ? _ : i.closest(d);
      return (f == null || f.focus(), { buttonIndex: l, movedTo: f });
    }
    function _(e, t) {
      var n,
        r = document.activeElement;
      e == null ||
        t == null ||
        (r !== e.movedTo && !o("WAWebContactsAndGroupsFocus").isFocusLost()) ||
        (n = o("WAWebContactsAndGroupsFocus").getButtons(t)[e.buttonIndex]) ==
          null ||
        n.focus();
    }
    function f(e) {
      var t, n;
      (t = (n = e == null ? void 0 : e.querySelector(m)) != null ? n : e) ==
        null || t.focus();
    }
    function g(e) {
      return e instanceof HTMLElement && e.matches(m);
    }
    ((l.moveFocusOffTodoItem = p),
      (l.takeBackTodoFocus = _),
      (l.focusTodoPanelOrCaughtUp = f),
      (l.isTodoCaughtUpHeading = g));
  },
  98,
);
