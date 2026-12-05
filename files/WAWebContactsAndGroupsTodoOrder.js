__d(
  "WAWebContactsAndGroupsTodoOrder",
  [
    "WAWebContactsAndGroupsSampleData",
    "WAWebContactsAndGroupsTodoKinds",
    "WAWebEventEmitter",
    "WAWebUserPrefsStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "WAContactsAndGroupsTodoOrder",
      s = "previewByType",
      u = new (r("WAWebEventEmitter"))();
    function c() {
      var t;
      if (!o("WAWebContactsAndGroupsSampleData").isSampleDataOn()) return s;
      var n = r("WAWebUserPrefsStore").getUser(e);
      return (t = o("WAWebContactsAndGroupsTodoKinds").TODO_ORDERS.find(
        function (e) {
          return e === n;
        },
      )) != null
        ? t
        : s;
    }
    function d(t) {
      o("WAWebContactsAndGroupsSampleData").isSampleDataAllowed() &&
        (r("WAWebUserPrefsStore").setUser(e, t), u.trigger("change"));
    }
    ((l.todoOrderChanges = u), (l.getTodoOrder = c), (l.chooseTodoOrder = d));
  },
  98,
);
