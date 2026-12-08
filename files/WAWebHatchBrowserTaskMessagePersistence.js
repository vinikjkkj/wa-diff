__d(
  "WAWebHatchBrowserTaskMessagePersistence",
  [
    "WADeepEquals",
    "WAWebBotUtils",
    "WAWebDBMessageUtils",
    "WAWebHatchBrowserTask",
    "WAWebHatchBrowserTaskMessageData",
    "WAWebHatchBrowserTaskShownText",
    "WAWebHatchBrowserTaskState",
    "WAWebHatchBrowserTaskTerminalState",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchLinkedAccountIdentity",
    "WAWebModelStorageUtils",
    "WAWebSchemaMessage",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "user_stop";
    async function s(e, t, n, r) {
      return n.kind === "canonical" &&
        o("WAWebHatchBrowserTaskTerminalState").browserTaskMessageTerminalState(
          n.task,
        ) == null
        ? !1
        : p(e, t, n, r);
    }
    var u = 100;
    function c(e, t, n) {
      var r;
      o("WAWebHatchLinkedAccountIdentity").watchHatchLinkedAccountChanges();
      var a = o("WAWebHatchBrowserTask").decodeHatchBrowserTask(e);
      if (
        a == null ||
        o("WAWebHatchBrowserTaskTerminalState").browserTaskMessageTerminalState(
          a,
        ) == null
      )
        return Promise.resolve(!1);
      var i = function () {
        return (
          o("WAWebModelStorageUtils").getStorage() === n &&
          o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch() === t
        );
      };
      return i()
        ? d(
            babelHelpers.extends({}, a, {
              activityTitle: null,
              title:
                (r = o(
                  "WAWebHatchBrowserTaskShownText",
                ).withoutBrowserTaskMarkup(a.title)) != null
                  ? r
                  : "",
            }),
            i,
          )
        : Promise.resolve(!1);
    }
    async function d(e, t) {
      if (
        o("WAWebHatchBrowserTaskTerminalState").browserTaskMessageTerminalState(
          e,
        ) == null
      )
        return !1;
      var n = o("WAWebModelStorageUtils").getStorage(),
        r = await o("WAWebSchemaMessage")
          .getMessageTable()
          .between(
            ["internalId"],
            o("WAWebDBMessageUtils").beginningOfChat(
              o("WAWebBotUtils").HATCH_BOT_FBID_WID,
            ),
            o("WAWebDBMessageUtils").endOfChat(
              o("WAWebBotUtils").HATCH_BOT_FBID_WID,
            ),
            { limit: u, lowerInclusive: !1, reverse: !0, upperInclusive: !1 },
          );
      if (o("WAWebModelStorageUtils").getStorage() !== n || !t()) return !1;
      var a = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(
          e.browserTaskID,
        ),
        i = r.find(function (e) {
          return (
            e.unifiedResponse != null &&
            m(e.unifiedResponse, function (e) {
              return (
                o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(
                  e.browser_task_id,
                ) === a
              );
            })
          );
        });
      return i == null
        ? !1
        : p(
            {
              botSignatureVerificationMetadata:
                i.botSignatureVerificationMetadata,
              id: i.id,
              latestEditMsgKey: i.latestEditMsgKey,
              latestEditSenderTimestampMs: i.latestEditSenderTimestampMs,
              rowId: i.rowId,
              subtype: i.subtype,
              type: i.type,
              unifiedResponseRawData: i.unifiedResponseRawData,
            },
            e.browserTaskID,
            { kind: "canonical", task: e },
            t,
          );
    }
    function m(e, t) {
      return e.sections.some(function (e) {
        return o("WAWebHatchBrowserTaskMessageData")
          .writableBrowserTaskPrimitives(e.view_model)
          .some(function (e) {
            return (function (e) {
              if (
                ((typeof e == "object" && e !== null) ||
                  typeof e == "function") &&
                e.__typename === "GenAIBrowserTaskPrimitive"
              ) {
                var n = e;
                return t(n);
              }
              return !1;
            })(e);
          });
      });
    }
    async function p(e, t, n, a) {
      var i = o("WAWebModelStorageUtils").getStorage(),
        l = e.id,
        s = e.rowId,
        u = o("WAWebHatchBrowserTaskMessageData").messageIdentity(e),
        c = (function (e) {
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "canonical" &&
            "task" in e
          ) {
            var t = e.task;
            return { kind: "canonical", task: babelHelpers.extends({}, t) };
          }
          return { kind: "stop" };
        })(n),
        d = function () {
          return o("WAWebModelStorageUtils").getStorage() === i && a();
        },
        m = await i.lock(
          ["message"],
          async function (e) {
            var n = e[0],
              a = await n.get(l, !1);
            if (
              (a == null ? void 0 : a.unifiedResponse) == null ||
              !d() ||
              (s != null && s !== a.rowId) ||
              u !== o("WAWebHatchBrowserTaskMessageData").messageIdentity(a) ||
              (c.kind === "canonical" &&
                o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(
                  c.task.browserTaskID,
                ) !==
                  o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(t))
            )
              return null;
            var i = o("WAWebHatchBrowserTaskMessageData").mapBrowserTasks(
              a.unifiedResponse,
              function (e) {
                return o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(
                  e.browser_task_id,
                ) === o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(t)
                  ? _(e, c)
                  : e;
              },
            );
            if (o("WADeepEquals").deepEqual(i, a.unifiedResponse)) return null;
            if ((await n.merge(a.id, { unifiedResponse: i }), !d()))
              throw r("err")("Browser task message request changed");
            return i;
          },
          "persistHatchBrowserTaskMessage",
        );
      return m != null && d();
    }
    function _(e, t) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "stop"
        )
          return f(e);
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "canonical" &&
          "task" in t
        ) {
          var n = t.task;
          return g(e, n);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    function f(t) {
      return o("WAWebHatchBrowserTaskMessageData").terminal(b(t)) != null
        ? t
        : babelHelpers.extends({}, t, {
            state: null,
            status: "stopped",
            status_label: null,
            activity_title: null,
            terminal_reason: e,
          });
    }
    function g(e, t) {
      var n,
        r = o(
          "WAWebHatchBrowserTaskTerminalState",
        ).browserTaskMessageTerminalState(t);
      if (
        r == null ||
        !o("WAWebHatchBrowserTaskMessageData").canReplace(t.version, e.version)
      )
        return e;
      if (h(e, t)) {
        var a;
        return babelHelpers.extends({}, e, {
          version: t.version,
          title:
            (a = o("WAWebHatchBrowserTaskState").nonBlank(t.title)) != null
              ? a
              : e.title,
        });
      }
      return babelHelpers.extends({}, e, {
        state: null,
        status: r,
        version: t.version,
        title:
          (n = o("WAWebHatchBrowserTaskState").nonBlank(t.title)) != null
            ? n
            : e.title,
        status_label: null,
        activity_title: y(e, t, r),
        terminal_reason: C(e, t, r),
      });
    }
    function h(e, t) {
      return (
        o("WAWebHatchBrowserTaskMessageData").terminal(b(e)) != null &&
        o("WAWebHatchBrowserTaskTerminalState").browserTaskTerminalStatus(t) ==
          null
      );
    }
    function y(e, t, n) {
      var r;
      return n !== "completed"
        ? null
        : (r = o("WAWebHatchBrowserTaskState").nonBlank(t.activityTitle)) !=
            null
          ? r
          : o("WAWebHatchBrowserTaskMessageData").terminal(b(e)) === "completed"
            ? e.activity_title
            : null;
    }
    function C(e, t, n) {
      var r;
      return n !== "failed" && n !== "stopped"
        ? null
        : (r = o("WAWebHatchBrowserTaskState").nonBlank(t.terminalReason)) !=
            null
          ? r
          : o("WAWebHatchBrowserTaskMessageData").terminal(b(e)) === n
            ? e.terminal_reason
            : null;
    }
    function b(e) {
      return e.state == null ? e.status : String(e.state);
    }
    ((l.persistBrowserTaskMessage = s),
      (l.persistPushedBrowserTaskPayload = c),
      (l.persistPushedBrowserTaskEnding = d));
  },
  98,
);
