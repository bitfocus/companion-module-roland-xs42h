const { InstanceBase, Regex, runEntrypoint, InstanceStatus } = require('@companion-module/base')
const UpdateActions = require('./actions')
const net = require('net');

class ModuleInstance extends InstanceBase {
	constructor(internal) {
		super(internal)
	}

	async init(config) {
		this.config = config

		this.updateStatus(InstanceStatus.Connecting)

		this.updateActions() // export actions

		this.init_tcp();
	}
	// When module gets deleted
	async destroy() {
		if (this.socket !== undefined) {
			this.socket.destroy();
		}
		this.log('debug', 'destroy')
	}

	async configUpdated(config) {
		this.config = config
		this.init_tcp();
	}

	init_tcp() {
		var self = this;

		if (self.socket !== undefined) {
			self.socket.destroy();
			delete self.socket;
		}

		self.authenticated = false;

		if (self.config.port === undefined) {
			self.config.port = 8023;
		}

		if (self.config.host) {
			self.socket = net.createConnection(self.config.port, self.config.host);
			self.socketConnected = false;

			self.socket.on('status_change', function (status) {
				self.updateStatus(status);
			});

			self.socket.on('error', function (err) {
				self.log('error', 'Network error: ' + err.message);
				self.updateStatus(InstanceStatus.ConnectionFailure)
				self.socketConnected = false;
			});

			self.socket.on('connect', function () {
				self.log('debug', 'Connected');
				self.socketConnected = true;
				self.updateStatus(InstanceStatus.Ok)
				self.authenticated = false;
			});

			self.socket.on('close', function () {
				self.log('debug', 'Connection closed');
				self.updateStatus(InstanceStatus.Disconnected)
				self.socketConnected = false;
			});

			// if we get any data, display it to stdout
			self.socket.on('data', function(buffer) {
				var indata = buffer.toString('utf8');

				self.log('debug', 'Response: ' + indata);

				// Handle password prompt
				if (indata.indexOf('Enter password:') !== -1) {
					self.log('debug', 'Password prompt received, sending password');
					if (self.config.password) {
						self.socket.write(self.config.password + '\u000a');
					} else {
						self.log('error', 'Device requires password but none configured');
					}
				}
				// Handle successful authentication (welcome message)
				else if (!self.authenticated && indata.indexOf('Welcome') !== -1) {
					self.log('debug', 'Authentication successful');
					self.authenticated = true;
				}
				//future feedback can be added here
			});

		}
	};

	sendCommand(cmd) {
		var self = this;
		var lf = '\u000a';

		self.log('debug', 'Send command: ' + cmd);

		if (cmd !== undefined) {
			if (self.socket !== undefined && self.socketConnected) {
				if (self.authenticated) {
					self.socket.write(cmd + lf);
					self.log('debug', 'Command sent');
				} else {
					self.log('debug', 'Not authenticated yet, command not sent');
				}
			} else {
				self.log('debug', 'Socket not connected');
			}
		}
	}

	// Return config fields for web config
	getConfigFields() {
		return [
			{
				type: 'textinput',
				id: 'host',
				label: 'IP Address',
				width: 6,
				default: '192.168.0.1'
			},
			{
				type: 'textinput',
				id: 'password',
				label: 'Network Password',
				width: 6
			}
		]
	}

	updateActions() {
		UpdateActions(this)
	}
}

runEntrypoint(ModuleInstance)
