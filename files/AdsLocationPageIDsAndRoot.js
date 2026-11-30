__d(
  "AdsLocationPageIDsAndRoot",
  ["AdsEmptyValue", "immutable"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("immutable").Record({
        page_ids: n("AdsEmptyValue").instance(),
        page_set_id: null,
        root_page_id: null,
      }),
      l = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(e);
    i.default = l;
  },
  66,
);
