__d(
  "WAWebHatchGroupMemberBrowserRequests",
  [
    "WALogger",
    "WAWebHatchBrowserTaskReplies",
    "WAWebHatchVmTransport",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 3e4,
      u = 64 * 1024;
    function c(e, t) {
      return o("WAWebHatchVmTransport").toGroupMemberPath(
        o("WAWebHatchVmTransport").JarvisPaths.BROWSER_TASK(e, t),
      );
    }
    function d(e, t, n, r, o) {
      return p(function () {
        return h(e, t, n, r);
      }, o);
    }
    async function m(e, t, n, r, o) {
      var a = null,
        i = await p(async function () {
          var o,
            i = await h(e, t, n, r);
          return (
            (a =
              i.kind === "response" && (o = i.connectionID) != null ? o : null),
            i
          );
        }, o);
      return i == null ? null : { connectionID: a, reply: i };
    }
    async function p(t, n) {
      n === void 0 && (n = u);
      try {
        var a = await t();
        return (function (e) {
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "response" &&
            "body" in e &&
            "statusCode" in e
          ) {
            var t = e.body,
              r = e.statusCode;
            return { body: t.length > n ? null : t, statusCode: r };
          }
          return ((typeof e == "object" && e !== null) ||
            typeof e == "function") &&
            e.kind === "failure" &&
            e.reason === "NO_CHANNEL"
            ? null
            : o("WAWebHatchBrowserTaskReplies").BROWSER_TASK_TRANSPORT_FAILURE;
        })(a);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-browser-task/member-request-failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("hatch-browser-task-member-request-failed"),
          null
        );
      }
    }
    function _(e) {
      return e == null
        ? null
        : g({
            viewer: {
              device_pixel_ratio: e.devicePixelRatio,
              height: Math.round(e.height),
              width: Math.round(e.width),
            },
          });
    }
    function f(e) {
      return e == null ? null : g({ takeover_id: e });
    }
    function g(e) {
      return new TextEncoder().encode(JSON.stringify(e));
    }
    function h(e, t, n, r) {
      return e.exchange(t, n, { body: r != null ? r : void 0, timeoutMs: s });
    }
    ((l.groupMemberTaskPath = c),
      (l.exchangeGroupMemberRequest = d),
      (l.exchangeGroupMemberAnswer = m),
      (l.readGroupMemberReply = p),
      (l.groupMemberViewerBody = _),
      (l.groupMemberHeartbeatBody = f),
      (l.jsonRequestBody = g));
  },
  98,
);
