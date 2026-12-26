__d(
  "AdsPEEmployeeSelectDraftUtils",
  ["ExecutionEnvironment", "URI"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u() {
      return (e || (e = r("ExecutionEnvironment"))).canUseDOM
        ? !!new (s || (s = r("URI")))(window.location.href).getQueryData()
            .use_loginas_active
        : !1;
    }
    l.isUseLoginAsActiveUrlParamPresent = u;
  },
  98,
);
