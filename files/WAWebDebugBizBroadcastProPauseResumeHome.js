__d(
  "WAWebDebugBizBroadcastProPauseResumeHome",
  ["WAWebDebugBizBroadcastPro", "WAWebDebugBizBroadcastProPauseResume"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      (t === void 0 && (t = []),
        r("WAWebDebugBizBroadcastPro").setupBizBroadcastProEmptyHome(),
        o(
          "WAWebDebugBizBroadcastProPauseResume",
        ).startMockBizBroadcastProPauseResume(e, t));
    }
    ((e.doc =
      "Set up BB Pro campaigns that the Pause and Resume contract serves, ABProp on or off (E2E)"),
      (e.paramsToExecute = ["on"]));
    function s(e) {
      o(
        "WAWebDebugBizBroadcastProPauseResume",
      ).setMockBizBroadcastProPauseResumeGate(e);
    }
    ((s.doc =
      "Answer later Pause and Resume reads as with the ABProp on or off, e.g. after a rollback (E2E)"),
      (s.paramsToExecute = ["off"]));
    function u(e) {
      o(
        "WAWebDebugBizBroadcastProPauseResume",
      ).blockMockBizBroadcastProPauseResumeCampaign(e);
    }
    ((u.doc =
      "Block a Pause and Resume fixture campaign so it reads Not sending and offers nothing (E2E)"),
      (u.paramsToExecute = [3]));
    function c() {
      o(
        "WAWebDebugBizBroadcastProPauseResume",
      ).releaseMockBizBroadcastProPauseResumeWrite();
    }
    ((c.doc = "Answer the held Pause and Resume fixture write (E2E)"),
      (c.paramsToExecute = []));
    function d() {
      o(
        "WAWebDebugBizBroadcastProPauseResume",
      ).holdMockBizBroadcastProDeliveryActionReads();
    }
    ((d.doc =
      "Hold the Details Pause and Resume eligibility reads until released (E2E)"),
      (d.paramsToExecute = []));
    function m() {
      o(
        "WAWebDebugBizBroadcastProPauseResume",
      ).releaseMockBizBroadcastProDeliveryActionReads();
    }
    ((m.doc =
      "Answer the held Details Pause and Resume eligibility reads (E2E)"),
      (m.paramsToExecute = []));
    function p() {
      return o(
        "WAWebDebugBizBroadcastProPauseResume",
      ).getMockBizBroadcastProDeliveryActionReads();
    }
    ((p.doc =
      "Campaign IDs of the Details Pause and Resume eligibility reads, in order (E2E)"),
      (p.paramsToExecute = []));
    function _() {
      return o(
        "WAWebDebugBizBroadcastProPauseResume",
      ).getMockBizBroadcastProShownDeliveryActionAnswers();
    }
    ((_.doc =
      "Campaign IDs of the answered Details eligibility reads, in order, once Details has had time to show each answer (E2E)"),
      (_.paramsToExecute = []));
    function f() {
      return o(
        "WAWebDebugBizBroadcastProPauseResume",
      ).getMockBizBroadcastProPauseResumeWrites();
    }
    ((f.doc =
      "Campaign ID and status of each Pause, Resume or Stop write, in order (E2E)"),
      (f.paramsToExecute = []));
    var g = {
      blockBizBroadcastProPauseResumeCampaign: u,
      getBizBroadcastProDeliveryActionReads: p,
      getBizBroadcastProPauseResumeWrites: f,
      getBizBroadcastProShownDeliveryActionAnswers: _,
      holdBizBroadcastProDeliveryActionReads: d,
      releaseBizBroadcastProDeliveryActionReads: m,
      releaseBizBroadcastProPauseResumeWrite: c,
      setBizBroadcastProPauseResumeGate: s,
      setupBizBroadcastProPauseResumeHome: e,
    };
    l.default = g;
  },
  98,
);
