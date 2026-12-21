__d(
  "WAWebAiResponseViewedLogger",
  [
    "WALogger",
    "WAWebAiResponseUserJourneyMenuActionLogger",
    "WAWebAiResponseViewedContext",
    "WAWebAiResponseViewedGenaiWamEvent",
    "WAWebAiResponseViewedStateStore",
    "WAWebAiResponseViewedWamEvent",
    "WAWebBotBaseGating",
    "WAWebChatThreadLogging",
    "WAWebLidMigrationUtils",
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
        getContext: function (t, n, r) {
          return o("WAWebAiResponseViewedContext").getAiResponseViewedContext(
            t,
            n,
            void 0,
            r,
          );
        },
        getAiSessionId: function () {
          return o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId(
            "response_viewed",
          );
        },
        getConversationIdentity: T,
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
        logViewedJourney: function (t) {
          return o("WAWebAiResponseUserJourneyMenuActionLogger")
            .logAiResponseViewed == null
            ? void 0
            : o(
                "WAWebAiResponseUserJourneyMenuActionLogger",
              ).logAiResponseViewed(t);
        },
        recordLoggedView: o("WAWebUserPrefsBot").recordLoggedAiResponseView,
        recordLoggedViewKeys:
          o("WAWebUserPrefsBot").recordLoggedAiResponseViewKeys,
        reportError: S,
        reportPersistenceError: R,
      },
      p = (function () {
        function e(e, t) {
          (e === void 0 && (e = m),
            t === void 0 && (t = d),
            (this.$3 = new Set()),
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
              i = t.moment,
              l =
                i === void 0
                  ? o("WAWebWamEnumAiResponseViewedMomentType")
                      .AI_RESPONSE_VIEWED_MOMENT_TYPE.RESPONSE_VIEWED
                  : i,
              s = t.isViewable,
              u =
                s === void 0
                  ? function () {
                      return !0;
                    }
                  : s,
              c = r.unsafe(),
              d = function () {
                return e.$4(c, l);
              };
            if (!d()) return "ineligible";
            var m = k(l) ? this.$5(c) : [];
            if (
              m.length ===
              o("WAWebAiResponseViewedStateStore").AI_RESPONSE_VIEWED_EVENTS
                .length
            )
              return "complete";
            if (!u()) return "retryable";
            var p = this.$2.acquire(c, l);
            return p == null || p.pending
              ? "retryable"
              : (this.$6(
                  p,
                  o("WAWebAiResponseViewedStateStore").getAiResponseViewKey(c),
                  m,
                ),
                this.$7(p, a),
                (n = b(p)) != null
                  ? n
                  : this.$8({
                      state: p,
                      response: c,
                      visibleTime: a,
                      canEmit: function () {
                        return u() && d();
                      },
                      isEligible: d,
                    }));
          }),
          (t.$5 = function (t) {
            var e,
              n = L(t),
              r =
                (e = o("WAWebLidMigrationUtils").getAlternateMsgKey(t.id)) ==
                null
                  ? void 0
                  : e.toString(),
              a = [],
              i = [],
              l = !1;
            for (var s of o("WAWebAiResponseViewedStateStore")
              .AI_RESPONSE_VIEWED_EVENTS) {
              var u = this.$9(n, r, s);
              u != null &&
                (a.push(s),
                i.push.apply(i, u.keys),
                l || (l = u.needsBackfill));
            }
            return (
              l &&
                this.$10(t.id.toString()) &&
                this.$1
                  .recordLoggedViewKeys(i)
                  .catch(this.$1.reportPersistenceError),
              a
            );
          }),
          (t.$10 = function (t) {
            if (this.$3.has(t)) return !1;
            if (this.$3.size >= d) {
              var e = this.$3.values().next().value;
              e != null && this.$3.delete(e);
            }
            return (this.$3.add(t), !0);
          }),
          (t.$9 = function (t, n, r) {
            var e = this,
              o = t.map(function (e) {
                return E(e, r);
              }),
              a = o.filter(function (t) {
                return e.$1.hasLoggedView(t);
              }).length;
            if (a > 0) return { keys: o, needsBackfill: a !== o.length };
            if (n == null) return null;
            var i = E(n, r);
            return this.$1.hasLoggedView(i)
              ? { keys: [].concat(o, [i]), needsBackfill: !0 }
              : null;
          }),
          (t.$6 = function (t, n, r) {
            var e = t.viewKey !== n;
            t.viewKey = n;
            for (var a of o("WAWebAiResponseViewedStateStore")
              .AI_RESPONSE_VIEWED_EVENTS) {
              var i = t.events[a];
              r.includes(a) ? (i.logged = !0) : i.logged && e && this.$11(t, a);
            }
          }),
          (t.$11 = function (t, n, r) {
            (r === void 0 && (r = [t.viewKey]),
              k(t.moment) &&
                this.$1
                  .recordLoggedViewKeys(
                    r.map(function (e) {
                      return E(e, n);
                    }),
                  )
                  .catch(this.$1.reportPersistenceError));
          }),
          (t.$4 = function (t, n) {
            return (
              !o("WAWebBotBaseGating").isAiResponseLoggingKilled() &&
              o("WAWebAiResponseViewedContext").isAiResponseViewIdentifiable(
                t,
              ) &&
              v(t) &&
              o("WAWebAiResponseViewedContext").isEligibleAiResponseViewed(t, n)
            );
          }),
          (t.$8 = async function (t) {
            var e = t.canEmit,
              n = t.isEligible,
              r = t.response,
              o = t.state,
              a = t.visibleTime;
            o.pending = !0;
            try {
              var i = await this.$12(o, r, a, e);
              return i != null ? i : n() ? "retryable" : "ineligible";
            } catch (e) {
              var l;
              return (this.$13(o, e), (l = b(o)) != null ? l : "retryable");
            } finally {
              o.pending = !1;
            }
          }),
          (t.$13 = function (t, n) {
            var e = y(t),
              r = e.some(function (e) {
                return !e.errorReported;
              });
            for (var o of e) ((o.failures += 1), (o.errorReported = !0));
            r && this.$1.reportError(n);
          }),
          (t.$12 = async function (t, n, r, a) {
            var e,
              i,
              l = this;
            this.$7(t, r);
            var s =
              (e = t.context) != null
                ? e
                : await this.$1.getContext(n, r, t.moment);
            if (s == null) return (g(t), b(t));
            if (!a()) return null;
            var u = (i = t.aiSessionId) != null ? i : this.$1.getAiSessionId();
            ((t.context = s), (t.aiSessionId = u));
            var c = t.moment;
            return (
              await Promise.all([
                this.$14({
                  canEmit: a,
                  emit: this.$1.emitViewed,
                  event: "viewed",
                  getData: async function (t) {
                    return babelHelpers.extends(
                      {},
                      _({
                        aiSessionId: u,
                        context: s,
                        hashedResponseId: t,
                        moment: c,
                      }),
                      await l.$15(s),
                    );
                  },
                  hashInput: s.botResponseId,
                  onLogged:
                    c ===
                    o("WAWebWamEnumAiResponseViewedMomentType")
                      .AI_RESPONSE_VIEWED_MOMENT_TYPE.RESPONSE_VIEWED
                      ? function () {
                          return l.$1.logViewedJourney(n);
                        }
                      : null,
                  viewKeys: L(n),
                  state: t,
                }),
                this.$14({
                  canEmit: a,
                  emit: this.$1.emitGenai,
                  event: "genai",
                  getData: function (t) {
                    return f({ context: s, hashedAiSessionId: t, moment: c });
                  },
                  hashInput: u,
                  viewKeys: L(n),
                  state: t,
                }),
              ]),
              b(t)
            );
          }),
          (t.$7 = function (t, n) {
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
          (t.$14 = async function (t) {
            var e = t.canEmit,
              n = t.emit,
              r = t.event,
              o = t.getData,
              a = t.hashInput,
              i = t.onLogged,
              l = t.state,
              s = t.viewKeys,
              u = l.events[r];
            if (!C(u))
              try {
                var c = a != null ? await this.$1.hashMessageId(a) : "";
                if (c == null || (a != null && c === "")) {
                  this.$16(u, r);
                  return;
                }
                var d = await o(c);
                if (!e()) return;
                (n(d), (u.logged = !0), this.$11(l, r, s), i == null || i());
              } catch (e) {
                ((u.failures += 1),
                  u.errorReported ||
                    ((u.errorReported = !0), this.$1.reportError(e)));
              }
          }),
          (t.$16 = function (t, n) {
            ((t.failures += 1),
              t.failures >= c &&
                !t.errorReported &&
                ((t.errorReported = !0),
                this.$1.reportError(
                  r("err")("AI response viewed %s hash unavailable", n),
                )));
          }),
          (t.$15 = async function (t) {
            var e = await Promise.all([
                t.legacyThreadId != null ? this.$17(t.legacyThreadId) : null,
                this.$18(t.chatId),
              ]),
              n = e[0],
              r = e[1];
            return babelHelpers.extends(
              {},
              n != null && n !== "" ? { metaAiConversationThreadId: n } : {},
              r,
            );
          }),
          (t.$17 = async function (t) {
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
          (t.$18 = async function (t) {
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
        o = e.context,
        a = e.hashedResponseId,
        i = e.moment;
      return {
        aiResponseViewedMoment: i,
        aiSessionId: r,
        botPromptType: o.botPromptType,
        botResponseType: o.botResponseType,
        botType: o.botType,
        hashedResponseId: a,
        msElapsedSincePrompt: o.msElapsedSincePrompt,
        rawBotEntryPoint: (t = o.rawBotEntryPoint) != null ? t : void 0,
        rawPromptEntryPoint: (n = o.rawPromptEntryPoint) != null ? n : void 0,
      };
    }
    function f(e) {
      var t,
        n = e.context,
        r = e.hashedAiSessionId,
        o = e.moment;
      return {
        aiResponseViewedMoment: o,
        botPromptType: n.botPromptType,
        botResponseId: (t = n.botResponseId) != null ? t : "",
        botResponseType: n.botResponseType,
        botType: n.botType,
        hashedAiSessionId: r,
        sElapsedSincePrompt: Math.max(
          0,
          Math.floor(n.msElapsedSincePrompt / u),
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
    function L(e) {
      var t = o("WAWebAiResponseViewedStateStore").getAiResponseViewKey(e),
        n = e.id.toString();
      return t === n ? [t] : [t, n];
    }
    function E(e, t) {
      return e + ":" + t;
    }
    function k(e) {
      return (
        e ===
        o("WAWebWamEnumAiResponseViewedMomentType")
          .AI_RESPONSE_VIEWED_MOMENT_TYPE.RESPONSE_VIEWED
      );
    }
    var I = new p();
    async function T(e) {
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
    ((l.WAWebAiResponseViewedLogger = p), (l.aiResponseViewedLogger = I));
  },
  98,
);
