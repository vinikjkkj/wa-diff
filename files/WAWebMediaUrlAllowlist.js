__d(
  "WAWebMediaUrlAllowlist",
  ["WALogger", "WAWebABProps", "WAWebURLUtils"],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        /^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+whatsapp\.(?:net|com)$/,
      u = /^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+fbcdn\.net$/,
      c = /^[^:/?#]*:\/\/([A-Za-z0-9.-]+)(?:[/?#]|$)/,
      d = ["cdninstagram.com", "fbcdn.net", "whatsapp.net"];
    function m(e) {
      if (!r("WAWebURLUtils").isHttps(e)) return !1;
      var t = r("WAWebURLUtils").hostname(e);
      return t === "whatsapp.net" || t.endsWith(".whatsapp.net");
    }
    function p(e) {
      if (e === "") return "empty";
      if (!r("WAWebURLUtils").isHttps(e)) return "not_https";
      var t = r("WAWebURLUtils").hostname(e);
      return t === "fbcdn.net" || t.endsWith(".fbcdn.net")
        ? "fbcdn_host"
        : "other_host";
    }
    function _(t) {
      return t == null || t === ""
        ? null
        : o("WAWebABProps").getABPropConfigValue(
              "web_validate_media_url_allowlist_enabled",
            )
          ? m(t)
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
    function f(e) {
      return y(e, s);
    }
    function g(e) {
      return y(e, u);
    }
    function h(e) {
      return d.some(function (t) {
        return e === t || e.endsWith("." + t);
      });
    }
    function y(e, t) {
      var n;
      if (!r("WAWebURLUtils").isHttps(e)) return !1;
      var o = C(e);
      return (
        t.test(o) &&
        ((n = c.exec(e)) == null ? void 0 : n[1].toLowerCase()) === o
      );
    }
    function C(e) {
      try {
        return new URL(e).hostname;
      } catch (e) {
        return "";
      }
    }
    ((l.isAllowedMediaUrl = m),
      (l.getRejectedMediaUrlKind = p),
      (l.allowlistedMediaUrl = _),
      (l.isStrictFirstPartyMediaUrl = f),
      (l.isMetaCdnMediaUrl = g),
      (l.isMetaMediaHost = h));
  },
  98,
);
