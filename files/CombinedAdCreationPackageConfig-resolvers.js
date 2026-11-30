__d(
  "CombinedAdCreationPackageConfig-resolvers",
  ["XFBAdFLEXSolutionStatusUtils.facebook"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e.id;
    }
    function s(e) {
      return e.api_version;
    }
    function u(e) {
      return e == null
        ? null
        : o("XFBAdFLEXSolutionStatusUtils.facebook").fromJSEnum(e.status);
    }
    function c(e) {
      return { id: e.id };
    }
    ((l.override_id = e),
      (l.api_version = s),
      (l.solution_status = u),
      (l.package_data = c));
  },
  98,
);
