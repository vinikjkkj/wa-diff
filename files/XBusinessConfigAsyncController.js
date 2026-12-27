__d(
  "XBusinessConfigAsyncController",
  ["XController"],
  function (t, n, r, o, a, i) {
    a.exports = n("XController").create("/business/async/configs/", {
      business_id: { type: "Int", required: !0 },
      fields: { type: "EnumSet", required: !0, enumType: null },
    });
  },
  null,
);
