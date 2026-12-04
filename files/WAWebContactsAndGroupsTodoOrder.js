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
      s = new (r("WAWebEventEmitter"))();
    function u() {
      var t;
      if (!o("WAWebContactsAndGroupsSampleData").isSampleDataOn())
        return "current";
      var n = r("WAWebUserPrefsStore").getUser(e);
      return (t = o("WAWebContactsAndGroupsTodoKinds").TODO_ORDERS.find(
        function (e) {
          return e === n;
        },
      )) != null
        ? t
        : "current";
    }
    function c(t) {
      o("WAWebContactsAndGroupsSampleData").isSampleDataAllowed() &&
        (r("WAWebUserPrefsStore").setUser(e, t), s.trigger("change"));
    }
    ((l.todoOrderChanges = s), (l.getTodoOrder = u), (l.chooseTodoOrder = c));
  },
  98,
);
