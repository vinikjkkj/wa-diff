__d(
  "WAWebContactsAndGroupsTodoOrder",
  [
    "WAWebContactsAndGroupsActivityV11Gating",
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
      var t,
        n = o("WAWebContactsAndGroupsActivityV11Gating").isActivityV11Shown()
          ? "v11"
          : s;
      if (!o("WAWebContactsAndGroupsSampleData").isSampleDataOn()) return n;
      var a = r("WAWebUserPrefsStore").getUser(e);
      return (t = o("WAWebContactsAndGroupsTodoKinds").TODO_ORDERS.find(
        function (e) {
          return e === a;
        },
      )) != null
        ? t
        : n;
    }
    function d(t) {
      o("WAWebContactsAndGroupsSampleData").isSampleDataAllowed() &&
        (r("WAWebUserPrefsStore").setUser(e, t), u.trigger("change"));
    }
    ((l.todoOrderChanges = u), (l.getTodoOrder = c), (l.chooseTodoOrder = d));
  },
  98,
);
