__d(
  "WAWebBotResponseQPLUtils",
  [
    "WAWebBotTypes",
    "WAWebHatchJarvisPayload",
    "WAWebRichResponse.flow",
    "WAWebUnifiedResponseUtils",
    "WAWebWamEnumBotResponseType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set(["bmp", "gif", "heic", "jpeg", "jpg", "png", "webp"]),
      s = new Set([
        "3g2",
        "3gp",
        "avi",
        "flv",
        "h264",
        "m4v",
        "mkv",
        "mov",
        "mp4",
        "mpeg",
        "mpg",
        "rm",
        "vob",
        "webm",
        "wmv",
      ]),
      u = new Set(["htm", "html"]),
      c = new Set(["doc", "docx"]);
    function d(e) {
      var t;
      return (
        (e.botEditType === o("WAWebBotTypes").BotMsgEditType.LAST ||
          e.botEditType === o("WAWebBotTypes").BotMsgEditType.FULL) &&
        ((t = e.richResponse) == null ? void 0 : t.parseState) ===
          o("WAWebRichResponse.flow").RichResponseParseState.Unparsed &&
        !C(e)
      );
    }
    function m(e) {
      if (e == null) return [];
      var t = new Set();
      for (var n of o("WAWebUnifiedResponseUtils").getAllSections(e))
        p(t, n.view_model);
      return Array.from(t).sort(function (e, t) {
        return e - t;
      });
    }
    function p(e, t) {
      if (t != null) {
        var n = (function (e) {
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.__typename === "GenAIRichListItemLayoutViewModel"
          ) {
            var t = e;
            return t;
          }
          return null;
        })(t);
        if (n != null) {
          _(e, n);
          return;
        }
        if (o("WAWebUnifiedResponseUtils").isUnreadableLayout(t)) {
          e.add(o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.OTHER);
          return;
        }
        for (var r of o("WAWebUnifiedResponseUtils").getPrimitives(t)) {
          var a = f(r);
          a != null && e.add(a);
        }
      }
    }
    function _(e, t) {
      e.add(o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.TEXT);
      var n =
        ((typeof t.media_content == "object" && t.media_content !== null) ||
          typeof t.media_content == "function") &&
        t.media_content.__typename === "GenAIImagePrimitive";
      n && e.add(o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.IMAGE);
    }
    function f(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "GenAIFilePrimitive"
        ) {
          var t = e;
          return h(t);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "GenAIImaginePrimitive"
        ) {
          var n = e;
          return g(n);
        }
        return (((typeof e == "object" && e !== null) ||
          typeof e == "function") &&
          e.__typename === "FOATextPrimitive") ||
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.__typename === "GenAIMarkdownTextUXPrimitive")
          ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.TEXT
          : ((typeof e == "object" && e !== null) || typeof e == "function") &&
              e.__typename === "GenAIImagePrimitive"
            ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.IMAGE
            : ((typeof e == "object" && e !== null) ||
                  typeof e == "function") &&
                e.__typename === "GenAIVideoPrimitive"
              ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.VIDEO
              : (((typeof e == "object" && e !== null) ||
                    typeof e == "function") &&
                    e.__typename === "FOAHtmlPrimitiveDemoDONOTUSE") ||
                  (((typeof e == "object" && e !== null) ||
                    typeof e == "function") &&
                    e.__typename === "GenAIHtmlCardPrimitive")
                ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.HTML
                : ((typeof e == "object" && e !== null) ||
                      typeof e == "function") &&
                    e.__typename === "GenAICodeUXPrimitive"
                  ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.CODE
                  : ((typeof e == "object" && e !== null) ||
                        typeof e == "function") &&
                      e.__typename === "GenAILatexUXPrimitive"
                    ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.LATEX
                    : ((typeof e == "object" && e !== null) ||
                          typeof e == "function") &&
                        e.__typename === "GenATableUXPrimitive"
                      ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.TABLE
                      : ((typeof e == "object" && e !== null) ||
                            typeof e == "function") &&
                          e.__typename === "GenAIMapPrimitive"
                        ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.MAP
                        : ((typeof e == "object" && e !== null) ||
                              typeof e == "function") &&
                            e.__typename === "GenAIReelPrimitive"
                          ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE
                              .REEL
                          : (((typeof e == "object" && e !== null) ||
                                typeof e == "function") &&
                                e.__typename === "GenAIPostPrimitive") ||
                              (((typeof e == "object" && e !== null) ||
                                typeof e == "function") &&
                                e.__typename ===
                                  "GenAIProductItemCardPrimitive") ||
                              (((typeof e == "object" && e !== null) ||
                                typeof e == "function") &&
                                e.__typename ===
                                  "GenAISportsScheduleWidgetPrimitive") ||
                              (((typeof e == "object" && e !== null) ||
                                typeof e == "function") &&
                                e.__typename ===
                                  "GenAISportsWidgetPrimitive") ||
                              (((typeof e == "object" && e !== null) ||
                                typeof e == "function") &&
                                e.__typename ===
                                  "GenAISearchResultPrimitive") ||
                              (((typeof e == "object" && e !== null) ||
                                typeof e == "function") &&
                                e.__typename === "GenAISearchResultV2Primitive")
                            ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE
                                .CARD
                            : null;
      })(e);
    }
    function g(e) {
      return o("WAWebUnifiedResponseUtils").isAnimateImagineType(e.imagine_type)
        ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.VIDEO
        : o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.IMAGE;
    }
    function h(t) {
      var n = y(t.file_extension);
      return n == null
        ? null
        : s.has(n)
          ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.VIDEO
          : e.has(n)
            ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.IMAGE
            : u.has(n)
              ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.HTML
              : c.has(n)
                ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.DOC
                : n === "pdf"
                  ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.PDF
                  : null;
    }
    function y(e) {
      var t =
        e == null ? void 0 : e.replace(/^[.\s]+|[.\s]+$/g, "").toLowerCase();
      return t === "" ? null : t;
    }
    function C(e) {
      var t = e.unifiedResponse;
      return (
        t != null &&
        o("WAWebUnifiedResponseUtils").hasWalkableUnifiedSections(t) &&
        (o("WAWebUnifiedResponseUtils").hasUnifiedResponseContent(t) ||
          o("WAWebHatchJarvisPayload").hasHatchJarvisPresentation(t)) &&
        o("WAWebUnifiedResponseUtils").hasEveryUnifiedViewModel(t) &&
        o("WAWebUnifiedResponseUtils").isUnifiedResponseVisible(e)
      );
    }
    ((l.isTerminalUnparsedBotResponse = d), (l.getResponseContentTypes = m));
  },
  98,
);
