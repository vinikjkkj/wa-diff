__d(
  "WAWebHatchOutgoingMedia",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "outgoing_media",
      s = 1,
      u = /[\0-\x1F\x7F-\x9F\u2028-\u202E\u2066-\u2069]/g;
    function c(e) {
      var t = d(e);
      return t != null ? { outgoingMedia: t } : {};
    }
    function d(t) {
      if (o("WAWebHatchJsonReaders").readField(t, "type") !== e) return null;
      var n = o("WAWebHatchJsonReaders").readObject(
        t,
        "outgoing_media_payload",
      );
      return n != null
        ? o("WAWebHatchJsonReaders").decodeOrNull(function () {
            return m(n);
          })
        : null;
    }
    function m(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "version");
      if (t !== void 0 && t !== s)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return (
        o("WAWebHatchJsonReaders").optString(e, "recipient_display"),
        o("WAWebHatchJsonReaders").optString(e, "message_text"),
        { items: p(o("WAWebHatchJsonReaders").readArray(e, "items")).map(_) }
      );
    }
    function p(e) {
      if (e == null || e.length === 0)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return e;
    }
    function _(e) {
      var t = o("WAWebHatchJsonReaders").optObject(e, "media");
      if (
        t != null &&
        o("WAWebHatchJsonReaders").readNonEmptyString(t, "url") == null
      )
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return {
        kind: f(o("WAWebHatchJsonReaders").readField(e, "kind")),
        fileName: g(e),
        fileSize: h(e),
        caption: y(o("WAWebHatchJsonReaders").optString(e, "caption")),
      };
    }
    function f(e) {
      var t =
        e === "image"
          ? "image"
          : e === "video"
            ? "video"
            : e === "audio"
              ? "audio"
              : e === "voice"
                ? "voice"
                : e === "document"
                  ? "document"
                  : null;
      if (t == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return t;
    }
    function g(e) {
      var t = o("WAWebHatchJsonReaders").optString(e, "file_name");
      if (t != null && t.includes("/"))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return y(t);
    }
    function h(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "file_size");
      if (t == null) return null;
      if (typeof t != "number" || !Number.isSafeInteger(t) || t < 0)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return t;
    }
    function y(e) {
      var t = e == null ? void 0 : e.replace(u, "").trim();
      return t == null || t === "" ? null : t;
    }
    ((l.hatchOutgoingMediaField = c), (l.decodeHatchOutgoingMedia = d));
  },
  98,
);
