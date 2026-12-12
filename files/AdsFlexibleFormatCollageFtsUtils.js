__d(
  "AdsFlexibleFormatCollageFtsUtils",
  ["AdsFlexibleFormatAdexUtils", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("19787") && r("gkx")("17644");
    }
    function s() {
      return e() ? "photo_collage" : "collage";
    }
    function u(e, t) {
      return e != null &&
        o("AdsFlexibleFormatAdexUtils").getExistingPostPhotoShape(e, t) ===
          "multi_photo" &&
        o("AdsFlexibleFormatAdexUtils").passEPACollageGKOnly(!0)
        ? "photo_collage"
        : s();
    }
    l.getCollageFtsFormatForAdgroup = u;
  },
  98,
);
