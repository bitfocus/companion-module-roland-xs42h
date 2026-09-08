var LF = '\u000a';

function buildCommand(action, options) {
	options = options || {};

	switch (action) {
		case 'specify_transition_time':
			return 'set,10,19,0,' + options.value + LF;
		case 'switch_scenes':
			return 'set,11,11,0,' + options.scene + LF;
		case 'select_input_output1':
			return 'set,11,10,0,' + options.input + LF;
		case 'select_input_output2':
			return 'set,11,10,1,' + options.input + LF;
		case 'adjust_inputvolume_mixer1':
			return 'set,' + options.scene + ',1,' + options.input + ',' + options.value + LF;
		case 'adjust_overallvolume_mixer1':
			return 'set,' + options.scene + ',2,0,' + options.value + LF;
		case 'adjust_inputvolume_mixer2':
			return 'set,' + options.scene + ',6,' + options.input + ',' + options.value + LF;
		case 'adjust_overallvolume_mixer2':
			return 'set,' + options.scene + ',7,0,' + options.value + LF;
	}
}

module.exports = buildCommand;
