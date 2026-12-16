__d(
  "WAWebWorkProfileServerValues",
  [],
  function (t, n, r, o, a, i) {
    var e = new Map([
      ["SUNDAY", 0],
      ["MONDAY", 1],
      ["TUESDAY", 2],
      ["WEDNESDAY", 3],
      ["THURSDAY", 4],
      ["FRIDAY", 5],
      ["SATURDAY", 6],
    ]);
    function l(e) {
      var t = e == null ? void 0 : e.trim();
      return t == null || t === "" ? null : t;
    }
    ((i.SERVER_WEEKDAYS = e), (i.toShownValue = l));
  },
  66,
);
