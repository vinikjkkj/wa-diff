__d(
  "WAWebEmployeePendingActionUsage",
  ["WALogger", "WAWebSlashCommandsUsageLogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 5;
    function u(t, n, a, i) {
      i === void 0 && (i = {});
      try {
        o("WAWebSlashCommandsUsageLogger").logSlashCommandUsage(
          babelHelpers.extends(
            { action: a, command: t, chat: null, transport: n },
            i,
          ),
        );
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[employee_pending_actions] usage not logged",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("employee-pending-action-usage-failed");
      }
    }
    function c(e, t, n) {
      u(e, t, "pending_action_fallback", { fallbackReason: n });
    }
    function d(e) {
      return e <= 0
        ? "none"
        : e === 1
          ? "one"
          : e <= s
            ? "two_to_five"
            : "six_plus";
    }
    function m(e) {
      return e === "expired"
        ? "expired"
        : e === "not_found"
          ? "not_found"
          : e === "not_allowed"
            ? "not_allowed"
            : e === "mismatch"
              ? "mismatch"
              : e === "timeout"
                ? "timeout"
                : e === "disabled"
                  ? "disabled"
                  : "claim_error";
    }
    ((l.logPendingActionUsage = u),
      (l.logPendingActionFallback = c),
      (l.toPeopleCount = d),
      (l.toClaimFallbackReason = m));
  },
  98,
);
