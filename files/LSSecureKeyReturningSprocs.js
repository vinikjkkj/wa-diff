__d(
  "LSSecureKeyReturningSprocs",
  ["LSServerProgramHardening"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        "decryptMessageProtobufsV2",
        "decryptVirtualDeviceSecretsForDeviceAdditionV2",
        "deriveEncryptionKeysV2",
        "generateInitialDeviceSetupPayload",
        "generateInitialEpochSetupPayload",
        "generateInitialVirtualDeviceSetupPayload",
        "onboardFromExistingDeviceFinish",
        "onboardFromExistingDeviceRegister",
        "prepareOpenEpoch",
        "prepareOpenEpochV2",
        "rotateDeviceKeysFinish",
        "rotateDeviceKeysRegister",
        "rotateDeviceKeysStart",
        "serializeAttachmentBackupPayload",
        "serializeBackupPayloadV2",
        "storeAuthoritativeClientState",
        "taskSerializerAcsIssueNextSync",
        "validateLocalEpochs",
      ],
      s = new Set(e.map(o("LSServerProgramHardening").getCallableModuleKey));
    function u(e) {
      return s.has(o("LSServerProgramHardening").getCallableModuleKey(e));
    }
    l.isSecureKeyReturningStoredProcedure = u;
  },
  98,
);
