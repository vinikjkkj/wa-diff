__d(
  "deepFreezeValue",
  ["ImmutableValue"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      if (e != null)
        switch (typeof e) {
          case "string":
            return;
          case "boolean":
            return;
          case "number":
            return;
          case "function":
            return;
          default:
            r("ImmutableValue").deepFreezeRootNode(e);
        }
    }
    l.default = e;
  },
  98,
);
