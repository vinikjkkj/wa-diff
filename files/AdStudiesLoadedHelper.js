__d(
  "AdStudiesLoadedHelper",
  ["AdStudiesLoadedAction"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      r("AdStudiesLoadedAction").dispatch(
        { adAccountID: e, studies: t },
        { line: "25", module: "AdStudiesLoadedHelper.js", moduleID: i.id },
      );
    }
    l.default = e;
  },
  98,
);
