__d(
  "WAWebNewsletterFollowQPLLogger",
  [
    "InsecureRandom",
    "WAWebEncryptedRid",
    "WAWebNewsletterQplGatingUtils",
    "WAWebQplFlowWrapper",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("qpl")._(1026960759, "186"),
      s = r("qpl")._(1026957851, "1164"),
      u = (function () {
        function t(t) {
          var n = t.discoverySurface,
            a = t.eventSurface,
            i = t.eventUnit,
            l = t.markerId;
          if (
            o(
              "WAWebNewsletterQplGatingUtils",
            ).isNewsletterQplLoggingEnabledForMarkerId(l)
          ) {
            var u = {
                int: { discovery_surface: n, surface: a, unit: i },
                string: {
                  encrypted_rid: o("WAWebEncryptedRid").getEncryptedRid(),
                },
              },
              c = Math.round(r("InsecureRandom").random() * 1e9),
              d = l === 1026960759 ? e : s;
            this.$1 = o("WAWebQplFlowWrapper").QPL.markerStart(d, {
              annotations: u,
              instanceKey: c,
            });
          }
        }
        var n = t.prototype;
        return (
          (n.markFetchStart = function () {
            var e;
            (e = this.$1) == null ||
              e.addPoint("follow_unfollow_request_start");
          }),
          (n.markFetchEnd = function () {
            var e;
            (e = this.$1) == null || e.addPoint("follow_unfollow_request_end");
          }),
          (n.markPDFNShown = function () {
            var e;
            (e = this.$1) == null || e.addPoint("accept_pdfn_start");
          }),
          (n.markPDFNDismissed = function () {
            var e;
            (e = this.$1) == null || e.addPoint("accept_pdfn_start_end");
          }),
          (n.endFailNoConnection = function () {
            var e, t;
            ((e = this.$1) == null ||
              e.annotate({ string: { failure_reason: "no_connection" } }),
              (t = this.$1) == null || t.end(3));
          }),
          (n.end = function (t) {
            var e;
            (e = this.$1) == null || e.end(t);
          }),
          t
        );
      })();
    l.WAWebNewsletterFollowQPLLogger = u;
  },
  98,
);
