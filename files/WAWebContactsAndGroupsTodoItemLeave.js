__d(
  "WAWebContactsAndGroupsTodoItemLeave",
  ["react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = 500,
      c = s.createContext(null);
    function d(e) {
      e != null && (e.current = Date.now());
    }
    function m(e) {
      return e != null && Date.now() - e.current < u;
    }
    ((l.ContactsAndGroupsTodoItemLeaveContext = c),
      (l.noteTodoItemLeft = d),
      (l.isTodoSettling = m));
  },
  98,
);
