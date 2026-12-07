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
        r = e.fallbackUrl,
        a = e.fileMetadata,
        i = o("WAWebHatchJarvisMedia").getHatchJarvisImageSource(n, a);
      return i != null
        ? { kind: "encrypted", media: i }
        : o("useWAWebHatchPhoto").hatchRemotePhoto({
            fallback: o("WAWebHatchJarvisMedia").getHatchJarvisImageSource(
              r,
              a,
            ),
            source: "shoppingProductPhoto",
            url: t,
          });
    }
    ((l.shoppingVmCdnImageUrl = e), (l.shoppingPhotoSource = s));
  },
  98,
);
