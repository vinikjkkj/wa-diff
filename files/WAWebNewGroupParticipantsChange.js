__d(
  "WAWebNewGroupParticipantsChange",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t, n) {
      if (n > 0 || t.length !== e.length) return !0;
      var r = new Set(
        e.map(function (e) {
          return e.id.toString();
        }),
      );
      return t.some(function (e) {
        return !r.has(e.id.toString());
      });
    }
    i.hasNewGroupParticipantsChanged = e;
  },
  66,
);
