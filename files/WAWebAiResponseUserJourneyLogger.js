__d(
  "WAWebAiResponseUserJourneyLogger",
  [
    "WALogger",
    "WAWebAiResponseUserJourneyContextBuilder",
    "WAWebAiResponseUserJourneyEvents",
    "WAWebAiResponseUserJourneyIdentity",
    "WAWebAiResponseUserJourneyMsgUtils",
    "WAWebBotBaseGating",
    "WAWebWamEnumAiResponseActionTypes",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 1e3,
      c = (function () {
        function t(e, t) {
          (t === void 0 && (t = u),
            (this.$2 = new Set()),
            (this.$3 = new Set()),
            (this.$4 = new Set()),
            (this.$6 = new Map()),
            (this.$7 = new Set()),
            (this.$1 = e),
            (this.$5 = t));
        }
        var n = t.prototype;
        return (
          (n.logAction = async function (t) {
            var e = t.actionType,
              n = t.response,
              r = await this.logActions({ actionType: e, responses: [n] });
            return r;
          }),
          (n.logActions = async function (t) {
            var e = t.actionType,
              n = t.responses;
            if (o("WAWebBotBaseGating").isAiResponseLoggingKilled()) return !1;
            var r = await this.$8({ actionType: e, responses: n });
            if (r == null) return !1;
            var a = await this.$9(r);
            return a;
          }),
          (n.logForwardSuccess = async function (t) {
            var e = this,
              n = t.destinationChatIds,
              r = t.responses;
            if (
              o("WAWebBotBaseGating").isAiResponseLoggingKilled() ||
              n.length === 0
            )
              return !1;
            var a = await this.$8({
              actionType: o("WAWebWamEnumAiResponseActionTypes")
                .AI_RESPONSE_ACTION_TYPES.FORWARD_SUCCESS,
              responses: r,
            });
            if (a == null) return !1;
            var i = await Promise.all([
                this.$10(a),
                Promise.all(
                  n.map(async function (t) {
                    return o(
                      "WAWebAiResponseUserJourneyContextBuilder",
                    ).buildAiResponseJourneyDestination(
                      t,
                      await e.$1.getChatType(t),
                      e.$1,
                    );
                  }),
                ),
              ]),
              l = i[0],
              s = i[1];
            return s
              .map(function (t) {
                return e.$11(l, t);
              })
              .includes(!0);
          }),
          (n.logResponseReceived = async function (t) {
            if (
              o("WAWebBotBaseGating").isAiResponseLoggingKilled() ||
              !o("WAWebAiResponseUserJourneyMsgUtils").isFinalBotResponse(t)
            )
              return !1;
            var e = await this.$8({
              actionType: o("WAWebWamEnumAiResponseActionTypes")
                .AI_RESPONSE_ACTION_TYPES.RESPONSE_RECEIVED,
              responses: [t],
            });
            if (e == null) return !1;
            var n = await this.$12(e);
            return n;
          }),
          (n.logPersistedResponseReceived = async function (t) {
            var e = await this.$1.getPersistedMessageByKey(t);
            if (e == null) return !1;
            var n = await this.logResponseReceived(e);
            return n;
          }),
          (n.$8 = async function (t) {
            var e = this,
              n = t.actionType,
              r = t.responses,
              a = await Promise.all(
                r.map(function (t) {
                  return o(
                    "WAWebAiResponseUserJourneyIdentity",
                  ).classifyBotResponseForJourneyLogging(t, e.$1.getChatType);
                }),
              ),
              i = a.find(function (e) {
                return e != null;
              });
            return i == null
              ? null
              : {
                  actionType: n,
                  chatType: i.chatType,
                  responses: r.filter(function (e, t) {
                    return a[t] != null;
                  }),
                };
          }),
          (n.$9 = async function (t) {
            return this.$11(await this.$10(t));
          }),
          (n.$10 = async function (t) {
            return t.responses.length > 1 ? this.$13(t) : [await this.$14(t)];
          }),
          (n.$11 = function (t, n) {
            var e = t.filter(Boolean).map(function (e) {
              return n != null ? babelHelpers.extends({}, e, n) : e;
            });
            if (e.length === 0) return !1;
            var r = !1;
            for (var a of e)
              r =
                o(
                  "WAWebAiResponseUserJourneyEvents",
                ).logAiResponseUserJourneyEvent(a) || r;
            return (
              o(
                "WAWebAiResponseUserJourneyEvents",
              ).logAiResponseUserJourneyGenaiEvent(d(e)),
              r
            );
          }),
          (n.$13 = async function (t) {
            var e = this,
              n = await Promise.all(
                t.responses.map(function (n) {
                  return e.$14(babelHelpers.extends({}, t, { responses: [n] }));
                }),
              ),
              r = new Map();
            for (var o of n)
              if (o != null) {
                var a,
                  i = (a = r.get(o.botEntryPointOrigin)) != null ? a : [];
                (i.push(o), r.set(o.botEntryPointOrigin, i));
              }
            return Array.from(r.values(), d);
          }),
          (n.$12 = async function (t) {
            var e = this,
              n = this.$15(t.responses[0]);
            if (n == null) return (this.$16(t), !1);
            try {
              var r = await this.$17(t, n);
              return r;
            } finally {
              (n.pendingKeys.forEach(function (t) {
                return e.$7.delete(t);
              }),
                await this.$18(n.pendingKeys));
            }
          }),
          (n.$18 = async function (n) {
            var t = this;
            await Promise.all(
              this.$19(n).map(function (n) {
                return t.$12(n).catch(function (t) {
                  return (
                    o("WALogger")
                      .WARN(
                        e ||
                          (e = babelHelpers.taggedTemplateLiteralLoose([
                            "[ai response user journey] failed to replay a held-back receipt",
                          ])),
                      )
                      .catching(r("getErrorSafe")(t))
                      .sendLogs("ai-response-user-journey-replay-failed"),
                    !1
                  );
                });
              }),
            );
          }),
          (n.$19 = function (t) {
            var e = this;
            return t.flatMap(function (t) {
              var n,
                r = (n = e.$6.get(t)) != null ? n : [];
              return (e.$6.delete(t), r);
            });
          }),
          (n.$16 = function (t) {
            var e = this,
              n = m(t.responses[0]).pendingKeys.find(function (t) {
                return e.$7.has(t);
              });
            if (n != null) {
              var r;
              this.$6.set(
                n,
                [].concat((r = this.$6.get(n)) != null ? r : [], [t]),
              );
            }
          }),
          (n.$17 = async function (t, n) {
            var e,
              r = await this.$14(t);
            if (r == null) return !1;
            var a = (e = r.responses[0]) == null ? void 0 : e.botResponseId,
              i = n.journeyAlreadyLogged || (a != null && this.$4.has(a)),
              l = a != null && this.$2.has(a),
              s =
                !i &&
                o(
                  "WAWebAiResponseUserJourneyEvents",
                ).logAiResponseUserJourneyEvent(r),
              u =
                !l &&
                o(
                  "WAWebAiResponseUserJourneyEvents",
                ).logAiResponseUserJourneyGenaiEvent(r);
            return (
              this.$20({
                didEmitGenai: u,
                journeyLogged: i || s,
                messageKey: n.messageKey,
                responseId: a,
              }),
              s
            );
          }),
          (n.$14 = async function (t) {
            var e = t.actionType,
              n = t.chatType,
              a = t.responses;
            try {
              var i = await o(
                "WAWebAiResponseUserJourneyContextBuilder",
              ).buildAiResponseJourneyContext(
                { actionType: e, chatType: n, responses: a },
                this.$1,
              );
              return i;
            } catch (e) {
              return (
                o("WALogger")
                  .WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[ai response user journey] failed to log response action",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("ai-response-user-journey-log-failed"),
                null
              );
            }
          }),
          (n.$15 = function (t) {
            var e = this,
              n = m(t),
              r = n.messageKey,
              o = n.pendingKeys,
              a = n.responseId;
            if (
              o.some(function (t) {
                return e.$7.has(t);
              })
            )
              return null;
            var i = this.$3.has(r) || (a != null && this.$4.has(a)),
              l = a != null && this.$2.has(a);
            return i && (a == null || l)
              ? null
              : (o.forEach(function (t) {
                  return e.$7.add(t);
                }),
                { journeyAlreadyLogged: i, messageKey: r, pendingKeys: o });
          }),
          (n.$20 = function (t) {
            var e = t.didEmitGenai,
              n = t.journeyLogged,
              r = t.messageKey,
              o = t.responseId;
            (n && (this.$21(this.$3, r), o != null && this.$21(this.$4, o)),
              e && o != null && this.$21(this.$2, o));
          }),
          (n.$21 = function (t, n) {
            if ((t.add(n), !(t.size <= this.$5)))
              for (var e of t) {
                t.delete(e);
                return;
              }
          }),
          t
        );
      })();
    function d(e) {
      var t = e[0];
      return e.length === 1
        ? t
        : babelHelpers.extends({}, t, {
            messageKeyHash: null,
            responses: e.flatMap(function (e) {
              return e.responses;
            }),
          });
    }
    function m(e) {
      var t = e.id.toString(),
        n = o("WAWebAiResponseUserJourneyMsgUtils").getBotResponseId(e);
      return {
        messageKey: t,
        pendingKeys: ["message:" + t].concat(
          n != null ? ["response:" + n] : [],
        ),
        responseId: n,
      };
    }
    l.WAWebAiResponseUserJourneyLogger = c;
  },
  98,
);
