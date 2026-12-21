__d(
  "WAWebBrReceiptAndStateGroupsGating",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o("WAWebABProps").getABPropConfigValue(
        "payments_receipt_and_state_groups",
      );
    }
    l.isReceiptAndStateGroupsEnabled = e;
  },
  98,
);
