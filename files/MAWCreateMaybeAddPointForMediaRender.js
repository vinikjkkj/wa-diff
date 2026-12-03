__d(
  "MAWCreateMaybeAddPointForMediaRender",
  ["MAWQplProxy", "qpl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return function (t, n) {
        e != null &&
          o("MAWQplProxy").sendQplPointThroughBridge(
            r("qpl")._(25302828, "2195"),
            t,
            { annotations: n, instanceKey: e },
            !0,
          );
      };
    }
    l.createMaybeAddPointForMediaRender = e;
  },
  98,
);
