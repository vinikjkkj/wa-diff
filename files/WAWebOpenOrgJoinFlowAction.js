__d(
  "WAWebOpenOrgJoinFlowAction",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebLazyLoadedRetriable",
    "WDSDialogBridge",
    "promiseDone",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = r("WAWebLazyLoadedRetriable")(
        async function () {
          return r("JSResourceForInteraction")("WAWebOrgJoinFlow.react")
            .__setRef("WAWebOpenOrgJoinFlowAction")
            .load();
        },
        "OrgJoinFlow",
        {
          onFinalFailure: function (n) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[org-join] join flow load failed",
                  ])),
              )
              .catching(n)
              .sendLogs("org-join-flow-load-failed");
          },
        },
      ),
      d = 0;
    function m(e) {
      r("promiseDone")(
        c().then(function (t) {
          ((d += 1),
            o("WDSDialogBridge").openWDSDialog(
              u.jsx(t, { linkToken: e }, String(d)),
            ));
        }),
      );
    }
    l.openOrgJoinFlow = m;
  },
  98,
);
