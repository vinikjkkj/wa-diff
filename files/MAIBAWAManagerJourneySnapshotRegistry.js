__d(
  "MAIBAWAManagerJourneySnapshotRegistry",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = null,
      l = null;
    function s(e, t) {
      var n = { action: t, journeyID: e };
      return (
        (l = n),
        function () {
          l === n && (l = null);
        }
      );
    }
    function u(t) {
      e = t;
    }
    function c() {
      var t = e,
        n = l;
      return (t == null ? void 0 : t.current_page) === "messaging_data_setup" &&
        n != null &&
        t.journey_id === n.journeyID
        ? babelHelpers.extends({}, t, { hub_publish_action: n.action })
        : t;
    }
    function d() {
      e = null;
    }
    ((i.publishHubFooterAction = s),
      (i.publishSnapshot = u),
      (i.getSnapshot = c),
      (i.clearSnapshot = d));
  },
  66,
);
