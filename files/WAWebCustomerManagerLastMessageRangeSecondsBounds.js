__d(
  "WAWebCustomerManagerLastMessageRangeSecondsBounds",
  ["WATimeUtils", "WAWebCustomerManagerDateRangeUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = new Date(),
        n = Math.floor(t.getTime() / 1e3);
      return e === "today"
        ? s(t, 0)
        : e === "yesterday"
          ? s(t, -1)
          : e === "last_7_days"
            ? { endSec: null, startSec: n - 7 * o("WATimeUtils").DAY_SECONDS }
            : e === "last_14_days"
              ? {
                  endSec: null,
                  startSec: n - 14 * o("WATimeUtils").DAY_SECONDS,
                }
              : e === "last_30_days"
                ? {
                    endSec: null,
                    startSec: n - 30 * o("WATimeUtils").DAY_SECONDS,
                  }
                : e === "last_3_months"
                  ? { endSec: null, startSec: u(t, 3) }
                  : e === "last_year"
                    ? { endSec: null, startSec: c(t, 1) }
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            e,
                        );
                      })();
    }
    function s(e, t) {
      var n = new Date(e.getFullYear(), e.getMonth(), e.getDate() + t);
      return o(
        "WAWebCustomerManagerDateRangeUtils",
      ).getCustomRangeSecondsBounds(n, n);
    }
    function u(e, t) {
      return d(e, e.getFullYear(), e.getMonth() - t);
    }
    function c(e, t) {
      return d(e, e.getFullYear() - t, e.getMonth());
    }
    function d(e, t, n) {
      var r = new Date(t, n + 1, 0).getDate(),
        o = Math.min(e.getDate(), r);
      return Math.floor(new Date(t, n, o).getTime() / 1e3);
    }
    l.lastMessageRangeSecondsBounds = e;
  },
  98,
);
