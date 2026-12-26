__d(
  "getExistingPostSiteLinksDefaultOnType",
  [
    "AdsMetadataConnectedSourcesUtils",
    "AdsMetadataSiteExtensionUtils",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return o("AdsMetadataSiteExtensionUtils").shouldV2DefaultOn(e)
        ? "SITE_LINK_RECOMMENDATION_V2"
        : r("justknobx")._("8843")
          ? null
          : o("AdsMetadataConnectedSourcesUtils").getSiteLinksDefaultOnType(
                e,
              ) === "LLM_JUDGE_DEFAULTING" &&
              !o(
                "AdsMetadataSiteExtensionUtils",
              ).isSiteExtensionsDefaultSettingControlled()
            ? "LLM_JUDGE_DEFAULTING"
            : null;
    }
    l.getExistingPostSiteLinksDefaultOnType = e;
  },
  98,
);
