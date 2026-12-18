__d(
  "WAWebFetchFirstPartyStickersAction",
  [
    "WAWebFirstPartyStickerSound",
    "WAWebL10N",
    "WAWebPonyfillsFetch",
    "WAWebRecentStickerCollectionMd",
    "WAWebServerErrors",
    "WAWebStickerCommonQueryToStaticServerWamEvent",
    "WAWebStickerUtils",
    "WAWebURLUtils",
    "WAWebWamEnumQueryType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "https://static.whatsapp.net/sticker";
    async function s(t, n) {
      var a = o("WAWebStickerUtils").getStickerFetchParamsFromABConfig(),
        i = babelHelpers.extends(
          {},
          a,
          o("WAWebStickerUtils").getPremiumParams(
            o("WAWebRecentStickerCollectionMd").RecentStickerCollectionMd
              .length,
          ),
          o(
            "WAWebFirstPartyStickerSound",
          ).getFirstPartyStickerSoundPackParams(),
          {
            cat: "sticker_pack_data",
            id: t,
            lg: r("WAWebL10N").getNormalizedLocale(),
          },
        ),
        l = r("WAWebURLUtils").build(e, i),
        s = new (o(
          "WAWebStickerCommonQueryToStaticServerWamEvent",
        ).StickerCommonQueryToStaticServerWamEvent)();
      s.startQueryLatencyMs();
      var c = await r("WAWebPonyfillsFetch")(l, {
        signal: n == null ? void 0 : n.signal,
      });
      if (
        (s.markQueryLatencyMs(),
        s.set({
          httpResponseCode: c.status,
          params: new URLSearchParams(i).toString(),
          queryType: o("WAWebWamEnumQueryType").QUERY_TYPE.STICKER_PACK_DATA,
        }),
        s.commit(),
        !c.ok)
      )
        throw new (o("WAWebServerErrors").InvalidServerResponseError)(
          l,
          c.status.toString(),
          "Invalid response from WhatsApp stickers endpoint",
        );
      var d = await c.json();
      if (d == null || d.length === 0)
        throw new (o("WAWebServerErrors").InvalidServerResponseError)(
          l,
          c.status.toString(),
          "Invalid response from WhatsApp stickers endpoint: " +
            JSON.stringify(d),
        );
      return d[0].stickers.map(function (e, t) {
        return {
          sticker: u(e, t),
          sound: o("WAWebFirstPartyStickerSound").parseFirstPartyStickerSound(
            e,
          ),
        };
      });
    }
    function u(e, t) {
      return {
        mimetype: e.mimetype,
        width: e.width,
        height: e.height,
        index: t,
        filehash: e["file-hash"],
        directPath: e["direct-path"],
        mediaKey: e["media-key"],
        id: e["file-hash"],
        deprecatedMms3Url: e.url,
        encFilehash: e["enc-file-hash"],
        mediaKeyTimestamp: 0,
      };
    }
    l.fetchFirstPartyStickers = s;
  },
  98,
);
