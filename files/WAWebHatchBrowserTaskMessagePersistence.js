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
        : _(e, t, n, r);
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
      var a = m(r, e);
      return a == null
        ? !1
        : _(
            {
              botSignatureVerificationMetadata:
                a.botSignatureVerificationMetadata,
              id: a.id,
              latestEditMsgKey: a.latestEditMsgKey,
              latestEditSenderTimestampMs: a.latestEditSenderTimestampMs,
              rowId: a.rowId,
              subtype: a.subtype,
              type: a.type,
              unifiedResponseRawData: a.unifiedResponseRawData,
            },
            e.browserTaskID,
            { kind: "canonical", task: e },
            t,
          );
    }
    function m(e, t) {
      var n = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(
          t.browserTaskID,
        ),
        r = null,
        a = -1 / 0;
      for (var i of e)
        for (var l of p(i.unifiedResponse)) {
          var s,
            u = (s = C(l)) != null ? s : -1 / 0;
          o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(
            l.browser_task_id,
          ) === n &&
            !y(t, l) &&
            (r == null || u > a) &&
            ((r = i), (a = u));
        }
      return r;
    }
    function p(e) {
      var t;
      return ((t = e == null ? void 0 : e.sections) != null ? t : []).flatMap(
        function (e) {
          return o("WAWebHatchBrowserTaskMessageData")
            .writableBrowserTaskPrimitives(e.view_model)
            .flatMap(function (e) {
              return (function (e) {
                if (
                  ((typeof e == "object" && e !== null) ||
                    typeof e == "function") &&
                  e.__typename === "GenAIBrowserTaskPrimitive"
                ) {
                  var t = e;
                  return [t];
                }
                return [];
              })(e);
            });
        },
      );
    }
    async function _(e, t, n, a) {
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
                  ? f(e, c)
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
    function f(e, t) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "stop"
        )
          return g(e);
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "canonical" &&
          "task" in t
        ) {
          var n = t.task;
          return h(e, n);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    function g(t) {
      return o("WAWebHatchBrowserTaskMessageData").terminal(R(t)) != null
        ? t
        : babelHelpers.extends({}, t, {
            state: null,
            status: "stopped",
            status_label: null,
            activity_title: null,
            terminal_reason: e,
          });
    }
    function h(e, t) {
      var n,
        r = o(
          "WAWebHatchBrowserTaskTerminalState",
        ).browserTaskMessageTerminalState(t);
      if (
        r == null ||
        !o("WAWebHatchBrowserTaskMessageData").canReplace(
          t.version,
          e.version,
        ) ||
        y(t, e)
      )
        return e;
      if (b(e, t)) {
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
        activity_title: v(e, t, r),
        terminal_reason: S(e, t, r),
      });
    }
    function y(e, t) {
      var n = e.updatedAtMs,
        r = C(t);
      return n != null && r != null && n < r;
    }
    function C(e) {
      var t = e.updated_at_ms != null ? Number(e.updated_at_ms) : NaN;
      return Number.isFinite(t) ? t : null;
    }
    function b(e, t) {
      return (
        o("WAWebHatchBrowserTaskMessageData").terminal(R(e)) != null &&
        o("WAWebHatchBrowserTaskTerminalState").browserTaskTerminalStatus(t) ==
          null
      );
    }
    function v(e, t, n) {
      var r;
      return n !== "completed"
        ? null
        : (r = o("WAWebHatchBrowserTaskState").nonBlank(t.activityTitle)) !=
            null
          ? r
          : o("WAWebHatchBrowserTaskMessageData").terminal(R(e)) === "completed"
            ? e.activity_title
            : null;
    }
    function S(e, t, n) {
      var r;
      return n !== "failed" && n !== "stopped"
        ? null
        : (r = o("WAWebHatchBrowserTaskState").nonBlank(t.terminalReason)) !=
            null
          ? r
          : o("WAWebHatchBrowserTaskMessageData").terminal(R(e)) === n
            ? e.terminal_reason
            : null;
    }
    function R(e) {
      return e.state == null ? e.status : String(e.state);
    }
    ((l.persistBrowserTaskMessage = s),
      (l.persistPushedBrowserTaskPayload = c),
      (l.persistPushedBrowserTaskEnding = d));
  },
  98,
);
