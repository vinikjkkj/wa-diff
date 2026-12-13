__d(
  "WAWebHatchBrowserTaskDisplay",
  ["WAWebHatchBrowserTaskState", "WAWebHatchBrowserTaskTerminalState"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var r,
        a,
        i = (r = s(t, e)) != null ? r : s(n, e),
        l = p(i, e),
        u = l.state,
        d = l.terminalReason,
        m = c(i, u),
        _ = f(u, e, i);
      return {
        canRecoverFromTombstone: !1,
        completionDetail: _ == null ? g(u, e, i) : null,
        isSettled: o("WAWebHatchBrowserTaskState").isSettledBrowserTaskState(u),
        isTombstone: m,
        settledTask:
          i != null &&
          o("WAWebHatchBrowserTaskState").isSettledBrowserTaskState(u)
            ? i
            : null,
        state: u,
        subtitle: _,
        terminalReason: d,
        title:
          (a = o("WAWebHatchBrowserTaskState").nonBlank(
            i == null ? void 0 : i.title,
          )) != null
            ? a
            : e.title,
      };
    }
    function s(e, t) {
      return e != null &&
        !u(e.version, t.version) &&
        !u(e.updatedAtMs, t.updatedAtMs)
        ? e
        : null;
    }
    function u(e, t) {
      return e != null && t != null && e < t;
    }
    function c(e, t) {
      return (
        e != null &&
        o("WAWebHatchBrowserTaskTerminalState").normalizedTaskState(
          e.status,
        ) === "superseded" &&
        !o("WAWebHatchBrowserTaskState").isSettledBrowserTaskState(t)
      );
    }
    var d = "user_stop";
    function m(e) {
      return babelHelpers.extends({}, e, {
        displayState: "stopped",
        displayStatus: null,
        previewAvailable: !1,
        screenshotURL: null,
        status: "stopped",
        terminalReason: d,
      });
    }
    function p(e, t) {
      if (e == null) return _(t.state, t.terminalReason);
      var n = o("WAWebHatchBrowserTaskTerminalState").normalizedTaskState(
          e.status,
        ),
        r = o("WAWebHatchBrowserTaskTerminalState").terminalStateOf(n);
      if (r != null) return _(r, e.terminalReason);
      if (o("WAWebHatchBrowserTaskState").isSettledBrowserTaskState(t.state))
        return _(t.state, t.terminalReason);
      var a = o("WAWebHatchBrowserTaskTerminalState").liveDisplayStateOf(e);
      if (a != null) return _(a, e.terminalReason);
      var i = o("WAWebHatchBrowserTaskTerminalState").statusStateOf(
        n,
        e.terminalReason,
      );
      return i != null ? _(i, e.terminalReason) : _(t.state, t.terminalReason);
    }
    function _(e, t) {
      return {
        state: e,
        terminalReason: e === "FAILED" || e === "STOPPED" ? t : null,
      };
    }
    function f(e, t, n) {
      var r,
        a,
        i,
        l,
        s,
        u =
          (r = o("WAWebHatchBrowserTaskState").nonBlank(
            n == null ? void 0 : n.activityTitle,
          )) != null
            ? r
            : o("WAWebHatchBrowserTaskState").nonBlank(
                n == null ? void 0 : n.siteDomain,
              ),
        c = t.state === e ? t.statusLabel : null;
      return e === "COMPLETED"
        ? o("WAWebHatchBrowserTaskState").nonBlank(c)
        : e === "FAILED" || e === "STOPPED"
          ? c
          : e === "WAITING" || e === "NEEDS_USER" || e === "PAUSED"
            ? (a = (i = u != null ? u : c) != null ? i : t.activityTitle) !=
              null
              ? a
              : t.siteDomain
            : (l = (s = u != null ? u : t.activityTitle) != null ? s : c) !=
                null
              ? l
              : t.siteDomain;
    }
    function g(e, t, n) {
      var r;
      return e !== "COMPLETED"
        ? null
        : (r = h(n)
              ? o("WAWebHatchBrowserTaskState").nonBlank(
                  n == null ? void 0 : n.activityTitle,
                )
              : null) != null
          ? r
          : t.state === "COMPLETED"
            ? o("WAWebHatchBrowserTaskState").nonBlank(t.activityTitle)
            : null;
    }
    function h(e) {
      var t;
      return (
        e != null &&
        ((t = o("WAWebHatchBrowserTaskTerminalState").terminalStateOf(
          o("WAWebHatchBrowserTaskTerminalState").normalizedTaskState(e.status),
        )) != null
          ? t
          : o("WAWebHatchBrowserTaskTerminalState").liveDisplayStateOf(e)) ===
          "COMPLETED"
      );
    }
    ((l.browserTaskCardDisplay = e),
      (l.acceptedBrowserTask = s),
      (l.BROWSER_TASK_OWNER_STOP_REASON = d),
      (l.withLocalBrowserTaskStop = m));
  },
  98,
);
