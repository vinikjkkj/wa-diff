__d(
  "WAWebHatchShoppingReadOptions",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      return e.productType === "catalog" && e.provider == null
        ? {
            currency: e.currency,
            actionButtons: "buy,website",
            insertDeveloperMessage: "false",
          }
        : {};
    }
    i.getShoppingReadOptions = e;
  },
  66,
);
