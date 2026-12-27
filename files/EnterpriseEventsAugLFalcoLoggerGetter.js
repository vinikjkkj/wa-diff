__d(
  "EnterpriseEventsAugLFalcoLoggerGetter",
  [
    "EnterpriseeventsBcbusinessaddpeopleAuglFalcoEvent",
    "EnterpriseeventsBcexportmetricdataAuglFalcoEvent",
    "EnterpriseeventsBcpaneloadAuglFalcoEvent",
    "EnterpriseeventsBcpaneloadendedAuglFalcoEvent",
    "EnterpriseeventsBctabloadAuglFalcoEvent",
    "EnterpriseeventsCoreappexperienceAuglFalcoEvent",
    "EnterpriseeventsCoreappexperienceendedAuglFalcoEvent",
    "EnterpriseeventsCoreinteractionbuttonAuglFalcoEvent",
    "EnterpriseeventsCoreinteractiontextinputAuglFalcoEvent",
    "EnterpriseeventsCoreinteractiontextinputendedAuglFalcoEvent",
    "EnterpriseeventsCoreuserinteractionAuglFalcoEvent",
    "EnterpriseeventsCoreuserinteractionendedAuglFalcoEvent",
    "EnterpriseeventsCoreviewmodalAuglFalcoEvent",
    "EnterpriseeventsCoreviewmodalendedAuglFalcoEvent",
  ],
  function (t, n, r, o, a, i) {
    var e = {
      CoreUserInteraction: n(
        "EnterpriseeventsCoreuserinteractionAuglFalcoEvent",
      ),
      CoreUserInteractionEnded: n(
        "EnterpriseeventsCoreuserinteractionendedAuglFalcoEvent",
      ),
      CoreAppExperience: n("EnterpriseeventsCoreappexperienceAuglFalcoEvent"),
      CoreAppExperienceEnded: n(
        "EnterpriseeventsCoreappexperienceendedAuglFalcoEvent",
      ),
      CoreInteractionButton: n(
        "EnterpriseeventsCoreinteractionbuttonAuglFalcoEvent",
      ),
      CoreInteractionTextInput: n(
        "EnterpriseeventsCoreinteractiontextinputAuglFalcoEvent",
      ),
      CoreInteractionTextInputEnded: n(
        "EnterpriseeventsCoreinteractiontextinputendedAuglFalcoEvent",
      ),
      CoreViewModal: n("EnterpriseeventsCoreviewmodalAuglFalcoEvent"),
      CoreViewModalEnded: n("EnterpriseeventsCoreviewmodalendedAuglFalcoEvent"),
      BCBusinessAddPeople: n(
        "EnterpriseeventsBcbusinessaddpeopleAuglFalcoEvent",
      ),
      BCPaneLoad: n("EnterpriseeventsBcpaneloadAuglFalcoEvent"),
      BCPaneLoadEnded: n("EnterpriseeventsBcpaneloadendedAuglFalcoEvent"),
      BCTabLoad: n("EnterpriseeventsBctabloadAuglFalcoEvent"),
      BCExportMetricData: n("EnterpriseeventsBcexportmetricdataAuglFalcoEvent"),
    };
    function l(t) {
      return e[t];
    }
    a.exports = l;
  },
  null,
);
