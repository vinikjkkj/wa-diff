__d(
  "AdsTALAdAccountImpactingStudiesPreloaderUtilsTest",
  ["cr:4079", "cr:973"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e = n("cr:4079") != null ? new (n("cr:4079"))() : null;
      return e == null || n("cr:973") == null
        ? null
        : { asyncData: n("cr:973").preloader, instance: e };
    }
    l.getImpactingStudiesPreloader = e;
  },
  98,
);
