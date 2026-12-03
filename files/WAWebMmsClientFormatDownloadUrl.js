__d(
  "WAWebMmsClientFormatDownloadUrl",
  [
    "WABase64UrlSafe",
    "WALogger",
    "WAWebABProps",
    "WAWebMmsScheduledCrossReference",
    "WAWebSharedConstants",
    "err",
    "isStringNullOrEmpty",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(t) {
      var n = t.byteRange,
        a = t.directPath,
        i = t.downloadBucket,
        l = t.encFilehash,
        s = t.hostname,
        u = t.mode,
        p = t.type;
      if (!r("isStringNullOrEmpty")(a)) {
        var _,
          f = c(a);
        return m({
          encFilehash: l,
          hostname: d(a, f, s),
          directPath: f,
          query:
            ((_ = {
              mode: u,
              bytestart: n == null ? void 0 : n.start.toString(),
              byteend: n == null ? void 0 : n.end.toString(),
            }),
            (_[o("WAWebSharedConstants").MMS_URL_MEDIA_TYPE_SEARCH_PARAM] = p),
            (_[o("WAWebSharedConstants").IS_MMS_URL_SEARCH_PARAM] = ""),
            _),
          downloadBucket: i,
          type: p,
        });
      }
      throw (
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[mms] missing direct path, media type: ",
                "",
              ])),
            p,
          )
          .sendLogs("media-fault: missing direct path"),
        r("err")("No direct path is available for download, abort")
      );
    }
    function c(e) {
      return r("justknobx")._("8840")
        ? o("WAWebMmsScheduledCrossReference").getMediaDownloadPath(e)
        : e;
    }
    function d(e, t, n) {
      return t !== e &&
        o(
          "WAWebMmsScheduledCrossReference",
        ).shouldDownloadThroughCrossReference(e)
        ? "mmg.whatsapp.net"
        : n;
    }
    function m(e) {
      var t = e.directPath,
        n = e.downloadBucket,
        a = e.encFilehash,
        i = e.hostname,
        l = e.query,
        u = e.type,
        c = p(t, i);
      if (c.hostname !== i)
        throw (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "url.hostname: ",
                  ", hostname: ",
                  ", directPath: ",
                  "",
                ])),
              c.hostname,
              i,
              t,
            )
            .sendLogs("malicious directPath"),
          r("err")("malicious directPath")
        );
      var d = c.searchParams || new URLSearchParams(c.search);
      (a != null &&
        a !== "" &&
        d.set("hash", o("WABase64UrlSafe").urlSafeBase64(a)),
        n != null && d.set("_nc_cat", n.toString()));
      var m = o("WAWebABProps").getABPropConfigValue(
        "low_cache_hit_rate_media_types",
      );
      if (m != null) {
        var _ = m.split(",");
        _.includes(u) && d.set("_nc_map", "whatsapp-nofna");
      }
      return (
        Object.keys(l).forEach(function (e) {
          var t = l[e];
          t != null && d.set(e, t);
        }),
        "https://" + c.host + c.pathname + "?" + d.toString()
      );
    }
    function p(e, t) {
      try {
        return new URL(e, "https://" + t);
      } catch (e) {
        throw r("err")("Invalid media download locator");
      }
    }
    l.default = u;
  },
  98,
);
