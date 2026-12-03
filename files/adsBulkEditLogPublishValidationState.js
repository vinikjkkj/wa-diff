__d(
  "adsBulkEditLogPublishValidationState",
  [
    "AdsALCustomEvent",
    "AdsObjectLevelToValidationErrorsSelectors",
    "FBLogger",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 50;
    function s(e) {
      try {
        var t = [];
        return (
          e.forEach(function (e, n) {
            var o,
              a =
                (o = r("AdsObjectLevelToValidationErrorsSelectors").get(n)) ==
                null
                  ? void 0
                  : o.combinedErrorsForObjectIDsSelector;
            a == null ||
              e.length === 0 ||
              a([].concat(e)).forEach(function (e) {
                t.push.apply(t, e);
              });
          }),
          t
        );
      } catch (e) {
        return (
          r("FBLogger")("ads")
            .catching(r("getErrorSafe")(e))
            .warn("Failed to read bulk edit publish validation state"),
          null
        );
      }
    }
    function u(t) {
      try {
        var n = Array.from(t.values()).reduce(function (e, t) {
          return e + t.length;
        }, 0);
        if (n === 0) return;
        var a = n <= e ? s(t) : null;
        o("AdsALCustomEvent").AdsALCustomEventLogger.log(
          "bulk_edit_publish_validation_state",
          a == null
            ? { int: { "bulk_edit:object_count": String(n) } }
            : {
                int: {
                  "bulk_edit:error_count": String(a.length),
                  "bulk_edit:object_count": String(n),
                },
                string: {
                  "bulk_edit:error_keys": a
                    .map(function (e) {
                      return String(e.key);
                    })
                    .join(","),
                },
              },
        );
      } catch (e) {
        r("FBLogger")("ads")
          .catching(r("getErrorSafe")(e))
          .warn("Failed to log bulk edit publish validation state");
      }
    }
    l.default = u;
  },
  98,
);
