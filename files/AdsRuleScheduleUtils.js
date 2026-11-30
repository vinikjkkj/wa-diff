__d(
  "AdsRuleScheduleUtils",
  ["invariant", "AdsRuleFlowTypes"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 60;
    function u(t) {
      var n = t.schedule_type;
      switch (n) {
        case o("AdsRuleFlowTypes").ScheduleType.DAILY:
        case o("AdsRuleFlowTypes").ScheduleType.HOURLY:
        case o("AdsRuleFlowTypes").ScheduleType.SEMI_HOURLY:
          return { schedule_type: n };
        case o("AdsRuleFlowTypes").ScheduleType.API_CUSTOM:
          return null;
        case o("AdsRuleFlowTypes").ScheduleType.CUSTOM:
          if (t.detailed_daily_schedule) {
            var r = [];
            for (var a of t.detailed_daily_schedule) {
              var i = {};
              (a.enabled &&
                ((i.days = [a.day_of_the_week]),
                (i.start_minute = a.start_second / e),
                (i.end_minute = a.end_second / e)),
                Object.keys(i).length > 0 && r.push(i));
            }
            return {
              schedule_type: o("AdsRuleFlowTypes").ScheduleType.CUSTOM,
              schedule: r,
            };
          } else return null;
      }
      return s(!1, "unsupported ui schedule type %s", n);
    }
    function c(e) {
      var t = e.schedule_type;
      switch (t) {
        case o("AdsRuleFlowTypes").ScheduleType.DAILY:
          return { schedule_type: o("AdsRuleFlowTypes").ScheduleType.DAILY };
        case o("AdsRuleFlowTypes").ScheduleType.SEMI_HOURLY:
          return {
            schedule_type: o("AdsRuleFlowTypes").ScheduleType.SEMI_HOURLY,
          };
        case o("AdsRuleFlowTypes").ScheduleType.CUSTOM:
          return d(e);
        case o("AdsRuleFlowTypes").ScheduleType.HOURLY:
        case o("AdsRuleFlowTypes").ScheduleType.API_CUSTOM:
          return {
            schedule_type: o("AdsRuleFlowTypes").ScheduleType.API_CUSTOM,
          };
      }
      return s(!1, "unsupported ui schedule type %s", t);
    }
    function d(t) {
      if (t.schedule) {
        var n = !0,
          r = [];
        for (var a of t.schedule) {
          if (!a || !a.days) {
            n = !1;
            break;
          }
          if (a.days) {
            var i,
              l,
              s = { enabled: !1, end_second: 0, start_second: 0 },
              u = a.start_minute != null,
              c = a.end_minute != null,
              d = (i = a.start_minute) != null ? i : 0,
              m = (l = a.end_minute) != null ? l : 0;
            if (!u && !c) s = { enabled: !0, start_second: 0, end_second: 0 };
            else if (u && !c)
              s = { enabled: !0, start_second: d * e, end_second: d * e };
            else if (u && c)
              s = { enabled: !0, start_second: d * e, end_second: m * e };
            else {
              n = !1;
              break;
            }
            for (var p of a.days)
              r.push(babelHelpers.extends({}, s, { day_of_the_week: p }));
          }
        }
        if (n)
          return {
            schedule_type: o("AdsRuleFlowTypes").ScheduleType.CUSTOM,
            detailed_daily_schedule: r,
          };
      }
      return { schedule_type: o("AdsRuleFlowTypes").ScheduleType.API_CUSTOM };
    }
    function m(e) {
      return {
        day_of_the_week: e,
        enabled: !1,
        end_second: 0,
        start_second: 0,
      };
    }
    ((l.getAPIScheduleSpecFromUI = u),
      (l.getScheduleSpecFromAPI = c),
      (l.convertCustomeDaySchedule = d),
      (l.getDefaultDaySchedule = m));
  },
  98,
);
