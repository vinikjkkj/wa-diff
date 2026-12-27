__d(
  "BusinessAccountPermissionTasksForUserModal.entrypoint",
  ["BusinessAccountPermissionTasksForUserModalQuery$Parameters", "JSResource"],
  function (t, n, r, o, a, i, l) {
    var e = {
        getPreloadProps: function (t) {
          var e =
            t.queryRef.variables != null
              ? t.queryRef
              : { variables: t.queryRef, options: {} };
          return {
            queries: {
              queryRef: {
                parameters: n(
                  "BusinessAccountPermissionTasksForUserModalQuery$Parameters",
                ),
                variables: e.variables,
                options: e.options,
              },
            },
          };
        },
        root: r("JSResource")(
          "GeneratedEntryPointWrapper_91yEXwrUfAA.react",
        ).__setRef("BusinessAccountPermissionTasksForUserModal.entrypoint"),
      },
      s = e;
    l.default = s;
  },
  98,
);
