__d(
  "WAWebSlashCommandThanks",
  [
    "fbt",
    "Promise",
    "WAWebChatGetters",
    "WAWebEmployeeCommandHandoff",
    "WAWebEmployeeCommandLimits",
    "WAWebExternalLink.react",
    "WAWebLexicalUtils",
    "WAWebMentionSuggestionsUtils",
    "WAWebNoop",
    "WAWebSlashCommandCoworkers",
    "WAWebSlashCommandHandBack",
    "WAWebSlashCommandThanksRecipient",
    "WAWebSlashCommandsComposer",
    "WAWebSlashCommandsToolText",
    "WAWebSlashCommandsUsageLogger",
    "WDSIconIcFavoriteFilled.react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = "https://www.internalfb.com/intern/whatsapp/thanks/start/",
      c = "https://me.internalmeta.com/community/thanks",
      d = 500,
      m = /^[\s,;:.!?\u2013\u2014-]*/;
    function p(e) {
      return Array.from(e).slice(0, 1e3).join("");
    }
    function _(e, t) {
      var n = new URL(c);
      return (
        n.searchParams.set("source", "whatsapp_web"),
        e.length > 0 && n.searchParams.set("message", p(e)),
        t != null &&
          (n.hash = new URLSearchParams({
            wa_origin: t.waOrigin,
            nonce: t.nonce,
          }).toString()),
        n.toString()
      );
    }
    var f = {
      name: "thanks",
      group: "work_tools",
      Icon: r("WDSIconIcFavoriteFilled.react"),
      color: "pink",
      text: "optional",
      getDescription: function () {
        return s._(/*BTDS*/ "");
      },
      getTextPrompt: function (t) {
        var e;
        return (e = h(t)) != null ? e : C(t);
      },
      getRunLabel: function (t, n) {
        var e;
        return (
          n === void 0 && (n = ""),
          (e = S(t, n) ? y(t) : null) != null ? e : b(t)
        );
      },
      getDisabledReason: function (t, n) {
        var e;
        return (
          n === void 0 && (n = ""),
          S(t, n) &&
          o("WAWebEmployeeCommandLimits").getTextLength(
            w((e = t.mentions) != null ? e : [], n),
          ) > o("WAWebEmployeeCommandLimits").HANDOFF_LIMITS.thanksText
            ? s._(/*BTDS*/ "", [
                s._plural(
                  o("WAWebEmployeeCommandLimits").HANDOFF_LIMITS.thanksText,
                  "limit",
                ),
              ])
            : null
        );
      },
      watchCard: function (t, n) {
        return o("WAWebEmployeeCommandHandoff").canHandOff("thanks")
          ? o("WAWebSlashCommandThanksRecipient").watchSoleThanksRecipient(t, n)
          : r("WAWebNoop");
      },
      isAvailable: function () {
        return o("WAWebEmployeeCommandHandoff").canOfferHandoff("thanks");
      },
      run: function (t, n) {
        var e,
          r = S(t, n),
          a = r ? w((e = t.mentions) != null ? e : [], n) : L(t, n),
          i = A(t, n),
          l = F(t, n),
          s = null,
          u = function (t) {
            return t === s || t === i;
          },
          c = v({ context: t, draft: i, isOurDraft: u, sentStart: l, text: n });
        (o("WAWebLexicalUtils").setTextContent(
          t.editor,
          "",
          o("WAWebLexicalUtils").PROGRAMMATIC_TEXT_UPDATE_TAG,
        ),
          t.clearQuotedMsg(),
          window.setTimeout(function () {
            g(t) &&
              (o("WAWebSlashCommandsComposer").setComposerTextNow(t.editor, i),
              o("WAWebSlashCommandHandBack").restoreReply(t),
              (s = t.editor
                .getEditorState()
                .read(o("WAWebLexicalUtils").$rootTextContent)));
          }, d),
          c &&
            o("WAWebSlashCommandsUsageLogger").logSlashCommandUsage({
              action: "command_done",
              command: "thanks",
              chat: t.chat,
              prefilled: U(
                r
                  ? o(
                      "WAWebSlashCommandThanksRecipient",
                    ).getThanksRecipientPhones(t)
                  : [],
                a,
              ),
            }));
      },
    };
    function g(e) {
      var t = e.chat,
        n = e.editor;
      return (
        n.getRootElement() != null &&
        t.active !== !1 &&
        n.getEditorState().read(o("WAWebLexicalUtils").$rootTextContent) === ""
      );
    }
    function h(e) {
      return o("WAWebEmployeeCommandHandoff").canHandOff("thanks")
        ? (function (t) {
            if (
              ((typeof t == "object" && t !== null) ||
                typeof t == "function") &&
              t.kind === "one" &&
              "name" in t
            ) {
              var n = t.name;
              return s._(/*BTDS*/ "", [s._param("name", n)]);
            }
            return ((typeof t == "object" && t !== null) ||
              typeof t == "function") &&
              t.kind === "none" &&
              o("WAWebSlashCommandThanksRecipient").getSoleThanksRecipientPhone(
                e,
              ) != null
              ? s._(/*BTDS*/ "")
              : null;
          })(P(e))
        : null;
    }
    function y(e) {
      return o("WAWebEmployeeCommandHandoff").canHandOff("thanks")
        ? (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "one" &&
              "name" in e
            ) {
              var t = e.name;
              return s._(/*BTDS*/ "", [s._param("name", t)]);
            }
            return ((typeof e == "object" && e !== null) ||
              typeof e == "function") &&
              e.kind === "none"
              ? s._(/*BTDS*/ "")
              : null;
          })(P(e))
        : null;
    }
    function C(e) {
      return (function (e) {
        return ((typeof e == "object" && e !== null) ||
          typeof e == "function") &&
          e.kind === "ask"
          ? M()
          : s._(/*BTDS*/ "");
      })(P(e));
    }
    function b(e) {
      return (function (e) {
        return ((typeof e == "object" && e !== null) ||
          typeof e == "function") &&
          e.kind === "ask"
          ? M()
          : s._(/*BTDS*/ "");
      })(P(e));
    }
    function v(e) {
      var t,
        n = e.context,
        r = e.draft,
        a = e.isOurDraft,
        i = e.sentStart,
        l = e.text,
        s = L(n, l);
      if (!S(n, l)) return (R(n, s, a), !0);
      var u = o("WAWebEmployeeCommandHandoff").createHandoffNonce(),
        c = function () {
          return E(n, s, u, a);
        },
        d = {
          context: n,
          draft: r,
          isOurDraft: a,
          message: w((t = n.mentions) != null ? t : [], l),
          nonce: u,
          pageMessage: s,
          phones: o(
            "WAWebSlashCommandThanksRecipient",
          ).getThanksRecipientPhones(n),
          sentStart: i,
        };
      return k(d)
        ? !0
        : (o("WAWebSlashCommandHandBack").showHandBackFallback({
            fallbackOpened: !1,
            progress: null,
            reason: "disabled",
            text: T(function () {
              (o("WAWebSlashCommandsUsageLogger").logFallbackOpen(
                "thanks",
                n.chat,
              ),
                c());
            }),
          }),
          o("WAWebSlashCommandsUsageLogger").logThanksResult({
            chat: n.chat,
            fallbackReason: "disabled",
          }),
          !1);
    }
    function S(e, t) {
      var n;
      return (
        o("WAWebEmployeeCommandHandoff").canHandOff("thanks") &&
        o("WAWebSlashCommandThanksRecipient").getSoleThanksRecipientPhone(e) !=
          null &&
        w((n = e.mentions) != null ? n : [], t).trim() !== ""
      );
    }
    function R(e, t, n) {
      var r = o("WAWebEmployeeCommandHandoff").canHandOff("thanks"),
        a = T(function () {
          (o("WAWebSlashCommandsUsageLogger").logFallbackOpen("thanks", e.chat),
            r
              ? E(
                  e,
                  t,
                  o("WAWebEmployeeCommandHandoff").createHandoffNonce(),
                  n,
                )
              : o("WAWebExternalLink.react").openExternalLink(_(t, null), {
                  noApiCmdHandling: !0,
                }));
        }),
        i = a.blocked,
        l = a.open;
      o("WAWebSlashCommandHandBack").showLastingHandBackToast(i, l);
    }
    function L(e, t) {
      var n;
      return w((n = e.mentions) != null ? n : [], t, []);
    }
    function E(e, t, n, r) {
      (o("WAWebSlashCommandsUsageLogger").expectHandBack(
        "thanks",
        e.chat,
        U([], t),
        "prefilled_page",
      ),
        o("WAWebExternalLink.react").openExternalLink(
          _(t, { waOrigin: window.location.origin, nonce: n }),
          { noApiCmdHandling: !0 },
        ),
        I(e, n, r));
    }
    function k(e) {
      var t = e.context,
        n = e.draft,
        r = e.isOurDraft,
        a = e.message,
        i = e.nonce,
        l = e.pageMessage,
        c = e.phones,
        d = e.sentStart,
        m = t.chat,
        p = null;
      o("WAWebSlashCommandsUsageLogger").expectHandBack("thanks", m, U(c, a));
      var f = _(l, { waOrigin: window.location.origin, nonce: i }),
        g = o("WAWebEmployeeCommandHandoff").startHandoff({
          fallbackUrl: f,
          getData: function () {
            return { phones: c.join(","), text: a };
          },
          kind: "thanks",
          nonce: i,
          onFailure: function (a, l) {
            (o("WAWebSlashCommandHandBack").putDraftInChat(t, n),
              a === "timeout"
                ? D(m, p)
                : o("WAWebSlashCommandHandBack").showHandBackFallback({
                    fallbackOpened: l,
                    progress: p,
                    reason: a,
                    text: T(function () {
                      (o("WAWebSlashCommandsUsageLogger").logFallbackOpen(
                        "thanks",
                        m,
                      ),
                        o("WAWebExternalLink.react").openExternalLink(f, {
                          noApiCmdHandling: !0,
                        }));
                    }),
                  }),
              o("WAWebSlashCommandsUsageLogger").logThanksResult({
                chat: m,
                fallbackReason: a,
                fallbackOpened: l,
              }),
              I(t, i, r));
          },
          onResult: function (n, o, a) {
            return x({
              context: t,
              isOurDraft: r,
              progress: p,
              ref: n,
              sentStart: d,
              shortLink: a,
            });
          },
          shortLink: !0,
          startUrl: u,
          windowName: "wa_employee_thanks_" + i,
        });
      return (
        g &&
          (p = o("WAWebSlashCommandHandBack").showHandBackProgressToast(
            s._(/*BTDS*/ ""),
          )),
        g
      );
    }
    function I(e, t, n) {
      o("WAWebEmployeeCommandHandoff").awaitHandoffLink({
        kind: "thanks",
        nonce: t,
        onResult: function (r) {
          return x({ context: e, isOurDraft: n, ref: r });
        },
      });
    }
    function T(e) {
      return {
        failed: s._(/*BTDS*/ ""),
        blocked: s._(/*BTDS*/ ""),
        open: {
          actionText: s._(/*BTDS*/ ""),
          onAction: e,
          testid: "slash-command-thanks-open-thanks",
        },
      };
    }
    function D(e, t) {
      o("WAWebSlashCommandHandBack").showHandBackNoAnswer({
        noAnswer: s._(/*BTDS*/ ""),
        checkFirst: s._(/*BTDS*/ ""),
        lastingAction: {
          actionText: s._(/*BTDS*/ ""),
          onAction: function () {
            (o("WAWebSlashCommandsUsageLogger").logFallbackOpen("thanks", e),
              o("WAWebExternalLink.react").openExternalLink(c, {
                noApiCmdHandling: !0,
              }));
          },
          testid: "slash-command-thanks-check-thanks",
        },
        progress: t,
      });
    }
    function x(t) {
      var r = t.context,
        a = t.isOurDraft,
        i = t.progress,
        l = t.ref,
        s = t.sentStart,
        u = t.shortLink,
        c = r.chat,
        d = o("WAWebSlashCommandHandBack").appendToDraftInChat(r, a, l),
        m =
          s != null
            ? o("WAWebSlashCommandHandBack").sendResultInChat(
                r,
                d,
                l,
                s + " " + l,
              )
            : (e || (e = n("Promise"))).resolve(!1);
      m.then(function (e) {
        ($({ chat: c, outcome: d, progress: i, ref: l, sent: e }),
          o("WAWebSlashCommandsUsageLogger").logThanksResult({
            chat: c,
            outcome: d,
            sent: e,
            shortLink: u,
          }));
      });
    }
    function $(e) {
      var t = e.chat,
        n = e.outcome,
        r = e.progress,
        a = e.ref,
        i = e.sent;
      o("WAWebSlashCommandHandBack").showHandBackOutcomeToast({
        chat: t,
        link: a,
        outcome: n,
        progress: r,
        sent: i,
        testid: "slash-command-thanks-link",
        text: {
          added: s._(/*BTDS*/ ""),
          addedInChat: function (t) {
            return s._(/*BTDS*/ "", [s._param("chat name", t)]);
          },
          ready: s._(/*BTDS*/ ""),
          sent: s._(/*BTDS*/ ""),
        },
      });
    }
    function P(e) {
      var t = o("WAWebSlashCommandThanksRecipient").getThanksRecipientPhones(
          e,
        ).length,
        n = o("WAWebSlashCommandThanksRecipient").getThanksRecipientName(e);
      return t > 1
        ? { kind: "many", count: t }
        : n != null
          ? { kind: "one", name: n }
          : N(e)
            ? { kind: "ask" }
            : { kind: "none" };
    }
    function N(e) {
      var t;
      return (
        o("WAWebChatGetters").getIsGroup(e.chat) &&
        ((t = e.mentions) != null ? t : []).length === 0 &&
        o("WAWebSlashCommandThanksRecipient").getThanksRecipient(e) == null
      );
    }
    function M() {
      return s._(/*BTDS*/ "");
    }
    function w(e, t, n) {
      n === void 0 &&
        (n = o("WAWebSlashCommandThanksRecipient").getThankedMentions(e));
      for (
        var r = new Set(
            n.map(function (e) {
              return e.toString();
            }),
          ),
          a = "",
          i = t.trimStart(),
          l = 0;
        l < e.length && W(i, e[l].name) === 0;
      ) {
        var s,
          u,
          c = e[l],
          d = c.name,
          p = c.wid,
          _ = i.slice(d.length + 1),
          f = (s = (u = _.match(m)) == null ? void 0 : u[0]) != null ? s : "";
        (r.has(p.toString()) ||
          (a += o("WAWebSlashCommandsToolText").getToolMention(p, d) + f),
          (i = _.slice(f.length)),
          l++);
      }
      var g = "";
      for (var h of e.slice(l)) {
        var y = h.name,
          C = h.wid,
          b = W(i, y);
        b !== -1 &&
          ((g +=
            i.slice(0, b) +
            o("WAWebSlashCommandsToolText").getToolMentionName(C, y)),
          (i = i.slice(b + y.length + 1)));
      }
      return o("WAWebSlashCommandsToolText").hideNumberMentions(a + g + i);
    }
    function A(e, t) {
      var n,
        r = (n = e.mentions) != null ? n : [];
      if (r.length > 0) return O().toString() + " " + B(t, r);
      var o = q(e),
        a = o != null ? s._(/*BTDS*/ "", [s._param("name", o)]) : O();
      return t === "" ? a.toString() : a.toString() + " " + t;
    }
    function F(e, t) {
      var n,
        r,
        a = (n = e.mentions) != null ? n : [];
      return a.length > 0
        ? o("WAWebSlashCommandHandBack").withCommandToken("thanks", B(t, a))
        : o("WAWebSlashCommandHandBack").withCommandToken(
            "thanks",
            (r = q(e)) != null ? r : "",
            t,
          );
    }
    function O() {
      return s._(/*BTDS*/ "");
    }
    function B(e, t) {
      var n = "",
        r = e;
      for (var a of t) {
        var i = a.name,
          l = a.wid,
          s = W(r, i);
        s !== -1 &&
          ((n +=
            r.slice(0, s) + o("WAWebMentionSuggestionsUtils").formatMention(l)),
          (r = r.slice(s + i.length + 1)));
      }
      return n + r;
    }
    function W(e, t) {
      var n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return e.search(new RegExp("@" + n + "(?![\\p{L}\\p{N}_])", "u"));
    }
    function q(e) {
      var t = o("WAWebSlashCommandThanksRecipient").getThanksRecipient(e);
      return t == null
        ? null
        : o("WAWebChatGetters").getIsGroup(e.chat)
          ? o("WAWebMentionSuggestionsUtils").formatMention(t)
          : o("WAWebSlashCommandCoworkers").getContactName(t);
    }
    function U(e, t) {
      var n = t.trim() !== "";
      return e.length > 0
        ? n
          ? "message_and_person"
          : "person_only"
        : n
          ? "message_only"
          : "none";
    }
    ((l.THANKS_START_URL = u),
      (l.capPrefillText = p),
      (l.getThanksUrl = _),
      (l.WAWebSlashCommandThanks = f),
      (l.getThanksMessage = w),
      (l.getThanksChatDraft = A));
  },
  226,
);
