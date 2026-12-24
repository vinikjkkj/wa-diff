__d(
  "WmiReportIfFails",
  ["WmiErrorReport"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e, t, n, r) {
      try {
        await e();
      } catch (e) {
        o("WmiErrorReport").reportWmiError(t(e, n), r);
      }
    }
    l.wmiReportIfFails = e;
  },
  98,
);
