#!/bin/bash
export PATH="/opt/homebrew/bin:/opt/homebrew/Cellar/node/25.5.0/bin:$PATH"
exec node ./node_modules/.bin/next dev "$@"
