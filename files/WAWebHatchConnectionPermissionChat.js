__d(
  "WAWebHatchConnectionPermissionChat",
  [
    "fbt",
    "WALogger",
    "WATimeUtils",
    "WAWebBotUtils",
    "WAWebChatCollection",
    "WAWebComposeBoxActions",
    "WAWebFindChatAction",
    "WAWebHatchAccountSnapshot",
    "WAWebHatchConnectionNameOnDevice",
    "WAWebHatchLinkedStatusManager",
    "WAWebOpenHatchChatAction",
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
      g = "\u200D",
      h = null,
      y = null;
    async function C(t, n, a) {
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
                "hatch-connection-permission-chat: not prefilled, account or channel changed",
              ])),
          ),
          "not_prefilled"
        );
      if (!(await b(t, n))) return "not_prefilled";
      if (!R())
        return (
          o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-connection-permission-chat: not opened, account or channel changed after the prefill",
              ])),
          ),
          E(),
          "not_prefilled"
        );
      var i = "not_opened";
      try {
        await o("WAWebOpenHatchChatAction").openHatchChat(function () {
          R()
            ? (a(), (i = "opened"))
            : (o("WALogger").WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-connection-permission-chat: Connections kept, account or channel changed",
                  ])),
              ),
              E(),
              (i = "not_prefilled"));
        });
      } catch (e) {
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-connection-permission-chat/open-threw",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-connection-permission-chat-open-threw");
      }
      return i;
    }
    async function b(e, t) {
      try {
        var n = await o("WAWebFindChatAction").findOrCreateLatestChat(
            o("WAWebBotUtils").HATCH_BOT_FBID_WID,
            "hatchConnectionPermissions",
          ),
          a = n.chat;
        return o("WAWebHatchAccountSnapshot").isSameHatchAccount(
          t,
          o("WAWebHatchAccountSnapshot").readHatchAccountSnapshot(),
        )
          ? ((a.composeQuotedMsg = null),
            a.setComposeContents({
              text: e,
              timestamp: o("WATimeUtils").unixTime(),
            }),
            o("WAWebComposeBoxActions").ComposeBoxActions.setTextContent(a, ""),
            o("WAWebComposeBoxActions").ComposeBoxActions.paste(a, e),
            v({ account: t, text: e }),
            !0)
          : (o("WALogger").WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-connection-permission-chat: not prefilled, account or channel changed during the chat lookup",
                ])),
            ),
            !1);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-connection-permission-chat/prefill-threw",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-connection-permission-chat-prefill-threw"),
          !1
        );
      }
    }
    function v(e) {
      (y == null || y(),
        (h = e),
        (y = r("WAWebHatchLinkedStatusManager").subscribeToLinkedStatus(S)));
    }
    function S() {
      var e = h,
        t = o("WAWebHatchAccountSnapshot").readHatchAccountSnapshot();
      e == null || t == null || L(e, t) || E();
    }
    function R() {
      var e = h,
        t = o("WAWebHatchAccountSnapshot").readHatchAccountSnapshot();
      return e != null && t != null && L(e, t);
    }
    function L(e, t) {
      return o("WAWebHatchAccountSnapshot").isSameHatchAccount(e.account, t)
        ? !0
        : e.account.channel == null && t.owner === e.account.owner
          ? ((h = babelHelpers.extends({}, e, { account: t })), !0)
          : !1;
    }
    function E() {
      var e,
        t,
        n = h;
      ((h = null), y == null || y(), (y = null));
      var r = o("WAWebChatCollection").ChatCollection.get(
        o("WAWebBotUtils").HATCH_BOT_FBID_WID,
      );
      n == null ||
        r == null ||
        (o("WAWebComposeBoxActions").ComposeBoxActions.trigger(
          "flush_compose_contents_" + r.id.toString(),
        ),
        ((e = (t = r.getComposeContents()) == null ? void 0 : t.text) != null
          ? e
          : ""
        ).trim() === n.text.trim() &&
          (r.setComposeContents({}),
          o("WAWebComposeBoxActions").ComposeBoxActions.setTextContent(r, "")));
    }
    function k(e) {
      var t = T(
        o("WAWebHatchConnectionNameOnDevice").hatchConnectionNameOnDevice(e),
      );
      return (
        e.isGroup
          ? s._(/*BTDS*/ "", [s._param("group name", t)])
          : s._(/*BTDS*/ "", [s._param("connection name", t)])
      ).toString();
    }
    function I(e, t) {
      var n = x(t);
      if (!D(n)) return null;
      var r = T(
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
    function T(e) {
      var t = Array.from(x(e)).slice(0, _).join("").trimEnd();
      return D(t) ? t : s._(/*BTDS*/ "").toString();
    }
    function D(e) {
      return Array.from(e).some(function (e) {
        return !/(?:[\t-\r \xA0\xAD\u034F\u061C\u115F\u1160\u1680\u17B4\u17B5\u180B-\u180F\u2000-\u200F\u2028-\u202F\u205F-\u206F\u3000\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|[\uDB40-\uDB43][\uDC00-\uDFFF])/.test(
          e,
        );
      });
    }
    function x(e) {
      return Array.from(e)
        .filter($)
        .join("")
        .replace(
          /[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]+/g,
          " ",
        )
        .trim();
    }
    function $(e) {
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
    ((l.continueHatchPermissionInChat = C),
      (l.hatchAddPermissionMessage = k),
      (l.hatchEditPermissionMessage = I));
  },
  226,
);
