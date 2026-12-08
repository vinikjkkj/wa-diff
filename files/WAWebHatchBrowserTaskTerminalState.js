__d(
  "WAWebHatchBrowserTaskTerminalState",
  ["WAWebHatchBrowserTaskState"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (function (e) {
        return e === "COMPLETED"
          ? "completed"
          : e === "FAILED"
            ? "failed"
            : e === "STOPPED"
              ? "stopped"
              : null;
      })(s(e));
    }
    function s(e) {
      var t,
        n,
        r = m(e.status);
      return (function (e) {
        return e === "COMPLETED"
          ? "COMPLETED"
          : e === "FAILED"
            ? "FAILED"
            : e === "STOPPED"
              ? "STOPPED"
              : null;
      })(
        (t = (n = d(r)) != null ? n : c(e)) != null
          ? t
          : _(r, e.terminalReason),
      );
    }
    function u(e) {
      return (function (e) {
        return e === "COMPLETED"
          ? "COMPLETED"
          : e === "FAILED"
            ? "FAILED"
            : e === "STOPPED"
              ? "STOPPED"
              : null;
      })(d(m(e.status)));
    }
    function c(e) {
      var t;
      return p(
        m(
          (t = o("WAWebHatchBrowserTaskState").nonBlank(e.displayState)) != null
            ? t
            : e.displayStatus,
        ),
      );
    }
    function d(e) {
      return e === "complete" || e === "completed"
        ? "COMPLETED"
        : e === "failed"
          ? "FAILED"
          : e === "stopped"
            ? "STOPPED"
            : null;
    }
    function m(e) {
      return e == null ? void 0 : e.trim().toLowerCase().replace(/[- ]/g, "_");
    }
    function p(e) {
      return e === "queued"
        ? "QUEUED"
        : e === "starting"
          ? "STARTING"
          : e === "working"
            ? "WORKING"
            : e === "waiting" || e === "needs_user"
              ? "WAITING"
              : e === "needs_you"
                ? "NEEDS_USER"
                : e === "paused"
                  ? "PAUSED"
                  : e === "stopped"
                    ? "STOPPED"
                    : e === "complete" || e === "completed"
                      ? "COMPLETED"
                      : e === "failed"
                        ? "FAILED"
                        : null;
    }
    function _(e, t) {
      return e === "queued"
        ? "QUEUED"
        : e === "starting"
          ? "STARTING"
          : e === "running"
            ? "WORKING"
            : e === "awaiting_user_input" || e === "needs_user"
              ? "WAITING"
              : e === "user_controlled"
                ? "PAUSED"
                : e === "superseded"
                  ? f(m(t))
                  : null;
    }
    function f(e) {
      return e === "awaiting_input_timed_out" ||
        e === "awaiting_user_input_timed_out" ||
        e === "user_control_heartbeat_timed_out"
        ? "NEEDS_USER"
        : e === "user_stop"
          ? "STOPPED"
          : "FAILED";
    }
    ((l.browserTaskMessageTerminalState = e),
      (l.browserTaskTerminalCardState = s),
      (l.browserTaskTerminalStatus = u),
      (l.liveDisplayStateOf = c),
      (l.terminalStateOf = d),
      (l.normalizedTaskState = m),
      (l.statusStateOf = _));
  },
  98,
);
