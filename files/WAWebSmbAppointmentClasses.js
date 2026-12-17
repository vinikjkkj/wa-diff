__d(
  "WAWebSmbAppointmentClasses",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      var n,
        r = e.capacity,
        o = e.kind,
        a = e.participants,
        i = e.status;
      return o !== "BOOKING" || a == null
        ? !1
        : ((n = t != null ? t : r) != null ? n : 0) > 1 ||
            s(a, ["REQUESTED", "CONFIRMED"]) > 1 ||
            (i === "CANCELED" && s(a, ["CANCELED"]) > 1);
    }
    function l(e) {
      var t,
        n = e.status === "CANCELED" ? "CANCELED" : "CONFIRMED";
      return ((t = e.participants) != null ? t : []).filter(function (e) {
        var t = e.status;
        return t === n;
      });
    }
    function s(e, t) {
      return e.filter(function (e) {
        var n = e.status;
        return t.includes(n);
      }).length;
    }
    ((i.isSmbAppointmentClass = e), (i.getShownSmbAppointmentParticipants = l));
  },
  66,
);
