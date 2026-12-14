__d(
  "WAWebSlashCommandFileAVC",
  [
    "fbt",
    "WAWebEmployeeCommandExtensionTransport",
    "WAWebEmployeeCommandHandoff",
    "WAWebEmployeeCommandLimits",
    "WAWebExternalLink.react",
    "WAWebLexicalUtils",
    "WAWebSlashCommandHandBack",
    "WAWebSlashCommandsToolText",
    "WAWebSlashCommandsUsageLogger",
    "WDSIconIcVideocamFilled.react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = "https://www.internalfb.com/join_meeting",
      u = "https://www.internalfb.com/intern/whatsapp/vc/start/";
    function c(t) {
      var n = new URLSearchParams({
        source: "whatsapp_web",
        default_create: "zoom",
        meeting_title: t,
      });
      return e + "?" + n.toString();
    }
    var d = new Set(),
      m = {
        name: "fileavc",
        group: "work_tools",
        Icon: r("WDSIconIcVideocamFilled.react"),
        color: "teal",
        text: "none",
        getDescription: y,
        getTextPrompt: y,
        getRunLabel: function () {
          return o("WAWebEmployeeCommandHandoff").canHandOff("vc")
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
        },
        getFollowUpPlaceholder: function (t) {
          var e = t.chat;
          return d.has(e.id.toString()) ? null : _();
        },
        isAvailable: function () {
          return o("WAWebEmployeeCommandHandoff").canOfferHandoff("vc");
        },
        run: function (t, n) {
          var e,
            r = h(
              o("WAWebSlashCommandsToolText").nameComposerMentions(
                n,
                (e = t.mentions) != null ? e : [],
              ),
            ),
            a = n.trim() !== "" ? "title_only" : "none",
            i = t.chat.id.toString();
          if (
            (d.delete(i),
            o("WAWebLexicalUtils").setTextContent(
              t.editor,
              "",
              o("WAWebLexicalUtils").PROGRAMMATIC_TEXT_UPDATE_TAG,
            ),
            !o("WAWebEmployeeCommandHandoff").canHandOff("vc"))
          ) {
            (f(t.chat, r, "disabled", !1, null),
              o("WAWebSlashCommandsUsageLogger").logFileAVCResult({
                chat: t.chat,
                fallbackReason: "disabled",
              }));
            return;
          }
          if (p(t, r, a)) (t.clearQuotedMsg(), d.add(i));
          else {
            (f(t.chat, r, "popup_blocked", !1, null),
              o("WAWebSlashCommandsUsageLogger").logFileAVCResult({
                chat: t.chat,
                fallbackReason: "popup_blocked",
              }));
            return;
          }
          o("WAWebSlashCommandsUsageLogger").logSlashCommandUsage({
            action: "command_done",
            command: "fileavc",
            chat: t.chat,
            prefilled: a,
          });
        },
      };
    function p(e, t, n) {
      var r = e.chat,
        a = o("WAWebEmployeeCommandHandoff").createHandoffNonce(),
        i = null;
      o("WAWebSlashCommandsUsageLogger").expectHandBack("fileavc", r, n);
      var l = o("WAWebEmployeeCommandHandoff").startHandoff({
        fallbackUrl: c(t),
        getData: function () {
          return { title: t };
        },
        kind: "vc",
        nonce: a,
        onFailure: function (a, l) {
          (d.delete(r.id.toString()),
            e.editor.getRootElement() != null &&
              r.active !== !1 &&
              (e.showFollowUpPlaceholder == null ||
                e.showFollowUpPlaceholder(_().toString())),
            o("WAWebSlashCommandHandBack").restoreReplyToEmptyComposer(e),
            f(r, t, a, l, i),
            o("WAWebSlashCommandsUsageLogger").logFileAVCResult({
              chat: r,
              fallbackReason: a,
              fallbackOpened: l,
            }));
        },
        onResult: function (r) {
          return g(e, t, r, i);
        },
        startUrl: u,
        windowName: "wa_employee_vc_" + a,
      });
      return (
        l &&
          (i = o("WAWebSlashCommandHandBack").showHandBackProgressToast(
            s._(/*BTDS*/ ""),
          )),
        l
      );
    }
    function _() {
      return s._(/*BTDS*/ "");
    }
    function f(e, t, n, r, a) {
      var i = {
        actionText: s._(/*BTDS*/ ""),
        onAction: function () {
          (o("WAWebSlashCommandsUsageLogger").logFallbackOpen("fileavc", e),
            o("WAWebExternalLink.react").openExternalLink(c(t), {
              noApiCmdHandling: !0,
            }));
        },
        testid: "slash-command-zoom-open-join-meeting",
      };
      if (n === "timeout") {
        o("WAWebSlashCommandHandBack").showHandBackNoAnswer({
          noAnswer: s._(/*BTDS*/ ""),
          checkFirst: s._(/*BTDS*/ ""),
          lastingAction: i,
          progress: a,
        });
        return;
      }
      o("WAWebSlashCommandHandBack").showHandBackFallback({
        fallbackOpened: r,
        progress: a,
        reason: n,
        text: { failed: s._(/*BTDS*/ ""), blocked: s._(/*BTDS*/ ""), open: i },
      });
    }
    function g(e, t, n, r) {
      var a = e.chat,
        i =
          s._(/*BTDS*/ "", [s._param("meeting title", t)]).toString() +
          "\n" +
          n,
        l = o("WAWebSlashCommandHandBack").putDraftInChat(e, i),
        u = o("WAWebSlashCommandHandBack").withCommandToken("fileavc", n);
      o("WAWebSlashCommandHandBack")
        .sendResultInChat(e, l, n, u)
        .then(function (e) {
          var t = s._(/*BTDS*/ "");
          (o("WAWebSlashCommandHandBack").showHandBackOutcomeToast({
            chat: a,
            link: n,
            outcome: l,
            progress: r,
            sent: e,
            testid: "slash-command-zoom",
            text: {
              added: t,
              addedInChat: function (t) {
                return s._(/*BTDS*/ "", [s._param("chat name", t)]);
              },
              ready: t,
              sent: s._(/*BTDS*/ ""),
            },
          }),
            o("WAWebSlashCommandsUsageLogger").logFileAVCResult({
              chat: a,
              outcome: l,
              sent: e,
              shortLink: o(
                "WAWebEmployeeCommandExtensionTransport",
              ).isEmployeeCommandExtensionShortening("vc")
                ? "not_applicable"
                : null,
            }));
        });
    }
    function h(e) {
      var t = e.trim();
      return t !== ""
        ? o("WAWebEmployeeCommandLimits").capText(
            t,
            o("WAWebEmployeeCommandLimits").HANDOFF_LIMITS.vcTitle,
          )
        : s._(/*BTDS*/ "").toString();
    }
    function y() {
      return s._(/*BTDS*/ "");
    }
    ((l.VC_START_URL = u),
      (l.getZoomCreateUrl = c),
      (l.WAWebSlashCommandFileAVC = m));
  },
  226,
);
