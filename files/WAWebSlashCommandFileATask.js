__d(
  "WAWebSlashCommandFileATask",
  [
    "fbt",
    "WAWebCopyToClipboard",
    "WAWebEmployeeCommandExtensionTransport",
    "WAWebEmployeeCommandHandoff",
    "WAWebEmployeeCommandLimits",
    "WAWebExternalLink.react",
    "WAWebMentionSuggestionsUtils",
    "WAWebMsgGetters",
    "WAWebSlashCommandCoworkers",
    "WAWebSlashCommandHandBack",
    "WAWebSlashCommandTaskAssignees",
    "WAWebSlashCommandThanks",
    "WAWebSlashCommandsComposer",
    "WAWebSlashCommandsInput",
    "WAWebSlashCommandsToolText",
    "WAWebSlashCommandsUsageLogger",
    "WDSIconWdsIcClipboardFilled.react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = "https://www.internalfb.com/tasks/?source=whatsapp_web&n=",
      u = "https://www.internalfb.com/tasks/",
      c = "https://www.internalfb.com/intern/whatsapp/file_task/start/";
    function d(t) {
      var n = m(o("WAWebSlashCommandThanks").capPrefillText(t));
      return e + encodeURIComponent(JSON.stringify(n));
    }
    function m(e) {
      var t = e.split("\n"),
        n = Math.max(
          0,
          t.findIndex(function (e) {
            return e.trim() !== "";
          }),
        ),
        r = t[n].trim(),
        a = t.slice(n + 1),
        i = o("WAWebEmployeeCommandLimits").capText(
          r,
          o("WAWebEmployeeCommandLimits").HANDOFF_LIMITS.taskTitle,
        ),
        l = o("WAWebEmployeeCommandLimits").capText(
          (i === r ? a : [r].concat(a)).join("\n").trim(),
          o("WAWebEmployeeCommandLimits").HANDOFF_LIMITS.taskDescription,
        );
      return l.length > 0 ? { title: i, description: l } : { title: i };
    }
    function p(e) {
      var t = m(e),
        n = t.description,
        r = t.title;
      return n != null
        ? "title_and_description"
        : r !== ""
          ? "title_only"
          : "none";
    }
    var _ = {
      name: "fileatask",
      group: "work_tools",
      Icon: r("WDSIconWdsIcClipboardFilled.react"),
      color: "purple",
      text: "required",
      getDescription: function () {
        return s._(/*BTDS*/ "");
      },
      getTextPrompt: function (t) {
        return $(t) !== "" ? R(t) : s._(/*BTDS*/ "");
      },
      getRunLabel: function (t) {
        return o("WAWebEmployeeCommandHandoff").canHandOff("task")
          ? L(o("WAWebSlashCommandTaskAssignees").getTaskAssignees(t))
          : I();
      },
      watchCard: o("WAWebSlashCommandTaskAssignees").watchTaskAssignees,
      isAvailable: function () {
        return o("WAWebEmployeeCommandHandoff").canOfferHandoff("task");
      },
      canRunWithoutText: function (t) {
        return $(t) !== "";
      },
      run: function (t, n) {
        var e,
          r = o("WAWebSlashCommandTaskAssignees").getTaskAssignees(t),
          a = $(t),
          i = (e = t.mentions) != null ? e : [],
          l = D(f(n, i, r, a), a, t),
          s = D(
            o("WAWebSlashCommandsToolText").nameComposerMentions(n, i),
            a,
            t,
          );
        if (!o("WAWebEmployeeCommandHandoff").canHandOff("task")) {
          q(t, n, s, "disabled", null);
          return;
        }
        var u = g(t, n, a, r);
        if (
          P(t, n, { assignees: r, manualTask: s, task: l, unassignedTitle: u })
        )
          T(t);
        else {
          q(t, n, s, "popup_blocked", null);
          return;
        }
        o("WAWebSlashCommandsUsageLogger").logSlashCommandUsage({
          action: "command_done",
          command: "fileatask",
          chat: t.chat,
          prefilled: p(l),
        });
      },
    };
    function f(e, t, n, r) {
      var a,
        i = n.ownerPhone;
      if (i == null)
        return o("WAWebSlashCommandsToolText").nameComposerMentions(e, t);
      var l = C(e, t, { phone: i });
      return l.trim() !== "" || r !== ""
        ? l
        : (a = n.ownerName) != null
          ? a
          : C(e, t, null);
    }
    function g(e, t, n, r) {
      var o,
        a,
        i = r.ownerName,
        l = r.ownerPhone,
        s = (o = e.mentions) != null ? o : [];
      if (
        l == null ||
        i == null ||
        (n !== "" && C(t, s, { phone: l }).trim() === "")
      )
        return null;
      var u = C(t, s, { phone: l, keepAs: i }),
        c = D(u, n, e),
        d =
          (a = c.split("\n").find(function (e) {
            return e.trim() !== "";
          })) == null
            ? void 0
            : a.trim(),
        p = m(c),
        _ = p.title;
      return _ === d ? _ : null;
    }
    var h = /^(?:[ \t,;:]|[-\u2013\u2014]+(?=\s|$))+/,
      y = /^[ \t,;:\-\u2013\u2014]*$/;
    function C(e, t, n) {
      var r = "",
        a = e,
        i = b(e);
      for (var l of t) {
        var s = l.name,
          u = l.wid,
          c = "@" + s,
          d = a.indexOf(c);
        if (d !== -1) {
          var m = e.length - a.length + d < i,
            p = a.slice(0, d);
          if (
            ((a = a.slice(d + c.length)),
            n == null ||
              !m ||
              o("WAWebSlashCommandCoworkers").getCoworkerPhone(u) !== n.phone)
          )
            r += p + o("WAWebSlashCommandsToolText").getToolMentionName(u, s);
          else {
            var _ = a.split("\n")[0],
              f = y.test(_);
            f && (a = a.slice(_.length));
            var g = r + p,
              h = g.slice(g.lastIndexOf("\n") + 1).trim() === "";
            if (n.keepAs != null && !(h && f)) r += p + n.keepAs;
            else {
              var C = v(p, a, { endsLine: f, startsLine: h });
              ((p = C[0]), (a = C[1]), (r += p));
            }
          }
        }
      }
      return o("WAWebSlashCommandsToolText").hideNumberMentions(r + a);
    }
    function b(e) {
      var t = 0;
      for (var n of e.split("\n")) {
        if (n.trim() !== "") return t + n.length;
        t += n.length + 1;
      }
      return e.length;
    }
    function v(e, t, n) {
      var r = n.endsLine,
        o = n.startsLine;
      return r
        ? [S(e), t]
        : o
          ? [e, t.replace(h, "")]
          : t.startsWith(" ")
            ? [e, t.slice(1)]
            : [e.endsWith(" ") ? e.slice(0, -1) : e, t];
    }
    function S(e) {
      for (var t = e, n = null; t !== n; )
        ((n = t),
          (t = t
            .replace(/[ \t,;:]+$/, "")
            .replace(/(^|[ \t])[-\u2013\u2014]+$/, "$1")));
      return t;
    }
    function R(e) {
      return o("WAWebEmployeeCommandHandoff").canHandOff("task")
        ? E(o("WAWebSlashCommandTaskAssignees").getTaskAssignees(e))
        : I();
    }
    function L(e) {
      return e.owner == null
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [s._param("person name", k(e))]);
    }
    function E(e) {
      return e.owner == null
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [s._param("person name", k(e))]);
    }
    function k(e) {
      var t;
      return (t = e.ownerName) != null ? t : s._(/*BTDS*/ "").toString();
    }
    function I() {
      return s._(/*BTDS*/ "");
    }
    function T(e) {
      (o("WAWebSlashCommandsComposer").clearComposerNow(e.editor),
        e.clearQuotedMsg());
    }
    function D(e, t, n) {
      if (t === "") return e;
      var r = x(n).toString() + "\n" + t;
      if (e === "") {
        var o;
        return (
          ((o = t.split("\n").find(function (e) {
            return e.trim() !== "";
          })) != null
            ? o
            : "") +
          "\n" +
          r
        );
      }
      return e + "\n\n" + r;
    }
    function x(e) {
      var t = e.quotedMsg,
        n = t != null ? o("WAWebMsgGetters").getSender(t) : null,
        r =
          n != null ? o("WAWebSlashCommandCoworkers").getContactName(n) : null;
      return r != null
        ? s._(/*BTDS*/ "", [s._param("sender name", r)])
        : s._(/*BTDS*/ "");
    }
    function $(e) {
      var t,
        n = e.quotedMsg;
      if (n == null) return "";
      var r =
        o("WAWebMsgGetters").getType(n) === "chat"
          ? o("WAWebMsgGetters").getBody(n)
          : (t = o("WAWebMsgGetters").getCaption(n)) != null
            ? t
            : "";
      return o("WAWebSlashCommandsToolText")
        .nameMessageMentions(
          r,
          o("WAWebMsgGetters").getMentionedJidList(n),
          o("WAWebMsgGetters").getGroupMentions(n),
        )
        .trim();
    }
    function P(e, t, n) {
      var r = n.assignees,
        a = n.manualTask,
        i = n.task,
        l = n.unassignedTitle,
        u = m(i),
        _ = l !== u.title ? l : null,
        f = o("WAWebEmployeeCommandHandoff").createHandoffNonce(),
        g = null;
      o("WAWebSlashCommandsUsageLogger").expectHandBack(
        "fileatask",
        e.chat,
        p(i),
      );
      var h = o("WAWebEmployeeCommandHandoff").startHandoff({
        fallbackUrl: d(a),
        getData: function () {
          return N(u, r, _);
        },
        kind: "task",
        nonce: f,
        onFailure: function (r, o) {
          return q(e, t, a, r, g, o);
        },
        onResult: function (n, o) {
          return M(
            e,
            _ != null && (o == null ? void 0 : o.assigned) === 0 ? _ : u.title,
            n,
            g,
            { assignees: r, assignment: o },
          );
        },
        startUrl: c,
        windowName: "wa_employee_task_" + f,
      });
      return (
        h &&
          (g = o("WAWebSlashCommandHandBack").showHandBackProgressToast(
            s._(/*BTDS*/ ""),
          )),
        h
      );
    }
    function N(e, t, n) {
      var r = e.description,
        o = e.title,
        a = t.ownerPhone,
        i = t.subscriberPhones,
        l = { title: o };
      return (
        r != null && (l.description = r),
        a != null &&
          ((l.owner_phone = a), n != null && (l.unassigned_title = n)),
        i.length > 0 && (l.subscriber_phones = i.join(",")),
        l
      );
    }
    function M(e, t, n, r, a) {
      var i,
        l = a.assignees,
        s = a.assignment,
        u = e.chat,
        c = "https://www.internalfb.com/" + n,
        d =
          (s == null ? void 0 : s.assigned) === 1 && l.owner != null
            ? O(l.owner, l.ownerIsPeer)
            : null,
        m = o("WAWebSlashCommandsToolText").mentionInChat(
          t,
          (i = e.mentions) != null ? i : [],
        ),
        p = B(n, m, d).toString(),
        _ = o("WAWebSlashCommandHandBack").putDraftInChat(e, p),
        f = l.ownerPhone != null && (s == null ? void 0 : s.assigned) === 0,
        g = o("WAWebSlashCommandHandBack").withCommandToken(
          "fileatask",
          w(n, d),
          m,
        );
      o("WAWebSlashCommandHandBack")
        .sendResultInChat(e, _, n, g)
        .then(function (e) {
          (A({
            chat: u,
            link: c,
            outcome: _,
            progress: r,
            sent: e,
            text: f ? W(n, k(l)) : F(n),
          }),
            o("WAWebSlashCommandsUsageLogger").logFileTaskResult({
              chat: u,
              outcome: _,
              sent: e,
              assigneeKind: o(
                "WAWebSlashCommandTaskAssignees",
              ).getAssigneeKindToLog(l, s),
              shortLink: o(
                "WAWebEmployeeCommandExtensionTransport",
              ).isEmployeeCommandExtensionShortening("task")
                ? "not_applicable"
                : null,
            }));
        });
    }
    function w(e, t) {
      return t == null ? e + ":" : e + " for " + (t.you ? "you" : t.name) + ":";
    }
    function A(e) {
      var t = e.chat,
        n = e.link,
        r = e.outcome,
        a = e.progress,
        i = e.sent,
        l = e.text;
      o("WAWebSlashCommandHandBack").showHandBackOutcomeToast({
        chat: t,
        link: n,
        outcome: r,
        progress: a,
        sent: i,
        testid: "slash-command-filed-task",
        text: l,
      });
    }
    function F(e) {
      return {
        added: s._(/*BTDS*/ "", [s._param("task number", e)]),
        addedInChat: function (n) {
          return s._(/*BTDS*/ "", [
            s._param("task number", e),
            s._param("chat name", n),
          ]);
        },
        ready: s._(/*BTDS*/ "", [s._param("task number", e)]),
        sent: s._(/*BTDS*/ "", [s._param("task number", e)]),
      };
    }
    function O(e, t) {
      return t
        ? { you: !0, name: "" }
        : { you: !1, name: o("WAWebMentionSuggestionsUtils").formatMention(e) };
    }
    function B(e, t, n) {
      return n == null
        ? s._(/*BTDS*/ "", [
            s._param("task number", e),
            s._param("task title", t),
          ])
        : n.you
          ? s._(/*BTDS*/ "", [
              s._param("task number", e),
              s._param("task title", t),
            ])
          : s._(/*BTDS*/ "", [
              s._param("task number", e),
              s._param("person name", n.name),
              s._param("task title", t),
            ]);
    }
    function W(e, t) {
      return {
        added: s._(/*BTDS*/ "", [
          s._param("task number", e),
          s._param("person name", t),
        ]),
        addedInChat: function (r) {
          return s._(/*BTDS*/ "", [
            s._param("task number", e),
            s._param("chat name", r),
            s._param("person name", t),
          ]);
        },
        ready: s._(/*BTDS*/ "", [
          s._param("task number", e),
          s._param("person name", t),
        ]),
        sent: s._(/*BTDS*/ "", [
          s._param("task number", e),
          s._param("person name", t),
        ]),
      };
    }
    function q(e, t, n, r, a, i) {
      if ((i === void 0 && (i = !1), r === "timeout")) {
        (o("WAWebSlashCommandHandBack").showHandBackNoAnswer({
          noAnswer: s._(/*BTDS*/ ""),
          noAnswerAction: {
            actionText: s._(/*BTDS*/ ""),
            onAction: function () {
              (o("WAWebSlashCommandsUsageLogger").logFallbackOpen(
                "fileatask",
                e.chat,
              ),
                o("WAWebExternalLink.react").openExternalLink(u, {
                  noApiCmdHandling: !0,
                }));
            },
            testid: "slash-command-file-task-check-tasks",
          },
          checkFirst: s._(/*BTDS*/ ""),
          lastingAction: {
            actionText: s._(/*BTDS*/ ""),
            onAction: function () {
              o("WAWebCopyToClipboard").copyTextToClipboard(
                t === "" ? x(e).toString() + "\n" + $(e) : n,
              );
            },
            testid: "slash-command-file-task-copy-text",
          },
          progress: a,
        }),
          o("WAWebSlashCommandHandBack").restoreReplyToEmptyComposer(e),
          o("WAWebSlashCommandsUsageLogger").logFileTaskResult({
            chat: e.chat,
            fallbackReason: r,
            fallbackOpened: i,
          }));
        return;
      }
      (r !== "popup_blocked" &&
        o("WAWebSlashCommandHandBack").putDraftInChat(
          e,
          o("WAWebSlashCommandsInput").getCommandWord("fileatask") + " " + t,
        ),
        o("WAWebSlashCommandHandBack").showHandBackFallback({
          fallbackOpened: i,
          progress: a,
          reason: r,
          text: {
            failed: s._(/*BTDS*/ ""),
            blocked: s._(/*BTDS*/ ""),
            open: {
              actionText: s._(/*BTDS*/ ""),
              onAction: function () {
                (o("WAWebSlashCommandsUsageLogger").logFallbackOpen(
                  "fileatask",
                  e.chat,
                ),
                  U(n));
              },
              testid: "slash-command-file-task-open-tasks",
            },
          },
        }),
        o("WAWebSlashCommandsUsageLogger").logFileTaskResult({
          chat: e.chat,
          fallbackReason: r,
          fallbackOpened: i,
        }));
    }
    function U(e) {
      o("WAWebExternalLink.react").openExternalLink(d(e), {
        noApiCmdHandling: !0,
      });
    }
    ((l.FILE_TASK_START_URL = c),
      (l.getCreateTaskUrl = d),
      (l.getTaskTemplate = m),
      (l.WAWebSlashCommandFileATask = _));
  },
  226,
);
