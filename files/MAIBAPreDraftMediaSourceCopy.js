__d(
  "MAIBAPreDraftMediaSourceCopy",
  ["fbt", "MAIBASelectableCardsCreationConfirmation"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "pre_draft_media_source";
    function u() {
      return {
        heading: String(s._(/*BTDS*/ "")),
        introduction: String(s._(/*BTDS*/ "")),
        menuHeading: String(s._(/*BTDS*/ "")),
      };
    }
    function c(e) {
      if (e == null) return null;
      switch (
        o("MAIBASelectableCardsCreationConfirmation").normalizeOptionID(e)
      ) {
        case "pre_draft_media_recommend":
          return {
            subtitle: String(s._(/*BTDS*/ "")),
            title: String(s._(/*BTDS*/ "")),
          };
        case "pre_draft_media_website":
          return {
            subtitle: String(s._(/*BTDS*/ "")),
            title: String(s._(/*BTDS*/ "")),
          };
        case "pre_draft_media_upload":
          return {
            subtitle: String(s._(/*BTDS*/ "")),
            title: String(s._(/*BTDS*/ "")),
          };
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
      (l.getPreDraftMediaSourceSectionCopy = u),
      (l.getPreDraftMediaSourceOptionCopy = c));
  },
  226,
);
