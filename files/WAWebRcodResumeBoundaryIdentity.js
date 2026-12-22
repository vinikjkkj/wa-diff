__d(
  "WAWebRcodResumeBoundaryIdentity",
  ["WACryptoSha256", "WAWebUserUtils", "WAWebWidToJid"],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n) {
      var r = o("WAWebUserUtils").getMaybeMeLidUser();
      if (r == null || e === "" || t === "") return null;
      var a = await o("WACryptoSha256").sha256Base64(n);
      return r !== o("WAWebUserUtils").getMaybeMeLidUser()
        ? null
        : {
            accountLid: o("WAWebWidToJid").userLidtoLidUserJid(r),
            envelopeId: e,
            requestId: t,
            ciphertextDigest: a,
          };
    }
    function s(e) {
      var t = o("WAWebUserUtils").getMaybeMeLidUser();
      return t != null && o("WAWebWidToJid").userLidtoLidUserJid(t) === e;
    }
    ((l.makeRcodBoundaryIdentity = e), (l.isCurrentRcodBoundaryAccount = s));
  },
  98,
);
