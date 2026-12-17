__d(
  "WAWebSmbAppointmentServiceDetailsText",
  [
    "fbt",
    "WAWebFbtIntlList",
    "WAWebSmbAppointmentServiceSummary",
    "WAWebSmbUtilsTimeUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = [
        "PURPLE",
        "SKY_BLUE",
        "GREEN",
        "YELLOW",
        "ORANGE",
        "PINK",
        "COOL_GRAY",
        "COBALT",
        "TEAL",
        "RED",
        "CREAM",
        "BLUE",
        "BROWN",
      ],
      u = ["phone_number", "name", "email", "address"],
      c = 60,
      d = 1440,
      m = 1,
      p = 7;
    function _(t) {
      var n = e.find(function (e) {
        return e === t;
      });
      return n == null
        ? null
        : s._(/*BTDS*/ "", [
            s._enum(n, {
              PURPLE: "Purple",
              SKY_BLUE: "Sky blue",
              GREEN: "Green",
              YELLOW: "Yellow",
              ORANGE: "Orange",
              PINK: "Pink",
              COOL_GRAY: "Cool gray",
              COBALT: "Cobalt",
              TEAL: "Teal",
              RED: "Red",
              CREAM: "Sand",
              BLUE: "Blue",
              BROWN: "Brown",
            }),
          ]);
    }
    function f(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function g(e) {
      return e == null ? null : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function h(e) {
      var t,
        n,
        a = e.locationTypes,
        i = a
          .map(o("WAWebSmbAppointmentServiceSummary").getLocationTypeText)
          .filter(Boolean),
        l = i.length > 0 ? [r("WAWebFbtIntlList")(i, "NONE", "COMMA")] : [],
        s = (t = e.location) == null ? void 0 : t.trim();
      a.includes("IN_PERSON") && s != null && s !== "" && l.push(s);
      var u = (n = e.customLocationText) == null ? void 0 : n.trim();
      return (
        a.includes("CUSTOM_LOCATION") && u != null && u !== "" && l.push(u),
        l.length > 0 ? I(l) : null
      );
    }
    function y(e) {
      var t = [];
      return (
        e.acceptMode === "MANUAL" && t.push(s._(/*BTDS*/ "")),
        t.push(S(e.minNoticeMinutes)),
        t.push(s._(/*BTDS*/ "", [s._plural(e.maxAdvanceDays, "number")])),
        I(t)
      );
    }
    function C(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function b(e) {
      var t = e.filter(function (e) {
          return e.isEnabled;
        }),
        n = u
          .filter(function (e) {
            return t.some(function (t) {
              return t.key === e;
            });
          })
          .map(R),
        o = t.filter(function (e) {
          return !u.some(function (t) {
            return t === e.key;
          });
        }).length;
      return (
        o > 0 && n.push(s._(/*BTDS*/ "", [s._plural(o, "number")])),
        n.length > 0 ? r("WAWebFbtIntlList")(n, "NONE", "COMMA") : null
      );
    }
    function v(e) {
      var t = L(e);
      return t.length === 0
        ? null
        : I(
            t.map(function (e) {
              return s._(/*BTDS*/ "", [
                s._param(
                  "days",
                  o("WAWebSmbAppointmentServiceSummary").getDayRunText(
                    e.firstDay,
                    e.lastDay,
                  ),
                ),
                s._param(
                  "hours",
                  r("WAWebFbtIntlList")(e.windows.map(k), "NONE", "COMMA"),
                ),
              ]);
            }),
          );
    }
    function S(e) {
      return e === 0
        ? s._(/*BTDS*/ "")
        : e % d === 0
          ? s._(/*BTDS*/ "", [s._plural(e / d, "number")])
          : e % c === 0
            ? s._(/*BTDS*/ "", [s._plural(e / c, "number")])
            : C(e);
    }
    function R(e) {
      return s._(/*BTDS*/ "", [
        s._enum(e, {
          phone_number: "Phone number",
          name: "Name",
          email: "Email",
          address: "Address",
        }),
      ]);
    }
    function L(e) {
      for (
        var t = [],
          n = function (r) {
            var n = e
              .filter(function (e) {
                return e.dayOfWeek === r;
              })
              .sort(function (e, t) {
                return e.startTimeInMin - t.startTimeInMin;
              });
            if (n.length === 0) return 1;
            var o = t[t.length - 1];
            (o == null ? void 0 : o.lastDay) === r - 1 && E(o.windows, n)
              ? (o.lastDay = r)
              : t.push({ firstDay: r, lastDay: r, windows: n });
          },
          r = m;
        r <= p;
        r++
      )
        n(r);
      return t;
    }
    function E(e, t) {
      return (
        e.length === t.length &&
        e.every(function (e, n) {
          return (
            e.startTimeInMin === t[n].startTimeInMin &&
            e.endTimeInMin === t[n].endTimeInMin
          );
        })
      );
    }
    function k(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "opens",
          o("WAWebSmbUtilsTimeUtils").minutesToTime(e.startTimeInMin),
        ),
        s._param(
          "closes",
          o("WAWebSmbUtilsTimeUtils").minutesToTime(e.endTimeInMin),
        ),
      ]);
    }
    function I(e) {
      return e.reduce(function (e, t) {
        return s._(/*BTDS*/ "", [
          s._param("earlier details", e),
          s._param("next detail", t),
        ]);
      });
    }
    ((l.getServiceColorName = _),
      (l.getServiceLengthText = f),
      (l.getServiceCapacityText = g),
      (l.getServiceLocationText = h),
      (l.getBookingRulesText = y),
      (l.getMinutesNoticeText = C),
      (l.getInfoToAskForText = b),
      (l.getAvailabilityText = v));
  },
  226,
);
