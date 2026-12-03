__d(
  "VersionControlApplyPreviewModal.entrypoint",
  ["JSResource", "VersionControlApplyPreviewModalQuery$Parameters"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function (t) {
          var e = t.studyID;
          return {
            queries: {
              previewQueryRef: {
                options: { fetchPolicy: "network-only" },
                parameters: r(
                  "VersionControlApplyPreviewModalQuery$Parameters",
                ),
                variables: { studyID: e },
              },
            },
          };
        },
        root: r("JSResource")("VersionControlApplyPreviewModal.react").__setRef(
          "VersionControlApplyPreviewModal.entrypoint",
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
