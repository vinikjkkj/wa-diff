__d(
  "WAWebContactImportTypedError",
  ["$InternalEnum"],
  function (t, n, r, o, a, i) {
    var e,
      l = (e = n("$InternalEnum")).Mirrored([
        "NOT_WHATSAPP_USER",
        "INVALID",
        "DUPLICATE",
      ]),
      s = e.Mirrored(["INVALID", "EMPTY"]),
      u = e.Mirrored(["DUPLICATE", "MISMATCH", "REQUIRES_PHONE"]),
      c = e.Mirrored(["ALREADY_EXISTS"]),
      d = e.Mirrored(["INVALID_DATE"]),
      m = e.Mirrored(["TYPE", "FORMAT", "TOO_MANY_ITEMS", "TOO_MANY_ERRORS"]),
      p = (function (e) {
        function t(t, n) {
          var r;
          return (
            (r = e.call(this, "TypedError") || this),
            (r.name = "WAWebContactImportTypedError"),
            (r.type = t),
            (r.itemCount = n == null ? void 0 : n.itemCount),
            (r.itemLimit = n == null ? void 0 : n.itemLimit),
            r
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error));
    ((i.PhoneError = l),
      (i.NameError = s),
      (i.UsernameError = u),
      (i.ExistingContactError = c),
      (i.DateError = d),
      (i.FileError = m),
      (i.WAWebContactImportTypedError = p));
  },
  66,
);
