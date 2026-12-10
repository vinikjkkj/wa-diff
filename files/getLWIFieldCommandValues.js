__d(
  "getLWIFieldCommandValues",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e.field === "daily_budget"
        ? { from: String(e.fromMinor), requested: String(e.toMinor) }
        : e.field === "duration_days"
          ? { from: String(e.fromDays), requested: String(e.toDays) }
          : e.field === "start_date"
            ? { from: e.fromDate, requested: e.toDate }
            : e.field === "goal"
              ? { from: e.fromGoal, requested: e.toGoal }
              : e.field === "cta"
                ? { from: e.fromCTA, requested: e.toCTA }
                : { from: e.from, requested: e.to };
    }
    i.default = e;
  },
  66,
);
