__d(
  "XAdsCMAccountsPageController",
  ["XController"],
  function (t, n, r, o, a, i) {
    a.exports = n("XController").create("/ads/manager/accounts/", {
      ids: { type: "String" },
      business_id: { type: "Int" },
      time_start: { type: "String", defaultValue: "0" },
      time_end: { type: "String", defaultValue: "0" },
      offset: { type: "Int", defaultValue: 0 },
      status: { type: "Int", defaultValue: 201 },
      sort_key: { type: "Int" },
      sort_dir: { type: "String" },
      act: { type: "Int" },
      select: { type: "Exists", defaultValue: !1 },
      source: { type: "Enum", enumType: 1 },
      tab: { type: "Enum", enumType: 1 },
      page: { type: "Enum", enumType: 1 },
      nav_source: { type: "Enum", enumType: 1 },
    });
  },
  null,
);
