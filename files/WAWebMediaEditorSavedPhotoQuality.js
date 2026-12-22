__d(
  "WAWebMediaEditorSavedPhotoQuality",
  ["WAWebChatPreferenceCollection"],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e = r("WAWebChatPreferenceCollection").getDefault(),
        t = e.hdMediaEnabled,
        n = e.hdMediaQualityChosen;
      return n && t;
    }
    l.hasSavedHdPhotoQuality = e;
  },
  98,
);
