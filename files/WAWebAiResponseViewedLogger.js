__d(
  "WAWebAiResponseViewedLogger",
  [
    "WALogger",
    "WAWebAiResponseUserJourneyMsgUtils",
    "WAWebAiResponseViewedContext",
    "WAWebAiResponseViewedGenaiWamEvent",
    "WAWebAiResponseViewedStateStore",
    "WAWebAiResponseViewedWamEvent",
    "WAWebBotBaseGating",
    "WAWebChatThreadLogging",
    "WAWebMetaAiChatActionIdentity",
    "WAWebMetaAiConversationIdentity",
    "WAWebUserPrefsBot",
    "WAWebWamEnumAiResponseViewedMomentType",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 1e3,
      c = 3,
      d = 512,
      m = {
        getContext: o("WAWebAiResponseViewedContext")
          .getAiResponseViewedContext,
        getAiSessionId: function () {
          return o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId(
            "response_viewed",
          );
        },
        getConversationIdentity: k,
        hashMessageId: o("WAWebChatThreadLogging").getMessageIDHMAC,
        hashThreadId: o("WAWebChatThreadLogging").getThreadIDHMAC,
        emitViewed: function (t) {
          return new (o(
            "WAWebAiResponseViewedWamEvent",
          ).AiResponseViewedWamEvent)(t).commit();
        },
        emitGenai: function (t) {
          return new (o(
            "WAWebAiResponseViewedGenaiWamEvent",
          ).AiResponseViewedGenaiWamEvent)(t).commit();
        },
        hasLoggedView: o("WAWebUserPrefsBot").hasLoggedAiResponseView,
        recordLoggedView: o("WAWebUserPrefsBot").recordLoggedAiResponseView,
        reportError: S,
        reportPersistenceError: R,
      },
      p = (function () {
        function e(e, t) {
          (e === void 0 && (e = m),
            t === void 0 && (t = d),
            (this.$1 = e),
            (this.$2 = new (o(
              "WAWebAiResponseViewedStateStore",
            ).AiResponseViewedStateStore)(t)));
        }
        var t = e.prototype;
        return (
          (t.logResponseViewed = async function (t) {
            var e = this,
              n,
              r = t.msg,
              a = t.visibleTime,
              i = t.isViewable,
              l =
                i === void 0
                  ? function () {
                      return !0;
                    }
                  : i,
              s = r.unsafe(),
              u = function () {
                return e.$3(s);
              };
            if (!u()) return "ineligible";
            var c = o("WAWebAiResponseUserJourneyMsgUtils").getBotResponseId(s);
            if (
              c != null &&
              o(
                "WAWebAiResponseViewedStateStore",
              ).AI_RESPONSE_VIEWED_EVENTS.every(function (t) {
                return e.$4(c, t);
              })
            )
              return "complete";
            if (!l()) return "retryable";
            var d = this.$2.acquire(s);
            return d == null || d.pending
              ? "retryable"
              : (c != null && this.$5(d, c),
                this.$6(d, a),
                (n = b(d)) != null
                  ? n
                  : this.$7({
                      state: d,
                      response: s,
                      visibleTime: a,
                      canEmit: function () {
                        return l() && u();
                      },
                      isEligible: u,
                    }));
          }),
          (t.$4 = function (t, n) {
            return this.$1.hasLoggedView(L(t, n));
          }),
          (t.$5 = function (t, n) {
            for (var e of o("WAWebAiResponseViewedStateStore")
              .AI_RESPONSE_VIEWED_EVENTS) {
              var r = t.events[e];
              !r.logged && this.$4(n, e) && (r.logged = !0);
            }
          }),
          (t.$8 = function (t, n) {
            this.$1
              .recordLoggedView(L(t, n))
              .catch(this.$1.reportPersistenceError);
          }),
          (t.$3 = function (t) {
            return (
              !o("WAWebBotBaseGating").isAiResponseLoggingKilled() &&
              o("WAWebAiResponseUserJourneyMsgUtils").getBotResponseId(t) !=
                null &&
              v(t) &&
              o("WAWebAiResponseViewedContext").isEligibleAiResponseViewed(t)
            );
          }),
          (t.$7 = async function (t) {
            var e = t.canEmit,
              n = t.isEligible,
              r = t.response,
              o = t.state,
              a = t.visibleTime;
            o.pending = !0;
            try {
              var i = await this.$9(o, r, a, e);
              return i != null ? i : n() ? "retryable" : "ineligible";
            } catch (e) {
              var l;
              return (this.$10(o, e), (l = b(o)) != null ? l : "retryable");
            } finally {
              o.pending = !1;
            }
          }),
          (t.$10 = function (t, n) {
            var e = y(t),
              r = e.some(function (e) {
                return !e.errorReported;
              });
            for (var o of e) ((o.failures += 1), (o.errorReported = !0));
            r && this.$1.reportError(n);
          }),
          (t.$9 = async function (t, n, r, o) {
            var e,
              a,
              i = this;
            this.$6(t, r);
            var l =
              (e = t.context) != null ? e : await this.$1.getContext(n, r);
            if (l == null) return (g(t), b(t));
            if (!o()) return null;
            var s = (a = t.aiSessionId) != null ? a : this.$1.getAiSessionId();
            return (
              (t.context = l),
              (t.aiSessionId = s),
              await Promise.all([
                this.$11({
                  canEmit: o,
                  emit: this.$1.emitViewed,
                  event: "viewed",
                  getData: async function (t) {
                    return babelHelpers.extends(
                      {},
                      _({ aiSessionId: s, context: l, hashedResponseId: t }),
                      await i.$12(l),
                    );
                  },
                  hashInput: l.botResponseId,
                  responseId: l.botResponseId,
                  state: t,
                }),
                this.$11({
                  canEmit: o,
                  emit: this.$1.emitGenai,
                  event: "genai",
                  getData: function (t) {
                    return f({ context: l, hashedAiSessionId: t });
                  },
                  hashInput: s,
                  responseId: l.botResponseId,
                  state: t,
                }),
              ]),
              b(t)
            );
          }),
          (t.$6 = function (t, n) {
            if (t.contextVisibleTime !== n) {
              t.contextVisibleTime = n;
              var e = h(t);
              e.some(function (e) {
                return e.logged;
              }) || ((t.context = null), (t.aiSessionId = null));
              for (var r of e)
                r.logged || ((r.failures = 0), (r.errorReported = !1));
            }
          }),
          (t.$11 = async function (t) {
            var e = t.canEmit,
              n = t.emit,
              r = t.event,
              o = t.getData,
              a = t.hashInput,
              i = t.responseId,
              l = t.state,
              s = l.events[r];
            if (!C(s))
              try {
                var u = await this.$1.hashMessageId(a);
                if (u == null || u === "") {
                  this.$13(s, r);
                  return;
                }
                var c = await o(u);
                if (!e()) return;
                (n(c), (s.logged = !0), this.$8(i, r));
              } catch (e) {
                ((s.failures += 1),
                  s.errorReported ||
                    ((s.errorReported = !0), this.$1.reportError(e)));
              }
          }),
          (t.$13 = function (t, n) {
            ((t.failures += 1),
              t.failures >= c &&
                !t.errorReported &&
                ((t.errorReported = !0),
                this.$1.reportError(
                  r("err")("AI response viewed %s hash unavailable", n),
                )));
          }),
          (t.$12 = async function (t) {
            var e = await Promise.all([
                t.legacyThreadId != null ? this.$14(t.legacyThreadId) : null,
                this.$15(t.chatId),
              ]),
              n = e[0],
              r = e[1];
            return babelHelpers.extends(
              {},
              n != null && n !== "" ? { metaAiConversationThreadId: n } : {},
              r,
            );
          }),
          (t.$14 = async function (t) {
            try {
              var e = await this.$1.hashThreadId(t);
              return e == null || e === ""
                ? (this.$1.reportError(
                    r("err")("AI response viewed thread hash unavailable"),
                  ),
                  null)
                : e;
            } catch (e) {
              return (this.$1.reportError(e), null);
            }
          }),
          (t.$15 = async function (t) {
            try {
              return await this.$1.getConversationIdentity(t);
            } catch (e) {
              return (this.$1.reportError(e), {});
            }
          }),
          e
        );
      })();
    function _(e) {
      var t,
        n,
        r = e.aiSessionId,
        a = e.context,
        i = e.hashedResponseId;
      return {
        aiResponseViewedMoment: o("WAWebWamEnumAiResponseViewedMomentType")
          .AI_RESPONSE_VIEWED_MOMENT_TYPE.RESPONSE_VIEWED,
        aiSessionId: r,
        botPromptType: a.botPromptType,
        botResponseType: a.botResponseType,
        botType: a.botType,
        hashedResponseId: i,
        msElapsedSincePrompt: a.msElapsedSincePrompt,
        rawBotEntryPoint: (t = a.rawBotEntryPoint) != null ? t : void 0,
        rawPromptEntryPoint: (n = a.rawPromptEntryPoint) != null ? n : void 0,
      };
    }
    function f(e) {
      var t = e.context,
        n = e.hashedAiSessionId;
      return {
        aiResponseViewedMoment: o("WAWebWamEnumAiResponseViewedMomentType")
          .AI_RESPONSE_VIEWED_MOMENT_TYPE.RESPONSE_VIEWED,
        botPromptType: t.botPromptType,
        botResponseId: t.botResponseId,
        botResponseType: t.botResponseType,
        botType: t.botType,
        hashedAiSessionId: n,
        sElapsedSincePrompt: Math.max(
          0,
          Math.floor(t.msElapsedSincePrompt / u),
        ),
      };
    }
    function g(e) {
      for (var t of y(e)) t.failures += 1;
    }
    function h(e) {
      return o("WAWebAiResponseViewedStateStore").AI_RESPONSE_VIEWED_EVENTS.map(
        function (t) {
          return e.events[t];
        },
      );
    }
    function y(e) {
      return h(e).filter(function (e) {
        return !C(e);
      });
    }
    function C(e) {
      return e.logged || e.failures >= c;
    }
    function b(e) {
      var t = h(e);
      return t.every(function (e) {
        return e.logged;
      })
        ? "complete"
        : t.every(C)
          ? "failed"
          : null;
    }
    function v(e) {
      return e.botResponseTargetId != null && e.botResponseTargetId !== "";
    }
    function S(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[ai response viewed] emission failed",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("ai-response-viewed-log-failed");
    }
    function R(e) {
      o("WALogger")
        .WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[ai response viewed] saving a logged view failed",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("ai-response-viewed-persist-failed");
    }
    function L(e, t) {
      return e + ":" + t;
    }
    var E = new p();
    async function k(e) {
      var t = o(
          "WAWebMetaAiConversationIdentity",
        ).getMetaAiConversationIdentity(
          await o(
            "WAWebMetaAiChatActionIdentity",
          ).resolveMetaAiChatActionIdentity(e),
        ),
        n = t.conversationThreadId,
        r = t.isCanonicalThread,
        a = {};
      return (
        n != null && (a.conversationThreadId = n),
        r != null && (a.isCanonicalThread = r),
        a
      );
    }
    ((l.WAWebAiResponseViewedLogger = p), (l.aiResponseViewedLogger = E));
  },
  98,
);
