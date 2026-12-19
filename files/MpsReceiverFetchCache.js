__d(
  "MpsReceiverFetchCache",
  [
    "MpsErrors",
    "MpsReceiverFetchGraphQL",
    "WATimeUtils",
    "WmiErrorReport",
    "WmiMediaService",
    "WmiMediaServiceSchema",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 259200,
      s = 60;
    function u(e) {
      return e;
    }
    function c(e) {
      return Math.floor(e / 1e3);
    }
    function d() {
      return o("WATimeUtils").unixTime() + e;
    }
    async function m(e, t) {
      var n = await o(
        "MpsReceiverFetchGraphQL",
      ).fetchXMAReceiverFetchInfoFromGraphQL(e, t);
      return (
        (n == null ? void 0 : n.type) !== "data" ||
          (await o("WmiMediaService")
            .mediaService()
            .upsertReceiverFetchInfo({
              expirationTimestampSec: d(),
              rawData: JSON.stringify(n.rawData),
              receiverFetchId: e,
              receiverFetchType: o("WmiMediaServiceSchema").ReceiverFetchType
                .XMA,
            })),
        n
      );
    }
    function p(e, t) {
      var n = c(t.previewUrlExpirationTimestampMs),
        r = n - s;
      return o("WmiMediaService")
        .mediaService()
        .upsertReceiverFetchInfo({
          expirationTimestampSec: r,
          rawData: JSON.stringify(t),
          receiverFetchId: e,
          receiverFetchType: o("WmiMediaServiceSchema").ReceiverFetchType
            .Sticker,
        });
    }
    async function _(e) {
      var t = await o(
        "MpsReceiverFetchGraphQL",
      ).fetchStickerReceiverFetchInfoFromGraphQL(e);
      return t == null
        ? null
        : (await p(t.receiverFetchId, t.rawData), t.rawData);
    }
    async function f(e) {
      try {
        var t = await o("WmiMediaService")
          .mediaService()
          .getReceiverFetchInfo(e);
        return t == null ||
          t.receiverFetchType !==
            o("WmiMediaServiceSchema").ReceiverFetchType.XMA ||
          t.expirationTimestampSec == null ||
          t.expirationTimestampSec <= o("WATimeUtils").unixTime()
          ? null
          : JSON.parse(t.rawData);
      } catch (e) {
        return (
          o("WmiErrorReport").reportWmiError(
            o("MpsErrors").MpsErrors.classify(
              e,
              "read_cached_xma_receiver_fetch",
              "infra",
            ),
            { loggerProject: "maw_receiver_fetch" },
          ),
          null
        );
      }
    }
    async function g(e) {
      try {
        var t = await o("WmiMediaService")
          .mediaService()
          .getReceiverFetchInfo(e);
        return t == null ||
          t.receiverFetchType !==
            o("WmiMediaServiceSchema").ReceiverFetchType.Sticker ||
          t.expirationTimestampSec == null ||
          t.expirationTimestampSec <= o("WATimeUtils").unixTime()
          ? null
          : JSON.parse(t.rawData);
      } catch (e) {
        return (
          o("WmiErrorReport").reportWmiError(
            o("MpsErrors").MpsErrors.classify(
              e,
              "read_cached_sticker_receiver_fetch",
              "infra",
            ),
            { loggerProject: "messenger_web_media" },
          ),
          null
        );
      }
    }
    async function h(e, t) {
      var n = await f(e);
      return n != null ? { rawData: n, type: "data" } : m(e, t);
    }
    async function y(e) {
      var t;
      return (t = await g(e)) != null ? t : await _(e);
    }
    var C = 500,
      b = new Map(),
      v = new Map();
    async function S(e) {
      var t = o("MpsReceiverFetchGraphQL").normalizeXMAFallbackUrl(e);
      if (t == null) return null;
      var n = b.get(t);
      if (
        n != null &&
        (b.delete(t), n.expirationTimestampSec > o("WATimeUtils").unixTime())
      )
        return (b.set(t, n), { newCdnUrl: n.url, type: "url" });
      var r = v.get(t);
      r == null &&
        ((r = o("MpsReceiverFetchGraphQL")
          .fetchXMAFallbackMediaFromGraphQL(t)
          .finally(function () {
            v.delete(t);
          })),
        v.set(t, r));
      var a = await r;
      if (
        (a == null ? void 0 : a.type) === "url" &&
        a.newCdnUrl !== "" &&
        (b.delete(t),
        b.set(t, { expirationTimestampSec: d(), url: a.newCdnUrl }),
        b.size > C)
      ) {
        var i = b.keys().next().value;
        i != null && b.delete(i);
      }
      return a;
    }
    ((l.upsertStickerReceiverFetchInfo = p),
      (l.getOrFetchXMAReceiverFetchInfo = h),
      (l.getOrFetchStickerReceiverFetchInfo = y),
      (l.getOrFetchXMAFallbackMedia = S));
  },
  98,
);
