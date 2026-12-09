__d(
  "MAIBASelectableCardsCreationConfirmation",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "maiba_selectable_card_option:";
    function l(t) {
      return t.startsWith(e) ? t.slice(e.length) : t;
    }
    function s(e) {
      var t = e.map(function (e) {
        return l(e.id);
      });
      return (
        t.some(function (e) {
          return e === "e2e_draft_creation_proceed" || e === "proceed";
        }) &&
        t.some(function (e) {
          return e === "e2e_draft_creation_changes" || e === "changes";
        })
      );
    }
    function u(e) {
      var t = new Set(
        e.map(function (e) {
          return l(e.id);
        }),
      );
      return (
        (e.length === 3 || e.length === 4) &&
        t.size === e.length &&
        ["recommend", "upload", "skip"].every(function (e) {
          return t.has("pre_draft_media_" + e);
        }) &&
        Array.from(t).every(function (e) {
          return ["recommend", "website", "upload", "skip"].some(function (t) {
            return e === "pre_draft_media_" + t;
          });
        })
      );
    }
    function c(e) {
      var t = l(e);
      return t === "e2e_draft_creation_proceed" || t === "proceed";
    }
    ((i.normalizeOptionID = l),
      (i.isR23CreationConfirmationCard = s),
      (i.isR23PreDraftMediaSourceCard = u),
      (i.isR23CreationProceedOption = c));
  },
  66,
);
