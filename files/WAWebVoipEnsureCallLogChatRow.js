__d(
  "WAWebVoipEnsureCallLogChatRow",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebApiChat",
    "WAWebApiChatCommon",
    "WAWebCreateChat",
    "WAWebDbErrors",
    "WAWebUsernameTypes",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = new Map();
    async function f(e, t) {
      if (!e.id.isRegularUser()) return t;
      var n = e.id.toString(),
        r = _.get(n);
      return (
        r == null &&
          ((r = h(e, t).finally(function () {
            _.delete(n);
          })),
          _.set(n, r)),
        g(t, await r)
      );
    }
    function g(e, t) {
      var n = t == null ? void 0 : t.ephemeralSettingTimestamp,
        r = e.t;
      return t == null || n == null || r == null || r <= n
        ? e
        : babelHelpers.extends({}, e, {
            ephemeralDuration: t.ephemeralDuration,
          });
    }
    async function h(t, n) {
      var a = t.id;
      if ((await y(a)) !== !1) return null;
      var i = o("WATimeUtils").millisTime();
      try {
        var l,
          d,
          m = t.accountLid;
        if (m == null) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[voip] call log chat row missing and no accountLid for ",
                  "",
                ])),
              a.toLogString(),
            )
            .sendLogs("voip-call-log-chat-no-account-lid");
          return;
        }
        return (
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] call log chat row missing for ",
                ", creating",
              ])),
            a.toLogString(),
          ),
          await o("WAWebCreateChat").createChat({
            createChatOrigin: "voipCallLog",
            destination: { chatId: a, accountLid: m },
            initialProps: babelHelpers.extends(
              {
                createdLocally: (l = t.createdLocally) != null ? l : !0,
                lidOriginType:
                  (d = t.lidOriginType) != null
                    ? d
                    : a.isLid()
                      ? o("WAWebUsernameTypes").LidOriginType.GENERAL
                      : void 0,
              },
              t.t != null ? { t: t.t } : null,
            ),
            options: { firstIncomingMsg: n },
          }),
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] call log chat row created for ",
                " in ",
                "ms",
              ])),
            a.toLogString(),
            o("WATimeUtils").millisTime() - i,
          ),
          b(a)
        );
      } catch (e) {
        if (e instanceof o("WAWebDbErrors").DbOnLogoutAbort) throw e;
        return (
          e instanceof o("WAWebApiChat").CreateChatDuplicateError ||
            o("WALogger")
              .WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[voip] call log chat creation failed for ",
                    " after ",
                    "ms",
                  ])),
                a.toLogString(),
                o("WATimeUtils").millisTime() - i,
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("voip-call-log-chat-create-failed"),
          b(a)
        );
      }
    }
    async function y(e) {
      var t = await C(e);
      return t == null ? C(e) : t;
    }
    async function C(e) {
      try {
        return (await o("WAWebApiChatCommon").getChatRecord(e)) != null;
      } catch (t) {
        if (t instanceof o("WAWebDbErrors").DbOnLogoutAbort) throw t;
        return (
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[voip] call log chat row not read for ",
                  "",
                ])),
              e.toLogString(),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("voip-call-log-chat-row-not-read"),
          null
        );
      }
    }
    async function b(e) {
      var t;
      try {
        t = await o("WAWebApiChatCommon").getChatRecord(e);
      } catch (t) {
        if (t instanceof o("WAWebDbErrors").DbOnLogoutAbort) throw t;
        o("WALogger")
          .WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] call log chat row not read for ",
                "",
              ])),
            e.toLogString(),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("voip-call-log-chat-row-not-read");
        return;
      }
      return (
        t == null &&
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[voip] call log chat row still missing for ",
                  "",
                ])),
              e.toLogString(),
            )
            .sendLogs("voip-call-log-chat-row-not-created"),
        t == null
          ? null
          : {
              ephemeralDuration: t.ephemeralDuration,
              ephemeralSettingTimestamp: t.ephemeralSettingTimestamp,
            }
      );
    }
    l.ensureCallLogChatRow = f;
  },
  98,
);
