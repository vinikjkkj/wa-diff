__d(
  "WAWebEmployeePendingActionGate",
  ["WAWebEmployeeCommandExtensionTransport", "WAWebSelfReminderGating"],
  function (t, n, r, o, a, i, l) {
    var e = [2e3, 1e4];
    async function s() {
      return (
        await u([0].concat(e)),
        o("WAWebSelfReminderGating").isSelfReminderEnabled()
          ? o(
              "WAWebEmployeeCommandExtensionTransport",
            ).isPendingActionExtensionReady()
            ? "open"
            : "no_extension"
          : "gate_off"
      );
    }
    async function u(e) {
      if (
        !(
          e.length === 0 ||
          o(
            "WAWebEmployeeCommandExtensionTransport",
          ).isPendingActionExtensionReady()
        )
      ) {
        var t = e[0],
          n = babelHelpers.arrayLikeToArray(e).slice(1);
        t > 0 &&
          (await new Promise(function (e) {
            return window.setTimeout(e, t);
          }));
        var r = await o(
          "WAWebEmployeeCommandExtensionTransport",
        ).refreshEmployeeCommandExtension();
        return (
          o("WAWebSelfReminderGating").updateEmployeeCommandExtensionAccess(
            r === "on",
          ),
          u(n)
        );
      }
    }
    l.checkPendingActionGate = s;
  },
  98,
);
