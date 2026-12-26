__d(
  "getRoasPlusPlusUXVariant",
  ["isRoasPlusPlusEnabledForAccount", "isRoasPlusPlusUXBEnabledForAccount"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return o(
        "isRoasPlusPlusUXBEnabledForAccount",
      ).isRoasPlusPlusUXBEnabledForAccount()
        ? "UXB"
        : o("isRoasPlusPlusEnabledForAccount").isRoasPlusPlusEnabledForAccount()
          ? "UXA"
          : null;
    }
    l.getRoasPlusPlusUXVariant = e;
  },
  98,
);
