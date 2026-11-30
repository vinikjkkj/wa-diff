__d(
  "XAdsCMAccountSettingsPageController",
  ["XController"],
  function (t, n, r, o, a, i) {
    a.exports = n("XController").create("/ads/manager/account/settings/", {
      act: { type: "Int" },
      page: { type: "Enum", enumType: 1 },
      tab: { type: "Enum", defaultValue: "information", enumType: 1 },
      ux: { type: "String" },
      nav_source: { type: "Enum", enumType: 1 },
      nav_entry_point: { type: "Enum", enumType: 1 },
      highlight_tax_id: { type: "Exists", defaultValue: !1 },
      pid: { type: "Int" },
    });
  },
  null,
);
