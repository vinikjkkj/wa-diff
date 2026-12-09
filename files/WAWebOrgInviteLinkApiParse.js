__d(
  "WAWebOrgInviteLinkApiParse",
  ["WAWebApiParseUtils"],
  function (t, n, r, o, a, i, l) {
    var e = /^[A-Za-z0-9_-]{16}$/,
      s = /^https?:\/\/(?:www\.)?whatsapp\.com\/org\/([^/?#]+)\/?(?:[?#].*)?$/i,
      u = new RegExp(
        "^(?:" +
          o("WAWebApiParseUtils").ORIGIN +
          "|https://web\\.whatsapp\\.com)" +
          o("WAWebApiParseUtils").OPTIONAL_NON_CAPTURING_PATH_PART +
          "/accept/?\\?([^#]*)(?:#.*)?$",
        "i",
      ),
      c = /^whatsapp:\/\/org\/?\?([^#]*)(?:#.*)?$/i;
    function d(e) {
      var t,
        n,
        r,
        o = (t = e.match(s)) == null ? void 0 : t[1];
      if (o != null) return m(o);
      var a = (n = e.match(u)) == null ? void 0 : n[1];
      if (a != null) return m(new URLSearchParams(a).get("org_invite_code"));
      var i = (r = e.match(c)) == null ? void 0 : r[1];
      return i != null ? m(new URLSearchParams(i).get("code")) : null;
    }
    function m(t) {
      return t != null && e.test(t) ? { token: t } : null;
    }
    l.parseOrgInviteLink = d;
  },
  98,
);
