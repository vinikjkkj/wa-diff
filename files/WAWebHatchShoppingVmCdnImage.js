__d(
  "WAWebHatchShoppingVmCdnImage",
  ["WAWebHatchJarvisMedia", "WAWebHatchMetaCdnImageUrl", "useWAWebHatchPhoto"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return o("WAWebHatchMetaCdnImageUrl").hatchMetaCdnImageUrl({
        source: "shoppingProductPhoto",
        url: e,
      });
    }
    function s(e) {
      var t = e.cdnUrl,
        n = e.encryptedUrl,
        r = e.fileMetadata,
        a = o("WAWebHatchJarvisMedia").getHatchJarvisImageSource(n, r);
      return a != null
        ? { kind: "encrypted", media: a }
        : o("useWAWebHatchPhoto").hatchRemotePhoto({
            source: "shoppingProductPhoto",
            url: t,
          });
    }
    ((l.shoppingVmCdnImageUrl = e), (l.shoppingPhotoSource = s));
  },
  98,
);
