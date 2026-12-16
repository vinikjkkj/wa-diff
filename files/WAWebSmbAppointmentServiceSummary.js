__d(
  "WAWebSmbAppointmentServiceSummary",
  ["fbt", "WAWeb-moment", "WAWebFbtIntlList", "WAWebL10N"],
  function (t, n, r, o, a, i, l, s) {
    var e = "Etc/";
    function u(e) {
      var t = [c(e.durationMinutes)],
        n = e.locationTypes.map(d).filter(Boolean);
      n.length > 0 && t.push(r("WAWebFbtIntlList")(n, "NONE", "COMMA"));
      var o = f(e.availability);
      return (
        o != null && t.push(o),
        t.reduce(function (e, t) {
          return s._(/*BTDS*/ "", [
            s._param("earlier details", e),
            s._param("next detail", t),
          ]);
        })
      );
    }
    function c(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "minutes")]);
    }
    function d(e) {
      return e === "IN_PERSON"
        ? s._(/*BTDS*/ "")
        : e === "PHONE_CALL"
          ? s._(/*BTDS*/ "")
          : e === "VIDEO_CALL"
            ? s._(/*BTDS*/ "")
            : e === "CUSTOM_LOCATION"
              ? s._(/*BTDS*/ "")
              : null;
    }
    function m(e) {
      var t,
        n = _(e);
      if (!p(e)) return n != null ? n : e;
      var r = ((t = e.split("/").pop()) != null ? t : e).replaceAll("_", " ");
      return n == null
        ? r
        : s._(/*BTDS*/ "", [s._param("place", r), s._param("offset", n)]);
    }
    function p(t) {
      return t.includes("/") && !t.startsWith(e);
    }
    function _(e) {
      try {
        var t;
        return (t = new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
          timeZone: e,
          timeZoneName: "shortOffset",
        })
          .formatToParts(new Date())
          .find(function (e) {
            return e.type === "timeZoneName";
          })) == null
          ? void 0
          : t.value;
      } catch (e) {
        return null;
      }
    }
    function f(e) {
      for (
        var t = new Set(
            e.map(function (e) {
              return e.dayOfWeek;
            }),
          ),
          n = [],
          o = null,
          a = 1;
        a <= 8;
        a++
      )
        t.has(a) && o == null
          ? (o = a)
          : !t.has(a) && o != null && (n.push(g(o, a - 1)), (o = null));
      return n.length === 0 ? null : r("WAWebFbtIntlList")(n, "NONE", "COMMA");
    }
    function g(e, t) {
      return e === t
        ? h(e)
        : s._(/*BTDS*/ "", [
            s._param("first day", h(e)),
            s._param("last day", h(t)),
          ]);
    }
    function h(e) {
      return r("WAWeb-moment")().isoWeekday(e).format("ddd");
    }
    ((l.getServiceSummary = u),
      (l.getShortLengthText = c),
      (l.getLocationTypeText = d),
      (l.getTimezoneLabel = m),
      (l.getDayRunText = g));
  },
  226,
);
