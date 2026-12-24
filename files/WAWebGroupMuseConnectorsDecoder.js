__d(
  "WAWebGroupMuseConnectorsDecoder",
  [
    "WATypeUtils",
    "WAWebHatchConnectorsListDecoder",
    "WAWebHatchJsonReaders",
    "WAWebHatchMetaCdnImageUrl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /^https:\/\/[^/?#]*:/i;
    function s(e) {
      var t = o("WAWebHatchJsonReaders").readArray(e, "connectors");
      if (t == null) return { kind: "malformed" };
      var n = new Set(),
        r = [];
      for (var a of t) {
        var i = u(a);
        if (i == null || n.has(i.id)) return { kind: "malformed" };
        n.add(i.id);
        var l = d(i.state);
        l != null && r.push(c(a, i.id, i.name, l));
      }
      return t.length > 0 && r.length === 0
        ? { kind: "only_other_states" }
        : { kind: "listed", connectors: r };
    }
    function u(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "id"),
        n = o("WAWebHatchJsonReaders").readField(e, "name"),
        r = o("WAWebHatchJsonReaders").readField(e, "state");
      return o("WATypeUtils").isString(t) &&
        o("WATypeUtils").isString(n) &&
        o("WATypeUtils").isString(r) &&
        !o("WAWebHatchJsonReaders").isBlankText(t) &&
        !o("WAWebHatchJsonReaders").isBlankText(n)
        ? { id: t, name: n, state: r }
        : null;
    }
    function c(e, t, n, r) {
      return babelHelpers.extends(
        {
          id: t,
          name: n,
          description: o("WAWebHatchJsonReaders").trimToNull(
            o("WAWebHatchJsonReaders").readTrimmedString(e, "description"),
          ),
          iconUrl: m(e),
          state: r,
          managementKind: o(
            "WAWebHatchConnectorsListDecoder",
          ).readHatchConnectorManagementKind(e),
          supportsMultipleAccounts:
            o("WAWebHatchJsonReaders").readBool(
              e,
              "supports_multiple_accounts",
            ) === !0,
          isCustom: !1,
          consent: p(e),
        },
        o("WAWebHatchJsonReaders").readBool(e, "needs_reauth") === !0
          ? { needsReauth: !0 }
          : null,
      );
    }
    function d(e) {
      return e === "connected"
        ? "connected"
        : e === "disconnected"
          ? "disconnected"
          : e === "coming_soon"
            ? "coming_soon"
            : null;
    }
    function m(t) {
      var n = o("WAWebHatchJsonReaders").readTrimmedString(t, "icon_url");
      return e.test(n)
        ? null
        : o("WAWebHatchMetaCdnImageUrl").hatchMetaCdnImageUrl({
            source: "groupMuseConnectorArtwork",
            url: n,
          });
    }
    function p(e) {
      var t = o("WAWebHatchJsonReaders").readObject(
          o("WAWebHatchJsonReaders").readObject(e, "consent"),
          "hatch",
        ),
        n =
          t == null
            ? null
            : o("WAWebHatchConnectorsListDecoder").decodeHatchConnectConsent(t);
      return n == null ||
        (n.bullets.length === 0 && n.footerParagraphs.length === 0)
        ? null
        : { bullets: n.bullets, footerParagraphs: n.footerParagraphs };
    }
    l.decodeGroupMuseConnectors = s;
  },
  98,
);
