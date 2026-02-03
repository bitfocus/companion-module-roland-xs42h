module.exports = function (self) {

	const CHOICES_SCENES = [
		{ id: '0', label: 'Scene 1' },
		{ id: '1', label: 'Scene 2' },
		{ id: '2', label: 'Scene 3' },
		{ id: '3', label: 'Scene 4' },
		{ id: '4', label: 'Scene 5' },
		{ id: '5', label: 'Scene 6' },
		{ id: '6', label: 'Scene 7' },
		{ id: '7', label: 'Scene 8' },
		{ id: '8', label: 'Scene 9' },
		{ id: '9', label: 'Scene 10' }
	]

	CHOICES_INPUTS = [
		{ id: '0', label: 'Input 1' },
		{ id: '1', label: 'Input 2' },
		{ id: '2', label: 'Input 3' },
		{ id: '3', label: 'Input 4' },
		{ id: '4', label: 'Black' }
	]

	CHOICES_INPUTS_WITHBLACK = [
		{ id: '0', label: 'Input 1' },
		{ id: '1', label: 'Input 2' },
		{ id: '2', label: 'Input 3' },
		{ id: '3', label: 'Input 4' },
		{ id: '4', label: 'Black' }
	]

	self.setActionDefinitions({
		'specify_transition_time': {
			name: 'Specify the video/scene transition time',
			options: 
			[
				{
					type: 'textinput',
					label: 'Value (0 - 4000 in milliseconds)',
					id: 'value',
					default: '0'
				}
			],
			callback: async (event) => {
				self.sendCommand('set,10,19,0,' + event.options.value)
			}
		},
		'switch_scenes': {
			name: 'Switch scenes',
			options:
			[
				{
					type: 'dropdown',
					label: 'Scene',
					id: 'scene',
					default: '0',
					choices: CHOICES_SCENES
				}
			],
			callback: async (event) => {
				self.sendCommand('set,11,11,0,' + event.options.scene)
			}
		},
		'select_input_output1': {
			name: 'Select the input channel for OUTPUT 1',
			options:
			[
				{
					type: 'dropdown',
					label: 'Input',
					id: 'input',
					default: '0',
					choices: CHOICES_INPUTS_WITHBLACK
				}
			],
			callback: async (event) => {
				self.log('debug', 'Event trigger');
				self.sendCommand('set,11,10,0,' + event.options.input)
			}
		},
		'select_input_output2': {
			name: 'Select the input channel for OUTPUT 2',
			options:
			[
				{
					type: 'dropdown',
					label: 'Input',
					id: 'input',
					default: '0',
					choices: CHOICES_INPUTS_WITHBLACK
				}
			],
			callback: async (event) => {
				self.sendCommand('set,11,10,1,' + event.options.input)
			}
		},
		'adjust_inputvolume_mixer1': {
			name: 'Adjust the input channel volume of Audio Mixer 1',
			options:
			[
				{
					type: 'dropdown',
					label: 'Scene',
					id: 'scene',
					default: '0',
					choices: CHOICES_SCENES
				},
				{
					type: 'dropdown',
					label: 'Input',
					id: 'input',
					default: '0',
					choices: CHOICES_INPUTS
				},
				{
					type: 'textinput',
					label: 'Value (0 - 127)',
					id: 'value',
					default: '0'
				}
			],
			callback: async (event) => {
				self.sendCommand('set,' + event.options.scene + ',1,' + event.options.input + ',' + event.options.value)
			}
		},
		'adjust_overallvolume_mixer1': {
			name: 'Adjust the overall volume of Audio Mixer 1',
			options:
			[
				{
					type: 'dropdown',
					label: 'Scene',
					id: 'scene',
					default: '0',
					choices: CHOICES_SCENES
				},
				{
					type: 'textinput',
					label: 'Value (0 - 127)',
					id: 'value',
					default: '0'
				}
			],
			callback: async (event) => {
				self.sendCommand('set,' + event.options.scene + ',2,0,' + event.options.value)
			}
		},
		'adjust_inputvolume_mixer2': {
			name: 'Adjust the input channel volume of Audio Mixer 2',
			options:
			[
				{
					type: 'dropdown',
					label: 'Scene',
					id: 'scene',
					default: '0',
					choices: CHOICES_SCENES
				},
				{
					type: 'dropdown',
					label: 'Input',
					id: 'input',
					default: '0',
					choices: CHOICES_INPUTS
				},
				{
					type: 'textinput',
					label: 'Value (0 - 127)',
					id: 'value',
					default: '0'
				}
			],
			callback: async (event) => {
				self.sendCommand('set,' + event.options.scene + ',8,' + event.options.input + ',' + event.options.value)
			}
		},
		'adjust_overallvolume_mixer2': {
			name: 'Adjust the overall volume of Audio Mixer 2',
			options:
			[
				{
					type: 'dropdown',
					label: 'Scene',
					id: 'scene',
					default: '0',
					choices: CHOICES_SCENES
				},
				{
					type: 'textinput',
					label: 'Value (0 - 127)',
					id: 'value',
					default: '0'
				}
			],
			callback: async (event) => {
				self.sendCommand('set,' + event.options.scene + ',9,0,' + event.options.value)
			}
		}
	})
}
