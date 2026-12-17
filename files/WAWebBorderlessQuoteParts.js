__d(
  "WAWebBorderlessQuoteParts",
  [
    "WAWebBorderlessBubbleRouting",
    "WAWebClock",
    "WAWebMediaOpaqueData",
    "WAWebMsgType",
    "WAWebQuotedMsgUtils",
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
    function u(e, t) {
      return c(t) + o("WAWebQuotedMsgUtils").formatQuotedMsg(e).toString();
    }
    function c(e) {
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
    function d(t, n) {
      var r = n != null ? n : m(t);
      return r != null
        ? { thumbnail: { alt: "", height: e, src: r, width: e } }
        : {};
    }
    function m(e) {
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
      (l.getQuoteThumbnail = d));
  },
  98,
);
