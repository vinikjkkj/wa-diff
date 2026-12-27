__d(
  "AdsEventsManagerCreateCustomConversionModalReducerPlugins",
  ["AdsEventsManagerDataTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["onAppCustomConversionCreated"];
    function s(t) {
      var n = t.onAppCustomConversionCreated,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e);
      return r;
    }
    var u = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, s(t), n, {
            modalType: o("AdsEventsManagerDataTypes")
              .MCMEConversionCreationModalEnum.SELECTION,
          });
        },
      },
      c = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, s(t), n, {
            modalType: o("AdsEventsManagerDataTypes")
              .MCMEConversionCreationModalEnum.SINGLE_SOURCE,
          });
        },
      },
      d = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, s(t), n, {
            modalType: o("AdsEventsManagerDataTypes")
              .MCMEConversionCreationModalEnum.WEB_APP,
          });
        },
      },
      m = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, s(t), n, {
            modalType: o("AdsEventsManagerDataTypes")
              .MCMEConversionCreationModalEnum.POST_CONVERSION,
          });
        },
      },
      p = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, s(t), n, {
            modalType: o("AdsEventsManagerDataTypes")
              .MCMEConversionCreationModalEnum.WEB_MESSENGER,
          });
        },
      },
      _ = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, s(t), n, {
            modalType: o("AdsEventsManagerDataTypes")
              .MCMEConversionCreationModalEnum.LONG_CONSIDERATION,
          });
        },
      },
      f = {
        reduce: function (t, n) {
          return {
            adAccountID: null,
            businessID: null,
            creationOptions: [],
            defaultDataSourceID: null,
            defaultDataSourceType: null,
            hasSequencedEvent: !1,
            ljoDataSourceID: null,
            ljoHasEligibleEvents: null,
            ljoSurface: null,
            modalType: null,
            sequencedEventPresenceUnknown: !1,
            useCreationSelectionFlow: !0,
          };
        },
      };
    ((l.onModalOpen = u),
      (l.onSingleSourceModalOpen = c),
      (l.onWebAppModalOpen = d),
      (l.onPostConversionModalOpen = m),
      (l.onMultiSourceModalOpen = p),
      (l.onLongConsiderationModalOpen = _),
      (l.onModalClose = f));
  },
  98,
);
