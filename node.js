module.exports = function (RED) {
  function IchrakNode(config) {
    RED.nodes.createNode(this, config);
    var node = this;
    node.on("input", function (msg) {
      msg.payload = "Ichrak";
      node.send(msg);
    });
  }
  RED.nodes.registerType("ichrak", IchrakNode);
};
