let clients = []

function registerClient(res) {
  clients.push(res)
}

function removeClient(res) {
  clients = clients.filter(c => c !== res)
}

function sendEvent(step, status) {

  const payload = `data: ${JSON.stringify({ step, status })}\n\n`

  clients.forEach(client => {
    client.write(payload)
  })

}

module.exports = {
  registerClient,
  removeClient,
  sendEvent
}