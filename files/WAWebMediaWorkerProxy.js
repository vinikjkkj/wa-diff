__d(
  "WAWebMediaWorkerProxy",
  ["WAWebABProps", "cr:36997"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set();
    async function s(e) {
      return (
        y("calculateFilehash"),
        n("cr:36997").calculateFilehashInWorker(e)
      );
    }
    async function u(e, t, r) {
      return (y("hmacSha256"), n("cr:36997").hmacSha256InWorker(e, t, r));
    }
    async function c(e) {
      return (y("transcodeToMp4"), n("cr:36997").transcodeToMp4InWorker(e));
    }
    async function d(e) {
      return (y("mp4RepairMux"), n("cr:36997").mp4RepairMuxInWorker(e));
    }
    async function m(e) {
      var t;
      y("kaleidoscopeClassify");
      var r = {
          strictJpegScanValidationEnabled: (t =
            o("WAWebABProps")).getABPropConfigValue(
            "ks_jpeg_scan_strict_validation_enabled",
          ),
          strictOggOpusValidationEnabled: t.getABPropConfigValue(
            "ks_ogg_opus_strict_validation_enabled",
          ),
          strictMp4ValidationEnabled: t.getABPropConfigValue(
            "ks_mp4_strict_validation_enabled",
          ),
          zipArchiveCheckEnabled: t.getABPropConfigValue(
            "ks_zip_archive_check_enabled",
          ),
          allowAv1VideoCodec: t.getABPropConfigValue(
            "ks_allow_av1_video_codec",
          ),
          claimedTypeValidationEnabled: t.getABPropConfigValue(
            "ks_claimed_type_validation_enabled",
          ),
          strictAacAdtsValidationEnabled: t.getABPropConfigValue(
            "ks_aac_adts_strict_validation_enabled",
          ),
          strictHeifValidationEnabled: t.getABPropConfigValue(
            "ks_heif_strict_validation_enabled",
          ),
        },
        a = await n("cr:36997").kaleidoscopeClassifyInWorker(
          babelHelpers.extends({}, e, r),
        );
      return babelHelpers.extends({}, a, { strictValidation: r });
    }
    function p(e) {
      if (e == null) return null;
      var t = {};
      return (
        e.iptc != null && (t.iptc = e.iptc),
        e.c2pa != null && (t.c2pa = e.c2pa),
        t.iptc == null && t.c2pa == null ? null : t
      );
    }
    async function _(e) {
      y("detectAiProvenance");
      var t = await n("cr:36997").detectAiProvenanceInWorker(e),
        r = t.engineErrorCode,
        o = t.mediaFormat,
        a = t.provenance,
        i = t.systemProvenance,
        l = t.transferredBuffer;
      return {
        transferredBuffer: l,
        provenance: p(a),
        engineErrorCode: r,
        mediaFormat: o,
        systemProvenance: i,
      };
    }
    async function f(e) {
      return (
        y("writeMediaMetadata"),
        await n("cr:36997").writeMediaMetadataInWorker(e)
      );
    }
    function g(e) {
      n("cr:36997").prewarmMediaWasmWorker(e);
    }
    function h(t) {
      return (
        e.add(t),
        function () {
          e.delete(t);
        }
      );
    }
    function y(t) {
      e.forEach(function (e) {
        return e(t);
      });
    }
    ((l.calculateFilehashInWorker = s),
      (l.hmacSha256InWorker = u),
      (l.transcodeToMp4InWorker = c),
      (l.mp4RepairMuxInWorker = d),
      (l.kaleidoscopeClassifyInWorker = m),
      (l.detectAiProvenanceInWorker = _),
      (l.writeMediaMetadataInWorker = f),
      (l.prewarmMediaWasmWorker = g),
      (l.onMediaWorkerUse = h));
  },
  98,
);
