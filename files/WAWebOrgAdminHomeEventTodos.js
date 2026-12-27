__d(
  "WAWebOrgAdminHomeEventTodos",
  ["fbt", "WDSIconIcEvent.react", "react"],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e, t, n) {
      if (t == null || n == null) return [];
      var o = t.daysLeft,
        a = t.event,
        i = t.noResponse;
      return [
        {
          Icon: r("WDSIconIcEvent.react"),
          actionLabel: s._(/*BTDS*/ ""),
          body: m(o),
          ids: [d(e, a.id)],
          kind: "event_unanswered",
          onPress: function () {
            return n(a.id);
          },
          title: s._(/*BTDS*/ "", [
            s._plural(i, "people count"),
            s._param("event name", u.jsx("bdi", { children: a.name })),
          ]),
        },
      ];
    }
    function d(e, t) {
      return e + ":event_unanswered:" + t;
    }
    function m(e) {
      return (function (e) {
        if (e === 0) return s._(/*BTDS*/ "");
        if (e === 1) return s._(/*BTDS*/ "");
        {
          var t = e;
          return s._(/*BTDS*/ "", [s._plural(t, "days left")]);
        }
      })(e);
    }
    ((l.getUnansweredEventTodos = c), (l.getUnansweredEventTodoID = d));
  },
  226,
);
