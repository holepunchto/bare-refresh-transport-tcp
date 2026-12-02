exports.connect = require('./lib/connect')
exports.listen = require('./lib/listen')

// As a path, so that the generated entry does not have to resolve this module.
exports.client = require.resolve('./lib/connect')
