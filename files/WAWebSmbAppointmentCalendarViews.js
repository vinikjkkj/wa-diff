__d(
  "WAWebSmbAppointmentCalendarViews",
  ["fbt", "WAWebSmbAppointmentCalendarDates"],
  function (t, n, r, o, a, i, l, s) {
    var e = 90,
      u = 7;
    function c(t, n, r) {
      return o("WAWebSmbAppointmentCalendarDates").getSmbAppointmentDaysRange(
        t === "list"
          ? [
              r,
              o("WAWebSmbAppointmentCalendarDates").addSmbAppointmentDays(
                r,
                e - 1,
              ),
            ]
          : t === "day"
            ? [n]
            : t === "week"
              ? o("WAWebSmbAppointmentCalendarDates").getSmbAppointmentWeekDays(
                  n,
                )
              : t === "month"
                ? o("WAWebSmbAppointmentCalendarDates")
                    .getSmbAppointmentMonthWeeks(n)
                    .flat()
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        t,
                    );
                  })(),
      );
    }
    function d(e, t, n) {
      return e === "list" || e === "day"
        ? o("WAWebSmbAppointmentCalendarDates").addSmbAppointmentDays(t, n)
        : e === "week"
          ? o("WAWebSmbAppointmentCalendarDates").addSmbAppointmentDays(
              t,
              u * n,
            )
          : e === "month"
            ? o("WAWebSmbAppointmentCalendarDates").addSmbAppointmentMonths(
                t,
                n,
              )
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function m(e, t) {
      return e === "list"
        ? s._(/*BTDS*/ "")
        : e === "day"
          ? o("WAWebSmbAppointmentCalendarDates").formatSmbAppointmentDay(t)
          : e === "week"
            ? o("WAWebSmbAppointmentCalendarDates").formatSmbAppointmentWeek(
                o("WAWebSmbAppointmentCalendarDates").getSmbAppointmentWeekDays(
                  t,
                ),
              )
            : e === "month"
              ? o("WAWebSmbAppointmentCalendarDates").formatSmbAppointmentMonth(
                  t,
                )
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    ((l.getSmbAppointmentViewRange = c),
      (l.stepSmbAppointmentView = d),
      (l.formatSmbAppointmentView = m));
  },
  226,
);
