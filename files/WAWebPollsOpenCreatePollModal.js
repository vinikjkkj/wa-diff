__d(
  "WAWebPollsOpenCreatePollModal",
  [
    "WAWebChatGetters",
    "WAWebLoadableWDSDialog.react",
    "WAWebModalManager",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterWamoSubUtils",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, a) {
      if (r("gkx")("8066") && !s(e)) {
        o("WAWebLoadableWDSDialog.react").openWAWebLoadableWDSDialog(t(!0), a);
        return;
      }
      o("WAWebModalManager").ModalManager.open(t(!1), n);
    }
    function s(e) {
      return (
        o("WAWebChatGetters").getIsNewsletter(e) &&
        o("WAWebNewsletterWamoSubUtils").newsletterSupportsSubscriptions(
          e.newsletterMetadata,
        ) &&
        o("WAWebNewsletterGatingUtils").isWamoSubCreatorExperienceSupported()
      );
    }
    l.openCreatePollModal = e;
  },
  98,
);
