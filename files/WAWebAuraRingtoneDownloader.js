__d(
  "WAWebAuraRingtoneDownloader",
  [
    "WALogger",
    "WAWebAuraGating",
    "WAWebAuraRingtonePack",
    "WAWebAuraRingtonePrefs",
    "WAWebAuraRingtoneUpsellGating",
    "WAWebWaPlusBenefitJourneyLogger",
    "WAWebWamEnumWpbujBenefitType",
    "WAWebWamEnumWpbujSource",
    "WAWebWamEnumWpbujSurface",
    "cr:19900",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h = new Map(),
      y = null,
      C = !1;
    function b(t) {
      var n = t.data,
        r = t.displayName,
        a = t.fileName,
        i = t.id,
        l = t.mimeType;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[aura_ringtones] Processing ",
            ": ",
            " bytes",
          ])),
        a,
        n.length,
      );
      var u = h.get(i);
      u != null && URL.revokeObjectURL(u.blobUrl);
      var c = URL.createObjectURL(new Blob([n], { type: l }));
      (h.set(i, { displayName: r, id: i, blobUrl: c }),
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[aura_ringtones] Cached ringtone: ",
              "",
            ])),
          i,
        ));
    }
    async function v() {
      if (!r("WAWebAuraGating").isRingtonesBenefitActive()) {
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[aura_ringtones] skip download - not premium",
            ])),
        );
        return;
      }
      if (y != null) return y;
      if (
        C &&
        o("WAWebAuraRingtonePrefs").getStoredPackVersion() ===
          String(o("WAWebAuraRingtonePack").RINGTONE_PACK_VERSION)
      ) {
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[aura_ringtones] skip download - v",
              " loaded",
            ])),
          o("WAWebAuraRingtonePack").RINGTONE_PACK_VERSION,
        );
        return;
      }
      y = (async function () {
        var e = new (o(
            "WAWebWaPlusBenefitJourneyLogger",
          ).WaPlusBenefitJourneyLogger)({
            benefitType: o("WAWebWamEnumWpbujBenefitType").WPBUJ_BENEFIT_TYPE
              .RINGTONES,
            surface: o("WAWebWamEnumWpbujSurface").WPBUJ_SURFACE.RINGTONE,
            source: o("WAWebWamEnumWpbujSource").WPBUJ_SOURCE.APP_WIDE,
          }),
          t =
            "aura-ringtones-v" +
            String(o("WAWebAuraRingtonePack").RINGTONE_PACK_VERSION),
          r = o("WAWebAuraRingtonePrefs").getStoredPackVersion();
        (r != null &&
          r !== String(o("WAWebAuraRingtonePack").RINGTONE_PACK_VERSION) &&
          (L(),
          await o("WAWebAuraRingtonePack").deleteCachedZip(
            "aura-ringtones-v" + r,
          )),
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[aura_ringtones] Starting premium ringtone download",
              ])),
          ));
        var a = await o("WAWebAuraRingtonePack").fetchRingtoneZip();
        if (a == null) {
          (o("WALogger").WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[aura_ringtones] Failed to download ringtone zip",
              ])),
          ),
            e.logDownload({
              success: !1,
              actionTarget: t,
              errorMessage: "fetch_failed",
            }));
          return;
        }
        o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "[aura_ringtones] Got zip file, size: ",
              "",
            ])),
          a.byteLength,
        );
        try {
          for (var i of o("WAWebAuraRingtonePack").decodeRingtonePack(a)) b(i);
          (n("cr:19900") == null ||
            n("cr:19900").cacheRingtonesUrlToNative(
              o("WAWebAuraRingtonePack").RINGTONES_ENDPOINT,
            ),
            (C = !0),
            o("WAWebAuraRingtonePrefs").savePackVersion(
              o("WAWebAuraRingtonePack").RINGTONE_PACK_VERSION,
            ),
            o("WALogger").LOG(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[aura_ringtones] download done, cached ",
                  "",
                ])),
              h.size,
            ),
            e.logDownload({ success: !0, actionTarget: t }));
        } catch (n) {
          (o("WALogger").WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[aura_ringtones] Error extracting ringtone zip: ",
                "",
              ])),
            String(n),
          ),
            await o("WAWebAuraRingtonePack").deleteCachedZip(),
            e.logDownload({
              success: !1,
              actionTarget: t,
              errorMessage: "unzip_failed",
            }));
        }
      })();
      try {
        await y;
      } finally {
        y = null;
      }
    }
    function S() {
      return Array.from(h.values());
    }
    function R(e) {
      var t,
        n = h.get(e.toLowerCase());
      return (t = n == null ? void 0 : n.blobUrl) != null ? t : null;
    }
    function L() {
      for (var e of h.values()) URL.revokeObjectURL(e.blobUrl);
      (h.clear(),
        (C = !1),
        o("WAWebAuraRingtonePrefs").clearPackVersion(),
        o("WAWebAuraRingtoneUpsellGating").isRingtoneUpsellTreatmentEnabled(
          !0,
        ) || o("WAWebAuraRingtonePack").deleteCachedZip(),
        o("WALogger").LOG(
          g ||
            (g = babelHelpers.taggedTemplateLiteralLoose([
              "[aura_ringtones] Ringtone cache cleared",
            ])),
        ));
    }
    ((l.RINGTONE_PACK_VERSION = o(
      "WAWebAuraRingtonePack",
    ).RINGTONE_PACK_VERSION),
      (l.downloadPremiumRingtones = v),
      (l.getDownloadedRingtones = S),
      (l.getRingtoneBlobUrl = R),
      (l.clearRingtoneCache = L));
  },
  98,
);
