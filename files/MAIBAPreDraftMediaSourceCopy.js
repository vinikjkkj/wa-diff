__d(
  "MAIBAPreDraftMediaSourceCopy",
  ["fbt", "MAIBAMediaSourceCopy", "MAIBASelectableCardsCreationConfirmation"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "pre_draft_media_source",
      u = "pre_draft_media_source_recovery";
    function c(t) {
      return t === e || t === u;
    }
    function d() {
      return {
        heading: o("MAIBAMediaSourceCopy").getMediaSourceSectionHeading(),
        introduction: String(s._(/*BTDS*/ "")),
        menuHeading: o("MAIBAMediaSourceCopy").getMediaSourceMenuHeading(),
      };
    }
    function m(e, t) {
      if (e == null) return null;
      switch (
        o("MAIBASelectableCardsCreationConfirmation").normalizeOptionID(e)
      ) {
        case "pre_draft_media_recommend":
          return o("MAIBAMediaSourceCopy").getMediaSourceOptionCopy(
            "recommend",
            t,
          );
        case "pre_draft_media_website":
          return o("MAIBAMediaSourceCopy").getMediaSourceOptionCopy(
            "website",
            t,
          );
        case "pre_draft_media_upload":
          return o("MAIBAMediaSourceCopy").getMediaSourceOptionCopy(
            "upload",
            t,
          );
        case "pre_draft_media_skip":
          return {
            subtitle: String(s._(/*BTDS*/ "")),
            title: String(s._(/*BTDS*/ "")),
          };
        default:
          return null;
      }
    }
    ((l.PRE_DRAFT_MEDIA_SOURCE_VARIANT = e),
      (l.PRE_DRAFT_MEDIA_SOURCE_RECOVERY_VARIANT = u),
      (l.isPreDraftMediaSourceVariant = c),
      (l.getPreDraftMediaSourceSectionCopy = d),
      (l.getPreDraftMediaSourceOptionCopy = m));
  },
  226,
);
