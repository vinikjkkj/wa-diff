__d(
  "WAWebMsgStoreExtensions",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebAiResponseUserJourneyEditReceipts",
    "WAWebAiResponseUserJourneyStoredReceipts",
    "WAWebDBSharableEventInviteMessage",
    "WAWebLazyLoadedRetriable",
    "WAWebPollNameHashAppend",
    "WAWebPollNameHashSeed",
    "WAWebPollsGatingUtils",
    "WAWebResolvePendingPollUpdates",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")("WAWebApplyStoredPollAddOptions")
          .__setRef("WAWebMsgStoreExtensions")
          .load();
      }, "WAWebApplyStoredPollAddOptions");
    async function u(e) {
      var t = await o("WAWebPollNameHashSeed").maybeSeedInitialPollNameHashes(
        e,
      );
      return (
        await o(
          "WAWebDBSharableEventInviteMessage",
        ).recordSharableEventInviteMessagesFrom(t),
        t
      );
    }
    function c(e, t) {
      var n = t.isReparsing;
      o("WAWebAiResponseUserJourneyEditReceipts").publishAiResponseEditReceipts(
        e,
        { isReparsing: n },
      );
    }
    async function d(e) {
      (await o("WAWebPollNameHashAppend").appendPollNameHashesForEdits(e),
        await o(
          "WAWebResolvePendingPollUpdates",
        ).resolvePendingUpdatesForPollEdits(e));
    }
    function m(e) {
      o(
        "WAWebAiResponseUserJourneyStoredReceipts",
      ).publishStoredAiResponseReceipts(e);
    }
    function p(e) {
      return (
        delete e.pollNameHashHistory,
        delete e.pollOriginalOptionHashes,
        e
      );
    }
    async function _(e) {
      e.length !== 0 &&
        (await o(
          "WAWebDBSharableEventInviteMessage",
        ).recordSharableEventInviteMessagesFrom(e),
        await g(function (t) {
          var n = t.applyStoredPollAddOptionsForMsgs;
          return n(e);
        }));
    }
    function f(e) {
      return e.length === 0
        ? Promise.resolve()
        : g(function (t) {
            var n = t.applyAttachedPollAddOptions;
            return n(e);
          });
    }
    async function g(t) {
      if (o("WAWebPollsGatingUtils").isPollAddOptionReceivingEnabled())
        try {
          await t(await s());
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[polls] failed to load stored poll add-option handling",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("poll-add-option-apply-stored-load-failed");
        }
    }
    ((l.prepareNewMsgsForStore = u),
      (l.handleCommittedMessageEdits = c),
      (l.handleStoredMessageEdits = d),
      (l.handleStoredOfflineMsgs = m),
      (l.omitColumnsPreservedAcrossEdits = p),
      (l.handleStoredSyncedMsgs = _),
      (l.handleAttachedAssociatedMsgs = f));
  },
  98,
);
