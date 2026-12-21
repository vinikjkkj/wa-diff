__d(
  "WAWebContactsAndGroupsSharedListeners",
  ["WAWebUIListener"],
  function (t, n, r, o, a, i, l) {
    var e = new WeakMap();
    function s(t, n, r) {
      var o,
        a,
        i = (o = e.get(t)) != null ? o : new Map();
      e.set(t, i);
      var l = (a = i.get(n)) != null ? a : u(t, n, i);
      return (
        l.subscribers.add(r),
        function () {
          (l.subscribers.delete(r),
            l.subscribers.size === 0 &&
              i.get(n) === l &&
              (l.listener.disengage(), i.delete(n)));
        }
      );
    }
    function u(e, t, n) {
      var r = new Set(),
        a = new (o("WAWebUIListener").Listener)(e, t, function () {
          r.forEach(function (e) {
            return e();
          });
        });
      a.engage();
      var i = { listener: a, subscribers: r };
      return (n.set(t, i), i);
    }
    l.subscribeToSharedEvents = s;
  },
  98,
);
