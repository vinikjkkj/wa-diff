__d(
  "WAWebCustomerManagerListViewColumnWidths",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 48,
      l = {
        options: { minWidth: 160 },
        preferredWidth: 400,
        shrink: 1,
        type: "proportional",
        value: 10,
      },
      s = {
        select: { type: "pixel", px: e },
        customer: {
          options: { minWidth: 200 },
          preferredWidth: 320,
          shrink: 1,
          type: "proportional",
          value: 18,
        },
        phone: {
          options: { minWidth: 180 },
          preferredWidth: 240,
          shrink: 1,
          type: "proportional",
          value: 10,
        },
        username: {
          options: { minWidth: 160 },
          preferredWidth: 220,
          shrink: 1,
          type: "proportional",
          value: 10,
        },
        list: {
          options: { minWidth: 300 },
          preferredWidth: 360,
          shrink: 1,
          type: "proportional",
          value: 7,
        },
        acquisitionSource: {
          options: { minWidth: 170 },
          preferredWidth: 220,
          shrink: 1,
          type: "proportional",
          value: 12,
        },
        email: {
          options: { minWidth: 200 },
          preferredWidth: 280,
          shrink: 1,
          type: "proportional",
          value: 10,
        },
        address: {
          options: { minWidth: 200 },
          preferredWidth: 320,
          shrink: 1,
          type: "proportional",
          value: 12,
        },
        birthday: {
          options: { minWidth: 140 },
          preferredWidth: 180,
          shrink: 1,
          type: "proportional",
          value: 7,
        },
        lastMessage: {
          options: { minWidth: 150 },
          preferredWidth: 180,
          shrink: 1,
          type: "proportional",
          value: 8,
        },
        lastOrder: {
          options: { minWidth: 200 },
          preferredWidth: 320,
          shrink: 1,
          type: "proportional",
          value: 12,
        },
        notes: {
          options: { minWidth: 200 },
          preferredWidth: 640,
          shrink: 1,
          type: "proportional",
          value: 25,
        },
        actions: { type: "pixel", px: 160 },
      };
    function u(e, t, n) {
      var r, o;
      return e.type !== "proportional" ||
        ((r = e.options) == null ? void 0 : r.minWidth) == null
        ? null
        : {
            minWidth: e.options.minWidth,
            maxWidth: Math.max(
              (o = e.preferredWidth) != null ? o : e.options.minWidth,
              t,
              n != null ? n : 0,
            ),
          };
    }
    function c(e) {
      return e.reduce(function (e, t) {
        var n, r;
        return (
          e +
          (t.type === "pixel"
            ? t.px
            : (n = (r = t.options) == null ? void 0 : r.minWidth) != null
              ? n
              : 0)
        );
      }, 0);
    }
    ((i.SELECT_COLUMN_WIDTH_PX = e),
      (i.customFieldColumnWidth = l),
      (i.customerManagerColumnWidths = s),
      (i.getCustomerManagerColumnResizeBounds = u),
      (i.getCustomerManagerTableMinWidth = c));
  },
  66,
);
