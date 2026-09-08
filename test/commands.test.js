var assert = require('assert');
var buildCommand = require('../commands');

assert.strictEqual(
	buildCommand('adjust_inputvolume_mixer2', { scene: '15', input: '3', value: '127' }),
	'set,15,6,3,127\n'
);
assert.strictEqual(
	buildCommand('adjust_overallvolume_mixer2', { scene: '4', value: '64' }),
	'set,4,7,0,64\n'
);
assert.strictEqual(buildCommand('unknown', {}), undefined);

console.log('command tests passed');
