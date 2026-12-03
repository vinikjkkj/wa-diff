__d(
  "WAWebHatchConnectionPermissionChat",
  [
    "fbt",
    "WALogger",
    "WAWebHatchAccountSnapshot",
    "WAWebHatchConnectionNameOnDevice",
    "WAWebHatchCvmReadOnlyState",
    "WAWebOpenHatchChatAction",
    "WAWebSendHatchMuseChatText",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d,
      m,
      p,
      _ = 50,
      f = "\u200C",
      g = "\u200D";
    async function h(t, n, a) {
      if (
        n == null ||
        !o("WAWebHatchAccountSnapshot").isSameHatchAccount(
          n,
          o("WAWebHatchAccountSnapshot").readHatchAccountSnapshot(),
        )
      )
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-connection-permission-chat: not sent, account or channel changed",
              ])),
          ),
          "not_sent"
        );
      var i = "sent";
      if (o("WAWebHatchCvmReadOnlyState").getHatchCvmReadOnlyReason() != null)
        (o("WALogger").WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-connection-permission-chat: not sent, chat is read-only",
            ])),
        ),
          (i = "read_only"));
      else if (!(await y(t))) return "not_sent";
      if (
        !o("WAWebHatchAccountSnapshot").isSameHatchAccount(
          n,
          o("WAWebHatchAccountSnapshot").readHatchAccountSnapshot(),
        )
      )
        return (
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-connection-permission-chat: not opened, account or channel changed",
              ])),
          ),
          i
        );
      try {
        await o("WAWebOpenHatchChatAction").openHatchChat(function () {
          o("WAWebHatchAccountSnapshot").isSameHatchAccount(
            n,
            o("WAWebHatchAccountSnapshot").readHatchAccountSnapshot(),
          )
            ? a()
            : o("WALogger").WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-connection-permission-chat: Connections kept, account or channel changed",
                  ])),
              );
        });
      } catch (e) {
        o("WALogger")
          .WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-connection-permission-chat/open-threw",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-connection-permission-chat-open-threw");
      }
      return i;
    }
    async function y(e) {
      try {
        return (
          (await o("WAWebSendHatchMuseChatText").sendHatchMuseChatText(
            e,
            "hatchConnectionPermissions",
          )) != null
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-connection-permission-chat/send-threw",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-connection-permission-chat-send-threw"),
          !1
        );
      }
    }
    function C(e) {
      var t = v(
        o("WAWebHatchConnectionNameOnDevice").hatchConnectionNameOnDevice(e),
      );
      return (
        e.isGroup
          ? s._(/*BTDS*/ "", [s._param("group name", t)])
          : s._(/*BTDS*/ "", [s._param("connection name", t)])
      ).toString();
    }
    function b(e, t) {
      var n = R(t);
      if (!S(n)) return null;
      var r = v(
        o("WAWebHatchConnectionNameOnDevice").hatchConnectionNameOnDevice(e),
      );
      return (
        e.isGroup
          ? s._(/*BTDS*/ "", [
              s._param("permission title", n),
              s._param("group name", r),
            ])
          : s._(/*BTDS*/ "", [
              s._param("permission title", n),
              s._param("connection name", r),
            ])
      ).toString();
    }
    function v(e) {
      var t = Array.from(R(e)).slice(0, _).join("").trimEnd();
      return S(t) ? t : s._(/*BTDS*/ "").toString();
    }
    function S(e) {
      return Array.from(e).some(function (e) {
        return !/(?:[\t-\r \xA0\xAD\u034F\u061C\u115F\u1160\u1680\u17B4\u17B5\u180B-\u180F\u2000-\u200F\u2028-\u202F\u205F-\u206F\u3000\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|[\uDB40-\uDB43][\uDC00-\uDFFF])/.test(
          e,
        );
      });
    }
    function R(e) {
      return Array.from(e)
        .filter(L)
        .join("")
        .replace(
          /[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]+/g,
          " ",
        )
        .trim();
    }
    function L(e) {
      var t;
      if (e === f || e === g) return !0;
      var n = (t = e.codePointAt(0)) != null ? t : 0;
      return n >= 55296 && n <= 57343
        ? !1
        : !/(?:[\0-\x1F\x7F-\x9F\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F])/.test(
            e,
          ) ||
            /[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]/.test(
              e,
            );
    }
    ((l.continueHatchPermissionInChat = h),
      (l.hatchAddPermissionMessage = C),
      (l.hatchEditPermissionMessage = b));
  },
  226,
);
