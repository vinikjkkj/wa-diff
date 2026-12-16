__d(
  "WAWebNewsletterStoredReplyRepairQueueDef",
  ["WAWormQueueDef"],
  function (t, n, r, o, a, i, l) {
    var e = babelHelpers.extends({}, o("WAWormQueueDef").WA_WORM_QUEUE_STORE, {
        indexes: {
          nextAttemptAtMs: { fields: ["nextAttemptAtMs"], unique: !1 },
        },
      }),
      s = o("WAWormQueueDef").defineWAWormQueue(
        "newsletterStoredReplyRepair",
        e,
      );
    l.NEWSLETTER_STORED_REPLY_REPAIR_QUEUE = s;
  },
  98,
);
