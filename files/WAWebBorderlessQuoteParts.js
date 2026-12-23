__d(
  "WAWebBorderlessQuoteParts",
  [
    "WAWebBorderlessBubbleRouting",
    "WAWebBorderlessQuoteMentions",
    "WAWebClock",
    "WAWebFormat",
    "WAWebFormatConfiguration",
    "WAWebMediaOpaqueData",
    "WAWebMsgType",
    "WAWebQuotedMsgUtils",
    "WAWebUnformatSerializer",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 58;
    function s(e, t, n) {
      var r;
      return (r = o("WAWebBorderlessBubbleRouting").getBorderlessQuoteMediaType(
        e,
      )) != null
        ? r
        : null;
    }
    function u(e, t, n) {
      var r =
        n != null
          ? o("WAWebBorderlessQuoteMentions").formatQuoteTextWithMentions(
              e.unsafe(),
              n,
            )
          : o("WAWebQuotedMsgUtils").formatQuotedMsg(e).toString();
      return p(t) + r;
    }
    function c(e, t) {
      return p(t) + r("WAWebFormat")(e, m(), r("WAWebUnformatSerializer"));
    }
    var d;
    function m() {
      return (
        d != null ||
          (d = o("WAWebFormatConfiguration").Unformat({ mentions: {} })),
        d
      );
    }
    function p(e) {
      var t = e.caption,
        n = e.duration,
        r = e.isGif,
        a = e.type,
        i = Number(n),
        l =
          a === o("WAWebMsgType").MSG_TYPE.AUDIO ||
          (a === o("WAWebMsgType").MSG_TYPE.VIDEO &&
            !r &&
            (t == null || t === ""));
      return l && i > 0 ? o("WAWebClock").Clock.durationStr(i) + " " : "";
    }
    function _(t, n) {
      var r = n != null ? n : f(t);
      return r != null
        ? { thumbnail: { alt: "", height: e, src: r, width: e } }
        : {};
    }
    function f(e) {
      var t = e.body,
        n = e.linkThumbnail,
        a = e.mediaPreview,
        i = e.subtype,
        l = e.type;
      return a instanceof r("WAWebMediaOpaqueData")
        ? a.url()
        : l === o("WAWebMsgType").MSG_TYPE.LOCATION &&
            !r("isStringNullOrEmpty")(t)
          ? "data:image/jpeg;base64," + t
          : i === "url" && !r("isStringNullOrEmpty")(n)
            ? "data:image/jpeg;base64," + n
            : null;
    }
    ((l.getQuoteMediaType = s),
      (l.getQuoteText = u),
      (l.getQuoteSnapshotTextFor = c),
      (l.getQuoteThumbnail = _));
  },
  98,
);
