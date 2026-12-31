__d(
  "WAWebRichResponsePreviewText",
  [
    "WAWebGetPlainTextFromBotMsg",
    "WAWebHatchJarvisPayload",
    "WAWebHatchJarvisPresentation",
    "WAWebHatchJarvisReplyGate",
    "WAWebHatchJarvisText",
    "WAWebMsgGetters",
    "WAWebRichResponseQuoteMarkdown",
    "WAWebUnifiedResponseUtils",
    "fbs",
    "getPlainTextFromUnifiedResponse",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n = s(e);
      if (n != null) return n;
      if (o("WAWebUnifiedResponseUtils").isUnifiedResponseVisible(e)) {
        var a =
          d(e, e.unifiedResponse) ||
          r("getPlainTextFromUnifiedResponse")(e.unifiedResponse);
        if (a !== "") return a;
      }
      var i =
          (t = o("WAWebGetPlainTextFromBotMsg").getPlainTextFromBotMsg(e)) !=
          null
            ? t
            : "",
        l = o("WAWebRichResponseQuoteMarkdown").stripServerFileImages(i);
      return l === i ? i : l.replace(/\n{3,}/g, "\n\n").trim() || u();
    }
    function s(e) {
      var t = e.unifiedResponse;
      if (
        t == null ||
        !o("WAWebUnifiedResponseUtils").isUnifiedResponseVisible(e)
      )
        return null;
      var n = m(e, t);
      if (n != null) {
        var r = !1,
          a = !1,
          i = o("WAWebHatchJarvisText").getHatchJarvisReplyText(n, {
            onEmbedsRemoved: function (t) {
              (r ||
                (r = t.some(o("WAWebHatchJarvisText").isHatchJarvisImageEmbed)),
                a ||
                  (a = !t.every(
                    o("WAWebHatchJarvisText").isHatchJarvisImageEmbed,
                  )));
            },
          });
        return r ? i || (a ? null : u()) : null;
      }
      return o("WAWebUnifiedResponseUtils").isImagineOnlyResponse(t) &&
        !o("WAWebUnifiedResponseUtils")
          .getImaginePrimitives(t)
          .some(function (e) {
            return o("WAWebUnifiedResponseUtils").isAnimateImagineType(
              e.imagine_type,
            );
          })
        ? u()
        : null;
    }
    function u() {
      return r("fbs")._(/*BTDS*/ "").toString();
    }
    function c(e, t) {
      var n = o("WAWebUnifiedResponseUtils").isUnifiedResponseVisible(e)
        ? d(e, e.unifiedResponse)
        : "";
      return n !== ""
        ? n
        : o("WAWebGetPlainTextFromBotMsg").getPlainTextFromBotMsg(e, t);
    }
    function d(e, t) {
      if (t == null) return "";
      var n = m(e, t);
      return n == null
        ? r("getPlainTextFromUnifiedResponse")(t) ||
            o("WAWebHatchJarvisPresentation").getHatchJarvisListText(t)
        : o("WAWebHatchJarvisText").getHatchJarvisReplyText(n);
    }
    function m(e, t) {
      var n = o("WAWebHatchJarvisReplyGate").getHatchJarvisDrawMode({
          chatId: e.id.remote,
          hasForwardedAttribution:
            o("WAWebMsgGetters").getForwardedAiBotMessageInfo(e) != null,
          isForwarded: o("WAWebMsgGetters").getIsForwarded(e),
          isFromMe: e.id.fromMe,
          unifiedResponse: t,
        }),
        r =
          n === "reply"
            ? o("WAWebHatchJarvisPayload").getHatchJarvisPayload(t)
            : null;
      return r != null && r.presentation == null ? r.displayText : null;
    }
    ((l.getRichResponseQuoteText = e),
      (l.getRichResponseImageQuoteText = s),
      (l.getRichResponsePreviewText = c),
      (l.getUnifiedResponsePreviewText = d));
  },
  226,
);
