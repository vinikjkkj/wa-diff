__d(
  "WAWebVoipChatPanelAttachmentUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t = e.file;
      return t instanceof Blob
        ? e
        : babelHelpers.extends({}, e, {
            file: new File([t], t.name, {
              lastModified: t.lastModified,
              type: t.type,
            }),
          });
    }
    i.adoptAttachmentFromOtherWindow = e;
  },
  66,
);
