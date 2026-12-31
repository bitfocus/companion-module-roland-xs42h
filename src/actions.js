// Protocol: XS-42H / VP-42H reference manual version 1.3, "LAN/RS-232 command reference"

const numbered = (label, count) =>
	Array.from({ length: count }, (_, i) => ({ id: String(i), label: `${label} ${i + 1}` }))
const dropdown = (id, label, choices) => ({ type: 'dropdown', id, label, default: '0', choices })

const INPUTS = numbered('Input', 4)
const scene = dropdown('scene', 'Scene', numbered('Scene', 10))
const videoInput = dropdown('input', 'Input', [...INPUTS, { id: '4', label: 'Black' }])
const audioInput = dropdown('input', 'Input', INPUTS)
const volume = { type: 'number', id: 'value', label: 'Volume', default: 0, min: 0, max: 127 }

export function getActions(instance) {
	const action = (name, options, command) => ({
		name,
		options,
		callback: ({ options: values }) => instance.device?.send(command(values)),
	})

	return {
		specify_transition_time: action(
			'Specify the video/scene transition time',
			[{ type: 'number', id: 'value', label: 'Time (ms)', default: 0, min: 0, max: 4000 }],
			({ value }) => `set,10,19,0,${value}`,
		),
		switch_scenes: action('Switch scenes', [scene], ({ scene }) => `set,11,11,0,${scene}`),
		select_input_output1: action(
			'Select the input channel for OUTPUT 1',
			[videoInput],
			({ input }) => `set,11,10,0,${input}`,
		),
		select_input_output2: action(
			'Select the input channel for OUTPUT 2',
			[videoInput],
			({ input }) => `set,11,10,1,${input}`,
		),
		adjust_inputvolume_mixer1: action(
			'Adjust the input channel volume of Audio Mixer 1',
			[scene, audioInput, volume],
			({ scene, input, value }) => `set,${scene},1,${input},${value}`,
		),
		adjust_overallvolume_mixer1: action(
			'Adjust the overall volume of Audio Mixer 1',
			[scene, volume],
			({ scene, value }) => `set,${scene},2,0,${value}`,
		),
		adjust_inputvolume_mixer2: action(
			'Adjust the input channel volume of Audio Mixer 2',
			[scene, audioInput, volume],
			({ scene, input, value }) => `set,${scene},6,${input},${value}`,
		),
		adjust_overallvolume_mixer2: action(
			'Adjust the overall volume of Audio Mixer 2',
			[scene, volume],
			({ scene, value }) => `set,${scene},7,0,${value}`,
		),
	}
}
