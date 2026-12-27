__d(
  "RelayRouteRegExps",
  [],
  function (t, n, r, o, a, i) {
    var e = /^[^\/{}]+$/,
      l = {
        Float: "-?(?:\\.\\d+|\\d+(?:\\.\\d+)?)",
        Int: "-?\\d+",
        Path: ".+?",
        String: "[^/]+",
      };
    ((i.PATH_COMPONENT = e), (i.COMPONENT_VALUE = l));
  },
  66,
);
