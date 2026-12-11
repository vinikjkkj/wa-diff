__d(
  "WAWebHatchPasswordManagerOptOut",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = [
      ["data-1p-ignore", "true"],
      ["data-lpignore", "true"],
      ["data-bwignore", "true"],
      ["data-form-type", "other"],
    ];
    function l(t) {
      if (t != null)
        for (var n of e) {
          var r = n[0],
            o = n[1];
          t.setAttribute(r, o);
        }
    }
    i.optOutOfPasswordManagers = l;
  },
  66,
);
