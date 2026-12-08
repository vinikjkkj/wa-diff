__d(
  "WAWebFetchLearnedPnStateJob",
  [
    "WAWebBackendApi",
    "WAWebDBCreateLidPnMappings",
    "WAWebLearnedPnState",
    "WAWebLidAwareContactsDB",
    "WAWebModelStorageUtils",
    "WAWebPhoneNumberFetchJob",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = await o("WAWebPhoneNumberFetchJob").phoneNumberFetchJob(e);
      if (!t.success) return t;
      var n = t.value;
      n.state === "shared" &&
        (await o("WAWebDBCreateLidPnMappings").createLidPnMappings({
          mappings: [{ lid: e, pn: n.pn }],
          write: "now",
          learningSource: "pn-sharing-fetch",
        }));
      var a = o("WAWebLearnedPnState").learnedPnStateFromFetch(n),
        i = e.toString();
      return (
        await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["contact"],
            function () {
              return r("WAWebLidAwareContactsDB").createOrMerge(i, {
                id: i,
                learnedPnState: a,
              });
            },
            "saveLearnedPnState",
          ),
        await o("WAWebBackendApi").frontendSendAndReceive(
          "updateContactLearnedPnState",
          { contactId: e, learnedPnState: a },
        ),
        t
      );
    }
    l.fetchLearnedPnStateJob = e;
  },
  98,
);
