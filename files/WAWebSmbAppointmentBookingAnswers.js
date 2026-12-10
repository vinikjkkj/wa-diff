__d(
  "WAWebSmbAppointmentBookingAnswers",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      var t = l(e),
        n = new Map();
      for (var r of Object.keys(t)) {
        var o = r.trim(),
          a = s(t[r]);
        o !== "" && a !== "" && !n.has(o) && n.set(o, a);
      }
      return Array.from(n, function (e) {
        var t = e[0],
          n = e[1];
        return { label: t, value: n };
      });
    }
    function l(e) {
      if (e == null || e === "") return {};
      try {
        var t = JSON.parse(e);
        return t != null && typeof t == "object" && !Array.isArray(t) ? t : {};
      } catch (e) {
        return {};
      }
    }
    function s(e) {
      return typeof e == "string"
        ? e.trim()
        : typeof e == "number" || typeof e == "boolean"
          ? String(e)
          : "";
    }
    i.parseSmbAppointmentBookingAnswers = e;
  },
  66,
);
