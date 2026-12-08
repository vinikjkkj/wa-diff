__d(
  "WAWebRequestHatchBrowserTasks",
  [
    "WALogger",
    "WAWebHatchBrowserTask",
    "WAWebHatchBrowserTaskState",
    "WAWebHatchVmConnection",
    "WAWebHatchVmTransport",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g = 3e4,
      h = 10 * 1024 * 1024,
      y = new Set(),
      C = 0;
    async function b() {
      var t = C,
        n = await D(function (e) {
          return e.computerContext({ timeoutMs: g });
        });
      if (n.kind !== "Ok") {
        var r = x(n);
        return r === "http.403"
          ? { kind: "computerDisabled" }
          : (o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-computer/list-browser-tasks-failed reason=",
                  "",
                ])),
              r,
            ),
            { kind: "failed", reason: r });
      }
      var a = o("WAWebHatchBrowserTask").decodeHatchBrowserTasks(n.value);
      if (a == null)
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-computer/list-browser-tasks-failed reason=malformedResponse",
                ])),
            )
            .sendLogs("hatch-computer-list-browser-tasks-failed"),
          { kind: "failed", reason: "malformedResponse" }
        );
      var i = t === C ? I(a.malformedCount, a.malformedIDs) : 0;
      return (
        i > 0 &&
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-computer/list-browser-tasks-dropped malformed=",
                  "",
                ])),
              i,
            )
            .sendLogs("hatch-computer-list-browser-tasks-dropped"),
        { kind: "ok", tasks: a.tasks }
      );
    }
    var v = 429,
      S = 500;
    async function R(e, t) {
      var n = !1,
        a;
      try {
        a = await D(
          function (t) {
            return ((n = !0), t.browserTaskSnapshot(e, { timeoutMs: g }));
          },
          { retryFailure: !1, signal: t },
        );
      } catch (e) {
        if (!n) throw e;
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-computer/read-browser-task-failed reason=exception",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          (t == null ? void 0 : t.aborted) === !0
            ? { kind: "aborted", sent: n }
            : { kind: "retryable" }
        );
      }
      if ((t == null ? void 0 : t.aborted) === !0)
        return { kind: "aborted", sent: n };
      if (a.kind !== "Ok")
        return (
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-computer/read-browser-task-failed reason=",
                "",
              ])),
            x(a),
          ),
          L(a)
            ? { kind: "retryable" }
            : { kind: "answered", presentation: null }
        );
      var i = E(E(a.value, "task_context"), "presentation");
      if (i == null) return { kind: "answered", presentation: null };
      var l = o("WAWebHatchBrowserTask").decodeHatchBrowserTask(i);
      return l == null ||
        o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(
          l.browserTaskID,
        ) !== o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e)
        ? (o("WALogger").WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-computer/read-browser-task-failed reason=",
                "",
              ])),
            l == null ? "malformedCard" : "otherTask",
          ),
          { kind: "answered", presentation: null })
        : { kind: "answered", presentation: i };
    }
    function L(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Rejected" &&
          "statusCode" in e
        ) {
          var t = e.statusCode;
          return t == null || t === v || t >= S;
        }
        return !0;
      })(e);
    }
    function E(e, t) {
      return e != null && typeof e == "object" && !Array.isArray(e)
        ? e[t]
        : null;
    }
    async function k(e) {
      var t = o("WAWebHatchVmTransport").JarvisPaths.COMPUTER_SCREENSHOT(e);
      if (t == null)
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-computer/load-screenshot-failed reason=invalidPath",
                ])),
            )
            .sendLogs("hatch-computer-load-screenshot-failed"),
          null
        );
      var n = await D(function (e) {
        return e.computerScreenshot(t, { timeoutMs: g });
      });
      return n.kind !== "Ok"
        ? (o("WALogger")
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-computer/load-screenshot-failed reason=",
                  "",
                ])),
              x(n),
            )
            .sendLogs("hatch-computer-load-screenshot-failed"),
          null)
        : n.value.length > h
          ? (o("WALogger")
              .WARN(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-computer/load-screenshot-failed reason=responseTooLarge",
                  ])),
              )
              .sendLogs("hatch-computer-load-screenshot-failed"),
            null)
          : n.value;
    }
    function I(e, t) {
      var n = e - t.length;
      for (var r of t) {
        var a = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(r);
        y.has(a) || (y.add(a), n++);
      }
      return n;
    }
    function T() {
      (C++, y.clear());
    }
    async function D(e, t) {
      var n = t === void 0 ? { retryFailure: !0 } : t,
        r = n.retryFailure,
        a = n.signal,
        i =
          a != null
            ? await o("WAWebHatchVmConnection")
                .connectHatchVmApiWithResult(a)
                .then(function (e) {
                  return e.kind === "ready" ? e.api : null;
                })
            : await o("WAWebHatchVmConnection").connectHatchVmApi();
      if (i == null || (a == null ? void 0 : a.aborted) === !0)
        return { kind: "NoSession" };
      var l = await e(i);
      return r && l.kind === "Failure" ? e(i) : l;
    }
    function x(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "NoSession"
        )
          return "session";
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Rejected" &&
          "statusCode" in e
        ) {
          var t = e.statusCode;
          if (t != null) return "http." + t;
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Rejected"
        )
          return "rejected";
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Unreadable"
        )
          return "malformedResponse";
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Failure"
        )
          return "transport";
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    ((l.requestHatchBrowserTasks = b),
      (l.requestHatchBrowserTaskPresentation = R),
      (l.requestHatchBrowserTaskScreenshot = k),
      (l.unreportedMalformedCount = I),
      (l.resetLoggedMalformedBrowserTaskIDs = T));
  },
  98,
);
