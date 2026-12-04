__d(
  "WAWebEmailInviteRecipientKey",
  [],
  function (t, n, r, o, a, i) {
    var e =
        /^\b[a-zA-Z0-9.!#$%&\'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\b$/,
      l = 500,
      s = new Set(["meta.com", "fb.com", "whatsapp.com"]);
    function u(t) {
      var n = c(t);
      return new TextEncoder().encode(t).length <= l && e.test(n)
        ? "valid:" + n
        : "invalid:" + t;
    }
    function c(e) {
      var t,
        n = e
          .replaceAll(" ", "")
          .replace(/\.+$/, "")
          .replace(/\.{2,}/g, ".")
          .replace(/[A-Z]/g, function (e) {
            return e.toLowerCase();
          }),
        r = n.split("@"),
        o = r[0],
        a = r[1],
        i = r[2];
      if (a == null || i != null || s.has(a)) return n;
      var l = (t = o == null ? void 0 : o.split("+", 1)[0]) != null ? t : "";
      return a === "gmail.com" || a === "googlemail.com"
        ? l.replaceAll(".", "") + "@gmail.com"
        : l + "@" + a;
    }
    i.getEmailInviteRecipientKey = u;
  },
  66,
);
