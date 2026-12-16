__d(
  "serializeWAWebBizAdTargetingSpec",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = ["type"];
    function l(e) {
      return JSON.stringify(
        babelHelpers.extends({}, e, {
          exclusions: s(e.exclusions),
          flexible_spec: s(e.flexible_spec),
        }),
      );
    }
    function s(t) {
      return t == null
        ? t
        : t.map(function (t) {
            var n = t.type,
              r = babelHelpers.objectWithoutPropertiesLoose(t, e);
            return r;
          });
    }
    i.default = l;
  },
  66,
);
