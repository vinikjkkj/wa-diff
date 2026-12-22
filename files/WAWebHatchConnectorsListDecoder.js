__d(
  "WAWebHatchConnectorsListDecoder",
  ["WATypeUtils", "WAWebHatchJsonReaders", "WAWebHatchMetaCdnImageUrl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = o("WAWebHatchJsonReaders").readArray(e, "connectors");
      return t == null ? null : u(t);
    }
    function s(t) {
      var n,
        r = e(t);
      return r == null
        ? null
        : {
            connectors: r,
            nextCursor:
              (n = o("WAWebHatchJsonReaders").readNonEmptyString(
                t,
                "next_cursor",
              )) != null
                ? n
                : null,
          };
    }
    function u(e) {
      var t = [];
      for (var n of e) {
        var r = c(n);
        r != null && t.push(r);
      }
      return t;
    }
    function c(e) {
      var t = o("WAWebHatchJsonReaders").readTrimmedString(e, "id"),
        n = o("WAWebHatchJsonReaders").readTrimmedString(e, "name");
      return o("WAWebHatchJsonReaders").isBlankText(t) ||
        o("WAWebHatchJsonReaders").isBlankText(n)
        ? null
        : babelHelpers.extends(
            {
              id: t,
              name: n,
              description: o("WAWebHatchJsonReaders").trimToNull(
                o("WAWebHatchJsonReaders").readTrimmedString(e, "description"),
              ),
              iconUrl: o("WAWebHatchMetaCdnImageUrl").hatchMetaCdnImageUrl({
                source: "connectorArtwork",
                url: o("WAWebHatchJsonReaders").readTrimmedString(
                  e,
                  "icon_url",
                ),
              }),
              state: d(e),
              managementKind: m(e),
              supportsMultipleAccounts:
                o("WAWebHatchJsonReaders").readBool(
                  e,
                  "supports_multiple_accounts",
                ) === !0,
              isCustom:
                o("WAWebHatchJsonReaders").readBool(e, "is_custom") === !0,
              consent: p(o("WAWebHatchJsonReaders").readObject(e, "consent")),
            },
            o("WAWebHatchJsonReaders").readBool(e, "needs_reauth") === !0
              ? { needsReauth: !0 }
              : null,
          );
    }
    function d(e) {
      return (function (e) {
        return e === "connected"
          ? "connected"
          : e === "disconnected"
            ? "disconnected"
            : e === "coming_soon"
              ? "coming_soon"
              : "unknown";
      })(o("WAWebHatchJsonReaders").readTrimmedString(e, "state"));
    }
    function m(e) {
      return (function (e) {
        return e === "auth"
          ? "auth"
          : e === "policy_only"
            ? "policy_only"
            : "unknown";
      })(o("WAWebHatchJsonReaders").readTrimmedString(e, "management_kind"));
    }
    function p(e) {
      var t,
        n =
          (t = o("WAWebHatchJsonReaders").readObject(e, "hatch")) != null
            ? t
            : e,
        r = _(n),
        a = g(n, "footer_paragraphs"),
        i = g(n, "callout_paragraphs");
      return i.length > 0
        ? {
            bullets: r,
            footerParagraphs: a,
            calloutParagraphs: i,
            calloutTitle: o("WAWebHatchJsonReaders").trimToNull(
              o("WAWebHatchJsonReaders").readTrimmedString(n, "callout_title"),
            ),
          }
        : r.length === 0 && a.length === 0
          ? null
          : { bullets: r, footerParagraphs: a };
    }
    function _(e) {
      var t = [];
      for (var n of (r = o("WAWebHatchJsonReaders").readArray(e, "bullets")) !=
      null
        ? r
        : []) {
        var r,
          a = o("WAWebHatchJsonReaders").trimToNull(
            o("WAWebHatchJsonReaders").readTrimmedString(n, "text"),
          );
        a != null &&
          t.push({
            icon: f(n),
            title: o("WAWebHatchJsonReaders").trimToNull(
              o("WAWebHatchJsonReaders").readTrimmedString(n, "title"),
            ),
            text: a,
          });
      }
      return t;
    }
    function f(e) {
      return (function (e) {
        return e === "storage"
          ? "storage"
          : e === "data_types"
            ? "data_types"
            : e === "caution"
              ? "caution"
              : e === "info"
                ? "info"
                : "unspecified";
      })(o("WAWebHatchJsonReaders").readTrimmedString(e, "icon"));
    }
    function g(e, t) {
      var n = [];
      for (var r of (a = o("WAWebHatchJsonReaders").readArray(e, t)) != null
        ? a
        : []) {
        var a,
          i = o("WATypeUtils").isString(r)
            ? o("WAWebHatchJsonReaders").trimToNull(r)
            : null;
        i != null && n.push(i);
      }
      return n;
    }
    ((l.decodeHatchConnectorsList = e),
      (l.decodeHatchConnectorsPage = s),
      (l.decodeHatchConnectorRows = u),
      (l.readHatchConnectorManagementKind = m),
      (l.decodeHatchConnectConsent = p));
  },
  98,
);
