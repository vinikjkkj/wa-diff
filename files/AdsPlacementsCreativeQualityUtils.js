__d(
  "AdsPlacementsCreativeQualityUtils",
  ["AdsPlacementPluginList"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      switch (e) {
        case "audience_network":
          return "audience_network";
        case "facebook":
          return "facebook";
        case "instagram":
          return "instagram";
        case "messenger":
          return "messenger";
        case "oculus":
          return "oculus";
        case "threads":
          return "threads";
        case "whatsapp":
          return "whatsapp";
        default:
          return "facebook";
      }
    }
    function s(e) {
      var t = o("AdsPlacementPluginList").getAllPositions(),
        n = t.filter(function (t) {
          return (
            t.getIneligibilityReason(e) === null &&
            t.isEnabled(e.capabilities) === !0
          );
        });
      return n.toArray();
    }
    function u(e) {
      return s(e).length;
    }
    var c = function (t, n) {
      var e, r, o, a, i, l, s;
      if (n == null) return [];
      var u = n.spec,
        c = [];
      switch (t) {
        case "facebook":
          (e = u.facebook_positions) == null ||
            e.forEach(function (e) {
              c.push(e);
            });
          break;
        case "instagram":
          (r = u.instagram_positions) == null ||
            r.forEach(function (e) {
              c.push(e);
            });
          break;
        case "audience_network":
          (o = u.audience_network_positions) == null ||
            o.forEach(function (e) {
              c.push(e);
            });
          break;
        case "messenger":
          (a = u.messenger_positions) == null ||
            a.forEach(function (e) {
              c.push(e);
            });
          break;
        case "threads":
          (i = u.threads_positions) == null ||
            i.forEach(function (e) {
              c.push(e);
            });
          break;
        case "whatsapp":
          (l = u.whatsapp_positions) == null ||
            l.forEach(function (e) {
              c.push(e);
            });
          break;
        case "oculus":
          (s = u.oculus_positions) == null ||
            s.forEach(function (e) {
              c.push(e);
            });
          break;
        default:
          return [];
      }
      return c;
    };
    ((l.convertPlatformPluginKeyToAPIPublisherPlatform = e),
      (l.getNumberOfEligiblePlacementsFromEligibilityInfo = u),
      (l.getPublisherPlatformsPositions = c));
  },
  98,
);
