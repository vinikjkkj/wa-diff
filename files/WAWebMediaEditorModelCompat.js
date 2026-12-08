__d(
  "WAWebMediaEditorModelCompat",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      return typeof e.getResolution == "function" ? e.getResolution() : 1;
    }
    function l(e) {
      return (
        typeof e.isGettingPhotosReady == "function" && e.isGettingPhotosReady()
      );
    }
    function s(e, t, n) {
      if (
        typeof e.updateEditedExport != "function" ||
        typeof e.updateIncompleteEditedExport != "function"
      ) {
        var r = window.URL.createObjectURL(t);
        (e.updateEditedFile(t), e.updatePreview(r), e.updateFullPreview(r));
        return;
      }
      n ? e.updateEditedExport(t) : e.updateIncompleteEditedExport(t);
    }
    ((i.getExportResolution = e),
      (i.isGettingPhotosReady = l),
      (i.saveEditedExport = s));
  },
  66,
);
