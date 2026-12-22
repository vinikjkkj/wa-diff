__d(
  "WAWebMsgViewCount",
  [
    "fbt",
    "WAWebCommonNewsletterStrings",
    "WAWebL10N",
    "WAWebL10NNumbersPluginRegistry",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebNewsletterGatingUtils",
    "useWAWebMsgValues",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = 1;
    function u(e, t, n) {
      switch (n) {
        case o("WAWebMsgType").MSG_TYPE.PTT:
        case o("WAWebMsgType").MSG_TYPE.AUDIO:
          return s._(/*BTDS*/ "", [
            s._plural(
              o("WAWebCommonNewsletterStrings").roundToThousands(e),
              "number",
              t,
            ),
          ]);
        default:
          return s._(/*BTDS*/ "", [
            s._plural(
              o("WAWebCommonNewsletterStrings").roundToThousands(e),
              "number",
              t,
            ),
          ]);
      }
    }
    function c(e, t, n) {
      switch (n) {
        case o("WAWebMsgType").MSG_TYPE.PTT:
        case o("WAWebMsgType").MSG_TYPE.AUDIO:
          return s._(/*BTDS*/ "", [
            s._plural(
              o("WAWebCommonNewsletterStrings").roundToThousands(e),
              "number",
              t,
            ),
          ]);
        default:
          return s._(/*BTDS*/ "", [
            s._plural(
              o("WAWebCommonNewsletterStrings").roundToThousands(e),
              "number",
              t,
            ),
          ]);
      }
    }
    function d(t, n) {
      var a = Math.max(t != null ? t : 0, 0) + e,
        i = r("WAWebL10N").d(a);
      return o(
        "WAWebNewsletterGatingUtils",
      ).isNewsletterViewsVPVDefinitionEnabled()
        ? i
        : a >= o("WAWebL10NNumbersPluginRegistry").M
          ? u(a, i, n)
          : c(a, i, n);
    }
    function m(e) {
      var t = o("useWAWebMsgValues").useMsgValues(e, [
          o("WAWebMsgGetters").getViewCount,
          o("WAWebMsgGetters").getType,
          o("WAWebMsgGetters").getIsNewsletterMsg,
        ]),
        n = t[0],
        r = t[1],
        a = t[2];
      return a ? d(n, r) : null;
    }
    ((l.formatViewCount = d), (l.useWAWebLocalizedViewCount = m));
  },
  226,
);
