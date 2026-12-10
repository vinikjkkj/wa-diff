__d(
  "WAWebSmbAppointmentCollection",
  ["WAWebBaseCollection", "WAWebSmbAppointmentModel"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return e.startTimeSec !== t.startTimeSec
        ? e.startTimeSec - t.startTimeSec
        : e.id === t.id
          ? 0
          : e.id < t.id
            ? -1
            : 1;
    }
    var s = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(o("WAWebBaseCollection").BaseCollection);
    ((s.model = r("WAWebSmbAppointmentModel")), (s.comparator = e));
    var u = new s(),
      c = new s();
    ((l.SmbAppointmentCollection = u), (l.SmbAppointmentRequestCollection = c));
  },
  98,
);
