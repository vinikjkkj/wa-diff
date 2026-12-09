__d(
  "WAWebCustomerManagerOnboardingPage",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      return e === 0
        ? "customers"
        : e === 1
          ? "profile_updates"
          : e === 2
            ? "purchase_readiness"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    i.customerManagerOnboardingPage = e;
  },
  66,
);
