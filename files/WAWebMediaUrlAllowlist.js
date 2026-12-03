__d(
  "WAWebMediaUrlAllowlist",
  ["WALogger", "WAWebABProps", "WAWebURLUtils"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      if (!r("WAWebURLUtils").isHttps(e)) return !1;
      var t = r("WAWebURLUtils").hostname(e);
      return t === "whatsapp.net" || t.endsWith(".whatsapp.net");
    }
    function u(e) {
      if (e === "") return "empty";
      if (!r("WAWebURLUtils").isHttps(e)) return "not_https";
      var t = r("WAWebURLUtils").hostname(e);
      return t === "fbcdn.net" || t.endsWith(".fbcdn.net")
        ? "fbcdn_host"
        : "other_host";
    }
    function c(t) {
      return t == null || t === ""
        ? null
        : o("WAWebABProps").getABPropConfigValue(
              "web_validate_media_url_allowlist_enabled",
            )
          ? s(t)
            ? t
            : (o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "media url dropped: host not on the media CDN allow-list",
                    ])),
                )
                .sendLogs("media-url-not-allowlisted", { sampling: 0.01 }),
              null)
          : t;
    }
    ((l.isAllowedMediaUrl = s),
      (l.getRejectedMediaUrlKind = u),
      (l.allowlistedMediaUrl = c));
  },
  98,
);
