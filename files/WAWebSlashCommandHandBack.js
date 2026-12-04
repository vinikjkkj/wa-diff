__d(
  "WAWebSlashCommandHandBack",
  [
    "fbt",
    "Promise",
    "WALogger",
    "WATimeUtils",
    "WAWebActionToast.react",
    "WAWebChatEntryPoint",
    "WAWebCmd",
    "WAWebCopyToClipboard",
    "WAWebEmployeeCommandLastingToast",
    "WAWebLexicalUtils",
    "WAWebLinkPreviewEligibility",
    "WAWebMuteCollection",
    "WAWebNoop",
    "WAWebSlashCommandsComposer",
    "WAWebSlashCommandsInput",
    "WAWebSpoilerGating",
    "WAWebToast.react",
    "WAWebToastManager",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react")),
      m = 3e4;
    function p(e, t) {
      var n = $(e),
        r = n.chat,
        a = n.editor,
        i = n.omitLinkPreview,
        l = e.quotedMsg,
        s = F(t);
      return N(r, l) || !P(e)
        ? "toast_copy"
        : a.getRootElement() != null && r.active !== !1
          ? (s != null && (i == null || i(s)),
            o("WAWebLexicalUtils").setTextContent(
              a,
              t,
              o("WAWebLexicalUtils").PROGRAMMATIC_TEXT_UPDATE_TAG,
            ),
            h(e),
            a.focus(),
            "draft_inserted")
          : (A(r, t, s), h(e), "draft_saved_other_chat");
    }
    function _(e, t, a, i) {
      if (t !== "draft_inserted") return (u || (u = n("Promise"))).resolve(!1);
      try {
        var l = $(e),
          s = l.chat,
          c = l.editor,
          d = l.sendResultWhenShown;
        if (d == null || c.getRootElement() == null || s.active === !1)
          return (u || (u = n("Promise"))).resolve(!1);
        c.update(r("WAWebNoop"), { discrete: !0 });
        var m = c
            .getEditorState()
            .read(o("WAWebLexicalUtils").$rootTextContent),
          p = O(m);
        return !m.includes(a) || O(i) !== p
          ? (u || (u = n("Promise"))).resolve(!1)
          : d({
              text: m,
              quotedMsg: e.quotedMsg,
              previewUrl: p,
              sentText: i,
            }).catch(g);
      } catch (e) {
        return (u || (u = n("Promise"))).resolve(g(e));
      }
    }
    function f(e) {
      for (
        var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1;
        r < t;
        r++
      )
        n[r - 1] = arguments[r];
      return [o("WAWebSlashCommandsInput").getCommandWord(e)]
        .concat(
          n.filter(function (e) {
            return e !== "";
          }),
        )
        .join(" ");
    }
    function g(t) {
      return (
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[slash_commands] result not sent",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("slash-command-result-not-sent"),
        !1
      );
    }
    function h(e) {
      var t = e.chat,
        n = e.quotedMsg;
      n != null && t.composeQuotedMsg == null && (t.composeQuotedMsg = n);
    }
    function y(e) {
      P(e) && h(e);
    }
    function C(e, t, n) {
      var r = $(e),
        a = r.chat,
        i = r.editor,
        l = r.omitLinkPreview;
      if (i.getRootElement() != null && a.active !== !1) {
        var s = i
          .getEditorState()
          .read(o("WAWebLexicalUtils").$rootTextContent);
        if (!t(s)) return "toast_copy";
        var u = F(s + " " + n);
        return (
          u != null && (l == null || l(u)),
          o("WAWebSlashCommandsComposer").appendComposerText(i, " " + n),
          "draft_inserted"
        );
      }
      var c = w(a);
      if (!M(a) || !t(c)) return "toast_copy";
      var d = c + " " + n;
      return (A(a, d, F(d)), "draft_saved_other_chat");
    }
    function b(e) {
      var t = e.chat,
        n = e.link,
        r = e.outcome,
        a = e.progress,
        i = e.sent,
        l = i === void 0 ? !1 : i,
        u = e.testid,
        c = e.text;
      if (l) {
        R(c.sent, null, a);
        return;
      }
      var d = v(t);
      e: {
        if (r === "draft_inserted") {
          R(c.added, null, a);
          break e;
        }
        if (r === "draft_saved_other_chat") {
          R(
            d != null ? c.addedInChat(d) : c.added,
            {
              actionText: s._(/*BTDS*/ ""),
              onAction: function () {
                return S(t);
              },
              testid: u + "-open-chat",
            },
            a,
          );
          break e;
        }
        if (r === "toast_copy") {
          R(
            c.ready,
            {
              actionText: s._(/*BTDS*/ ""),
              onAction: function () {
                o("WAWebCopyToClipboard").copyTextToClipboard(n);
              },
              testid: u + "-copy-link",
            },
            a,
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      }
    }
    function v(e) {
      return o("WAWebMuteCollection").MuteCollection.getGlobalPreviews() &&
        e.isLocked !== !0
        ? e.title()
        : null;
    }
    function S(e) {
      e.isLocked !== !0 &&
        o("WAWebCmd").Cmd.openChatBottom({
          chat: e,
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.SendMessage,
        });
    }
    function R(e, t, n) {
      if (n != null) {
        n(e, t);
        return;
      }
      o("WAWebToastManager").ToastManager.open(
        d.jsx(o("WAWebToast.react").Toast, {
          msg: e,
          action:
            t == null
              ? void 0
              : {
                  actionText: t.actionText,
                  onAction: t.onAction,
                  testid: t.testid,
                },
        }),
      );
    }
    function L(e) {
      var t = e.fallbackOpened,
        n = e.progress,
        r = e.reason,
        o = e.text;
      if (t) {
        E(n);
        return;
      }
      (r !== "popup_blocked" && R(o.failed, null, n), I(o.blocked, o.open));
    }
    function E(e) {
      R(s._(/*BTDS*/ ""), null, e);
    }
    function k(e) {
      var t = e.checkFirst,
        n = e.lastingAction,
        r = e.noAnswer,
        o = e.noAnswerAction,
        a = e.progress;
      (R(r, o, a), I(t, n));
    }
    function I(e, t) {
      o("WAWebEmployeeCommandLastingToast").showLastingToast({
        action: t,
        durationMs: m,
        msg: e,
      });
    }
    function T(e) {
      var t = r("WAWebNoop"),
        a = new (u || (u = n("Promise")))(function (e) {
          t = e;
        });
      return (
        o("WAWebToastManager").ToastManager.open(
          d.jsx(o("WAWebActionToast.react").ActionToast, {
            initialAction: new (o("WAWebActionToast.react").ActionType)(e),
            pendingAction: a,
          }),
        ),
        function (e, r) {
          return t(
            new (o("WAWebActionToast.react").ActionType)(
              e,
              r == null
                ? null
                : {
                    actionText: r.actionText,
                    actionHandler: function () {
                      return (u || (u = n("Promise"))).resolve(r.onAction());
                    },
                    testid: r.testid,
                  },
            ),
          );
        }
      );
    }
    var D = new Map();
    function x(e) {
      var t = e.chat.id.toString();
      return (
        D.set(t, e),
        function () {
          D.get(t) === e && D.delete(t);
        }
      );
    }
    function $(e) {
      var t;
      return e.chat.isLocked === !0 ||
        (e.editor.getRootElement() != null && e.chat.active !== !1)
        ? e
        : (t = D.get(e.chat.id.toString())) != null
          ? t
          : e;
    }
    function P(e) {
      var t = $(e),
        n = t.chat,
        r = t.editor;
      return r.getRootElement() != null && n.active !== !1
        ? r
            .getEditorState()
            .read(o("WAWebLexicalUtils").$rootTextContent)
            .trim() === ""
        : M(n) && w(n).trim() === "";
    }
    function N(e, t) {
      var n = e.composeQuotedMsg;
      return n != null && (t == null || !n.id.equals(t.id));
    }
    function M(e) {
      return !e.active && e.isLocked !== !0;
    }
    function w(e) {
      var t, n;
      return (t = (n = e.getComposeContents()) == null ? void 0 : n.text) !=
        null
        ? t
        : "";
    }
    function A(e, t, n) {
      var r = { text: t, timestamp: o("WATimeUtils").unixTime() };
      (n != null && (r.omittedURL = n), e.setComposeContents(r));
    }
    function F(e) {
      var t = B(e);
      return t != null && W(t.domain) ? t.url : null;
    }
    function O(e) {
      var t = B(e);
      return t != null && !W(t.domain) ? t.url : null;
    }
    function B(e) {
      return o("WAWebLinkPreviewEligibility").findFirstPreviewEligibleWebLink({
        getShouldHideSpoilers: o("WAWebSpoilerGating").isSpoilerSenderEnabled,
        text: e,
      });
    }
    function W(e) {
      var t = e.toLowerCase();
      return q.some(function (e) {
        return t === e || t.endsWith("." + e);
      });
    }
    var q = ["fburl.com", "internalfb.com", "internalmeta.com"];
    ((l.putDraftInChat = p),
      (l.sendResultInChat = _),
      (l.withCommandToken = f),
      (l.restoreReply = h),
      (l.restoreReplyToEmptyComposer = y),
      (l.appendToDraftInChat = C),
      (l.showHandBackOutcomeToast = b),
      (l.getToastChatName = v),
      (l.openHandBackChat = S),
      (l.showHandBackToast = R),
      (l.showHandBackFallback = L),
      (l.showFinishInTabToast = E),
      (l.showHandBackNoAnswer = k),
      (l.showLastingHandBackToast = I),
      (l.showHandBackProgressToast = T),
      (l.registerLiveComposer = x));
  },
  226,
);
