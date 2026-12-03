__d(
  "WAWebSearchFirstPartyStickersAction",
  [
    "JSResourceForInteraction",
    "WAWebABProps",
    "WAWebCurrentUser",
    "WAWebL10NCountryCodes",
    "WAWebLinkDevicePhoneNumberEntryInputFormatUtils",
    "WAWebMediaHostsUtil",
    "WAWebPonyfillsFetch",
    "WAWebServerErrors",
    "WAWebStickerCommonQueryToStaticServerWamEvent",
    "WAWebStickerModel",
    "WAWebStickerUtils",
    "WAWebURLUtils",
    "WAWebUserPrefsMeUser",
    "WAWebWamEnumQueryType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 250,
      s = "https://static.whatsapp.net",
      u = "/sticker",
      c = "/wa/static/sticker",
      d = 300 * 1e3,
      m = 20,
      p = r("JSResourceForInteraction")(
        "WAWebRecentStickerCollectionMd",
      ).__setRef("WAWebSearchFirstPartyStickersAction"),
      _ = new Map(),
      f;
    async function g(t, n) {
      var a,
        i =
          (a = o("WAWebUserPrefsMeUser").getMaybeMePnUser()) == null
            ? void 0
            : a.user,
        l = o("WAWebL10NCountryCodes").getCountryShortcodeByPhone(i);
      o("WAWebCurrentUser").isEmployee() &&
        i != null &&
        o(
          "WAWebLinkDevicePhoneNumberEntryInputFormatUtils",
        ).compareCountryCodeOutput(i, l, "searchFirstPartyStickers");
      for (var p = l || "default", g = 0, y = 0; g <= e; )
        g += 3 + encodeURIComponent(t[y++]).length;
      var C = t.slice(0, y - 1).join(","),
        b = { country: p },
        v = await o("WAWebMediaHostsUtil").getStaticMediaHostName(),
        S = v === s ? "" + v + u : "" + v + c,
        R = o("WAWebStickerUtils").getStickerFetchParamsFromABConfig(),
        L = h(),
        E = o("WAWebABProps").getABPropConfigValue(
          "sticker_suggestion_enabled",
          { suppressExposure: !0 },
        );
      E && f !== i && (_.clear(), (f = i));
      var k = r("WAWebURLUtils").build(
        S,
        babelHelpers.extends(
          {},
          R,
          L,
          { cat: "sticker_search", terms: C, _nc_cat: 1 },
          b,
        ),
      );
      if (E) {
        var I = _.get(k);
        if (I != null && I.expiresAt > Date.now()) return I.stickers;
        _.delete(k);
      }
      var T = new (o(
        "WAWebStickerCommonQueryToStaticServerWamEvent",
      ).StickerCommonQueryToStaticServerWamEvent)();
      T.startQueryLatencyMs();
      var D = await r("WAWebPonyfillsFetch")(k, {
        signal: n == null ? void 0 : n.signal,
      });
      if (
        (T.markQueryLatencyMs(),
        T.set({
          httpResponseCode: D.status,
          params: new URLSearchParams(b).toString(),
          queryType: o("WAWebWamEnumQueryType").QUERY_TYPE.STICKER_SEARCH,
        }),
        T.commit(),
        !D.ok)
      )
        throw new (o("WAWebServerErrors").InvalidServerResponseError)(
          k,
          D.status.toString(),
          "Invalid response from WhatsApp stickers endpoint",
        );
      var x = await D.json();
      if (x == null)
        throw new (o("WAWebServerErrors").InvalidServerResponseError)(
          k,
          D.status.toString(),
          "Invalid response from WhatsApp stickers endpoint: " +
            JSON.stringify(x),
        );
      var $ = x.map(function (e, t) {
        return new (o("WAWebStickerModel").StickerModel)({
          mimetype: e.mimetype,
          width: e.width,
          height: e.height,
          filehash: e["file-hash"],
          directPath: e["direct-path"],
          mediaKey: e["media-key"],
          id: e["file-hash"],
          encFilehash: e["enc-file-hash"],
          mediaKeyTimestamp: 0,
          index: t,
        });
      });
      if (
        $.length > 0 &&
        E &&
        ((n == null ? void 0 : n.signal) == null || !n.signal.aborted)
      ) {
        var P = Date.now();
        if (
          (_.forEach(function (e, t) {
            var n = e.expiresAt;
            n <= P && _.delete(t);
          }),
          _.size >= m)
        ) {
          var N = _.keys().next().value;
          N != null && _.delete(N);
        }
        _.set(k, { expiresAt: P + d, stickers: $ });
      }
      return $;
    }
    function h() {
      var e,
        t = p.getModuleIfRequired();
      return o("WAWebStickerUtils").getPremiumParams(
        (e = t == null ? void 0 : t.RecentStickerCollectionMd.length) != null
          ? e
          : 0,
      );
    }
    l.searchFirstPartyStickers = g;
  },
  98,
);
