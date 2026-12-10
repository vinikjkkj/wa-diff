__d(
  "ThriftxRealtimeMultiwayCommonCryptoWasmThriftWasmLoggingConsoleLogLevelDefinitionSchema",
  ["ThriftxByteSchema", "ThriftxFieldSchema", "ThriftxStructSchema"],
  function (t, n, r, o, a, i, l) {
    var e = new (r("ThriftxStructSchema"))("ConsoleLogLevelDefinition", {
      error: new (r("ThriftxFieldSchema"))(1, r("ThriftxByteSchema")),
      warning: new (r("ThriftxFieldSchema"))(2, r("ThriftxByteSchema")),
      info: new (r("ThriftxFieldSchema"))(3, r("ThriftxByteSchema")),
    });
    l.default = e;
  },
  98,
);
