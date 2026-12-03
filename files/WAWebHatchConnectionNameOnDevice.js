__d(
  "WAWebHatchConnectionNameOnDevice",
  ["WAWebChatCollection"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n = e.isGroup ? e.groupWid : null,
        r = n != null ? o("WAWebChatCollection").ChatCollection.get(n) : null,
        a =
          r != null &&
          !r.isLocked &&
          ((t = r.groupMetadata) == null
            ? void 0
            : t.participants.iAmMember()) === !0
            ? r.formattedTitle
            : null;
      return a != null && a.trim() !== "" ? a : e.displayName;
    }
    l.hatchConnectionNameOnDevice = e;
  },
  98,
);
