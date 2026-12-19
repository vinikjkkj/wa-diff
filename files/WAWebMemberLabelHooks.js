__d(
  "WAWebMemberLabelHooks",
  [
    "WAWebMemberLabelCollection",
    "WAWebMemberLabelKey",
    "WAWebMemberLabelsFrontendUtils",
    "WAWebMemberTagChipGating",
    "WAWebUserUtils",
    "isStringNotNullAndNotWhitespaceOnly",
    "react",
    "useWAWebListener",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e || (e = o("react"))).useState;
    function u(e, t) {
      return new (r("WAWebMemberLabelKey"))({ chatId: e, member: t });
    }
    function c(e) {
      return e === "" ? null : e;
    }
    function d(e) {
      if (e) {
        var t;
        return c(
          (t = r("WAWebMemberLabelCollection").get(e)) == null
            ? void 0
            : t.label,
        );
      }
    }
    function m(e) {
      var t,
        n = (t = e == null ? void 0 : e.toString()) != null ? t : "",
        a = s(function () {
          return { label: d(e), labelKey: n };
        }),
        i = a[0],
        l = a[1];
      return (
        o("useWAWebListener").useListener(
          r("WAWebMemberLabelCollection"),
          n,
          function (e) {
            l({ label: c(e == null ? void 0 : e.label), labelKey: n });
          },
        ),
        i.labelKey === n ? i.label : d(e)
      );
    }
    function p(e) {
      var t = o("WAWebUserUtils").getMeLidUserOrThrow(),
        n = o("WAWebMemberLabelsFrontendUtils").memberLabelKeyFrom({
          from: "chat_and_member",
          chatId: e,
          member: t,
        }),
        a = m(n);
      return r("isStringNotNullAndNotWhitespaceOnly")(a);
    }
    function _(e, t, n) {
      var a = m(
        o("WAWebMemberLabelsFrontendUtils").memberLabelKeyFrom({
          from: "message",
          chat: e,
          sender: t,
        }),
      );
      return e == null || !r("isStringNotNullAndNotWhitespaceOnly")(a)
        ? null
        : o("WAWebMemberTagChipGating").isBubbleChipEnabled(e.id)
          ? n
            ? "pill_beside_name"
            : "pill_below_name"
          : "text_below_name";
    }
    ((l.createMemberLabelKey = u),
      (l.useMemberLabelValue = m),
      (l.useHasSelfMemberLabelForChat = p),
      (l.useMessageMemberLabelLayout = _));
  },
  98,
);
