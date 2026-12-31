// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: numbers were text
	(_context, { actions }) => {
		const updatedActions = actions.filter(({ options }) => {
			const option = options.value
			if (typeof option?.value !== 'string' || option.isExpression || !/^\s*\d+\s*$/.test(option.value)) return false
			option.value = Number(option.value)
			return true
		})
		return { updatedConfig: null, updatedActions, updatedFeedbacks: [] }
	},
]
