__d(
  "WAWebCustomerManagerQplGating",
  ["WAWebCustomerManagerGating", "gkx"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o("WAWebCustomerManagerGating").customerManagerEnabled() &&
        !r("gkx")("26258")
      );
    }
    l.customerManagerQplEnabled = e;
  },
  98,
);
