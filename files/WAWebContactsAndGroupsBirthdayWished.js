__d(
  "WAWebContactsAndGroupsBirthdayWished",
  ["WAWebContactsAndGroupsTodoHiddenItems"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return (
        "birthday-wish:" +
        e.toString() +
        ":" +
        t.getFullYear() +
        "-" +
        (t.getMonth() + 1) +
        "-" +
        t.getDate()
      );
    }
    function s(e, t, n) {
      o("WAWebContactsAndGroupsTodoHiddenItems").hideTodoItems(
        [e].concat(
          t.map(function (t) {
            return d(e, t);
          }),
        ),
        n,
      );
    }
    function u(e, t, n) {
      return o("WAWebContactsAndGroupsTodoHiddenItems").isTodoItemHidden(
        e,
        t,
        n,
      );
    }
    function c(e, t, n, r) {
      return n.filter(function (n) {
        return o("WAWebContactsAndGroupsTodoHiddenItems").isTodoItemHidden(
          e,
          d(t, n),
          r,
        );
      });
    }
    function d(e, t) {
      return e + ":" + t.toString();
    }
    ((l.getBirthdayWishKey = e),
      (l.markBirthdayWished = s),
      (l.isBirthdayWished = u),
      (l.getGroupsWished = c));
  },
  98,
);
