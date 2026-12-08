__d(
  "WAWebHatchBrowserTaskDisplay",
  ["WAWebHatchBrowserTaskState", "WAWebHatchBrowserTaskTerminalState"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var r,
        a,
        i = (r = s(t, e)) != null ? r : s(n, e),
        l =
          (i == null ? void 0 : i.screenshotURL) != null ||
          e.encryptedScreenshot != null,
        u =
          l ||
          e.previewAvailable === !0 ||
          (i == null ? void 0 : i.previewAvailable) === !0,
        m = d(i, e),
        f = m.state,
        g = m.terminalReason,
        h = c(i, f),
        y = p(f, e, i);
      return {
        canRecoverFromTombstone: !1,
        completionDetail: y == null ? _(f, e, i) : null,
        hasPreview: l,
        isPreviewAvailable: u,
        isSettled: o("WAWebHatchBrowserTaskState").isSettledBrowserTaskState(f),
        isTombstone: h,
        liveScreenshotURL: i == null ? void 0 : i.screenshotURL,
        settledTask:
          i != null &&
          o("WAWebHatchBrowserTaskState").isSettledBrowserTaskState(f)
            ? i
            : null,
        state: f,
        subtitle: y,
        terminalReason: g,
        title:
          (a = o("WAWebHatchBrowserTaskState").nonBlank(
            i == null ? void 0 : i.title,
          )) != null
            ? a
            : e.title,
      };
    }
    function s(e, t) {
      return e != null && !u(e.version, t.version) ? e : null;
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
    function d(e, t) {
      if (e == null) return m(t.state, t.terminalReason);
      var n = o("WAWebHatchBrowserTaskTerminalState").normalizedTaskState(
          e.status,
        ),
        r = o("WAWebHatchBrowserTaskTerminalState").terminalStateOf(n);
      if (r != null) return m(r, e.terminalReason);
      if (o("WAWebHatchBrowserTaskState").isSettledBrowserTaskState(t.state))
        return m(t.state, t.terminalReason);
      var a = o("WAWebHatchBrowserTaskTerminalState").liveDisplayStateOf(e);
      if (a != null) return m(a, e.terminalReason);
      var i = o("WAWebHatchBrowserTaskTerminalState").statusStateOf(
        n,
        e.terminalReason,
      );
      return i != null ? m(i, e.terminalReason) : m(t.state, t.terminalReason);
    }
    function m(e, t) {
      return { state: e, terminalReason: e === "FAILED" ? t : null };
    }
    function p(e, t, n) {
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
    function _(e, t, n) {
      var r;
      return e !== "COMPLETED"
        ? null
        : (r = f(n)
              ? o("WAWebHatchBrowserTaskState").nonBlank(
                  n == null ? void 0 : n.activityTitle,
                )
              : null) != null
          ? r
          : t.state === "COMPLETED"
            ? o("WAWebHatchBrowserTaskState").nonBlank(t.activityTitle)
            : null;
    }
    function f(e) {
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
    ((l.browserTaskCardDisplay = e), (l.acceptedBrowserTask = s));
  },
  98,
);
