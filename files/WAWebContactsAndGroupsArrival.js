__d(
  "WAWebContactsAndGroupsArrival",
  ["react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useMemo,
      d = u.useRef,
      m = u.useState,
      p = null,
      _ = s.createContext(null);
    function f(e) {
      var t = m(!1),
        n = t[0],
        r = t[1],
        o = d(!1);
      return c(
        function () {
          return e == null
            ? null
            : {
                chatId: e,
                claimScroll: function () {
                  var e = !o.current;
                  return ((o.current = !0), e);
                },
                isReviewed: n,
                markReviewed: function () {
                  return r(!0);
                },
              };
        },
        [e, n],
      );
    }
    var g = s.createContext(!1);
    function h(e) {
      p = e;
    }
    function y() {
      return p;
    }
    function C() {
      p = null;
    }
    ((l.ContactsAndGroupsArrivalContext = _),
      (l.useWAWebContactsAndGroupsArrival = f),
      (l.ContactsAndGroupsTodoItemHighlightContext = g),
      (l.noteJoinRequestsArrival = h),
      (l.peekJoinRequestsArrival = y),
      (l.clearJoinRequestsArrival = C));
  },
  98,
);
