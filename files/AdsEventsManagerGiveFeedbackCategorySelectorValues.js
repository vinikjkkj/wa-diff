__d(
  "AdsEventsManagerGiveFeedbackCategorySelectorValues",
  ["AdsEventsManagerFeedbackStrings", "AdsEventsManagerGiveFeedbackCategory"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = [
        {
          itemValue: (e = r("AdsEventsManagerGiveFeedbackCategory"))
            .SOMETHING_BROKEN,
          label: (s = r("AdsEventsManagerFeedbackStrings"))
            .CATEGORY_SELECTOR_ITEM_BROKEN,
        },
        {
          itemValue: e.MISSING_INFORMATION,
          label: s.CATEGORY_SELECTOR_ITEM_MISSING_INFORMATION,
        },
        { itemValue: e.CONFUSING, label: s.CATEGORY_SELECTOR_ITEM_CONFUSING },
        { itemValue: e.UNSURE, label: s.CATEGORY_SELECTOR_ITEM_UNSURE },
        { itemValue: e.OTHER, label: s.CATEGORY_SELECTOR_ITEM_OTHER },
      ],
      c = [
        {
          itemValue: e.SOMETHING_BROKEN,
          label: s.CATEGORY_SELECTOR_ITEM_BROKEN,
        },
        {
          itemValue: e.INSTRUCTIONS_CONFUSING,
          label: s.CATEGORY_SELECTOR_ITEM_INSTRUCTIONS_CONFUSING,
        },
        {
          itemValue: e.SETUP_OUT_OF_DATE,
          label: s.CATEGORY_SELECTOR_ITEM_SETUP_OUT_OF_DATE,
        },
        { itemValue: e.OTHER, label: s.CATEGORY_SELECTOR_ITEM_OTHER },
      ],
      d = [
        {
          itemValue: e.COMPLICATED,
          label: s.CATEGORY_SELECTOR_ITEM_COMPLICATED,
        },
        { itemValue: e.EXPENSIVE, label: s.CATEGORY_SELECTOR_ITEM_EXPENSIVE },
        {
          itemValue: e.NO_PERMISSIONS,
          label: s.CATEGORY_SELECTOR_ITEM_NO_PERMISSIONS,
        },
        { itemValue: e.OTHER, label: s.CATEGORY_SELECTOR_ITEM_OTHER },
      ],
      m = [
        {
          itemValue: e.AUTOMATIC_EVENTS_DONT_WANT_TO_SEND,
          label: s.CATEGORY_SELECTOR_ITEM_AUTOMATIC_EVENTS_DONT_WANT_TO_SEND,
        },
        {
          itemValue: e.AUTOMATIC_EVENTS_NOT_ACCURATE,
          label: s.CATEGORY_SELECTOR_ITEM_AUTOMATIC_EVENTS_NOT_ACCURATE,
        },
        {
          itemValue: e.AUTOMATIC_EVENTS_DUPLICATED,
          label: s.CATEGORY_SELECTOR_ITEM_AUTOMATIC_EVENTS_DUPLICATED,
        },
        { itemValue: e.OTHER, label: s.CATEGORY_SELECTOR_ITEM_OTHER },
      ],
      p = [
        {
          itemValue: e.SOMETHING_BROKEN,
          label: s.CATEGORY_SELECTOR_ITEM_BROKEN,
        },
        {
          itemValue: e.FEATURE_MISSING,
          label: s.CATEGORY_SELECTOR_ITEM_FEATURE_MISSING,
        },
        { itemValue: e.CONFUSING, label: s.CATEGORY_SELECTOR_ITEM_CONFUSING },
        { itemValue: e.OTHER, label: s.CATEGORY_SELECTOR_ITEM_OTHER },
      ];
    function _(e) {
      switch (e) {
        case "MARKETER_ASSESSMENT":
        case "CONVERSIONS_API_ENGINEERING_CHECKLIST":
          return u;
        case "PARTNER_INTEGRATION":
          return c;
        case "GTM_INTEGRATION":
          return d;
        case "AUTOMATIC_EVENTS":
          return m;
        default:
          return p;
      }
    }
    l.selectorValuesForUseCase = _;
  },
  98,
);
