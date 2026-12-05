__d(
  "WAWebCustomerManagerFilterQplContext",
  [],
  function (t, n, r, o, a, i) {
    var e = {
      acquisition_source: function (t) {
        return t.searchOptions.acquisitionSource;
      },
      birth_month: function (t) {
        return t.searchOptions.birthMonth;
      },
      contact_type: function (t) {
        return t.contactType;
      },
      custom_date_range: function (t) {
        return t.searchOptions.lastMessageCustomRange;
      },
      custom_field: function (t) {
        return t.searchOptions.customFieldFilters;
      },
      label: function (t) {
        return [t.searchOptions.labelId, t.searchOptions.leadStages];
      },
      last_message: function (t) {
        return [
          t.searchOptions.lastMessageRange,
          t.searchOptions.lastMessageCustomRange,
        ];
      },
      lead_stage: function (t) {
        return [t.searchOptions.leadStages, t.searchOptions.labelId];
      },
      unread: function (t) {
        return t.searchOptions.unreadOnly;
      },
    };
    function l(t, n) {
      return String(JSON.stringify(e[t](n)));
    }
    function s(e) {
      return JSON.stringify([
        e.contactType,
        babelHelpers.extends({}, e.searchOptions, { query: "" }),
      ]);
    }
    function u(e) {
      return e.isListView ? "list" : "pipeline";
    }
    ((i.customerManagerFilterDimensionKey = l),
      (i.customerManagerFilterContextKey = s),
      (i.customerManagerFilterView = u));
  },
  66,
);
