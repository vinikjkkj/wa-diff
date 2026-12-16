__d(
  "WAWebSignalRegistrationCrypto",
  [],
  function (t, n, r, o, a, i) {
    var e = { name: "AES-CTR", length: 128, counter: new Uint8Array(16) };
    function l(t) {
      return self.crypto.subtle
        .generateKey({ name: e.name, length: e.length }, !1, [
          "encrypt",
          "decrypt",
        ])
        .then(function (n) {
          return self.crypto.subtle.encrypt(e, n, t).then(function (e) {
            return { encKey: n, value: e };
          });
        });
    }
    function s(t) {
      return self.crypto.subtle.decrypt(e, t.encKey, t.value);
    }
    ((i.encryptRegistrationMaterial = l), (i.decryptRegistrationMaterial = s));
  },
  66,
);
