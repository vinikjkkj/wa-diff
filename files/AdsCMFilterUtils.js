__d(
  "AdsCMFilterUtils",
  ["AdsCMFilter", "AdsCMFilterFieldConfig", "AdsGenericFilterFieldConfigUtil"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = r("AdsGenericFilterFieldConfigUtil").convertFilterFieldToLevel(
        r("AdsCMFilterFieldConfig"),
        e.field,
        "",
      );
      return new (r("AdsCMFilter"))(t, e.operator, e.value);
    }
    l.toAdObjectLevel = e;
  },
  98,
);
