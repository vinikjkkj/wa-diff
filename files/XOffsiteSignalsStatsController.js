__d(
  "XOffsiteSignalsStatsController",
  ["XController"],
  function (t, n, r, o, a, i) {
    a.exports = n("XController").create("/offsite_signals/stats/", {
      data_source_id: { type: "FBID", required: !0 },
      business_id: { type: "FBID" },
      account_id: { type: "Int" },
      query_type: { type: "Enum", required: !0, enumType: 1 },
      start_time: { type: "Int" },
      end_time: { type: "Int" },
      event_name: { type: "String" },
      throw_on_failure: { type: "Bool", defaultValue: !1 },
      event_names: { type: "StringKeyset" },
    });
  },
  null,
);
