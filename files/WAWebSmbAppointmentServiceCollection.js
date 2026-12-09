__d(
  "WAWebSmbAppointmentServiceCollection",
  ["WAWebBaseCollection", "WAWebSmbAppointmentServiceModel"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return e.title === t.title ? 0 : e.title < t.title ? -1 : 1;
    }
    var s = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(o("WAWebBaseCollection").BaseCollection);
    ((s.model = r("WAWebSmbAppointmentServiceModel")), (s.comparator = e));
    var u = new s();
    l.SmbAppointmentServiceCollection = u;
  },
  98,
);
