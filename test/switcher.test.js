import assert from 'node:assert/strict'
import { once } from 'node:events'
import net from 'node:net'
import { test } from 'node:test'
import { Switcher } from '../src/switcher.js'
import { UpgradeScripts } from '../src/upgrades.js'

async function connect(t, password) {
	const { connect } = net.Socket.prototype
	const server = net.createServer().listen(0, '127.0.0.1')
	await once(server, 'listening')
	// The switcher always uses port 8023
	t.mock.method(net.Socket.prototype, 'connect', function () {
		return connect.call(this, server.address().port, '127.0.0.1')
	})
	const seen = []
	const waiting = new Set()
	const add = (entry) => {
		seen.push(entry)
		for (const check of waiting) check()
	}
	const until = (pattern) =>
		new Promise((resolve) => {
			const check = () => {
				const found = seen.find((entry) => pattern.test(entry))
				if (!found) return
				waiting.delete(check)
				resolve(found)
			}
			waiting.add(check)
			check()
		})
	const device = new Switcher(
		{ host: '127.0.0.1', password },
		{
			onStatus: (status, message) => add(`${status} ${message ?? ''}`),
			onLog: (level, message) => add(`${level}: ${message}`),
		},
	)
	const [socket] = await once(server, 'connection')
	t.after(() => {
		device.destroy()
		socket.destroy()
		server.close()
	})
	const received = async () => (await once(socket, 'data')).toString()
	return { device, socket, received, seen, until }
}

test('logs in, then waits for each answer before sending the next command', async (t) => {
	const { device, socket, received, until } = await connect(t, 'abcdef01')
	socket.write('\r\nEnter pass')
	socket.write('word:')
	assert.equal(await received(), 'abcdef01\n')
	socket.write('\r\nWelcome to XS-42H.\r\n')
	await until(/^ok/)
	device.send('set,11,11,0,3')
	device.send('set,0,6,1,127')
	assert.equal(await received(), 'set,11,11,0,3\n')
	socket.write('ack,11,11,0,3\n')
	assert.equal(await received(), 'set,0,6,1,127\n')
	socket.write('err,set,0,6,1,127\n')
	await until(/refused set,0,6,1,127/)
})

test('reports a wrong password', async (t) => {
	const wrong = await connect(t, 'abcdef01')
	wrong.socket.write('Enter password:')
	await wrong.received()
	wrong.socket.write('Enter password:')
	await wrong.until(/^authentication_failure .*did not accept/)
	wrong.device.send('set,11,11,0,3')
	await wrong.until(/Not logged in/)
	assert.ok(!wrong.seen.some((entry) => entry.startsWith('ok')))
	assert.ok(!wrong.seen.some((entry) => entry.includes('abcdef01')))
})

test('works with firmware that sends nothing after connecting', async (t) => {
	const { device, received } = await connect(t)
	device.send('set,11,11,0,3')
	assert.equal(await received(), 'set,11,11,0,3\n')
})

test('numbers saved as text are converted', () => {
	const action = (value) => ({
		actionId: 'specify_transition_time',
		options: { value: { isExpression: false, value } },
	})
	const { updatedActions } = UpgradeScripts[0]({ currentConfig: {} }, { actions: [action('500'), action('')] })
	assert.deepEqual(updatedActions, [action(500)])
})
