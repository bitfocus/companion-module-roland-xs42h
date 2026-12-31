export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the switcher',
			width: 6,
			default: '192.168.0.1',
			minLength: 1,
		},
		{
			type: 'secret-text',
			id: 'password',
			label: 'Network password',
			description: 'Leave empty if no password is set on the switcher',
			width: 6,
		},
	]
}
