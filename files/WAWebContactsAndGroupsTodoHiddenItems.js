__d(
  "WAWebContactsAndGroupsTodoHiddenItems",
  [
    "WAHashStringToNumber",
    "WAWebContactsAndGroupsSampleData",
    "WAWebContactsAndGroupsThisWeek",
    "WAWebEventEmitter",
    "WAWebUserPrefsStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "WAContactsAndGroupsHiddenTodoItems",
      s = new (r("WAWebEventEmitter"))(),
      u = { items: new Map(), session: -1 };
    function c() {
      return o("WAWebContactsAndGroupsSampleData").isSampleDataOn() ? _() : f();
    }
    function d(e, t, n, r) {
      var o = e.get(g(t));
      return o != null && h(o, n) && (r == null || r <= o);
    }
    function m(e, t) {
      var n = o("WAWebContactsAndGroupsSampleData").isSampleDataOn(),
        r = e.map(g);
      return (
        p(n, t, function (e) {
          r.forEach(function (n) {
            return e.set(n, t);
          });
        }),
        function () {
          return p(n, t, function (e) {
            r.forEach(function (t) {
              return e.delete(t);
            });
          });
        }
      );
    }
    function p(t, n, o) {
      var a = new Map(t ? _() : f());
      (o(a),
        t
          ? (u = { items: a, session: u.session })
          : r("WAWebUserPrefsStore").setUser(
              e,
              Object.fromEntries(
                Array.from(a).filter(function (e) {
                  var t = e[1];
                  return h(t, n);
                }),
              ),
            ),
        s.trigger("change"));
    }
    function _() {
      var e = o("WAWebContactsAndGroupsSampleData").getSampleDataSession();
      return (
        u.session !== e && (u = { items: new Map(), session: e }),
        u.items
      );
    }
    function f() {
      var t = r("WAWebUserPrefsStore").getUser(e),
        n = new Map();
      return (
        t == null ||
          typeof t != "object" ||
          Object.entries(t).forEach(function (e) {
            var t = e[0],
              r = e[1];
            typeof r == "number" && n.set(t, r);
          }),
        n
      );
    }
    function g(e) {
      return String(o("WAHashStringToNumber").hashStringToNumber(e));
    }
    function h(e, t) {
      return t - e < o("WAWebContactsAndGroupsThisWeek").THIS_WEEK_IN_SECONDS;
    }
    ((l.hiddenTodoItemsChanges = s),
      (l.getHiddenTodoItems = c),
      (l.isTodoItemHidden = d),
      (l.hideTodoItems = m));
  },
  98,
);
