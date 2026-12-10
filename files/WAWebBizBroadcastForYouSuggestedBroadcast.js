__d(
  "WAWebBizBroadcastForYouSuggestedBroadcast",
  [
    "WALogger",
    "WAWebBizBroadcastContextualEntrypointUtils",
    "WAWebBizBroadcastForYouLogging",
    "WAWebBizBroadcastForYouMessage",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      var n,
        r = e.attachmentData,
        a = e.record,
        i = r.previewUrl;
      return i == null
        ? null
        : {
            creationAttribution: {
              creationSource: t != null ? t : "bb_home_for_you_" + u(a.source),
              forYouSegment: a.segment,
            },
            ctaButtonData: o(
              "WAWebBizBroadcastForYouMessage",
            ).getForYouButtonData(a),
            loadAttachment: o(
              "WAWebBizBroadcastForYouLogging",
            ).withForYouEntryPointDetails("for_you_suggestion", function () {
              return o("WAWebBizBroadcastContextualEntrypointUtils")
                .getAttachmentDataFromFile(r.file, c)
                .catch(function (e) {
                  return (c(e), null);
                });
            }),
            media: {
              id: (n = a.assetId) != null ? n : a.source,
              thumbnailUrl: i,
            },
            message: o("WAWebBizBroadcastForYouMessage").getForYouMessageText(
              a,
            ),
          };
    }
    function u(e) {
      return e === "native_ad"
        ? "native"
        : e === "profile_photo"
          ? "self_photo"
          : e;
    }
    function c(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "BB For You image failed to attach",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("bb-for-you-attachment-failed");
    }
    l.toForYouSuggestedBroadcast = s;
  },
  98,
);
