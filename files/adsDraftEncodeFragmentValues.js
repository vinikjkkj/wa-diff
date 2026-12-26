__d(
  "adsDraftEncodeFragmentValues",
  ["observeRuntimeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      r("observeRuntimeType")(e, "adsDraftEncodeFragmentValues.fragment");
      var t = e.values.map(function (e) {
        return (
          (e.old_value = JSON.stringify(e.old_value)),
          (e.new_value = JSON.stringify(e.new_value)),
          e
        );
      });
      return ((e.values = t), e);
    }
    l.default = e;
  },
  98,
);
